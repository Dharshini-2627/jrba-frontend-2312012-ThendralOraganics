import { useEffect, useRef, useState } from "react";
import { assetUrl } from "../utils.js";

export default function VideoShowcase({
  id = "showcase",
  videoPath = "videos/thendral-organics-showcase.mp4",
  posterPath = "images/hero-organic.jpg",
  eyebrow = "Thendral Organics Film",
  title = "From Nature to Your Kitchen",
  description = "Discover the goodness of traditional South Indian ingredients.",
  ctaLabel = "Explore Our Collection",
  ctaHref = "#products",
  embedded = false,
  compactOverlay = false,
}) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    updateMotion();
    motionQuery.addEventListener("change", updateMotion);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      motionQuery.removeEventListener("change", updateMotion);
      observer.disconnect();
    };
  }, []);

  const showVideo = isVisible && !reducedMotion && !videoFailed;
  const headingId = `${id}-title`;

  const frame = (
    <div
      ref={embedded ? containerRef : undefined}
      className={`video-showcase-frame ${compactOverlay ? "video-showcase-compact" : ""}`}
    >
      {showVideo ? (
        <video
          className="video-showcase-media"
          src={assetUrl(videoPath)}
          poster={assetUrl(posterPath)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
        />
      ) : (
        <img
          className="video-showcase-media"
          src={assetUrl(posterPath)}
          alt={title}
          width="1600"
          height="900"
          loading="lazy"
        />
      )}

      <div className="video-showcase-overlay" aria-hidden="true" />

      <div className="video-showcase-content">
        <p className="eyebrow">{eyebrow}</p>
        {embedded ? (
          <h3 id={headingId}>{title}</h3>
        ) : (
          <h2 id={headingId}>{title}</h2>
        )}
        <p className="video-showcase-text">{description}</p>
        <a className="btn-primary video-showcase-cta" href={ctaHref}>
          {ctaLabel}
        </a>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div className="products-video-wrap" aria-labelledby={headingId}>
        {frame}
      </div>
    );
  }

  return (
    <section
      ref={containerRef}
      id={id}
      className="section video-showcase-section"
      aria-labelledby={headingId}
    >
      <div className="container">{frame}</div>
    </section>
  );
}
