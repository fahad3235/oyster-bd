"use strict";
const C = window.OysterCore;
const $ = id => document.getElementById(id);
let lang = localStorage.getItem("oyster-lang") || "en";
let log = [];
try { log = JSON.parse(localStorage.getItem("oyster-log") || "[]"); if (!Array.isArray(log)) log = []; } catch(e){ log = []; }
const T = {
 en:{title:"Oyster BD — ঝিনুক", sub:"Offline field guide to the oysters of Bangladesh: sluice gates, jetty pillars, mangrove roots and the reefs they build. Every number is source-labelled.", tabs:["Guide","Species","Identify","Tools","Sighting log","Quiz"],
  search:"Search name or scientific name…", all:"All", trueO:"True oysters", rel:"Relatives", empty:"No species matches that search.", fav:"Favourite", cm:"cm typical shell",
  idIntro:"Answer three clues; we rank the 8 guide entries out of 10. Shell shape alone can mislead — DNA separated species that look alike — so treat this as a shortlist, not a verdict.",
  habitat:"Where was it attached / found?", shell:"Shell shape", size:"Shell length (cm, optional)", rank:"Rank matches", score:"score",
  habitats:{estuary:"Estuary / river mouth", jetty:"Jetty pillar / sluice gate", rock:"Rock / hard shore", mangrove:"Mangrove roots", mudflat:"Mudflat"},
  shells:{thick:"Thick & heavy", cupped:"Cupped, irregular", elongated:"Elongated", flat:"Flat & translucent", ribbed:"Ribbed"},
  growTitle:"Growth estimator (study rates)", growHelp:"Uses only the measured rock-oyster rates: Sonadia 3 cm/yr, Kutubdia 1.94 cm/yr (2014–2017). A rough guide, not a promise — monsoon and food change everything.", calc:"Estimate",
  growOut:(r,a,f)=>`At ${r} cm/yr it adds about ${a} cm, reaching roughly ${f} cm. Main growing season: November–May.`,
  growErr:"Enter months 1–60 and a starting length 0–30 cm.",
  spatTitle:"Spat collectors (2021 study)", spatHelp:"Baby oysters (spat) per m² of collector, June–December 2019. Tiles recruited most at all three sites; the study reports tile numbers, so other collectors are listed without invented counts.",
  collector:"Collector", place:"Place", add:"Add sighting", count:"Count", added:"Saved to your private log.", logErr:{species:"Pick a species.",date:"Enter a real date (from 2000).",future:"Date cannot be in the future.",place:"Add a place (max 80 characters).",count:"Count must be 1–999."},
  stats:(e,t,s)=>`${e} entries · ${t} oysters counted · ${s} species`, noLog:"No sightings yet. Add your first from a jetty, sluice gate or mangrove root — look, photograph, leave them attached.",
  del:"Delete", export:"Export JSON", import:"Import JSON", clear:"Erase all", clearAsk:"Type DELETE to erase the whole log:", cleared:"Log erased.", imported:n=>`Imported ${n} entries.`, importErr:"That file is not a valid Oyster BD log.",
  check:"Check answers", best:"Best", scoreLine:(s,n)=>`You scored ${s}/${n}.`, unanswered:"Answer every question first.",
  foot:"Oyster BD · MUSE Project Factory run #656 · Works fully offline; your log never leaves this browser. Facts: Chowdhury et al. 2021; FAO oyster culture report (1983); Sonadia/Kutubdia/Inani growth study 2014–2017; Bangladesh J. Zool. 2021; Heliyon 2024; Hossain et al. 2013. No prices, no exact rare-bed locations."},
 bn:{title:"ঝিনুক BD — Oyster", sub:"বাংলাদেশের ঝিনুকের অফলাইন ফিল্ড গাইড: স্লুইস গেট, জেটির খুঁটি, ম্যানগ্রোভের শিকড় আর তাদের গড়া প্রাচীর। প্রতিটি সংখ্যার উৎস দেওয়া আছে।", tabs:["গাইড","প্রজাতি","শনাক্ত","টুলস","দেখার লগ","কুইজ"],
  search:"নাম বা বৈজ্ঞানিক নাম খুঁজুন…", all:"সব", trueO:"সত্যিকারের ঝিনুক", rel:"আত্মীয়রা", empty:"এই খোঁজে কোনো প্রজাতি মেলেনি।", fav:"প্রিয়", cm:"সেমি সাধারণ খোলস",
  idIntro:"তিনটি সূত্র দিন; গাইডের ৮টি এন্ট্রিকে ১০-এর মধ্যে সাজানো হবে। শুধু খোলসের আকারে ভুল হতে পারে — দেখতে একরকম প্রজাতি ডিএনএ দিয়ে আলাদা হয়েছে — তাই এটি সংক্ষিপ্ত তালিকা, চূড়ান্ত রায় নয়।",
  habitat:"কোথায় আটকে ছিল / পাওয়া গেছে?", shell:"খোলসের আকার", size:"খোলসের দৈর্ঘ্য (সেমি, ঐচ্ছিক)", rank:"মিল সাজান", score:"স্কোর",
  habitats:{estuary:"মোহনা / নদীর মুখ", jetty:"জেটির খুঁটি / স্লুইস গেট", rock:"পাথর / শক্ত তীর", mangrove:"ম্যানগ্রোভের শিকড়", mudflat:"কাদামাটির চর"},
  shells:{thick:"মোটা ও ভারী", cupped:"বাটির মতো, অনিয়মিত", elongated:"লম্বাটে", flat:"চ্যাপ্টা ও অর্ধস্বচ্ছ", ribbed:"খাঁজকাটা"},
  growTitle:"বৃদ্ধির হিসাব (গবেষণার হার)", growHelp:"শুধু মাপা পাথুরে ঝিনুকের হার ব্যবহার করে: সোনাদিয়া ৩ সেমি/বছর, কুতুবদিয়া ১.৯৪ সেমি/বছর (২০১৪–২০১৭)। মোটামুটি ধারণা, প্রতিশ্রুতি নয় — বর্ষা ও খাবার সব বদলে দেয়।", calc:"হিসাব করুন",
  growOut:(r,a,f)=>`${r} সেমি/বছর হারে প্রায় ${a} সেমি বাড়বে, পৌঁছাবে মোটামুটি ${f} সেমিতে। প্রধান বৃদ্ধির মৌসুম: নভেম্বর–মে।`,
  growErr:"মাস ১–৬০ এবং শুরুর দৈর্ঘ্য ০–৩০ সেমি দিন।",
  spatTitle:"স্প্যাট সংগ্রাহক (২০২১ গবেষণা)", spatHelp:"প্রতি বর্গমিটার সংগ্রাহকে বাচ্চা ঝিনুক (স্প্যাট), জুন–ডিসেম্বর ২০১৯। তিন জায়গাতেই টাইলসে সবচেয়ে বেশি জমেছিল; গবেষণায় টাইলসের সংখ্যা দেওয়া, তাই অন্যগুলোর সংখ্যা বানানো হয়নি।",
  collector:"সংগ্রাহক", place:"জায়গা", add:"দেখা যোগ করুন", count:"সংখ্যা", added:"আপনার ব্যক্তিগত লগে সংরক্ষিত।", logErr:{species:"প্রজাতি বাছুন।",date:"সঠিক তারিখ দিন (২০০০ সাল থেকে)।",future:"তারিখ ভবিষ্যতের হতে পারবে না।",place:"জায়গা লিখুন (সর্বোচ্চ ৮০ অক্ষর)।",count:"সংখ্যা ১–৯৯৯ হতে হবে।"},
  stats:(e,t,s)=>`${e}টি এন্ট্রি · ${t}টি ঝিনুক গণনা · ${s}টি প্রজাতি`, noLog:"এখনো কোনো দেখা নেই। জেটি, স্লুইস গেট বা ম্যানগ্রোভের শিকড় থেকে প্রথমটি যোগ করুন — দেখুন, ছবি তুলুন, আটকে থাকতে দিন।",
  del:"মুছুন", export:"JSON রপ্তানি", import:"JSON আমদানি", clear:"সব মুছুন", clearAsk:"পুরো লগ মুছতে DELETE লিখুন:", cleared:"লগ মুছে গেছে।", imported:n=>`${n}টি এন্ট্রি আমদানি হয়েছে।`, importErr:"এই ফাইলটি বৈধ Oyster BD লগ নয়।",
  check:"উত্তর যাচাই", best:"সেরা", scoreLine:(s,n)=>`আপনার স্কোর ${s}/${n}।`, unanswered:"আগে সব প্রশ্নের উত্তর দিন।",
  foot:"ঝিনুক BD · MUSE Project Factory রান #656 · সম্পূর্ণ অফলাইনে চলে; আপনার লগ এই ব্রাউজার ছেড়ে যায় না। তথ্য: Chowdhury et al. 2021; FAO ঝিনুক চাষ প্রতিবেদন (১৯৮৩); সোনাদিয়া/কুতুবদিয়া/ইনানি বৃদ্ধি গবেষণা ২০১৪–২০১৭; Bangladesh J. Zool. 2021; Heliyon 2024; Hossain et al. 2013। কোনো দাম নেই, বিরল স্তরের নির্দিষ্ট অবস্থান নেই।"}
};
const num = v => lang === "bn" ? C.bnDigits(v) : String(v);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const spName = s => lang === "bn" ? s.bn : s.en;
let favs = new Set(JSON.parse(localStorage.getItem("oyster-favs") || "[]"));
const TABIDS = ["guide","species","identify","tools","log","quiz"];
function render(){
  const t = T[lang];
  document.documentElement.lang = lang === "bn" ? "bn" : "en";
  $("title").textContent = t.title; $("subtitle").textContent = t.sub; $("foot").textContent = t.foot;
  $("langBtn").textContent = lang === "bn" ? "English" : "বাংলা";
  $("tabs").innerHTML = TABIDS.map((id,i)=>`<button type="button" data-tab="${id}" aria-selected="${!$("tab-"+id).hidden}">${t.tabs[i]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{ TABIDS.forEach(id=>$("tab-"+id).hidden = id!==b.dataset.tab); render(); });
  $("tab-guide").innerHTML = `<div class="grid">${C.FACTS.map(f=>`<div class="card"><div class="big">${num(f.n)}</div><p>${lang==="bn"?f.bn:f.en}</p><p class="src">${esc(f.src)}</p></div>`).join("")}</div>`;
  $("q").placeholder = t.search;
  $("kind").options[0].textContent = t.all; $("kind").options[1].textContent = t.trueO; $("kind").options[2].textContent = t.rel;
  renderSpecies(); renderIdentify(); renderTools(); renderLog(); renderQuiz();
}
function renderSpecies(){
  const t = T[lang], list = C.searchSpecies($("q").value, $("kind").value);
  $("spEmpty").hidden = list.length > 0; $("spEmpty").textContent = t.empty;
  $("spList").innerHTML = list.map(s=>`<div class="card"><h3>${esc(spName(s))}</h3>
    <p><em>${esc(s.sci)}</em></p><p>${lang==="bn"?s.noteBn:s.noteEn}</p>
    <span class="tag">${s.kind==="true"?t.trueO:t.rel}</span><span class="tag">${num(s.sizeCm)} ${t.cm}</span>
    ${s.where.map(w=>`<span class="tag">${t.habitats[w]}</span>`).join("")}
    <p><button type="button" data-fav="${s.id}" aria-pressed="${favs.has(s.id)}">${favs.has(s.id)?"★":"☆"} ${t.fav}</button></p></div>`).join("");
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{ favs.has(b.dataset.fav)?favs.delete(b.dataset.fav):favs.add(b.dataset.fav); localStorage.setItem("oyster-favs", JSON.stringify([...favs])); renderSpecies(); });
}
function renderIdentify(){
  const t = T[lang];
  $("idBox").innerHTML = `<p>${t.idIntro}</p>
   <div class="row"><label>${t.habitat} <select id="idHab">${Object.keys(t.habitats).map(k=>`<option value="${k}">${t.habitats[k]}</option>`).join("")}</select></label>
   <label>${t.shell} <select id="idShell">${Object.keys(t.shells).map(k=>`<option value="${k}">${t.shells[k]}</option>`).join("")}</select></label>
   <label>${t.size} <input id="idSize" type="number" min="0" max="40" step="0.1"></label></div>`;
  $("idBtn").textContent = t.rank;
  $("idBtn").onclick = () => {
    const ranked = C.identify($("idHab").value, $("idShell").value, parseFloat($("idSize").value));
    $("idOut").innerHTML = `<table><tr><th>#</th><th>${t.tabs[1]}</th><th>${t.score} /10</th></tr>${ranked.map((r,i)=>{ const s=C.SPECIES.find(x=>x.id===r.id); return `<tr><td>${num(i+1)}</td><td>${esc(spName(s))} <em>(${esc(s.sci)})</em></td><td>${num(r.score)}</td></tr>`; }).join("")}</table>`;
  };
}
function renderTools(){
  const t = T[lang];
  $("growTitle").textContent = t.growTitle; $("growHelp").textContent = t.growHelp; $("gBtn").textContent = t.calc;
  $("spatTitle").textContent = t.spatTitle; $("spatHelp").textContent = t.spatHelp;
  $("spatTable").innerHTML = `<table><tr><th>${t.collector}</th><th>Sonadia</th><th>Nuniarchora</th><th>Moheshkhali</th></tr>${C.COLLECTORS.map(c=>`<tr><td>${lang==="bn"?c.bn:c.en}</td>${c.spat?`<td>${num(c.spat.sonadia)}</td><td>${num(c.spat.nuniarchora)}</td><td>${num(c.spat.moheshkhali)}</td>`:`<td colspan="3">—</td>`}</tr>`).join("")}</table>`;
  $("gBtn").onclick = () => {
    const r = C.growthEstimate($("gSite").value, parseFloat($("gMonths").value), parseFloat($("gStart").value));
    $("gOut").textContent = r ? t.growOut(num(r.rate), num(r.addedCm), num(r.finalCm)) : t.growErr;
  };
}
function saveLog(){ localStorage.setItem("oyster-log", JSON.stringify(log)); }
function renderLog(){
  const t = T[lang];
  const cur = $("lSpecies").value;
  $("lSpecies").innerHTML = C.SPECIES.map(s=>`<option value="${s.id}">${esc(spName(s))}</option>`).join("");
  if (cur) $("lSpecies").value = cur;
  $("lPlace").placeholder = t.place; $("lAdd").textContent = t.add;
  $("lExport").textContent = t.export; $("lImportLabel").textContent = t.import; $("lClear").textContent = t.clear;
  const st = C.logStats(log);
  $("lStats").innerHTML = log.length ? `<p class="msg">${num(t.stats(st.entries, st.total, st.species))}</p>` : `<p class="empty">${t.noLog}</p>`;
  $("lList").innerHTML = log.map((e,i)=>{ const s=C.SPECIES.find(x=>x.id===e.species); return `<div class="logitem"><span><strong>${esc(s?spName(s):e.species)}</strong> · ${num(e.date)} · ${esc(e.place)} · ×${num(e.count)}</span><button type="button" data-del="${i}">${t.del}</button></div>`; }).join("");
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{ log.splice(+b.dataset.del,1); saveLog(); renderLog(); });
}
$("lAdd").onclick = () => {
  const t = T[lang];
  const e = {species:$("lSpecies").value, date:$("lDate").value, place:$("lPlace").value.trim(), count:parseInt($("lCount").value,10)};
  const err = C.validateLog(e, new Date().toISOString().slice(0,10));
  if (err){ $("lMsg").textContent = t.logErr[err]; return; }
  log.unshift(e); saveLog(); $("lMsg").textContent = t.added; renderLog();
};
$("lExport").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify({app:"oyster-bd", entries:log}, null, 2)], {type:"application/json"}));
  a.download = "oyster-bd-log.json"; a.click(); URL.revokeObjectURL(a.href);
};
$("lImport").onchange = ev => {
  const t = T[lang], f = ev.target.files[0]; if (!f) return;
  f.text().then(txt => {
    try {
      const data = JSON.parse(txt);
      const entries = Array.isArray(data) ? data : data.entries;
      if (!Array.isArray(entries)) throw new Error("bad");
      const today = new Date().toISOString().slice(0,10);
      const clean = entries.filter(e => !C.validateLog(e, today)).map(e=>({species:e.species,date:e.date,place:String(e.place).trim(),count:e.count}));
      if (!clean.length && entries.length) throw new Error("bad");
      log = clean.concat(log); saveLog(); $("lMsg").textContent = t.imported(num(clean.length)); renderLog();
    } catch(e){ $("lMsg").textContent = t.importErr; }
  });
};
$("lClear").onclick = () => {
  const t = T[lang];
  if (prompt(t.clearAsk) === "DELETE"){ log = []; saveLog(); $("lMsg").textContent = t.cleared; renderLog(); }
};
function renderQuiz(){
  const t = T[lang];
  const best = localStorage.getItem("oyster-quiz-best");
  $("quizBox").innerHTML = (best!==null?`<p class="msg">${t.best}: ${num(best)}/${num(C.QUIZ.length)}</p>`:"") +
   C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${lang==="bn"?q.qBn:q.qEn}</legend>${(lang==="bn"?q.optsBn:q.optsEn).map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}<p class="src" id="why${i}"></p></fieldset>`).join("");
  $("qBtn").textContent = t.check;
  $("qBtn").onclick = () => {
    const answers = C.QUIZ.map((_,i)=>{ const r=document.querySelector(`input[name=q${i}]:checked`); return r?+r.value:-1; });
    if (answers.includes(-1)){ $("qOut").textContent = t.unanswered; return; }
    const score = C.quizScore(answers);
    C.QUIZ.forEach((q,i)=>{ $("why"+i).textContent = (answers[i]===q.a?"✓ ":"✗ ") + (lang==="bn"?q.whyBn:q.whyEn); });
    if (best===null || score > +best) localStorage.setItem("oyster-quiz-best", String(score));
    $("qOut").textContent = t.scoreLine(num(score), num(C.QUIZ.length));
  };
}
$("q").oninput = renderSpecies; $("kind").onchange = renderSpecies;
$("langBtn").onclick = () => { lang = lang==="bn"?"en":"bn"; localStorage.setItem("oyster-lang", lang); render(); };
render();
