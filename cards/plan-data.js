// Strength prescriptions follow the user's replacement table. Running is unchanged.
window.PLAN_REVISION=20261202;
window.DEFAULT_PLANS={
push:[
{id:'push-1',name:'跑步机爬坡快走',sets:1,reps:'30–45 分钟',rest:0,restLabel:'坡度 15 / 配速 4.5',muscle:'有氧 · 热身',note:'按体力调节强度；纯热身可缩短至5至10分钟。',image:'assets/push-1.png',timed:true},
{id:'push-bench',name:'杠铃平板卧推',sets:4,reps:'8–12',rest:90,restLabel:'休息 90 秒',muscle:'胸大肌中部 · 肱三头肌',equipment:'杠铃 · 平板卧推凳',warmup:'空杆 15 次热身',weightReference:'轻训练杆／空杆起步',weightDetail:'先确认空杆总重量；标准杆也可能偏重，可先用轻训练杆。稳定完成后再少量加片，不套用器械推胸的公斤数。',note:'沉肩夹背，手肘微内收，慢下快上。先找到胸肌发力感，再循序渐进加重量。',image:'assets/plan-bench-press.png'},
{id:'push-incline',name:'哑铃上斜卧推',sets:4,reps:'12',rest:60,restLabel:'休息 60 秒',muscle:'胸大肌上部 · 肩前束',equipment:'哑铃 · 可调上斜凳',weightReference:'5 kg／单只起步',weightDetail:'单只 5 kg 起步；动作顺畅后，再逐步尝试 7.5–10 kg。双手各持一只，不是两只合计。',note:'凳面约 30°，沉肩夹背、收紧核心。哑铃微微内扣，推起时想象用上臂挤压胸肌。',image:'assets/plan-incline-press.png'},
{id:'push-dip',name:'双杠臂屈伸',sets:4,reps:'力竭',rest:0,restLabel:'',muscle:'胸大肌下部 · 肱三头肌',equipment:'双杠 · 可用助力器械或弹力带',weightReference:'自重／优先助力，不加负重',weightDetail:'零基础优先用助力器械或弹力带。助力越大，身体实际承担的负荷越小；做不稳就增加助力。力竭以无法继续保持动作稳定为限。',note:'沉肩收腹、身体微前倾，下放至大臂平行地面。推起时想象掌根把双杠推开，可使用弹力带或器械辅助。',image:'assets/plan-dip.png'},
{id:'push-triceps',name:'仰卧臂屈伸',sets:4,reps:'12',rest:60,restLabel:'休息 60 秒',muscle:'肱三头肌长头',equipment:'EZ 曲杆 · 可调训练凳',weightReference:'轻 EZ 杆／最小负重',weightDetail:'先确认曲杆自身重量，用轻训练杆或最小负重试做。能固定大臂、控制下放，再少量加重；不照搬绳索配重的数字。',note:'推荐使用 EZ 曲杆，凳面约 15°。大臂保持朝上，只动小臂，下放至头顶方向；推起时肘微屈，不锁死。',image:'assets/plan-lying-triceps.png'},
{id:'push-y-raise',name:'Y 字侧平举',sets:4,reps:'12–15',rest:60,restLabel:'休息 60–90 秒',muscle:'三角肌中束',equipment:'双滑轮绳索器械 · 单手把',weightReference:'1–2.5 kg／侧，优先最轻档',weightDetail:'每侧以 1–2.5 kg 作为轻负荷参考；机器倍率不同，先从最轻档试。不要为追求数字而耸肩或借力，能稳定控制再增加。',note:'滑轮调至下胸位置，肘微屈，手臂呈 Y 字向斜上方约 45° 抬起。不耸肩，可替换为哑铃侧平举。',image:'assets/plan-y-raise.png'}
],
pull:[
{id:'pull-1',name:'跑步机爬坡快走',sets:1,reps:'30–45 分钟',rest:0,restLabel:'坡度 15 / 配速 4.5',muscle:'有氧 · 热身',note:'按体力调节强度；纯热身可缩短至5至10分钟。',image:'assets/pull-1.png',timed:true},
{id:'pull-single-pulldown',name:'单手钢线下拉',sets:4,reps:'12',rest:60,restLabel:'休息 60 秒',muscle:'背阔肌下部',equipment:'高位滑轮 · 单手把',side:'每侧',weightReference:'单侧最轻档起步',weightDetail:'每侧分别试最轻档，能够保持躯干稳定、肘部向下拉，再逐档增加。不直接套用双手高位下拉的公斤数。',note:'核心收紧，发力不要只用手拽。想象肘尖拉向同侧裤兜，还原时保持张力。',image:'assets/plan-single-arm-pulldown.png'},
{id:'pull-single-row',name:'单手绳索划船',sets:4,reps:'12',rest:60,restLabel:'休息 60 秒',muscle:'背阔肌',equipment:'低位滑轮 · 单手把 · 划船座椅',side:'每侧',weightReference:'单侧最轻档起步',weightDetail:'先用单侧轻配重试做，以不转体、不耸肩、能慢放为准。器械与胸支撑划船的阻力不同，不直接换算公斤数。',note:'沉肩收腹、背部挺直，手肘贴肋向后拉至腰侧。慢放不耸肩，可替换哑铃俯身划船或悍马划船。',image:'assets/plan-single-arm-row.png'},
{id:'pull-neutral',name:'对握高位下拉',sets:4,reps:'10',rest:60,restLabel:'休息 60 秒',muscle:'背阔肌中上部 · 肱二头肌',equipment:'高位下拉器械 · 对握把',weightReference:'最轻档试起，参考 20–30 kg',weightDetail:'先试最轻配重，能稳住再一格一格增加。20–30 kg 仅作不同机器上的摸索参考，做不稳就减轻，不后仰甩腰。',note:'微微前倾以对抗后仰。先沉肩，再收肘，肘尖向下找侧腰，拉至嘴部附近，缓慢还原。',image:'assets/plan-neutral-pulldown.png'},
{id:'pull-wide-row',name:'坐姿划船开肘',sets:4,reps:'15',rest:60,restLabel:'休息 60 秒',muscle:'斜方肌中下部 · 菱形肌 · 三角肌后束',equipment:'坐姿绳索划船器械 · 宽握把',weightReference:'轻配重／最轻档试起',weightDetail:'先用轻配重，重点是肩胛收紧和慢放，不用身体前后摆动拽起重量。海豹划船与绳索器械不直接比较配重。',note:'身体保持中立，沉肩挺胸、肘向外展。拉向胸口，挤压肩胛，缓慢还原。',image:'assets/plan-wide-row.png'},
{id:'pull-curl',name:'绳索弯举',sets:3,reps:'10–12',rest:60,restLabel:'休息 60 秒',muscle:'肱二头肌',equipment:'低位滑轮 · 弯举短杆',weightReference:'轻配重／最轻档起步',weightDetail:'先用轻配重找到二头收缩感。大臂能贴住躯干、身体不甩动，再尝试增加一档。',note:'大臂贴紧躯干固定，前臂收向胸前。下放缓慢，全程保持张力，不甩身体。',image:'assets/plan-cable-curl.png'}
],
legs:[
{id:'legs-1',name:'跑步机爬坡快走',sets:1,reps:'30–45 分钟',rest:0,restLabel:'坡度 15 / 配速 4.5',muscle:'有氧 · 热身',note:'按体力调节强度；纯热身可缩短至5至10分钟。',image:'assets/legs-1.png',timed:true},
{id:'legs-single-rdl',name:'单腿硬拉',sets:4,reps:'12',rest:60,restLabel:'休息 60 秒',muscle:'臀大肌 · 腘绳肌',equipment:'哑铃 · 可扶固定支撑',side:'每侧',weightReference:'先徒手，再 2.5–5 kg／单只',weightDetail:'优先徒手，平衡不稳可扶固定支撑。站稳后再尝试单只 2.5–5 kg；双手持哑铃时，两只分别计重。',note:'核心收紧，腰背保持平直，不弓腰。臀部后坐，感受臀和大腿后侧发力，避免用腰背代偿。',image:'assets/plan-single-leg-rdl.png'},
{id:'legs-bulgarian',name:'保加利亚单腿蹲',sets:4,reps:'12',rest:90,restLabel:'休息 90 秒',muscle:'股四头肌 · 臀大肌',equipment:'训练凳 · 哑铃（可选）',side:'每侧',weightReference:'先徒手，再 2.5–5 kg／单只',weightDetail:'先徒手练稳，能控制下蹲与起身，再双手各持 2.5–5 kg 哑铃。不要把单只重量当作两只总重。',note:'保持躯干稳定、直立，前腿膝盖对准脚尖，不内扣，垂直下蹲。先控制平衡，再增加负重。',image:'assets/plan-bulgarian.png'},
{id:'legs-goblet',name:'高脚杯深蹲',sets:3,reps:'15',rest:60,restLabel:'休息 60 秒',muscle:'股四头肌 · 臀大肌',equipment:'一只哑铃或壶铃',weightReference:'8–12 kg／一只总重',weightDetail:'双手抱一只 8–12 kg 哑铃作为起步参考；不是每手各一只。身体不稳先徒手，能稳定下蹲再加重量。',note:'核心收紧，负重抱在胸前，腰背保持中立。下蹲不塌腰，充分屈髋屈膝，感受股四头肌拉伸。',image:'assets/plan-goblet-squat.png'},
{id:'legs-romanian',name:'罗马尼亚硬拉',sets:4,reps:'12',rest:90,restLabel:'休息 90 秒',muscle:'臀大肌 · 腘绳肌',equipment:'哑铃',weightReference:'5–10 kg／单只起步',weightDetail:'哑铃版本从单只 5–10 kg 摸索，两手各持一只。先感受大腿后侧拉伸，以腰背保持平直为前提，不能控制就减轻。',note:'臀部向后折叠，充分屈髋，感受臀和大腿后侧拉伸。腰背平直，不弓背，不用腰硬拽。',image:'assets/plan-romanian-deadlift.png'},
{id:'legs-back-extension',name:'山羊挺身',sets:3,reps:'8',rest:60,restLabel:'休息 60–90 秒',muscle:'臀大肌 · 腘绳肌',equipment:'山羊挺身凳',weightReference:'自重，不额外负重',weightDetail:'新手先用自重，不抱杠铃片。保持动作稳定与髋部折叠，起身到身体与双腿成一直线即可。',note:'以髋关节为轴缓慢折叠向下。起身到身体与双腿成一直线便停止，避免过度挺腰。',image:'assets/plan-back-extension.png'}
]};
