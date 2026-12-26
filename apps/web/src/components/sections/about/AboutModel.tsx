'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

// Existing DEEDZ creature (public/models/model.glb): 3 meshes (head/body/base),
// 12 embedded WebP textures, no rig or animation clips. Motion comes from the
// camera, lighting and environment in CreatureScene — never from the model.
const MODEL_HEIGHT = 2.8;

export function AboutModel() {
  const { scene } = useGLTF('/models/model.glb');
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);

  // Normalise once: centre the bounding box at the origin and scale to a known
  // height, so camera framing is independent of the source model's units/origin.
  useLayoutEffect(() => {
    if (!outerRef.current || !innerRef.current) return;
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const centre = box.getCenter(new THREE.Vector3());
    const scale = size.y > 0 ? MODEL_HEIGHT / size.y : 1;
    outerRef.current.scale.setScalar(scale);
    innerRef.current.position.set(-centre.x, -centre.y, -centre.z);
  }, [scene]);

  useEffect(() => {
    return () => {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          const material = child.material as THREE.Material | THREE.Material[];
          (Array.isArray(material) ? material : [material]).forEach((m) => m.dispose());
        }
      });
    };
  }, [scene]);

  return (
    <group ref={outerRef}>
      <group ref={innerRef}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

useGLTF.preload('/models/model.glb');
