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
  const api={bmi,swipe,migratePlans,repetitionLabel};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FitnessModel=api;
})(typeof window!=='undefined'?window:globalThis);
