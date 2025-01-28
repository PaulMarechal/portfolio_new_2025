import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Image, Environment, ScrollControls, useScroll, useTexture, Sparkles, MeshTransmissionMaterial, useGLTF, useFBO } from '@react-three/drei'
import { easing } from 'maath'
import { Text } from '@react-three/drei';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import UserChart from './components/UserChart';
import './util.js'
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {

    function CustomMouse({...props}) {
        const ref = useRef();
        const [hovered, setHovered] = useState(false);
        const { nodes } = useGLTF('./assets/models/lens-transformed.glb');
        const buffer = useFBO();
    
        useEffect(() => {
            document.body.style.cursor = 'none';
    
            return () => {
                document.body.style.cursor = 'auto';
            };
        }, []);
    
        useFrame(({ mouse, camera, delta }) => {
            if (ref.current) {
                const vector = new THREE.Vector3(mouse.x, mouse.y, 8);
                vector.unproject(camera); 
    
                ref.current.position.x = vector.x * - 0.15;
                ref.current.position.y = vector.y * 1.2;
                ref.current.position.z = 8; 

                // scale 
                const targetScale = hovered ? [0.15, 0.15, 0.15] : [0.1, 0.1, 0.1];
                easing.damp3(ref.current.scale, targetScale, 0.1, delta);
            }
        });
    
        return (
            <>
                <mesh
                    ref={ref}
                    scale={[0.2, 0.2, 0.2]}
                    onPointerOver={() => setHovered(true)}
                    onPointerOut={() => setHovered(false)}
                    geometry={nodes.Cylinder.geometry}
                    rotation-x={Math.PI / 2}
                >
                    <MeshTransmissionMaterial
                        ior={1.4}
                        thickness={1}
                        anisotropy={0.2}
                        transmission={1}
                        envMapIntensity={2}
                        distortion={0.3}
                        distortionScale={0.2}
                    />
                </mesh>
            </>
        );
    }
    

    function Rig(props) {
        const ref = useRef()
        const scroll = useScroll()
        useFrame((state, delta) => {
            ref.current.rotation.y = -scroll.offset * (Math.PI * 2)
            state.events.update()
            easing.damp3(state.camera.position, [-state.pointer.x * 2, state.pointer.y , 16], 0.3, delta)
            state.camera.lookAt(0, 0, 0)
        })
        return <group ref={ref} {...props} />
    }
  
    function Carousel({ radius = 4, count = 8 }) {
        const cards = [
            { url: '/assets/images/carousel/aerobay_home.webp', title: 'Aerobay', description: 'Description 1' },
            { url: '/assets/images/carousel/cv.webp', title: 'CV', description: 'Description 2' },
            { url: '/assets/images/carousel/portfolio_old.webp', title: 'Portfolio - 2022', description: 'Description 3' },
            { url: '/assets/images/carousel/devxr_classic.webp', title: 'DevXR ( classique )', description: 'Description 4' },
            { url: '/assets/images/carousel/devxr_immersif.webp', title: 'DevXR ( immersif )', description: 'Description 5' },
            { url: '/assets/images/carousel/catacombes.webp', title: 'Catacombes', description: 'Description 6' },
            { url: '/assets/images/carousel/sophiemarechal_avocat.webp', title: 'Sophie Marechal', description: 'Description 7' },
            { url: '/assets/images/carousel/portfolio_home.webp', title: 'Portfolio', description: 'Description 8' },
        ];
    
        return cards.map((card, i) => {
            const angle = (i / count) * Math.PI * 2;
            const position = [
                Math.sin(angle) * radius,
                0,
                Math.cos(angle) * radius,
            ];
    
            return (
                <Card
                    key={i}
                    url={card.url}
                    title={card.title}
                    description={card.description}
                    position={position}
                    rotation={[0, Math.PI + angle, 0]}
                />
            );
        });
    }
    

    function Card({ url, title = "Titre", description = "Description", ...props }) {
        const ref = useRef();
        const ref_img = useRef();

        const [hovered, hover] = useState(false);
    
        const pointerOver = (e) => {
            e.stopPropagation();
            hover(true);

            if (ref.current) {
                console.log('Hovered Card Info:', {
                    position: ref.current.position,
                    rotation: ref.current.rotation,
                    scale: ref.current.scale,
                    url: url,
                });
            }
        };

    
        const pointerOut = () => hover(false);
    
        useFrame((state, delta) => {
            // Animations
            easing.damp3(ref.current.scale, hovered ? [1.2, 1.2, 1] : [1, 1, 1], 0.1, delta); 
            // easing.damp3(ref.current.scale, hovered ? 1.15 : 1, 0.1, delta);

            easing.damp(ref_img.current.material, 'radius', hovered ? 0.01 : 0.03, 0.2, delta);
            // easing.damp(ref_img.current.material, 'zoom', hovered ? 1 : 1.1, 0.2, delta);
            easing.damp(ref.current.rotation, 'z', hovered ? 0 : 0, 0.1, delta);
            easing.damp(ref.current.rotation, 'x', hovered ? 0 : 0, 0.1, delta);
        });
    
        return (
            <group ref={ref} {...props}>
                {/* Carte */}
                <Image
                    url={url}
                    transparent
                    side={THREE.DoubleSide}
                    // side={THREE.BackSide}
                    onPointerOver={pointerOver}
                    onPointerOut={pointerOut}
                    ref={ref_img}
                    onUpdate={(self) => {
                        if (self.material && self.material.map) {
                            // Appliquer une rotation de la texture
                            self.material.map.center.set(0.5, 0.5); // Centre de la texture pour pivoter correctement
                            self.material.map.rotation = Math.PI;   // Rotation de 180°
                            self.material.map.flipY = true;        // Désactive le flipY par défaut
                            
                            self.material.map.needsUpdate = true;   // Indique que la texture a changé
                        }
                    }}
                >
                    <bentPlaneGeometry args={[0.2, 2.9, 1.5, 20, 20]} />
                </Image>
    
                {/* Texte (affiché uniquement au survol) */}
                {hovered && (
                    <group rotation={[0, Math.PI, 0]} >
    
                        {/* Titre */}
                        <Text
                            fontSize={0.1}
                            color="white"
                            anchorX="center"
                            anchorY="middle"
                            position={[0, 0.3, 0.4]}
                        >
                            {title}
                        </Text>
    
                        {/* Description */}
                        <Text
                            fontSize={0.07}
                            color="white"
                            anchorX="center"
                            anchorY="middle"
                            position={[0, 0.1, 0.4]}
                        >
                            {description}
                        </Text>
                    </group>
                )}
            </group>
        );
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
                                    
                                    <Canvas camera={{ position: [0, 0, 40], fov: 10 }}>
                                        <fog attach="fog" args={['#000000', 5, 15]} />
                                        <ScrollControls pages={5} damping={0.1} infinite>
                                            <Rig rotation={[0, 0, 0]}>
                                                <Carousel />
                                            </Rig>
                                            {/* <Banner position={[0, -0.15, 0]} /> */}
                                        </ScrollControls>
                                        <Environment preset="dawn" blur={0.5} />
                                        <Sparkles count={300} scale={10} size={10} speed={0.4} />
                                        <CustomMouse />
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
