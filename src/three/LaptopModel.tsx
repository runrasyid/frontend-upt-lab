import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { createLaptopScreenTexture } from './screenTexture';
import { stageStateRef } from './stageState';

export const MODEL_URL = `${import.meta.env.BASE_URL}models/laptop_web.glb`;
export const DRACO_URL = `${import.meta.env.BASE_URL}draco/`;

/* Model is authored in real meters: 0.312 x 0.222 x 0.272, base at y = 0 (glTF Y-up). */
const MODEL_SCALE = 3.2; // ~1 world unit wide
const MODEL_OFFSET: [number, number, number] = [0, -0.111, 0.027];

type GLTFResult = {
  nodes: Record<string, THREE.Object3D>;
  scene: THREE.Group;
};

const lerp = THREE.MathUtils.lerp;

export function LaptopModel() {
  const { nodes, scene } = useGLTF(MODEL_URL, DRACO_URL) as unknown as GLTFResult;
  const rig = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const satellite = useRef<THREE.Mesh>(null);
  const ringMats = useRef<THREE.MeshBasicMaterial[]>([]);
  const opacityRef = useRef(0);

  const screenTex = useMemo(() => createLaptopScreenTexture(), []);

  // Screen material contract: Laptop_Screen gets the canvas texture, map + emissive.
  useEffect(() => {
    const screenMesh = nodes.Laptop_Screen as THREE.Mesh | undefined;
    if (!screenMesh || !(screenMesh as THREE.Mesh).isMesh) return;
    const original = screenMesh.material as THREE.MeshStandardMaterial;
    const screenMat = original.clone();
    screenMat.color = new THREE.Color('#ffffff');
    screenMat.map = screenTex;
    screenMat.emissiveMap = screenTex;
    screenMat.emissive = new THREE.Color('#ffffff');
    screenMat.emissiveIntensity = 0.85;
    screenMat.roughness = 0.12;
    screenMat.metalness = 0.05;
    screenMat.toneMapped = false;
    screenMat.needsUpdate = true;
    screenMesh.material = screenMat;

    // Keep the aluminium bright under the studio environment.
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh || mesh === screenMesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (mat && mat.name === 'Mat_Aluminum_Silver') {
        mat.envMapIntensity = 1.15;
      }
    });

    return () => {
      screenMesh.material = original;
      screenMat.dispose();
    };
  }, [nodes, scene, screenTex]);

  useEffect(() => () => screenTex.dispose(), [screenTex]);

  useFrame((state, delta) => {
    const s = stageStateRef.current;
    const g = rig.current;
    if (!g) return;

    const dt = Math.min(delta, 0.05);
    const k = 1 - Math.exp(-dt * 6);
    const t = state.clock.elapsedTime;

    // Responsive fit: keyframes are authored for 16:10 desktop and 390x844 mobile.
    const aspect = state.viewport.aspect;
    const fit =
      aspect >= 1
        ? THREE.MathUtils.clamp(aspect / 1.6, 0.72, 1.15)
        : THREE.MathUtils.clamp(aspect / 0.462, 0.9, 1.45);

    const float = Math.sin(t * 1.1) * 0.03 * s.parallax;
    const sway = Math.sin(t * 0.45) * 0.05 * s.parallax;

    g.position.x = lerp(g.position.x, s.posX * fit, k);
    g.position.y = lerp(g.position.y, s.posY + float, k);
    g.position.z = lerp(g.position.z, s.posZ, k);
    g.rotation.x = lerp(g.rotation.x, s.rotX + s.pointerY * 0.12 * s.parallax, k);
    g.rotation.y = lerp(g.rotation.y, s.rotY + sway + s.pointerX * 0.24 * s.parallax, k);
    g.rotation.z = lerp(g.rotation.z, s.rotZ, k);
    const sc = lerp(g.scale.x, s.scale * Math.min(fit, 1.08), k);
    g.scale.setScalar(sc);

    // Orbit rings follow position/scale but keep their own slow spin.
    const r = rings.current;
    if (r) {
      r.position.copy(g.position);
      r.scale.setScalar(sc);
      r.rotation.y += dt * 0.12;
      opacityRef.current = lerp(opacityRef.current, s.ring, k);
      const o = opacityRef.current;
      ringMats.current.forEach((m, i) => {
        m.opacity = o * (i === 0 ? 0.5 : i === 1 ? 0.28 : 0.85);
      });
      r.visible = o > 0.01;
    }
    if (satellite.current) {
      const a = t * 0.6;
      satellite.current.position.set(Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0);
    }
  });

  const registerMat = (i: number) => (m: THREE.MeshBasicMaterial | null) => {
    if (m) ringMats.current[i] = m;
  };

  return (
    <>
      <group ref={rig} position={[3, 0, 0]} scale={0.001}>
        <group scale={MODEL_SCALE} position={[MODEL_OFFSET[0] * MODEL_SCALE, MODEL_OFFSET[1] * MODEL_SCALE, MODEL_OFFSET[2] * MODEL_SCALE]}>
          <primitive object={scene} />
          <ContactShadows
            position={[0, -0.002, 0.01]}
            scale={0.62}
            far={0.28}
            blur={2.6}
            opacity={0.42}
            resolution={256}
            color="#2a2d36"
          />
        </group>
      </group>

      <group ref={rings} visible={false}>
        <group rotation={[Math.PI / 2 - 0.22, 0, 0.08]}>
          <mesh>
            <torusGeometry args={[0.86, 0.0032, 8, 160]} />
            <meshBasicMaterial ref={registerMat(0)} color="#7E7CA8" transparent opacity={0} depthWrite={false} />
          </mesh>
          <mesh ref={satellite}>
            <sphereGeometry args={[0.014, 16, 16]} />
            <meshBasicMaterial ref={registerMat(2)} color="#5B598A" transparent opacity={0} depthWrite={false} />
          </mesh>
        </group>
        <group rotation={[Math.PI / 2 + 0.36, 0.2, 0]}>
          <mesh>
            <torusGeometry args={[1.02, 0.0022, 8, 180]} />
            <meshBasicMaterial ref={registerMat(1)} color="#9A9DB0" transparent opacity={0} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </>
  );
}

useGLTF.preload(MODEL_URL, DRACO_URL);
