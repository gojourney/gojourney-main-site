// Storage for I Love You Vault, with an optional passcode. Loaded before app.js.
// Passcode off: every item has its own device key that starts with "ily-", as before.
// Passcode on: everything except the open keys below is held in memory and written, scrambled, to one key, "ily-locked".
// A random data key does the scrambling (AES-GCM). That key is kept twice, wrapped by the passcode and by a recovery code
// (PBKDF2-SHA-256). The passcode, the recovery code and the data key are never stored or sent.
const Vault=(()=>{
const PRE='ily-',LOCK='ily-locked',OPEN=new Set(['ily-lang','ily-big',LOCK]),N=600000;
const C=globalThis.crypto,able=!!(C&&C.subtle&&C.getRandomValues),te=new TextEncoder(),td=new TextDecoder();
const raw={get(k){try{return localStorage.getItem(k)}catch(e){return null}},
  set(k,v){try{localStorage.setItem(k,v);return localStorage.getItem(k)===v}catch(e){return false}},
  del(k){try{localStorage.removeItem(k);return true}catch(e){return false}},
  keys(){try{return Object.keys(localStorage)}catch(e){return []}}};
let mem=null,dek=null,meta=null,last=null,pend=new Map(),run=null,busy=false;
const self={able,onfail:()=>{},onsaved:()=>{},onchange:()=>{}};
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
const un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),rnd=n=>C.getRandomValues(new Uint8Array(n));
const kdf=async(word,salt,n)=>C.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:n},await C.subtle.importKey('raw',te.encode(word),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const enc=async(key,bytes)=>{const iv=rnd(12);return {iv:b64(iv),d:b64(new Uint8Array(await C.subtle.encrypt({name:'AES-GCM',iv},key,bytes)))}};
const dec=async(key,o)=>new Uint8Array(await C.subtle.decrypt({name:'AES-GCM',iv:un64(o.iv)},key,un64(o.d)));
const aes=bytes=>C.subtle.importKey('raw',bytes,'AES-GCM',false,['encrypt','decrypt']);
const wrap=async(word,bytes)=>{const s=rnd(16);return {s:b64(s),...await enc(await kdf(word,s,N),bytes)}};
const cleanPass=p=>String(p).normalize('NFKC');
// Recovery code: 20 letters and numbers with no look-alikes, so O is read as 0, and I or L as 1.
const AZ='0123456789ABCDEFGHJKMNPQRSTVWXYZ',newCode=()=>[...rnd(20)].map(x=>AZ[x&31]).join('').replace(/.{4}(?=.)/g,'$&-');
const cleanCode=c=>String(c).toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/[^0-9A-Z]/g,'');
const shape=b=>{const w=x=>x&&typeof x.s==='string'&&typeof x.iv==='string'&&typeof x.d==='string';
  return b&&b.v===1&&Number.isInteger(b.n)&&b.n>=100000&&b.n<=5000000&&w(b.p)&&w(b.r)&&typeof b.iv==='string'&&typeof b.d==='string'?b:null};
const parse=t=>{try{return shape(JSON.parse(t))}catch(e){return null}};
// The raw data key, from a passcode or a recovery code. Null when the words do not fit.
const openKey=async(b,word,how)=>{try{const w=how==='code'?b.r:b.p;return await dec(await kdf(how==='code'?cleanCode(word):cleanPass(word),un64(w.s),b.n),w)}catch(e){return null}};
const pack=async(key,m,obj)=>({...m,...await enc(key,te.encode(JSON.stringify(obj)))});
const unpack=async(key,b)=>JSON.parse(td.decode(await dec(key,b)));
const isMine=k=>k.startsWith(PRE)&&!OPEN.has(k),plainKeys=()=>raw.keys().filter(isMine);
const on=()=>!!mem||raw.get(LOCK)!==null,locked=()=>on()&&!mem;
function forget(){mem=null;dek=null;meta=null;last=null;pend=new Map()}

const handBack=()=>{const p=pend;forget();for(const [k,v] of p)v===null?raw.del(k):raw.set(k,v)};

// One write at a time. Each write starts from what the device holds now, so a second open tab is not overwritten.
async function write(){
  for(;;){if(!mem||!pend.size)return true;
    const was=raw.get(LOCK),batch=new Map(pend);let out;
    try{if(was===null){handBack();self.onchange('off');return true} // another tab turned the passcode off
      if(was!==last){const b=parse(was),o=await unpack(dek,b);meta={v:1,n:b.n,p:b.p,r:b.r};mem=new Map(Object.entries(o));for(const [k,v] of pend)v===null?mem.delete(k):mem.set(k,v)}
      out=JSON.stringify(await pack(dek,meta,Object.fromEntries(mem)))}catch(e){return false}
    if(!mem)return false;
    if(raw.get(LOCK)!==was)continue; // another tab wrote while this one was scrambling
    if(!raw.set(LOCK,out))return false;
    last=out;for(const [k,v] of batch)if(pend.get(k)===v)pend.delete(k)}}
const flush=()=>run||=write().then(ok=>{run=null;if(ok&&pend.size)return flush();ok?self.onsaved():self.onfail();return ok},()=>{run=null;self.onfail();return false});
const put=(k,v)=>{mem&&(v===null?mem.delete(k):mem.set(k,v));pend.set(k,v);flush()};

const ls={get(k){return OPEN.has(k)||!on()?raw.get(k):mem?mem.get(k)??null:null},
  set(k,v){if(OPEN.has(k)||!on())return raw.set(k,v);if(!mem||busy)return false;put(k,String(v));return true},
  del(k){if(OPEN.has(k)||!on())return raw.del(k);if(!mem||busy)return false;if(mem.has(k))put(k,null);return true},
  keys(){return on()?(mem?[...mem.keys()]:[]):raw.keys()}};

// Turn on. Nothing readable is taken away until the scrambled copy has been written and opened again as a test.
async function turnOn(pass,code){if(!able||on())return 'no';
  const keys=plainKeys(),data=Object.fromEntries(keys.map(k=>[k,raw.get(k)])),bytes=rnd(32),key=await aes(bytes);
  const m={v:1,n:N,p:await wrap(cleanPass(pass),bytes),r:await wrap(cleanCode(code),bytes)},out=JSON.stringify(await pack(key,m,data));
  const b=parse(out),k1=await openKey(b,pass,'pass'),k2=await openKey(b,code,'code');
  if(!k1||!k2||JSON.stringify(await unpack(await aes(k2),b))!==JSON.stringify(data))return 'no';
  if(on()||plainKeys().length!==keys.length||keys.some(k=>raw.get(k)!==data[k]))return 'again'; // changed in another tab meanwhile
  if(!raw.set(LOCK,out)){raw.del(LOCK);return 'room'}
  mem=new Map(Object.entries(data));dek=key;meta=m;last=out;pend=new Map();keys.forEach(raw.del);return 'ok'}
async function unlock(word,how){const t=raw.get(LOCK),b=parse(t);if(!b)return 'broken';
  const bytes=await openKey(b,word,how);if(!bytes)return 'wrong';
  const key=await aes(bytes);let o;try{o=await unpack(key,b)}catch(e){return 'broken'}
  if(raw.get(LOCK)!==t)return unlock(word,how);
  mem=new Map(Object.entries(o));dek=key;meta={v:1,n:b.n,p:b.p,r:b.r};last=t;pend=new Map();
  // Readable items left by an interrupted turn-on, or by another tab, go back under the passcode.
  const stray=plainKeys();for(const k of stray){const v=raw.get(k);if(!mem.has(k)||(k!=='ily-v1'&&mem.get(k)!==v)){mem.set(k,v);pend.set(k,v)}}
  if(stray.length&&(!pend.size||await flush()))stray.forEach(raw.del);
  return 'ok'}
const check=async pass=>{const b=parse(raw.get(LOCK));return !!b&&!!await openKey(b,pass,'pass')};
// A new passcode and a new recovery code, and a new data key with them.
async function change(pass,code){if(!mem||busy||!await flush())return 'no';busy=true;
  try{const was=raw.get(LOCK),bytes=rnd(32),key=await aes(bytes),m={v:1,n:N,p:await wrap(cleanPass(pass),bytes),r:await wrap(cleanCode(code),bytes)};
    const out=JSON.stringify(await pack(key,m,Object.fromEntries(mem))),b=parse(out);
    if(!await openKey(b,pass,'pass')||!await openKey(b,code,'code'))return 'no';
    if(!mem||raw.get(LOCK)!==was)return 'again';if(!raw.set(LOCK,out))return 'room';
    dek=key;meta=m;last=out;return 'ok'}finally{busy=false}}
async function turnOff(){if(!mem||busy||!await flush())return 'no';const done=[];
  for(const [k,v] of mem){if(!raw.set(k,v)){done.forEach(raw.del);raw.del(k);return 'room'}done.push(k)}
  raw.del(LOCK);forget();return 'ok'}
async function lock(){if(!mem)return true;if(pend.size&&!await flush())return false;forget();return true}
// Another tab turned the passcode on, off or changed it, or saved something.
addEventListener('storage',async e=>{if(e.key!==LOCK&&e.key!==null)return;
  if(raw.get(LOCK)===null){const was=!!mem;handBack();return self.onchange(was?'off':'gone')}
  if(!mem)return self.onchange('locked');
  const t=raw.get(LOCK);if(t===last||run)return;
  try{const b=parse(t),o=await unpack(dek,b);if(raw.get(LOCK)!==t||!mem)return;mem=new Map(Object.entries(o));for(const [k,v] of pend)v===null?mem.delete(k):mem.set(k,v);meta={v:1,n:b.n,p:b.p,r:b.r};last=t;self.onchange('')}
  catch(x){forget();self.onchange('locked')}});

// Saved copies. Names in the file leave out the "ily-" start.
const SKIP=/^ily-(where|gone:.*)$/,snapshot=()=>Object.fromEntries(ls.keys().filter(k=>isMine(k)&&!SKIP.test(k)).map(k=>[k.slice(PRE.length),ls.get(k)]));
async function copyOut(){const head={app:'i-love-you-vault',v:1,saved:new Date().toISOString()};
  return JSON.stringify(on()?{...head,locked:await pack(dek,meta,snapshot())}:{...head,data:snapshot()})}
// Returns {need:blob} when the file has a passcode, {data} when it can be read, or null when it is not one of our files.
function copyIn(text){let f;try{f=JSON.parse(text)}catch(e){return null}
  if(!f||f.app!=='i-love-you-vault'||f.v!==1)return null;
  if(f.locked)return shape(f.locked)?{need:f.locked}:null;
  return f.data&&typeof f.data==='object'&&!Array.isArray(f.data)?{data:f.data}:null}
// The scrambled blob itself, for someone who has lost both the passcode and the code but may find one later.
const copyLocked=()=>JSON.stringify({app:'i-love-you-vault',v:1,saved:new Date().toISOString(),locked:parse(raw.get(LOCK))});
const erase=()=>{raw.del(LOCK);forget()};
async function copyOpen(b,word,how){const bytes=await openKey(b,word,how);if(!bytes)return null;try{return await unpack(await aes(bytes),b)}catch(e){return null}}
return Object.assign(self,{ls,on,locked,turnOn,turnOff,unlock,check,change,lock,flush,newCode,copyOut,copyIn,copyOpen,copyLocked,erase,PRE,waiting:()=>pend.size>0})})();
