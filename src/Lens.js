import * as THREE from 'three'
import { useRef, useState } from 'react'
import { useFBO, useGLTF, MeshTransmissionMaterial } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { easing } from 'maath'
import { Trail } from '@react-three/drei'


export function Lens({ damping = 0.15, ...props }) {
    const ref = useRef()
    const [trail, setTrail] = useState([])
    const { nodes } = useGLTF('/assets/models/lens-transformed.glb')
    const buffer = useFBO()
    const viewport = useThree((state) => state.viewport)
    const [scene] = useState(() => new THREE.Scene())

    useFrame((state, delta) => {
        const { mouse, camera, gl } = state
        const vector = new THREE.Vector3(mouse.x, mouse.y, 0.5)
        vector.unproject(camera)
    
        const dir = vector.sub(camera.position).normalize()
        const distance = (2 - camera.position.z) / dir.z 
        const pos = camera.position.clone().add(dir.multiplyScalar(distance))
    
        easing.damp3(ref.current.position, pos, damping, delta)

        if (ref.current) {
            const currentPos = ref.current.position.clone()
        
            setTrail((prev) => {
              const next = [...prev, currentPos]
              return next.slice(-20) 
            })
        }
    
        // FBO rendering
        gl.setRenderTarget(buffer)
        gl.setClearColor('#d8d7d7')
        gl.render(scene, camera)
        gl.setRenderTarget(null)
    })

    return (
<>
  {/* Le plan plein écran avec le rendu FBO */}
  <mesh scale={[viewport.width, viewport.height, 0.5]}>
    <planeGeometry />
    <meshBasicMaterial map={buffer.texture} />
  </mesh>

  {/* Groupe contenant la lentille et les sphères trail */}
  <group ref={ref}>
    {/* Lentille */}
    <mesh scale={0.25} rotation-x={Math.PI / 2} geometry={nodes.Cylinder.geometry} {...props}>
      <MeshTransmissionMaterial
        buffer={buffer.texture}
        ior={1.2}
        thickness={1.5}
        anisotropy={0.1}
        chromaticAberration={0.04}
      />
    </mesh>

    {/* Trail */}
    {trail.map((pos, i) => (
      <mesh position={pos} key={i}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <mesh position={pos} key={i}>
  <boxGeometry args={[0.2, 0.2, 0.2]} />
  <meshBasicMaterial color="red" />
</mesh>
<Trail width={2} length={10} color="hotpink" attenuation={(t) => t * t}>
  <mesh ref={ref}>
    <sphereGeometry args={[0.2, 32, 32]} />
    <meshBasicMaterial color="white" />
  </mesh>
</Trail>
      </mesh>
    ))}
  </group>
</>

        </>
    )
}