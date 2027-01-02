{
// Languages. English is written in place. Every other language is one file, lang/<code>.js, that fills window.WORDS.<code>
// = {name, dir, words:{English: translation}}. To add one: write that file, then add its <script> tag to index.html.
let lang='en';const WORDS=window.WORDS||{},NAMES={en:'English',...Object.fromEntries(Object.entries(WORDS).map(([k,v])=>[k,v.name]))};
const _=(k,...v)=>{const w=WORDS[lang]?.words,t=w&&Object.hasOwn(w,k)?w[k]:k;return v.length?t.replace(/\{(\d)\}/g,(m,i)=>v[i]):t};
const loc=()=>lang==='en'?undefined:lang;
// A table whose texts come out in the chosen language.
const RAW=Symbol(),CH=a=>a[RAW];
const T=o=>new Proxy(o,{get:(t,k)=>{if(k===RAW)return t;const v=t[k];return typeof v==='string'?_(v):v&&typeof v==='object'?T(v):v}});
// Words that stand in index.html, noted once before anything is changed.
const UNITS=[];(function walk(e){if(/^(svg|script|style)$/i.test(e.tagName))return;
  for(const a of ['aria-label','alt'])if(e.hasAttribute(a))UNITS.push([e,a,e.getAttribute(a)]);
  if([...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())){UNITS.push([e,'',e.innerHTML]);return}
  for(const x of e.children)walk(x)})(document.body);
const H=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M0 9C-7 4-10 0-10-4c0-4 3-6 5-6 3 0 4 2 5 4 1-2 2-4 5-4 2 0 5 2 5 6 0 4-3 8-10 13z"/>`;
const art=(bg,s)=>`<svg viewBox="0 0 120 78" aria-hidden="true"><rect width="120" height="78" fill="${bg}"/>${s}</svg>`;
const bird=(x,d,c,w)=>`<g transform="translate(${x} 0) scale(${d} 1)"><path fill="${c}" d="M-20 34c4-14 24-18 32-6l8 3-7 4c-2 14-12 20-22 17l-16 12 2-16z"/><path fill="${w}" d="M-10 38c6-4 13-3 16 1-3 7-9 9-15 8z"/><circle cx="6" cy="29" r="2" fill="#0b2227"/></g>`;
const P=T({
self:{label:'Myself',head:'For me',art:art('#c9a66b',`<circle cx="60" cy="31" r="25" fill="#3a3a3f"/><path d="M55 54h10l3 24H52z" fill="#3a3a3f"/><circle cx="60" cy="31" r="19" fill="#d9f0f2"/><path d="M45 39a19 19 0 0 0 30 4L48 16a19 19 0 0 0-3 23z" fill="#bfe0e6"/>${H(60,31,1.1,'#b5673c')}`),
m:['I love you. I have come a long way, and I am proud of me.','I love you just as you are today. You do not have to earn it.','I love you. I will be as gentle with you as I am with the people I care for.','I love you. You are allowed to rest, to laugh, and to begin again.','I love you. Thank you for carrying me through every day so far.']},
spouse:{label:'Spouse',head:'For my spouse',art:art('#1f6f6c',`<g fill="none" stroke-width="7"><circle cx="48" cy="45" r="21" stroke="#c9a66b"/><circle cx="74" cy="45" r="21" stroke="#f6f2ea"/><path d="M58.500 26.800A21 21 0 0 1 68 51" stroke="#c9a66b"/></g>${H(61,13,.9,'#f6f2ea')}`),
m:['I love you. Of all the days of my life, the best ones have you in them.','I love you. Thank you for the little things you do that you think I do not notice.','I love you as much today as ever, and I wanted you to hear it.','I love you. Home is wherever you are.','I love you. If I could choose again, I would choose you.']},
parent:{label:'Parent',head:'For my parent',art:art('#bfe0dc',`<path d="M0 64h120v14H0z" fill="#4f7a4d"/><path d="M34 36h52v30H34z" fill="#f6f2ea"/><path d="M74 12h8v16h-8z" fill="#7e5f27"/><path d="M26 39L60 11l34 28z" fill="#b5673c"/><path d="M53 66V54a7 7 0 0 1 14 0v12z" fill="#7e5f27"/>${H(60,33,.85,'#f6f2ea')}<path d="M39 46h9v9h-9zM72 46h9v9h-9z" fill="#e0a53a"/>`),
m:["I love you. Thank you for everything you gave me, even the things I did not see at the time.", "I love you. I carry what you taught me every day.", "I love you. However old I get, I am still glad to be your child.", "I love you. You do not have to do anything for me. I just want you to know.", "I love you. I hope you know how much you mean to me."]},
grandparent:{label:'Grandparent',head:'For my grandparent',art:art('#e9dcc0',`<path d="M0 66q60-10 120 0v12H0z" fill="#7e5f27"/><path d="M54 70c3-12 2-22 0-32h12c-2 10-3 20 0 32z" fill="#3a3a3f"/><g fill="#1f6f6c"><circle cx="42" cy="34" r="17"/><circle cx="78" cy="34" r="17"/><circle cx="60" cy="23" r="19"/><circle cx="60" cy="38" r="14"/></g>${H(41,34,.75,'#e0a53a')}${H(60,20,.9,'#f6f2ea')}${H(79,34,.75,'#e0a53a')}`),
m:["I love you. Your stories are part of who I am.", "I love you. Time with you is one of my favorite things.", "I love you. Our family stands on the love you planted.", "I love you. Thank you for your patience, your wisdom and your laugh.", "I love you. I think of you often, and it always makes me smile."]},
guardian:{label:'Guardian',head:'For my guardian',art:art('#1f6f6c',`<path d="M60 16v46a7 7 0 0 1-14 0" fill="none" stroke="#3a3a3f" stroke-width="4" stroke-linecap="round"/><path d="M22 42a38 32 0 0 1 76 0q-9.500-7-19 0-9.500-7-19 0-9.500-7-19 0-9.500-7-19 0z" fill="#e0a53a"/><path d="M41 42q2-24 19-32 17 8 19 32-9.500-7-19 0-9.500-7-19 0z" fill="#f6f2ea"/>${H(77,60,1,'#f6f2ea')}${H(32,62,.6,'#f6f2ea')}`),
m:["I love you. You chose to care for me, and I will never forget it.", "I love you. You gave me a safe place to grow.", "I love you. Family is who shows up, and you showed up for me.", "I love you. Thank you for standing by me on the easy days and the hard ones.", "I love you. So much of the good in me started with you."]},
child:{label:'Child',head:'For my child',art:art('#bfe0dc',`<path d="M0 62q30-9 60 0t60 0v16H0z" fill="#1f6f6c"/><path d="M33 47c10 6 20 5 25-4-9-20 8-34 22-27 11 5 11 18 4 26 10 6 6 24-10 25H54c-13 0-20-9-21-20z" fill="#e0a53a"/><path d="M52 50c8-3 18-1 22 5-6 7-17 7-22-5z" fill="#b9822a"/><path d="M87 23l14 4-13 6z" fill="#b5673c"/><circle cx="78" cy="24" r="2.600" fill="#3a3a3f"/>${H(22,22,.9,'#b5673c')}`),
m:['I love you. However grown you are, you will always be my child.','I love you. Being your parent is one of the great joys of my life.','I love you, and I am proud of the person you are.','I love you. You do not need a reason to call me. I am always glad to hear your voice.','I love you on your good days and your hard days, just the same.']},
sibling:{label:'Sibling',head:'For my sibling',art:art('#b5673c',`<path d="M0 58q60 10 120 0" stroke="#3a3a3f" stroke-width="3" fill="none"/>${bird(34,1,'#1f6f6c','#bfe0dc')}${bird(86,-1,'#f6f2ea','#c9a66b')}${H(60,16,.9,'#f6f2ea')}`),
m:['I love you. Nobody else remembers the old days the way you do.','I love you. I am so glad we belong to each other.','I love you. We have been through a lot, and I am thankful you were there.','I love you. You were my first friend, and you are still a dear one.','I love you. We do not say it often enough, so I am saying it now.']},
niece:{label:'Niece',head:'For my niece',art:art('#6b5287',`<path d="M70 44q-30 2-24 16t-26 14" fill="none" stroke="#f6f2ea" stroke-width="2.500"/><path d="M76 6l22 20-28 24-13-27z" fill="#e0a53a"/><path d="M76 6l22 20-41-3z" fill="#f6f2ea"/><path d="M57 23l41 3M76 6l-6 44" stroke="#3a3a3f" stroke-width="1.500"/>${H(45,60,.55,'#f6f2ea')}${H(28,72,.5,'#e0a53a')}`),
m:['I love you. Watching you become yourself is a joy to me.','I love you. You brighten our whole family.','I love you, and I am always in your corner.','I love you. You can come to me with anything, any time.','I love you. I think of you more often than you know.']},
nephew:{label:'Nephew',head:'For my nephew',art:art('#bfe6df',`<circle cx="98" cy="18" r="10" fill="#e0a53a"/><path d="M58 6v46H26z" fill="#fff"/><path d="M62 14l26 38H62z" fill="#b5673c"/><path d="M58 5h4v52h-4z" fill="#3a3a3f"/><path d="M24 55h72l-12 15H36z" fill="#7e5f27"/><path d="M0 66q15-7 30 0t30 0 30 0 30 0v12H0z" fill="#1f6f6c"/>${H(48,40,.65,'#b5673c')}`),
m:['I love you. I am proud of who you are.','I love you. You make our family better just by being in it.','I love you, and I am always in your corner.','I love you. Whatever you are facing, you can call me.','I love you. I smile every time I think of you.']},
friend:{label:'Friend',head:'For my friend',art:art('#e9dcc0',`<path d="M0 62h120v16H0z" fill="#7e5f27"/><path d="M80 32h9a11 11 0 0 1 0 22h-9" fill="none" stroke="#4f7a4d" stroke-width="6"/><path d="M34 24h48v26a14 14 0 0 1-14 14H48a14 14 0 0 1-14-14z" fill="#4f7a4d"/><path d="M68 24h14v26a14 14 0 0 1-14 14z" fill="#3c6140"/><path d="M48 18q-5-5 0-9M62 18q-5-5 0-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${H(56,44,1,'#f6f2ea')}`),
m:['I love you, my friend. Life is better with you in it.','I love you. Thank you for listening, laughing, and staying.','I love you. You are the family I got to choose.','I love you. It may have been a while, but you are on my mind.','I love you. I hope today is kind to you.']},
faith:{label:'Faith sibling',head:'For my faith sibling',art:art('#3a3a3f',`<circle cx="60" cy="25" r="25" fill="#55524d"/><circle cx="60" cy="25" r="16" fill="#7d6c4d"/><path d="M60 7c9 10 10 15 7 20a8 8 0 0 1-14 0c-3-5-1-9 7-20z" fill="#e0a53a"/><path d="M60 17c4 5 4 8 3 10a3.500 3.500 0 0 1-6 0c-1-2 0-5 3-10z" fill="#b5673c"/><path d="M50 36h20v32H50z" fill="#f6f2ea"/><path d="M63 36h7v32h-7z" fill="#ecd9b0"/><path d="M36 66h48l-6 9H42z" fill="#c9a66b"/>${H(24,58,.7,'#f6f2ea')}${H(96,58,.7,'#f6f2ea')}`),
m:['I love you. I am thankful that we walk in faith together.','I love you. You are in my prayers today.','I love you. Your kindness strengthens my faith.','I love you. You are family to me, and you are never alone.','I love you. May you have peace today, and feel how much you are cared for.']}
});
const $=i=>document.getElementById(i),K='ily-v1';
const fresh=()=>({names:{},me:'',at:{},own:{},log:[],big:ls.get('ily-big')==='1',drafts:{},letters:[],edrafts:{},eletters:[],ldrafts:{},lletters:[],lto:{}});
const ls=Vault.ls; // one storage layer, so an optional passcode covers everything (vault.js)
let S=fresh(),who='',view='home',editing=false,gid='',pid='';
// Link within one "I love you", keeping the chosen person from the Book of Names.
const go=v=>pid?`#${who}-${v||'letter'}-${pid}`:'#'+who+(v?'-'+v:'');
const save=()=>ls.set(K,JSON.stringify(S));
const load=()=>{S=fresh();try{Object.assign(S,JSON.parse(ls.get(K))||{})}catch(e){}const b=ls.get('ily-big');if(b!==null)S.big=b==='1'};
// With a passcode on, a save is only sure once the scrambled copy is written.
const sure=()=>Vault.on()?Vault.flush():true;
const list=()=>P[who].m.concat(S.own[who]||[]);
const at=()=>Math.min(S.at[who]||0,list().length-1);
const body=()=>list()[at()];
const toName=()=>who==='self'?S.me:pid?getP(pid)?.name||'':S.names[who]||'';
const full=()=>{const n=toName().trim(),m=S.me.trim();
  return (n?n+',\n\n':'')+body()+(who!=='self'&&m?_('\n\nLove,\n')+m:'')};
const times=n=>n===1?_('once'):n===2?_('twice'):n+_(' times');
const tally=()=>S.log.length?_("You have said “I love you” {0} here.",times(S.log.length)):'';

function endEdit(){ if(!editing)return; editing=false;
  const o=S.own[who]; if(o){S.own[who]=o.filter(t=>t.trim());S.at[who]=at()} save()}
function letter(){
  $('words').textContent=full();$('words').hidden=editing;$('edit').hidden=!editing;
  $('change').textContent=editing?_('Done'):_('Change the words');$('other').hidden=editing}
function draw(focus){
  const p=P[who];
  for(const v of ['cover','home','letter','send','aloud','done','god','gwrite','gdraw','gread','gquiet','gsend','keep','about','lock','code','copy','book','person','yhome','ypage','yhelp','ysample','pay','map'])$('v-'+v).hidden=v!==view;
  $('foot').hidden=['cover','home','about','lock'].includes(view);
  document.querySelector('.langs').hidden=!['cover','home','lock'].includes(view);
  $('back').hidden=['cover','home','done','lock'].includes(view);
  if(view[0]==='g'){$('back').href=view==='god'?'#home':(view==='gwrite'||view==='gdraw'||view==='gsend')&&gid?`#${bx}-read-${gid}`:'#'+bx;drawGod()}
  else if(view==='about')$('back').href='#home';
  else if(view==='lock')drawLock();
  else if(view==='code'){$('back').href='#home';drawCode()}
  else if(view==='copy'){$('back').href=paid()?'#home':'#';drawCopy()}
  else if(view==='keep'){$('back').href=from;$('knote').textContent=$('knote2').textContent=$('kremnote').textContent='';drawKeep()}
  else if(view==='book'){$('back').href='#home';drawBook()}
  else if(view==='pay'){$('back').href='#';drawThought()}
  else if(view==='map'){$('back').href='#';drawPlaces()}
  else if(view==='yhome'){$('back').href='#home';drawGlory()}
  else if(view==='yhelp'||view==='ysample'){$('back').href=view==='yhelp'?'#glory':'#glory-help';$('smnote').textContent='';drawFiles()}
  else if(view==='ypage'){$('back').href='#glory';drawPage()}
  else if(view==='person'){$('back').href='#book';drawPerson()}
  else $('back').href=view==='letter'?(pid?'#book':'#home'):view==='aloud'&&who!=='self'?go('send'):go();
  if(view==='home'){$('tally').textContent=tally();$('hlock').hidden=!Vault.on()}
  if(view==='letter'){
    $('tolove').href=who==='self'?'#love-to-self':pid?'#love-to-'+pid:'#love-write';$('forwho').textContent=pid?_('For ')+toName():p.head;$('mini').innerHTML=p.art;
    $('theirs').hidden=who==='self'||!!pid;drawPicks();$('their').value=S.names[who]||'';$('mine').value=S.me;
    $('next').textContent=who==='self'?_('Say it to myself'):_('Send it');$('next').href=go(who==='self'?'aloud':'send');letter()}
  if(view==='send'){
    const t=full(),e=encodeURIComponent(t);let can=false;try{can=!!navigator.share&&navigator.canShare({text:t})}catch(x){}
    $('share').hidden=!can;$('copy').classList.toggle('main',!can);$('status').textContent='';$('final').textContent=t;
    const w=pid?getP(pid):null,tel=(w?.phone||'').replace(/[^+\d]/g,''),mail=(w?.email||'').trim();
    $('sms').href='sms:'+tel+'?&body='+e;$('mail').href='mailto:'+encodeURIComponent(mail).replace('%40','@')+'?subject='+encodeURIComponent(_('I love you'))+'&body='+e;$('toloud').href=go('aloud');
    $('reach').hidden=!tel&&!mail;$('rphone').hidden=!tel;$('rmail').hidden=!mail;$('rnote').textContent='';
    $('rphonet').textContent=w?.phone||'';$('rmailt').textContent=mail;$('call').href='tel:'+tel;$('call').textContent=_('Call ')+(w?.name||'')}
  if(view==='aloud'){$('loudhead').textContent=who==='self'?_('Take a slow breath. Then say this out loud.'):_('Read this to them, slowly.');$('loud').textContent=full()}
  if(view==='done'){$('donehead').textContent=who==='self'?_('You said “I love you” to yourself.'):_('You said “I love you.”');$('count').textContent=tally()}
  const h1=[...$('v-'+view).querySelectorAll('h1')].find(e=>!e.closest('[hidden]')),app='I Love You Vault';
  document.title=view==='cover'||view==='home'||!h1?app:h1.textContent+' | '+app;
  for(const e of document.querySelectorAll('[aria-invalid]'))flag(e);
  if(view!=='code'){cmode=byCode?cmode:'';newPass=newRec='';hush('c-now','c-new','c-two','c-see','c-done');$('ccode').textContent=''}
  if(focus&&h1){scrollTo(0,0);h1.tabIndex=-1;h1.focus({preventScroll:true})}}
// Ties an error message to its box, for people who use a screen reader.
const flag=(e,note)=>{if(note){e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby',note)}else{e.removeAttribute('aria-invalid');e.removeAttribute('aria-describedby')}};
addEventListener('input',e=>{if(e.target.hasAttribute?.('aria-invalid'))flag(e.target)});
// Private letters. Rule from the app's owner: letters are kept on the writer's own device, and never saved with
// Claude unless the writer chooses it (device key ily-where = claude). Each letter has its own device key, apart by box:
// "ily-letter:<box>:<id>" = {t,text,c}. c:1 means the Claude account holds the same words.
const BOX={
love:{name:'Love Letters',L:'lletters',D:'ldrafts',path:'/lists/love',start:'',
  intro:'Your own private place to write to the people you love. Keep every letter here. Send or print one only when you are ready.',help:'',write:'Write a love letter',
  quiet:'You put your love into words. Take a slow breath, and think of the person you wrote to.',
  starts:['I love you because','I remember when','Thank you for','What I admire in you is','I never told you that','My wish for you is']},
god:{name:'Letters to God',L:'letters',D:'drafts',path:'',start:'Dear God,\n\n',
  intro:'A quiet place to write. These letters are not sent to anyone.',help:'',write:'Write to God',
  quiet:'You wrote down what you carry. Take a slow breath. You do not have to hold it all right now.',
  starts:['Thank you for','Today I feel','Please help me with','Please watch over','I am sorry for','I love you because']},
enemy:{name:'Letters to Enemy',L:'eletters',D:'edrafts',path:'/lists/enemy',start:'',
  intro:'Say what you need to say. These letters are not sent to anyone. You do not have to forgive, or feel better, before you are ready.',
  help:'If someone is hurting you now, please tell a person you trust. If you are in danger, call 911.',write:'Write to an enemy',
  quiet:'You said what hurts. Take a slow breath. Nothing more is asked of you today.',
  starts:['What you did was','It hurt me when','I am still angry about','What I needed was','I wish you knew','Today I am ready to']}};
// kept: what the Claude account holds now. mode: wait, on (account answered) or off (no account here).
for(const [k,b] of Object.entries(BOX))Object.assign(b,{k,kept:[],col:null,mode:'wait',chain:Promise.resolve()});
const EVERY=Object.values(BOX),here=()=>_('this device'),Here=()=>here()[0].toUpperCase()+here().slice(1);
let bx='god',flash='',files={save:async({filename,data})=>{
  // On iPhone and iPad a saved copy goes through the share sheet, where "Save to Files" is.
  if(/\.json$/.test(filename)&&(/iPhone|iPad/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)){let f;try{f=new File([data],filename,{type:'application/json'});if(!navigator.canShare({files:[f]}))f=null}catch(e){f=null}
    if(f)try{return await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')throw {code:'declined'}}}
  const a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type:/html$/.test(filename)?'text/html':/json$/.test(filename)?'application/json':/png$/.test(filename)?'image/png':'text/plain'}));a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}},from='#home';
const B=()=>BOX[bx],withClaude=()=>false;
const key=(b,id)=>`ily-letter:${b.k}:${id}`,goneKey=id=>'ily-gone:'+id;
const getL=(b,id)=>{try{const v=JSON.parse(ls.get(key(b,id)));return v&&typeof v.text==='string'?{...v,id}:null}catch(e){return null}};
const putL=(b,{id,t,text,c,ink,to,pid})=>ls.set(key(b,id),JSON.stringify({t,text,...(c?{c}:{}),...(ink?{ink}:{}),...(to?{to}:{}),...(pid?{pid}:{})}));
// Love Letters carry who they are for: {to:name, pid:id in the Book of Names, or "self"}. Other letters have neither.
const NOTO={to:'',pid:''},rcpt=()=>S.lto[gid||'new']||(gid&&find(B(),gid))||NOTO;
const toWhom=r=>r.pid==='self'?_('Myself'):(r.to||'').trim(),forWhom=r=>r.pid==='self'?_('For myself'):toWhom(r)?_('For {0}',toWhom(r)):_('A love letter');
const greet=r=>r.pid==='self'?_('Dear me,')+'\n\n':(r.to||'').trim()?_('Dear {0},',r.to.trim())+'\n\n':'';
// The name decides who it is for; the saved id only tells apart two people with the same name.
const reachOf=r=>{const p=r.pid&&r.pid!=='self'?getP(r.pid):null;if(p&&p.name===r.to)return p;const m=r.to?people().filter(q=>q.name===r.to):[];return m.length===1?m[0]:null};
const allOf=b=>{const p=key(b,'');return ls.keys().filter(k=>k.startsWith(p)).map(k=>getL(b,k.slice(p.length))).filter(Boolean).sort((a,z)=>z.t-a.t)};
// Account letters this device could not store are still shown, so nothing seems lost.
const stray=b=>b.kept.filter(k=>!getL(b,k.id)&&!ls.get(goneKey(k.id)));
const show=b=>allOf(b).concat(stray(b)).sort((a,z)=>z.t-a.t),find=(b,id)=>show(b).find(l=>l.id===id)||null;
const all=()=>show(B());
const left=()=>EVERY.reduce((n,b)=>n+b.kept.length,0),many=n=>n===1?_('1 letter'):n+_(' letters');
const day=t=>new Date(t).toLocaleDateString(loc(),{weekday:'long',month:'long',day:'numeric',year:'numeric'});
const place=()=>withClaude()?_("Kept on {0} and saved with your Claude account.",here()):left()?_("New letters are kept on {0} only. Saved with Claude from before: {1}.",here(),many(left())):_("Kept on {0} only.",here());

function drawList(){const L=all();
  $('letters').replaceChildren(...L.map(l=>{const a=document.createElement('a'),s=document.createElement('span');a.className='btn';a.href=`#${bx}-read-${l.id}`;
    const x=(bx==='love'?l.text.startsWith(greet(l).trim())?l.text.slice(greet(l).trim().length):l.text:bx==='god'?l.text.replace(/^\s*(dear god|querido dios)[,.:]?\s*/i,''):l.text).trim()||l.text.trim();s.textContent=l.ink?_('Written by hand'):x.length>70?x.slice(0,70)+'…':x;a.append(bx==='love'?forWhom(l):day(l.t),s);if(bx==='love')a.append(mk('span','',day(l.t)));return a}));
  $('ghead').textContent=L.length?_('Your letters'):_('Your letters will be kept here.');$('gplace').textContent=place()}
function drawRead(){const l=find(B(),gid);
  const lv=bx==='love'&&!!l;$('gdate').textContent=lv?forWhom(l):l?day(l.t):_('This letter is not here.');$('gwhen').textContent=lv?day(l.t):'';
  $('gsend').hidden=!lv;$('gsend').href=`#love-send-${gid}`;$('gbook').hidden=!lv||!l.to||l.pid==='self'||people().some(p=>p.name===l.to);$('gbook').textContent=lv?_('Add {0} to my Book of Names',l.to):'';
  const ink=l?.ink;$('gink').hidden=!ink;$('gink').innerHTML=ink?inkSvg(ink):'';$('gcopy').hidden=!!ink;$('gprint').hidden=!l||!(ink||lv)||!files;$('gbody').hidden=!l||!!ink;$('gbody').textContent=l?l.text:'';$('gacts').hidden=!l;$('gedit').href=`#${bx}-${ink?'draw':'write'}-${gid}`}
function drawOld(){const n=withClaude()?0:left();
  $('homeold').hidden=!n;$('homeoldn').textContent=_("{0} still saved with Claude from before.",n===1?_('1 letter is'):n+_(' letters are'));
  $('kold').hidden=!n;$('koldn').textContent=_("{0} still saved with Claude",many(n));
  const st=EVERY.some(b=>stray(b).length);$('krem').hidden=st;$('koldp').textContent=st?_("Some of these could not be copied onto {0}, so they are only with Claude. Use the copy button below first. Then you can delete them one at a time.",here()):_("They were saved there before. They are now on {0} too. Before you remove them, go back and check that you can open them.",here())}
function drawKeep(){drawOld();
  $('kplace').textContent=withClaude()?_("Your letters are kept on {0} and saved with your Claude account, because you chose that.",here()):_("Your letters are kept on {0} only.",here());
  $('krisk').textContent=withClaude()?_("If {0} is lost, your letters can come back when you open this app with the same Claude account.",here()):_("If {0} is lost, or its app data is cleared, your letters can be lost too. No one can bring them back. Please keep your own copy of the ones that matter to you.",here());
  const on=EVERY.every(b=>b.col);$('kfile').hidden=!files;$('kon').hidden=!on||withClaude();$('koff').hidden=!withClaude();$('ksure').hidden=true}
function drawGod(){const b=B();
  for(const e of document.querySelectorAll('.boxname'))e.textContent=_(b.name);
  if(view==='god'){$('gname').textContent=_(b.name);$('gintro').textContent=_(b.intro);$('ghelp').textContent=_(b.help);$('gnew').href=`#${bx}-write`;drawList()}
  if(view==='gread'){$('gsure').hidden=true;$('grnote').textContent='';drawRead()}
  if(view==='gdraw')drawPad();
  if(view==='gwrite'||view==='gdraw'){$('gto').hidden=bx!=='love';if(bx==='love'){$(view==='gwrite'?'gtext':'pad').before($('gto'));drawTo()}}
  if(view==='gquiet'){$('qnote').textContent=flash;flash='';$('qtext').textContent=_(b.quiet);$('qask').hidden=false;$('qrest').hidden=true;$('qend').href=$('qskip').href='#'+bx}
  if(view==='gsend')drawSend();
  if(view==='gwrite'){$('gpen').href=`#${bx}-draw`;$('gpen').hidden=!!gid;$('gwhead').textContent=gid?_('Change your letter'):_(b.write);$('gwnote').textContent=late;late='';$('gtext').setAttribute('aria-label',_(b.write));
    $('starts').innerHTML=b.starts.map(t=>`<button type="button">${_(t)}…</button>`).join('');
    $('gtext').value=S[b.D][gid||'new']??(gid?find(b,gid)?.text:bx==='love'?greet(rcpt()):_(b.start))??_(b.start)}}
// Love Letters: who it is for.
function drawTo(){const r=rcpt(),chip=(name,v)=>{const e=mk('button','',name),on=v.pid?r.pid===v.pid:false;e.type='button';e.setAttribute('aria-pressed',on);e.onclick=()=>{setTo(v);drawTo();[...$('gchips').children].find(x=>x.getAttribute('aria-pressed')==='true')?.focus()};return e};
  $('gchips').replaceChildren(...people().map(p=>chip(p.name,{to:p.name,pid:p.id})),chip(_('Myself'),{to:'',pid:'self'}));$('g-to').value=r.pid==='self'?'':r.to||''}
function setTo(v){const was=greet(rcpt()).trim(),now=greet(v),t=$('gtext'),k=gid||'new';S.lto[k]={to:v.to,pid:v.pid};
  if(view==='gwrite'){if(!t.value.trim()||t.value.trim()===was)t.value=now;else if(was&&t.value.startsWith(was))t.value=now+t.value.slice(was.length).trimStart();S.ldrafts[k]=t.value}
  save()}
$('g-to').oninput=e=>{setTo({to:e.target.value,pid:''});for(const x of $('gchips').children)x.setAttribute('aria-pressed','false')};
const begun=()=>{const t=(S.ldrafts.new||'').trim();return (!!t&&t!==greet(S.lto.new||NOTO).trim())||ls.get('ily-pad:love:new')!==null};
// Starts a letter to one person, unless another new letter is still unfinished.
function startTo(id){const p=id==='self'?{id,name:''}:getP(id);if(!p)return;const r=S.lto.new||NOTO;
  if(begun()){if(r.pid!==p.id)late=_('You have a letter you did not finish. Keep it or clear it first, then start the next one.');return}
  S.lto.new={to:p.name,pid:p.id};delete S.ldrafts.new;save()}
let late='';
const wroteTo=id=>{const k=id||'new';if(k!=='new'||!begun())delete S.lto[k];save()};
// Love Letters: sending is always the writer's own tap. A long letter does not fit in a text or email link, so it is pasted.
function drawSend(){const l=find(B(),gid);if(!l){location.hash='love';return}const ink=!!l.ink,w=reachOf(l),tel=(w?.phone||'').replace(/[^+\d]/g,''),mail=(w?.email||'').trim(),e=encodeURIComponent(l.text),fits=!ink&&e.length<1800;
  let can=false;try{can=!!navigator.share&&(ink?navigator.canShare({files:[new File(['x'],'x.png',{type:'image/png'})]}):navigator.canShare({text:l.text}))}catch(x){}
  $('sfor').textContent=forWhom(l);$('sshare').hidden=!can;$('scopy').hidden=ink;$('scopy').classList.toggle('main',!can);$('spic').hidden=!ink||!files;$('spic').classList.toggle('main',!can);$('sprint').hidden=!files;
  $('slinks').hidden=ink;$('show').textContent=ink?_('After you save the picture, add it to a text or an email.'):fits?_('After you copy, open your messages, hold your finger on the writing box, and tap Paste.'):_('This letter is long. Copy it first, then tap Text it or Email it and paste it in.');
  $('ssms').href='sms:'+tel+(fits?'?&body='+e:'');$('smail').href='mailto:'+encodeURIComponent(mail).replace('%40','@')+'?subject='+encodeURIComponent(_('A letter for you'))+(fits?'&body='+e:'');
  $('sreach').textContent=[w?.phone,mail].filter(Boolean).join('\n');$('sreach').hidden=!$('sreach').textContent;$('snote').textContent=''}
const inkPic=k=>new Promise((ok,no)=>{const z=k.h>4000?1:2,i=new Image(),u=URL.createObjectURL(new Blob([inkSvg(k).replace('<svg ',`<svg xmlns="${NS}" width="720" height="${+k.h}" `)],{type:'image/svg+xml'}));
  i.onload=()=>{const c=document.createElement('canvas');c.width=720*z;c.height=k.h*z;const g=c.getContext('2d');g.fillStyle='#fbf9f5';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?ok(b):no(),'image/png')};i.onerror=no;i.src=u});
$('sshare').onclick=async()=>{const l=find(B(),gid);if(!l)return;try{if(l.ink)await navigator.share({files:[new File([await inkPic(l.ink)],'love-letter.png',{type:'image/png'})]});else await navigator.share({text:l.text});$('snote').textContent=_('Your letter was handed over to send.')}catch(e){if(e?.name!=='AbortError')$('snote').textContent=_('Sharing did not work here. Please use one of the other buttons.')}};
$('spic').onclick=async()=>{const l=find(B(),gid);if(!l?.ink)return;try{await files.save({filename:'love-letter.png',data:await inkPic(l.ink)});$('snote').textContent=_('Look for {0} in your downloads.','love-letter.png')}catch(e){$('snote').textContent=_('The picture was not saved. You can try again, or print the letter.')}};
$('scopy').onclick=async()=>{const l=find(B(),gid);$('snote').textContent=l&&await copyText(l.text)?_('Copied. Now paste it where you want to send it.'):_('Copy did not work. Please try again.')};
$('sprint').onclick=()=>printL('snote');
$('gbook').onclick=()=>{const l=find(B(),gid);if(l){S.pd={id:'',name:l.to};save();location.hash='book-edit'}};
$('qgo').onclick=()=>{$('qask').hidden=true;$('qrest').hidden=false;$('qbreath').focus()};
const refresh=()=>{if(Vault.locked())return;drawOld();if(view==='copy')drawSave();if(view==='god')drawList();if(view==='gread')drawRead();if(view==='keep'&&$('ksure').hidden)drawKeep()};

// Sends letters to the Claude account. Runs only while the writer has chosen Claude.
const push=b=>b.chain=b.chain.then(async()=>{
  for(const l of allOf(b)){if(!b.col||!withClaude())return;if(l.c||l.ink)continue; // handwriting never leaves the device
    try{await b.col.doc(l.id).set({t:l.t,text:l.text});const now=getL(b,l.id);if(now&&now.text===l.text)putL(b,{...l,c:1})}catch(e){break}}
  refresh()});
// Brings letters the account already holds onto this device. Sends nothing.
function pull(b){for(const k of b.kept){
  if(ls.get(goneKey(k.id))){b.col.doc(k.id).delete().catch(()=>{});continue}
  const l=getL(b,k.id);if(!l||(withClaude()&&l.c&&l.text!==k.text))putL(b,{...k,c:1})}}
async function removeFromClaude(){let bad=0;
  for(const b of EVERY)await(b.chain=b.chain.then(async()=>{
    for(const k of [...b.kept]){if(!getL(b,k.id)&&!ls.get(goneKey(k.id))){bad++;continue}
      try{await b.col.doc(k.id).delete();b.kept=b.kept.filter(x=>x.id!==k.id);const l=getL(b,k.id);if(l)putL(b,{id:l.id,t:l.t,text:l.text})}catch(e){bad++}}
    try{const s=await b.col.get();if(s.metadata.fromCache||s.docs.length)bad++}catch(e){bad++}}));
  return !bad}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(e){
  const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(x){}a.remove();return ok}}
const everything=()=>EVERY.map(b=>[b,show(b)]).filter(([,L])=>L.length).map(([b,L])=>_(b.name)+'\n\n'+L.map(l=>(b.k==='love'?forWhom(l)+', ':'')+day(l.t)+'\n\n'+(l.ink?_('Written by hand. Open the app to see it or print it.'):l.text)).join('\n\n----------\n\n')).join('\n\n==========\n\n');

$('love').firstElementChild.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 120 78" aria-hidden="true"><rect width="120" height="78" fill="#1f6f6b"/><path d="M36 10h48v58H36z" fill="#fbf9f5"/><path d="M44 42h32M44 50h32M44 58h20" stroke="#c9a66b" stroke-width="3" stroke-linecap="round"/><path transform="translate(60 26) scale(1.1)" fill="#b5673c" d="M0 9C-7 4-10 0-10-4c0-4 3-6 5-6 3 0 4 2 5 4 1-2 2-4 5-4 2 0 5 2 5 6 0 4-3 8-10 13z"/><path d="M104 22L82 56l-3 9 8-5 22-34z" fill="#dfa53a"/><path d="M82 56l-3 9 8-5z" fill="#3a3a3f"/></svg>`);
$('god').firstElementChild.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 120 78" aria-hidden="true"><rect width="120" height="78" fill="#c9a66b"/><circle cx="60" cy="40" r="35" fill="#dcc48f"/><circle cx="60" cy="40" r="23" fill="#f6f2ea"/><path d="M0 60q30-12 60-4t60-2v24H0z" fill="#3a3a3f"/><path d="M28 32h64v38H28z" fill="#fbf9f5"/><path d="M28 70l25-21h14l25 21z" fill="#e9dcc0"/><path d="M28 32l32 25 32-25z" fill="#f6f2ea" stroke="#3a3a3f" stroke-width="1.500"/><path transform="translate(60 55) scale(.9)" fill="#b5673c" d="M0 9C-7 4-10 0-10-4c0-4 3-6 5-6 3 0 4 2 5 4 1-2 2-4 5-4 2 0 5 2 5 6 0 4-3 8-10 13z"/></svg>`);
$('enemy').firstElementChild.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 120 78" aria-hidden="true"><rect width="120" height="78" fill="#1f6f6c"/><circle cx="92" cy="20" r="13" fill="#e0a53a"/><path d="M28 32a11 11 0 0 1 3-21 16 16 0 0 1 30-2 12 12 0 0 1 21 7 8.500 8.500 0 0 1 1 16z" fill="#bfe0dc"/><path d="M34 37l-4 8M100 38l-4 8M20 42l-4 8" stroke="#bfe0dc" stroke-width="3" stroke-linecap="round"/><path d="M0 66q30-9 60-3t60-2v17H0z" fill="#3a3a3f"/><path d="M33 37h54v34H33z" fill="#fbf9f5"/><path d="M33 71l22-19h10l22 19z" fill="#e9dcc0"/><path d="M33 37l27 21 27-21z" fill="#f6f2ea" stroke="#3a3a3f" stroke-width="1.500"/><circle cx="60" cy="57" r="7" fill="#b5673c"/></svg>`);
for(const k of Object.keys(BOX))$(k).onclick=()=>{location.hash=k};
// Handwritten letters. ink = {h, s:[[width,x,y,dx,dy,...]]} on a page 720 wide. Kept on the device only.
// The unfinished page is kept too: "ily-pad:<box>:<id or new>".
const padKey=()=>`ily-pad:${bx}:${gid||'new'}`;let pad={h:900,s:[]},live=null,penSeen=false;
const strokeD=a=>{let x=+a[1],y=+a[2],d=`M${x} ${y}`;if(a.length<5)d+='l.1 0';for(let i=3;i+1<a.length;i+=2)d+=`l${+a[i]} ${+a[i+1]}`;return d};
const inkSvg=k=>{const h=+k.h||900;let r='';for(let y=90;y<h;y+=70)r+=`M24 ${y}h672`;
  return `<svg viewBox="0 0 720 ${h}" role="img" aria-label="${_('A page written by hand')}"><path class="rule" d="${r}" fill="none" stroke="#a8823f" opacity=".45"/>${k.s.map(a=>`<path d="${strokeD(a)}" stroke-width="${+a[0]}" fill="none" stroke="#3a3a3f" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`};
const showPad=()=>{$('pad').innerHTML=inkSvg(pad);$('pundo').disabled=$('pclear').disabled=!pad.s.length};
const padNote=()=>_('This page is not being saved yet. {0} has no room for it.',Here());
const putPad=()=>{const ok=pad.s.length?ls.set(padKey(),JSON.stringify(pad)):ls.del(padKey());$('gdnote').textContent=ok?'':padNote()};
function drawPad(){const l=gid?find(B(),gid):null;if(gid&&!l?.ink){location.hash=bx;return}
  let d=null;try{d=JSON.parse(ls.get(padKey()))}catch(e){}
  pad=d?.s?d:l?{h:l.ink.h,s:[...l.ink.s]}:{h:900,s:[]};live=null;
  $('gdhead').textContent=gid?_('Change your letter'):_(B().write);$('gtype').href=`#${bx}-write`;$('gtype').hidden=!!gid;$('gdnote').textContent='';$('pcsure').hidden=true;showPad()}
{const el=$('pad'),pt=e=>{const r=el.firstElementChild.getBoundingClientRect(),k=720/r.width;return [Math.round((e.clientX-r.left)*k),Math.round((e.clientY-r.top)*k)]};
  const drop=()=>{live?.el.remove();live=null};
  el.onpointerdown=e=>{if(e.pointerType==='pen'){if(!penSeen||live?.touch)drop();penSeen=true}else if(penSeen&&e.pointerType==='touch')return; // a resting hand does not write once a pen is used
    if(live||e.button>0)return;e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(x){}
    const [x,y]=pt(e),w=e.pointerType==='pen'?4:5,p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('stroke-width',w);el.firstElementChild.append(p);
    live={id:e.pointerId,touch:e.pointerType==='touch',a:[w,x,y],x,y,el:p};p.setAttribute('d',strokeD(live.a))};
  el.onpointermove=e=>{if(!live||e.pointerId!==live.id)return;const ev=e.getCoalescedEvents?.()||[];for(const q of ev.length?ev:[e]){const [x,y]=pt(q);if(Math.hypot(x-live.x,y-live.y)<2.5)continue;live.a.push(x-live.x,y-live.y);live.x=x;live.y=y}live.el.setAttribute('d',strokeD(live.a))};
  const end=e=>{if(!live||e.pointerId!==live.id)return;pad.s.push(live.a);live=null;$('pundo').disabled=$('pclear').disabled=false;putPad()};
  el.onpointerup=end;el.onpointercancel=e=>{if(live&&e.pointerId===live.id)drop()};el.oncontextmenu=e=>e.preventDefault()}
$('pundo').onclick=()=>{pad.s.pop();showPad();putPad();if($('pundo').disabled)$('gdhead').focus()};
$('pmore').onclick=()=>{pad.h=Math.min(9000,pad.h+560);showPad();putPad()};
$('pclear').onclick=()=>{$('pcsure').hidden=false;$('pcno').focus()};$('pcno').onclick=()=>{$('pcsure').hidden=true;$('pclear').focus()};
$('pcyes').onclick=()=>{pad={h:900,s:[]};$('pcsure').hidden=true;showPad();putPad();$('gdhead').focus()};
const toNow=()=>{if(bx!=='love')return {};const r=rcpt();return {to:(r.to||'').trim(),pid:r.pid}};
$('gdkeep').onclick=async()=>{if(!pad.s.length){$('gdnote').textContent=_('Write a few words first.');return}
  const b=B(),old=gid?find(b,gid):null;
  const nid=old?gid:newId();$('gdkeep').disabled=true;const ok=putL(b,{id:nid,t:old?old.t:Date.now(),text:'',ink:pad,...toNow()})&&await sure();$('gdkeep').disabled=false;
  if(!ok){if(!old)ls.del(key(b,nid));$('gdnote').textContent=padNote();return}
  ls.del(padKey());if(bx==='love')wroteTo(old?gid:'');flash=_('Your letter is kept in {0},',_(b.name))+_(' on {0}.',here());location.hash=`${bx}-quiet-${nid}`};
const printL=note=>{const l=find(B(),gid),lv=bx==='love';if(l&&(l.ink||lv))savePaper(_(B().name),`<section><h1>${esc(lv?forWhom(l):day(l.t))}</h1>${lv?`<p>${esc(day(l.t))}</p>`:''}${l.ink?inkSvg(l.ink):`<p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(l.text)}</p>`}</section>`,note)};
$('gprint').onclick=()=>printL('grnote');
$('gtext').oninput=e=>{$('gwnote').textContent='';S[B().D][gid||'new']=e.target.value;save()};
$('starts').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=$('gtext');
  t.value=t.value+(t.value&&!/\s$/.test(t.value)?'\n\n':'')+b.textContent.replace('…',' ');t.oninput({target:t});t.focus();t.setSelectionRange(t.value.length,t.value.length)};
$('gkeep').onclick=async()=>{const k=bx,b=B(),id=gid,text=$('gtext').value.trim();
  if(!text||text===_(b.start).trim()||(k==='love'&&text===greet(rcpt()).trim())){$('gwnote').textContent=_('Write a few words first.');flag($('gtext'),'gwnote');$('gtext').focus();return}
  const old=id?find(b,id):null,l={id:old?id:newId(),t:old?old.t:Date.now(),text,...toNow()};
  $('gkeep').disabled=true;const ok=putL(b,l)&&await sure();$('gkeep').disabled=false;
  if(!ok){if(!old)ls.del(key(b,l.id));$('gwnote').textContent=_("Your letter is not kept yet. {0} is not letting this app keep letters. Please copy your words into your own notes.",Here());return}
  if(/Chrome/.test(navigator.userAgent))try{navigator.storage?.persist?.().catch(()=>{})}catch(e){}
  delete S[b.D][id||'new'];if(k==='love')wroteTo(old?id:'');save();let extra=_(" on {0}.",here());
  if(withClaude()){$('gkeep').disabled=true;await Promise.race([push(b),new Promise(r=>setTimeout(r,6000))]);$('gkeep').disabled=false;
    extra=getL(b,l.id)?.c?_(" on {0} and with Claude.",here()):_(" on {0}. It could not be saved with Claude yet.",here())}
  flash=_("Your letter is kept in {0},",_(b.name))+extra;
  if(view==='gwrite'&&bx===k)location.hash=`${k}-quiet-${l.id}`};
$('gcopy').onclick=async()=>{const l=find(B(),gid);$('grnote').textContent=l&&await copyText(l.text)?_('Copied. You can paste it wherever you keep private things.'):_('Copy did not work. Hold your finger on your letter, then tap Copy.')};
$('gdel').onclick=()=>{$('gsure').hidden=false;$('gno').focus()};
$('gno').onclick=()=>{$('gsure').hidden=true;$('gdel').focus()};
$('gyes').onclick=async()=>{const k=bx,b=B(),id=gid,l=getL(b,id);$('gyes').disabled=true;let ok=true;
  await(b.chain=b.chain.then(async()=>{if(b.kept.some(x=>x.id===id)){try{await b.col.doc(id).delete();b.kept=b.kept.filter(x=>x.id!==id)}catch(e){ok=false}}}));
  $('gyes').disabled=false;
  if(!ok){$('grnote').textContent=_('It could not be deleted right now. Please try again.');return}
  if(l?.c||withClaude())ls.set(goneKey(id),'1');
  ls.del(key(b,id));ls.del(`ily-pad:${k}:${id}`);delete S[b.D][id];delete S.lto[id];save();flash=_('The letter was deleted.');location.hash=k};

const seeNote=()=>$('knote2').scrollIntoView({block:'center'});
$('kcopy').onclick=async()=>{const t=everything();$('knote').textContent=!t?_('You have no letters yet.'):await copyText(t)?_('All your letters are copied. Paste them into your own notes or a document.'):_('Copy did not work. You can open each letter and copy it there.')};
$('kfile').onclick=async()=>{const t=everything();if(!t){$('knote').textContent=_('You have no letters yet.');return}
  try{await files.save({filename:'my-letters.txt',data:t});$('knote').textContent=_("Your copy was handed to {0}. Look for my-letters.txt in your downloads.",here())}catch(e){$('knote').textContent=_('The copy was not saved. You can try again, or use the copy button.')}};
$('kon').onclick=()=>{$('ksure').hidden=false;$('kno').focus()};
$('kno').onclick=()=>{$('ksure').hidden=true;$('kon').focus()};
$('kyes').onclick=async()=>{if(!ls.set('ily-where','claude')){$('knote2').textContent=_('Your choice could not be kept, so nothing was sent to Claude.');return}
  for(const b of EVERY)for(const l of allOf(b))if(l.c)putL(b,{id:l.id,t:l.t,text:l.text});
  drawKeep();$('knote2').textContent=_('Saving your letters with Claude…');seeNote();await Promise.all(EVERY.map(push));
  const n=EVERY.reduce((n,b)=>n+allOf(b).filter(l=>!l.c&&!l.ink).length,0);$('knote2').textContent=n?_("{0} could not be saved with Claude yet. They are still on {1}.",many(n),here()):_('Done. Your letters are saved with Claude too.')};
$('koff').onclick=()=>{ls.del('ily-where');drawKeep();$('knote2').textContent=_('Stopped. New letters will stay on ')+here()+_(' only.')+(left()?_(' Letters already saved with Claude are still there until you remove them below.'):'');seeNote()};
$('krem').onclick=async()=>{$('krem').disabled=true;$('kremnote').textContent=_('Removing them from Claude…');const ok=await removeFromClaude();$('krem').disabled=false;drawKeep();
  $('kremnote').textContent='';$('knote2').textContent=ok?_("Done. Your letters are no longer saved in this app's Claude storage. They are still on {0}.",here()):_('Some letters could not be removed. Nothing was lost. Please try again.');seeNote()};

async function connect(){
  const off=b=>{b.col=null;b.mode='off';b.kept=[];refresh()};
  // Letters an earlier version kept in the main record move to their own keys.
  let moved=true;for(const b of EVERY){for(const l of S[b.L]||[])if(!putL(b,l))moved=false}
  if(moved){for(const b of EVERY)S[b.L]=[];save()}
  refresh();
  try{const use=window.claude?.use;if(!use)return EVERY.forEach(off);
    use('downloads').then(d=>{files=d;refresh();drawFiles()},()=>{});
    const [db,user]=await Promise.all([use('db'),use('user')]),id=await user?.id();
    if(!db||!id)return EVERY.forEach(off);
    for(const b of EVERY){b.col=db.collection('data/users/'+id+b.path);
      b.col.onSnapshot(s=>{if(s.metadata.fromCache)return;b.mode='on';
        b.kept=s.docs.map(d=>({id:d.id,t:+d.data().t||0,text:String(d.data().text??'')}));pull(b);refresh()},()=>off(b));
      if(withClaude())push(b)}}catch(e){EVERY.forEach(off)}}
addEventListener('storage',()=>refresh());

// Book of Names. One device key per person: "ily-person:<id>" = {name,rel,email,phone}.
// It holds other people's details, so it stays on this device only, whatever is chosen for letters.
const pk=id=>'ily-person:'+id,RELS=Object.keys(P).filter(k=>k!=='self');
const getP=id=>{try{const v=JSON.parse(ls.get(pk(id)));return v&&v.name&&RELS.includes(v.rel)?{...v,id}:null}catch(e){return null}};
const people=()=>ls.keys().filter(k=>k.startsWith(pk(''))).map(k=>getP(k.slice(pk('').length))).filter(Boolean).sort((a,b)=>a.name.localeCompare(b.name));
const putP=({id,name,rel,email,phone})=>ls.set(pk(id),JSON.stringify({name,rel,email,phone}));
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const mk=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
function drawBook(){const L=people(),last={};for(const l of S.log)if(l.pid)last[l.pid]=l.t;
  $('bhead').textContent=L.length?_('Tap a name to say “I love you”'):_('No names yet. Add the first person you love.');$('bcopy').hidden=!L.length;
  $('blist').replaceChildren(...L.map(p=>{const r=mk('div','person',''),a=mk('a','btn',''),e=mk('a','btn',_('Change'));
    a.href=`#${p.rel}-letter-${p.id}`;a.append(mk('b','',p.name),mk('span','',P[p.rel].label+(last[p.id]?_('. Last told ')+new Date(last[p.id]).toLocaleDateString(loc(),{month:'long',day:'numeric'}):'')));
    e.href='#book-edit-'+p.id;e.setAttribute('aria-label',_('Change ')+p.name);r.append(a,e);return r}));
  $('bplace').textContent=_("Kept on {0} only, and not shown on your other devices. If {1} is lost or its app data is cleared, the book is lost too, so keep your own copy.",here(),here())}
const PF=['name','rel','email','phone'];
function drawPerson(){const p=gid?getP(gid):null,d=S.pd&&S.pd.id===gid?S.pd:p||{};if(gid&&!p){location.hash='book';return}
  $('phead').textContent=p?_('Change ')+p.name:_('Add a person');for(const f of PF)$('p-'+f).value=d[f]||'';
  $('pnote').textContent='';$('pdel').hidden=!p;$('psure').hidden=true}
function drawPicks(){const L=who==='self'||pid?[]:people().filter(p=>p.rel===who);$('picks').hidden=!L.length;
  $('picklist').replaceChildren(...L.map(p=>{const a=mk('a','btn',p.name);a.href=`#${p.rel}-letter-${p.id}`;return a}));offerAdd()}
const offerAdd=()=>{const n=(S.names[who]||'').trim();$('addname').hidden=!n||!!pid||who==='self'||people().some(p=>p.rel===who&&p.name===n);$('addname').textContent=_("Add {0} to my Book of Names",n)};
$('book').firstElementChild.insertAdjacentHTML('afterbegin',art('#6b5287',`<path d="M12 62q24-8 48 2 24-10 48-2V68q-24-7-48 3-24-10-48-3z" fill="#3a3a3f"/><path d="M16 18q24-8 44 4v42q-20-11-44-4z" fill="#fbf9f5"/><path d="M104 18q-24-8-44 4v42q20-11 44-4z" fill="#e9dcc0"/><path d="M24 30q14-4 28 1M24 40q14-4 28 1M24 50q14-4 28 1" fill="none" stroke="#a8823f" stroke-width="3" stroke-linecap="round"/><path d="M90 14h9v20l-4.500-4-4.500 4z" fill="#1f6f6c"/>${H(79,42,1.1,'#b5673c')}`));
$('book').onclick=()=>{location.hash='book'};
for(const f of PF)$('p-'+f).oninput=()=>{S.pd={id:gid};for(const g of PF)S.pd[g]=$('p-'+g).value;save();$('pnote').textContent=''};
$('pform').onsubmit=async e=>{e.preventDefault();const p={id:gid||newId()};for(const f of PF)p[f]=$('p-'+f).value.trim();
  const bad=(f,t)=>{$('pnote').textContent=t;flag($('p-'+f),'pnote');$('p-'+f).focus()};
  if(!p.name)return bad('name',_('Please write their name.'));if(!p.rel)return bad('rel',_('Please choose who they are to you.'));
  if(p.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email))return bad('email',_('Please check the email. It should look like name@example.com.'));
  if(p.phone&&p.phone.replace(/\D/g,'').length<7)return bad('phone',_('Please check the phone number. It looks too short.'));
  if(!putP(p)||!await sure()){if(!gid)ls.del(pk(p.id));$('pnote').textContent=_("{0} is not letting this app keep names.",Here());return}
  delete S.pd;save();flash=_("{0} is in your book.",p.name);location.hash='book'};
$('pdel').onclick=()=>{$('psure').hidden=false;$('pno').focus()};$('pno').onclick=()=>{$('psure').hidden=true;$('pdel').focus()};
$('pyes').onclick=()=>{const p=getP(gid);ls.del(pk(gid));delete S.pd;save();flash=_("{0} was taken out of your book.",p?.name||_('The name'));location.hash='book'};
$('addname').onclick=()=>{const p={id:newId(),name:S.names[who].trim(),rel:who,email:'',phone:''};if(putP(p))location.hash=`${who}-letter-${p.id}`};
$('bcopy').onclick=async()=>{const t=people().map(p=>[p.name,P[p.rel].label,p.email,p.phone].filter(Boolean).join('\n')).join('\n\n');$('bnote').textContent=await copyText(t)?_('Your book is copied. Paste it somewhere private.'):_('Copy did not work. Please try again.')};
for(const [b,t] of [['rphonec','rphonet'],['rmailc','rmailt']])$(b).onclick=async()=>{$('rnote').textContent=await copyText($(t).textContent)?_('Copied.'):_('Copy did not work. Please select it and copy it.')};

// Glory. One device key per page: "ily-glory:<page>" = {field:value, rows:[{...}]}.
// Like the Book of Names it stays on this device only, whatever is chosen for letters.
// Field: [id, label, type]. Types: t one line, a long answer, or an array of choices.
const YN=['Yes','No','Only for a short time','Let the person who speaks for me decide','I want to ask my doctor first'];
const CARING=['Free forms for your state (CaringInfo)','https://www.caringinfo.org/planning/advance-directives/by-state/'],ELDER=['Find help near you (Eldercare Locator)','https://eldercare.acl.gov/'];
const G=T({
letters:{name:'Last letters',line:'Words for the people you love',intro:'Write to each person by name. Say what you would want them to hold on to.',rows:{one:'Letter',add:'Write another letter',pick:p=>({to:p.name}),f:[['to','To','t'],['text','Your letter','a']]}},
wishes:{name:'My homegoing wishes',line:'Songs, scriptures, burial or cremation',intro:'Tell your family what you would like, so they do not have to guess. Give them a copy now, because a will is often read after the service.',f:[['rest','Burial or cremation',['Burial','Cremation','Something else, explained below']],['where','Where I would like to rest','t'],['place','Where to hold the service, and who should lead it','a'],['songs','Songs','a'],['words','Scriptures, poems or readings','a'],['speak','Who I would like to speak or sing','a'],['wear','What I would like to wear','t'],['flowers','Flowers, or gifts to a cause','t'],['paid','Anything already planned or paid for, and with whom','a'],['obit','What to say in my obituary','a'],['more','Anything else','a']]},
find:{name:'Where to find things',line:'Papers, keys and accounts',intro:'Write where each thing is kept, not what is in it.',safe:1,f:[['will','My will, and who has a copy','a'],['health','My medical wishes and health care papers','a'],['ins','Insurance papers, and the company names','a'],['home','Deeds, titles, lease or mortgage papers','a'],['vital','Birth, marriage and military papers','a'],['bank','Names of my banks and retirement companies','a'],['bills','Bills that are paid automatically','a'],['keys','Keys, safe or safe deposit box','a'],['phone','Who can help open my phone, computer and other devices','t'],['pets','Pets, and who will care for them','a'],['more','Anything else','a']]},
call:{name:'Who to call first',line:'Family, faith leader, doctor, lawyer',intro:'List them in the order they should be called.',rows:{one:'Person',add:'Add another person',pick:p=>({name:p.name,who:P[p.rel].label,phone:p.phone||''}),f:[['name','Name','t'],['who','Who they are to me','t'],['phone','Phone','t'],['say','What they should know or do','a']]}},
keep:{name:'Keepsakes and their stories',line:'Who gets what, and why it matters',intro:'These are for treasures of the heart. If something is worth a lot of money, put it in your will too, because this page alone may not count.',rows:{one:'Keepsake',add:'Add another keepsake',pick:p=>({who:p.name}),f:[['what','The keepsake','t'],['who','Who it is for','t'],['story','The story behind it','a']]}},
story:{name:'My life story and blessing',line:'Who you are, in your own words',intro:'Answer any you like, in any order. A few words are enough.',f:[['born','Where and when I was born','a'],['people','The people who raised me','a'],['child','What I remember from childhood','a'],['work','The work I have done','a'],['proud','What I am most proud of','a'],['hard','A hard time, and what carried me through','a'],['faith','What I believe','a'],['learn','What life has taught me','a'],['bless','My blessing for my family','a'],['known','How I hope to be remembered','a']]},
will:{legal:1,name:'Getting ready for my will',line:'Who gets what, and who carries it out',intro:'Gather your answers here, then take them to a lawyer or a legal aid office.',f:[['name','My full legal name','t'],['live','The county and state where I live','t'],['family','My spouse, children and others who depend on me','a'],['exec','The person I want to carry out my will','t'],['exec2','A second choice','t'],['guard','Who should raise my children under 18','t'],['home','Who should get my home','a'],['things','Who should get my car, money and other things of value','a'],['rest','Who should get everything else','a'],['give','Gifts to my faith community or a cause','a'],['ask','Questions for the lawyer','a']],
 next:['A will usually needs to be printed and signed by hand while two adult witnesses watch. Choose witnesses who do not inherit anything. They sign too.','Louisiana requires a notary. Colorado and North Dakota accept a notary in place of witnesses. In many other states a notarized witness statement is optional, and can save the witnesses a trip to court.','Rules differ by state and can change, so check yours before you sign.','Keep the signed original safe, and tell the person who will carry it out where it is.'],links:[ELDER]},
medical:{legal:1,name:'My medical wishes',line:'To help with a living will',intro:'Think about a time when you could not speak for yourself. Talk these over with your doctor and your family.',f:[['matter','What matters most to me if I am very sick','a'],['cpr','Try to restart my heart',YN],['breath','A machine to breathe for me',YN],['feed','Food or water through a tube',YN],['comfort','What would bring me comfort','a'],['place','Where I would like to be cared for','t'],['faith','Prayer, faith or spiritual care','a'],['organ','Giving my organs after I die',['Yes','No','I have not decided']],['ask','Questions for my doctor','a']],
 next:['Copy your answers onto your own state’s form. It may be called a living will or an advance directive.','States differ on witnesses and notaries, so follow the directions on the form.','Give copies to your doctor and to the person who will speak for you.'],links:[CARING,ELDER]},
speak:{legal:1,name:'Who speaks for me',line:'To help choose a health care proxy',intro:'This is the person who makes medical choices for you if you cannot. Pick someone who will follow your wishes, even when it is hard.',f:[['who','The person I choose','t'],['phone','Their phone','t'],['asked','Have I asked them?',['Yes, and they agreed','Not yet']],['two','A second choice, and their phone','t'],['told','What I have told them, or need to','a'],['limit','Choices I do not want them to make','a']],
 next:['Ask the person first, and give them a copy of your medical wishes.','Name them on your own state’s form. It may be called a health care proxy, a health care agent or a power of attorney for health care.','States differ on witnesses and notaries, so follow the directions on the form.'],links:[CARING,ELDER]},
money:{legal:1,safe:1,name:'Who handles my money',line:'To help with a power of attorney',intro:'This paper lets someone pay your bills and manage your money while you are living. It gives real power, so choose someone you trust completely.',f:[['who','The person I choose','t'],['phone','Their phone','t'],['two','A second choice, and their phone','t'],['start','When it should begin',['As soon as I sign','Only if I cannot manage for myself','I want to ask a lawyer']],['may','What they may do for me','a'],['not','What they may not do','a'],['check','Someone else who should see the records','t'],['ask','Questions for the lawyer','a']],
 next:['Have a lawyer or legal aid office prepare this paper for your state.','Ask your bank if it wants its own form as well.','It ends when you die. After that, the person who carries out your will takes over.'],links:[ELDER]},
info:{legal:1,name:'Who may see my medical information',line:'To help with a HIPAA release',intro:'Doctors may need your written permission before they share your records with family.',rows:{one:'Person',add:'Add another person',pick:p=>({who:p.name,phone:p.phone||''}),f:[['who','Who may see or hear about my health','t'],['phone','Their phone','t'],['what','What they may know',['Everything','Only some things, explained below']],['more','Which things, and which doctors or hospitals','a']]},
 next:['Ask each doctor’s office and hospital for its own release form, and sign one at each place.','You can change your mind later. Ask the office how.'],links:[]},
named:{legal:1,safe:1,name:'Who is named on my accounts',line:'Insurance, retirement and bank accounts',intro:'The person named on an account usually gets it, even if your will says something else. Check each one.',rows:{one:'Account',add:'Add another account',f:[['what','The kind of account and the company name','t'],['who','Who is named now','t'],['two','Who is the backup','t'],['when','When I last checked','t'],['fix','What needs to change','a']]},
 next:['Call each company and ask who is named now. Ask for its form if you need to change a name.','Check again after a marriage, divorce, birth or death in the family.'],links:[]}});
for(const k in G)if(G[k].legal)delete G[k];
const yk=k=>'ily-glory:'+k;
let gp='',Y={};
const getY=k=>{try{const v=JSON.parse(ls.get(yk(k)));return v&&typeof v==='object'?v:{}}catch(e){return {}}};
const full1=r=>Object.values(r||{}).some(v=>typeof v==='string'&&v.trim()),used=k=>{const {rows,...r}=getY(k);return full1(r)||(rows||[]).some(full1)};
const WARN='This is a worksheet. It is not a legal paper, so do not sign it.',SAFE=`Do not write passwords, Social Security numbers or account numbers here.`;
function putY(){if(!full1({...Y,rows:''})&&!(Y.rows||[]).some(full1)){ls.del(yk(gp));$('ynote').textContent='';return}
  const ok=ls.set(yk(gp),JSON.stringify(Y));$('ynote').textContent=ok?_("Saved on {0}.",here()):_("This is not being saved. {0} is not letting this app keep it. Copy your words before you leave.",Here())}
function field([id,label,type],o,pre){const l=mk('label','',label),n='y-'+pre+id;l.htmlFor=n;let e;
  if(Array.isArray(type)){e=document.createElement('select');e.append(new Option(_('Choose one'),''),...type.map(c=>new Option(c,c)))}
  else{e=document.createElement(type==='a'?'textarea':'input');e.autocomplete='off'}
  e.id=n;const ch=Array.isArray(type)&&CH(type);if(ch)[...e.options].slice(1).forEach((x,i)=>{x.value=ch[i]});e.value=o[id]||'';e.oninput=()=>{o[id]=e.value;putY()};return [l,e]}
function addRow(o,focus){(Y.rows??=[]).push(o);putY();drawRows();if(focus){const c=$('yrows').lastElementChild,e=[...c.querySelectorAll('input,textarea')].find(x=>!x.value);e?.focus()}}
function drawRows(){const R=G[gp].rows;$('yrows').replaceChildren(...(Y.rows||[]).map((o,i)=>{const c=mk('div','card row','');const nm=`${R.one} ${i+1}`,hd=mk('h2','',nm);hd.id='yr-'+i;c.setAttribute('role','group');c.setAttribute('aria-labelledby',hd.id);c.append(hd,...R.f.flatMap(f=>field(f,o,i+'-')));
    const out=mk('button','',_('Take this out')),sure=mk('div','two',''),no=mk('button','',_('No, keep it')),yes=mk('button','',_('Yes, take it out'));for(const b of [out,no,yes])b.type='button';out.setAttribute('aria-label',out.textContent+': '+nm);out.style.cssText='width:100%;margin-top:14px';
    sure.append(no,yes);sure.hidden=true;out.onclick=()=>{if(!full1(o))return yes.onclick();out.hidden=true;sure.hidden=false;no.focus()};no.onclick=()=>{out.hidden=false;sure.hidden=true;out.focus()};
    yes.onclick=()=>{Y.rows.splice(Y.rows.indexOf(o),1);putY();drawRows();$('yadd').focus()};c.append(out,sure);return c}))}
function drawGlory(){for(const [el,leg] of [['ylist',0],['yleg',1]])$(el).replaceChildren(...Object.entries(G).filter(([k,g])=>leg?g.legal&&used(k):!g.legal).map(([k,g])=>{const a=mk('a','btn','');a.href='#glory-'+k;a.append(mk('b','',g.name),mk('span','',used(k)?_('Started'):g.line));return a}));
  $('yold').hidden=!$('yleg').children.length;$('yall').hidden=!files||!Object.keys(G).some(used);$('yplace').textContent=_("Everything in Glory is kept on {0} only. Print your pages, and tell someone you trust where they are.",here());$('yallnote').textContent=''}
function drawPage(){const g=G[gp];Y=getY(gp);$('yhead').textContent=g.name;$('yintro').textContent=g.intro;$('ywarn').textContent=[g.legal&&WARN,g.safe&&_(SAFE)].filter(Boolean).join(' ');
  $('yfields').replaceChildren(...(g.f||[]).flatMap(f=>field(f,Y,'')));$('yadd').hidden=!g.rows;$('ynote').textContent='';$('ypnote').textContent='';
  if(g.rows){$('yadd').textContent=g.rows.add;if(!Y.rows?.length)Y.rows=[{}];drawRows()}else $('yrows').replaceChildren();
  const L=g.rows?.pick?people():[];$('ypicks').hidden=!L.length;$('ychips').replaceChildren(...L.map(p=>{const b=mk('button','',p.name);b.type='button';b.onclick=()=>{Y.rows=(Y.rows||[]).filter(full1);addRow(g.rows.pick(p),1)};return b}));
  $('ynext').hidden=!g.next;$('ysteps').replaceChildren(...(g.next||[]).map(t=>mk('li','',t)));$('ylinks').replaceChildren(...(g.links||[]).map(([t,u])=>{const a=mk('a','btn',t);a.href=u;a.target='_blank';a.rel='noopener';return a}));
  $('yphone').hidden=!(g.links||[]).some(l=>l[1]===ELDER[1]);drawFiles()}
function drawFiles(){$('yprints').hidden=$('smprint').hidden=!files;if(view==='yhome')$('yall').hidden=!files||!Object.keys(G).some(used)}
// The printed file stands alone: no links out, nothing loaded from anywhere, works offline.
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const blanks=n=>'<div class="l"></div>'.repeat(n);
const cell=([id,label,type],o)=>{const v=Array.isArray(type)?_(o[id]||''):(o[id]||'').trim();return `<div class="q"><b>${esc(label)}</b>${v?`<p>${esc(v)}</p>`:Array.isArray(type)?`<p>${type.map(c=>'☐ '+esc(c)).join('<br>')}</p>`:blanks(type==='a'?3:1)}</div>`};
function sheet(k,y){const g=G[k],R=g.rows,rows=(y.rows||[]).filter(full1);
  return `<section><h1>${esc(g.name)}</h1><p>${esc(g.intro)}</p>${g.legal?`<p class="w">${esc(WARN)}</p>`:''}${g.safe?`<p class="w">${esc(_(SAFE))}</p>`:''}${(g.f||[]).map(f=>cell(f,y)).join('')}${R?(rows.length?rows:[{},{}]).map((o,i)=>`<div class="r${k==='letters'&&i?' new':''}"><h2>${esc(R.one)} ${i+1}</h2>${R.f.map(f=>k==='letters'&&f[0]==='text'&&!(o.text||'').trim()?`<div class="q"><b>${esc(f[1])}</b>${blanks(14)}</div>`:cell(f,o)).join('')}</div>`).join(''):''}${g.next?`<h2>${_('What to do next')}</h2><ul>${g.next.map(t=>`<li>${esc(t)}</li>`).join('')}${(g.links||[]).map(([t,u])=>`<li>${esc(t)}: ${esc(u.replace(/^https:\/\/(www\.)?|\/$/g,''))}${u===ELDER[1]?', or call 1-800-677-1116':''}</li>`).join('')}</ul>`:''}</section>`}
const paper=(title,body,blank)=>`<!DOCTYPE html><html lang="${lang}" dir="${document.documentElement.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>@page{margin:.7in}body{font:14pt/1.35 Verdana,sans-serif;color:#3a3a3f;max-width:7in;margin:auto;padding:16px}h1{font:700 24pt/1.15 Georgia,serif;margin:0 0 8pt}h2{font-size:15pt;margin:18pt 0 4pt}section+section,.new{break-before:page}.q{margin:10pt 0;break-inside:avoid-page}.q p{white-space:pre-wrap;overflow-wrap:anywhere;margin:4pt 0}.l{border-bottom:1px solid #3a3a3f;height:23pt}.w{font-weight:700;border:2px solid #7e5f27;padding:8pt}h2{break-after:avoid}footer{margin-top:24pt;font-size:10pt}button{font:700 16pt Verdana,sans-serif;padding:14px 22px;margin-bottom:20px}@media print{button{display:none}body{padding:0}}</style></head><body><button onclick="print()">${_('Print')}</button>${body}<footer>${blank?_('Name and date: ______________________________'):esc((S.me.trim()?S.me.trim()+', ':'')+new Date().toLocaleDateString(loc(),{month:'long',day:'numeric',year:'numeric'}))}<br>I Love You Vault. © 2026 GO Journey, Inc.</footer></body></html>`;
async function savePaper(name,body,note,blank){const f=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]+/g,'-')+(blank?'-blank':'')+'.html';
  try{await files.save({filename:f,data:paper(name,body,blank)});$(note).textContent=_("Look for {0} in your downloads. Open it, then press Print.",f)}
  catch(e){$(note).textContent=e?.code==='declined'?_('Nothing was saved. You can try again when you are ready.'):e?.code==='host_unavailable'?_('This app cannot save the page here. Open it in a browser or on a computer to print, or copy the words below.'):_('The page was not saved. You can try again, or copy the words below.')}}
const asText=(k,y)=>{const g=G[k],one=(f,o)=>f.filter(([id])=>(o[id]||'').trim()).map(([id,l,t])=>l+':\n'+(Array.isArray(t)?_(o[id]):o[id].trim())).join('\n\n');return [g.name,g.legal&&WARN,one(g.f||[],y),...(y.rows||[]).filter(full1).map((o,i)=>`${g.rows.one} ${i+1}\n\n`+one(g.rows.f,o))].filter(Boolean).join('\n\n')};
$('yadd').onclick=()=>addRow({},1);
// The sample will prints with SAMPLE across every page and has no lines to sign on.
$('smprint').onclick=async()=>{const body='<style>h1,h2{break-after:avoid}aside{border-left:4px solid #a8823f;padding:2pt 10pt;margin:6pt 0;font-style:italic}.wm{position:fixed;top:38%;left:0;right:0;text-align:center;font:700 110pt Georgia,serif;color:#b5673c;opacity:.16;transform:rotate(-35deg);pointer-events:none}</style><div class="wm">'+_('SAMPLE')+'</div>'+$('smbody').innerHTML;
  try{await files.save({filename:'sample-will-not-for-signing.html',data:paper(_('Sample will, not for signing'),body,0).replace(/<footer>.*?<br>/,()=>'<footer>'+_('SAMPLE. Not a legal paper. Do not sign or copy.')+'<br>')});$('smnote').textContent=_('Look for sample-will-not-for-signing.html in your downloads. Open it, then press Print.')}catch(e){$('smnote').textContent=_('The sample was not saved. You can still read it here.')}};
$('yprint').onclick=()=>savePaper(G[gp].name,sheet(gp,Y),'ypnote');
$('yblank').onclick=()=>savePaper(G[gp].name,sheet(gp,{}),'ypnote',1);
$('ycopy').onclick=async()=>{$('ypnote').textContent=!used(gp)?_('Nothing is written here yet.'):await copyText(asText(gp,Y))?_('Copied. Paste it into a document or a note.'):_('Copy did not work. Please try again.')};
$('yallb').onclick=()=>savePaper(_('My Glory pages'),Object.keys(G).filter(used).map(k=>sheet(k,getY(k))).join(''),'yallnote');
$('glory').firstElementChild.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 120 78" aria-hidden="true"><rect width="120" height="78" fill="#3a3a3f"/><path d="M0 52q60-26 120 0v26H0z" fill="#b5673c"/><path d="M0 60q60-24 120 0v18H0z" fill="#e0a53a"/><path d="M0 69q30-11 60-4t60-3v16H0z" fill="#1f6f6c"/><path d="M68 10a17 17 0 1 0 13 27 14 14 0 0 1-13-27z" fill="#f6f2ea"/><path d="M26 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM98 14l1.500 4 4 1.500-4 1.500-1.500 4-1.500-4-4-1.500 4-1.500zM38 34l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#c9a66b"/></svg>`);
$('glory').onclick=()=>{location.hash='glory'};

// A Penny for Your Thoughts. Nothing is sent unless the person emails it. One device key "ily-thought" = {text,name,share,place}.
// place is "US-OH", "US" or a country code. The ZIP code itself is never kept.
const getT=()=>{try{return JSON.parse(ls.get('ily-thought'))||null}catch(e){return null}};
const stateOf=zip=>{const n=+zip.slice(0,3),r=MAP.zip.find(([a,b])=>n>=a&&n<=b);return r?r[2]:''};
const placeOf=zip=>{const s=stateOf(zip);return MAP.states[s]?'US-'+s:MAP.countries[s]&&['PR','VI','GU'].includes(s)?s:s?'US':''};
const placeName=p=>{if(p.startsWith('US-'))return _(MAP.states[p.slice(3)][0]);if(lang!=='en')try{return new Intl.DisplayNames(lang,{type:'region'}).of(p)||MAP.countries[p][0]}catch(e){}return MAP.countries[p][0]};
const TF={text:'t-text',name:'t-name',land:'t-land',zip:'t-zip'};
function drawThought(){const d=S.td||{};for(const k in TF)$(TF[k]).value=d[k]||'';$('t-share').checked=!!d.share;$('tzip').hidden=$('t-land').value!=='US';$('tnote').textContent=''}
const keepT=()=>{S.td={share:$('t-share').checked};for(const k in TF)if(k!=='zip')S.td[k]=$(TF[k]).value;save();$('tzip').hidden=$('t-land').value!=='US';$('tnote').textContent=''};
for(const k in TF)$(TF[k]).oninput=keepT;$('t-share').onchange=keepT;
$('tform').onsubmit=e=>{e.preventDefault();const bad=(f,t)=>{$('tnote').textContent=t;flag($(f),'tnote');$(f).focus()},text=$('t-text').value.trim(),land=$('t-land').value,zip=$('t-zip').value.trim();
  if(!text)return bad('t-text',_('Please write a thought first. One word is enough.'));
  let place=land;if(land==='US'&&zip){place=/^\d{5}(-\d{4})?$/.test(zip)?placeOf(zip):'';if(!place)return bad('t-zip',_('Please check the ZIP code. It should be 5 numbers, or you can leave it empty.'))}
  lastT={text,name:$('t-name').value.trim(),share:$('t-share').checked,place};ls.set('ily-thought',JSON.stringify(lastT));delete S.td;save();$('t-zip').value='';thanked=true;location.hash='map'};
let thanked=false;
const NS='http://www.w3.org/2000/svg',sv=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
// Bigger counts first. A number is drawn only where it does not cover another dot; the list below has them all.
function drawMap(box,h,path,dots,mine,label){const s=sv('svg',{viewBox:`0 0 360 ${h}`,role:'img','aria-label':label});s.append(sv('path',{d:path,class:'land'}));const put=[],z=innerWidth<600?1.6:1; // larger dots on small screens
  for(const [p,n,x,y] of dots.sort((a,b)=>b[1]-a[1])){const r=(n>99?11:n>9?8.5:7)*z,clear=put.every(q=>Math.hypot(q[0]-x,q[1]-y)>q[2]+r+.5),g=sv('g',{class:p===mine?'dot mine':'dot'}),t=sv('title',{});t.textContent=`${placeName(p)}: ${n}`;
    g.append(t,sv('circle',{cx:x,cy:y,r:clear?r:3*z}));if(clear){const l=sv('text',{x,y:y+3*z,'text-anchor':'middle','font-size':8*z});l.textContent=n;g.append(l)}put.push([x,y,clear?r:3*z]);s.append(g)}
  $(box).replaceChildren(s)}
function drawPlaces(){const T=getT()||lastT;if(!T){location.hash='thought';return}$('mythought').textContent=T.text;$('mnote').textContent='';
  const t=[_('Who taught you what love is?'),'',T.text,'',...(T.name?[_('First name: ')+T.name]:[]),...(T.place?[_('Place: ')+placeName(T.place)]:[]),_('You may share my thought: ')+_(T.share?'Yes':'No')].join('\n');
  $('msend').href='mailto:go@gojourney.be?subject='+encodeURIComponent(_('My thought for the I Love You Revolution'))+'&body='+encodeURIComponent(t);
  $('mcopy').onclick=async()=>{$('mnote').textContent=await copyText(t)?_('Copied. Paste it into an email to go@gojourney.be.'):_('Copy did not work. Please try again.')}}
let lastT=null;const paid=()=>!!(getT()||lastT);

function route(focus){endEdit();
  const [w,v,id]=location.hash.slice(1).split('-');
  if(Vault.locked()){who='';view='lock';return draw(focus)}
  const open=paid();$('covergo').textContent=_(open?'Open':'Pay with my thought');$('covergo').href=open?'#home':'#thought';$('coverfree').hidden=open;
  if(!w||(!open&&!['thought','about','copy'].includes(w))){who='';view='cover'} // the cover shows each time the app is opened
  else if(w==='about'){who='';view='about'}
  else if(w==='passcode'||w==='copy'){who='';view=w==='copy'?'copy':'code'}
  else if(w==='thought'||w==='map'){who='';view=w==='map'?'map':'pay'}
  else if(w==='glory'){who='';gp=Object.hasOwn(G,v||'')?v:'';view=gp?'ypage':v==='help'?'yhelp':v==='sample'?'ysample':'yhome'}
  else if(w==='keep'){if(view!=='keep')from=view==='god'?'#'+bx:'#home';who='';view='keep'}
  else if(Object.hasOwn(BOX,w)){bx=w;who='';gid=id||'';if(w==='love'&&v==='to'){startTo(gid);location.replace('#love-write');return}view=v==='quiet'&&gid?'gquiet':w==='love'&&v==='send'&&gid?'gsend':v==='write'?'gwrite':v==='draw'?'gdraw':v==='read'&&gid?'gread':'god';if(view!=='gquiet'){$('gnote').textContent=flash;flash=''}}
  else if(w==='book'){who='';view=v==='edit'?'person':'book';gid=id||'';$('bnote').textContent=flash;flash=''}
  else if(Object.hasOwn(P,w)){const q=id?getP(id):null;pid=q?id:'';who=q?q.rel:w;view=['send','aloud','done'].includes(v)?v:'letter'}else{who='';view='home'}
  draw(focus)}

// Back page lists. The shared copy for every app and printable is backpage/family.json in the project files.
const FAMILY=T({
 "apps": [
  {
   "name": "Living Your Dream",
   "line": "Your dreams, knowledge and wisdom, kept and growing.",
   "url": "https://www.gojourney.be/living-your-dream.html"
  },
  {
   "name": "Holistic Literacy",
   "line": "For living, learning, working and leading your own life.",
   "url": "https://journal.gojourney.be/literacy/"
  },
  {
   "name": "Spelling for Living",
   "line": "Walk through the dictionary from A to Z in a year.",
   "url": "https://journal.gojourney.be/spell/"
  },
  {
   "name": "Womb Time",
   "line": "Parents creating a safe, quiet space to love self, family, and baby while preparing for birth.",
   "url": "https://wombtime.gojourney.be/"
  },
  {
   "name": "Into Tech",
   "line": "Find your lane in tech, understand the job, and walk out with a real plan.",
   "url": "https://www.gojourney.be/into-tech.html"
  }
 ],
 "printables": [
  {
   "name": "Discover & Declare Your Dream",
   "line": "A booklet to discover who you are, name your dream and declare it."
  },
  {
   "name": "Living Your Dream Coloring Book",
   "line": "A coloring book for all generations."
  },
  {
   "name": "Your Dream Declaration",
   "line": "One page to name your dream and sign your vow to start living it."
  },
  {
   "name": "Kids' Dream Declaration, K-12",
   "line": "For students with a grown-up beside them."
  }
 ]
});
const li=({name,line,url})=>{const e=document.createElement(url?'a':'div'),b=document.createElement('b'),p=document.createElement('span');b.textContent=name;p.textContent=line;e.append(b,p);
  if(url){e.href=url;e.target='_blank';e.rel='noopener';const u=document.createElement('small');u.textContent=url.replace(/^https:\/\/(www\.)?|\/$/g,'');e.append(u)}return e};
function setLang(l){lang=NAMES[l]?l:'en';const root=document.documentElement;root.lang=lang;root.dir=WORDS[lang]?.dir||'ltr';
  for(const [e,a,t] of UNITS)if(a)e.setAttribute(a,_(t));else if(WORDS&&_(t)!==e.innerHTML)e.innerHTML=_(t);
  // One button for each other language, in that language's own name.
  for(const box of document.querySelectorAll('.langs'))box.replaceChildren(...Object.entries(NAMES).filter(([k])=>k!==lang).map(([k,n])=>{const b=mk('button','',n);b.type='button';b.lang=k;
    b.onclick=()=>{ls.set('ily-lang',k);setLang(k);draw(false);box.firstElementChild.focus()};return b}));
  if(!/Android|iPhone|iPad|Mobi/.test(navigator.userAgent))$('how').textContent=_('After you copy, open your email or messages, right-click in the writing box, and choose Paste.');
  $('p-rel').replaceChildren(new Option(_('Choose one'),''),...RELS.map(k=>new Option(P[k].label,k)));
  $('t-land').replaceChildren(new Option(_('Choose one'),''),new Option(placeName('US'),'US'),...Object.keys(MAP.countries).filter(k=>k!=='US').map(k=>[placeName(k),k]).sort((a,b)=>a[0].localeCompare(b[0],lang)).map(([n,k])=>new Option(n,k)));
  $('fapps').replaceChildren(...FAMILY.apps.map(li));$('fprints').replaceChildren(...FAMILY.printables.map(li));
  $('stamps').innerHTML=Object.entries(P).map(([k,p])=>`<button class="pick" type="button" data-k="${k}"><span class="stamp">${p.art}<b style="--n:${Math.max(...p.label.split(' ').map(w=>w.length))}">${p.label}</b></span></button>`).join('');
  size()}
$('stamps').onclick=e=>{const b=e.target.closest('[data-k]');if(b)location.hash=b.dataset.k};
$('size').onclick=()=>{S.big=!S.big;if(!Vault.locked())save();ls.set('ily-big',S.big?'1':'0');size()};
function size(){document.documentElement.classList.toggle('big',S.big);$('size').textContent=S.big?_('Smaller words'):_('Bigger words')}
$('other').onclick=()=>{S.at[who]=(at()+1)%list().length;save();letter()};
$('change').onclick=()=>{if(editing)endEdit();else{
    if(at()<P[who].m.length){const t=body();(S.own[who]??=[]).push(t);S.at[who]=list().length-1}
    editing=true;$('edit').value=body()}
  letter();if(editing)$('edit').focus()};
$('edit').oninput=e=>{S.own[who][at()-P[who].m.length]=e.target.value;save()};
$('their').oninput=e=>{S.names[who]=e.target.value;save();letter();offerAdd()};
$('mine').oninput=e=>{S.me=e.target.value;save();letter()};
$('copy').onclick=async()=>{$('status').textContent=await copyText(full())?_('Copied. Now paste it into a message.'):_('Copy did not work. Select your words below and copy them.')};
$('share').onclick=async()=>{try{await navigator.share({text:full()})}catch(e){if(e.name!=='AbortError')$('copy').click()}};
for(const b of document.querySelectorAll('.told'))b.onclick=()=>{S.log.push(pid?{who,t:Date.now(),pid}:{who,t:Date.now()});save();location.hash=go('done')};
// Passcode and saved copies. The scrambling itself is in vault.js.
const see=(box,...f)=>{$(box).onchange=()=>{for(const i of f)$(i).type=$(box).checked?'text':'password'}};
see('l-see','l-word');see('c-see','c-now','c-new','c-two');see('o-see','o-word');
const hush=(...f)=>{for(const i of f){$(i).value='';if(i.includes('-see')||i==='c-done')$(i).checked=false;else if($(i).type==='text')$(i).type='password'}};
const alarm=on=>{$('alarm').hidden=!on;$('alarmt').textContent=on?_('Your last words are not saved yet. {0} has no room, or is not letting this app save. Copy them somewhere safe before you close the app.',Here()):''};
Vault.onfail=()=>alarm(true);Vault.onsaved=()=>alarm(false);$('alarmb').onclick=()=>Vault.flush();
// Takes every private word off the page and out of memory.
function wipe(){S=fresh();lastT=null;pid=gid=gp=who=flash='';editing=false;Y={};pad={h:900,s:[]};live=null;want=null;newPass='';found=null;byCode=false;
  for(const e of document.querySelectorAll('main input,main textarea,main select'))if(e.type==='checkbox')e.checked=false;else if(e.type==='file')e.value='';else{e.value='';e.defaultValue=''}
  for(const i of ['words','final','loud','forwho','letters','gbody','gdate','gwhen','gbook','gchips','sfor','sreach','qnote','gink','pad','blist','bnote','gnote','phead','picklist','addname','ychips','yrows','yfields','mythought','rphonet','rmailt','call','tally','count','ccode'])$(i).replaceChildren();
  late='';for(const i of ['sms','mail','call','msend','ssms','smail'])$(i).removeAttribute('href');$('mcopy').onclick=null}
let lwhy='';
const toCover=()=>{try{if(location.hash)history.replaceState(null,'','#')}catch(e){location.hash=''}route(true)};
async function lockNow(why){if(!Vault.on()||Vault.locked())return;$('v-'+view).hidden=true;
  if(!await Vault.lock()){draw();return}
  wipe();lwhy=why||'';lmode='pass';alarm(false);toCover()}
let lmode='pass',byCode=false;
function drawLock(){$('llabel').textContent=lmode==='code'?_('Recovery code'):_('Passcode');$('lswap').textContent=lmode==='code'?_('Use my passcode'):_('Use my recovery code');
  $('lnote').textContent=lwhy?_(lwhy):'';$('losure').hidden=true;$('lcnote').textContent=''}
$('lswap').onclick=()=>{lmode=lmode==='code'?'pass':'code';lwhy='';hush('l-word','l-see');drawLock();$('l-word').focus()};
$('lform').onsubmit=async e=>{e.preventDefault();const word=$('l-word').value;if(!word){$('lnote').textContent=_('Please type it in first.');flag($('l-word'),'lnote');$('l-word').focus();return}
  $('lgo').disabled=true;$('lnote').textContent=_('Opening…');const how=lmode,r=await Vault.unlock(word,how);$('lgo').disabled=false;
  if(r!=='ok'){$('lnote').textContent=r==='broken'?_('What is kept here could not be read. Nothing was erased. If you have a saved copy, save the locked copy below, start over, and load yours.'):how==='code'?_('That code did not fit. Please check each letter and number.'):_('That passcode did not fit. Please try again.');flag($('l-word'),'lnote');$('l-word').focus();return}
  lwhy='';hush('l-word','l-see');seen=Date.now();load();size();
  if(how==='code'){byCode=true;cmode='change'}
  const h=how==='code'?'#passcode':location.hash.length>1?location.hash:paid()?'#home':'#';if(location.hash!==h&&h!=='#')location.hash=h;else route(true);refresh()};
const today=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')};
const fail=e=>e?.code==='declined'?_('Nothing was saved. You can try again when you are ready.'):_('The copy was not saved. You can try again.');
$('lcopy').onclick=async()=>{const f=`i-love-you-vault-locked-${today()}.json`;try{await files.save({filename:f,data:Vault.copyLocked()});$('lcnote').textContent=_('Look for {0} in your downloads.',f)}catch(e){$('lcnote').textContent=fail(e)}};
$('lover').onclick=()=>{$('losure').hidden=false;$('lono').focus()};$('lono').onclick=()=>{$('losure').hidden=true;$('lover').focus()};
$('loyes').onclick=()=>{Vault.erase();wipe();toCover()};
// Locks by itself: 5 minutes out of sight, or 15 minutes without a touch.
let seen=Date.now(),hid=0;for(const n of ['pointerdown','keydown','scroll','input'])addEventListener(n,()=>{seen=Date.now()},{passive:true,capture:true});
const due=()=>hid?Date.now()-hid>3e5:Date.now()-seen>9e5,AUTO='The app locked itself to keep your words private.';
document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();return}const d=due();hid=0;if(d)lockNow(AUTO);seen=Date.now()});
setInterval(()=>{if(due())lockNow(AUTO)},15000);
Vault.onchange=w=>{if(w==='locked'){wipe();route(true)}else if(w==='off'){load();route(true)}else if(w==='gone'){load();route(false)}else if(!Vault.locked()){load();refresh()}};

// The passcode page. cmode: '' (buttons, or the first form when off), 'change' or 'off'.
let cmode='',newPass='',newRec='',cflash='';
function drawCode(){const on=Vault.on(),off=cmode==='off';if(!on)cmode='';
  $('cstate').textContent=!Vault.able?_('This browser cannot keep a passcode. Your letters are still kept on {0} only.',here()):cflash||(on?_('Your passcode is on.'):_('Your passcode is off.'));cflash='';
  $('con').hidden=!on||!!cmode;$('cform').hidden=!Vault.able||(on&&!cmode);$('crec').hidden=true;newPass='';newRec='';$('ccode').textContent='';
  $('chead').textContent=!on?_('Turn on a passcode'):off?_('Turn off the passcode'):_('Change my passcode');
  $('cnowbox').hidden=!on||(byCode&&!off);$('cnewbox').hidden=off;$('cgo').textContent=off?_('Turn it off'):_('Next');$('ccancel').hidden=!on;
  hush('c-now','c-new','c-two','c-see','c-done');$('cnote').textContent=on&&byCode&&cmode==='change'?_('You opened the app with your recovery code. Please choose a new passcode now.'):''}
$('clock').onclick=$('hlock').onclick=()=>lockNow();
$('cchange').onclick=()=>{cmode='change';drawCode();$(byCode?'c-new':'c-now').focus()};$('coff').onclick=()=>{cmode='off';drawCode();$('c-now').focus()};
$('ccancel').onclick=()=>{cmode='';drawCode();$('cchange').focus()};
const easy=p=>/^(.)\1*$/u.test(p)||'01234567890'.includes(p)||'09876543210'.includes(p)||/^(passcode|password|iloveyou|qwerty)\d*$/i.test(p.replace(/\s/g,''));
$('cform').onsubmit=async e=>{e.preventDefault();const on=Vault.on(),bad=(f,t)=>{$('cnote').textContent=t;flag($(f),'cnote');$(f).focus()};
  const need=!$('cnowbox').hidden,p=$('c-new').value;
  if(need&&!$('c-now').value)return bad('c-now',_('Please type your passcode now.'));
  if(cmode!=='off'){if([...p].length<6)return bad('c-new',_('Please use at least 6 letters or numbers.'));if(easy(p))return bad('c-new',_('That one is too easy to guess. Please choose another.'));
    if(p!==$('c-two').value)return bad('c-two',_('The two do not match. Please type it again.'))}
  $('cgo').disabled=true;$('cnote').textContent=_('One moment…');
  try{if(need&&!await Vault.check($('c-now').value))return bad('c-now',_('That passcode did not fit. Please try again.'));
    if(cmode==='off'){const r=await Vault.turnOff();if(r!=='ok'){$('cnote').textContent=r==='room'?_('There is not enough room on {0} to turn it off. Your passcode is still on, and nothing was lost.',here()):_('That did not work. Nothing was changed. Please try again.');return}
      cmode='';byCode=false;drawCode();$('cstate').textContent=_('Your passcode is off. Anyone who opens this app on {0} can read what is here.',here());return}
    if(view!=='code')return;
    newPass=p;newRec=Vault.newCode();$('ccode').textContent=newRec;$('cform').hidden=true;$('crec').hidden=false;$('crnote').textContent='';$('c-done').checked=false;$('cyes').textContent=on?_('Use my new passcode'):_('Turn on the passcode');$('cnote').textContent='';$('crhead').focus()}
  finally{$('cgo').disabled=false}};
$('ccopy').onclick=async()=>{$('crnote').textContent=await copyText(newRec)?_('Copied. Paste it somewhere private, away from this device.'):_('Copy did not work. Please write it down.')};
$('cno').onclick=()=>{cmode='';drawCode();$('cstate').textContent=_('Nothing was changed.')+' '+$('cstate').textContent};
$('cyes').onclick=async()=>{if(!$('c-done').checked){$('crnote').textContent=_('Please write down the code and check the box first.');flag($('c-done'),'crnote');$('c-done').focus();return}
  const on=Vault.on(),pass=newPass,rec=newRec;$('cyes').disabled=$('cno').disabled=true;$('crnote').textContent=_('One moment…');
  const r=await(on?Vault.change(pass,rec):Vault.turnOn(pass,rec)).catch(()=>'no');$('cyes').disabled=$('cno').disabled=false;
  if(r!=='ok'){$('crnote').textContent=r==='room'?_('There is not enough room on {0} for this. Nothing was changed, and nothing was lost.',here()):_('That did not work. Nothing was changed. Please try again.');return}
  cmode='';byCode=false;cflash=on?_('Your new passcode is on. Your old passcode and old recovery code no longer open this app.'):_('Your passcode is on. You will need it each time you open the app.');
  if(view==='code'){drawCode();scrollTo(0,0);$('v-code').querySelector('h1').focus({preventScroll:true})}};

// Saved copies.
const drawSave=()=>{const on=Vault.on();$('csave').hidden=!paid();$('csgo').hidden=!files;
  $('cslock').textContent=!files?_('This page cannot save a file here. Open it in a browser or on a computer.'):on?_('This file opens only with the passcode or recovery code you have today.'):_('You have no passcode, so anyone who opens this file can read it.');
  $('cslast').textContent=S.saved?_('Last copy saved: {0}',day(S.saved)):'';$('csnote').textContent=''};
function drawCopy(){drawSave();
  want=null;found=null;omode='pass';$('oform').hidden=$('oafter').hidden=true;$('onote').textContent='';hush('o-word','o-see')}
$('csgo').onclick=async()=>{const f=`i-love-you-vault-copy-${today()}.json`;$('csgo').disabled=true;
  try{if(!await sure())throw 0;await files.save({filename:f,data:await Vault.copyOut()});S.saved=Date.now();save();$('csnote').textContent=_('Look for {0} in your downloads, then move it somewhere private.',f);$('cslast').textContent=''}catch(e){$('csnote').textContent=fail(e)}$('csgo').disabled=false};
let want=null,found=null,omode='pass';
const say=t=>{$('onote').textContent=t;$('onote').scrollIntoView({block:'center'})};
$('cpick').onclick=()=>$('cfile').click();
$('cfile').onchange=async()=>{const f=$('cfile').files[0];if(!f)return;want=null;$('oform').hidden=$('oafter').hidden=true;
  let r=null;try{if(f.size<4e7)r=Vault.copyIn(await f.text())}catch(e){}$('cfile').value='';
  if(!r)return say(_('This is not a saved copy from I Love You Vault, or it is damaged. Nothing was changed. Look for a file whose name starts with i-love-you-vault.'));
  if(r.need){want=r.need;omode='pass';$('onote').textContent='';drawWant();$('oform').hidden=false;$('o-word').focus();return}
  await bringIn(r.data)};
function drawWant(){$('olabel').textContent=omode==='code'?_('Recovery code from when you saved it'):_('Passcode from when you saved it');$('oswap').textContent=omode==='code'?_('Use my passcode'):_('Use my recovery code')}
$('oswap').onclick=()=>{omode=omode==='code'?'pass':'code';hush('o-word','o-see');$('onote').textContent='';drawWant();$('o-word').focus()};
$('oform').onsubmit=async e=>{e.preventDefault();const w=$('o-word').value;if(!w||!want)return say(_('Please type it in first.'));
  $('ogo').disabled=true;$('onote').textContent=_('Opening…');const d=await Vault.copyOpen(want,w,omode);$('ogo').disabled=false;
  if(!d){$('onote').textContent=omode==='code'?_('That code did not fit. Please check each letter and number.'):_('That passcode did not fit. Please try again.');flag($('o-word'),'onote');$('o-word').focus();return}
  want=null;hush('o-word','o-see');$('oform').hidden=true;await bringIn(d)};

// What a saved copy would add here. A file can come from anywhere, so every part is checked before it is used.
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},json=t=>{try{return JSON.parse(t)}catch(e){return null}},words=(v,n=500000)=>typeof v==='string'?v.slice(0,n):'';
const okId=i=>/^[a-z0-9]{1,40}$/.test(i||''),when=t=>Number.isFinite(t)&&t>0&&t<8e15?t:Date.now();
const okInk=k=>{k=obj(k);return Number.isFinite(k.h)&&k.h>=100&&k.h<=9000&&Array.isArray(k.s)&&k.s.length&&k.s.every(a=>Array.isArray(a)&&a.length>2&&a.length%2&&a.every(Number.isFinite))?{h:k.h,s:k.s}:null};
const toOk=v=>{const to=words(v.to,80).trim(),p=v.pid;return {...(to?{to}:{}),...(p==='self'||(to&&typeof p==='string'&&okId(p))?{pid:p}:{})}};
function plan(data){const puts=new Map(),n={letters:0,names:0,glory:0,more:0,bad:0},has=k=>puts.has(k)||ls.get(k)!==null,put=(k,v)=>puts.set(k,JSON.stringify(v));
  const mine=Object.fromEntries(EVERY.map(b=>[b.k,allOf(b)])),book=people(),same=(a,b)=>a.text===b.text&&(a.to||'')===(b.to||'')&&(a.pid==='self')===(b.pid==='self')&&JSON.stringify(a.ink||0)===JSON.stringify(b.ink||0);
  for(const [k0,t] of Object.entries(obj(data))){const [kind,a,b,x]=k0.replace(/^ily(prev)?-/,'').split(':'),v=obj(json(t));
    if(kind==='letter'&&Object.hasOwn(BOX,a)&&okId(b)&&x===undefined){const ink=v.ink?okInk(v.ink):null,l={t:when(v.t),text:words(v.text),...(ink?{ink}:{}),...(a==='love'?toOk(v):{})};
      if((v.ink&&!ink)||(!ink&&!l.text.trim())){n.bad++;continue}
      if(mine[a].some(m=>m.t===l.t&&same(m,l)))continue;
      const id=has(key(BOX[a],b))?newId():b;put(key(BOX[a],id),l);mine[a].push(l);n.letters++}
    else if(kind==='person'&&okId(a)&&b===undefined){const p={name:words(v.name,200).trim(),rel:v.rel,email:words(v.email,200),phone:words(v.phone,60)};
      if(!p.name||!RELS.includes(p.rel)){n.bad++;continue}
      if(book.some(m=>m.name===p.name&&m.rel===p.rel&&(m.email||'')===p.email&&(m.phone||'')===p.phone))continue;
      const old=getP(a);if(old&&old.name===p.name){const q={name:old.name,rel:old.rel,email:old.email||p.email,phone:old.phone||p.phone};if(q.email!==(old.email||'')||q.phone!==(old.phone||'')){put(pk(a),q);n.names++}continue}
      put(pk(has(pk(a))?newId():a),p);book.push(p);n.names++}
    else if(kind==='glory'&&Object.hasOwn(G,a)&&b===undefined){const g=G[a],y=getY(a);let hit=false;
      for(const [id] of g.f||[]){const w=words(v[id]);if(w.trim()&&!(y[id]||'').trim()){y[id]=w;hit=true}}
      if(g.rows&&Array.isArray(v.rows)){y.rows=(y.rows||[]).filter(full1);const sig=o=>JSON.stringify(g.rows.f.map(([id])=>o[id]||''));
        for(const q of v.rows.slice(0,500)){const o={};for(const [id] of g.rows.f){const w=words(obj(q)[id]);if(w)o[id]=w}if(full1(o)&&!y.rows.some(m=>sig(m)===sig(o))){y.rows.push(o);hit=true}}}
      if(hit){put(yk(a),y);n.glory++}}
    else if(kind==='pad'&&Object.hasOwn(BOX,a)&&(b==='new'||okId(b))&&x===undefined){const ink=okInk(v),k=`ily-pad:${a}:${b}`;if(ink&&!has(k)){put(k,ink);n.more++}}
    else if(kind==='thought'&&a===undefined){const w=words(v.text,600),pl=words(v.place,10);if(w.trim()&&!getT()){put('ily-thought',{text:w,name:words(v.name,40),share:v.share===true,place:pl==='US'||Object.hasOwn(MAP.countries,pl)||(/^US-/.test(pl)&&Object.hasOwn(MAP.states,pl.slice(3)))?pl:''});n.more++}}
    else if(kind==='v1'&&a===undefined){const q=JSON.parse(JSON.stringify(S));let hit=false;
      if(words(v.me,200)&&!q.me){q.me=words(v.me,200);hit=true}
      for(const w of Object.keys(P)){const nm=words(obj(v.names)[w],200);if(nm&&!q.names[w]){q.names[w]=nm;hit=true}
        const own=obj(v.own)[w],add=(Array.isArray(own)?own:[]).map(t=>words(t)).filter(t=>t.trim()&&!(q.own[w]||[]).includes(t));
        if(add.length){if(!q.own[w]?.length&&Number.isInteger(obj(v.at)[w])&&v.at[w]>=0)q.at[w]=v.at[w];q.own[w]=[...(q.own[w]||[]),...add];hit=true}}
      for(const D of ['drafts','edrafts','ldrafts'])for(const [id,t] of Object.entries(obj(v[D])))if((id==='new'||okId(id))&&words(t).trim()&&!(q[D][id]||'').trim()){q[D][id]=words(t);if(D==='ldrafts')q.lto[id]={to:'',pid:'',...toOk(obj(obj(v.lto)[id]))};hit=true}
      const seenLog=new Set(q.log.map(l=>l.t+l.who));for(const l of (Array.isArray(v.log)?v.log:[]).slice(-5000)){const o=obj(l);if(Object.hasOwn(P,o.who)&&Number.isFinite(o.t)&&!seenLog.has(o.t+o.who)){q.log.push({who:o.who,t:o.t,...(okId(o.pid)?{pid:o.pid}:{})});hit=true}}
      if(hit){q.log.sort((a,z)=>a.t-z.t);put(K,q);n.more++}}}
  return {puts,n}}
// All of it, or none of it.
async function putAll(puts){const was=[...puts.keys()].map(k=>[k,ls.get(k)]);let ok=true;
  for(const [k,v] of puts)if(!ls.set(k,v)){ok=false;break}
  if(ok)ok=await sure();
  if(!ok){for(const [k,v] of was)v===null?ls.del(k):ls.set(k,v);await sure()}
  return ok}
async function bringIn(data){let r;try{r=plan(data)}catch(e){return say(_('This is not a saved copy from I Love You Vault, or it is damaged. Nothing was changed. Look for a file whose name starts with i-love-you-vault.'))}
  const {puts,n}=r;if(puts.size&&!await putAll(puts)){alarm(false);return say(_('There is not enough room on {0} for this copy. Nothing was changed.',here()))}
  if(puts.size)load();
  const out=[n.letters&&_('Letters added: {0}.',n.letters),n.names&&_('Names added or filled in: {0}.',n.names),n.glory&&_('Glory pages added to: {0}.',n.glory),n.more&&_('Your own words and notes were added too.'),n.bad&&_('Parts that could not be read and were left out: {0}.',n.bad)].filter(Boolean);
  const open=paid();$('csave').hidden=!open;$('oafter').hidden=false;$('oopen').href=open?'#home':'#thought';$('opass').hidden=Vault.on()||!Vault.able||!open;refresh();
  say((puts.size?_('Your copy is loaded.'):_('Everything in this copy is already here.'))+(out.length?' '+out.join(' '):''))}

addEventListener('hashchange',()=>route(true));
// Adding to the home screen: a button where the browser offers one, steps everywhere else, nothing once it is installed.
const each=(q,f)=>document.querySelectorAll(q).forEach(f);let ask=null;
if(matchMedia('(display-mode:standalone)').matches||navigator.standalone)each('.inst',e=>{e.hidden=true});
if(/Android/.test(navigator.userAgent))each('.ii',e=>{e.hidden=true});if(/iPhone/.test(navigator.userAgent))each('.ia',e=>{e.hidden=true});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;each('.instb',b=>{b.hidden=false});each('.ia',x=>{x.hidden=true})});
addEventListener('appinstalled',()=>each('.inst',e=>{e.hidden=true}));
each('.instb',b=>{b.onclick=async()=>{if(!ask)return;ask.prompt();await ask.userChoice;ask=null;each('.instb',x=>{x.hidden=true});each('.ia',x=>{x.hidden=false})}});
const start=d=>{load();
  if(d&&d.S)Object.assign(S,d.S);setLang(ls.get('ily-lang')||(navigator.language||'en').slice(0,2).toLowerCase());route(false);connect()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S:{big:S.big}})); // never hand letters, names or contact details to the host
if(hot?.ready)hot.ready(start);else start();
}
