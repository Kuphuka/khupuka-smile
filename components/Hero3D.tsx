"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // --- phone group -------------------------------------------------
    const phone = new THREE.Group();

    const bodyGeo = new RoundedBoxGeometry(2.1, 4.3, 0.28, 6, 0.32);
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#101012"),
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    phone.add(body);

    const screenGeo = new THREE.PlaneGeometry(1.9, 4.1);
    const screenMat = new THREE.MeshBasicMaterial({ color: new THREE.Color("#0a0a0c") });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.z = 0.145;
    phone.add(screen);

    // subtle screen "canvas texture" glow that cycles, mimics app grid without any real logos
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#0a0a0c";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const cols = 4;
      const rows = 6;
      const pad = 24;
      const cell = (canvas.width - pad * 2) / cols;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = pad + c * cell + cell / 2;
          const y = 90 + r * cell + cell / 2;
          const grad = ctx.createLinearGradient(x - 20, y - 20, x + 20, y + 20);
          grad.addColorStop(0, "rgba(255,255,255,0.10)");
          grad.addColorStop(1, "rgba(255,255,255,0.02)");
          ctx.fillStyle = grad;
          const s = cell * 0.62;
          const rr = 12;
          ctx.beginPath();
          ctx.moveTo(x - s / 2 + rr, y - s / 2);
          ctx.arcTo(x + s / 2, y - s / 2, x + s / 2, y + s / 2, rr);
          ctx.arcTo(x + s / 2, y + s / 2, x - s / 2, y + s / 2, rr);
          ctx.arcTo(x - s / 2, y + s / 2, x - s / 2, y - s / 2, rr);
          ctx.arcTo(x - s / 2, y - s / 2, x + s / 2, y - s / 2, rr);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    const gridMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.9 });
    const grid = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 4.1), gridMat);
    grid.position.z = 0.15;
    phone.add(grid);

    phone.rotation.y = -0.45;
    phone.rotation.x = 0.08;
    scene.add(phone);

    // --- lighting ------------------------------------------------------
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(4, 5, 6);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xffffff, 0.6);
    rim.position.set(-5, -2, -4);
    scene.add(rim);

    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    // soft floor glow via a large transparent circle (kept subtle, no ground plane shadow)
    const haloGeo = new THREE.CircleGeometry(3.2, 48);
    const haloMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#f5f5f7"),
      transparent: true,
      opacity: 0.5,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.z = -2.5;
    scene.add(halo);

    let frame = 0;
    let floatT = 0;
    const clock = new THREE.Clock();

    function animate() {
      frame = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      if (!prefersReducedMotion) {
        floatT += dt;
        phone.position.y = Math.sin(floatT * 0.9) * 0.18;
        phone.rotation.y += dt * 0.18;
      }
      renderer.render(scene, camera);
    }
    animate();

    // scroll-driven rotation, additive to the ambient float
    let st: ScrollTrigger | undefined;
    if (!prefersReducedMotion) {
      st = ScrollTrigger.create({
        trigger: mount,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          phone.rotation.x = 0.08 + self.progress * 0.6;
        },
      });
    }

    function handleResize() {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
      st?.kill();
      renderer.dispose();
      bodyGeo.dispose();
      screenGeo.dispose();
      gridMat.dispose();
      tex.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="h-[380px] w-full max-w-[420px] mx-auto md:h-[560px] md:max-w-none animate-float"
      aria-hidden="true"
    />
  );
}
