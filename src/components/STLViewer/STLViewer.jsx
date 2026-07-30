import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, Stage } from "@react-three/drei";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader";
import { useRef } from "react";

import model from "../../assets/stl/Praktika.stl";
import "./STLViewer.css";

function WebGLFallback() {
    return (
        <div className="viewer__error">
            <h3>
                3D просмотр недоступен
            </h3>

            <p>
                Устройство не поддерживает WebGL.
                Попробуйте открыть страницу на другом устройстве.
            </p>
        </div>
    );
}


function STLModel() {

    const geometry = useLoader(STLLoader, model);

    geometry.computeVertexNormals();

    return (
        <mesh geometry={geometry}>
            <meshPhysicalMaterial
                color="#dadada"
                metalness={1}
                roughness={0.35}
                clearcoat={1}
                clearcoatRoughness={1}
                envMapIntensity={2}
            />
        </mesh>
    );
}



export default function STLViewer() {

    const controls = useRef();
    const isMobile = window.innerWidth < 768;


    return (

        <div className="viewer">


            <div className="viewer__top">

                <div>

                    <h3>
                        3D предпросмотр
                    </h3>

                    <p>
                        Вращайте модель для изучения конструкции
                    </p>

                </div>


                <span>
                    STL
                </span>

            </div>



            <Canvas
                shadows
                fallback={<WebGLFallback />}
                camera={{
                    position: [0, 0, 120],
                    fov: 45
                }}
            >

                <Stage
                    adjustCamera
                    preset="rembrandt"
                    intensity={1.2}
                    environment="studio"
                    shadows={!isMobile && {
                        type: "accumulative",
                        opacity: 0.3,
                        blur: 2.5,
                    }}
                >

                    <STLModel />

                </Stage>


                <OrbitControls
                    ref={controls}
                    makeDefault
                    enablePan
                    enableZoom
                    enableRotate
                    minDistance={20}
                    maxDistance={300}
                />

            </Canvas>



            <div className="viewer__controls">

                <button
                    onClick={() => {
                        controls.current.dollyOut(1.2);
                        controls.current.update();
                    }}
                >
                    +
                </button>


                <button
                    onClick={() => {
                        controls.current.dollyIn(1.2);
                        controls.current.update();
                    }}
                >
                    -
                </button>


                <button
                    onClick={() => {
                        controls.current.reset();
                    }}
                >
                    ↻
                </button>

            </div>



            <div className="viewer__hint">
                🖱 Вращение · колесо мыши — масштаб
            </div>


        </div>
    );
}