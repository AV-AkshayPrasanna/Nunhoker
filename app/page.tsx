// @ts-nocheck
/* eslint-disable */
"use client";
import { useEffect, useRef } from "react";

export default function Home() {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const $=id=>document.getElementById(id), MAX=12000;
    let N=4, busy=false, notes=0;
    try{notes=parseInt(localStorage.getItem("nh_notes")||"0")||0}catch(e){}
    $("notes").textContent="Notes · "+notes+" saved";

    /* ================= helpers ================= */
    function countTo(el,to,fmt,dur){
      const from=parseFloat(el.dataset.v||"0")||0;el.dataset.v=to;
      if(!dur){el.textContent=fmt(to);return}
      const t0=performance.now();
      (function s(n){const k=Math.min(1,(n-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)requestAnimationFrame(s)})(t0);
    }
    const fmtInt=v=>Math.round(v).toLocaleString();
    const fmtPct=v=>Math.round(v)+"%";
    function fmtMin(m){
      if(m<=0)return "0 min";
      if(m<1)return Math.max(1,Math.round(m*60))+" sec";
      if(m<10)return m.toFixed(1)+" min";
      if(m<60)return Math.round(m)+" min";
      return Math.floor(m/60)+"h "+Math.round(m%60)+"m";
    }

    /* ================= Nunhoker (the mascot): moods + side bubbles ================= */
    const stage=$("pipbox"),lean=$("lean"),eyes=$("eyes"),pipx=$("pip"),src=$("src"),bl=$("bl"),br=$("br"),stg=$("stage");
    const floats=[...document.querySelectorAll(".fl")];
    const TEXT={
      idle:"Hi! I’m Nunhoker. Paste something long and I’ll fold it down.",
      curious:"Ooh, what are we reading?",
      thinking:"Hmm, finding the sentences that matter…",
      happy:"Done! That’s the gist.",
      celebrating:"Yay! Nice one.",
      confused:"Hmm? I need a bit more to work with.",
      error:"Oops, something broke. Try again?",
      sleepy:"zzz… hover or click to wake me."
    };
    const ORDER=["idle","curious","thinking","happy","celebrating","confused","error","sleepy"];
    let mood="idle",moodTimer=0,typeTimer=0,bTimer=0,side=0,hoverFlag=false,lastActive=Date.now(),ci=0;

    function hideBubbles(){clearTimeout(bTimer);bl.classList.remove("show");br.classList.remove("show")}
    function bubble(text,keep){
      clearTimeout(bTimer);side=1-side;
      const on=side?br:bl,off=side?bl:br;
      off.classList.remove("show");
      on.textContent=text;on.classList.remove("show");void on.offsetWidth;on.classList.add("show");
      if(!keep)bTimer=setTimeout(()=>on.classList.remove("show"),Math.max(2800,text.length*75));
    }
    function baseMood(){return busy?"thinking":"idle"}
    function setMood(m,text,hold){
      clearTimeout(moodTimer);hoverFlag=false;
      const same=m===mood&&!text;
      mood=m;stage.dataset.mood=m;
      if(!same){
        if(text||m!=="idle")bubble(text||TEXT[m],m==="thinking"||m==="sleepy");
        else hideBubbles();
        if(m==="celebrating")confetti();
        if(m==="curious")lookAt(src);
      }
      if(hold)moodTimer=setTimeout(()=>setMood(baseMood()),hold);
    }
    function confetti(){
      const c=$("conf"),cols=["#1E40AF","#0F766E","#B91C1C","#FAF7F2","#181A1F"];
      for(let i=0;i<18;i++){const s=document.createElement("i");s.style.background=cols[i%5];
        const a=-Math.random()*Math.PI;
        s.style.setProperty("--dx",(Math.cos(a)*(60+Math.random()*90))+"px");
        s.style.setProperty("--dy",(Math.sin(a)*(70+Math.random()*80)+20)+"px");
        s.style.left="50%";s.style.top="38%";c.appendChild(s);setTimeout(()=>s.remove(),1100)}
    }
    function setEyes(dx,dy,k){
      eyes.style.setProperty("--ex",(dx*16*k)+"px");eyes.style.setProperty("--ey",(dy*10*k)+"px");
    }
    function lookAt(el){
      const r=el.getBoundingClientRect(),p=stage.getBoundingClientRect();
      const dx=r.left+r.width/2-(p.left+p.width/2),dy=r.top+40-(p.top+p.height/2),d=Math.hypot(dx,dy)||1;
      setEyes(dx/d,dy/d,1);
    }
    addEventListener("pointermove",e=>{
      lastActive=Date.now();
      const p=stage.getBoundingClientRect(),cx=p.left+p.width/2,cy=p.top+p.height/2-20,
            dx=e.clientX-cx,dy=e.clientY-cy,d=Math.hypot(dx,dy)||1,k=Math.min(d,320)/320;
      lean.style.setProperty("--lx",(dx/d*12*k)+"px");
      lean.style.setProperty("--ly",(dy/d*6*k)+"px");
      lean.style.setProperty("--rot",(dx/d*5*k)+"deg");
      if(mood==="idle"||mood==="happy")setEyes(dx/d,dy/d,k);
      const nx=(e.clientX/innerWidth-.5)*2,ny=(e.clientY/innerHeight-.5)*2;
      floats.forEach(s=>{const d2=+s.dataset.d||20;s.style.setProperty("--tx",(-nx*d2)+"px");s.style.setProperty("--ty",(-ny*d2*.6)+"px")});
    });
    ["keydown","pointerdown","scroll"].forEach(v=>addEventListener(v,()=>{
      lastActive=Date.now();
      if(mood==="sleepy"&&v!=="scroll")setMood("happy","Oh! I’m awake.",1600);
    }));
    setInterval(()=>{if(Date.now()-lastActive>20000&&mood==="idle"&&!busy)setMood("sleepy")},2000);

    stage.addEventListener("pointerenter",()=>{
      if(mood==="idle"){setMood("happy","Hehe, hi!");hoverFlag=true}
      else if(mood==="sleepy")setMood("happy","Oh! You’re back.",1800);
    });
    stage.addEventListener("pointerleave",()=>{
      if(hoverFlag&&mood==="happy"){hoverFlag=false;setMood(baseMood())}
      lean.style.setProperty("--lx","0px");lean.style.setProperty("--ly","0px");lean.style.setProperty("--rot","0deg");
    });
    const POKES=["Hehe, that tickles!","Boop!","Hi again!","I’m ready when you are.","Eek! Gentle!","Nice cap, right?"];
    stage.addEventListener("click",()=>{
      pipx.classList.remove("squish");void pipx.offsetWidth;pipx.classList.add("squish");
      setTimeout(()=>pipx.classList.remove("squish"),520);
      if(mood==="idle"||mood==="happy")bubble(POKES[Math.floor(Math.random()*POKES.length)]);
    });
    /* double-click the mascot to preview every mood */
    stage.addEventListener("dblclick",()=>{ci=(ci+1)%ORDER.length;setMood(ORDER[ci])});
    setTimeout(()=>{if(mood==="idle")bubble(TEXT.idle)},1200);

    /* rotating tagline under the mascot */
    const TAGS=["Meet Nunhoker, your pocket editor","Fluent in fluff-cutting","Ink-stained and ready to fold","Professional skimmer since 2026","Reads long, writes short"];
    let ti=0;const tg=$("tag");
    setInterval(()=>{tg.classList.add("out");setTimeout(()=>{ti=(ti+1)%TAGS.length;tg.textContent=TAGS[ti];tg.classList.remove("out")},350)},4200);

    /* floating props: click for a quip */
    floats.forEach(el=>el.addEventListener("click",()=>{
      el.classList.remove("spin");void el.offsetWidth;el.classList.add("spin");
      setTimeout(()=>el.classList.remove("spin"),850);
      if(el.dataset.say)bubble(el.dataset.say);
    }));

    /* typing -> curious */
    src.addEventListener("focus",()=>{if(!busy&&mood!=="celebrating")setMood("curious")});
    src.addEventListener("blur",()=>{if(!busy&&mood==="curious")setMood("idle")});

    /* ================= Glass tabs ================= */
    const tabs=[...document.querySelectorAll(".tab")],lens=$("lens");
    function place(t,anim){lens.style.width=t.offsetWidth+"px";lens.style.transform="translateX("+(t.offsetLeft-5)+"px)";
      if(anim){lens.classList.remove("moving");void lens.offsetWidth;lens.classList.add("moving")}}
    function pick(t,anim=true){tabs.forEach(b=>b.setAttribute("aria-selected",b===t));N=+t.dataset.n;place(t,anim);t.focus({preventScroll:true})}
    tabs.forEach((t,i)=>{t.tabIndex=t.getAttribute("aria-selected")==="true"?0:-1;t.addEventListener("click",()=>{tabs.forEach(b=>b.tabIndex=-1);t.tabIndex=0;pick(t)});
      t.addEventListener("keydown",e=>{const j=e.key==="ArrowRight"?i+1:e.key==="ArrowLeft"?i-1:-1;if(j>=0&&tabs[j]){e.preventDefault();tabs.forEach(b=>b.tabIndex=-1);tabs[j].tabIndex=0;pick(tabs[j])}})});
    const startTab=()=>place(tabs[1],false);
    document.fonts&&document.fonts.ready.then(startTab);startTab();setTimeout(startTab,400);
    addEventListener("resize",()=>place(tabs.find(b=>b.getAttribute("aria-selected")==="true"),false));
    let drag=false;
    $("tabs").addEventListener("pointerdown",()=>{drag=true});
    addEventListener("pointerup",()=>drag=false);
    $("tabs").addEventListener("pointermove",e=>{if(!drag)return;const t=tabs.find(b=>{const r=b.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<r.right});
      if(t&&t.getAttribute("aria-selected")!=="true"){tabs.forEach(b=>b.tabIndex=-1);t.tabIndex=0;pick(t)}});

    /* ================= Input, counters, samples ================= */
    const errEl=$("err");
    function upd(){
      const v=src.value,n=v.length,w=v.trim()?v.trim().split(/\s+/).length:0,mins=w/230;
      $("count").textContent=n.toLocaleString()+" / "+MAX.toLocaleString()+" characters";
      $("count").classList.toggle("over",n>MAX);
      $("wc").textContent=w.toLocaleString()+" words · "+(w===0?"0 min":mins<1?"<1 min":"~"+Math.round(mins)+" min")+" read";
    }
    upd();
    src.addEventListener("input",()=>{
      upd();hideErr();
      if(!busy){setMood("curious");clearTimeout(typeTimer);typeTimer=setTimeout(()=>{if(!busy&&mood==="curious")setMood("idle")},2200)}
    });
    function showErr(m){errEl.textContent="⚠ "+m;errEl.classList.remove("show");void errEl.offsetWidth;errEl.classList.add("show");src.classList.add("bad")}
    function hideErr(){errEl.classList.remove("show");src.classList.remove("bad")}
    const SAMPLES=[
      "Cities around the world are rethinking how they use their streets. For most of the twentieth century, planners designed roads around a single goal: moving cars as quickly as possible. That approach delivered speed, but it also delivered noise, air pollution and neighbourhoods split in two by wide arterial roads. In recent years, several cities have started to reverse course. Paris has added hundreds of kilometres of protected bike lanes, and Bogotá closes major avenues to traffic every Sunday so residents can walk, cycle and play. Early data from these programmes is encouraging. Shops on streets with fewer cars often report steady or rising sales, because people on foot stop more often than people in vehicles. Air quality readings improve within months, and traffic injuries fall sharply where speeds are reduced. Critics argue that restricting cars hurts people who cannot easily switch, such as delivery drivers, tradespeople and residents with limited mobility. Planners acknowledge these concerns and say the best schemes keep access for essential vehicles while reducing through traffic. The lesson most researchers draw is that street space is a limited public resource, and how it is divided shapes daily life as much as any building does. Cities that measure results and adjust quickly tend to win public support over time.",
      "Weekly product sync, Tuesday. Attendees came from design, engineering and support. The team reviewed the onboarding redesign and agreed that the first-run checklist reduced early drop-off in the pilot group. Engineering reported that the new import tool is stable but still slow on large files, so the release will ship with a size warning. Support flagged that most tickets this week were about password resets, and proposed adding a clearer reset link on the sign-in page. Design will prepare two options by Thursday. Decisions: ship the checklist to all users next Monday, delay the import speedup to the next sprint, and add the reset link this week. Open questions: whether to offer a guided tour for returning users, and who owns the help-center rewrite. The next meeting is at the same time next week.",
      "Our spring launch is built around one idea: people should spend their time on decisions, not on reading. In customer interviews, nearly everyone described skimming long documents and still worrying that they missed something important. The new release addresses this in three ways. First, it turns any long document into a short summary that keeps the key sentences intact. Second, it highlights the terms that appear most often, so readers can see the main topics at a glance. Third, it lets teams save summaries to a shared notes space, so nobody has to read the same report twice. We expect the biggest impact for students, analysts and managers who handle large amounts of reading every week. Success will be measured by time saved per user and by how often summaries are reused."
    ];
    document.querySelectorAll("[data-s]").forEach(b=>b.addEventListener("click",()=>{
      src.value=SAMPLES[+b.dataset.s];upd();hideErr();setMood("curious","Ooh, a good one. Press Summarize.",2500)}));

    /* ================= Taffy upload (gooey membrane) ================= */
    const tf=$("taffy"),fi=$("file"),chip=$("chip"),pc=$("pct");
    function setX(p){
      const w=tf.clientWidth,x=8+Math.max(0,w-52)*p/100;
      chip.style.left=x+"px";pc.style.left=(x+6)+"px";tf.style.setProperty("--bx",(x-21)+"px");pc.textContent=Math.round(p)+"%";
    }
    function reachAt(clientX){
      const r=tf.getBoundingClientRect();
      tf.style.setProperty("--rx",Math.max(8,Math.min(92,(clientX-r.left)/r.width*100))+"%");
    }
    tf.addEventListener("mousemove",e=>reachAt(e.clientX));
    tf.addEventListener("click",()=>{if(!tf.classList.contains("busy"))fi.click()});
    tf.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();fi.click()}});
    ["dragenter","dragover"].forEach(v=>tf.addEventListener(v,e=>{e.preventDefault();reachAt(e.clientX);tf.classList.add("drag");$("tlbl").textContent="Drop to upload"}));
    ["dragleave","drop"].forEach(v=>tf.addEventListener(v,e=>{e.preventDefault();tf.classList.remove("drag");if(v==="dragleave")resetTaffy()}));
    tf.addEventListener("drop",e=>{const f=e.dataTransfer.files[0];if(f)takeFile(f)});
    fi.addEventListener("change",()=>{if(fi.files[0])takeFile(fi.files[0]);fi.value=""});
    function resetTaffy(){if(!tf.classList.contains("busy")&&!tf.classList.contains("done"))$("tlbl").textContent="Drop a .txt or .md file, or browse"}
    function takeFile(f){
      if(!/\.(txt|md)$/i.test(f.name)&&!/^text\//.test(f.type)){showErr("Only .txt and .md files work. Paste the text instead for other formats.");resetTaffy();setMood("confused","I can only read .txt and .md files.",2800);return}
      if(f.size>500000){showErr("That file is over 500 KB. Upload a shorter file or paste an excerpt.");resetTaffy();setMood("confused","That file is too big for me.",2800);return}
      hideErr();tf.classList.remove("done");tf.classList.add("busy");
      $("tlbl").textContent=f.name;chip.textContent=f.name.split(".").pop().toUpperCase().slice(0,3);
      setX(0);pc.style.opacity=1;
      let p=0,txt=null,ended=false;
      const rd=new FileReader();
      const iv=setInterval(()=>{
        p=Math.min(100,p+1.4+Math.random()*2.4);setX(p);
        if(p>=100){clearInterval(iv);if(txt!==null)end()}
      },55);
      function end(){
        if(ended)return;ended=true;
        pc.style.opacity=0;tf.classList.remove("busy");tf.classList.add("done");
        $("tlbl").textContent="Uploaded · "+f.name;
        src.value=txt.slice(0,MAX*2);upd();
        if(src.value.length>MAX)showErr("File loaded, but it’s over "+MAX.toLocaleString()+" characters. Trim it before summarizing.");
        const d=$("dots");d.style.cssText="left:50%;top:6px";
        for(let i=0;i<7;i++){const s=document.createElement("i");s.style.setProperty("--dx",(Math.random()*90-45)+"px");s.style.setProperty("--dy",(-24-Math.random()*36)+"px");d.appendChild(s);setTimeout(()=>s.remove(),950)}
        setMood("happy","Got your file.",2200);
        setTimeout(()=>{tf.classList.remove("done");resetTaffy()},3400);
      }
      rd.onload=()=>{txt=String(rd.result);if(p>=100)end()};
      rd.onerror=()=>{ended=true;clearInterval(iv);tf.classList.remove("busy");pc.style.opacity=0;showErr("Couldn’t read that file. Try another one.");resetTaffy();setMood("error",undefined,4000)};
      rd.readAsText(f);
    }

    /* ================= Summarizing engine v2 =================
       1. split into clean units (lines, bullets, sentences, long run-ons)
       2. score each unit: TextRank centrality + TF-IDF density + cue phrases + position
       3. pick with MMR so near-duplicates never both make it in
       4. tidy each pick (drop filler openers), keep original order
       5. always fold something, even on punctuation-free notes             */
    const STOP=new Set("the a an and or but of to in on for with is are was were be been being it its it's this that these those there here as at by from not have has had having will would can could should might must shall their they them he she his her we you your our i which who whom also than then so such more most other into onto upon over under after before about again further once only own same too very just now thus".split(" "));
    const GEN=new Set("week weeks day days core concept concepts learned learn thing things many much make makes made like really well good new first second third one two three use used using uses often every each part parts important example examples however therefore because while where when what how why does did done get gets got take takes need needs way ways want less around between within without through during across based include includes including key main major overall general several various different similar certain still even both either per".split(" "));
    const CUE=/\b(in conclusion|in summary|to sum up|overall|key (?:takeaway|point|idea)|the main|main (?:goal|point|idea)|important|importantly|critical|essential|must|should|need to|decid\w+|agree[sd]?|recommend\w*|therefore|as a result|results? (?:show|suggest|indicate)|found that|shows? that|because|priority|deadline|risk|goal|lesson|takeaway|conclu\w+|decisions?|open questions?|action items?|next steps?)\b/i;
    const jac=(a,b)=>{let i=0;a.forEach(x=>{if(b.has(x))i++});const u=a.size+b.size-i;return u?i/u:0};
    function chunkWords(s,n){const w=s.split(" "),o=[];for(let i=0;i<w.length;i+=n)o.push(w.slice(i,i+n).join(" "));return o}
    function units(t){
      const s=t.replace(/\r/g,"")
        .replace(/[_=*~\-–—]{3,}/g,"\n")
        .replace(/^\s*#{1,6}\s*/gm,"")
        .replace(/^\s*[>•·▪◦*+-]\s+/gm,"\n")
        .replace(/^\s*\d{1,2}[.)]\s+/gm,"\n");
      let out=[];
      s.split(/\n+/).forEach(line=>{
        line=line.replace(/\s+/g," ").trim();if(!line)return;
        (line.match(/[^.!?]+(?:[.!?]+["”')\]]*|$)/g)||[line]).forEach(x=>{
          x=x.trim();if(x.split(" ").length<4)return;
          const pieces=x.split(" ").length>40?x.split(/\s*[;:]\s+/):[x];
          pieces.forEach(pz=>{
            pz=pz.trim();const wc=pz.split(" ").length;if(wc<4)return;
            (wc>40?chunkWords(pz,22):[pz]).forEach(c=>{c=c.trim();const cw=c.split(" ").length;if(cw<4)return;const had=/[.!?]["”')\]]*$/.test(c);out.push({t:had?c:c+".",head:!had&&cw<9})});
          });
        });
      });
      if(out.length<2){out=chunkWords(t.replace(/\s+/g," ").trim(),22).map(c=>({t:/[.!?]$/.test(c)?c:c+".",head:false}))}
      return out;
    }
    function tidy(s){
      let o=s.replace(/^\s*(?:also|additionally|moreover|furthermore|in addition|besides|finally|lastly|next|first(?:ly)?|second(?:ly)?|third(?:ly)?|and|so|plus),?\s+/i,"").replace(/\s+/g," ").trim();
      if(o.split(" ").length<4)o=s.trim();
      return o.charAt(0).toUpperCase()+o.slice(1);
    }
    function shorten(s,max){
      const w=s.split(" ");if(w.length<=max)return s;
      const cut=w.slice(0,max).join(" "),k=Math.max(cut.lastIndexOf(","),cut.lastIndexOf(";"));
      return (k>cut.length*.5?cut.slice(0,k):cut).replace(/[,;:\s]+$/,"")+"…";
    }
    function analyze(t){
      const UU=units(t),U=UU.map(u=>u.t),n=U.length;
      const toks=U.map(s=>(s.toLowerCase().match(/[a-z][a-z'-]+/g)||[]).filter(w=>w.length>2&&!STOP.has(w)&&!GEN.has(w)));
      const df={};toks.forEach(ws=>new Set(ws).forEach(w=>df[w]=(df[w]||0)+1));
      const idf=w=>Math.log(1+n/(df[w]||1));
      const tf={};toks.forEach(ws=>ws.forEach(w=>tf[w]=(tf[w]||0)+1));
      const vecs=toks.map(ws=>{const v={};ws.forEach(w=>v[w]=(v[w]||0)+idf(w));return v});
      const nr=vecs.map(v=>Math.sqrt(Object.values(v).reduce((a,b)=>a+b*b,0))||1);
      const cos=(i,j)=>{let d=0;const a=vecs[i],b=vecs[j];for(const k in a)if(b[k])d+=a[k]*b[k];return d/(nr[i]*nr[j])};
      const sim=Array.from({length:n},()=>new Array(n).fill(0));
      for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const c=cos(i,j);if(c>.04){sim[i][j]=c;sim[j][i]=c}}
      const rs=sim.map(r=>r.reduce((a,b)=>a+b,0)||1);
      let r=new Array(n).fill(1/n);
      for(let it=0;it<30;it++){r=r.map((_,i)=>{let s=0;for(let j=0;j<n;j++)if(sim[j][i])s+=sim[j][i]/rs[j]*r[j];return .15/n+.85*s})}
      const dens=toks.map(ws=>{let v=0;ws.forEach(w=>v+=tf[w]*idf(w));return v/Math.pow(ws.length+3,.8)});
      const mr=Math.max(...r)||1,md=Math.max(...dens)||1;
      return U.map((raw,i)=>{
        const wc=raw.split(" ").length;
        let b=.5*r[i]/mr+.35*dens[i]/md+.15*(CUE.test(raw)?1:0);
        if(i===0&&wc>=8)b*=1.25;else if(i<3)b*=1.07;
        if(i===n-1&&CUE.test(raw))b*=1.1;
        if(UU[i].head)b*=.25;
        if(/\d/.test(raw))b*=1.05;
        if(wc<7)b*=.55;else if(wc<10)b*=.8;else if(wc>38)b*=.85;
        return{i,raw,s:tidy(raw),b,set:new Set(toks[i])};
      });
    }
    function summarize(t,n){
      const sc=analyze(t),W=t.trim().split(/\s+/).length;
      const pool=[...sc].sort((a,b)=>b.b-a.b),top=pool[0].b||1;
      const k=Math.max(1,Math.min(n,sc.length-1)),chosen=[];let words=0;
      while(chosen.length<k){
        let best=null,bv=-1;
        for(const c of pool){
          if(chosen.includes(c))continue;
          let red=0;for(const p of chosen)red=Math.max(red,jac(p.set,c.set));
          if(red>.6)continue;
          const v=.75*c.b-.25*red;
          if(v>bv){bv=v;best=c}
        }
        if(!best)break;chosen.push(best);words+=best.s.split(" ").length;
      }
      if(!chosen.length)chosen.push(pool[0]);
      /* never let the summary swallow the text: drop the weakest picks until it is clearly shorter */
      const wc=c=>c.s.split(" ").length;
      while(chosen.length>1&&chosen.reduce((a,c)=>a+wc(c),0)>W*.65){
        let wi=0;chosen.forEach((c,i)=>{if(c.b<chosen[wi].b)wi=i});chosen.splice(wi,1);
      }
      const partsOut=chosen.sort((a,b)=>a.i-b.i).map(c=>({raw:c.raw,s:c.s,imp:Math.max(18,Math.round(100*c.b/top))}));
      return{parts:partsOut,tldr:{raw:pool[0].raw,s:shorten(pool[0].s,28)}};
    }
    function keywords(srcText,sum){
      const toks=srcText.toLowerCase().match(/[a-z][a-z'-]{2,}/g)||[];
      const bad=w=>STOP.has(w)||GEN.has(w)||w.length<4;
      const uni={},bi={};
      toks.forEach((w,i)=>{
        if(bad(w))return;uni[w]=(uni[w]||0)+1;
        const nx=toks[i+1];if(nx&&!bad(nx)){const k=w+" "+nx;bi[k]=(bi[k]||0)+1}
      });
      const s=sum.toLowerCase(),inSum=k=>new RegExp("\\b"+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b").test(s);
      const sc=k=>uni[k]*(1+k.length/12);
      const out=[];
      Object.keys(bi).filter(k=>bi[k]>=2&&inSum(k)).sort((a,b)=>bi[b]-bi[a]).slice(0,3).forEach(k=>out.push(k));
      Object.keys(uni).filter(k=>uni[k]>=2&&inSum(k)&&!out.some(o=>o.includes(k))).sort((a,b)=>sc(b)-sc(a)).forEach(k=>{if(out.length<6)out.push(k)});
      if(!out.length)Object.keys(uni).filter(k=>inSum(k)).sort((a,b)=>sc(b)-sc(a)).slice(0,4).forEach(k=>out.push(k));
      return out;
    }
    /* find a summary sentence inside the original text (for click-to-locate) */
    function locate(text,unit){
      let out="",map=[],prev=false;
      for(let i=0;i<text.length;i++){const c=text[i];if(/\s/.test(c)){if(!prev){out+=" ";map.push(i);prev=true}}else{out+=c;map.push(i);prev=false}}
      const u=unit.replace(/[.]+$/,"").trim(),low=out.toLowerCase();
      let idx=low.indexOf(u.toLowerCase());
      if(idx<0)idx=low.indexOf(u.slice(0,40).toLowerCase());
      if(idx<0)return null;
      const end=Math.min(out.length-1,idx+u.length-1);
      return [map[idx],map[end]+1];
    }

    /* ================= Summary rendering ================= */
    let parts=[],tldr=null,fmt="para",activeKw="",lastW0=0;
    const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
    const hl=s=>{let h=esc(s);if(activeKw)h=h.replace(new RegExp("\\b("+activeKw+")\\b","gi"),'<span class="kw">$1</span>');return h};
    const snt=(o,i)=>'<span class="snt" data-i="'+i+'" title="Click to find this in your text">'+hl(o.s)+"</span>";
    function curItems(){return fmt==="bullets"?parts.map(o=>o.s):fmt==="tldr"?[tldr.s]:[parts.map(o=>o.s).join(" ")]}
    function curWords(){return curItems().join(" ").split(/\s+/).length}
    function paintStatsLine(){if(lastW0)$("stats").textContent=lastW0.toLocaleString()+" words → "+curWords().toLocaleString()+" words"}
    function renderSummary(){
      let html;
      if(fmt==="bullets")html='<ul class="sum">'+parts.map((o,i)=>"<li><mark>"+snt(o,i)+'</mark><i class="imp" style="--w:'+o.imp+'%"></i></li>').join("")+"</ul>";
      else if(fmt==="tldr")html='<div class="sum tl"><p><mark>'+snt(tldr,"t")+"</mark></p></div>";
      else html='<div class="sum"><p><mark>'+parts.map((o,i)=>snt(o,i)).join(" ")+"</mark></p></div>";
      $("out").innerHTML=html;paintStatsLine();
    }
    function copyText(){return fmt==="bullets"?parts.map(p=>"• "+p.s).join("\n"):fmt==="tldr"?tldr.s:parts.map(p=>p.s).join(" ")}
    $("out").addEventListener("click",e=>{
      const t=e.target.closest(".snt");if(!t)return;
      const o=t.dataset.i==="t"?tldr:parts[+t.dataset.i];if(!o)return;
      const r=locate(src.value,o.raw);
      if(!r){bubble("I can’t find that line anymore. Did the text change?");return}
      src.focus({preventScroll:true});src.setSelectionRange(r[0],r[1]);
      src.scrollTop=Math.max(0,r[0]/Math.max(1,src.value.length)*src.scrollHeight-src.clientHeight/3);
      src.scrollIntoView({block:"nearest",behavior:"smooth"});
      setMood("happy","Found it. That line is selected in your text.",2800);
    });
    const seg=$("seg");
    seg.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
      fmt=b.dataset.f;seg.dataset.v=fmt;
      seg.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
      if(parts.length&&!busy){renderSummary();stg.scrollTop=0}
    }));

    /* ================= Lifetime stats + tally board ================= */
    let st={w:0,m:0,n:0,p:0};
    try{const j=JSON.parse(localStorage.getItem("nh_stats2")||"null");if(j&&typeof j.w==="number")st=j}catch(e){}
    function paintStats(d){
      countTo($("s1"),st.w,fmtInt,d);countTo($("s2"),st.m,fmtMin,d);countTo($("wv"),st.m,fmtMin,d);countTo($("s3"),st.n,fmtInt,d);
      if(st.n)countTo($("s4"),st.p/st.n,fmtPct,d);else{$("s4").textContent="–";$("s4").dataset.v="0"}
    }
    function renderTally(n,pop){
      const box=$("tmarks");box.innerHTML="";
      const shown=Math.min(n,20);
      for(let g=0;g<Math.ceil(shown/5);g++){
        const cnt=Math.min(5,shown-g*5),grp=document.createElement("div");grp.className="grp";
        for(let k=0;k<Math.min(4,cnt);k++){const i=document.createElement("i");i.style.setProperty("--tr",(Math.random()*6-3)+"deg");grp.appendChild(i)}
        if(cnt===5)grp.appendChild(document.createElement("s"));
        box.appendChild(grp);
      }
      if(pop){const els=box.querySelectorAll("i,s");if(els.length)els[els.length-1].classList.add("new")}
      $("tn").textContent=n===0?"none yet":n+(n===1?" summary":" summaries")+(n>20?" · 20 shown":"");
    }
    paintStats(1000);renderTally(st.n,false);
    $("watch").addEventListener("click",()=>bubble(st.m>0?"You’ve saved about "+fmtMin(st.m)+" of reading so far.":"No time saved yet. Fold something long!"));
    $("boat").addEventListener("click",()=>bubble("Smooth sailing. Folded paper floats best."));
    $("logo").addEventListener("click",()=>bubble("That’s us! Nunhoker, folding long reads since 2026."));
    $("sreset").addEventListener("click",()=>{
      st={w:0,m:0,n:0,p:0};try{localStorage.setItem("nh_stats2",JSON.stringify(st))}catch(e){}
      paintStats(500);renderTally(0,false);bubble("Totals cleared. Fresh start!");
    });

    /* ================= Insights (ring + race + key terms) ================= */
    function runRace(w0,w1){
      const b1=$("rb1"),b2=$("rb2"),T=3200,t2=Math.max(450,T*(w1/w0)),fl=$("rflag");
      $("ro").textContent=fmtMin(w0/230);$("rs").textContent=fmtMin(w1/230);
      [b1,b2].forEach(b=>{b.style.transition="none";b.style.width="0%"});fl.classList.remove("on");
      void b1.offsetWidth;
      b1.style.transition="width "+T+"ms linear";b2.style.transition="width "+t2+"ms cubic-bezier(.3,.8,.3,1)";
      b1.style.width="100%";b2.style.width="100%";
      setTimeout(()=>fl.classList.add("on"),t2);
    }
    function showInsights(pct,saved,kws,w0,w1){
      const box=$("insights"),fg=$("ringfg"),C=2*Math.PI*28;
      box.classList.add("on");
      fg.style.strokeDasharray=C;fg.style.strokeDashoffset=C;
      requestAnimationFrame(()=>requestAnimationFrame(()=>{fg.style.strokeDashoffset=C*(1-pct/100)}));
      $("rtxt").dataset.v="0";countTo($("rtxt"),pct,fmtPct,1000);
      if(saved>0){
        $("rline1").textContent=saved.toLocaleString()+" words folded away";
        $("rline2").textContent="About "+fmtMin(saved/230)+" of reading saved";
      }else{
        $("rline1").textContent="Already concise";
        $("rline2").textContent="There wasn’t much to fold here.";
      }
      runRace(w0,w1);
      const row=$("kwrow");row.innerHTML="";
      if(!kws.length){row.style.display="none";return}
      row.style.display="flex";
      const lab=document.createElement("small");lab.textContent="Key terms";row.appendChild(lab);
      kws.forEach(k=>{
        const b=document.createElement("button");b.type="button";b.className="chipk";b.textContent=k;b.setAttribute("aria-pressed","false");
        b.addEventListener("click",()=>{
          activeKw=activeKw===k?"":k;
          row.querySelectorAll(".chipk").forEach(x=>x.setAttribute("aria-pressed",x===b&&activeKw?"true":"false"));
          renderSummary();
          bubble(activeKw?"Spotting “"+k+"” in your summary.":"Highlight cleared.");
        });
        row.appendChild(b);
      });
    }

    /* ================= Fuse v2: canvas burn ================= */
    const fw=$("fusewrap");
    function fuse(ms){return new Promise(res=>{
      fw.classList.add("on");
      const cv=$("fz"),ctx=cv.getContext("2d"),dpr=window.devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;
      cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
      const bx=24,bw=W-48,bh=44,by=H-bh-30,flakes=[],smoke=[];
      const t0=performance.now();let last=t0,sAcc=0;
      const nz=(y,t)=>Math.sin(y*.55+t*.011)*3+Math.sin(y*1.7-t*.017)*2+Math.sin(y*.23+t*.004)*3;
      const rr=()=>{ctx.beginPath();ctx.roundRect?ctx.roundRect(bx,by,bw,bh,7):ctx.rect(bx,by,bw,bh)};
      (function frame(now){
        const dt=Math.min(40,now-last);last=now;
        const el=now-t0,p=Math.min(1,el/ms),edge=bx+bw*(1-p),burning=p<1,tail=Math.max(0,1-Math.max(0,el-ms)/800);
        ctx.clearRect(0,0,W,H);
        if(burning){
          for(let i=0;i<2;i++)flakes.push({x:edge+Math.random()*6,y:by+Math.random()*bh,vx:.015+Math.random()*.05,vy:(Math.random()-.3)*.03,s:1+Math.random()*2.2,life:0,max:900+Math.random()*900});
          sAcc+=dt;if(sAcc>55){sAcc=0;smoke.push({x:edge,y:by-4,vx:.02+Math.random()*.03,vy:-(.02+Math.random()*.02),r:14,life:0,max:1800+Math.random()*700})}
        }
        if(p>.03){
          try{ctx.filter="blur(3px)"}catch(e){}
          ctx.fillStyle="rgba(110,105,95,"+(.08*tail)+")";
          for(let i=0;i<3;i++)ctx.fillRect(Math.min(edge+8,bx+bw),by+i*(bh/3)+4,Math.max(0,bx+bw-edge-8),bh/3-8);
          try{ctx.filter="none"}catch(e){}
        }
        for(let i=smoke.length-1;i>=0;i--){
          const s=smoke[i];s.life+=dt;if(s.life>s.max){smoke.splice(i,1);continue}
          s.x+=s.vx*dt;s.y+=s.vy*dt;
          const k=s.life/s.max,r=s.r+k*46,a=.2*(1-k)*Math.min(1,k*6);
          const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,r);
          g.addColorStop(0,"rgba(88,88,96,"+a+")");g.addColorStop(1,"rgba(88,88,96,0)");
          ctx.fillStyle=g;ctx.fillRect(s.x-r,s.y-r,r*2,r*2);
        }
        if(burning){
          ctx.save();rr();ctx.clip();
          ctx.beginPath();ctx.moveTo(bx-2,by-2);ctx.lineTo(edge+nz(0,el)-1,by-2);
          for(let y=0;y<=bh;y+=2)ctx.lineTo(edge+nz(y,el),by+y);
          ctx.lineTo(bx-2,by+bh+2);ctx.closePath();ctx.clip();
          const g=ctx.createLinearGradient(0,by,0,by+bh);g.addColorStop(0,"#1d2033");g.addColorStop(1,"#15172a");
          ctx.fillStyle=g;ctx.fillRect(bx,by,bw,bh);
          ctx.fillStyle="#F2EEE6";ctx.font="500 14px 'Instrument Sans',system-ui,sans-serif";ctx.textBaseline="middle";
          ctx.fillText("Summarizing in "+Math.max(1,Math.ceil((ms-el)/1000))+"s",bx+16,by+bh/2);
          const cg=ctx.createLinearGradient(edge-40,0,edge,0);cg.addColorStop(0,"rgba(0,0,0,0)");cg.addColorStop(1,"rgba(6,6,10,.9)");
          ctx.fillStyle=cg;ctx.fillRect(edge-40,by,44,bh);
          ctx.lineWidth=.8;
          for(let k=0;k<5;k++){
            ctx.strokeStyle="rgba(255,160,80,"+(.42-k*.07)+")";ctx.beginPath();
            for(let y=0;y<=bh;y+=3){const x=edge-8-k*7+Math.sin(y*.3+k*2+el*.002)*3.5;y?ctx.lineTo(x,by+y):ctx.moveTo(x,by+y)}
            ctx.stroke();
          }
          const eg=ctx.createLinearGradient(edge-22,0,edge,0);eg.addColorStop(0,"rgba(255,90,20,0)");eg.addColorStop(1,"rgba(255,120,30,.85)");
          ctx.fillStyle=eg;ctx.fillRect(edge-22,by,26,bh);
          ctx.restore();
          const cy=by+bh/2,hg=ctx.createRadialGradient(edge,cy,0,edge,cy,80);
          hg.addColorStop(0,"rgba(255,110,30,.38)");hg.addColorStop(1,"rgba(255,110,30,0)");
          ctx.fillStyle=hg;ctx.fillRect(edge-90,cy-90,180,180);
          ctx.beginPath();
          for(let y=0;y<=bh;y+=2){const x=edge+nz(y+9,el)*.6-3;y?ctx.lineTo(x,by+y):ctx.moveTo(x,by+y)}
          for(let y=bh;y>=0;y-=2)ctx.lineTo(edge+7+nz(y+31,el*1.3)*.5,by+y);
          ctx.closePath();
          const fg=ctx.createLinearGradient(edge-6,0,edge+9,0);
          fg.addColorStop(0,"rgba(255,70,10,.95)");fg.addColorStop(.5,"rgba(255,200,80,1)");fg.addColorStop(1,"rgba(255,120,30,.6)");
          ctx.fillStyle=fg;ctx.fill();
          const sw=Math.sin(el*.012)*3,fl=Math.sin(el*.02)*4;
          ctx.beginPath();ctx.moveTo(edge-6,by+8);
          ctx.quadraticCurveTo(edge-9+sw,by-12,edge+1+sw*1.4,by-28-fl);
          ctx.quadraticCurveTo(edge+7+sw,by-9,edge+6,by+8);ctx.closePath();
          const tg=ctx.createLinearGradient(0,by-28,0,by+8);tg.addColorStop(0,"rgba(255,120,30,.9)");tg.addColorStop(1,"rgba(255,210,90,1)");
          ctx.fillStyle=tg;ctx.fill();
        }
        for(let i=flakes.length-1;i>=0;i--){
          const f=flakes[i];f.life+=dt;if(f.life>f.max){flakes.splice(i,1);continue}
          f.x+=f.vx*dt;f.vy+=.00004*dt;f.y+=f.vy*dt;
          ctx.fillStyle="rgba(22,24,34,"+(1-f.life/f.max)+")";ctx.fillRect(f.x,f.y,f.s,f.s);
        }
        if(el<ms+800)requestAnimationFrame(frame);
        else{fw.classList.remove("on");res(null)}
      })(t0);
    })}

    /* ================= Run ================= */
    const go=$("go");
    go.addEventListener("click",async()=>{
      if(busy)return;const text=src.value.trim();
      if(!text){showErr("Add some text first. Paste it above or upload a file.");src.focus();setMood("confused","Hmm… there’s nothing to read yet.",3000);return}
      if(text.length>MAX){showErr("That’s "+text.length.toLocaleString()+" characters. The limit is "+MAX.toLocaleString()+". Trim the text and try again.");setMood("confused","That’s a lot! Trim it a little?",3000);return}
      if(text.split(/\s+/).length<25){showErr("That’s too short to summarize. Paste at least 25 words.");setMood("confused","That’s a bit short for me to fold.",3000);return}
      hideErr();busy=true;go.disabled=true;go.textContent="Summarizing…";
      $("empty").style.display="none";$("out").classList.remove("on");$("out").innerHTML="";$("insights").classList.remove("on");stg.scrollTop=0;
      $("copy").disabled=true;$("relay").disabled=true;$("relay").className="relay";$("stats").textContent="";
      setMood("thinking");
      let failed=false;
      try{
        await fuse(3800);
        const res=summarize(text,N);
        if(!res.parts.length)throw new Error("No readable sentences found. Try pasting plain text.");
        parts=res.parts;tldr=res.tldr;activeKw="";
        const out=$("out"),bl2=fmt==="bullets";
        out.classList.add("on");
        out.innerHTML=bl2?'<ul class="sum"></ul>':fmt==="tldr"?'<div class="sum tl"></div>':'<div class="sum"></div>';
        const host=out.firstChild,items=curItems();
        for(const it of items){
          const el=document.createElement(bl2?"li":"p"),m=document.createElement("mark");
          m.className="caret";el.appendChild(m);host.appendChild(el);
          const words=it.split(" ");
          for(let i=1;i<=words.length;i++){m.textContent=words.slice(0,i).join(" ");stg.scrollTop=stg.scrollHeight;await new Promise(r=>setTimeout(r,22))}
          m.classList.remove("caret");
        }
        const joined=parts.map(o=>o.s).join(" "),w0=text.split(/\s+/).length,w1=joined.split(/\s+/).length;
        const saved=Math.max(0,w0-w1),pct=Math.max(0,Math.min(99,Math.round(100-w1/w0*100)));
        lastW0=w0;renderSummary();stg.scrollTo({top:0,behavior:"smooth"});
        showInsights(pct,saved,keywords(text,joined),w0,w1);
        st.w+=saved;st.m+=saved/230;st.n+=1;st.p+=pct;
        try{localStorage.setItem("nh_stats2",JSON.stringify(st))}catch(e){}
        paintStats(900);renderTally(st.n,true);
        if(saved>0)$("fpct").textContent="−"+pct+"%";
        $("copy").disabled=false;$("relay").disabled=false;
      }catch(e){
        failed=true;
        $("empty").style.display="";$("empty").style.color="var(--err)";$("empty").textContent="Couldn’t summarize: "+e.message;
        setTimeout(()=>{$("empty").style.color="";$("empty").textContent="Your summary appears here. Pick a length, then press Summarize."},5000);
      }
      busy=false;go.disabled=false;go.textContent="Summarize";
      if(failed)setMood("error",undefined,4500);else setMood("happy",undefined,3500);
    });

    /* shortcut: Ctrl/Cmd + Enter */
    addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();go.click()}});
    /* ripple + magnetic */
    go.addEventListener("pointerdown",e=>{const r=go.getBoundingClientRect(),s=document.createElement("span");s.className="ripple";s.style.left=(e.clientX-r.left)+"px";s.style.top=(e.clientY-r.top)+"px";go.appendChild(s);setTimeout(()=>s.remove(),650)});
    go.addEventListener("pointermove",e=>{if(go.disabled)return;const r=go.getBoundingClientRect();go.style.translate=((e.clientX-r.left-r.width/2)*.12)+"px "+((e.clientY-r.top-r.height/2)*.2)+"px"});
    go.addEventListener("pointerleave",()=>{go.style.translate="0 0"});

    /* ================= Copy ================= */
    $("copy").addEventListener("click",async()=>{
      try{await navigator.clipboard.writeText(copyText())}catch(e){const r=document.createRange();r.selectNodeContents($("out"));const s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand("copy")}catch(_){}}
      const b=$("badge");b.classList.add("show");setTimeout(()=>b.classList.remove("show"),1800);
      setMood("celebrating","Copied! Go share it.",2600);
    });

    /* ================= Relay sync ================= */
    $("relay").addEventListener("click",()=>{
      const r=$("relay");if(r.classList.contains("sync"))return;r.classList.remove("fin");r.classList.add("sync");r.disabled=true;
      const total=notes+1,gb=$("gb");let p=0;gb.style.width="0";
      (function step(){const stall=Math.random()<.18;p=Math.min(100,p+(stall?0:6+Math.random()*14));gb.style.transition="width .25s";gb.style.width=p+"%";
        $("notes").textContent="Notes · "+Math.round(total*p/100)+" of "+total;
        if(p<100)setTimeout(step,stall?420:130);else setTimeout(()=>{r.classList.remove("sync");r.classList.add("fin");notes=total;try{localStorage.setItem("nh_notes",notes)}catch(e){}$("notes").textContent="Notes · synced just now";
          setMood("celebrating","Synced to your notes!",2600);
          setTimeout(()=>{r.classList.remove("fin");r.disabled=false},2600)},350)})();
    });

    /* ================= Card tilt + glare ================= */
    document.querySelectorAll(".card").forEach(c=>{
      c.addEventListener("pointermove",e=>{
        if(e.pointerType!=="mouse")return;
        const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        c.style.setProperty("--rx",((y-.5)*-3.2)+"deg");c.style.setProperty("--ry",((x-.5)*4)+"deg");
        c.style.setProperty("--gx",(x*100)+"%");c.style.setProperty("--gy",(y*100)+"%");
      });
      c.addEventListener("pointerleave",()=>{c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")});
    });

    /* ================= Scroll reveal ================= */
    const rvEls=[...document.querySelectorAll(".strip,.card")];
    rvEls.forEach((el,i)=>{el.classList.add("rv");el.style.setProperty("--d",(i*0.1)+"s")});
    if("IntersectionObserver" in window){
      const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
      rvEls.forEach(el=>io.observe(el));
    }else rvEls.forEach(el=>el.classList.add("in"));

    /* ================= The Margins: scroll-folding paper + ruler ================= */
    const acc=$("accord"),NS=10,AL=42,AW=62,polys=[];
    for(let i=0;i<NS;i++){const p=document.createElementNS("http://www.w3.org/2000/svg","polygon");p.setAttribute("class","af"+(i%2));acc.appendChild(p);polys.push(p)}
    function fold(){
      const mx=document.documentElement.scrollHeight-innerHeight,pr=mx>0?Math.min(1,Math.max(0,scrollY/mx)):0;
      const th=(8+60*pr)*Math.PI/180,dy=AL*Math.cos(th),dx=AL*Math.sin(th);
      for(let i=0;i<NS;i++){
        const xa=4+(i%2?dx:0),xb=4+((i+1)%2?dx:0),ya=6+i*dy,yb=6+(i+1)*dy;
        polys[i].setAttribute("points",xa+","+ya+" "+(xa+AW)+","+ya+" "+(xb+AW)+","+yb+" "+xb+","+yb);
      }
      $("rmark").style.top=(pr*100)+"%";
    }
    let tick=false;
    addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(()=>{fold();tick=false})}},{passive:true});
    addEventListener("resize",fold);fold();
  }, []);

  return (
    <div className="wrap">
      {/* gooey filter used by the upload button */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="goo" x="-10%" y="-90%" width="120%" height="280%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b" />
            <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" />
          </filter>
        </defs>
      </svg>

      {/* left margin */}
      <aside className="gut gl" aria-hidden="true">
        <div className="ribs">
          <div className="ribw rw1"><i className="rib c1"><b>KEY POINTS</b></i></div>
          <div className="ribw rw2"><i className="rib c2"><b>TL;DR</b></i></div>
          <div className="ribw rw3"><i className="rib c3"><b>REVISIT</b></i></div>
        </div>
        <div className="ruler"><i className="rmark" id="rmark"></i></div>
        <div className="tally">
          <div className="tt">Folds so far</div>
          <div className="tmarks" id="tmarks"></div>
          <div className="tn" id="tn">none yet</div>
        </div>
        <svg className="plane" viewBox="0 0 40 32" width="40" height="32"><path d="M2 15L38 2L25 30L18 19Z" fill="#FAF7F2" stroke="#1E40AF" strokeWidth="1.8" strokeLinejoin="round" /><path d="M18 19L38 2" stroke="#1E40AF" strokeWidth="1.6" /><path d="M18 19L16 27L25 30" fill="#E5DFD3" stroke="#1E40AF" strokeWidth="1.4" strokeLinejoin="round" /></svg>
        <div className="marks">
          <div className="mt">Editor’s marks</div>
          <div className="mk"><b className="g1" style={{ "--d": "0s" }}>¶</b><span>Paragraph</span></div>
          <div className="mk"><b className="g2" style={{ "--d": ".6s" }}>^</b><span>Insert</span></div>
          <div className="mk"><b className="g3 w" style={{ "--d": "1.2s" }}>dele</b><span>Cut it</span></div>
          <div className="mk"><b className="g4 w" style={{ "--d": "1.8s" }}>stet</b><span>Keep it</span></div>
        </div>
        <i className="spk ca" style={{ left: "14%", top: "560px" }}>✦</i>
        <i className="spk cb" style={{ left: "78%", top: "610px", animationDelay: "-1s" }}>✦</i>
        <i className="spk cc" style={{ left: "40%", top: "700px", animationDelay: "-2s" }}>✦</i>
      </aside>

      {/* right margin */}
      <aside className="gut gr" aria-hidden="true">
        <div className="rtop">
          <div className="watch" id="watch" title="Total reading time you’ve saved">
            <svg viewBox="0 0 80 84" width="64" height="67">
              <rect x="33" y="1" width="14" height="7" rx="2" fill="#B91C1C" />
              <rect x="38" y="6" width="4" height="7" fill="#181A1F" />
              <circle cx="40" cy="50" r="33" fill="#181A1F" />
              <circle cx="40" cy="50" r="28.5" fill="#FAF7F2" />
              <g stroke="#5C6270" strokeWidth="1.6" strokeLinecap="round">
                <line x1="40.0" y1="29.0" x2="40.0" y2="24.0" strokeWidth="2.6" />
                <line x1="51.8" y1="29.6" x2="53.0" y2="27.5" />
                <line x1="60.4" y1="38.2" x2="62.5" y2="37.0" />
                <line x1="61.0" y1="50.0" x2="66.0" y2="50.0" strokeWidth="2.6" />
                <line x1="60.4" y1="61.7" x2="62.5" y2="63.0" />
                <line x1="51.8" y1="70.4" x2="53.0" y2="72.5" />
                <line x1="40.0" y1="71.0" x2="40.0" y2="76.0" strokeWidth="2.6" />
                <line x1="28.2" y1="70.4" x2="27.0" y2="72.5" />
                <line x1="19.6" y1="61.8" x2="17.5" y2="63.0" />
                <line x1="19.0" y1="50.0" x2="14.0" y2="50.0" strokeWidth="2.6" />
                <line x1="19.6" y1="38.2" x2="17.5" y2="37.0" />
                <line x1="28.2" y1="29.6" x2="27.0" y2="27.5" />
              </g>
              <g className="hand"><line x1="40" y1="52" x2="40" y2="27" stroke="#1E40AF" strokeWidth="2.6" strokeLinecap="round" /><circle cx="40" cy="26" r="2.6" fill="#B91C1C" /></g>
              <circle cx="40" cy="50" r="3.6" fill="#181A1F" />
            </svg>
            <div className="wv" id="wv">0 min</div>
            <div className="wt">time saved</div>
          </div>
          <div className="boat" id="boat" title="A paper boat, folded just right">
            <svg viewBox="0 0 90 70" width="82" height="64">
              <g className="waves"><path d="M0 58q7-7 14 0t14 0 14 0 14 0 14 0 14 0 14 0 14 0 14 0 14 0" fill="none" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" /></g>
              <g className="bt">
                <path d="M12 42H78L68 56H22Z" fill="#1E40AF" />
                <path d="M12 42L22 56" stroke="#FAF7F2" strokeOpacity=".4" strokeWidth="1.5" />
                <path d="M46 40V9L72 40Z" fill="#FAF7F2" stroke="#1E40AF" strokeWidth="2" strokeLinejoin="round" />
                <path d="M42 40H24L42 18Z" fill="#E5DFD3" stroke="#1E40AF" strokeWidth="2" strokeLinejoin="round" />
                <path d="M46 9V3L54 6Z" fill="#B91C1C" />
              </g>
            </svg>
          </div>
        </div>
        <div className="glab">No. 03 · The Fold</div>
        <svg className="accsvg" viewBox="0 0 110 440" width="110" height="440"><g id="accord"></g></svg>
        <div className="gcap">Scroll to fold ↓</div>
        <div className="gnote n1">the gist ↑</div>
        <div className="gnote n2">trim the fat</div>
        <i className="spk cb" style={{ left: "16%", top: "150px", animationDelay: "-.5s" }}>✦</i>
        <i className="spk ca" style={{ left: "82%", top: "300px", animationDelay: "-1.5s" }}>✦</i>
        <i className="spk cc" style={{ left: "24%", top: "520px", animationDelay: "-2.2s" }}>✦</i>
      </aside>

      <header>
        <div className="brand"><img id="logo" className="logo" src="/nunhoker-logo.png" alt="Nunhoker" width="139" height="58" /></div>
      </header>

      <section className="heroc">
        <div className="sheets" aria-hidden="true">
          <div className="fl f1" data-d="18" data-say="Highlighting the good bits!">
            <svg width="62" height="26" viewBox="0 0 62 26"><rect x="2" y="7" width="14" height="12" rx="2" fill="#181A1F" /><rect x="14" y="3" width="42" height="20" rx="5" fill="#0F766E" /><rect x="36" y="3" width="6" height="20" fill="#FAF7F2" fillOpacity=".85" /><path d="M56 6l5 4v6l-5 4z" fill="#181A1F" /></svg>
          </div>
          <div className="fl f2" data-d="26" data-say="Clipping the key points together.">
            <svg width="24" height="50" viewBox="0 0 24 50" fill="none" stroke="#1E40AF" strokeWidth="3" strokeLinecap="round"><path d="M8 18V36a4 4 0 0 0 8 0V10a7 7 0 0 0-14 0V38a10 10 0 0 0 20 0V16" /></svg>
          </div>
          <div className="fl f3" data-d="20" data-say="Editing, one sentence at a time.">
            <svg width="68" height="16" viewBox="0 0 76 16"><rect x="0" y="2" width="8" height="12" rx="2" fill="#F3EFE6" stroke="#E5DFD3" /><rect x="8" y="2" width="6" height="12" fill="#5C6270" /><rect x="14" y="2" width="40" height="12" fill="#B91C1C" /><polygon points="54,2 54,14 72,8" fill="#F3EFE6" /><polygon points="67,6.2 67,9.8 72,8" fill="#181A1F" /></svg>
          </div>
          <div className="fl f4" data-d="30" data-say="Careful, ink spills!">
            <svg width="22" height="30" viewBox="0 0 22 30"><path d="M11 1C11 1 2 13 2 20a9 9 0 0 0 18 0C20 13 11 1 11 1z" fill="#1E40AF" /><ellipse cx="7.5" cy="19" rx="2" ry="3.5" fill="#FFFFFF" fillOpacity=".35" /></svg>
          </div>
          <div className="fl f5 pill" data-d="22" data-say="That’s how much I folded last time."><span id="fpct">TL;DR</span></div>
          <div className="fl f6" data-d="28" data-say="Looking for key terms…">
            <svg width="46" height="50" viewBox="0 0 46 50" fill="none"><circle cx="19" cy="19" r="14" stroke="#1E40AF" strokeWidth="5" fill="#FFFFFF" fillOpacity=".6" /><path d="M30 30l13 15" stroke="#181A1F" strokeWidth="6" strokeLinecap="round" /><path d="M12 15a8 8 0 0 1 7-5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" /></svg>
          </div>
          <div className="fl f7 qc" data-d="16" data-say="Quoting only what matters.">“</div>
          <div className="fl f8" data-d="24" data-say="Snip snip. Cutting the fluff!">
            <svg width="46" height="40" viewBox="0 0 46 40" fill="none" strokeWidth="3" strokeLinecap="round"><circle cx="9" cy="9" r="6" stroke="#B91C1C" /><circle cx="9" cy="31" r="6" stroke="#B91C1C" /><path d="M14 12l28 18M14 28L42 10" stroke="#181A1F" /></svg>
          </div>
        </div>

        <div className="pipstage" id="pipbox" data-mood="idle" role="img" aria-label="Nunhoker, the mascot. Click to poke, double-click to preview moods.">
          <div className="pbub l" id="bl"></div>
          <div className="pbub r" id="br"></div>
          <div className="pip-float">
            <div className="pip-lean" id="lean">
              <div className="pipx" id="pip">
                <div className="px-body">
                  <i className="px-brow l"></i><i className="px-brow r"></i>
                  <div className="px-eyes" id="eyes"><i className="px-eye"></i><i className="px-eye"></i></div>
                  <i className="px-cheek l"></i><i className="px-cheek r"></i>
                  <div className="px-mouth"></div>
                </div>
                <span className="px-zzz"><b>z</b><b>z</b><b>Z</b></span>
                <span className="px-q">?</span>
                <i className="px-sweat"></i>
                <span className="px-think"><i></i><i></i><i></i></span>
                <div className="px-conf" id="conf"></div>
              </div>
            </div>
          </div>
          <div className="px-shadow"></div>
        </div>
        <div className="pipname"><span id="tag">Meet Nunhoker, your pocket editor</span></div>
        <h1>Long reads, folded down.</h1>
        <p className="lede">Paste a long read. Keep the sentences that matter.</p>
      </section>

      <section className="strip" aria-label="Your folding totals">
        <div className="stat"><b id="s1">0</b><span>words folded away</span></div>
        <div className="stat"><b id="s2">0 min</b><span>reading time saved</span></div>
        <div className="stat"><b id="s3">0</b><span>summaries made</span></div>
        <div className="stat"><b id="s4">–</b><span>average fold</span></div>
      </section>
      <div className="stripfoot"><button className="linkbtn" id="sreset" type="button">Reset totals</button></div>

      <main className="app">
        <section className="card" aria-labelledby="h-in">
          <h2 id="h-in">Your text</h2>
          <div className="taffy" id="taffy" role="button" tabIndex={0} aria-label="Upload a .txt or .md file">
            <input type="file" id="file" accept=".txt,.md,text/plain,text/markdown" hidden />
            <div className="tf-goo"><i className="tf-base"></i><i className="tf-reach"></i><i className="tf-bulge"></i></div>
            <i className="tf-green"></i>
            <i className="tf-dash"></i>
            <i className="tf-ghost">TXT</i>
            <div className="ico">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 16V4M6 10l6-6 6 6M4 20h16" /></svg>
            </div>
            <div className="lbl" id="tlbl">Drop a .txt or .md file, or browse</div>
            <div className="chip" id="chip">TXT</div>
            <div className="pct" id="pct"></div>
            <div className="dots" id="dots"></div>
          </div>
          <div className="samples">
            <span>Try a sample:</span>
            <button className="ghost" type="button" data-s="0">City streets</button>
            <button className="ghost" type="button" data-s="1">Meeting notes</button>
            <button className="ghost" type="button" data-s="2">Launch memo</button>
          </div>
          <textarea id="src" placeholder="Paste an article, report or meeting notes here. Nunhoker works best with 40 words or more." aria-describedby="count err"></textarea>
          <div className="row">
            <span className="count" id="count">0 / 12,000 characters</span>
            <span className="wc" id="wc">0 words</span>
            <div className="err" id="err" role="alert"></div>
          </div>
          <div className="optrow">
            <span className="optlab">Summary length</span>
            <div className="tabs" role="tablist" aria-label="Summary length" id="tabs">
              <div className="lens" id="lens"></div>
              <button className="tab" role="tab" aria-selected="false" data-n="2">Short</button>
              <button className="tab" role="tab" aria-selected="true" data-n="4">Balanced</button>
              <button className="tab" role="tab" aria-selected="false" data-n="6">Detailed</button>
            </div>
          </div>
          <div className="row">
            <span className="hint"><kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>Enter</kbd> to summarize</span>
            <button className="cta" id="go" type="button">Summarize</button>
          </div>
        </section>

        <section className="card" aria-labelledby="h-out" aria-live="polite">
          <div className="row">
            <h2 id="h-out">Summary</h2>
            <div className="seg" id="seg" data-v="para">
              <i className="thumb"></i>
              <button type="button" data-f="para" aria-pressed="true">Paragraph</button>
              <button type="button" data-f="bullets" aria-pressed="false">Bullets</button>
              <button type="button" data-f="tldr" aria-pressed="false">TL;DR</button>
            </div>
            <span className="badge" id="badge">Copied</span>
          </div>
          <div className="stage" id="stage">
            <div className="empty" id="empty">Your summary appears here. Pick a length, then press Summarize.</div>
            <div className="fusewrap" id="fusewrap"><canvas id="fz" aria-label="Summarizing"></canvas></div>
            <div className="out" id="out"></div>
          </div>
          <div className="insights" id="insights">
            <div className="ringw">
              <svg viewBox="0 0 72 72"><circle className="tr" cx="36" cy="36" r="28"></circle><circle className="fg" id="ringfg" cx="36" cy="36" r="28"></circle></svg>
              <span id="rtxt">0%</span>
            </div>
            <div className="ins-t"><strong id="rline1"></strong><span id="rline2"></span></div>
            <div className="race">
              <div className="lane"><span>Reading everything <b id="ro">0 sec</b></span><i><u id="rb1"></u></i></div>
              <div className="lane"><span>Reading the summary <b id="rs">0 sec</b><em id="rflag">Finished first ✓</em></span><i><u className="t" id="rb2"></u></i></div>
            </div>
            <div className="kwrow" id="kwrow"></div>
          </div>
          <div className="row">
            <span className="stats" id="stats"></span>
            <div className="row" style={{ gap: 10 }}>
              <button className="ghost" id="copy" type="button" disabled>Copy summary</button>
              <button className="relay" id="relay" type="button" disabled aria-label="Sync summary to notes">
                <span className="t">Sync to notes</span>
                <span className="g"><b id="gb"></b></span>
                <span className="ok"><span>✓</span>Synced</span>
              </button>
            </div>
          </div>
          <div className="stats" id="notes">Notes · 0 saved</div>
        </section>
      </main>

      <footer>© 2026 Nunhoker</footer>
    </div>
  );
}