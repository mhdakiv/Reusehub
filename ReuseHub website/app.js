const $=i=>document.getElementById(i),v=i=>$(i).value.trim();
const esc=t=>{const d=document.createElement("div");d.textContent=t==null?"":t;return d.innerHTML};
const toast=m=>{const t=$("toast");if(!t)return;t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),3000)};
const lsg=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lss=(k,x)=>{try{x==null?localStorage.removeItem(k):localStorage.setItem(k,x)}catch(e){}};
const CATS=[["Books & Notes","📖"],["Notes","📝"],["Stationery","✏️"],["Electronics & Accessories","🎧"],["Hostel Essentials","🛏️"],["Furniture & Decor","🪑"],["Clothing & Bags","🎒"],["Sports & Fitness","🏏"],["Cycles & Transport","🚲"]];
const IMG={book:"images/book.jpg",calc:"images/calc.jpg"};

/* YOUR UPI DETAILS FOR 10% COMMISSION COLLECTION */
const PLATFORM_UPI = "yourname@upi";       // <-- Replace with your real UPI ID (e.g. name@okaxis / name@ybl)
const PLATFORM_NAME = "ReuseHub Campus";

/* EmailJS init */
try{
  if(window.emailjs&&window.EMAILJS_CONFIG) emailjs.init({publicKey:EMAILJS_CONFIG.PUBLIC_KEY});
  else console.error("EmailJS or config.js not loaded");
}catch(e){console.error(e)}

var ART={
"Books & Notes":'<svg viewBox="0 0 200 150" xmlns="http://w3.org"><rect width="200" height="150" fill="#dcebd3"/><rect x="38" y="92" width="124" height="22" rx="3" fill="#2f6b45"/><rect x="46" y="70" width="108" height="22" rx="3" fill="#c98a2b"/><rect x="54" y="48" width="92" height="22" rx="3" fill="#3f86a6"/><rect x="62" y="56" width="50" height="5" rx="2" fill="#fff" opacity=".7"/><rect x="54" y="78" width="60" height="5" rx="2" fill="#fff" opacity=".7"/><rect x="46" y="100" width="70" height="5" rx="2" fill="#fff" opacity=".7"/></svg>',
"Stationery":'<svg viewBox="0 0 200 150" xmlns="http://w3.org"><rect width="200" height="150" fill="#f6ecc9"/><g transform="rotate(-25 100 75)"><rect x="40" y="62" width="110" height="16" rx="3" fill="#f2b632"/><polygon points="150,62 170,70 150,78" fill="#f1d3a1"/><polygon points="164,67 170,70 164,73" fill="#333"/><rect x="34" y="62" width="10" height="16" rx="2" fill="#d9677a"/></g><g transform="rotate(20 100 75)"><rect x="50" y="88" width="100" height="14" rx="7" fill="#2f6b45"/><rect x="50" y="88" width="24" height="14" rx="7" fill="#1c3a28"/></g><rect x="120" y="38" width="38" height="22" rx="5" fill="#e86f9a" opacity=".85"/></svg>',
"Electronics & Accessories":'<svg viewBox="0 0 200 150" xmlns="http://w3.org"><rect width="200" height="150" fill="#d6e7ee"/><path d="M48 90 V72 a52 52 0 0 1 104 0 V90" fill="none" stroke="#1c3a28" stroke-width="9" stroke-linecap="round"/><rect x="38" y="84" width="26" height="40" rx="10" fill="#2f6b45"/><rect x="136" y="84" width="26" height="40" rx="10" fill="#2f6b45"/><rect x="44" y="92" width="8" height="24" rx="4" fill="#9fd3b0"/><rect x="148" y="92" width="8" height="24" rx="4" fill="#9fd3b0"/></svg>',
"Hostel Essentials":'<svg viewBox="0 0 200 150" xmlns="http://w3.org"><rect width="200" height="150" fill="#f5e6c8"/><circle cx="100" cy="70" r="46" fill="#fff3b0" opacity=".6"/><polygon points="68,66 132,66 118,30 82,30" fill="#e9a23b"/><rect x="97" y="66" width="6" height="42" fill="#1c3a28"/><ellipse cx="100" cy="114" rx="30" ry="8" fill="#1c3a28"/></svg>'};

const art=c=>ART[c]||'<div class="emo">'+((CATS.find(x=>x[0]===c)||[0,"📦"])[1])+'</div>';
let db=null,items=[],me=null,cart=[],cat="All",view="home",pnd=null,spend="",resendTimer=null;
const gone=x=>x.status==="sold"||x.status==="taken"||x.req===true;
const mode=x=>x.mode||x.type||"Donate",pr=x=>mode(x)==="Sale"?(+x.price||0):0;
const ptxt=x=>mode(x)==="Sale"?"₹"+pr(x):mode(x)==="Exchange"?"Exchange":"Free";
const dg=n=>{const d=String(n||"").replace(/\D/g,"");return d.length===10?"91"+d:d};
const hash=async(pw,salt)=>{const e=new TextEncoder(),k=await crypto.subtle.importKey("raw",e.encode(pw),"PBKDF2",false,["deriveBits"]);const b=await crypto.subtle.deriveBits({name:"PBKDF2",salt:e.encode(salt),iterations:100000,hash:"SHA-256"},k,256);return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,"0")).join("")};
const msg=t=>{$("amsg").textContent=t||""};

/* ---------- auth ---------- */
const atab=n=>{$("fLogin").hidden=n!=="l";$("fSign").hidden=n!=="s";$("fOtp").hidden=n!=="o";$("tL").classList.toggle("on",n==="l");$("tS").classList.toggle("on",n==="s");msg()};
$("tL").onclick=()=>atab("l");$("tS").onclick=()=>atab("s");
const showAuth=()=>{$("app").hidden=true;$("auth").hidden=false;$("conn").textContent="";atab("l")};

$("fLogin").onsubmit=e=>{if(e&&e.preventDefault)e.preventDefault();const em=v("lE").toLowerCase();
  if(!db){msg("Not connected to the database yet. Please wait a moment or refresh.");return}
  msg("Logging in…");
  db.doc("users/"+em).get().then(s=>{const u=s.data();if(!u){msg("No account found for this email. Please create one.");return}
    return hash($("lP").value,u.salt).then(h=>{if(h!==u.pass){msg("Wrong email or password.");return}msg();login(Object.assign({},u))})})
  .catch(()=>msg("Could not log in. Please try again."))};

$("fSign").onsubmit=e=>{e.preventDefault();
  const u={name:v("sN"),email:v("sE").toLowerCase(),phone:v("sPh"),tower:v("sT"),address:""};
  db.doc("users/"+u.email).get().then(s=>{
    if(s.data()){msg("This email already has an account. Please log in.");return}
    pnd={u,pw:$("sP").value};sendOtp()
  }).catch(()=>msg("Something went wrong. Please try again."))};

const sendOtp=async()=>{
  if(!pnd)return;
  if(!window.emailjs||!window.EMAILJS_CONFIG){msg("Email service not loaded. Check that the EmailJS script and config.js are included before app.js.");return}
  const btn=$("oRe");
  const otp=String(Math.floor(100000+Math.random()*900000));
  pnd.otpHash=await hash(otp,pnd.u.email);
  pnd.exp=Date.now()+300000;
  $("otpT").textContent="Enter the 6-digit code sent to "+pnd.u.email+". It expires in 5 minutes.";
  $("otpD").textContent="Sending code…";
  atab("o");$("oC").value="";
  btn.disabled=true;
  try{
    await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      {
        to_email:pnd.u.email,
        email:pnd.u.email,
        to_name:pnd.u.name,
        name:pnd.u.name,
        app_name:"ReuseHub",
        otp:otp,
        passcode:otp,
        expires:"5 minutes"
      },
      {publicKey:EMAILJS_CONFIG.PUBLIC_KEY}
    );
    $("otpD").textContent="✅ Code sent! Check your inbox (and the spam folder).";
    $("oC").focus();
  }catch(err){
    console.error("EmailJS error:",err);
    const why=(err&&(err.text||err.message))||"unknown error";
    $("otpD").textContent="";
    msg("Could not send the email: "+why);
  }
  let s=30;clearInterval(resendTimer);
  resendTimer=setInterval(()=>{s--;if(s<=0){clearInterval(resendTimer);btn.disabled=false;btn.textContent="Send a new code"}else btn.textContent="Send a new code ("+s+"s)"},1000);
};
$("oRe").onclick=sendOtp;

const doVerify=async e=>{if(e&&e.preventDefault)e.preventDefault();
  if(!pnd){msg("Your sign-up session was lost. Please fill the form again.");atab("s");return}
  const code=($("oC").value||"").replace(/\D/g,"");
  if(code.length!==6){msg("Enter the 6-digit code.");return}
  if(Date.now()>pnd.exp){msg("That code has expired. Send a new one.");return}
  if(await hash(code,pnd.u.email)!==pnd.otpHash){msg("Incorrect code. Please check and try again.");return}
  if(!db){msg("Database not ready. Please try again.");return}
  $("oV").disabled=true;
  const salt=String(Math.random()).slice(2)+Date.now();
  hash(pnd.pw,salt).then(h=>{
    const u=Object.assign({},pnd.u,{salt,pass:h,verified:true,createdAt:Date.now()});
    return db.doc("users/"+u.email).set(u).then(()=>{pnd=null;$("fSign").reset();$("fOtp").reset();$("oV").disabled=false;login(u)})
  }).catch(()=>{$("oV").disabled=false;msg("Could not create the account. Please try again.")})};
$("fOtp").onsubmit=doVerify;$("oV").onclick=doVerify;
$("oC").oninput=()=>{$("oC").value=$("oC").value.replace(/\D/g,"").slice(0,6)};

const login=u=>{me=u;lss("rh_user",u.email);$("auth").hidden=true;$("app").hidden=false;$("av").textContent=(u.name||"?")[0].toUpperCase();cart=[];
  db.doc("carts/"+u.email).get().then(s=>{const d=s.data();cart=((d&&d.ids)||[]).slice();prune();render()}).catch(()=>{});
  if(innerWidth<821)$("fd").open=false;render();route()};
$("out").onclick=()=>{lss("rh_user");me=null;cart=[];location.hash="home";showAuth()};

/* ---------- cart ---------- */
const saveCart=()=>{if(db&&me)db.doc("carts/"+me.email).set({ids:cart}).catch(()=>{})};
const prune=()=>{if(!items.length||!me)return;const n=cart.length;cart=cart.filter(id=>items.some(x=>x.id===id&&!gone(x)&&x.ownerEmail!==me.email));if(cart.length!==n)saveCart()};

/* ---------- listing ---------- */
const avail=()=>items.filter(x=>!gone(x));
const imgH=x=>x.img?'<img src="'+(IMG[x.img]||x.img)+'" alt="'+esc(x.name)+'">':art(x.cat);
const thH=x=>'<div class="th'+(x.img?' photo':'')+'">'+imgH(x)+'</div>';
const checked=c=>[...document.querySelectorAll("."+c+":checked")].map(e=>e.value);
const filtered=()=>{
  const q=v("q").toLowerCase(),ms=checked("fm"),cs=checked("fc"),mn=$("pmin").value,mx=$("pmax").value,tw=v("ft").toLowerCase();
  let l=avail().filter(x=>(cat==="All"||x.cat===cat)&&(!q||(x.name+" "+x.cat+" "+(x.desc||"")+" "+(x.loc||"")).toLowerCase().includes(q))&&(!ms.length||ms.includes(mode(x)))&&(!cs.length||cs.includes(x.cond||"Good"))&&(mn===""||pr(x)>=+mn)&&(mx===""||pr(x)<=+mx)&&(!tw||(x.loc||"").toLowerCase().includes(tw)));
  const s=$("sort").value;if(s==="pa")l.sort((a,b)=>pr(a)-pr(b));if(s==="pd")l.sort((a,b)=>pr(b)-pr(a));return l};
const card=x=>{const own=me&&x.ownerEmail===me.email,inC=cart.includes(x.id),m=mode(x);