"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const PARTICLE_COUNT = 2800;
const PLANE_Z = -6;
const REPULSE_RADIUS = 2.8;
const REPULSE_STRENGTH = 0.45;

export function HeroThree({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 0, 11);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const basePositions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    const accent = new THREE.Color(0x00ffe0);
    const dim = new THREE.Color(0x0a3d38);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3;
      const x = (Math.random() - 0.5) * 22;
      const y = (Math.random() - 0.5) * 14;
      const z = PLANE_Z + (Math.random() - 0.5) * 4;
      positions[ix] = x;
      positions[ix + 1] = y;
      positions[ix + 2] = z;
      basePositions[ix] = x;
      basePositions[ix + 1] = y;
      basePositions[ix + 2] = z;
      const t = Math.random();
      const c = accent.clone().lerp(dim, t * 0.85);
      colors[ix] = c.r;
      colors[ix + 1] = c.g;
      colors[ix + 2] = c.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const torusGeo = new THREE.TorusKnotGeometry(1.15, 0.32, 120, 16);
    const torusMat = new THREE.MeshBasicMaterial({
      color: 0x00ffe0,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.position.set(5.5, 2.2, PLANE_Z + 0.5);
    scene.add(torus);

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const interactionPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -PLANE_Z);
    const planeHit = new THREE.Vector3();
    const tmp = new THREE.Vector3();
    const tmpDir = new THREE.Vector3();

    let targetMouseX = 0;
    let targetMouseY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let t0 = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - t0) / 1000, 0.05);
      t0 = now;

      mouse.x += (targetMouseX - mouse.x) * 0.08;
      mouse.y += (targetMouseY - mouse.y) * 0.08;

      raycaster.setFromCamera(mouse, camera);
      const hit = raycaster.ray.intersectPlane(interactionPlane, planeHit);

      const posAttr = geometry.attributes.position;
      const arr = posAttr.array as Float32Array;

      if (hit) {
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const ix = i * 3;
          tmp.set(arr[ix], arr[ix + 1], arr[ix + 2]);
          tmpDir.subVectors(tmp, planeHit);
          const d = tmpDir.length();
          if (d < REPULSE_RADIUS && d > 0.001) {
            const force = (1 - d / REPULSE_RADIUS) * REPULSE_STRENGTH;
            tmpDir.normalize().multiplyScalar(force * dt * 60);
            arr[ix] += tmpDir.x;
            arr[ix + 1] += tmpDir.y;
            arr[ix + 2] += tmpDir.z * 0.3;
          }
          arr[ix] += (basePositions[ix] - arr[ix]) * 0.06;
          arr[ix + 1] += (basePositions[ix + 1] - arr[ix + 1]) * 0.06;
          arr[ix + 2] += (basePositions[ix + 2] - arr[ix + 2]) * 0.06;
        }
      } else {
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const ix = i * 3;
          arr[ix] += (basePositions[ix] - arr[ix]) * 0.08;
          arr[ix + 1] += (basePositions[ix + 1] - arr[ix + 1]) * 0.08;
          arr[ix + 2] += (basePositions[ix + 2] - arr[ix + 2]) * 0.08;
        }
      }

      posAttr.needsUpdate = true;

      torus.rotation.x += 0.22 * dt;
      torus.rotation.y += 0.35 * dt;
      const pulse = 1 + Math.sin(now * 0.002) * 0.04;
      torus.scale.setScalar(pulse);

      renderer.render(scene, camera);
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      geometry.dispose();
      material.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden
      style={{ contain: "strict" }}
    />
  );
}
