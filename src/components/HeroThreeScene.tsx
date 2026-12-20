"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroThreeScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 10.5);

    // Warm morning editorial studio lighting
    const ambient = new THREE.AmbientLight(0xfffaf2, 1.55);
    scene.add(ambient);

    const keySun = new THREE.DirectionalLight(0xfff3e4, 1.85);
    keySun.position.set(-7, 8, 8);
    scene.add(keySun);

    const terracottaLight = new THREE.DirectionalLight(0xd95d39, 1.9);
    terracottaLight.position.set(8, 3, 6);
    scene.add(terracottaLight);

    const espressoRim = new THREE.DirectionalLight(0x1f1a17, 0.7);
    espressoRim.position.set(-6, -6, 4);
    scene.add(espressoRim);

    const warmFill = new THREE.PointLight(0xf6dfd2, 2.2, 28);
    warmFill.position.set(0, 2, 6);
    scene.add(warmFill);

    // Brand materials (strict Terracotta, Sand Clay, Warm Cream, Espresso)
    const clayGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8dfd5,
      metalness: 0.04,
      roughness: 0.22,
      transmission: 0.42,
      thickness: 1.2,
      transparent: true,
      opacity: 0.88,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
    });

    const terracottaMat = new THREE.MeshPhysicalMaterial({
      color: 0xd95d39,
      metalness: 0.08,
      roughness: 0.26,
      transparent: true,
      opacity: 0.82,
      clearcoat: 0.45,
      clearcoatRoughness: 0.24,
    });

    const terracottaSoftMat = new THREE.MeshPhysicalMaterial({
      color: 0xc85332,
      metalness: 0.05,
      roughness: 0.34,
      transparent: true,
      opacity: 0.36,
      clearcoat: 0.5,
      side: THREE.DoubleSide,
    });

    const espressoMat = new THREE.MeshStandardMaterial({
      color: 0x1f1a17,
      metalness: 0.18,
      roughness: 0.42,
      transparent: true,
      opacity: 0.86,
    });

    const wireTerracottaMat = new THREE.MeshBasicMaterial({
      color: 0xd95d39,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    const wireEspressoMat = new THREE.MeshBasicMaterial({
      color: 0x1f1a17,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });

    // Collections for clean disposal & animation
    const geometries: THREE.BufferGeometry[] = [];
    const registerGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };

    const root = new THREE.Group();
    scene.add(root);

    const leftCluster = new THREE.Group();
    const rightCluster = new THREE.Group();
    root.add(leftCluster);
    root.add(rightCluster);

    // ------------------------------------------------------------
    // RIGHT CLUSTER: Hero Geometric "L" Prism (Libream Mark)
    // ------------------------------------------------------------
    const lShape = new THREE.Shape();
    lShape.moveTo(-0.58, -0.78);
    lShape.lineTo(0.82, -0.78);
    lShape.lineTo(0.82, -0.34);
    lShape.lineTo(-0.14, -0.34);
    lShape.lineTo(-0.14, 0.92);
    lShape.lineTo(-0.58, 0.92);
    lShape.closePath();

    const lGeo = registerGeo(
      new THREE.ExtrudeGeometry(lShape, {
        depth: 0.22,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.05,
        bevelThickness: 0.05,
      })
    );
    lGeo.center();

    const mainL = new THREE.Mesh(lGeo, terracottaMat);
    mainL.scale.setScalar(1.32);
    mainL.position.set(0.2, 0.55, -0.3);
    mainL.rotation.set(0.22, -0.45, 0.08);
    rightCluster.add(mainL);

    const outerL = new THREE.Mesh(lGeo, clayGlassMat);
    outerL.scale.setScalar(1.56);
    outerL.position.set(0.55, 0.25, -0.9);
    outerL.rotation.set(0.18, -0.38, 0.06);
    rightCluster.add(outerL);

    const mainLWire = new THREE.Mesh(lGeo, wireEspressoMat);
    mainLWire.scale.setScalar(1.7);
    mainLWire.position.copy(outerL.position);
    mainLWire.rotation.copy(outerL.rotation);
    rightCluster.add(mainLWire);

    // Interlocking design & code orbit rings
    const ringGeo1 = registerGeo(new THREE.TorusGeometry(1.78, 0.024, 16, 96));
    const ring1 = new THREE.Mesh(ringGeo1, terracottaMat);
    ring1.position.set(0.35, 0.4, -0.65);
    ring1.rotation.set(1.08, 0.35, 0.12);
    rightCluster.add(ring1);

    const ringGeo2 = registerGeo(new THREE.TorusGeometry(2.15, 0.015, 12, 96));
    const ring2 = new THREE.Mesh(ringGeo2, espressoMat);
    ring2.position.set(0.35, 0.4, -0.95);
    ring2.rotation.set(0.75, -0.42, 0.25);
    rightCluster.add(ring2);

    // Analytics rising bar facets (bottom right)
    const barGroup = new THREE.Group();
    const barHeights = [0.42, 0.72, 1.08];
    barHeights.forEach((h, i) => {
      const bGeo = registerGeo(new THREE.BoxGeometry(0.22, h, 0.22));
      const bMesh = new THREE.Mesh(
        bGeo,
        i === 2 ? terracottaMat : i === 1 ? clayGlassMat : espressoMat
      );
      bMesh.position.set((i - 1) * 0.34, h / 2 - 0.55, 0);
      barGroup.add(bMesh);
    });
    barGroup.position.set(-0.6, -1.65, 0.35);
    barGroup.rotation.set(0.18, -0.42, 0);
    rightCluster.add(barGroup);

    // ------------------------------------------------------------
    // LEFT CLUSTER: Modular Cards, Smartphone, Origami & AI Nodes
    // ------------------------------------------------------------
    // Stacked modular portal cards
    const cardGeo = registerGeo(new THREE.BoxGeometry(1.55, 0.96, 0.07));
    const cardBack = new THREE.Mesh(cardGeo, clayGlassMat);
    cardBack.position.set(-0.35, 0.95, -0.8);
    cardBack.rotation.set(0.2, 0.45, -0.14);
    leftCluster.add(cardBack);

    const cardMid = new THREE.Mesh(cardGeo, terracottaSoftMat);
    cardMid.scale.setScalar(0.84);
    cardMid.position.set(0.05, 0.65, -0.35);
    cardMid.rotation.set(0.22, 0.38, -0.1);
    leftCluster.add(cardMid);

    // Origami faceted shard (speed / AI automation)
    const shardGeo = registerGeo(new THREE.OctahedronGeometry(0.76, 0));
    const shard = new THREE.Mesh(shardGeo, terracottaMat);
    shard.scale.set(0.75, 1.35, 0.75);
    shard.position.set(-0.95, -0.95, -0.1);
    leftCluster.add(shard);

    const shardWire = new THREE.Mesh(shardGeo, wireTerracottaMat);
    shardWire.scale.set(0.9, 1.55, 0.9);
    shardWire.position.copy(shard.position);
    leftCluster.add(shardWire);

    // Minimalist matte smartphone silhouette (Mobile Apps)
    const phoneGeo = registerGeo(new THREE.BoxGeometry(0.58, 1.12, 0.09));
    const phone = new THREE.Mesh(phoneGeo, espressoMat);
    phone.position.set(0.42, -1.35, 0.15);
    phone.rotation.set(-0.18, 0.48, 0.12);
    leftCluster.add(phone);

    // Dot sphere ("dot on i" signature accent)
    const dotGeo = registerGeo(new THREE.SphereGeometry(0.22, 32, 32));
    const dotAccent = new THREE.Mesh(dotGeo, terracottaMat);
    dotAccent.position.set(0.65, 1.65, 0.1);
    leftCluster.add(dotAccent);

    // ------------------------------------------------------------
    // FLOWING TERRACOTTA RIBBONS (Sweeping softly along outer edges)
    // ------------------------------------------------------------
    const createRibbon = (
      pts: THREE.Vector3[],
      radius: number,
      material: THREE.Material
    ) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const tGeo = registerGeo(new THREE.TubeGeometry(curve, 72, radius, 12, false));
      const mesh = new THREE.Mesh(tGeo, material);
      root.add(mesh);
      return mesh;
    };

    const ribbonLeft = createRibbon(
      [
        new THREE.Vector3(-8.5, -2.6, -2.5),
        new THREE.Vector3(-5.8, -0.8, -1.6),
        new THREE.Vector3(-5.1, 1.4, -2.1),
        new THREE.Vector3(-7.4, 3.2, -3.0),
      ],
      0.16,
      terracottaSoftMat
    );

    const ribbonRight = createRibbon(
      [
        new THREE.Vector3(8.8, 2.8, -2.8),
        new THREE.Vector3(5.9, 1.1, -1.6),
        new THREE.Vector3(5.3, -1.3, -2.0),
        new THREE.Vector3(7.9, -3.1, -3.2),
      ],
      0.15,
      clayGlassMat
    );

    // Fine terracotta arc ribbon spanning top outer edge
    const ribbonArc = createRibbon(
      [
        new THREE.Vector3(-6.8, 3.0, -3.6),
        new THREE.Vector3(-2.6, 3.55, -4.0),
        new THREE.Vector3(2.8, 3.35, -3.8),
        new THREE.Vector3(7.0, 2.5, -3.2),
      ],
      0.045,
      terracottaMat
    );

    // Responsive X spread so center typography is ALWAYS wide open
    const getSpread = (w: number) => {
      if (w < 640) return 2.9;
      if (w < 1024) return 4.2;
      return 5.45;
    };

    let targetSpread = getSpread(width);
    leftCluster.position.set(-targetSpread * 0.35, 0, 0);
    rightCluster.position.set(targetSpread * 0.35, 0, 0);

    // Pointer & scroll state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      scrollProgress = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      targetSpread = getSpread(w);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    // Opening curtain reveal easing (0 -> 1 over ~1.4s)
    const startTime = performance.now();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) * 0.001;
      const revealRaw = Math.min(1, elapsed / 1.35);
      const reveal = 1 - Math.pow(1 - revealRaw, 3); // cubic ease-out

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      // Graceful curtain glide outward from center to outer margins
      const spreadX = targetSpread * (0.32 + 0.68 * reveal);
      leftCluster.position.x = -spreadX + pointer.x * 0.28;
      leftCluster.position.y = pointer.y * 0.22 + scrollProgress * 0.85;
      rightCluster.position.x = spreadX + pointer.x * 0.28;
      rightCluster.position.y = pointer.y * 0.22 - scrollProgress * 0.75;

      if (!prefersReduced) {
        // Right cluster kinetic life
        mainL.rotation.x = 0.22 + Math.sin(elapsed * 0.55) * 0.14 + pointer.y * 0.24;
        mainL.rotation.y = -0.45 + Math.cos(elapsed * 0.42) * 0.18 + pointer.x * 0.3;
        outerL.rotation.x = 0.18 + Math.sin(elapsed * 0.45 + 0.6) * 0.12;
        outerL.rotation.y = -0.38 + Math.cos(elapsed * 0.38 + 0.6) * 0.15;
        mainLWire.rotation.copy(outerL.rotation);

        ring1.rotation.z = elapsed * 0.22 + pointer.x * 0.35;
        ring2.rotation.z = -elapsed * 0.16 - pointer.y * 0.25;

        barGroup.rotation.y = -0.42 + Math.sin(elapsed * 0.6) * 0.22;
        barGroup.position.y = -1.65 + Math.sin(elapsed * 0.9) * 0.12;

        // Left cluster kinetic life
        cardBack.rotation.y = 0.45 + Math.sin(elapsed * 0.48) * 0.14;
        cardBack.position.y = 0.95 + Math.cos(elapsed * 0.65) * 0.12;
        cardMid.rotation.y = 0.38 + Math.cos(elapsed * 0.55) * 0.16;
        cardMid.position.y = 0.65 + Math.sin(elapsed * 0.75) * 0.1;

        shard.rotation.x = elapsed * 0.42 + pointer.y * 0.4;
        shard.rotation.y = elapsed * 0.32 + pointer.x * 0.4;
        shardWire.rotation.copy(shard.rotation);

        phone.rotation.y = 0.48 + Math.sin(elapsed * 0.62) * 0.18;
        phone.position.y = -1.35 + Math.cos(elapsed * 0.8) * 0.14;

        dotAccent.position.y = 1.65 + Math.sin(elapsed * 1.1) * 0.16;

        // Flowing ribbons gentle wave
        ribbonLeft.position.y = Math.sin(elapsed * 0.35) * 0.25;
        ribbonRight.position.y = Math.cos(elapsed * 0.32) * 0.25;
        ribbonArc.position.y = Math.sin(elapsed * 0.28 + 1.0) * 0.14;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      geometries.forEach((g) => g.dispose());
      clayGlassMat.dispose();
      terracottaMat.dispose();
      terracottaSoftMat.dispose();
      espressoMat.dispose();
      wireTerracottaMat.dispose();
      wireEspressoMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    />
  );
}
