export type Project = { id:string; name:string; category:string; status:'In development'|'Planned'; summary:string; details:string[]; tags:string[] };
export type CapabilityGroup = { title:string; items:string[] };
export type JourneyItem = { period:string; title:string; detail:string; status:'Current'|'Planned' };
export const portfolio = {
  personal:{ name:'Darshan Deshmukh', role:'Personal Engineering Interface', headline:'Engineering ideas into reality.', intro:'Electronics, embedded systems and software development — exploring ideas, building prototypes and turning concepts into functional experiences.', location:'India' },
  profile:{ eyebrow:'01 / PROFILE', title:'Curiosity, made tangible.', body:'I’m an engineering learner drawn to the space where hardware and software meet. This portfolio is a living record of experiments, prototypes and ideas in progress.', education:[] as string[] },
  projects:[{id:'posture-guard',name:'Posture Guard',category:'WEARABLE · EMBEDDED SYSTEMS',status:'In development',summary:'A wearable posture-monitoring concept built around an upper-back / shoulder-mounted device, IMU sensing and a connected dashboard.',details:['Concept: a compact wearable mounted across the upper back or shoulder.','Planned: use IMU motion data to identify posture patterns and provide feedback.','Planned: connected dashboard for viewing posture data and trends.'],tags:['IMU','Wearable','Dashboard']}],
  capabilities:[{title:'PROGRAMMING',items:['Software development']},{title:'EMBEDDED SYSTEMS',items:['Embedded systems']},{title:'ELECTRONICS',items:['Electronics']},{title:'HARDWARE',items:['Microcontrollers','Sensors']},{title:'DEVELOPMENT TOOLS',items:['Development tools']}] as CapabilityGroup[],
  journey:[{period:'NOW',title:'Building the foundation',detail:'Learning, prototyping and documenting engineering ideas.',status:'Current' as const},{period:'NEXT',title:'Milestones in progress',detail:'Education, projects and learning milestones will be added as they take shape.',status:'Planned' as const}] as JourneyItem[],
  contact:{email:'',github:'',linkedin:'',resume:''},
  navigation:[{id:'profile',label:'PROFILE',index:'01'},{id:'projects',label:'PROJECTS',index:'02'},{id:'capabilities',label:'CAPABILITIES',index:'03'},{id:'journey',label:'JOURNEY',index:'04'},{id:'contact',label:'CONTACT',index:'05'}]
};
