const titles=['겨울이 오기 전','엄마가 되는 시간','온기의 분리, 초전도의 하늘','백이십 세의 길목에서','지켜보는 사람의 하늘, 돌다리의 기억','지워지지 않은 이름, 해린','서른 해를 건너온 형제','피를 넘은 약속, 합의의 시대','무너진 경계, 살아나는 마을','텅 빈 강남, 살아난 들녘','경계 없는 교실, 맞잡은 두 손','바다 위의 태양, 온기의 집','말뚝거리 절벽의 붉은 경보','돌아온 청춘, 돌다리 위의 약속','영양정 이후의 만찬, 무너진 명품 거리','쇠퇴하지 않는 장기, 백이십 세의 과학','고요한 하늘, 첫 단독 비행','무너지지 않는 빛, 연대의 하늘','비워낸 자리, 함께 채우는 하늘','이어지는 손길, 세대의 공명','시간을 건넌 돌다리, 은빛 순례','국경을 넘는 빛, 맑은 눈의 선택','아흔의 봄, 가장 깊은 정원','찬란한 마침표, 축복의 설계','하늘의 축제, 물려주는 날개','피프티의 하늘 아래, 영원한 봄'];
const excerpts=[`“엄마, 비가 너무 커.”
찰성욱은 창문에서 두 걸음 물러나 있었다.
밖에는 가는 비가 내리고 있었다. 유리창에 부딪히는 소리도 크지 않았다. 그러나 성욱은 양손을 귀 가까이 올린 채 어깨를 움츠렸다.
찰마이선은 하던 일을 멈췄다.
“온비, 빗소리 조금 낮춰줘.”
거실 한쪽에 서 있던 생활용 온비가 고개를 살짝 기울이자, 창호의 압전 감쇠 소자가 즉시 작동하며 유리창의 미세 진동을 상쇄했다. 처마를 두드리던 빗소리가 순식간에 먼 곳의 바람 소리처럼 잦아들었다.
“이 정도는 괜찮아?”
성욱은 바로 대답하지 않았다. 손을 조금 내렸다가 다시 올렸다. 마이선은 더 묻지 않고 곁에 앉았다.
온비가 두 사람 앞에 손바닥만 한 옅은 푸른빛을 띄웠다.
“실내 소음 수준은 십팔 데시벨로 안정적입니다. 성욱 씨의 심박 변동률도 서서히 내려가고 있습니다.”
“수치는 잠깐 닫아줘.”
빛이 조용히 사라졌다. 온비는 성욱이 놀라지 않도록 발소리를 죽인 채 뒤로 한 걸음 물러나 거실의 조도마저 눈부시지 않은 은은한 온백색으로 낮췄다.
마이선은 성욱이 스스로 손을 내릴 때까지 기다렸다.`,
'아침 햇살이 고흥 마당의 감나무 잎을 비추자, 착륙대에 놓인 피프티의 유리창 위로 밤새 모인 이슬이 굴러떨어졌다.\n찰성욱은 현관 신발장 앞에 앉아 신발 끈을 묶다 말고 거실 쪽을 돌아보았다.\n“엄마, 나 진짜 그 집에 가도 돼?”',
'오전 여덟 시, 안성시 일죽면의 야트막한 구릉 아래 자리한 찰싸이비의 연구동 지붕 위로 햇살이 내려앉았다.\n건물 남쪽 경사면 전체를 덮은 고효율 양면형 태양광 패널이 아침 빛을 빨아들이며 맑은 전류를 생산하고 있었다.',
'오전 여덟 시 사십 분, 고흥의 집 마당에서 찰마이선과 찰의자이가 각자의 피프티 앞에 섰다.\n아침 해무가 걷히며 다도해의 은빛 물결이 눈부시게 반짝였다.',
'오후 세 시, 안성 연구동의 대형 모니터링 화면에 붉은 경고등이 동시에 점멸했다.\n찰싸이비는 쥐고 있던 납땜 인두를 즉시 내려놓고 작업복 지퍼를 끝까지 끌어올렸다.',
'오전 열 시, 안성 연구동에서 차세대 초전도 냉각 모듈의 출하 점검을 마친 찰싸이비에게 낯선 개인 호출 신호가 들어왔다.\n발신자 표시는 ‘중앙 생애 기록 보관소’. 일반 시민에게 직접 연결되는 일이 드문 기관이었다.',
'해린의 방문이 지나간 다음 날 오후, 고흥 마당 착륙장 위로 짙은 감청색 피프티 한 대가 내려앉았다.',
'아침 해가 고흥의 앞바다를 붉게 물들이던 시각, 찰의선은 서재 창가에 서서 밤새 정리한 논술 강의안을 내려다보고 있었다.',
'월요일 오전 아홉 시, 충북 보은의 한 산골 마을 회관 앞마당 위로 은회색 피프티 한 대가 모습을 드러냈다.',
'토요일 오전 열 시, 서울 강남 테헤란로 상공 삼백 미터 위로 은회색 피프티 한 대가 모습을 드러냈다.',
'일요일 아침 아홉 시, 고흥의 집 마당에는 맑은 가을 바람이 불어오고 있었다.',
'일요일 오후 두 시, 여수 앞바다의 푸른 수평선 위로 은회색 피프티 한 대가 고도를 낮추며 내려앉고 있었다.',
'전남 구례와 하동을 잇는 지리산 자락의 험준한 협곡, 옛사람들이 가파른 바위 벼랑에 쇠말뚝을 박아 길을 냈다고 하여 이름 붙은 ‘말뚝거리 절벽’ 위로 늦가을의 짙은 안개가 깔리고 있었다.',
'퇴원 후 두 주가 지난 어느 맑은 토요일, 안성 일죽면의 냇가 옆 잔디밭에는 오랜만에 웃음소리가 가득 울려 퍼졌다.',
'토요일 정오, 충남 공주 금강 변의 ‘오일장’ 터에는 전국 각지에서 날아온 피프티 수십 대가 질서 정연하게 내려앉아 있었다.',
'월요일 오전 열 시, 대전 유성구의 ‘생명 대사 균형 연구소’ 대강당에는 전국의 의학자와 생물학자, 그리고 일반 시민들이 홀로그램과 현장 객석을 가득 메우고 있었다.',
'초겨울의 맑은 햇살이 안성 일죽면의 시험 비행장 활주로 위로 부서져 내리고 있었다.\n오늘 이곳에서는 찰스 성욱의 생애 첫 ‘피프티 단독 비행 인증 시험’이 열리는 날이었다.',
'겨울의 문턱에 들어선 월요일 새벽 다섯 시, 안성 연구동의 지하 중앙 제어실이 붉은 비상 점멸등으로 물들었다.',
'이듬해 봄, 서울 압구정동 한강 변의 옛 대형 복합단지는 전혀 다른 이름과 얼굴로 시민들을 맞이하고 있었다.',
'세월은 강물처럼 잔잔하게 흘러, 고흥의 감나무에 열두 번의 붉은 계절이 다녀갔다.',
'강산이 다시 한 번 짙푸른 계절을 거듭하여, 찰스 싸이비와 찰스 마이선, 그리고 찰스 의자이는 나란히 여든 살의 문턱을 넘어섰다.',
'이듬해 늦봄, 제주 서귀포의 바닷가 언덕에 자리한 ‘아시아·태평양 초전도 에너지·모빌리티 연대 포럼’ 야외 정원에는 세계 각국에서 날아온 다양한 유선형 피프티 수백 대가 햇살을 반사하며 도열해 있었다.',
'세월은 고흥 앞바다의 갯벌을 적시는 밀물과 썰물처럼 고요하고도 장엄하게 흘러갔다.\n그사이 찰스 의자이는 아흔다섯 살이 되었고, 찰스 싸이비는 아흔세 살, 그리고 찰스 마이선은 아흔한 살의 봄을 맞이하고 있었다.',
'가을빛이 짙게 물든 시월의 어느 날, 여의도 한강 정원 옆 ‘생애 완성 상담소’의 통유리창 너머로 붉은 노을이 잔잔하게 일렁이고 있었다.',
'이듬해 오월, 아카시아 향기가 바람을 타고 번지던 어느 토요일 오후, 안성 일죽면의 드넓은 야외 비행장에는 대한민국 전역에서 날아온 피프티 수백 대가 거대한 반원을 그리며 내려앉아 있었다.',
'유월 첫째 주 토요일 아침, 안성 일죽면의 들녘에는 밤새 내린 이슬을 머금은 들꽃들이 초여름의 햇살을 받아 보석처럼 반짝이고 있었다.'];
const $=id=>document.getElementById(id);let saved={};try{saved=JSON.parse(localStorage.getItem('fifty-reader')||'{}')}catch{}let current=Math.max(0,Math.min(25,saved.current||0)),seen=saved.seen||current;function persist(){try{localStorage.setItem('fifty-reader',JSON.stringify({current,seen,theme:$('theme').value,font:$('font').value,spacing:$('spacing').value}))}catch{}}
titles.forEach((t,i)=>{let b=document.createElement('button');b.innerHTML=`<span>${String(i+1).padStart(2,'0')}</span>${t}`;b.onclick=()=>render(i,true);$('chapters').append(b)});
function render(i,scroll=false){current=i;seen=Math.max(seen,i);$('number').textContent=`CHAPTER ${String(i+1).padStart(2,'0')} · 원문 발췌`;$('title').textContent=titles[i];$('body').replaceChildren();excerpts[i].split('\n').forEach(t=>{let p=document.createElement('p');p.textContent=t;$('body').append(p)});let note=document.createElement('div');note.className='note';note.textContent='시제품 읽기 체험용 발췌문입니다. 전체 26화 원고의 전문은 아직 수록하지 않았습니다. 원고의 이름·연표는 교정 전 표기를 유지했습니다.';$('body').append(note);[...$('chapters').children].forEach((b,n)=>{b.classList.toggle('active',n===i);if(n===i)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});$('prev').disabled=i===0;$('next').disabled=i===25;$('progress').style.width=((i+1)/26*100)+'%';$('sidebar').classList.remove('open');persist();if(scroll)$('number').scrollIntoView({behavior:'smooth',block:'start'})}
$('prev').onclick=()=>render(current-1,true);$('next').onclick=()=>render(current+1,true);$('menu').onclick=()=>$('sidebar').classList.toggle('open');
const palettes={night:['#0d191c','#122226','#e1e6df','#98aaa5','#d7b67d'],day:['#f6f8f5','#ffffff','#263a38','#5b716c','#83622e'],amber:['#231a12','#302218','#f0ddbb','#c0a27b','#edb865']};function settings(){const p=palettes[$('theme').value];['--bg','--panel','--ink','--muted','--accent'].forEach((k,i)=>document.documentElement.style.setProperty(k,p[i]));document.documentElement.style.setProperty('--size',$('font').value+'px');document.documentElement.style.setProperty('--lh',$('spacing').value);persist()}$('theme').value=saved.theme||'night';$('font').value=saved.font||19;$('spacing').value=saved.spacing||'2.1';['theme','font','spacing'].forEach(id=>$(id).oninput=settings);
let ctx,source,gain;let sound=false;$('sound').onclick=async()=>{if(sound){source.stop();await ctx.close();sound=false}else{try{ctx=new(window.AudioContext||window.webkitAudioContext)();await ctx.resume();const buffer=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),data=buffer.getChannelData(0);let last=0;for(let i=0;i<data.length;i++){last=(last+Math.random()*.02-.01)/1.02;data[i]=last*3}source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=220;gain=ctx.createGain();gain.gain.value=.16;source.connect(filter).connect(gain).connect(ctx.destination);source.start();sound=true}catch{$('sound').textContent='사운드 재생 불가';return}}$('sound').textContent=sound?'순항음 켜짐':'순항음 꺼짐';$('sound').setAttribute('aria-pressed',String(sound))};
const entries=[['온비',0,'저는 작품 속 AI 동반자 온비입니다. 생활을 돌보는 가정용 모델과 업무·현장 지원용 모델이 등장해요. 1화에서는 성욱의 감각에 맞춰 소리와 조명을 조절합니다.'],['피프티',0,'초전도 기술과 전기 추진을 이용하는 작품 속 비행체예요. 지리적 거리를 줄여 누구나 삶터를 선택할 수 있도록 돕습니다.'],['마이선',0,'찰스 마이선은 사람의 마음과 이야기하는 행복사예요. 수치 너머의 마음을 살피고, 성욱이 스스로 준비될 때까지 기다립니다.'],['의자이',1,'찰스 의자이는 마이선의 남편이자 논술 선생입니다. 돌봄과 교육을 통해 가족과 이웃의 삶을 함께 지켜요.'],['싸이비',2,'찰스 싸이비는 안성 일죽의 연구동에서 신재생에너지와 피프티·분산 데이터 기술을 다루는 사업가이자 기술자입니다.'],['의선 · 서니',6,'찰스 의선(서니)은 의자이와 마이선의 큰아들이며 양자 신소재 연구원입니다. 성욱의 형이에요.'],['수연',21,'찰스 수연은 국제 공중보건·생태 복원 전문가입니다. 성욱과 재난 지역 복구 활동을 함께하며 연인이 되었습니다.']];$('onbi').onclick=()=>{$('tags').replaceChildren();entries.forEach(([name,min,answer])=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>{$('answer').textContent=seen>=min?answer:`이 항목은 제${min+1}화부터 안내할게요. 아직 읽지 않은 이야기의 비밀을 지켜드리겠습니다.`};$('tags').append(b)});$('dialog').showModal()};$('close').onclick=()=>$('dialog').close();settings();render(current);
