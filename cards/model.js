(function(root){
  'use strict';
  const bmi=(height,weight)=>height>0&&weight>0?Number((weight/(height/100)**2).toFixed(1)):null;
  const swipe=(offset,velocity,width,index,total)=>{
    const projected=offset+velocity*0.16;
    if(projected < -width*.24&&index<total-1)return 1;
    if(projected > width*.24&&index>0)return -1;
    return 0;
  };
  // Replace strength tasks once while preserving each saved running task intact.
  const migratePlans=(state,plans,revision)=>{
    if(state.planRevision>=revision)return state;
    const migrated=Object.fromEntries(Object.entries(plans).map(([kind,list])=>{
      const running=state.plans?.[kind]?.find(e=>e.id===`${kind}-1`)
        ||state.plans?.[kind]?.find(e=>e.timed&&/跑步|爬坡|快走/.test(e.name));
      return [kind,JSON.parse(JSON.stringify([running||list[0],...list.slice(1)]))];
    }));
    return {...state,plans:migrated,planRevision:revision};
  };
  const repetitionLabel=reps=>/^[\d\s.–—~～-]+$/.test(String(reps))?`${reps} 次`:String(reps);
  const duplicate=value=>JSON.parse(JSON.stringify(value));
  const planKinds=['push','pull','legs'];
  const validPlans=value=>value&&planKinds.every(kind=>Array.isArray(value[kind]));
  const runningTask=(list,kind)=>list.find(e=>e.id===`${kind}-1`||e.timed&&/跑步|爬坡|快走/.test(e.name));
  function initializePrograms(state,templates,originalDefaults){
    const keys=['original',...Object.keys(templates)];
    const active=keys.includes(state.activeProgram)?state.activeProgram:'original';
    const programs={};
    for(const key of keys){
      const fallback=key==='original'?originalDefaults:templates[key];
      programs[key]=duplicate(validPlans(state.programs?.[key])?state.programs[key]:fallback);
    }
    // The top-level active plan remains authoritative for upgrades from the previous app.
    if(validPlans(state.plans))programs[active]=duplicate(state.plans);
    for(const key of keys){
      if(key===active||validPlans(state.programs?.[key]))continue;
      for(const kind of planKinds){
        const running=runningTask(programs[active][kind],kind);
        if(running)programs[key][kind][0]=duplicate(running);
      }
    }
    return {...state,activeProgram:active,programs,plans:programs[active]};
  }
  function selectProgram(state,key){
    if(!state.programs?.[key]||key===state.activeProgram)return state;
    const next=duplicate(state.programs[key]);
    for(const kind of planKinds){
      const running=runningTask(state.plans[kind],kind);if(!running)continue;
      const index=next[kind].findIndex(e=>e.id===running.id||e.id===`${kind}-1`||e.timed&&/跑步|爬坡|快走/.test(e.name));
      if(index<0)next[kind].unshift(duplicate(running));else next[kind][index]=duplicate(running);
    }
    return {...state,activeProgram:key,plans:next,programs:{...state.programs,[state.activeProgram]:state.plans,[key]:next}};
  }
  function storageSnapshot(state){
    const programs={...state.programs};delete programs[state.activeProgram];
    // Keep custom photo data once rather than duplicating the active plan in localStorage.
    return {...state,programs};
  }
  const api={bmi,swipe,migratePlans,repetitionLabel,initializePrograms,selectProgram,storageSnapshot};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FitnessModel=api;
})(typeof window!=='undefined'?window:globalThis);
