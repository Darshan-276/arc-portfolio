'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Html, useGLTF } from '@react-three/drei';
import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Group, Mesh, MeshStandardMaterial, AdditiveBlending, DoubleSide, Vector3 } from 'three';
import * as THREE from 'three';
import gsap from 'gsap';
import { Activity, ArrowUpRight, Cpu, Layers3, Compass, UserRound, X } from 'lucide-react';

type ExperienceProps={onReady?:()=>void};
const menu=[{id:'profile',label:'PROFILE',Icon:UserRound,corner:'top-left'},{id:'projects',label:'PROJECTS',Icon:Layers3,corner:'top-right'},{id:'capabilities',label:'CAPABILITIES',Icon:Cpu,corner:'bottom-left'},{id:'contact',label:'CONTACT',Icon:ArrowUpRight,corner:'bottom-right'}];

class SceneErrorBoundary extends Component<{children:React.ReactNode;fallback:React.ReactNode;onFailure:()=>void},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return{failed:true}}componentDidCatch(error:Error){console.error('A.R.C. 3D scene failed:',error);this.props.onFailure()}render(){return this.state.failed?this.props.fallback:this.props.children}}

function Model({power,spinRef}:{power:React.MutableRefObject<number>;spinRef:React.RefObject<Group|null>}){
 const {scene}=useGLTF('/models/arc-reactor.glb');
 const model=useMemo(()=>{const copy=scene.clone(true);const box=new THREE.Box3().setFromObject(copy);const size=box.getSize(new Vector3());const center=box.getCenter(new Vector3());const scale=3.05/Math.max(size.x,size.y,size.z);copy.position.set(-center.x*scale,-center.y*scale,-center.z*scale);copy.scale.setScalar(scale);const emissive:MeshStandardMaterial[]=[];copy.traverse(o=>{if((o as Mesh).isMesh){const mesh=o as Mesh;mesh.castShadow=false;mesh.receiveShadow=false;const mats=Array.isArray(mesh.material)?mesh.material:[mesh.material];for(const material of mats){if(material instanceof MeshStandardMaterial){material.envMapIntensity=.8;material.emissive.set('#00a8c8');material.emissiveIntensity=0;material.needsUpdate=true;emissive.push(material)}}}});copy.userData.arcEmissive=emissive;return copy},[scene]);
 useFrame((_,dt)=>{if(spinRef.current&&power.current>.02)spinRef.current.rotation.z+=dt*(.08+power.current*.17);const mats=model.userData.arcEmissive as MeshStandardMaterial[];for(const material of mats)material.emissiveIntensity=power.current*.38});
 return <group ref={spinRef}><primitive object={model}/></group>
}

function AccretionDisk({power,lowPower}:{power:React.MutableRefObject<number>;lowPower:boolean}){
 const group=useRef<Group>(null);const material=useRef<THREE.ShaderMaterial>(null);
 const uniforms=useMemo(()=>({uTime:{value:0},uPower:{value:0}}),[]);
 useFrame((_,dt)=>{if(group.current){group.current.rotation.z+=dt*.035;group.current.rotation.x=.54}if(material.current){material.current.uniforms.uTime.value+=dt;material.current.uniforms.uPower.value=power.current}});
 return <group ref={group} rotation={[.54,0,0]} scale={lowPower?.83:1.16}>
  <mesh rotation={[0,0,0]}><ringGeometry args={[1.36,2.35,128,2]}/><shaderMaterial ref={material} uniforms={uniforms} transparent depthWrite={false} side={DoubleSide} blending={AdditiveBlending} vertexShader={`varying vec2 vUv; varying vec3 vPos; void main(){vUv=uv;vPos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`} fragmentShader={`uniform float uTime;uniform float uPower;varying vec2 vUv;varying vec3 vPos; void main(){float r=length(vPos.xy);float a=atan(vPos.y,vPos.x);float band=sin(a*7.-uTime*2.8+r*13.)*.5+.5;float flow=sin(a*3.+uTime*1.4-r*8.)*.5+.5;float edge=smoothstep(1.36,1.55,r)*(1.-smoothstep(2.05,2.35,r));float streak=pow(band,.8)*.58+pow(flow,5.)*.65;float intensity=edge*(.12+streak*.9)*(.14+uPower*.9);vec3 col=mix(vec3(.0,.23,.74),vec3(.0,.82,1.),flow);gl_FragColor=vec4(col,intensity);}`}/></mesh>
  <mesh rotation={[.12,0,.1]} scale={[1.03,.82,.8]}><torusGeometry args={[1.78,.012,6,150]}/><meshBasicMaterial color="#55dcff" transparent opacity={.16} blending={AdditiveBlending}/></mesh>
  <mesh rotation={[-.1,0,-.25]} scale={[1.01,.75,.68]}><torusGeometry args={[1.93,.018,6,150]}/><meshBasicMaterial color="#178bff" transparent opacity={.18} blending={AdditiveBlending}/></mesh>
 </group>
}
function Sparks({power,lowPower}:{power:React.MutableRefObject<number>;lowPower:boolean}){const ref=useRef<THREE.Points>(null);const count=lowPower?55:110;const positions=useMemo(()=>{const a=new Float32Array(count*3);for(let i=0;i<count;i++){const angle=Math.random()*Math.PI*2,r=1.35+Math.random()*1.1;a[i*3]=Math.cos(angle)*r;a[i*3+1]=(Math.random()-.5)*.65;a[i*3+2]=Math.sin(angle)*r}return a},[count]);useFrame((_,dt)=>{if(ref.current){ref.current.rotation.y+=dt*.02*power.current;const m=ref.current.material as THREE.PointsMaterial;m.opacity=.08+power.current*.48}});return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry><pointsMaterial color="#71dcff" size={.022} transparent opacity={0} depthWrite={false} blending={AdditiveBlending}/></points>}
function Scene({power,spinRef,lowPower,onModelReady}:{power:React.MutableRefObject<number>;spinRef:React.RefObject<Group|null>;lowPower:boolean;onModelReady:()=>void}){useEffect(()=>{onModelReady()},[onModelReady]);return <><ambientLight intensity={.32}/><directionalLight position={[0,2,5]} intensity={1.15} color="#d4dce4"/><pointLight position={[0,0,2.2]} color="#00baff" intensity={power.current*2.1} distance={8}/><pointLight position={[-2,-1,-1]} color="#d7a94e" intensity={.7}/><AccretionDisk power={power} lowPower={lowPower}/><Sparks power={power} lowPower={lowPower}/><Model power={power} spinRef={spinRef}/></>}

function Loading(){return <Html center><div className="reactor-load"><span className="load-pip"/> PREPARING CORE</div></Html>}

export default function ArcReactorExperience({onReady}:ExperienceProps){
 const [ready,setReady]=useState(false),[activated,setActivated]=useState(false),[home,setHome]=useState(false),[reduced,setReduced]=useState(false),[failed,setFailed]=useState(false);
 const power=useRef(0),spinRef=useRef<Group>(null),root=useRef<HTMLDivElement>(null),canvasWrap=useRef<HTMLDivElement>(null),timeline=useRef<gsap.core.Timeline|null>(null),lowPower=useMemo(()=>typeof window!=='undefined'&&window.matchMedia('(max-width: 700px)').matches,[]);
 useEffect(()=>{const mq=window.matchMedia('(prefers-reduced-motion: reduce)');setReduced(mq.matches);const cb=(e:MediaQueryListEvent)=>setReduced(e.matches);mq.addEventListener('change',cb);return()=>mq.removeEventListener('change',cb)},[]);
 const modelReady=useCallback(()=>{setReady(true);onReady?.()},[onReady]);
 const modelFailure=useCallback(()=>{console.error('A.R.C. reactor asset failed at /models/arc-reactor.glb');setFailed(true);setReady(true);setActivated(true);setHome(true);power.current=1},[]);
 const animate=(skip=false)=>{if(!ready||activated)return;setActivated(true);const duration=reduced ? .38 : 1.5;const tl=gsap.timeline({onComplete:()=>setHome(true)});timeline.current=tl;tl.to(power,{current:.22,duration:duration*.85,ease:'power2.out'},0).to({}, {duration:reduced ? .22 : 1.2}).to(power,{current:.58,duration:reduced ? .3 : 1.3,ease:'power2.inOut'}).to({}, {duration:reduced ? .18 : .9}).to(power,{current:1,duration:reduced ? .35 : 1.2,ease:'power3.out'}).to(root.current,{'--energy':1,duration:reduced ? .3 : 1.1},'<').to(canvasWrap.current,{scale:reduced ? .85 : .77,duration:skip?.18:(reduced ? .6 : 1.35),ease:'power2.inOut'},'<').to(canvasWrap.current,{y:0,duration:skip?.18:(reduced ? .6 : 1.35),ease:'power2.inOut'},'<').add(()=>setHome(true));};
 const skip=()=>{timeline.current?.progress(1);setHome(true)};
 return <div className={`arc-experience ${home?'is-home':''} ${activated?'is-active':''}`} ref={root}>
  <div className="space-atmosphere" aria-hidden="true"/><div className="reactor-canvas" ref={canvasWrap}><SceneErrorBoundary onFailure={modelFailure} fallback={<div className="webgl-fallback"><div className="fallback-reactor"><i/><b/></div><p>3D CORE UNAVAILABLE</p></div>}><Canvas dpr={[1,lowPower?1.2:1.65]} camera={{position:[0,0,6.5],fov:36}} gl={{alpha:true,antialias:!lowPower,powerPreference:'high-performance'}} onCreated={({gl})=>{gl.setClearColor('#000000',0)}}><Suspense fallback={<Loading/>}><Scene power={power} spinRef={spinRef} lowPower={lowPower} onModelReady={modelReady}/></Suspense></Canvas></SceneErrorBoundary></div>
  <div className="intro-interface"><div className="arc-brand"><span>A.R.C.</span><small>PERSONAL ENGINEERING INTERFACE</small></div><div className="intro-status"><span className={activated?'online':''}/><span>A.R.C. SYSTEM</span><b>REACTOR {home?'ONLINE':activated?'IGNITION':'DORMANT'}</b></div>{!activated&&<button className="initialize-button" disabled={!ready||failed} onClick={()=>animate()}><span>{ready?'INITIALIZE':'PREPARING CORE'}</span><ArrowUpRight size={14}/></button>}{activated&&!home&&<button className="skip-button" onClick={skip}>SKIP INTRO <X size={12}/></button>}</div>
  <div className={`corner-navigation ${home?'revealed':''}`}>{menu.map(({id,label,Icon,corner},i)=><a key={id} id={`nav-${id}`} className={`corner-panel ${corner}`} href={`#${id}`} style={{'--delay':`${i*110}ms`} as React.CSSProperties} tabIndex={home?0:-1}><Icon size={17}/><span className="corner-index">0{i+1} / SECTION</span><strong>{label}</strong><ArrowUpRight className="corner-arrow" size={14}/></a>)}</div>
  <a className={`journey-link ${home?'revealed':''}`} href="#journey" tabIndex={home?0:-1}><Compass size={13}/> ACCESS ENGINEERING JOURNEY</a><div className={`telemetry ${home?'revealed':''}`}><Activity size={13}/> CORE OUTPUT <b>{home?'100%':'—'}</b><span>·</span> SYSTEM {home?'ONLINE':'STANDBY'}</div>
 </div>
}
useGLTF.preload('/models/arc-reactor.glb');
