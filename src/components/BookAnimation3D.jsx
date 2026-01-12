import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Text3D, Center } from "@react-three/drei";
import * as THREE from "three";

function Book({ position, rotation, scale, color, autoRotate = false }) {
  const bookRef = useRef();
  const pagesRef = useRef();

  useFrame((state) => {
    if (autoRotate && bookRef.current) {
      bookRef.current.rotation.y += 0.01;
    }
    if (pagesRef.current) {
      pagesRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group
        ref={bookRef}
        position={position}
        rotation={rotation}
        scale={scale}
      >
        {/* Book Cover */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2, 3, 0.3]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
        </mesh>

        {/* Book Spine */}
        <mesh position={[-1.15, 0, 0]} castShadow>
          <boxGeometry args={[0.3, 3, 0.3]} />
          <meshStandardMaterial
            color={new THREE.Color(color).multiplyScalar(0.7)}
            roughness={0.5}
          />
        </mesh>

        {/* Pages */}
        <group ref={pagesRef} position={[0, 0, 0]}>
          {[...Array(15)].map((_, i) => (
            <mesh key={i} position={[-0.9 + i * 0.01, 0, 0.16 - i * 0.001]}>
              <boxGeometry args={[1.8, 2.8, 0.01]} />
              <meshStandardMaterial color="#f5f5dc" roughness={0.8} />
            </mesh>
          ))}
        </group>

        {/* Book Title on Cover */}
        <Center position={[0, 0, 0.16]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.15}
            height={0.02}
            curveSegments={12}
          >
            BOOK
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>
      </group>
    </Float>
  );
}

export default function BookAnimation3D({
  variant = "single",
  cameraPosition = [0, 0, 8],
  backgroundColor = "transparent",
  enableControls = true,
  autoRotate = false,
}) {
  const books = useMemo(() => {
    switch (variant) {
      case "single":
        return [
          {
            position: [0, 0, 0],
            rotation: [0, 0.3, 0],
            scale: 1,
            color: "#8b7355",
          },
        ];
      case "stack":
        return [
          {
            position: [0, -1, 0],
            rotation: [0, 0, 0],
            scale: 1,
            color: "#2d3a2e",
          },
          {
            position: [0.2, 0, 0.2],
            rotation: [0, 0.2, 0],
            scale: 1,
            color: "#8b7355",
          },
          {
            position: [-0.1, 1, -0.1],
            rotation: [0, -0.3, 0],
            scale: 1,
            color: "#c9a875",
          },
        ];
      case "library":
        return [
          {
            position: [-4, 0, 0],
            rotation: [0, 0.5, 0],
            scale: 0.8,
            color: "#8b7355",
            autoRotate: true,
          },
          {
            position: [-2, 0.5, -1],
            rotation: [0, -0.3, 0],
            scale: 0.8,
            color: "#2d3a2e",
          },
          {
            position: [0, 0, 0],
            rotation: [0, 0, 0],
            scale: 1,
            color: "#c9a875",
            autoRotate: true,
          },
          {
            position: [2, -0.5, -1],
            rotation: [0, 0.4, 0],
            scale: 0.8,
            color: "#8b7355",
          },
          {
            position: [4, 0, 0],
            rotation: [0, -0.5, 0],
            scale: 0.8,
            color: "#2d3a2e",
            autoRotate: true,
          },
        ];
      case "floating":
        return [
          {
            position: [-3, 2, 0],
            rotation: [0.2, 0.5, 0],
            scale: 0.7,
            color: "#8b7355",
            autoRotate: true,
          },
          {
            position: [3, -2, -2],
            rotation: [-0.2, -0.5, 0],
            scale: 0.7,
            color: "#2d3a2e",
            autoRotate: true,
          },
          {
            position: [0, 0, 0],
            rotation: [0, 0, 0],
            scale: 1,
            color: "#c9a875",
          },
        ];
      default:
        return [
          {
            position: [0, 0, 0],
            rotation: [0, 0.3, 0],
            scale: 1,
            color: "#8b7355",
          },
        ];
    }
  }, [variant]);

  return (
    <Canvas
      shadows
      camera={{ position: cameraPosition, fov: 50 }}
      style={{ background: backgroundColor }}
    >
      <ambientLight intensity={0.5} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <spotLight
        position={[-10, -10, -10]}
        angle={0.3}
        penumbra={1}
        intensity={0.5}
      />
      <pointLight position={[0, 5, 5]} intensity={0.5} />

      {books.map((book, index) => (
        <Book
          key={index}
          {...book}
          autoRotate={autoRotate || book.autoRotate}
        />
      ))}

      {enableControls && (
        <OrbitControls
          enableZoom={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 4}
        />
      )}
    </Canvas>
  );
}
