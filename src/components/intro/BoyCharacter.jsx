import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const BoyCharacter = ({ isWalking }) => {
  const groupRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const bodyRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (isWalking) {
      // Walk cycle speed
      const speed = 8;

      // Legs swing
      leftLegRef.current.rotation.x = Math.sin(t * speed) * 0.6;
      rightLegRef.current.rotation.x = Math.sin(t * speed + Math.PI) * 0.6;

      // Arms swing (opposite to legs)
      leftArmRef.current.rotation.x = Math.sin(t * speed + Math.PI) * 0.5;
      rightArmRef.current.rotation.x = Math.sin(t * speed) * 0.5;

      // Body bounce
      bodyRef.current.position.y = Math.abs(Math.sin(t * speed)) * 0.1 + 0.9; // Base height 0.9

      // Body slight sway
      groupRef.current.rotation.y = Math.sin(t * speed) * 0.05;
      groupRef.current.rotation.z = Math.sin(t * speed) * 0.02;
    } else {
      // Smooth reset to Idle
      leftLegRef.current.rotation.x *= 0.8;
      rightLegRef.current.rotation.x *= 0.8;
      leftArmRef.current.rotation.x *= 0.8;
      rightArmRef.current.rotation.x *= 0.8;
      bodyRef.current.position.y += (0.9 - bodyRef.current.position.y) * 0.2;
      groupRef.current.rotation.y *= 0.8;
      groupRef.current.rotation.z *= 0.8;
    }
  });

  // Colors based on image reference
  const colors = {
    skin: '#ffcda8',
    hair: '#5c3a21',
    hoodie: '#db5d2b',
    pants: '#5e6b7d',
    shoes: '#ffffff',
    shoeDetails: '#222222',
    shirt: '#666666'
  };

  return (
    <group ref={groupRef} dispose={null}>
      <group ref={bodyRef} position={[0, 0.9, 0]}>

        {/* Torso / Hoodie */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.6, 0.8, 0.4]} />
          <meshStandardMaterial color={colors.hoodie} roughness={0.7} />
        </mesh>

        {/* Inner Shirt visible from front slightly */}
        <mesh position={[0, 0.1, 0.21]} castShadow>
          <boxGeometry args={[0.3, 0.6, 0.05]} />
          <meshStandardMaterial color={colors.shirt} roughness={0.8} />
        </mesh>

        {/* Head */}
        <mesh position={[0, 0.65, 0]} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color={colors.skin} roughness={0.4} />
        </mesh>

        {/* Hair */}
        <mesh position={[0, 0.95, 0.05]} castShadow>
          <boxGeometry args={[0.55, 0.2, 0.55]} />
          <meshStandardMaterial color={colors.hair} roughness={0.9} />
        </mesh>
        {/* Hair Front Bangs */}
        <mesh position={[0, 0.85, 0.3]} castShadow>
          <boxGeometry args={[0.55, 0.15, 0.1]} />
          <meshStandardMaterial color={colors.hair} roughness={0.9} />
        </mesh>

        {/* Left Arm (Pivot at shoulder) */}
        <group position={[-0.4, 0.3, 0]} ref={leftArmRef}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <boxGeometry args={[0.2, 0.6, 0.2]} />
            <meshStandardMaterial color={colors.hoodie} roughness={0.7} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.65, 0]} castShadow>
            <boxGeometry args={[0.15, 0.15, 0.15]} />
            <meshStandardMaterial color={colors.skin} roughness={0.4} />
          </mesh>
        </group>

        {/* Right Arm (Pivot at shoulder) */}
        <group position={[0.4, 0.3, 0]} ref={rightArmRef}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <boxGeometry args={[0.2, 0.6, 0.2]} />
            <meshStandardMaterial color={colors.hoodie} roughness={0.7} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.65, 0]} castShadow>
            <boxGeometry args={[0.15, 0.15, 0.15]} />
            <meshStandardMaterial color={colors.skin} roughness={0.4} />
          </mesh>
        </group>

        {/* Left Leg (Pivot at hip) */}
        <group position={[-0.15, -0.4, 0]} ref={leftLegRef}>
          <mesh position={[0, -0.35, 0]} castShadow>
            <boxGeometry args={[0.22, 0.7, 0.25]} />
            <meshStandardMaterial color={colors.pants} roughness={0.8} />
          </mesh>
          {/* Shoe */}
          <mesh position={[0, -0.75, 0.05]} castShadow>
            <boxGeometry args={[0.25, 0.15, 0.35]} />
            <meshStandardMaterial color={colors.shoes} roughness={0.5} />
          </mesh>
          {/* Shoe detail */}
          <mesh position={[0, -0.75, 0.22]} castShadow>
            <boxGeometry args={[0.26, 0.05, 0.05]} />
            <meshStandardMaterial color={colors.shoeDetails} roughness={0.5} />
          </mesh>
        </group>

        {/* Right Leg (Pivot at hip) */}
        <group position={[0.15, -0.4, 0]} ref={rightLegRef}>
          <mesh position={[0, -0.35, 0]} castShadow>
            <boxGeometry args={[0.22, 0.7, 0.25]} />
            <meshStandardMaterial color={colors.pants} roughness={0.8} />
          </mesh>
          {/* Shoe */}
          <mesh position={[0, -0.75, 0.05]} castShadow>
            <boxGeometry args={[0.25, 0.15, 0.35]} />
            <meshStandardMaterial color={colors.shoes} roughness={0.5} />
          </mesh>
          {/* Shoe detail */}
          <mesh position={[0, -0.75, 0.22]} castShadow>
            <boxGeometry args={[0.26, 0.05, 0.05]} />
            <meshStandardMaterial color={colors.shoeDetails} roughness={0.5} />
          </mesh>
        </group>

      </group>
    </group>
  );
};

export default BoyCharacter;
