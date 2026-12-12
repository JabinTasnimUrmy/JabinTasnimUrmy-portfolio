// Command server runs the portfolio contact API.
//
// Configuration (environment variables):
//
//	PORT              listen port (default 8080)
//	MONGO_URI         MongoDB connection string; if empty an in-memory store is used
//	MONGO_DB          database name (default "portfolio")
//	MONGO_COLLECTION  collection name (default "messages")
//	ALLOWED_ORIGINS   comma-separated CORS origins (default https://jabintasnimurmy.com,http://localhost:3000)
//	RATE_PER_MINUTE   sustained requests per IP per minute (default 5)
//	RATE_BURST        burst size per IP (default 3)
//	TRUST_PROXY       "true" to read the client IP from X-Forwarded-For
//	IP_SALT           salt for hashing client IPs
package main

import (
	"context"
	"errors"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"strconv"
	"strings"
	"syscall"
	"time"

	"github.com/JabinTasnimUrmy/portfolio/api/internal/httpapi"
	"github.com/JabinTasnimUrmy/portfolio/api/internal/store"
)

func main() {
	log := slog.New(slog.NewJSONHandler(os.Stdout, nil))
	if err := run(log); err != nil {
		log.Error("server stopped", "err", err)
		os.Exit(1)
	}
}

func run(log *slog.Logger) error {
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	st, err := openStore(ctx, log)
	if err != nil {
		return err
	}

	limiter := httpapi.NewRateLimiter(envInt("RATE_PER_MINUTE", 5), envInt("RATE_BURST", 3))
	go func() {
		t := time.NewTicker(5 * time.Minute)
		defer t.Stop()
		for {
			select {
			case <-ctx.Done():
				return
			case <-t.C:
				limiter.Sweep(30 * time.Minute)
			}
		}
	}()

	cfg := httpapi.Config{
		AllowedOrigins: splitList(env("ALLOWED_ORIGINS", "https://jabintasnimurmy.com,http://localhost:3000")),
		TrustProxy:     env("TRUST_PROXY", "") == "true",
		IPSalt:         env("IP_SALT", "change-me"),
	}
	srv := &http.Server{
		Addr:              ":" + env("PORT", "8080"),
		Handler:           httpapi.New(cfg, st, limiter, log).Handler(),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	errCh := make(chan error, 1)
	go func() {
		log.Info("listening", "addr", srv.Addr, "origins", cfg.AllowedOrigins)
		errCh <- srv.ListenAndServe()
	}()

	select {
	case err := <-errCh:
		if !errors.Is(err, http.ErrServerClosed) {
			return err
		}
	case <-ctx.Done():
		log.Info("shutting down")
	}

	shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	if err := srv.Shutdown(shutdownCtx); err != nil {
		return err
	}
	return st.Close(shutdownCtx)
}

func openStore(ctx context.Context, log *slog.Logger) (store.Store, error) {
	uri := os.Getenv("MONGO_URI")
	if uri == "" {
		log.Warn("MONGO_URI not set: using the in-memory store (messages are lost on restart)")
		return store.NewMemory(), nil
	}
	connectCtx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()
	return store.NewMongo(connectCtx, uri, env("MONGO_DB", "portfolio"), env("MONGO_COLLECTION", "messages"))
}

func env(key, fallback string) string {
	if v := strings.TrimSpace(os.Getenv(key)); v != "" {
		return v
	}
	return fallback
}

func envInt(key string, fallback int) int {
	n, err := strconv.Atoi(os.Getenv(key))
	if err != nil || n <= 0 {
		return fallback
	}
	return n
}

func splitList(s string) []string {
	var out []string
	for _, part := range strings.Split(s, ",") {
		if p := strings.TrimSpace(part); p != "" {
			out = append(out, p)
		}
	}
	return out
}
