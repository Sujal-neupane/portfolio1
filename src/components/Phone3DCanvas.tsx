"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { QRCodeSVG } from "qrcode.react";
import { ChevronLeft, ChevronRight, RotateCw, Wind, SlidersHorizontal } from "lucide-react";
import { PROFILE, ROLE_SPECIALTIES, TECH_SPEC_PILLS } from "@/data/portfolioData";

interface Phone3DCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reduceMotion: boolean;
  onInspectRole?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function createRoundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x, y + radius);
  shape.lineTo(x, y + height - radius);
  shape.quadraticCurveTo(x, y + height, x + radius, y + height);
  shape.lineTo(x + width - radius, y + height);
  shape.quadraticCurveTo(x + width, y + height, x + width, y + height - radius);
  shape.lineTo(x + width, y + radius);
  shape.quadraticCurveTo(x + width, y, x + width - radius, y);
  shape.lineTo(x + radius, y);
  shape.quadraticCurveTo(x, y, x, y + radius);

  return shape;
}

export function Phone3DCanvas({
  scrollProgressRef,
  reduceMotion,
  onInspectRole,
}: Phone3DCanvasProps) {
  const [webglFailed, setWebglFailed] = useState(false);

  const fallbackUI = (
    <Phone2DFallback
      reduceMotion={reduceMotion}
      onInspectRole={onInspectRole}
    />
  );

  if (webglFailed) {
    return fallbackUI;
  }

  return (
    <WebGLErrorBoundary fallback={fallbackUI}>
      <Phone3DScene
        scrollProgressRef={scrollProgressRef}
        reduceMotion={reduceMotion}
        onInspectRole={onInspectRole}
        onWebGLError={() => setWebglFailed(true)}
      />
    </WebGLErrorBoundary>
  );
}

function Phone3DScene({
  scrollProgressRef,
  reduceMotion,
  onInspectRole,
  onWebGLError,
}: Phone3DCanvasProps & { onWebGLError: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const domStageRef = useRef<HTMLDivElement>(null);

  const [roleIndex, setRoleIndex] = useState(0);
  const [manualFlipped, setManualFlipped] = useState<boolean | null>(null);
  const [isSwinging, setIsSwinging] = useState(false);
  const [activeSpecIndex, setActiveSpecIndex] = useState(0);
  const [inspectMode, setInspectMode] = useState(false);

  const manualFlippedRef = useRef<boolean | null>(null);
  const isSwingingRef = useRef(false);
  const reduceMotionRef = useRef(reduceMotion);
  const mouseTargetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    manualFlippedRef.current = manualFlipped;
  }, [manualFlipped]);

  useEffect(() => {
    isSwingingRef.current = isSwinging;
  }, [isSwinging]);

  useEffect(() => {
    reduceMotionRef.current = reduceMotion;
  }, [reduceMotion]);

  useEffect(() => {
    const mount = canvasMountRef.current;
    const container = containerRef.current;
    if (!mount || !container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLError();
      return;
    }

    const disposables: Array<{ dispose: () => void }> = [];

    const scene = new THREE.Scene();
    const fov = 34;
    const cameraZ = 9.4;
    const camera = new THREE.PerspectiveCamera(
      fov,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, cameraZ);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    // Studio Swiss-editorial lighting (no neon, crisp matte highlights)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.45);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.8);
    keyLight.position.set(4, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe2e0d8, 0.9);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    const backLight = new THREE.DirectionalLight(0xffffff, 1.1);
    backLight.position.set(0, 3, -6);
    scene.add(backLight);

    // Phone dimensions in Three.js world units
    // Matches 308px x 616px aspect ratio (1 : 2)
    const phoneW = 2.6;
    const phoneH = 5.2;
    const phoneDepth = 0.18;
    const cornerRadius = 0.34;

    const phoneGroup = new THREE.Group();
    scene.add(phoneGroup);

    // Main Obsidian Chassis
    const chassisShape = createRoundedRectShape(phoneW, phoneH, cornerRadius);
    const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
      depth: phoneDepth,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 4,
      curveSegments: 24,
    });
    chassisGeo.center();
    disposables.push(chassisGeo);

    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x141413,
      roughness: 0.38,
      metalness: 0.25,
    });
    disposables.push(chassisMat);

    const chassisMesh = new THREE.Mesh(chassisGeo, chassisMat);
    phoneGroup.add(chassisMesh);

    // Subtle metallic outer rim / bezel frame
    const bezelShape = createRoundedRectShape(phoneW - 0.08, phoneH - 0.08, cornerRadius - 0.03);
    const bezelGeo = new THREE.ExtrudeGeometry(bezelShape, {
      depth: phoneDepth + 0.012,
      bevelEnabled: false,
      curveSegments: 20,
    });
    bezelGeo.center();
    disposables.push(bezelGeo);

    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x242422,
      roughness: 0.45,
      metalness: 0.35,
    });
    disposables.push(bezelMat);

    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    phoneGroup.add(bezelMesh);

    // Tactile Side Buttons (Power + Volume)
    const btnMat = new THREE.MeshStandardMaterial({
      color: 0x2e2e2b,
      roughness: 0.3,
      metalness: 0.6,
    });
    disposables.push(btnMat);

    const powerGeo = new THREE.BoxGeometry(0.05, 0.48, 0.06);
    disposables.push(powerGeo);
    const powerBtn = new THREE.Mesh(powerGeo, btnMat);
    powerBtn.position.set(phoneW / 2 + 0.022, 0.55, 0);
    phoneGroup.add(powerBtn);

    const volGeo = new THREE.BoxGeometry(0.05, 0.34, 0.06);
    disposables.push(volGeo);
    const volUp = new THREE.Mesh(volGeo, btnMat);
    volUp.position.set(-phoneW / 2 - 0.022, 0.72, 0);
    phoneGroup.add(volUp);

    const volDown = new THREE.Mesh(volGeo, btnMat);
    volDown.position.set(-phoneW / 2 - 0.022, 0.25, 0);
    phoneGroup.add(volDown);

    // Top Badge Lanyard Clasp / Loop (Badgey signature physical detail)
    const claspMat = new THREE.MeshStandardMaterial({
      color: 0xa3a098,
      roughness: 0.28,
      metalness: 0.78,
    });
    disposables.push(claspMat);

    const claspBaseGeo = new THREE.BoxGeometry(0.56, 0.14, 0.12);
    disposables.push(claspBaseGeo);
    const claspBase = new THREE.Mesh(claspBaseGeo, claspMat);
    claspBase.position.set(0, phoneH / 2 + 0.07, 0);
    phoneGroup.add(claspBase);

    const loopGeo = new THREE.TorusGeometry(0.14, 0.032, 12, 28);
    disposables.push(loopGeo);
    const loopMesh = new THREE.Mesh(loopGeo, claspMat);
    loopMesh.position.set(0, phoneH / 2 + 0.22, 0);
    phoneGroup.add(loopMesh);

    // Rear Camera Island (on back face, top-right from back view)
    const camIslandShape = createRoundedRectShape(0.76, 0.76, 0.16);
    const camIslandGeo = new THREE.ExtrudeGeometry(camIslandShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    camIslandGeo.center();
    disposables.push(camIslandGeo);

    const camIslandMat = new THREE.MeshStandardMaterial({
      color: 0x1d1d1b,
      roughness: 0.3,
      metalness: 0.4,
    });
    disposables.push(camIslandMat);

    const camIsland = new THREE.Mesh(camIslandGeo, camIslandMat);
    camIsland.position.set(0.68, phoneH / 2 - 0.58, -(phoneDepth / 2 + 0.03));
    phoneGroup.add(camIsland);

    const lensGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.04, 24);
    disposables.push(lensGeo);
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b0a,
      roughness: 0.15,
      metalness: 0.85,
    });
    disposables.push(lensMat);

    const lens1 = new THREE.Mesh(lensGeo, lensMat);
    lens1.rotation.x = Math.PI / 2;
    lens1.position.set(0.54, phoneH / 2 - 0.44, -(phoneDepth / 2 + 0.06));
    phoneGroup.add(lens1);

    const lens2 = new THREE.Mesh(lensGeo, lensMat);
    lens2.rotation.x = Math.PI / 2;
    lens2.position.set(0.82, phoneH / 2 - 0.72, -(phoneDepth / 2 + 0.06));
    phoneGroup.add(lens2);

    // Handle pointer tilt
    const handlePointerMove = (e: PointerEvent) => {
      if (reduceMotionRef.current) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseTargetRef.current = { x: nx, y: ny };
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Spring state
    const current = {
      y: -3.2,
      rotX: 0.12,
      rotY: 0,
      rotZ: 0,
      scale: 0.94,
    };
    const velocity = { y: 0, rotX: 0, rotY: 0, rotZ: 0, scale: 0 };

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const scrollP = scrollProgressRef.current;
      const isReduced = reduceMotionRef.current;
      const containerH = Math.max(container.clientHeight, 1);
      const containerW = Math.max(container.clientWidth, 1);

      // Compute visible world height at z = 0
      const vFovRad = (fov * Math.PI) / 180;
      const worldHeightAtZ0 = 2 * Math.tan(vFovRad / 2) * cameraZ;
      const pxPerUnit = containerH / worldHeightAtZ0;

      // Responsive scale so phone fits cleanly on 375px mobile and 1440px desktop
      const targetScreenPxH = Math.min(containerH * 0.72, containerW < 640 ? 450 : 540);
      const baseScale = targetScreenPxH / (phoneH * pxPerUnit);

      // Scroll-driven target pose:
      // At scroll 0: top of phone peeks at bottom center of viewport
      const peekY = -(worldHeightAtZ0 / 2) - (phoneH * baseScale) * 0.34;
      const centerY = -0.1;

      let targetY = centerY;
      let targetRotX = 0;
      let targetRotY = 0;
      let targetRotZ = 0;

      if (isReduced) {
        // Static clean showcase pose
        const riseT = Math.min(scrollP / 0.35, 1);
        targetY = THREE.MathUtils.lerp(peekY, centerY, riseT);
        const shouldFlip =
          manualFlippedRef.current !== null
            ? manualFlippedRef.current
            : scrollP > 0.62;
        targetRotY = shouldFlip ? Math.PI : 0;
      } else {
        const riseT = THREE.MathUtils.smoothstep(scrollP, 0, 0.38);
        targetY = THREE.MathUtils.lerp(peekY, centerY, riseT);

        // Scroll tilt
        const scrollTiltX = (1 - riseT) * 0.16 + Math.sin(scrollP * Math.PI) * 0.05;
        const mouseTiltX = -mouseTargetRef.current.y * 0.09 * riseT;
        const mouseTiltY = mouseTargetRef.current.x * 0.16 * riseT;

        const shouldFlip =
          manualFlippedRef.current !== null
            ? manualFlippedRef.current
            : scrollP > 0.62;

        const flipAngle = shouldFlip ? Math.PI : 0;

        // Pendulum swing physics when Swing is active
        const swingZ = isSwingingRef.current
          ? Math.sin(elapsed * 2.2) * 0.11
          : 0;
        const swingY = isSwingingRef.current
          ? Math.sin(elapsed * 1.4) * 0.1
          : 0;

        targetRotX = scrollTiltX + mouseTiltX;
        targetRotY = flipAngle + mouseTiltY + swingY;
        targetRotZ =
          (1 - riseT) * -0.04 + swingZ + mouseTargetRef.current.x * -0.025 * riseT;
      }

      // Spring integration
      const stiffness = isReduced ? 220 : 120;
      const damping = isReduced ? 28 : 16;

      const stepSpring = (key: keyof typeof current, target: number) => {
        const force = (target - current[key]) * stiffness;
        velocity[key] = (velocity[key] + force * dt) * Math.exp(-damping * dt);
        current[key] += velocity[key] * dt;
      };

      stepSpring("y", targetY);
      stepSpring("rotX", targetRotX);
      stepSpring("rotY", targetRotY);
      stepSpring("rotZ", targetRotZ);
      stepSpring("scale", baseScale);

      phoneGroup.position.set(0, current.y, 0);
      phoneGroup.rotation.order = "YXZ";
      phoneGroup.rotation.set(current.rotX, current.rotY, current.rotZ);
      phoneGroup.scale.setScalar(current.scale);

      renderer.render(scene, camera);

      // Sync the crisp DOM screen overlay with the exact 3D transform
      if (domStageRef.current) {
        const perspectivePx = (containerH / 2) / Math.tan(vFovRad / 2);
        const translateYPx = -current.y * pxPerUnit;
        const domScale = (current.scale * (phoneH * pxPerUnit)) / 540;
        const rxDeg = (current.rotX * 180) / Math.PI;
        const ryDeg = (current.rotY * 180) / Math.PI;
        const rzDeg = (current.rotZ * 180) / Math.PI;

        domStageRef.current.style.transform = `translate(-50%, -50%) perspective(${perspectivePx.toFixed(
          1
        )}px) translate3d(0px, ${translateYPx.toFixed(2)}px, 0px) scale(${domScale.toFixed(
          4
        )}) rotateZ(${(-rzDeg).toFixed(3)}deg) rotateY(${ryDeg.toFixed(
          3
        )}deg) rotateX(${(-rxDeg).toFixed(3)}deg)`;
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLError, scrollProgressRef]);

  const activeRole = ROLE_SPECIALTIES[roleIndex];
  const activeSpec = TECH_SPEC_PILLS[activeSpecIndex];

  const handleToggleFlip = () => {
    setManualFlipped((prev) => {
      if (prev === null) {
        return !(scrollProgressRef.current > 0.62);
      }
      return !prev;
    });
  };

  const handleNextRole = () => {
    setRoleIndex((prev) => (prev + 1) % ROLE_SPECIALTIES.length);
  };

  const handlePrevRole = () => {
    setRoleIndex((prev) => (prev - 1 + ROLE_SPECIALTIES.length) % ROLE_SPECIALTIES.length);
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full select-none"
      aria-label="Interactive 3D Digital Role and Identity Pass"
    >
      {/* WebGL 3D Phone Chassis */}
      <div
        ref={canvasMountRef}
        className="pointer-events-none absolute inset-0 z-10"
      />

      {/* Synchronized Interactive DOM Screen (Front + Back) */}
      <div
        ref={domStageRef}
        className="preserve-3d pointer-events-none absolute left-1/2 top-1/2 z-20"
        style={{ width: "270px", height: "540px" }}
      >
        {/* FRONT SCREEN */}
        <div
          className="backface-hidden pointer-events-auto absolute inset-[13px] flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F4F0] p-3.5 text-[#141413] border border-[#E2E0D8]"
          style={{ transform: "translateZ(15px)" }}
        >
          {/* Status Bar & Interactive Controls */}
          <div>
            <div className="flex items-center justify-between px-1 pb-2.5">
              <span className="font-mono text-[10px] font-semibold tracking-tight tabular-nums text-[#141413]">
                9:41
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsSwinging((s) => !s)}
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] font-medium transition-colors cursor-pointer ${
                    isSwinging
                      ? "bg-[#D94E34] text-[#F5F4F0]"
                      : "bg-[#FFFFFF] text-[#141413] border border-[#E2E0D8] hover:border-[#141413]"
                  }`}
                  title="Toggle lanyard swing physics"
                >
                  <Wind className="h-2.5 w-2.5" />
                  Swing
                </button>
                <button
                  type="button"
                  onClick={handleToggleFlip}
                  className="inline-flex items-center gap-1 rounded-full bg-[#141413] px-2 py-0.5 font-mono text-[9px] font-medium text-[#F5F4F0] transition-colors hover:bg-[#D94E34] cursor-pointer"
                  title="Flip 3D pass"
                >
                  <RotateCw className="h-2.5 w-2.5" />
                  Flip Pass
                </button>
              </div>
            </div>

            {/* Central Digital Badge Card */}
            <div className="rounded-2xl border border-[#E2E0D8] bg-[#FFFFFF] p-3">
              {/* Top ID Strip */}
              <div className="flex items-center justify-between border-b border-[#E2E0D8] pb-2">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#6B6963]">
                  ID // {PROFILE.passId}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[9px] font-medium text-[#1E5631]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1E5631]" />
                  ACTIVE
                </span>
              </div>

              {/* Bold Name & Role */}
              <div className="pt-2.5 pb-2">
                <h2 className="text-[19px] font-bold leading-tight tracking-[-0.03em] text-[#141413]">
                  {PROFILE.name}
                </h2>
                <p className="text-[11px] font-medium text-[#6B6963]">
                  Web &amp; Full-Stack Developer
                </p>
              </div>

              {/* Role Specialty Carousel */}
              <div className="rounded-xl border border-[#E2E0D8] bg-[#F5F4F0] p-2.5">
                <div className="flex items-center justify-between gap-1">
                  <span
                    className="inline-block rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold text-[#FFFFFF]"
                    style={{ backgroundColor: activeRole.accentColor }}
                  >
                    {activeRole.tag}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handlePrevRole}
                      aria-label="Previous specialty"
                      className="flex h-5 w-5 items-center justify-center rounded-full border border-[#E2E0D8] bg-[#FFFFFF] text-[#141413] hover:border-[#141413] cursor-pointer"
                    >
                      <ChevronLeft className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextRole}
                      aria-label="Next specialty"
                      className="flex h-5 w-5 items-center justify-center rounded-full border border-[#E2E0D8] bg-[#FFFFFF] text-[#141413] hover:border-[#141413] cursor-pointer"
                    >
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <p className="mt-1.5 text-[10.5px] leading-snug text-[#141413]">
                  {activeRole.summary}
                </p>

                {/* Role Dots */}
                <div className="mt-2 flex items-center gap-1">
                  {ROLE_SPECIALTIES.map((role, idx) => (
                    <button
                      key={role.index}
                      type="button"
                      onClick={() => setRoleIndex(idx)}
                      aria-label={`Select ${role.tag}`}
                      className={`h-1 rounded-full transition-all cursor-pointer ${
                        idx === roleIndex
                          ? "w-4 bg-[#141413]"
                          : "w-1.5 bg-[#E2E0D8] hover:bg-[#6B6963]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* QR Code & Inspect Footer */}
          <div className="mt-2 flex items-center justify-between rounded-2xl border border-[#E2E0D8] bg-[#FFFFFF] p-2.5">
            <div className="flex items-center gap-2.5">
              <div className="rounded-lg border border-[#E2E0D8] bg-[#FFFFFF] p-1">
                <QRCodeSVG
                  value={PROFILE.github}
                  size={44}
                  bgColor="#FFFFFF"
                  fgColor="#141413"
                  level="M"
                />
              </div>
              <div>
                <p className="font-mono text-[8.5px] uppercase tracking-wider text-[#6B6963]">
                  Scan GitHub
                </p>
                <p className="font-mono text-[9.5px] font-semibold text-[#141413]">
                  /Sujal-neupane
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setInspectMode((v) => !v);
                if (onInspectRole) onInspectRole();
              }}
              className="inline-flex items-center gap-1 rounded-full bg-[#141413] px-2.5 py-1.5 font-mono text-[9px] font-medium text-[#F5F4F0] hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="h-2.5 w-2.5" />
              {inspectMode ? "Inspecting" : "Edit / Inspect"}
            </button>
          </div>
        </div>

        {/* BACK OF PHONE / ENGRAVED SPEC SHEET */}
        <div
          className="backface-hidden pointer-events-auto absolute inset-[13px] flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#181816] p-3.5 text-[#F5F4F0] border border-[#2E2E2B]"
          style={{ transform: "rotateY(180deg) translateZ(15px)" }}
        >
          {/* Top spacer to clear rear camera island */}
          <div>
            <div className="flex items-center justify-between pb-2">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#A3A098]">
                TECH SPEC // {PROFILE.passId}
              </span>
              <button
                type="button"
                onClick={handleToggleFlip}
                className="inline-flex items-center gap-1 rounded-full bg-[#F5F4F0] px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#141413] hover:bg-[#D94E34] hover:text-[#F5F4F0] transition-colors cursor-pointer"
              >
                <RotateCw className="h-2.5 w-2.5" />
                Front
              </button>
            </div>

            {/* Engraved Architecture Header (shifted left of camera island) */}
            <div className="mt-1 mr-16 rounded-xl border border-[#2E2E2B] bg-[#141413] p-2.5">
              <p className="font-mono text-[8.5px] uppercase tracking-wider text-[#A3A098]">
                Coordinates
              </p>
              <p className="font-mono text-[10px] font-semibold text-[#F5F4F0] tabular-nums">
                {PROFILE.coordinates}
              </p>
              <p className="mt-1 font-mono text-[8.5px] text-[#A3A098]">
                BSc (Hons) Computing
              </p>
            </div>

            {/* Interactive Skill Pills */}
            <div className="mt-3">
              <p className="mb-1.5 font-mono text-[9px] uppercase tracking-wider text-[#A3A098]">
                Tap Spec Pill to Inspect
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TECH_SPEC_PILLS.map((pill, idx) => (
                  <button
                    key={pill.label}
                    type="button"
                    onClick={() => setActiveSpecIndex(idx)}
                    className={`rounded-full px-2 py-1 font-mono text-[9px] transition-colors cursor-pointer ${
                      idx === activeSpecIndex
                        ? "bg-[#D94E34] text-[#F5F4F0] font-semibold"
                        : "bg-[#242422] text-[#E2E0D8] border border-[#343430] hover:border-[#F5F4F0]"
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Spec Readout */}
            <div className="mt-3 rounded-xl border border-[#2E2E2B] bg-[#141413] p-2.5">
              <p className="font-mono text-[9px] uppercase tracking-wider text-[#D97706]">
                {activeSpec.label}
              </p>
              <p className="mt-1 text-[10.5px] leading-snug text-[#F5F4F0]">
                {activeSpec.detail}
              </p>
            </div>
          </div>

          {/* Bottom Swing Toggle */}
          <div className="flex items-center justify-between border-t border-[#2E2E2B] pt-2.5">
            <span className="font-mono text-[8.5px] text-[#A3A098]">
              LANYARD PHYSICS
            </span>
            <button
              type="button"
              onClick={() => setIsSwinging((s) => !s)}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[9px] font-medium transition-colors cursor-pointer ${
                isSwinging
                  ? "bg-[#1E5631] text-[#F5F4F0]"
                  : "bg-[#242422] text-[#F5F4F0] border border-[#343430] hover:border-[#F5F4F0]"
              }`}
            >
              <Wind className="h-2.5 w-2.5" />
              {isSwinging ? "Swinging" : "Enable Swing"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Phone2DFallback({
  onInspectRole,
}: {
  reduceMotion: boolean;
  onInspectRole?: () => void;
}) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const activeRole = ROLE_SPECIALTIES[roleIndex];

  return (
    <div className="flex h-full w-full items-center justify-center p-4">
      <div className="w-[280px] rounded-[34px] border-[8px] border-[#141413] bg-[#F5F4F0] p-4 text-[#141413]">
        <div className="flex items-center justify-between pb-3">
          <span className="font-mono text-[10px] font-semibold">9:41</span>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="rounded-full bg-[#141413] px-2.5 py-0.5 font-mono text-[9px] text-[#F5F4F0] cursor-pointer"
          >
            {flipped ? "Front" : "Flip Pass"}
          </button>
        </div>

        {!flipped ? (
          <div className="space-y-3">
            <div className="rounded-2xl border border-[#E2E0D8] bg-[#FFFFFF] p-3">
              <h2 className="text-lg font-bold tracking-[-0.03em]">
                {PROFILE.name}
              </h2>
              <p className="text-xs text-[#6B6963]">Web &amp; Full-Stack Developer</p>
              <div className="mt-2.5 rounded-xl bg-[#F5F4F0] p-2.5 border border-[#E2E0D8]">
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-2 py-0.5 font-mono text-[9px] text-[#FFFFFF]"
                    style={{ backgroundColor: activeRole.accentColor }}
                  >
                    {activeRole.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setRoleIndex((i) => (i + 1) % ROLE_SPECIALTIES.length)
                    }
                    className="font-mono text-[9px] underline cursor-pointer"
                  >
                    Next
                  </button>
                </div>
                <p className="mt-1.5 text-[11px]">{activeRole.summary}</p>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-[#E2E0D8] bg-[#FFFFFF] p-2.5">
              <QRCodeSVG
                value={PROFILE.github}
                size={40}
                bgColor="#FFFFFF"
                fgColor="#141413"
              />
              <button
                type="button"
                onClick={onInspectRole}
                className="rounded-full bg-[#141413] px-3 py-1.5 font-mono text-[9px] text-[#F5F4F0] cursor-pointer"
              >
                Edit / Inspect
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-[#141413] p-3 text-[#F5F4F0] space-y-2">
            <p className="font-mono text-[9px] text-[#A3A098]">
              TECH SPEC // {PROFILE.passId}
            </p>
            <div className="flex flex-wrap gap-1">
              {TECH_SPEC_PILLS.slice(0, 6).map((p) => (
                <span
                  key={p.label}
                  className="rounded-full bg-[#242422] px-2 py-0.5 font-mono text-[9px]"
                >
                  {p.label}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
