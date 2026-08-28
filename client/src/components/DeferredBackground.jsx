"use client";

import { Component, lazy, Suspense, useEffect, useState } from "react";

const ReactiveBackground = lazy(() => import("./ReactiveBackground"));

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const options = { failIfMajorPerformanceCaveat: true };
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2", options) || canvas.getContext("webgl", options)),
    );
  } catch {
    return false;
  }
}

class WebGLBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <div className="background-fallback" aria-hidden="true" />;
    }
    return this.props.children;
  }
}

export default function DeferredBackground() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reveal = () => setReady(supportsWebGL());
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(reveal, { timeout: 900 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(reveal, 220);
    return () => window.clearTimeout(id);
  }, []);

  if (!ready) return <div className="background-fallback" aria-hidden="true" />;

  return (
    <WebGLBoundary>
      <Suspense fallback={<div className="background-fallback" aria-hidden="true" />}>
        <ReactiveBackground />
      </Suspense>
    </WebGLBoundary>
  );
}
