"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type {
  TransitionKind,
  TransitionScene,
} from "@/lib/model-transition-scene";
import "./model-transition.css";

type ModelTransitionProps = {
  kind: TransitionKind;
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  secondaryLink?: { href: string; label: string };
};

const mediaLabels = {
  vision: {
    model: "Machine vision camera",
    image: "AprilTag Studio interface",
  },
  drive: { model: "Swerve drive module", image: "Competition robot" },
};

export function ModelTransition({
  kind,
  image,
  imageAlt,
  eyebrow,
  title,
  description,
  href,
  linkLabel,
  secondaryLink,
}: ModelTransitionProps) {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const toggleView = useRef<(() => void) | null>(null);
  const [showingImage, setShowingImage] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const photo = imageRef.current;
    if (!root || !canvas || !photo) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sticky = matchMedia("(min-width: 800px) and (min-height: 630px)");
    let scene: TransitionScene | undefined;
    let loading = false;
    let nearby = false;
    let failed = false;
    let frame = 0;
    let disposed = false;
    let manualProgress: 0 | 1 | null = null;
    let imageActive = false;
    let forceDraw = false;

    function draw() {
      frame = 0;
      if (!root || !photo || !canvas || !nearby || document.hidden) return;
      const art = canvas.getBoundingClientRect();
      const windowHeight = document.documentElement.clientHeight;
      const runway = root.getBoundingClientRect();
      const desktop = sticky.matches;
      const naturalProgress = desktop
        ? (windowHeight * 0.41 - runway.top) / (windowHeight * 0.6)
        : (windowHeight * 0.68 - art.top) / (windowHeight * 0.61);
      const progress =
        manualProgress ??
        (scene && !failed && !reduced.matches
          ? Math.min(1, Math.max(0, naturalProgress))
          : 0);
      if (scene && !reduced.matches && !failed) {
        scene.draw(
          progress,
          Math.max(1, Math.round(art.width)),
          Math.max(1, Math.round(art.height)),
          forceDraw,
        );
        forceDraw = false;
      } else {
        photo.style.clipPath = progress === 1 ? "inset(0)" : "circle(0)";
      }
      root.style.setProperty(
        "--model-shadow-opacity",
        String(0.5 * Math.max(0, 1 - progress * 2)),
      );
      const nextImageActive = progress >= 0.72;
      if (nextImageActive !== imageActive) {
        imageActive = nextImageActive;
        setShowingImage(imageActive);
      }
    }
    function schedule() {
      if (!frame && nearby && !document.hidden)
        frame = requestAnimationFrame(draw);
    }
    function prepareScene() {
      if (
        !root ||
        !canvas ||
        !photo ||
        !nearby ||
        reduced.matches ||
        scene ||
        loading ||
        failed
      )
        return;
      loading = true;
      import("@/lib/model-transition-scene")
        .then(({ createTransitionScene }) => {
          if (disposed || reduced.matches || !nearby) return;
          scene = createTransitionScene(canvas, photo, kind);
          root.dataset.rendered = "true";
          schedule();
        })
        .catch(() => {
          failed = true;
        })
        .finally(() => {
          loading = false;
        });
    }
    function preference() {
      manualProgress = null;
      forceDraw = true;
      prepareScene();
      schedule();
    }
    function contextLost(event: Event) {
      event.preventDefault();
      failed = true;
      if (root) delete root.dataset.rendered;
      manualProgress = null;
      schedule();
    }
    toggleView.current = () => {
      manualProgress = imageActive ? 0 : 1;
      schedule();
    };
    root.dataset.interactive = "true";
    const visibility = new IntersectionObserver(
      ([entry]) => {
        nearby = entry.isIntersecting;
        if (nearby) {
          window.addEventListener("scroll", schedule, { passive: true });
          prepareScene();
          schedule();
        } else {
          window.removeEventListener("scroll", schedule);
          manualProgress = null;
        }
      },
      { rootMargin: "240px 0px" },
    );
    visibility.observe(root);
    const resize = new ResizeObserver(schedule);
    resize.observe(canvas);
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", schedule);
    canvas.addEventListener("webglcontextlost", contextLost);
    reduced.addEventListener("change", preference);

    return () => {
      disposed = true;
      toggleView.current = null;
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resize.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("visibilitychange", schedule);
      canvas.removeEventListener("webglcontextlost", contextLost);
      reduced.removeEventListener("change", preference);
      scene?.dispose();
      delete root.dataset.rendered;
      delete root.dataset.interactive;
      photo.style.removeProperty("clip-path");
    };
  }, [kind]);

  const labels = mediaLabels[kind];
  return (
    <article
      className="model-transition"
      data-model-transition={kind}
      ref={rootRef}
    >
      <div className="model-transition__stage">
        <div className="model-transition__copy">
          <p className="model-transition__eyebrow">{eyebrow}</p>
          <h3>{title}</h3>
          <p className="model-transition__description">{description}</p>
          <div className="model-transition__links">
            <ButtonLink href={href} variant="primary">
              {linkLabel}
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
            {secondaryLink && (
              <ButtonLink href={secondaryLink.href} variant="ghost">
                {secondaryLink.label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </ButtonLink>
            )}
          </div>
        </div>
        <figure className="model-transition__figure">
          <div className="model-transition__art">
            <Image
              className="model-transition__poster"
              alt=""
              fill
              sizes="(max-width: 799px) 88vw, (min-width: 1536px) 800px, 55vw"
              src={`/images/transitions/${kind}.webp`}
            />
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="model-transition__canvas"
            />
            <div
              ref={imageRef}
              className="model-transition__image"
              aria-hidden={!showingImage}
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 799px) 88vw, (min-width: 1536px) 800px, 55vw"
              />
            </div>
          </div>
          <figcaption className="model-transition__caption">
            <span>{showingImage ? labels.image : labels.model}</span>
            <button type="button" onClick={() => toggleView.current?.()}>
              {showingImage ? "View model" : "View image"}
              {showingImage ? (
                <RotateCcw aria-hidden="true" size={13} />
              ) : (
                <ArrowRight aria-hidden="true" size={14} />
              )}
            </button>
          </figcaption>
          <noscript>
            <details className="model-transition__still">
              <summary>
                View{" "}
                {kind === "vision"
                  ? "the project screenshot"
                  : "the competition photograph"}
              </summary>
              <div>
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 799px) 88vw, (min-width: 1536px) 800px, 55vw"
                />
              </div>
            </details>
          </noscript>
        </figure>
      </div>
    </article>
  );
}
