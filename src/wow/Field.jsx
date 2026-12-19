import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// One spiral galaxy, fixed behind the whole page.
const vertexShader = /* glsl */ `
uniform float uTime, uDpr, uScroll;
uniform vec2 uMouse;
attribute vec3 aColor;
attribute float aSize;
varying vec3 vColor;
void main() {
    float turn = uTime * 0.09 + uScroll;
    float c = cos(turn), s = sin(turn);
    vec2 q = mat2(c, s, -s, c) * position.xz;
    vec3 p = vec3(q.x, q.y * 0.42 + position.y - 1.6, q.y * 0.4);
    vec2 away = p.xy - uMouse;
    p.xy += normalize(away + 0.0001) * smoothstep(1.3, 0.0, length(away)) * 0.7;
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uDpr * aSize * (10.0 / -mv.z);
}`;

const fragmentShader = /* glsl */ `
varying vec3 vColor;
void main() {
    gl_FragColor = vec4(vColor, 0.95 * smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5)));
}`;

// three spiral arms, stored flat (x, height, z); the shader spins and tilts them
function makeGalaxy(n, width) {
    const position = new Float32Array(n * 3);
    const color = new Float32Array(n * 3);
    const size = new Float32Array(n);
    for (let i = 0; i < n; i++) {
        const r = Math.pow(Math.random(), 1.4) * Math.max(width * 0.62, 5) + 0.15;
        const a = (i % 3) * ((Math.PI * 2) / 3) + r * 0.75 + (Math.random() - 0.5) * Math.random() * 1.6;
        const core = Math.max(0, 1 - r / 5);
        position.set([Math.cos(a) * r, (Math.random() - 0.5) * 0.5, Math.sin(a) * r], i * 3);
        color.set(core > 0.75 ? [1, 0.7, 0.4] : core > 0.4 ? [0.8, 0.35, 1] : [0.2, 0.5, 1], i * 3);
        size[i] = 3 + Math.random() ** 2 * 8;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
    geometry.setAttribute("aColor", new THREE.BufferAttribute(color, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    return geometry;
}

function Galaxy({ still }) {
    const { viewport } = useThree();
    const material = useRef();
    const pointer = useRef(null);
    // width only: a phone's address bar changes the height mid-scroll and must not reshuffle the stars
    const geometry = useMemo(() => makeGalaxy(window.innerWidth < 700 ? 6000 : 14000, viewport.width), [viewport.width]);
    const uniforms = useMemo(() => ({ uTime: { value: 0 }, uScroll: { value: 0 }, uDpr: { value: 1 }, uMouse: { value: new THREE.Vector2(99, 99) } }), []);

    useEffect(() => () => geometry.dispose(), [geometry]);
    useEffect(() => {
        const move = (e) => { pointer.current = [e.clientX / window.innerWidth - 0.5, 0.5 - e.clientY / window.innerHeight]; };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
    }, []);

    useFrame((state, delta) => {
        const u = material.current.uniforms;
        if (!still) {
            u.uTime.value += delta;
            // the galaxy swirls as you scroll
            u.uScroll.value = THREE.MathUtils.damp(u.uScroll.value, window.scrollY * 0.0006, 4, delta);
        }
        u.uDpr.value = state.viewport.dpr;
        if (pointer.current) u.uMouse.value.set(pointer.current[0] * viewport.width, pointer.current[1] * viewport.height);
    });

    return (
        <points geometry={geometry} frustumCulled={false}>
            <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader}
                transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </points>
    );
}

export default function Field() {
    const still = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
    return (
        <div aria-hidden="true" className="fixed inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 10], fov: 50 }} dpr={[1, 1.75]}>
                <Galaxy still={still} />
            </Canvas>
        </div>
    );
}
