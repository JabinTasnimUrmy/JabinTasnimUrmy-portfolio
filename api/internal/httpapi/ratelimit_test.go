package httpapi

import (
	"testing"
	"time"
)

func TestRateLimiterBurstAndRefill(t *testing.T) {
	clock := time.Date(2026, 1, 1, 12, 0, 0, 0, time.UTC)
	l := NewRateLimiter(6, 3) // 3 at once, then one every 10 s
	l.now = func() time.Time { return clock }

	for i := 0; i < 3; i++ {
		if !l.Allow("a") {
			t.Fatalf("request %d should be allowed within the burst", i+1)
		}
	}
	if l.Allow("a") {
		t.Fatal("4th request should be limited")
	}
	if !l.Allow("b") {
		t.Fatal("other keys have their own bucket")
	}

	clock = clock.Add(10 * time.Second)
	if !l.Allow("a") {
		t.Fatal("one token should be refilled after 10 s")
	}
	if l.Allow("a") {
		t.Fatal("only one token should have been refilled")
	}
}

func TestRateLimiterSweep(t *testing.T) {
	clock := time.Now()
	l := NewRateLimiter(60, 5)
	l.now = func() time.Time { return clock }
	l.Allow("old")
	clock = clock.Add(time.Hour)
	l.Allow("new")
	l.Sweep(10 * time.Minute)
	if l.Len() != 1 {
		t.Fatalf("expected only the recent key to remain, have %d", l.Len())
	}
}
