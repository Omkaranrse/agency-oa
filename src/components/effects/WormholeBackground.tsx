"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

export interface WormholeShowcaseProps {
  projects: Project[];
  scrollLengthVh?: number;
  backgroundColor?: string;
  gridColor?: string;
  tunnelSpeed?: number;
  header?: React.ReactNode;
}

const CARD_SLOTS = [
  { progress: 0.14, angle: 0.35 },
  { progress: 0.48, angle: 2.75 },
  { progress: 0.82, angle: 5.55 },
] as const;

/**
 * Ported from Framer Wormhole (CatmullRomCurve3 + TubeGeometry + 3D-projected cards)
 * Project cards emerge directly out of the 3D tunnel along the camera spline on scroll.
 */
export function WormholeShowcase({
  projects,
  scrollLengthVh = 320,
  backgroundColor = "#0D0D0D",
  gridColor = "#F15A24",
  tunnelSpeed = 0.0008,
  header,
}: WormholeShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const indicatorRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  const visibleProjects = projects.slice(0, CARD_SLOTS.length);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const jumpToSlot = (slotIdx: number) => {
    const trackEl = trackRef.current;
    if (!trackEl) return;
    const rect = trackEl.getBoundingClientRect();
    const totalScrollableDistance = rect.height - window.innerHeight;
    if (totalScrollableDistance <= 0) return;

    const targetSlot = CARD_SLOTS[slotIdx];
    // Position slightly ahead of the slot so the card zooms crisply into view
    const targetProgress = Math.max(0, targetSlot.progress - 0.09);
    const trackTopDocumentY = window.scrollY + rect.top;
    window.scrollTo({
      top: trackTopDocumentY + targetProgress * totalScrollableDistance,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (
      prefersReduced ||
      !trackRef.current ||
      !canvasContainerRef.current
    ) {
      return;
    }

    const trackEl = trackRef.current;
    const container = canvasContainerRef.current;

    let width = Math.max(1, container.clientWidth);
    let height = Math.max(1, container.clientHeight);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);

    // Exact CatmullRomCurve3 tunnel spline from Framer Wormhole
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(1.5, 2, -10),
      new THREE.Vector3(-2, -1, -20),
      new THREE.Vector3(1, -2.5, -30),
      new THREE.Vector3(0, 0, -45),
    ]);

    // Procedural Grid Texture via HTML Canvas
    const texCanvas = document.createElement("canvas");
    texCanvas.width = 256;
    texCanvas.height = 256;
    const ctx = texCanvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 2;
      for (let i = 0; i <= 256; i += 32) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 256);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(256, i);
        ctx.stroke();
      }
    }

    const texture = new THREE.CanvasTexture(texCanvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(12, 4);

    const tubeGeo = new THREE.TubeGeometry(
      curve,
      isMobile ? 60 : 100,
      2.8,
      isMobile ? 12 : 16,
      false
    );
    const tubeMat = new THREE.MeshBasicMaterial({
      map: texture,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
    });
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    scene.add(tubeMesh);

    let scrollPercent = 0;
    let targetScrollPercent = 0;
    let isIntersecting = true;
    let frameId = 0;

    const handleScroll = () => {
      const rect = trackEl.getBoundingClientRect();
      const totalScrollableDistance = rect.height - window.innerHeight;
      if (totalScrollableDistance <= 0) return;
      const relativeProgress = -rect.top / totalScrollableDistance;
      targetScrollPercent = Math.min(Math.max(relativeProgress, 0), 1);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(trackEl);

    const resizeObserver = new ResizeObserver(() => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    resizeObserver.observe(container);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isIntersecting) return;

      // Kinematic Smooth Glide
      scrollPercent += (targetScrollPercent - scrollPercent) * 0.09;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${scrollPercent})`;
      }

      const cameraEval = Math.min(Math.max(scrollPercent, 0), 0.96);
      const lookAtEval = Math.min(Math.max(scrollPercent + 0.04, 0.04), 1);

      const camPos = curve.getPointAt(cameraEval);
      const lookPos = curve.getPointAt(lookAtEval);
      camera.position.copy(camPos);
      camera.lookAt(lookPos);

      texture.offset.x += isMobile ? tunnelSpeed * 0.65 : tunnelSpeed;
      texture.offset.y = scrollPercent * 2;

      const aspect = width / Math.max(1, height);
      const wallDistance = aspect < 0.8 ? 0.16 : 0.72;

      let closestIdx = 0;
      let closestDelta = Infinity;

      CARD_SLOTS.forEach((slot, idx) => {
        const delta = Math.abs(scrollPercent - (slot.progress - 0.08));
        if (delta < closestDelta) {
          closestDelta = delta;
          closestIdx = idx;
        }
      });

      indicatorRefs.current.forEach((btn, idx) => {
        if (!btn) return;
        btn.dataset.active = idx === closestIdx ? "true" : "false";
      });

      // Project 3D tunnel coordinates onto DOM project cards
      CARD_SLOTS.forEach((slot, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;

        const cardPos3D = curve.getPointAt(slot.progress);
        cardPos3D.x += Math.cos(slot.angle) * wallDistance;
        cardPos3D.y += Math.sin(slot.angle) * wallDistance;

        const wp = cardPos3D.clone().project(camera);
        const distance = camera.position.distanceTo(cardPos3D);

        if (wp.z < 1 && distance < 17 && distance > 0.5) {
          const rawX = (wp.x * 0.5 + 0.5) * width;
          const rawY = (-wp.y * 0.5 + 0.5) * height;

          // Keep projected card safely inside viewport margins and below sticky navbar
          const padX = Math.min(width * 0.25, 220);
          const minY = Math.min(height * 0.42, 260);
          const maxY = height - Math.min(height * 0.3, 220);
          const x = Math.min(Math.max(rawX, padX), width - padX);
          const y = Math.min(Math.max(rawY, minY), maxY);

          const scale = Math.min(1.06, Math.max(0.35, 1.12 - distance / 17.5));
          const farFade = Math.min(1, (17 - distance) / 3.8);
          const nearFade = Math.min(1, (distance - 0.5) / 1.3);
          const opacity = Math.max(0, Math.min(1, farFade * nearFade));
          const tiltY = Math.max(-8, Math.min(8, (wp.x || 0) * 10));

          el.style.visibility = opacity > 0.04 ? "visible" : "hidden";
          el.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
          el.style.opacity = opacity.toFixed(3);
          el.style.transform = `translate3d(-50%, -50%, 0px) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0px) rotateY(${tiltY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          el.style.zIndex = String(Math.round((1 - wp.z) * 100));
        } else {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
        }
      });

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      scene.clear();
      tubeGeo.dispose();
      tubeMat.dispose();
      texture.dispose();
      renderer.forceContextLoss();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [
    backgroundColor,
    gridColor,
    tunnelSpeed,
    isMobile,
    prefersReduced,
  ]);

  // Static accessible fallback for prefers-reduced-motion
  if (prefersReduced) {
    return (
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        {header}
        <div className="mt-14 space-y-14">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              layout={idx === 0 ? "wide" : "standard"}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {header && (
        <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-12 sm:px-8 sm:pt-28 sm:pb-14 lg:px-12">
          {header}
        </div>
      )}

      <div
        ref={trackRef}
        style={{
          height: `${isMobile ? Math.min(scrollLengthVh, 260) : scrollLengthVh}vh`,
          background: backgroundColor,
        }}
        className="relative w-full"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Three.js Wormhole Grid Tunnel */}
          <div
            ref={canvasContainerRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          />

          <EditorialGridOverlay tone="dark" />

          {/* Subtle ambient edge vignette for readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_50%_50%,transparent_22%,rgba(13,13,13,0.78)_92%)]"
          />

          {/* 3D Projected Project Cards Layer */}
          <div
            className="pointer-events-none absolute inset-0 z-20"
            style={{ perspective: "1100px" }}
          >
            {visibleProjects.map((project, idx) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{
                  opacity: 0,
                  visibility: "hidden",
                  willChange: "transform, opacity",
                }}
                className="group absolute top-0 left-0 block w-[min(360px,86vw)] border border-border-subtle bg-[#171717]/95 p-4 shadow-[0_28px_72px_rgba(0,0,0,0.75)] backdrop-blur-md transition-colors duration-200 hover:border-accent sm:w-[420px] sm:p-5"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-border-subtle bg-bg-primary">
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    sizes="(max-width: 640px) 86vw, 420px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 border border-border-subtle bg-bg-primary/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    {project.classification}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary">
                    <span className="text-accent">
                      {project.index} / {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-display-tight text-2xl font-medium text-text-primary transition-colors group-hover:text-accent sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="line-clamp-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
                    {project.summary}
                  </p>

                  <div className="flex items-center justify-between border-t border-border-subtle pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-text-primary group-hover:text-accent">
                    <span>Inspect Case Study</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Interactive Bottom Rail + Quick Slot Selector */}
          <div className="absolute inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-bg-primary/80 backdrop-blur-md">
            <div className="mx-auto max-w-[1440px] px-5 py-3.5 sm:px-8 lg:px-12">
              <div className="grid grid-cols-3 gap-2 sm:gap-6">
                {visibleProjects.map((project, idx) => (
                  <button
                    key={project.slug}
                    ref={(el) => {
                      indicatorRefs.current[idx] = el;
                    }}
                    type="button"
                    data-active={idx === 0 ? "true" : "false"}
                    onClick={() => jumpToSlot(idx)}
                    className="group flex items-baseline justify-between gap-2 text-left transition-colors data-[active=true]:text-accent data-[active=false]:text-text-secondary hover:text-text-primary"
                  >
                    <span className="truncate text-xs font-medium sm:text-sm">
                      <span className="mr-1.5 font-mono text-[10px]">
                        {project.index}
                      </span>
                      {project.title}
                    </span>
                    <span className="hidden font-mono text-[10px] uppercase sm:inline">
                      {project.year}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-2.5 h-px w-full bg-border-subtle">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-accent"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WormholeShowcase;
