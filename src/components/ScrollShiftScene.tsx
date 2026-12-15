'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollShiftSceneProps {
  isRtl?: boolean;
}

type RouteMood = 'home' | 'showcase' | 'utility' | 'subtle';

function getRouteMood(pathname: string): RouteMood {
  const clean = pathname.replace(/^\/(en|ar)(\/|$)/, '/');
  if (clean === '/' || clean === '') return 'home';
  if (clean.startsWith('/privacy') || clean.startsWith('/terms')) return 'subtle';
  if (
    clean.startsWith('/tools') ||
    clean.startsWith('/demo') ||
    clean.startsWith('/compare')
  ) {
    return 'utility';
  }
  return 'showcase';
}

interface BlockSpec {
  mesh: THREE.Mesh;
  scatterPos: THREE.Vector3;
  scatterRot: THREE.Euler;
  gridPos: THREE.Vector3;
  layerPos: THREE.Vector3;
  phase: number;
  row: number;
  col: number;
}

function createRoundedBlockGeometry(
  width: number,
  height: number,
  depth: number,
  radius: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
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

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.04,
    bevelSegments: 3,
    curveSegments: 8,
  });

  geo.center();
  return geo;
}

export default function ScrollShiftScene({ isRtl = false }: ScrollShiftSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  const scrollStateRef = useRef({
    assemble: 0,
    layer: 0,
    rigX: 2.35,
    rigY: 0.1,
    rigZ: -0.4,
    rotX: 0.18,
    rotY: -0.35,
    rotZ: 0.06,
    scale: 0.92,
    ringScale: 1,
  });

  // 1. Mount Three.js scene once for the entire [lang] layout (no WebGL flicker on navigation)
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isMobile = window.innerWidth < 768;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const rtlSign = isRtl ? -1 : 1;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const getDpr = () =>
      Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);

    renderer.setPixelRatio(getDpr());
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.15, isMobile ? 11.2 : 8.8);

    // Lighting
    scene.add(new THREE.AmbientLight(0xe0f2fe, 0.8));

    const keyLight = new THREE.DirectionalLight(0xf0f6fc, 2.2);
    keyLight.position.set(5 * rtlSign, 6, 7);
    scene.add(keyLight);

    const accentRim = new THREE.DirectionalLight(0x0284c7, 2.5);
    accentRim.position.set(-6 * rtlSign, -3, 4);
    scene.add(accentRim);

    const iceAccentLight = new THREE.PointLight(0x7dd3fc, 3.0, 18);
    iceAccentLight.position.set(3.2 * rtlSign, 2.4, 3.5);
    scene.add(iceAccentLight);

    const rig = new THREE.Group();
    scene.add(rig);

    // Materials
    const matMidnightNavy = new THREE.MeshStandardMaterial({
      color: 0x0f3460,
      metalness: 0.42,
      roughness: 0.24,
      emissive: 0x07162b,
      emissiveIntensity: 0.45,
    });

    const matGlacialAccent = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.32,
      roughness: 0.2,
      emissive: 0x0369a1,
      emissiveIntensity: 0.35,
    });

    const matIceHighlight = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.68,
      roughness: 0.18,
      emissive: 0x0284c7,
      emissiveIntensity: 0.32,
    });

    const matArcticSurface = new THREE.MeshStandardMaterial({
      color: 0xe2eef9,
      metalness: 0.18,
      roughness: 0.26,
      emissive: 0x1e3a5f,
      emissiveIntensity: 0.1,
    });

    const matIceWire = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      metalness: 0.5,
      roughness: 0.25,
      transparent: true,
      opacity: 0.28,
      wireframe: true,
    });

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [
      matMidnightNavy,
      matGlacialAccent,
      matIceHighlight,
      matArcticSurface,
      matIceWire,
    ];

    // 15 tactile 3D shift blocks
    const blockWidths = [1.05, 1.35, 0.9, 1.25, 1.0];
    const blockGeos = blockWidths.map((w) => {
      const g = createRoundedBlockGeometry(w, 0.42, 0.16, 0.11);
      geometries.push(g);
      return g;
    });

    const blockPalette = [
      matMidnightNavy,
      matGlacialAccent,
      matIceHighlight,
      matMidnightNavy,
      matArcticSurface,
    ];

    const blocks: BlockSpec[] = [];
    const rows = 3;
    const cols = 5;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const geo = blockGeos[(c + r) % blockGeos.length];
        const mat =
          (r === 1 && c === 2) || (r === 0 && c === 4) || (r === 2 && c === 1)
            ? matIceHighlight
            : blockPalette[(idx + r) % blockPalette.length];

        const mesh = new THREE.Mesh(geo, mat);

        const gridPos = new THREE.Vector3(
          (c - 2) * 1.22,
          (1 - r) * 0.68,
          (r - 1) * 0.08
        );

        const angle = (idx / (rows * cols)) * Math.PI * 2;
        const radius = 2.0 + (idx % 3) * 0.72;
        const scatterPos = new THREE.Vector3(
          Math.cos(angle) * radius * 1.15,
          Math.sin(angle) * radius * 0.78,
          ((idx % 5) - 2) * 0.58
        );
        const scatterRot = new THREE.Euler(
          ((idx % 4) - 1.5) * 0.35,
          ((idx % 5) - 2) * 0.3,
          ((idx % 3) - 1) * 0.22
        );

        const layerPos = new THREE.Vector3(
          (c - 2) * 1.32,
          (1 - r) * 0.95,
          (1 - r) * 1.15 + Math.sin(c * 0.9) * 0.25
        );

        mesh.position.copy(scatterPos);
        mesh.rotation.copy(scatterRot);
        rig.add(mesh);

        blocks.push({
          mesh,
          scatterPos,
          scatterRot,
          gridPos,
          layerPos,
          phase: idx * 0.55,
          row: r,
          col: c,
        });
      }
    }

    const ringGeo = new THREE.TorusGeometry(3.35, 0.018, 12, 96);
    geometries.push(ringGeo);
    const ringMesh = new THREE.Mesh(ringGeo, matIceHighlight);
    ringMesh.rotation.set(Math.PI * 0.36, 0.22, 0.15);
    rig.add(ringMesh);

    const outerHaloGeo = new THREE.IcosahedronGeometry(3.9, 1);
    geometries.push(outerHaloGeo);
    const outerHalo = new THREE.Mesh(outerHaloGeo, matIceWire);
    rig.add(outerHalo);

    const particleCount = isMobile ? 45 : 110;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 16;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 9 - 1.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );
    geometries.push(particleGeo);

    const particleMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: isMobile ? 0.055 : 0.045,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    materials.push(particleMat);
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const applyStateToRig = (
      elapsed: number,
      pointerX: number,
      pointerY: number
    ) => {
      const s = scrollStateRef.current;
      rig.position.set(
        s.rigX + pointerX * 0.35,
        s.rigY + pointerY * 0.22 + Math.sin(elapsed * 0.65) * 0.1,
        s.rigZ
      );
      rig.rotation.set(
        s.rotX + pointerY * 0.12,
        s.rotY + pointerX * 0.18 + elapsed * 0.04,
        s.rotZ
      );
      rig.scale.setScalar(s.scale);

      ringMesh.rotation.z = elapsed * 0.12;
      ringMesh.scale.setScalar(s.ringScale);

      outerHalo.rotation.y = -elapsed * 0.05;
      outerHalo.rotation.x = elapsed * 0.03;

      particles.rotation.y = elapsed * 0.02;

      const a = s.assemble;
      const l = s.layer;

      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        const floatY =
          Math.sin(elapsed * 1.15 + b.phase) * 0.07 * (1 - a * 0.55);

        const gx = THREE.MathUtils.lerp(b.scatterPos.x, b.gridPos.x, a);
        const gy = THREE.MathUtils.lerp(b.scatterPos.y, b.gridPos.y, a);
        const gz = THREE.MathUtils.lerp(b.scatterPos.z, b.gridPos.z, a);

        b.mesh.position.set(
          THREE.MathUtils.lerp(gx, b.layerPos.x, l),
          THREE.MathUtils.lerp(gy, b.layerPos.y, l) + floatY,
          THREE.MathUtils.lerp(gz, b.layerPos.z, l)
        );

        const targetRotX = THREE.MathUtils.lerp(b.scatterRot.x, l * 0.12, a);
        const targetRotY = THREE.MathUtils.lerp(
          b.scatterRot.y,
          Math.sin(elapsed * 0.7 + b.col * 0.5) * 0.08 * l,
          a
        );
        const targetRotZ = THREE.MathUtils.lerp(b.scatterRot.z, 0, a);

        b.mesh.rotation.set(targetRotX, targetRotY, targetRotZ);
      }
    };

    applyStateToRig(0, 0, 0);
    renderer.render(scene, camera);

    if (prefersReducedMotion) {
      return () => {
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (!isFinePointer) return;
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getDpr());
      renderer.setSize(w, h);
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize, { passive: true });

    const clock = new THREE.Clock();
    let rafId = 0;
    let isHidden = document.hidden;

    const tick = () => {
      if (isHidden) return;
      rafId = window.requestAnimationFrame(tick);

      const elapsed = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      applyStateToRig(elapsed, pointer.x, pointer.y);
      renderer.render(scene, camera);
    };

    const onVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden) {
        clock.getDelta();
        tick();
      } else {
        window.cancelAnimationFrame(rafId);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isRtl]);

  // 2. Rebuild GSAP ScrollTrigger choreography on every route change
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const isMobile = window.innerWidth < 768;
    const rtlSign = isRtl ? -1 : 1;
    const mood = getRouteMood(pathname);
    const state = scrollStateRef.current;

    // Reset initial state cleanly per route mood
    if (mood === 'home') {
      Object.assign(state, {
        assemble: 0,
        layer: 0,
        rigX: (isMobile ? 0.4 : 2.35) * rtlSign,
        rigY: isMobile ? 0.35 : 0.1,
        rigZ: isMobile ? -1.4 : -0.4,
        rotX: 0.18,
        rotY: -0.35 * rtlSign,
        rotZ: 0.06 * rtlSign,
        scale: isMobile ? 0.72 : 0.92,
        ringScale: 1,
      });
    } else if (mood === 'showcase') {
      // Features, Solutions, Pricing, About, Security: start as sleek angled shift grid
      Object.assign(state, {
        assemble: 0.85,
        layer: 0.15,
        rigX: (isMobile ? 0.3 : 2.45) * rtlSign,
        rigY: 0.25,
        rigZ: isMobile ? -1.7 : -0.8,
        rotX: 0.26,
        rotY: -0.45 * rtlSign,
        rotZ: 0.04 * rtlSign,
        scale: isMobile ? 0.64 : 0.84,
        ringScale: 1.05,
      });
    } else if (mood === 'utility') {
      // Compare, Demo, EOSB Calculator: keep nicely framed to the side so forms/tables stay clear
      Object.assign(state, {
        assemble: 1,
        layer: 0,
        rigX: (isMobile ? 0.2 : 2.75) * rtlSign,
        rigY: 0.2,
        rigZ: isMobile ? -2.2 : -1.25,
        rotX: 0.22,
        rotY: -0.3 * rtlSign,
        rotZ: 0.02 * rtlSign,
        scale: isMobile ? 0.56 : 0.74,
        ringScale: 0.96,
      });
    } else {
      // Legal (Privacy / Terms): calm, distant ambient accent
      Object.assign(state, {
        assemble: 0.5,
        layer: 0.3,
        rigX: (isMobile ? 0.2 : 2.9) * rtlSign,
        rigY: 0.15,
        rigZ: -2.4,
        rotX: 0.15,
        rotY: -0.25 * rtlSign,
        rotZ: 0,
        scale: isMobile ? 0.5 : 0.65,
        ringScale: 0.92,
      });
    }

    const scrollTarget =
      document.querySelector<HTMLElement>('.site-3d-shell') ?? document.body;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollTarget,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.1,
        invalidateOnRefresh: true,
      },
    });

    if (mood === 'home') {
      tl.to(state, {
        assemble: 1,
        layer: 0,
        rigX: (isMobile ? -0.25 : -2.45) * rtlSign,
        rigY: 0.05,
        rigZ: isMobile ? -1.8 : -0.7,
        rotX: 0.34,
        rotY: 0.52 * rtlSign,
        rotZ: -0.05 * rtlSign,
        scale: isMobile ? 0.68 : 0.88,
        ringScale: 1.08,
        duration: 0.28,
        ease: 'power2.inOut',
      })
        .to(state, {
          assemble: 1,
          layer: 1,
          rigX: (isMobile ? 0.2 : 2.35) * rtlSign,
          rigY: -0.1,
          rigZ: isMobile ? -1.6 : -0.35,
          rotX: 0.48,
          rotY: Math.PI * 0.85 * rtlSign,
          rotZ: 0.08 * rtlSign,
          scale: isMobile ? 0.66 : 0.9,
          ringScale: 1.15,
          duration: 0.36,
          ease: 'power1.inOut',
        })
        .to(state, {
          assemble: 0.45,
          layer: 0.2,
          rigX: (isMobile ? 0 : -1.9) * rtlSign,
          rigY: 0.12,
          rigZ: isMobile ? -2.0 : -0.9,
          rotX: 0.22,
          rotY: Math.PI * 1.65 * rtlSign,
          rotZ: -0.04 * rtlSign,
          scale: isMobile ? 0.65 : 0.84,
          ringScale: 1.02,
          duration: 0.36,
          ease: 'power2.out',
        });
    } else if (mood === 'showcase') {
      tl.to(state, {
        assemble: 1,
        layer: 0.85,
        rigX: (isMobile ? -0.2 : -2.35) * rtlSign,
        rigY: -0.05,
        rigZ: isMobile ? -1.8 : -0.75,
        rotX: 0.42,
        rotY: Math.PI * 0.55 * rtlSign,
        rotZ: -0.06 * rtlSign,
        scale: isMobile ? 0.62 : 0.82,
        ringScale: 1.12,
        duration: 0.5,
        ease: 'power1.inOut',
      }).to(state, {
        assemble: 0.6,
        layer: 0.2,
        rigX: (isMobile ? 0.15 : 2.15) * rtlSign,
        rigY: 0.08,
        rigZ: isMobile ? -2.0 : -0.95,
        rotX: 0.2,
        rotY: Math.PI * 1.25 * rtlSign,
        rotZ: 0.04 * rtlSign,
        scale: isMobile ? 0.6 : 0.78,
        ringScale: 1.0,
        duration: 0.5,
        ease: 'power2.out',
      });
    } else {
      // utility & subtle: gentle sweeping rotation & wave without crowding inputs/tables
      tl.to(state, {
        assemble: mood === 'utility' ? 1 : 0.75,
        layer: mood === 'utility' ? 0.55 : 0.4,
        rigX: (isMobile ? -0.15 : -2.55) * rtlSign,
        rigY: -0.05,
        rotX: 0.32,
        rotY: Math.PI * 0.75 * rtlSign,
        rotZ: -0.03 * rtlSign,
        duration: 1,
        ease: 'none',
      });
    }

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);

    return () => {
      window.clearTimeout(refreshId);
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [pathname, isRtl]);

  const mood = getRouteMood(pathname);

  return (
    <div
      ref={mountRef}
      className={`shiftly-3d-stage mood-${mood}`}
      aria-hidden="true"
    />
  );
}
