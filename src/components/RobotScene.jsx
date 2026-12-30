import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, OrbitControls, Environment } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Robot() {
  const group = useRef()
  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * .28, 3, delta)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -state.pointer.y * .12, 3, delta)
  })
  return <Float speed={1.4} floatIntensity={.35} rotationIntensity={.12}>
    <group ref={group} position={[0, -.1, 0]}>
      <mesh position={[0, -.55, 0]} castShadow><capsuleGeometry args={[.55, .65, 8, 24]}/><meshStandardMaterial color="#c9d5e6" metalness={.45} roughness={.28}/></mesh>
      <mesh position={[0, .55, 0]} castShadow><boxGeometry args={[1.45, 1.05, .9]}/><meshStandardMaterial color="#e7edf6" metalness={.35} roughness={.25}/></mesh>
      <mesh position={[0, .53, .47]}><boxGeometry args={[1.18, .6, .04]}/><meshStandardMaterial color="#101923" roughness={.2}/></mesh>
      {[-.3,.3].map(x=><mesh key={x} position={[x,.56,.5]}><sphereGeometry args={[.075,20,20]}/><meshBasicMaterial color="#8be9d2"/></mesh>)}
      {[-.8,.8].map(x=><mesh key={x} position={[x,.55,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.15,.15,.12,32]}/><meshStandardMaterial color="#9eacc0" metalness={.6}/></mesh>)}
      {[-.32,.32].map(x=><mesh key={x} position={[x,-1.25,0]}><capsuleGeometry args={[.15,.25,5,12]}/><meshStandardMaterial color="#8999ae" metalness={.35}/></mesh>)}
    </group>
  </Float>
}
export default function RobotScene() {
  return <div className="scene"><Canvas camera={{position:[0,.1,5.2],fov:38}} dpr={[1,1.6]}><ambientLight intensity={1.2}/><directionalLight position={[4,5,4]} intensity={2}/><pointLight position={[-3,1,2]} color="#8be9d2" intensity={12}/><Robot/><ContactShadows position={[0,-1.7,0]} opacity={.35} scale={4} blur={2.5}/><Environment preset="city"/><OrbitControls enablePan={false} enableZoom={false}/></Canvas><span>move your cursor to interact</span></div>
}