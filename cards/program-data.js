// Alternative programs are independent of the user's original screenshot plan.
// Starting loads are conservative trial references, not machine-independent standards.
(() => {
  const copy=x=>JSON.parse(JSON.stringify(x));
  const original=(kind,id,changes={})=>({...copy(DEFAULT_PLANS[kind].find(e=>e.id===id)),...changes});
  const exercise=(id,name,sets,reps,rest,muscle,equipment,image,weightReference,note,extra={})=>({id,name,sets,reps,rest,restLabel:`休息 ${rest} 秒`,muscle,equipment,image:`assets/${image}.png`,weightReference,weightDetail:'从参考范围下限或更轻重量试起。完成计划次数后仍能保留约 3–4 次规范动作的余力，再决定是否增加；做不稳就减轻。',note,...extra});
  const running=kind=>copy(DEFAULT_PLANS[kind][0]);
  window.TRAINING_PROGRAMS={
    original:{name:'原计划',equipment:'保留当前动作与设置',description:'你的推、拉、腿三分化计划',icon:'plan'},
    free:{name:'自由训练',equipment:'哑铃 · 杠铃 · 自重',description:'胸肩三头 / 背肩后二头 / 腿臀后侧链',icon:'dumbbell'},
    machine:{name:'器械训练',equipment:'固定器械 · 绳索',description:'胸肩三头 / 背肩后二头 / 腿臀后侧链',icon:'settings'}
  };
  window.PROGRAM_PLANS={
    free:{
      push:[running('push'),
        exercise('free-push-flat','平板哑铃卧推',3,'10–12',90,'胸大肌 · 肩前束 · 肱三头肌','哑铃 · 平板训练凳','program-flat-dumbbell-press','5 kg／单只起步','双脚踩稳，沉肩夹背，手腕保持中立。肘部微内收，控制下放，不用哑铃相撞。',{targets:['chest','frontDelts','triceps'],pattern:'horizontalPush'}),
        original('push','push-incline',{id:'free-push-incline',sets:3,reps:'10–12',rest:90,restLabel:'休息 90 秒',targets:['chest','frontDelts'],pattern:'inclinePush'}),
        exercise('free-push-shoulder','坐姿哑铃推肩',2,'10–12',90,'三角肌前束 · 中束 · 肱三头肌','哑铃 · 有靠背训练凳','program-dumbbell-shoulder-press','2.5–5 kg／单只试起','背部贴稳靠背，腹部收紧。前臂接近垂直，向上推起，不耸肩、不挺腰借力。',{targets:['frontDelts','sideDelts','triceps'],pattern:'verticalPush'}),
        exercise('free-push-lateral','哑铃侧平举',2,'12–15',60,'三角肌中束','轻哑铃','program-dumbbell-lateral-raise','1–2.5 kg／单只试起','肘微屈，沿身体两侧略偏前抬至肩高附近，慢慢还原。肩膀不向耳朵抬，不甩动。',{targets:['sideDelts'],pattern:'shoulderAbduction'}),
        original('push','push-triceps',{id:'free-push-triceps',sets:2,reps:'10–12',targets:['triceps'],pattern:'elbowExtension'})
      ],
      pull:[running('pull'),
        exercise('free-pull-pullup','弹力带辅助引体向上',3,'6–10',90,'背阔肌 · 肱二头肌','稳固单杠 · 助力弹力带','program-band-pullup','选择能稳定完成次数的助力带','检查弹力带与固定点，膝部放入助力带。先沉肩，再把肘部拉向身体两侧，缓慢还原，不摆腿借力。',{weightDetail:'先使用较强助力带；弹力带的助力随拉伸长度变化，不换算为固定公斤数。能稳定完成后，再逐渐减少助力。',targets:['lats','biceps'],pattern:'verticalPull'}),
        exercise('free-pull-row','单臂哑铃划船',3,'10–12',90,'背阔肌 · 菱形肌 · 肱二头肌','哑铃 · 平板训练凳','program-single-arm-dumbbell-row','5 kg／单只试起','一手一膝撑稳训练凳，另一脚踩地，腰背保持平直。肘贴近身体拉向髋部，不转体、不耸肩。',{side:'每侧',targets:['lats','midBack','biceps'],pattern:'horizontalPull'}),
        exercise('free-pull-rear','胸支撑哑铃反向飞鸟',3,'12–15',60,'三角肌后束 · 菱形肌 · 斜方肌中部','轻哑铃 · 上斜训练凳','program-dumbbell-reverse-fly','1–2.5 kg／单只试起','胸部贴住约 30° 上斜凳，双脚踩稳。肘微屈向两侧打开，不变成划船，不抬胸借力。',{targets:['rearDelts','midBack'],pattern:'rearDeltFly'}),
        exercise('free-pull-curl','哑铃二头弯举',3,'10–12',60,'肱二头肌','哑铃','program-dumbbell-curl','2.5–5 kg／单只试起','大臂贴近身体，肘部固定。掌心向上卷起，缓慢放下，不晃动腰背。',{targets:['biceps'],pattern:'elbowFlexion'})
      ],
      legs:[running('legs'),
        original('legs','legs-goblet',{id:'free-legs-goblet',sets:3,reps:'10–12',rest:90,restLabel:'休息 90 秒',targets:['quads','glutes'],pattern:'squat'}),
        original('legs','legs-romanian',{id:'free-legs-rdl',sets:3,reps:'10–12',targets:['hamstrings','glutes'],pattern:'hinge'}),
        original('legs','legs-bulgarian',{id:'free-legs-split',sets:2,reps:'8–10',targets:['quads','glutes'],pattern:'singleLegSquat'}),
        exercise('free-legs-calf','站姿哑铃提踵',3,'12–15',60,'小腿腓肠肌 · 比目鱼肌','哑铃（可选）· 稳固支撑','program-standing-calf-raise','先自重，再单手持 2.5–5 kg','一手扶稳支撑，两脚自然站立。缓慢抬起脚跟，再控制还原，不弹跳；先用自重练稳。',{targets:['calves'],pattern:'plantarFlexion'})
      ]
    },
    machine:{
      push:[running('push'),
        exercise('machine-push-chest','器械推胸',3,'10–12',90,'胸大肌 · 肩前束 · 肱三头肌','固定推胸器械','program-machine-chest-press','最轻档试起，可尝试 10–15 kg','座椅调到把手与胸部接近同高，背贴靠垫，双脚踩稳。推起不锁死肘，缓慢还原，不耸肩。',{targets:['chest','frontDelts','triceps'],pattern:'horizontalPush'}),
        exercise('machine-push-fly','绳索夹胸',2,'12–15',60,'胸大肌','双滑轮绳索器械 · 单手把','program-cable-chest-fly','每侧最轻档试起','双脚前后站稳，核心收紧，肘微屈。沿弧线合拢手臂，控制回程，不用身体前后晃动。',{targets:['chest'],pattern:'chestAdduction'}),
        exercise('machine-push-shoulder','器械推肩',2,'10–12',90,'三角肌前束 · 中束 · 肱三头肌','固定推肩器械','program-machine-shoulder-press','最轻档试起','调整座椅，让把手在肩部附近。背贴靠垫，腹部收紧，向上推起，不挺腰、不耸肩。',{targets:['frontDelts','sideDelts','triceps'],pattern:'verticalPush'}),
        original('push','push-y-raise',{id:'machine-push-y-raise',sets:2,targets:['sideDelts'],pattern:'shoulderAbduction'}),
        exercise('machine-push-triceps','绳索三头下压',3,'10–12',60,'肱三头肌','高位滑轮 · 绳索把','program-rope-pushdown','最轻档试起，可尝试 2.5–5 kg','大臂贴近身体，肩膀放松。只伸展肘部，向下压绳，慢慢还原，不用身体重量下压。',{targets:['triceps'],pattern:'elbowExtension'})
      ],
      pull:[running('pull'),
        original('pull','pull-neutral',{id:'machine-pull-pulldown',sets:3,reps:'10–12',rest:90,restLabel:'休息 90 秒',weightReference:'最轻档试起，参考 15–20 kg',weightDetail:'先试机器最轻档，再在 15–20 kg 附近轻量摸索。不同滑轮倍率不能直接比较公斤数；需要后仰甩动或耸肩才能拉动，就减轻。',targets:['lats','biceps'],pattern:'verticalPull'}),
        exercise('machine-pull-row','胸支撑器械划船',3,'10–12',90,'背阔肌 · 菱形肌 · 斜方肌中部','胸支撑划船器械','program-machine-row','最轻档试起，可尝试 10–15 kg','调整座椅和胸垫，胸部贴稳。肘向后拉，把手拉至腰侧，控制还原，不抬胸、不耸肩。',{targets:['lats','midBack','biceps'],pattern:'horizontalPull'}),
        exercise('machine-pull-rear','蝴蝶机反向飞鸟',2,'12–15',60,'三角肌后束 · 菱形肌 · 斜方肌中部','反向蝴蝶机','program-machine-reverse-fly','最轻档试起','面朝靠垫坐稳，胸部贴住靠垫。肘微屈，向两侧打开手臂，肩膀不耸起，缓慢还原。',{targets:['rearDelts','midBack'],pattern:'rearDeltFly'}),
        original('pull','pull-curl',{id:'machine-pull-curl',sets:3,weightReference:'最轻档试起，可尝试 2.5–5 kg',targets:['biceps'],pattern:'elbowFlexion'})
      ],
      legs:[running('legs'),
        exercise('machine-legs-press','器械腿举',3,'10–12',90,'股四头肌 · 臀大肌','腿举机','program-leg-press','先试空载／机器最小负重','臀背贴稳靠垫，脚掌踩实踏板，膝盖沿脚尖方向。只下降到骨盆仍稳定的位置，推起不锁膝。',{weightDetail:'先确认是插片式还是挂片式。挂片腿举机空架已有重量，先空载试；不套用其他品牌或哑铃深蹲的公斤数。',targets:['quads','glutes'],pattern:'squat'}),
        exercise('machine-legs-curl','坐姿腿弯举',3,'10–12',60,'腘绳肌 · 大腿后侧','坐姿腿弯举机','program-seated-leg-curl','最轻档试起','膝关节对准转轴，压垫固定大腿。脚跟向座椅下方卷回，髋部不抬起，缓慢还原。',{targets:['hamstrings'],pattern:'kneeFlexion'}),
        exercise('machine-legs-extension','坐姿腿屈伸',2,'12–15',60,'股四头肌','腿屈伸机','program-leg-extension','最轻档试起','膝关节对准器械转轴，背部贴靠垫。平稳伸膝，控制放下，不用甩动完成。',{targets:['quads'],pattern:'kneeExtension'}),
        exercise('machine-legs-glute','绳索后踢腿',2,'12–15',60,'臀大肌','低位滑轮 · 脚踝绑带 · 稳固扶手','program-cable-glute-kickback','每侧最轻档试起','绑带固定在脚踝，一手扶稳器械，核心收紧。腿向后伸，骨盆朝前，不用挺腰扩大幅度。',{side:'每侧',targets:['glutes'],pattern:'hipExtension'}),
        exercise('machine-legs-calf','坐姿器械提踵',2,'12–15',60,'小腿比目鱼肌 · 腓肠肌','坐姿提踵机','program-seated-calf-raise','空载／最轻档试起','大腿压垫放稳，前脚掌踩踏板。缓慢抬起脚跟，控制下降，不弹跳。',{targets:['calves'],pattern:'plantarFlexion'})
      ]
    }
  };
  window.EXERCISE_LIBRARY=[...new Map([...Object.values(DEFAULT_PLANS).flat(),...Object.values(PROGRAM_PLANS).flatMap(plan=>Object.values(plan).flat())].map(e=>[e.image,e])).values()];
})();
