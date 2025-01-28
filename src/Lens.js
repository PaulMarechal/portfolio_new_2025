import * as THREE from 'three'
import { useRef, useState } from 'react'
import { useFBO, useGLTF, MeshTransmissionMaterial } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { easing } from 'maath'


export function Lens({ damping = 0.15, ...props }) {
    const ref = useRef()
    const { nodes } = useGLTF('/assets/models/lens-transformed.glb')
    const buffer = useFBO()
    const viewport = useThree((state) => state.viewport)
    const [scene] = useState(() => new THREE.Scene())

    useFrame((state, delta) => {
        // Tie lens to the pointer
        // getCurrentViewport gives us the width & height that would fill the screen in threejs units
        // By giving it a target coordinate we can offset these bounds, for instance width/height for a plane that
        // sits 15 units from 0/0/0 towards the camera (which is where the lens is)
        const viewport = state.viewport.getCurrentViewport(state.camera, [0, 0, 0])
        easing.damp3(
            ref.current.position,
            [0, 0, 0],
            damping,
            delta
        )
        // This is entirely optional but spares us one extra render of the scene
        // The createPortal below will mount the children of <Lens> into the new THREE.Scene above
        // The following code will render that scene into a buffer, whose texture will then be fed into
        // a plane spanning the full screen and the lens transmission material
        state.gl.setRenderTarget(buffer)
        state.gl.setClearColor('#d8d7d7')
        state.gl.render(scene, state.camera)
        state.gl.setRenderTarget(null)
    })

    return (
        <>
            <mesh scale={[viewport.width, viewport.height, 0.5]}>
                <planeGeometry />
                <meshBasicMaterial map={buffer.texture} />
            </mesh>
            <mesh scale={0.25} ref={ref} rotation-x={Math.PI / 2} geometry={nodes.Cylinder.geometry} {...props}>
                <MeshTransmissionMaterial buffer={buffer.texture} ior={1.2} thickness={1.5} anisotropy={0.1} chromaticAberration={0.04} />
            </mesh>
        </>
    )
}