import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeHeroCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Subtle architectural 3D wireframe sphere + cobalt orbital ring (tuned for light studio hero)
    const group = new THREE.Group();
    const setScale = (w) => {
      const s = w < 640 ? 0.62 : w < 1024 ? 0.85 : 1;
      group.scale.set(s, s, s);
      group.position.y = w < 640 ? 0.35 : 0;
    };
    setScale(width);
    scene.add(group);

    const sphereGeo = new THREE.IcosahedronGeometry(2.6, 2);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x121620,
      wireframe: true,
      transparent: true,
      opacity: 0.085,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    group.add(sphere);

    const ringGeo = new THREE.TorusGeometry(3.4, 0.014, 8, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x455ce9,
      transparent: true,
      opacity: 0.35,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.42;
    ring.rotation.y = Math.PI * 0.14;
    group.add(ring);

    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x121620,
      size: 0.036,
      transparent: true,
      opacity: 0.18,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Three.js r188 Timer (modern replacement for Clock)
    const timer = new THREE.Timer();
    timer.connect(document);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      setScale(w);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let elapsed = 0;
    const animate = () => {
      timer.update();
      const dt = timer.getDelta();
      elapsed += dt;

      if (!prefersReduced) {
        sphere.rotation.y = elapsed * 0.09;
        sphere.rotation.x = elapsed * 0.04;
        ring.rotation.z = -elapsed * 0.1;
        particles.rotation.y = elapsed * 0.015;
      }

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      camera.position.x = mouse.x * 0.55;
      camera.position.y = mouse.y * 0.35;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    if (prefersReduced) {
      renderer.render(scene, camera);
    } else {
      renderer.setAnimationLoop(animate);
    }

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      sphereGeo.dispose();
      sphereMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{
        maskImage:
          'radial-gradient(circle 210px at 50% 56%, transparent 62%, black 100%)',
        WebkitMaskImage:
          'radial-gradient(circle 210px at 50% 56%, transparent 62%, black 100%)',
      }}
    />
  );
}
