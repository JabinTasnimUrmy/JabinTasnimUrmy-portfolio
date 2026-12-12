"use client";

import { useEffect, useRef, useState } from "react";

/** Shows the issuer's logo; if the image is missing, shows a short text badge instead. */
export default function CertLogo({ issuer, logo }: { issuer: string; logo?: string }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // The image may fail before React hydrates, when onError has not been attached yet.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (!logo || failed) return <span className="cert-icon">{issuer.slice(0, 3).toUpperCase()}</span>;
  return (
    <span className="cert-icon has-logo">
      <img ref={imgRef} src={logo} alt={`${issuer} logo`} onError={() => setFailed(true)} />
    </span>
  );
}
