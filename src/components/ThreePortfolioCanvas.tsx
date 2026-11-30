"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { ProjectItem } from "@/data/portfolioData";

const PAPER = 0xf4f1eb;
const INK = 0x151515;
const LINE = 0xcbc6bb;
const SIGNAL = 0xee5b32;
const BLUE = 0x3157d5;
const GREEN = 0x2d6b4f;

function makeProjectTexture(project: ProjectItem) {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 800;
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);

  const accent = project.accentColor;
  context.fillStyle = "#f4f1eb";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = accent;
  context.fillRect(42, 42, 26, 26);
  context.fillStyle = "#151515";
  context.font = "22px monospace";
  context.fillText(`${project.code}   /   ${project.timeframe.toUpperCase()}`, 84, 62);
  context.strokeStyle = "#cbc6bb";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(42, 100);
  context.lineTo(558, 100);
  context.stroke();

  const titleWords = project.shortTitle.split(" ");
  const titleLines: string[] = [];
  let line = "";
  context.font = "600 68px Arial, sans-serif";
  for (const word of titleWords) {
    const next = line ? `${line} ${word}` : word;
    if (context.measureText(next).width > 500 && line) {
      titleLines.push(line);
      line = word;
    } else line = next;
  }
  if (line) titleLines.push(line);
  context.font = "600 68px Arial, sans-serif";
  context.fillStyle = "#151515";
  titleLines.slice(0, 3).forEach((text, row) => context.fillText(text, 42, 205 + row * 76));

  const artTop = 430;
  context.strokeStyle = accent;
  context.lineWidth = 5;
  context.beginPath();
  context.arc(300, artTop + 90, 92, -0.35, Math.PI * 1.55);
  context.stroke();
  context.fillStyle = accent;
  context.beginPath();
  context.arc(300, artTop + 90, 15, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#151515";
  context.lineWidth = 2;
  for (let stripe = 0; stripe < 5; stripe += 1) {
    context.beginPath();
    context.moveTo(118 + stripe * 12, artTop + 220);
    context.lineTo(482 - stripe * 12, artTop + 220);
    context.stroke();
  }
  context.fillStyle = "#77736b";
  context.font = "20px monospace";
  context.fillText(project.subtitle.toUpperCase().slice(0, 42), 42, 740);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function roundedPanelGeometry(width: number, height: number, depth: number) {
  const shape = new THREE.Shape();
  const radius = 0.13;
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 2 });
  geometry.center();
  return geometry;
}

export function ThreePortfolioCanvas({
  projects,
  activeIndex,
  reduceMotion,
  onActiveChange,
  onProjectSelect,
}: {
  projects: ProjectItem[];
  activeIndex: number;
  reduceMotion: boolean;
  onActiveChange: (index: number) => void;
  onProjectSelect: (id: string) => void;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const activeRef = useRef(activeIndex);
  const motionRef = useRef(reduceMotion);
  const activeChangeRef = useRef(onActiveChange);
  const projectSelectRef = useRef(onProjectSelect);

  useEffect(() => { activeRef.current = activeIndex; }, [activeIndex]);
  useEffect(() => { motionRef.current = reduceMotion; }, [reduceMotion]);
  useEffect(() => { activeChangeRef.current = onActiveChange; }, [onActiveChange]);
  useEffect(() => { projectSelectRef.current = onProjectSelect; }, [onProjectSelect]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || projects.length === 0) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      setWebglAvailable(false);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor(PAPER, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);
    renderer.domElement.tabIndex = 0;
    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.setAttribute("role", "application");
    renderer.domElement.setAttribute("aria-label", "Interactive 3D project constellation. Drag to orbit, click a project to open it, or use the arrow keys.");

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
    camera.position.set(0, 0, 15.8);
    const ambient = new THREE.AmbientLight(0xffffff, 1.7);
    const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.2);
    keyLight.position.set(-4, 6, 8);
    const fillLight = new THREE.DirectionalLight(0xd5d9e8, 0.75);
    fillLight.position.set(5, -3, 2);
    scene.add(ambient, keyLight, fillLight);

    const carousel = new THREE.Group();
    scene.add(carousel);
    const cardMeshes: THREE.Object3D[] = [];
    const cardGroups: THREE.Group[] = [];
    const textures: THREE.Texture[] = [];
    const cardGeometry = roundedPanelGeometry(2.05, 2.74, 0.12);
    const panelMaterial = new THREE.MeshStandardMaterial({ color: INK, roughness: 0.52, metalness: 0.08 });
    const faceGeometry = new THREE.PlaneGeometry(1.88, 2.5);
    const ringRadius = 3.15;
    const step = (Math.PI * 2) / projects.length;

    projects.forEach((project, index) => {
      const angle = index * step;
      const group = new THREE.Group();
      group.position.set(Math.sin(angle) * ringRadius, Math.sin(angle * 2) * 0.16, Math.cos(angle) * ringRadius);
      group.rotation.y = angle;
      group.userData.projectIndex = index;

      const body = new THREE.Mesh(cardGeometry, panelMaterial);
      body.userData.projectIndex = index;
      group.add(body);
      cardMeshes.push(body);

      const texture = makeProjectTexture(project);
      textures.push(texture);
      const face = new THREE.Mesh(faceGeometry, new THREE.MeshBasicMaterial({ map: texture, toneMapped: false, side: THREE.DoubleSide }));
      face.position.z = 0.105;
      face.userData.projectIndex = index;
      group.add(face);
      cardMeshes.push(face);
      carousel.add(group);
      cardGroups.push(group);
    });

    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(ringRadius, 0.012, 6, 120),
      new THREE.MeshBasicMaterial({ color: LINE, transparent: true, opacity: 0.85 }),
    );
    orbit.rotation.x = Math.PI * 0.5;
    scene.add(orbit);

    const innerOrbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.05, 0.009, 5, 90),
      new THREE.MeshBasicMaterial({ color: SIGNAL }),
    );
    innerOrbit.rotation.set(0.7, 0.25, 0.15);
    scene.add(innerOrbit);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.5, 1),
      new THREE.MeshStandardMaterial({ color: INK, roughness: 0.32, metalness: 0.42, flatShading: true }),
    );
    scene.add(core);

    const satelliteColors = [SIGNAL, BLUE, GREEN];
    const satellites = satelliteColors.map((color, index) => {
      const satellite = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.12, 0),
        new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.18, flatShading: true }),
      );
      satellite.userData.phase = index * ((Math.PI * 2) / satelliteColors.length);
      scene.add(satellite);
      return satellite;
    });

    const pointer = new THREE.Vector2();
    const raycaster = new THREE.Raycaster();
    const pointerDown = new THREE.Vector2();
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const drag = { active: false, lastX: 0, offset: 0 };
    let hoveredIndex = -1;

    const pick = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(cardMeshes, false)[0];
      return typeof hit?.object.userData.projectIndex === "number" ? hit.object.userData.projectIndex as number : -1;
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerTarget.x = ((event.clientX / window.innerWidth) * 2 - 1) * 0.035;
      pointerTarget.y = ((event.clientY / window.innerHeight) * 2 - 1) * 0.025;
      if (drag.active) {
        const deltaX = event.clientX - drag.lastX;
        drag.offset += deltaX * 0.006;
        drag.lastX = event.clientX;
      } else {
        const index = pick(event);
        renderer.domElement.style.cursor = index >= 0 ? "pointer" : "grab";
        if (index !== hoveredIndex) {
          hoveredIndex = index;
          if (index >= 0) activeChangeRef.current(index);
        }
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      drag.active = true;
      drag.lastX = event.clientX;
      pointerDown.set(event.clientX, event.clientY);
      renderer.domElement.setPointerCapture(event.pointerId);
      renderer.domElement.style.cursor = "grabbing";
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (!drag.active) return;
      drag.active = false;
      renderer.domElement.style.cursor = "grab";
      const movement = Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y);
      if (movement < 6) {
        const index = pick(event);
        if (index >= 0) {
          activeChangeRef.current(index);
          projectSelectRef.current(projects[index].id);
        }
      } else {
        const stepsMoved = Math.round(drag.offset / step);
        const nextIndex = (activeRef.current - stepsMoved + projects.length) % projects.length;
        drag.offset = 0;
        activeChangeRef.current(nextIndex);
      }
    };
    const handlePointerLeave = () => {
      hoveredIndex = -1;
      renderer.domElement.style.cursor = "grab";
    };
    const handlePointerCancel = () => {
      drag.active = false;
      renderer.domElement.style.cursor = "grab";
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Enter") return;
      event.preventDefault();
      if (event.key === "Enter") projectSelectRef.current(projects[activeRef.current].id);
      else activeChangeRef.current((activeRef.current + (event.key === "ArrowRight" ? 1 : -1) + projects.length) % projects.length);
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);
    renderer.domElement.addEventListener("pointercancel", handlePointerCancel);
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);
    renderer.domElement.addEventListener("keydown", handleKeyDown);

    const resizeObserver = new ResizeObserver(() => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      const compact = width < 600;
      camera.position.z = compact ? 9.2 : 15.8;
      carousel.scale.setScalar(compact ? 0.76 : 1);
      orbit.scale.setScalar(compact ? 0.76 : 1);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(mount);

    const clock = new THREE.Clock();
    let isInView = false;
    let frame = 0;
    const animate = () => {
      if (!isInView || document.hidden) {
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.04);
      const elapsed = clock.elapsedTime;
      const focused = activeRef.current;
      const targetRotation = -(focused * step) + drag.offset;
      carousel.rotation.y += (targetRotation - carousel.rotation.y) * (motionRef.current ? 1 : Math.min(1, delta * 5.5));
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.04;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.04;
      carousel.rotation.x = pointerCurrent.y + (motionRef.current ? 0 : Math.sin(elapsed * 0.3) * 0.012);
      carousel.rotation.z = pointerCurrent.x;
      const animationTime = motionRef.current ? 0 : elapsed;
      if (!motionRef.current) {
        core.rotation.x += delta * 0.18;
        core.rotation.y -= delta * 0.22;
        innerOrbit.rotation.y += delta * 0.12;
        innerOrbit.rotation.z -= delta * 0.08;
      }
      satellites.forEach((satellite) => {
        const phase = satellite.userData.phase as number;
        satellite.position.set(Math.cos(animationTime * 0.4 + phase) * 1.2, Math.sin(animationTime * 0.65 + phase) * 0.48, Math.sin(animationTime * 0.4 + phase) * 0.8);
      });
      cardGroups.forEach((group, index) => {
        const relative = Math.atan2(Math.sin(index * step + carousel.rotation.y), Math.cos(index * step + carousel.rotation.y));
        const selected = Math.abs(relative) < step * 0.48;
        const scale = selected ? 1.04 : 0.78;
        const breath = motionRef.current ? 0 : Math.sin(elapsed * 0.75 + index) * 0.018;
        group.scale.setScalar(scale + breath);
      });
      camera.position.x += (pointerCurrent.x * 2.8 - camera.position.x) * 0.025;
      camera.position.y += (-pointerCurrent.y * 2.3 - camera.position.y) * 0.025;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    const startRendering = () => {
      if (isInView && !document.hidden && frame === 0) frame = requestAnimationFrame(animate);
    };
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isInView = entry.isIntersecting;
      if (isInView) startRendering();
      else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }, { threshold: 0 });
    const handleVisibilityChange = () => {
      if (document.hidden && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else startRendering();
    };
    visibilityObserver.observe(mount);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      cancelAnimationFrame(frame);
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      renderer.domElement.removeEventListener("pointercancel", handlePointerCancel);
      renderer.domElement.removeEventListener("pointerleave", handlePointerLeave);
      renderer.domElement.removeEventListener("keydown", handleKeyDown);
      cardGeometry.dispose();
      faceGeometry.dispose();
      panelMaterial.dispose();
      textures.forEach((texture) => texture.dispose());
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh && object.material !== panelMaterial) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [projects]);

  return (
    <div className="relative h-full min-h-[320px] w-full">
      {webglAvailable ? <div ref={mountRef} className="absolute inset-0" /> : (
        <div className="absolute inset-0 flex flex-col justify-center gap-5 px-8">
          <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">Interactive project index</p>
          {projects.map((project, index) => <button key={project.id} type="button" onClick={() => { onActiveChange(index); onProjectSelect(project.id); }} className="flex items-baseline gap-4 border-b hairline py-3 text-left">
            <span className="font-mono text-[10px] text-[var(--signal)]">0{index + 1}</span><span className="text-lg tracking-tight">{project.shortTitle}</span>
          </button>)}
        </div>
      )}
      {webglAvailable && <div className="pointer-events-none absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap font-mono text-[9px] uppercase tracking-[.15em] text-[var(--muted)]">
        <span className="h-px w-6 bg-[var(--line)]" />
        Drag to orbit <span className="text-[var(--signal)]">·</span> Click a card to open
        <span className="h-px w-6 bg-[var(--line)]" />
      </div>}
    </div>
  );
}
