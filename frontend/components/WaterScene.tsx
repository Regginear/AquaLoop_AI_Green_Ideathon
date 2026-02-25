'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function WaterScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const width = ref.current.clientWidth;
    const height = 260;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    ref.current.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(6, 2, 32, 32);
    const material = new THREE.MeshBasicMaterial({ color: 0x00b1e6, wireframe: true, opacity: 0.4, transparent: true });
    const plane = new THREE.Mesh(geometry, material);
    plane.rotation.x = -0.9;
    scene.add(plane);

    const animate = () => {
      requestAnimationFrame(animate);
      plane.rotation.z += 0.0015;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = ref.current?.clientWidth || width;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      ref.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className="w-full" />;
}
