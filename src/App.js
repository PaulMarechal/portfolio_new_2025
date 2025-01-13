import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Image, Environment, ScrollControls, useScroll, useTexture } from '@react-three/drei'
import { easing } from 'maath'
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import UserChart from './components/UserChart';
import './util.js'
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {

    function Rig(props) {
        const ref = useRef()
        const scroll = useScroll()
        useFrame((state, delta) => {
            ref.current.rotation.y = -scroll.offset * (Math.PI * 2)
            state.events.update()
            easing.damp3(state.camera.position, [-state.pointer.x * 2, state.pointer.y + 1.5, 10], 0.3, delta)
            state.camera.lookAt(0, 0, 0)
        })
        return <group ref={ref} {...props} />
    }
  
    function Carousel({ radius = 1.4, count = 8 }) {
        return Array.from({ length: count }, (_, i) => (
            <Card
                key={i}
                url={`/assets/images/carousel/img${Math.floor(i % 10) + 1}_.jpg`}
                position={[Math.sin((i / count) * Math.PI * 2) * radius, 0, Math.cos((i / count) * Math.PI * 2) * radius]}
                rotation={[0, Math.PI + (i / count) * Math.PI * 2, 0]}
            />
        ))
    }
  
    function Card({ url, ...props }) {
        const ref = useRef()
        const [hovered, hover] = useState(false)
        const pointerOver = (e) => (e.stopPropagation(), hover(true))
        const pointerOut = () => hover(false)
        useFrame((state, delta) => {
            easing.damp3(ref.current.scale, hovered ? 1.15 : 1, 0.1, delta)
            easing.damp(ref.current.material, 'radius', hovered ? 0.25 : 0.1, 0.2, delta)
            easing.damp(ref.current.material, 'zoom', hovered ? 1 : 1.5, 0.2, delta)
        })
    return (
        <Image ref={ref} url={url} transparent side={THREE.DoubleSide} onPointerOver={pointerOver} onPointerOut={pointerOut} {...props}>
            <bentPlaneGeometry args={[0.1, 1, 1, 20, 20]} />
        </Image>
    )
  }
  
    function Banner(props) {
        const ref = useRef()
        const texture = useTexture('/assets/images/carousel/work_.png')
        texture.wrapS = texture.wrapT = THREE.RepeatWrapping
        const scroll = useScroll()
        useFrame((state, delta) => {
            ref.current.material.time.value += Math.abs(scroll.delta) * 4
            ref.current.material.map.offset.x += delta / 2
        })
        return (
        <mesh ref={ref} {...props}>
            <cylinderGeometry args={[1.6, 1.6, 0.14, 128, 16, true]} />
            <meshSineMaterial map={texture} map-anisotropy={16} map-repeat={[30, 1]} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
        )
    }
  

    return (
        <Router>
            <div className="app-container">
                

                <header className="header">

                    <img src="" alt="Test logo" />

                    <nav className="nav-header">
                        <NavLink to="/" className="nav-link"> Home </NavLink>
                        <NavLink to="/users" className="nav-link"> User List </NavLink>
                        <NavLink to="/add-user" className="nav-link"> Add User </NavLink>
                        <NavLink to="/chart" className="nav-link"> User Chart </NavLink>
                    </nav>
                </header>

                <main className="main_content">
                    <Routes>
                        <Route
                            path="/users"
                            element={
                                <div className="display_charts">
                                    <div className="user-chart-container">
                                        <UserList />
                                    </div>
                                </div>
                            }
                        />
                        <Route
                            path="/add-user"
                            element={
                                <div className="display_users_form">
                                    <div className="user-list-container">
                                        <UserForm />
                                    </div>
                                </div>
                            }
                        />
                        <Route
                            path="/chart"
                            element={
                                <div className="display_users_form">
                                    <div className="user-list-scrollable">
                                        <UserChart />
                                    </div>
                                </div>
                            }
                        />
                        <Route
                            path="*"
                            element={
                                <div className="homepage_display">
                                    
                                    <Canvas camera={{ position: [0, 0, 100], fov: 15 }}>
                                        <fog attach="fog" args={['#a79', 8.5, 12]} />
                                        <ScrollControls pages={4} infinite>
                                            <Rig rotation={[0, 0, 0.15]}>
                                                <Carousel />
                                            </Rig>
                                            <Banner position={[0, -0.15, 0]} />
                                        </ScrollControls>
                                        <Environment preset="dawn" background blur={0.5} />
                                    </Canvas>

                                </div>
                            }
                        />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
