import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";
import { assetUrl } from "../../utils.js";
import HeroContent from "./HeroContent.jsx";

const HeroCanvas = lazy(() => import("./HeroCanvas.jsx"));

class HeroCanvasBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function getDeviceTier(width) {
  if (width >= 1024) return "desktop";
  if (width >= 640) return "tablet";
  return "mobile";
}

function HeroStaticFallback() {
  return (
    <img
      className="hero-fallback-img"
      src={assetUrl("images/hero-organic.jpg")}
      alt="Wood-pressed oil glass bottle, terracotta bowl of foxtail millets, fresh curry leaves, and turmeric on natural linen"
      width="1280"
      height="720"
    />
  );
}

export default function HeroSection() {
  const [render3D, setRender3D] = useState(false);
  const [tier, setTier] = useState("desktop");
  const sectionRef = useRef(null);
  const touchOffsetRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateCapabilities = () => {
      const nextTier = getDeviceTier(window.innerWidth);
      setTier(nextTier);
      setRender3D(!motionQuery.matches && detectWebGL());
    };

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(rect.height, 1))
      );
      scrollProgressRef.current = progress;
    };

    updateCapabilities();
    handleScroll();

    motionQuery.addEventListener("change", updateCapabilities);
    window.addEventListener("resize", updateCapabilities);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      motionQuery.removeEventListener("change", updateCapabilities);
      window.removeEventListener("resize", updateCapabilities);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleTouchMove = (e) => {
    if (!e.touches || e.touches.length === 0 || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const nx = ((touch.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = -(((touch.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
    touchOffsetRef.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    };
  };

  const handleTouchEnd = () => {
    touchOffsetRef.current = { x: 0, y: 0 };
  };

  const fallback = <HeroStaticFallback />;

  return (
    <section
      ref={sectionRef}
      className="hero hero-3d-section"
      id="top"
      aria-labelledby="hero-title"
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-bg-layer" aria-hidden="true">
        {render3D ? (
          <HeroCanvasBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <HeroCanvas
                tier={tier}
                touchOffsetRef={touchOffsetRef}
                scrollProgressRef={scrollProgressRef}
              />
            </Suspense>
          </HeroCanvasBoundary>
        ) : (
          fallback
        )}
      </div>

      <div className="container hero-overlay-container">
        <HeroContent />
      </div>
    </section>
  );
}
