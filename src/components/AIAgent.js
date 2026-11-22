
"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  OrbitControls,
  Sparkles,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

// ============================================
// DARKER VISION.AI MATERIAL PALETTE
// ============================================

const GRAPHITE = {
  color: "#24211E",
  metalness: 0.85,
  roughness: 0.42,
};

const COPPER = {
  color: "#A85F47",
  metalness: 0.88,
  roughness: 0.32,
};

const ORANGE = "#E0640A";

// ============================================
// TEXTURE PROCESSING
// Darkens the armor and changes yellow pixels
// to orange without recoloring other details.
// ============================================

function processBaseTexture(original, targetColor) {
  if (!original?.image) return original;

  const image = original.image;

  if (!image.width || !image.height) return original;

  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;

  const ctx = canvas.getContext("2d", {
    willReadFrequently: true,
  });

  if (!ctx) return original;

  ctx.drawImage(image, 0, 0);

  const pixels = ctx.getImageData(
    0,
    0,
    canvas.width,
    canvas.height
  );

  const data = pixels.data;
  const hex = targetColor.replace("#", "");

  const baseR = parseInt(hex.slice(0, 2), 16);
  const baseG = parseInt(hex.slice(2, 4), 16);
  const baseB = parseInt(hex.slice(4, 6), 16);

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue;

    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    // Detect yellow pixels, such as the original
    // yellow eye and inner-helmet details.
    const isYellow =
      r > 90 &&
      g > 65 &&
      b < 135 &&
      r > g * 0.85 &&
      g > b * 1.3;

    if (isYellow) {
      const brightness =
        (r * 0.299 + g * 0.587 + b * 0.114);

      // Replace yellow with warm burnt orange.
      data[i] = Math.min(255, brightness * 1.05);
      data[i + 1] = Math.min(255, brightness * 0.38);
      data[i + 2] = Math.min(255, brightness * 0.045);

      continue;
    }

    // Darken the armor while preserving texture detail.
    const brightness =
      (r * 0.299 + g * 0.587 + b * 0.114) / 255;

    const variation = 0.48 + brightness * 0.48;

    data[i] = Math.min(255, baseR * variation);
    data[i + 1] = Math.min(255, baseG * variation);
    data[i + 2] = Math.min(255, baseB * variation);
  }

  ctx.putImageData(pixels, 0, 0);

  const processed = original.clone();
  processed.image = canvas;
  processed.colorSpace = original.colorSpace;
  processed.needsUpdate = true;

  return processed;
}

// ============================================
// ORANGE EMISSIVE TEXTURE
// Retains the original brightness pattern.
// ============================================

function makeOrangeEmissiveTexture(original) {
  if (!original?.image) return original;

  const image = original.image;

  if (!image.width || !image.height) return original;

  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;

  const ctx = canvas.getContext("2d", {
    willReadFrequently: true,
  });

  if (!ctx) return original;

  ctx.drawImage(image, 0, 0);

  const pixels = ctx.getImageData(
    0,
    0,
    canvas.width,
    canvas.height
  );

  const data = pixels.data;

  for (let i = 0; i < data.length; i += 4) {
    const brightness =
      (data[i] * 0.299 +
        data[i + 1] * 0.587 +
        data[i + 2] * 0.114) / 255;

    // Make the emissive map a neutral brightness mask.
    // The material will provide the orange color.
    data[i] = Math.round(brightness * 255);
    data[i + 1] = Math.round(brightness * 255);
    data[i + 2] = Math.round(brightness * 255);
  }

  ctx.putImageData(pixels, 0, 0);

  const processed = original.clone();
  processed.image = canvas;
  processed.colorSpace = THREE.NoColorSpace;
  processed.needsUpdate = true;

  return processed;
}

// ============================================
// MATERIAL CREATION
// ============================================

function createRobotMaterial(original, palette) {
  const material = original.clone();

  if (material.map) {
    material.map = processBaseTexture(
      material.map,
      palette.color
    );
  }

  material.color.set("#FFFFFF");
  material.metalness = palette.metalness;
  material.roughness = palette.roughness;

  // Force the original yellow emissive texture
  // into an orange-compatible brightness mask.
  if (material.emissiveMap) {
    material.emissiveMap = makeOrangeEmissiveTexture(
      material.emissiveMap
    );

    material.emissive.set(ORANGE);
    material.emissiveIntensity = 1.7;
  }

  material.needsUpdate = true;

  return material;
}

// ============================================
// ROBOT MODEL
// ============================================

function CyberneticHead() {
  const { scene } = useGLTF("/models/robot.glb");

  const model = useMemo(() => {
    const cloned = scene.clone(true);

    cloned.updateMatrixWorld(true);

    const meshes = [];
    const fullBounds = new THREE.Box3();

    cloned.traverse((child) => {
      if (!child.isMesh) return;

      const bounds = new THREE.Box3().setFromObject(child);

      const center = bounds.getCenter(
        new THREE.Vector3()
      );

      const size = bounds.getSize(
        new THREE.Vector3()
      );

      fullBounds.union(bounds);

      meshes.push({
        mesh: child,
        name: child.name,
        bounds,
        center,
        size,
        absX: Math.abs(center.x),
        outerReach: Math.max(
          Math.abs(bounds.min.x),
          Math.abs(bounds.max.x)
        ),
      });
    });

    const fullSize = fullBounds.getSize(
      new THREE.Vector3()
    );

    const fullCenter = fullBounds.getCenter(
      new THREE.Vector3()
    );

    const minY = fullBounds.min.y;
    const totalHeight = fullSize.y;

    const maxOuterReach = Math.max(
      ...meshes.map((item) => item.outerReach)
    );

    const assignments = [];

    meshes.forEach((item) => {
      const { mesh, name, bounds } = item;

      const isMainHead = name === "head1_low";

      const isOuterWing =
        item.outerReach > maxOuterReach * 0.82 &&
        item.absX > fullSize.x * 0.20;

      const isBottomCollar =
        bounds.min.y < minY + totalHeight * 0.12;

      const useCopper =
        !isMainHead &&
        (isOuterWing || isBottomCollar);

      const palette = useCopper ? COPPER : GRAPHITE;

      const originalMaterials = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];

      const newMaterials = originalMaterials.map(
        (original) => createRobotMaterial(original, palette)
      );

      mesh.material = Array.isArray(mesh.material)
        ? newMaterials
        : newMaterials[0];

      mesh.castShadow = true;
      mesh.receiveShadow = true;

      assignments.push({
        name,
        finish: useCopper ? "Dark Rose Copper" : "Dark Graphite",
      });
    });

    console.table(assignments);

    const scale =
      3.1 /
      Math.max(fullSize.x, fullSize.y, fullSize.z);

    cloned.scale.setScalar(scale);

    cloned.position.set(
      -fullCenter.x * scale,
      -fullCenter.y * scale,
      -fullCenter.z * scale
    );

    return cloned;
  }, [scene]);

  return (
    <Float
      speed={1.1}
      rotationIntensity={0.04}
      floatIntensity={0.12}
    >
      <primitive object={model} />
    </Float>
  );
}

// ============================================
// DARK ATMOSPHERIC HALO
// ============================================

function RobotHalo() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;

    const ctx = canvas.getContext("2d");

    if (!ctx) return null;

    const gradient = ctx.createRadialGradient(
      256, 256, 20,
      256, 256, 256
    );

    gradient.addColorStop(0, "rgba(43,41,38,0.78)");
    gradient.addColorStop(0.38, "rgba(43,41,38,0.60)");
    gradient.addColorStop(0.62, "rgba(43,41,38,0.30)");
    gradient.addColorStop(0.78, "rgba(224,100,10,0.10)");
    gradient.addColorStop(1, "rgba(43,41,38,0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);

    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.needsUpdate = true;

    return map;
  }, []);

  if (!texture) return null;

  return (
    <mesh position={[0, 0.45, -1.65]}>
      <planeGeometry args={[5.2, 5.2]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={0.9}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

// ============================================
// ENERGY RINGS
// ============================================

function EnergyRings() {
  const rings = useRef();

  useFrame((state) => {
    if (rings.current) {
      rings.current.rotation.z =
        state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={rings} position={[0, 0, -1.2]}>
      <mesh>
        <torusGeometry args={[2.05, 0.008, 8, 160]} />
        <meshBasicMaterial
          color="#E0640A"
          transparent
          opacity={0.6}
        />
      </mesh>

      <mesh rotation={[0, 0, 0.4]}>
        <torusGeometry args={[2.25, 0.006, 8, 160]} />
        <meshBasicMaterial
          color="#BDBDBA"
          transparent
          opacity={0.2}
        />
      </mesh>

      <mesh rotation={[0, 0, -0.4]}>
        <torusGeometry args={[1.85, 0.005, 8, 160]} />
        <meshBasicMaterial
          color="#E0640A"
          transparent
          opacity={0.25}
        />
      </mesh>
    </group>
  );
}

// ============================================
// LIGHTING
// ============================================

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[3, 5, 5]}
        intensity={1.8}
        color="#BDBDBA"
      />

      <pointLight
        position={[-4, 1, 2]}
        intensity={45}
        color="#E0640A"
      />

      <pointLight
        position={[4, -2, -2]}
        intensity={18}
        color="#C87D5E"
      />

      <pointLight
        position={[-3, 1.5, -1]}
        intensity={8}
        color="#E0640A"
      />

      <Environment preset="studio" />
    </>
  );
}

// ============================================
// COMPLETE SCENE
// ============================================

function Scene() {
  return (
    <>
      <SceneLighting />

      <RobotHalo />

      <group position={[0, 0.45, 0]}>
        <EnergyRings />

        <Sparkles
          count={55}
          scale={4.5}
          size={1.8}
          speed={0.25}
          color="#BDBDBA"
          opacity={0.35}
        />

        <Sparkles
          count={22}
          scale={4}
          size={2.5}
          speed={0.4}
          color="#E0640A"
          opacity={0.65}
        />

        <group rotation={[0, -Math.PI / 2, 0]}>
          <CyberneticHead />
        </group>
      </group>

      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.3}
        scale={4.5}
        blur={2.5}
        far={4}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={true}
        rotateSpeed={0.6}
        target={[0, 0.45, 0]}
        minPolarAngle={Math.PI / 2.5}
        maxPolarAngle={Math.PI / 1.7}
      />
    </>
  );
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function AIAgent() {
  return (
    <div className="relative h-[520px] w-full md:h-[620px]">
      <Canvas
        camera={{
          position: [0, 0.35, 5.5],
          fov: 38,
        }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        shadows
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/robot.glb");
