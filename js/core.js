"use strict";
/* Oyster BD core — data + pure logic. Works in browser (window.OysterCore) and Node (module.exports). */
const FACTS = [
 {n:"5", en:"oyster lineages confirmed by DNA in northern Bay of Bengal waters: Crassostrea gryphoides, C. belcheri, Saccostrea cucullata lineage B, S. cucullata lineage F and S. mordax.", bn:"উত্তর বঙ্গোপসাগরে ডিএনএ বিশ্লেষণে ৫টি ঝিনুক বংশধারা নিশ্চিত: Crassostrea gryphoides, C. belcheri, Saccostrea cucullata লাইনেজ B, লাইনেজ F ও S. mordax।", src:"Chowdhury et al. 2021, J. Shellfish Research 40(2)"},
 {n:"3 cm/yr", en:"fastest shell growth measured for rock oyster Saccostrea cucullata, at Sonadia Island (2014–2017); Kutubdia was 1.94 cm/yr and none survived the monsoon at Inani in that study.", bn:"পাথুরে ঝিনুক Saccostrea cucullata-র সর্বোচ্চ খোলস বৃদ্ধি সোনাদিয়া দ্বীপে বছরে ৩ সেমি (২০১৪–২০১৭); কুতুবদিয়ায় ১.৯৪ সেমি/বছর, আর ওই গবেষণায় ইনানিতে বর্ষায় একটিও বাঁচেনি।", src:"DEB growth study, Sonadia/Kutubdia/Inani 2014–2017"},
 {n:"Nov–May", en:"is the main growing season for oysters along the Bangladesh coast; growth is largely monsoon-driven.", bn:"বাংলাদেশ উপকূলে ঝিনুকের প্রধান বৃদ্ধির মৌসুম নভেম্বর–মে; বৃদ্ধি মূলত বর্ষানির্ভর।", src:"DEB growth study, Bangladesh coast"},
 {n:"1,500+ ha", en:"of potential oyster-farming area in the channel between Sonadia and Moheshkhali islands alone, per a 2021 spat-collector study; Sonadia recruited the most spat.", bn:"শুধু সোনাদিয়া–মহেশখালী চ্যানেলেই ১,৫০০ হেক্টরের বেশি সম্ভাব্য ঝিনুক চাষের এলাকা (২০২১ সালের স্প্যাট গবেষণা); সবচেয়ে বেশি স্প্যাট জমেছিল সোনাদিয়ায়।", src:"Bangladesh J. Zool. 49(2), 2021"},
 {n:"2", en:"spawning cycles a year in Magallana bilineata at Moheshkhali: peaks roughly April–June and August–October.", bn:"মহেশখালীতে Magallana bilineata বছরে ২ বার ডিম ছাড়ে: মোটামুটি এপ্রিল–জুন ও আগস্ট–অক্টোবরে শীর্ষ।", src:"Heliyon 2024, Moheshkhali gametogenesis study"},
 {n:"317 / 125", en:"mollusc species recorded in Bangladesh so far, of which 125 are bivalves in 19 families (cited 2025).", bn:"বাংলাদেশে এখন পর্যন্ত ৩১৭ প্রজাতির মলাস্ক নথিভুক্ত, যার মধ্যে ১৯ পরিবারের ১২৫টি দ্বিখোলসী (২০২৫-এ উদ্ধৃত)।", src:"J. Applied Ichthyology 2025, Cox's Bazar RAS study"}
];
const SPECIES = [
 {id:"gryphoides", kind:"true", en:"Crassostrea gryphoides", bn:"বড় ঝিনুক (ক্র্যাসোস্ট্রিয়া গ্রাইফয়েডিস)", sci:"Crassostrea gryphoides", where:["estuary","jetty"], shell:"thick", sizeCm:11, noteEn:"One of the two most common oysters at Cox's Bazar and Teknaf (FAO, 1983); occupies the lower intertidal level. On shell hangings it reached 7–11 cm in about 1⅓ years.", noteBn:"কক্সবাজার ও টেকনাফের দুটি সবচেয়ে সাধারণ ঝিনুকের একটি (FAO, ১৯৮৩); জোয়ার-ভাটার নিচের স্তরে থাকে। খোলসের ঝুলন্ত লাইনে প্রায় ১⅓ বছরে ৭–১১ সেমি হয়েছিল।"},
 {id:"belcheri", kind:"true", en:"Crassostrea belcheri", bn:"বেলচেরি ঝিনুক", sci:"Crassostrea belcheri", where:["estuary","jetty"], shell:"thick", sizeCm:9, noteEn:"The other common Cox's Bazar/Teknaf oyster; sits higher, up to the top of the intertidal zone. DNA work added it to Bangladesh's list in 2021.", noteBn:"কক্সবাজার/টেকনাফের অন্য সাধারণ ঝিনুক; জোয়ার-ভাটা অঞ্চলের উপরের দিক পর্যন্ত থাকে। ২০২১-এর ডিএনএ গবেষণায় এটি বাংলাদেশের তালিকায় যোগ হয়।"},
 {id:"cucullata", kind:"true", en:"Rock oyster", bn:"পাথুরে ঝিনুক", sci:"Saccostrea cucullata (lineages B & F)", where:["rock","jetty","mangrove"], shell:"cupped", sizeCm:8, noteEn:"Forms beds and reefs in estuaries, tidal creeks and on jetty pillars and sluice gates along the south-eastern coast, from the Shangu river mouth to Badar Mokam.", noteBn:"দক্ষিণ-পূর্ব উপকূলে মোহনা, খাঁড়ি, জেটির খুঁটি ও স্লুইস গেটে স্তর ও প্রাচীর গড়ে — শঙ্খ নদীর মুখ থেকে বদর মোকাম পর্যন্ত।"},
 {id:"mordax", kind:"true", en:"Saccostrea mordax", bn:"মরডাক্স ঝিনুক", sci:"Saccostrea mordax", where:["rock","estuary"], shell:"cupped", sizeCm:6, noteEn:"A new record for the whole Bay of Bengal region when DNA analysis found it in Bangladesh waters (2021) — shell shape alone had hidden it.", noteBn:"২০২১-এ ডিএনএ বিশ্লেষণে বাংলাদেশের জলে পাওয়া গেলে পুরো বঙ্গোপসাগর অঞ্চলের জন্যই এটি নতুন রেকর্ড হয় — শুধু খোলস দেখে চেনা যাচ্ছিল না।"},
 {id:"bilineata", kind:"true", en:"Indian backwater oyster", bn:"মোহনার ঝিনুক", sci:"Magallana bilineata (= Crassostrea madrasensis)", where:["estuary","mangrove"], shell:"elongated", sizeCm:10, noteEn:"Widely available along the coasts of India, Sri Lanka and Bangladesh; studied on Moheshkhali's west coast, where it spawns twice a year.", noteBn:"ভারত, শ্রীলঙ্কা ও বাংলাদেশ উপকূলে ব্যাপকভাবে পাওয়া যায়; মহেশখালীর পশ্চিম উপকূলে গবেষণায় দেখা গেছে বছরে দুইবার ডিম ছাড়ে।"},
 {id:"windowpane", kind:"relative", en:"Windowpane oyster (kortal)", bn:"করতাল / ঝিনুক-কাচ", sci:"Placuna placenta", where:["mudflat","estuary"], shell:"flat", sizeCm:12, noteEn:"Paper-thin, translucent shells once used as window panes. In a 2013 coastal-defence trial its shell was the best substrate for baby oysters (spat) to settle on.", noteBn:"কাগজের মতো পাতলা, অর্ধস্বচ্ছ খোলস একসময় জানালার কাচ হিসেবে ব্যবহৃত হতো। ২০১৩-এর উপকূল-রক্ষা পরীক্ষায় এর খোলসেই সবচেয়ে ভালো স্প্যাট (বাচ্চা ঝিনুক) জমেছিল।"},
 {id:"greenmussel", kind:"relative", en:"Green mussel", bn:"সবুজ ঝিনুক (শামুক-ঝিনুক)", sci:"Perna viridis", where:["jetty","rock"], shell:"elongated", sizeCm:10, noteEn:"A mussel, not a true oyster, but farmed on rafts at Khurushkul, Moheshkhali and Chowfaldandi; depth changes its shell shape and green colour.", noteBn:"আসলে ম্যুসেল, সত্যিকারের ঝিনুক নয়; খুরুশকুল, মহেশখালী ও চৌফলদণ্ডীতে ভেলায় চাষ হয়; গভীরতা বদলালে খোলসের আকার ও সবুজ রং বদলায়।"},
 {id:"bloodclam", kind:"relative", en:"Blood clam", bn:"রক্ত-ঝিনুক", sci:"Anadara rhombea (group)", where:["mudflat","estuary"], shell:"ribbed", sizeCm:6, noteEn:"Found with oysters around the Bagkhali river estuary at Cox's Bazar; red blood pigment gives the group its name.", noteBn:"কক্সবাজারের বাঁকখালী মোহনার আশপাশে ঝিনুকের সঙ্গে পাওয়া যায়; লাল রক্তের রঞ্জক থেকেই এই নাম।"}
];
const QUIZ = [
 {qEn:"How many oyster lineages did DNA analysis confirm in northern Bay of Bengal waters?", qBn:"ডিএনএ বিশ্লেষণে উত্তর বঙ্গোপসাগরে কয়টি ঝিনুক বংশধারা নিশ্চিত হয়েছে?", optsEn:["2","5","12"], optsBn:["২","৫","১২"], a:1, whyEn:"Five: two Crassostrea, two S. cucullata lineages and S. mordax (2021).", whyBn:"পাঁচটি: দুটি Crassostrea, S. cucullata-র দুটি লাইনেজ ও S. mordax (২০২১)।"},
 {qEn:"Which island had the fastest measured rock-oyster growth (3 cm/yr)?", qBn:"কোন দ্বীপে পাথুরে ঝিনুকের বৃদ্ধি সবচেয়ে বেশি মাপা হয়েছে (৩ সেমি/বছর)?", optsEn:["Kutubdia","Inani","Sonadia"], optsBn:["কুতুবদিয়া","ইনানি","সোনাদিয়া"], a:2, whyEn:"Sonadia, thanks to high food concentration in the water (2014–2017 study).", whyBn:"সোনাদিয়া — পানিতে খাবারের ঘনত্ব বেশি থাকায় (২০১৪–২০১৭ গবেষণা)।"},
 {qEn:"What is the main oyster growing season on the Bangladesh coast?", qBn:"বাংলাদেশ উপকূলে ঝিনুকের প্রধান বৃদ্ধির মৌসুম কোনটি?", optsEn:["June–August","November–May","All year equally"], optsBn:["জুন–আগস্ট","নভেম্বর–মে","সারা বছর সমান"], a:1, whyEn:"November–May; growth is largely monsoon-driven.", whyBn:"নভেম্বর–মে; বৃদ্ধি মূলত বর্ষানির্ভর।"},
 {qEn:"Which shell was the best spat-settlement substrate in the 2013 reef trial?", qBn:"২০১৩-এর প্রাচীর পরীক্ষায় কোন খোলসে স্প্যাট সবচেয়ে ভালো জমেছিল?", optsEn:["Windowpane shell","Dead oyster shell","Stone rubble"], optsBn:["করতালের খোলস","মরা ঝিনুকের খোলস","পাথরের টুকরো"], a:0, whyEn:"Windowpane (kortal) shell beat live oyster, dead shell and rubble at both sites.", whyBn:"করতালের খোলস দুই জায়গাতেই জীবন্ত ঝিনুক, মরা খোলস ও পাথরকে হারিয়েছিল।"},
 {qEn:"Saccostrea mordax was notable in 2021 because it was…", qBn:"২০২১-এ Saccostrea mordax উল্লেখযোগ্য ছিল কারণ এটি ছিল…", optsEn:["The largest oyster","A new record for the Bay of Bengal","Extinct"], optsBn:["সবচেয়ে বড় ঝিনুক","বঙ্গোপসাগরের জন্য নতুন রেকর্ড","বিলুপ্ত"], a:1, whyEn:"DNA work recorded it for the first time in the Bay of Bengal region.", whyBn:"ডিএনএ গবেষণায় বঙ্গোপসাগর অঞ্চলে প্রথমবার এর রেকর্ড হয়।"},
 {qEn:"How many times a year does Magallana bilineata spawn at Moheshkhali?", qBn:"মহেশখালীতে Magallana bilineata বছরে কয়বার ডিম ছাড়ে?", optsEn:["Once","Twice","Four times"], optsBn:["একবার","দুইবার","চারবার"], a:1, whyEn:"Two cycles: peaks about April–June and August–October.", whyBn:"দুই চক্র: মোটামুটি এপ্রিল–জুন ও আগস্ট–অক্টোবরে শীর্ষ।"},
 {qEn:"The channel between which two islands holds 1,500+ ha of potential oyster-farming area?", qBn:"কোন দুই দ্বীপের মাঝের চ্যানেলে ১,৫০০+ হেক্টর সম্ভাব্য ঝিনুক চাষের এলাকা আছে?", optsEn:["Sonadia–Moheshkhali","Saint Martin–Shahpari","Hatiya–Sandwip"], optsBn:["সোনাদিয়া–মহেশখালী","সেন্ট মার্টিন–শাহপরী","হাতিয়া–সন্দ্বীপ"], a:0, whyEn:"The Sonadia–Moheshkhali channel (2021 spat study).", whyBn:"সোনাদিয়া–মহেশখালী চ্যানেল (২০২১-এর স্প্যাট গবেষণা)।"},
 {qEn:"Which of these is a mussel, not a true oyster?", qBn:"এর মধ্যে কোনটি ম্যুসেল, সত্যিকারের ঝিনুক নয়?", optsEn:["Crassostrea belcheri","Perna viridis","Saccostrea cucullata"], optsBn:["Crassostrea belcheri","Perna viridis","Saccostrea cucullata"], a:1, whyEn:"Perna viridis is the green mussel, raft-farmed near Cox's Bazar.", whyBn:"Perna viridis হলো সবুজ ম্যুসেল, কক্সবাজারের কাছে ভেলায় চাষ হয়।"},
 {qEn:"Where do Bangladesh oysters commonly attach, besides natural rock?", qBn:"প্রাকৃতিক পাথর ছাড়া বাংলাদেশের ঝিনুক সাধারণত কোথায় আটকে থাকে?", optsEn:["Sluice gates and jetty pillars","Tree tops","Sandy beach surface"], optsBn:["স্লুইস গেট ও জেটির খুঁটিতে","গাছের মাথায়","বালুকাময় সৈকতের উপরিভাগে"], a:0, whyEn:"Concrete sluice gates, jetty/bridge pylons and embankment blocks are classic habitat.", whyBn:"কংক্রিটের স্লুইস গেট, জেটি/সেতুর খুঁটি ও বাঁধের ব্লক চিরাচরিত আবাস।"},
 {qEn:"Roughly how many bivalve species are recorded in Bangladesh?", qBn:"বাংলাদেশে মোটামুটি কয় প্রজাতির দ্বিখোলসী নথিভুক্ত?", optsEn:["25","125","500"], optsBn:["২৫","১২৫","৫০০"], a:1, whyEn:"125 bivalves in 19 families, out of 317 molluscs (cited 2025).", whyBn:"৩১৭ মলাস্কের মধ্যে ১৯ পরিবারের ১২৫টি দ্বিখোলসী (২০২৫-এ উদ্ধৃত)।"}
];
const GROWTH = { sonadia:3.0, kutubdia:1.94 };
function bnDigits(s){ return String(s).replace(/[0-9]/g, d => "০১২৩৪৫৬৭৮৯"[+d]); }
function searchSpecies(q, kind){
  q = (q||"").trim().toLowerCase();
  return SPECIES.filter(s => (kind==="all" || s.kind===kind) &&
    (!q || s.en.toLowerCase().includes(q) || s.bn.includes(q) || s.sci.toLowerCase().includes(q)));
}
function identify(habitat, shell, sizeCm){
  return SPECIES.map(s => {
    let score = 0;
    if (s.where.includes(habitat)) score += 5;
    if (s.shell === shell) score += 3;
    if (Number.isFinite(sizeCm) && sizeCm > 0) score += Math.max(0, 2 - Math.abs(s.sizeCm - sizeCm) / 4);
    return {id:s.id, score:Math.round(score*10)/10};
  }).sort((a,b)=>b.score-a.score);
}
/* Growth estimate from measured study rates only; returns null on invalid input. */
function growthEstimate(site, months, startCm){
  if (!GROWTH[site]) return null;
  if (!Number.isFinite(months) || months < 1 || months > 60) return null;
  if (!Number.isFinite(startCm) || startCm < 0 || startCm > 30) return null;
  const added = GROWTH[site] * months / 12;
  return { rate:GROWTH[site], addedCm:Math.round(added*100)/100, finalCm:Math.round((startCm+added)*100)/100 };
}
/* Spat collector ranking from the 2021 study: tiles recruited most at all 3 sites. */
const COLLECTORS = [
 {id:"tiles", en:"Tiles", bn:"টাইলস", spat:{sonadia:64, nuniarchora:43, moheshkhali:24}},
 {id:"oystershell", en:"Oyster shell", bn:"ঝিনুকের খোলস", spat:null},
 {id:"kortal", en:"Kortal (windowpane) shell", bn:"করতালের খোলস", spat:null},
 {id:"earthenpot", en:"Earthen pot", bn:"মাটির পাত্র", spat:null}
];
function validateLog(e, today){
  if (!e || !SPECIES.some(s=>s.id===e.species)) return "species";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date||"")) return "date";
  const d = new Date(e.date+"T00:00:00Z");
  if (isNaN(d) || d.toISOString().slice(0,10) !== e.date) return "date";
  if (e.date > today) return "future";
  if (e.date < "2000-01-01") return "date";
  if (!e.place || !String(e.place).trim() || String(e.place).length > 80) return "place";
  if (!Number.isInteger(e.count) || e.count < 1 || e.count > 999) return "count";
  return null;
}
function logStats(list){
  const bySpecies = {};
  let total = 0;
  for (const e of list){ bySpecies[e.species]=(bySpecies[e.species]||0)+e.count; total+=e.count; }
  return { entries:list.length, total, species:Object.keys(bySpecies).length, bySpecies };
}
function quizScore(answers){
  if (!Array.isArray(answers) || answers.length !== QUIZ.length) return null;
  let score = 0;
  answers.forEach((a,i)=>{ if (a === QUIZ[i].a) score++; });
  return score;
}
const api = {FACTS, SPECIES, QUIZ, COLLECTORS, GROWTH, bnDigits, searchSpecies, identify, growthEstimate, validateLog, logStats, quizScore};
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof window !== "undefined") window.OysterCore = api;
