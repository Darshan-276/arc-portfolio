'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Group, Mesh, MeshStandardMaterial, AdditiveBlending, DoubleSide, Vector3 } from 'three';
import * as THREE from 'three';
import gsap from 'gsap';
import { Activity, ArrowUpRight, Cpu, Layers3, Compass, UserRound, X } from 'lucide-react';

type ExperienceProps={onReady?:()=>void};
const menu=[{id:'profile',label:'PROFILE',Icon:UserRound,corner:'top-left'},{id:'projects',label:'PROJECTS',Icon:Layers3,corner:'top-right'},{id:'capabilities',label:'CAPABILITIES',Icon:Cpu,corner:'bottom-left'},{id:'contact',label:'CONTACT',Icon:ArrowUpRight,corner:'bottom-right'}];

/**
 * This boundary intentionally renders `null` after a model failure. Rendering a DOM
 * fallback here would replace the R3F tree while its renderer is reconciling, which
 * is the lifecycle race that React 19 reports as a synchronous root unmount.
 */
class ModelErrorBoundary extends Component<{children:React.ReactNode;onFailure:(error:Error)=>void},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return{failed:true}}componentDidCatch(error:Error){this.props.onFailure(error)}render(){return this.state.failed?null:this.props.children}}

type ModelMetrics={meshes:number;geometryCount:number;materialCount:number;size:[number,number,number]};

function Model({power,spinRate,spinRef,onLoaded,onJourney}:{power:React.MutableRefObject<number>;spinRate:React.MutableRefObject<number>;spinRef:React.RefObject<Group|null>;onLoaded:(metrics:ModelMetrics)=>void;onJourney:()=>void}){
 const {scene}=useGLTF('/models/arc-reactor.glb');
 const {model,metrics}=useMemo(()=>{const copy=scene.clone(true);const box=new THREE.Box3().setFromObject(copy);const size=box.getSize(new Vector3());const center=box.getCenter(new Vector3());if(box.isEmpty()||Math.max(size.x,size.y,size.z)<=0)throw new Error('Arc Reactor GLB has an empty bounding box');const scale=2.3/Math.max(size.x,size.y,size.z);copy.position.set(-center.x*scale,-center.y*scale,-center.z*scale);copy.scale.setScalar(scale);const emissive:MeshStandardMaterial[]=[];let meshes=0,geometryCount=0,materialCount=0;copy.traverse(o=>{if((o as Mesh).isMesh){const mesh=o as Mesh;meshes++;mesh.castShadow=false;mesh.receiveShadow=false;if(mesh.geometry.attributes.position?.count)geometryCount++;const original=Array.isArray(mesh.material)?mesh.material:[mesh.material];const mats=original.map(material=>material.clone());mesh.material=Array.isArray(mesh.material)?mats:mats[0];for(const material of mats){materialCount++;if(material instanceof MeshStandardMaterial){material.envMapIntensity=.85;if(material.emissive.getHex()!==0){material.emissiveIntensity=0;material.needsUpdate=true;emissive.push(material)}}}}});if(!meshes||!geometryCount||!materialCount)throw new Error('Arc Reactor GLB contains no renderable mesh geometry or materials');copy.userData.arcEmissive=emissive;return{model:copy,metrics:{meshes,geometryCount,materialCount,size:[size.x,size.y,size.z] as [number,number,number]}}},[scene]);
 useEffect(()=>{onLoaded(metrics)},[metrics,onLoaded]);
 useFrame((_,dt)=>{if(spinRef.current&&power.current>.02)spinRef.current.rotation.z+=dt*(.02+spinRate.current*.42);const mats=model.userData.arcEmissive as MeshStandardMaterial[];for(const material of mats)material.emissiveIntensity=power.current*.46});
 // The supplied GLB is authored in an X/Z presentation plane. Rotate it upright so
 // the camera sees its face, not its thin edge along the world Z axis.
 return <group rotation={[-Math.PI/2,0,0]} onClick={onJourney}><group ref={spinRef}><primitive object={model}/></group></group>
}

function AccretionDisk({power,lowPower}:{power:React.MutableRefObject<number>;lowPower:boolean}){
 const group=useRef<Group>(null);const material=useRef<THREE.ShaderMaterial>(null);const ribbonA=useRef<THREE.MeshBasicMaterial>(null);const ribbonB=useRef<THREE.MeshBasicMaterial>(null);
 const uniforms=useMemo(()=>({uTime:{value:0},uPower:{value:0}}),[]);
 useFrame((_,dt)=>{if(group.current){group.current.rotation.z+=dt*(.025+power.current*.08);group.current.rotation.x=.54}if(material.current){material.current.uniforms.uTime.value+=dt;material.current.uniforms.uPower.value=power.current}if(ribbonA.current)ribbonA.current.opacity=.015+power.current*.25;if(ribbonB.current)ribbonB.current.opacity=.01+power.current*.2});
 return <group ref={group} rotation={[.54,0,0]} scale={lowPower?.83:1.16}>
  <mesh rotation={[0,0,0]}><ringGeometry args={[1.36,2.35,128,2]}/><shaderMaterial ref={material} uniforms={uniforms} transparent depthWrite={false} side={DoubleSide} blending={AdditiveBlending} vertexShader={`varying vec2 vUv; varying vec3 vPos; void main(){vUv=uv;vPos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`} fragmentShader={`uniform float uTime;uniform float uPower;varying vec2 vUv;varying vec3 vPos; void main(){float r=length(vPos.xy);float a=atan(vPos.y,vPos.x);float band=sin(a*7.-uTime*2.8+r*13.)*.5+.5;float flow=sin(a*3.+uTime*1.4-r*8.)*.5+.5;float edge=smoothstep(1.36,1.55,r)*(1.-smoothstep(2.05,2.35,r));float streak=pow(band,.8)*.58+pow(flow,5.)*.65;float intensity=edge*(.12+streak*.9)*(.14+uPower*.9);vec3 col=mix(vec3(.0,.23,.74),vec3(.0,.82,1.),flow);gl_FragColor=vec4(col,intensity);}`}/></mesh>
  <mesh rotation={[.12,0,.1]} scale={[1.03,.82,.8]}><torusGeometry args={[1.78,.012,6,150]}/><meshBasicMaterial ref={ribbonA} color="#55dcff" transparent opacity={.015} blending={AdditiveBlending}/></mesh>
  <mesh rotation={[-.1,0,-.25]} scale={[1.01,.75,.68]}><torusGeometry args={[1.93,.018,6,150]}/><meshBasicMaterial ref={ribbonB} color="#178bff" transparent opacity={.01} blending={AdditiveBlending}/></mesh>
 </group>
}
function Sparks({power,lowPower}:{power:React.MutableRefObject<number>;lowPower:boolean}){const ref=useRef<THREE.Points>(null);const count=lowPower?55:110;const positions=useMemo(()=>{const a=new Float32Array(count*3);for(let i=0;i<count;i++){const angle=Math.random()*Math.PI*2,r=1.35+Math.random()*1.1;a[i*3]=Math.cos(angle)*r;a[i*3+1]=(Math.random()-.5)*.65;a[i*3+2]=Math.sin(angle)*r}return a},[count]);useFrame((_,dt)=>{if(ref.current){ref.current.rotation.y+=dt*.02*power.current;const m=ref.current.material as THREE.PointsMaterial;m.opacity=.08+power.current*.48}});return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry><pointsMaterial color="#71dcff" size={.022} transparent opacity={0} depthWrite={false} blending={AdditiveBlending}/></points>}
function CameraRig({distance}:{distance:React.MutableRefObject<number>}){const {camera}=useThree();useFrame(()=>{camera.position.z=distance.current;camera.lookAt(0,0,0)});return null}
function CoreEnergy({power}:{power:React.MutableRefObject<number>}){const material=useRef<THREE.MeshBasicMaterial>(null);const light=useRef<THREE.PointLight>(null);useFrame(({clock})=>{const pulse=.86+Math.sin(clock.elapsedTime*6)*.14*power.current;if(material.current){material.current.opacity=power.current*.86;material.current.color.setRGB(.42+.35*pulse,.86+.1*pulse,1)}if(light.current)light.current.intensity=power.current*(2.5+pulse*1.5)});return <><mesh scale={1.02}><sphereGeometry args={[.36,32,24]}/><meshBasicMaterial ref={material} color="#6be6ff" transparent opacity={0} blending={AdditiveBlending} depthWrite={false}/></mesh><pointLight ref={light} color="#74e5ff" intensity={0} distance={6}/></>}
function Scene({power,spinRate,cameraDistance,spinRef,lowPower,effectsActive,onModelReady,onJourney}:{power:React.MutableRefObject<number>;spinRate:React.MutableRefObject<number>;cameraDistance:React.MutableRefObject<number>;spinRef:React.RefObject<Group|null>;lowPower:boolean;effectsActive:boolean;onModelReady:(metrics:ModelMetrics)=>void;onJourney:()=>void}){const coreLight=useRef<THREE.PointLight>(null);useFrame(()=>{if(coreLight.current)coreLight.current.intensity=.35+power.current*3.2});return <><CameraRig distance={cameraDistance}/><hemisphereLight args={["#d5e8f8","#0b1018",1.2]}/><directionalLight position={[2,4,5]} intensity={1.9} color="#ffffff"/><directionalLight position={[-3,-1,2]} intensity={1.1} color="#d7a94e"/><pointLight ref={coreLight} position={[0,0,2.6]} color="#00baff" intensity={.35} distance={9}/>{effectsActive&&<><AccretionDisk power={power} lowPower={lowPower}/><Sparks power={power} lowPower={lowPower}/><CoreEnergy power={power}/></>}<Model power={power} spinRate={spinRate} spinRef={spinRef} onLoaded={onModelReady} onJourney={onJourney}/></>}

export default function ArcReactorExperience({onReady}:ExperienceProps){
 const [ready,setReady]=useState(false),[activated,setActivated]=useState(false),[home,setHome]=useState(false),[reduced,setReduced]=useState(false),[failed,setFailed]=useState(false);
 const power=useRef(0),spinRate=useRef(0),cameraDistance=useRef(6.5),modelLoaded=useRef(false),spinRef=useRef<Group>(null),root=useRef<HTMLDivElement>(null),canvasWrap=useRef<HTMLDivElement>(null),timeline=useRef<gsap.core.Timeline|null>(null),lowPower=useMemo(()=>typeof window!=='undefined'&&window.matchMedia('(max-width: 700px)').matches,[]);
 useEffect(()=>{const mq=window.matchMedia('(prefers-reduced-motion: reduce)');setReduced(mq.matches);const cb=(e:MediaQueryListEvent)=>setReduced(e.matches);mq.addEventListener('change',cb);return()=>mq.removeEventListener('change',cb)},[]);
 const modelReady=useCallback((metrics:ModelMetrics)=>{modelLoaded.current=true;if(process.env.NODE_ENV==='development')console.info('A.R.C. GLB ready',metrics);setFailed(false);setReady(true);onReady?.()},[onReady]);
 const modelFailure=useCallback((error:Error)=>{console.error('A.R.C. reactor asset failed at /models/arc-reactor.glb',error);setFailed(true)},[]);
 useEffect(()=>{let active=true;fetch('/models/arc-reactor.glb',{method:'HEAD'}).then(response=>{if(!response.ok)throw new Error(`GLB request returned ${response.status}`);if(process.env.NODE_ENV==='development')console.info('A.R.C. GLB request verified',{status:response.status,length:response.headers.get('content-length')})}).catch(error=>{if(active&&!modelLoaded.current)modelFailure(error)});return()=>{active=false;timeline.current?.kill()}},[modelFailure]);
 const animate=()=>{if(!ready||activated)return;setActivated(true);const scale=reduced?.42:1;const tl=gsap.timeline({onComplete:()=>{spinRate.current=.34}});timeline.current=tl;
  // 0–1.5s: mechanical awakening; 1.5–3.5s: accumulation; 3.5–6.5s: vortex;
  // 6.5–7.5s: ignition; 7.5–9s: camera pullback and interface reveal.
  tl.to(spinRate,{current:1.15,duration:1.5*scale,ease:'power2.in'},0).to(cameraDistance,{current:5.45,duration:1.5*scale,ease:'power2.out'},0).to(power,{current:.2,duration:1.5*scale,ease:'power2.out'},0)
   .to(power,{current:.52,duration:2*scale,ease:'power2.inOut'},1.5*scale).to(spinRate,{current:.78,duration:2*scale,ease:'power1.out'},1.5*scale)
   .to(power,{current:.8,duration:3*scale,ease:'power2.inOut'},3.5*scale).to(root.current,{'--energy':.8,duration:3*scale,ease:'power1.inOut'},3.5*scale)
   .to(power,{current:1,duration:1*scale,ease:'power3.out'},6.5*scale).to(root.current,{'--energy':1,duration:1*scale,ease:'power2.out'},6.5*scale)
   .add(()=>setHome(true),7.5*scale).to(cameraDistance,{current:7.25,duration:1.5*scale,ease:'power2.inOut'},7.5*scale).to(canvasWrap.current,{scale:reduced?.84:.77,duration:1.5*scale,ease:'power2.inOut'},7.5*scale)
 };
 const skip=()=>{timeline.current?.progress(1);setHome(true)};
 const journey=useCallback(()=>{if(home)document.getElementById('journey')?.scrollIntoView({behavior:reduced?'auto':'smooth'})},[home,reduced]);
 return <div className={`arc-experience ${home?'is-home':''} ${activated?'is-active':''}`} ref={root}>
  <div className="space-atmosphere" aria-hidden="true"/><div className="reactor-canvas" ref={canvasWrap}><Canvas dpr={[1,lowPower?1.2:1.65]} camera={{position:[0,0,6.5],fov:36,near:.1,far:100}} gl={{alpha:true,antialias:!lowPower,powerPreference:'high-performance'}} fallback={<div className="webgl-fallback" role="status"><p>WEBGL UNAVAILABLE</p><a href="#profile">ACCESS PORTFOLIO</a></div>} onCreated={({gl,size,camera})=>{gl.setClearColor('#000000',0);if(process.env.NODE_ENV==='development')console.info('A.R.C. canvas ready',{width:size.width,height:size.height,camera:camera.position.toArray()})}}><ModelErrorBoundary onFailure={modelFailure}><Suspense fallback={null}><Scene power={power} spinRate={spinRate} cameraDistance={cameraDistance} spinRef={spinRef} lowPower={lowPower} effectsActive={activated} onModelReady={modelReady} onJourney={journey}/></Suspense></ModelErrorBoundary></Canvas></div>
  <div className="intro-interface">{!ready&&!failed&&<div className="reactor-load" role="status" style={{position:'absolute',left:'50%',top:'calc(50% - 18px)',transform:'translate(-50%,-50%)'}}><span className="load-pip"/> PREPARING CORE</div>}{failed&&<div className="reactor-load" role="alert" style={{position:'absolute',left:'50%',top:'calc(50% - 18px)',transform:'translate(-50%,-50%)',color:'#f1a7a7',borderColor:'rgba(198,45,48,.5)'}}>CORE ASSET UNAVAILABLE</div>}<div className="arc-brand"><span>A.R.C.</span><small>PERSONAL ENGINEERING INTERFACE</small></div><div className="intro-status"><span className={activated?'online':''}/><span>A.R.C. SYSTEM</span><b>REACTOR {home?'ONLINE':activated?'IGNITION':ready?'DORMANT':'PREPARING'}</b></div>{!activated&&<button className="initialize-button" disabled={!ready||failed} onClick={()=>animate()}><span>{ready?'INITIALIZE':'PREPARING CORE'}</span><ArrowUpRight size={14}/></button>}{activated&&!home&&<button className="skip-button" onClick={skip}>SKIP INTRO <X size={12}/></button>}</div>
  <div className={`corner-navigation ${home?'revealed':''}`}>{menu.map(({id,label,Icon,corner},i)=><a key={id} id={`nav-${id}`} className={`corner-panel ${corner}`} href={`#${id}`} style={{'--delay':`${i*110}ms`} as React.CSSProperties} tabIndex={home?0:-1}><Icon size={17}/><span className="corner-index">0{i+1} / SECTION</span><strong>{label}</strong><ArrowUpRight className="corner-arrow" size={14}/></a>)}</div>
  <a className={`journey-link ${home?'revealed':''}`} href="#journey" tabIndex={home?0:-1}><Compass size={13}/> ACCESS ENGINEERING JOURNEY</a><div className={`telemetry ${home?'revealed':''}`}><Activity size={13}/> CORE OUTPUT <b>{home?'100%':'—'}</b><span>·</span> SYSTEM {home?'ONLINE':'STANDBY'}</div>
 </div>
}
useGLTF.preload('/models/arc-reactor.glb');
