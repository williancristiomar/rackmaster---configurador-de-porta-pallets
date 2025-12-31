
import React, { useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Grid, Center } from '@react-three/drei';
import * as THREE from 'three';
import { RackConfig, COLOR_MAP } from '../types';
import { ZoomIn, ZoomOut } from 'lucide-react';

interface RackProps {
  config: RackConfig;
}

const COLUMN_WIDTH = 0.12;
const COLUMN_DEPTH = 0.08;
const COLUMN_HEIGHT_PER_LEVEL = 1.6;
const BAY_WIDTH = 2.7;
const BAY_DEPTH = 1.0;

const Pallet: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[1.0, 0.02, 1.0]} />
        <meshStandardMaterial color="#d4a373" />
      </mesh>
      {[[-0.4, 0.08, -0.4], [0, 0.08, -0.4], [0.4, 0.08, -0.4], 
        [-0.4, 0.08, 0], [0, 0.08, 0], [0.4, 0.08, 0], 
        [-0.4, 0.08, 0.4], [0, 0.08, 0], [0.4, 0.08, 0.4]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <boxGeometry args={[0.1, 0.06, 0.1]} />
          <meshStandardMaterial color="#bc8a5f" />
        </mesh>
      ))}
      {[-0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45].map((x, i) => (
        <mesh key={i} position={[x, 0.12, 0]}>
          <boxGeometry args={[0.1, 0.02, 1.0]} />
          <meshStandardMaterial color="#d4a373" />
        </mesh>
      ))}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.8, 0.7, 0.8]} />
        <meshStandardMaterial color="#a67c52" />
      </mesh>
    </group>
  );
};

const RackModel: React.FC<RackProps> = ({ config }) => {
  const groupRef = useRef<THREE.Group>(null);
  const totalHeight = config.levels * COLUMN_HEIGHT_PER_LEVEL + 0.5;
  const colColor = COLOR_MAP[config.columnColor];
  const beamColor = COLOR_MAP[config.beamColor];

  const renderFrame = (x: number) => {
    const frameElements = [];
    frameElements.push(
      <mesh key={`col-f-${x}`} position={[x, totalHeight / 2, 0]}>
        <boxGeometry args={[COLUMN_WIDTH, totalHeight, COLUMN_DEPTH]} />
        <meshStandardMaterial color={colColor} />
      </mesh>
    );
    frameElements.push(
      <mesh key={`col-b-${x}`} position={[x, totalHeight / 2, -BAY_DEPTH]}>
        <boxGeometry args={[COLUMN_WIDTH, totalHeight, COLUMN_DEPTH]} />
        <meshStandardMaterial color={colColor} />
      </mesh>
    );
    frameElements.push(
      <mesh key={`prot-f-${x}`} position={[x, 0.15, 0]}>
        <boxGeometry args={[COLUMN_WIDTH * 1.5, 0.3, COLUMN_DEPTH * 1.5]} />
        <meshStandardMaterial color="#ea580c" />
      </mesh>
    );
    frameElements.push(
      <mesh key={`prot-b-${x}`} position={[x, 0.15, -BAY_DEPTH]}>
        <boxGeometry args={[COLUMN_WIDTH * 1.5, 0.3, COLUMN_DEPTH * 1.5]} />
        <meshStandardMaterial color="#ea580c" />
      </mesh>
    );
    const braceCount = 8;
    for (let i = 0; i < braceCount; i++) {
      const yBottom = (totalHeight / braceCount) * i;
      const yTop = (totalHeight / braceCount) * (i + 1);
      const diagonalLength = Math.sqrt(Math.pow(BAY_DEPTH, 2) + Math.pow(yTop - yBottom, 2));
      const angle = Math.atan2(BAY_DEPTH, yTop - yBottom);
      frameElements.push(
        <mesh key={`brace-${x}-${i}`} position={[x, (yBottom + yTop) / 2, -BAY_DEPTH / 2]} rotation={[i % 2 === 0 ? angle : -angle, 0, 0]}>
          <boxGeometry args={[0.04, diagonalLength, 0.04]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </mesh>
      );
    }
    return frameElements;
  };

  const renderBays = () => {
    const elements = [];
    for (let i = 0; i < config.bays; i++) {
      const xStart = i * BAY_WIDTH;
      const xEnd = xStart + BAY_WIDTH;
      if (i === 0) elements.push(...renderFrame(xStart));
      elements.push(...renderFrame(xEnd));
      for (let l = 1; l <= config.levels; l++) {
        const y = l * COLUMN_HEIGHT_PER_LEVEL;
        elements.push(
          <mesh key={`beam-f-${i}-${l}`} position={[xStart + BAY_WIDTH / 2, y, 0]}>
            <boxGeometry args={[BAY_WIDTH - COLUMN_WIDTH, 0.12, 0.05]} />
            <meshStandardMaterial color={beamColor} />
          </mesh>
        );
        elements.push(
          <mesh key={`beam-b-${i}-${l}`} position={[xStart + BAY_WIDTH / 2, y, -BAY_DEPTH]}>
            <boxGeometry args={[BAY_WIDTH - COLUMN_WIDTH, 0.12, 0.05]} />
            <meshStandardMaterial color={beamColor} />
          </mesh>
        );
        elements.push(<Pallet key={`pallet-l-${i}-${l}`} position={[xStart + 0.75, y + 0.06, -BAY_DEPTH / 2]} />);
        elements.push(<Pallet key={`pallet-r-${i}-${l}`} position={[xStart + BAY_WIDTH - 0.75, y + 0.06, -BAY_DEPTH / 2]} />);
      }
    }
    return elements;
  };
  return <group ref={groupRef}>{renderBays()}</group>;
};

export const Visualizer3D: React.FC<RackProps> = ({ config }) => {
  const [zoom, setZoom] = useState(8);

  const handleZoom = (delta: number) => {
    setZoom(prev => Math.max(4, Math.min(18, prev + delta)));
  };

  return (
    <div className="w-full h-full bg-slate-50 rounded-2xl overflow-hidden relative border border-slate-200">
      <Canvas shadows gl={{ antialias: true }}>
        <PerspectiveCamera makeDefault position={[zoom, zoom * 0.6, zoom]} fov={40} />
        <OrbitControls 
          enablePan={true} 
          enableRotate={false} 
          enableZoom={true} 
          minDistance={4} 
          maxDistance={20}
          target={[2, 2, -0.5]}
        />
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow shadow-mapSize={[1024, 1024]} />
        <pointLight position={[-5, 5, -5]} intensity={0.5} />
        <Center top>
          <RackModel config={config} />
        </Center>
        <Grid infiniteGrid fadeDistance={30} cellSize={1} sectionSize={5} sectionColor="#cbd5e1" cellColor="#e2e8f0" />
        <Environment preset="warehouse" />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <shadowMaterial opacity={0.2} />
        </mesh>
      </Canvas>
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button onClick={() => handleZoom(-1)} className="bg-white/90 backdrop-blur p-2 rounded-lg text-slate-700 border border-slate-200 shadow-sm hover:bg-white hover:text-blue-600 transition-all active:scale-90" title="Aumentar Zoom">
          <ZoomIn size={20} />
        </button>
        <button onClick={() => handleZoom(1)} className="bg-white/90 backdrop-blur p-2 rounded-lg text-slate-700 border border-slate-200 shadow-sm hover:bg-white hover:text-blue-600 transition-all active:scale-90" title="Diminuir Zoom">
          <ZoomOut size={20} />
        </button>
      </div>
      <div className="absolute bottom-4 left-4 flex gap-2">
        <div className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-[10px] font-bold text-slate-600 border border-slate-200 shadow-sm uppercase tracking-wider">
          Zoom Disponível
        </div>
        <div className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-[10px] font-bold text-slate-600 border border-slate-200 shadow-sm uppercase tracking-wider">
          Perspectiva Fixa
        </div>
      </div>
    </div>
  );
};
