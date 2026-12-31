/* ═══ 화면 문구 ═══ */
SCRIPT.drank = `{B는} {물건을} 마셨다. 몸에 온기가 돈다.`;
SCRIPT.sms = [`졸업 축하해.`, `보고 싶어.`, `나도 네 졸업식 갈래.`];
SCRIPT.ui = {
  title:`졸업식`, synopsis:`시놉시스`, start:`시작하기`, joinCode:`코드 입력하기`, back:`돌아가기`, codePh:`다섯 자리 코드`, join:`입장`,
  lobby:`대기실`, copyLink:`초대 링크 복사`, copied:`복사했어요`, copyPrompt:`아래 주소를 복사해 주세요.`, abNote:`A는 문자를 보낸 사람, B는 문자를 받은 사람입니다.`,
  ready:`준비 완료`, unready:`준비 취소`, partner:` (상대)`, me:` (나)`, waitCode:`이 코드를 상대에게 보내 주세요.`, waitRoles:`상대가 들어왔어요. 역할을 고르고 준비해 주세요.`,
  noCode:`없는 코드예요.`, dupName:`이미 사용 중인 닉네임입니다. 다른 닉네임을 입력해 주세요.`, partnerGone:`상대의 연결이 끊겼어요. 다시 들어오면 이어집니다.`, movedAway:`다른 창에서 이어서 진행 중이에요.`, full:`이미 두 명이 들어간 방이에요.`,
  briefYou:`당신은...`, briefBefore:`시작하기 전에`, briefPrivate:`이 내용은 당신에게만 보입니다. 상대에게 알려주지 마세요.`, briefBoth:`두 사람 모두에게 보이는 안내입니다.`, ok:`확인`,
  album:`졸업앨범 `, photoLabel:`프로필 사진`, name:`이름`, age:`나이`, intro:`한 줄 소개 (상대에게 보입니다)`, stats:`능력치`, remain:`남은 점수 `,
  feel:`{x}에게 느끼는 감정 (상대에게 보이지 않습니다)`, save:`작성 완료`, waitPartner:`상대가 작성 중입니다. 잠시만 기다려 주세요.`, badPhoto:`이 사진은 열 수 없어요. 다른 파일을 골라 주세요.`,
  night:`졸업식 날 밤`, smsNote:`B에게 보낼 문자를 적어 주세요. 비워 두면 흐린 글씨 그대로 보냅니다.<br><b>전체적인 내용은 동일해야 합니다.</b>`, waitSms:`휴대전화가 울리기를 기다리는 중...`,
  tabProfile:`프로필`, tabTalk:`대화`, tabItems:`소지품·상태`, hall:`강당`, corridor:`복도`, time:`밤 10:30`, mute:`음악 끄기`, unmute:`음악 켜기`,
  say:`대사`, act:`행동`, sayPh:`하고 싶은 말`, actPh:`하려는 행동`, send:`보내기`, inv:`소지품`, state:`상태`, settings:`설정`,
  heart:`나의 마음: `, age20:`20세`, meTag:` · 나`, close:`닫기`, cancel:`취소`, letGo:`보내주기`, notYet:`...조금만 더.`,
  lastTitle:`마지막 한마디`, got:`{x} 얻었다`, check:`확인하기`, eat:`먹기`, drink:`마시기`, findFood:`먹을 것 찾기`, waiting:`상대를 기다리는 중`,
  hpNow:`{b}의 체력 {hp} / 100`, hpLoss:`{b}의 체력 -{d}`, hpShort:`{b}의 체력 {hp}`, next:`다음 장소로`, station:`기차역`, onward:`다음`, moving:`이동 중`, road:`역으로 가는 길`, platform:`플랫폼`, openBox:`열어보기`, gotTicket:`승차표를 획득했습니다`, toHall:`플랫폼으로`, choosing:`{x} 무언가를 고르고 있다`,
  lastBtn:`마지막 한마디 적기`, shoot:`기차 타기`, saveLog:`로그 저장하기 (txt)`, again:`다시 하기`, home:`메인 화면으로`, detail:`눌러서 자세히 보기`,
  serverErr:`서버에 연결하지 못했어요. 새로고침해 주세요.`, roll:`{name} — {label}
［{stat} 판정 {n} / {t} — {res}］`, success:`성공`, fail:`실패`,
  stat:{'민첩':`민첩`,'근력':`근력`,'이성':`이성`,'지능':`지능`,'행운':`행운`},
  logSms:`[졸업식 날 밤 문자]`, logOnly:`({x}에게만) `, logEnding:`[엔딩]`, logHidden:`(지워져 보이지 않는다)`, logFile:`졸업식_로그.txt`, testA:`하늘`, testB:`바다`, language:`언어`
};
const LANG = 'ko';

/* 지문은 '어느 문장인지'만 저장하고, 보는 사람의 언어로 그립니다 */
const KEY=new Map();
(function walk(o,path){ for(const k in o){ const p=path?path+'.'+k:k; if(typeof o[k]==='object') walk(o[k],p); else if(o[k]&&!KEY.has(o[k])) KEY.set(o[k],p); } })(SCRIPT,'');
const tr = path => path.split('.').reduce((a,k)=>a?.[k],SCRIPT);
const T = (k,v={}) => SCRIPT.ui[k].replace(/\{(\w+)\}/g,(m,n)=>v[n]??m);
const encVars = v => Object.fromEntries(Object.entries(v).map(([k,x])=>[k, KEY.has(x)?'§'+KEY.get(x):String(x)]));
const renderMsg = x => {
  if(!x.k) return x.text;
  const v=Object.fromEntries(Object.entries(x.v||{}).map(([k,s])=>[k, s[0]==='§'?tr(s.slice(1)):s]));
  const s=(tr(x.k)??x.text).replace(/\{(name|label|stat|n|t|res|b|hp|d|x)\}/g,(m,n)=>v[n]??m);
  return fill(s,v);
};

/* 화면에 고정된 글 */
document.documentElement.lang=LANG;
(function(){
  const u=SCRIPT.ui, q=s=>document.querySelector(s), set=(s,t)=>{ const e=q(s); if(e) e.textContent=t; };
  const first=(s,t)=>{ const e=q(s); if(e) e.firstChild.textContent=t; };
  document.title=u.title; set('#title h1',u.title);
  set('#title [data-go=synopsis]',u.synopsis); set('#btnCreate',u.start); set('#title [data-go=join]',u.joinCode);
  set('#synopsis h2',u.synopsis); set('#synopsis button',u.back);
  set('#join h2',u.joinCode); q('#codeIn').placeholder=u.codePh; set('#join [data-go=title]',u.back); set('#btnJoin',u.join);
  set('#lobby h2',u.lobby); set('#btnLink',u.copyLink); set('#lobby .row + .sub',u.abNote); set('#btnReady',u.ready); set('#btnSyn',u.synopsis);
  set('#btnRead',u.ok);
  first('#profile h2',u.album); first('#profile .row label',u.photoLabel);
  const labels=[...document.querySelectorAll('#profile .box > label')]; [u.name,u.age,u.intro].forEach((t,i)=>labels[i].firstChild.textContent=t);
  set('#profile .kv b',u.stats); first('#profile .kv .sub',u.remain); set('#btnSave',u.save);
  set('#sms h2',u.night); q('#smsForm .sub').innerHTML=u.smsNote; set('#btnSms',u.ok);
  document.querySelectorAll('.smsIn').forEach((e,i)=>e.placeholder=SCRIPT.sms[i]);
  const tabs=(s,a)=>document.querySelectorAll(s).forEach((e,i)=>e.textContent=a[i]);
  tabs('.mtabs button',[u.tabProfile,u.tabTalk,u.tabItems]); tabs('#right .tabs button',[u.inv,u.state,u.settings]);
  set('#game header > span',u.hall); set('.hright .sub',u.time);
  set('#mode',u.say); q('#text').placeholder=u.sayPh; set('#say button:not(#mode)',u.send);
})();
