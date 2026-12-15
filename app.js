"use strict";
/* LongTail Sentinel — Solana long-tail token monitor (CoinGecko)
   Safety score = transparent heuristic from market data only:
   liquidity (volume/market-cap), dilution (FDV vs market cap),
   and 24h volatility. It is NOT financial advice and does not
   inspect contracts or holder distribution (not in CoinGecko
   markets data) — the UI labels those limits explicitly. */

const I18N = {
  en: {
    title: "LongTail Sentinel", subtitle: "Solana long-tail token monitor · CoinGecko data",
    demoMode: "Demo data", liveMode: "Live · CoinGecko", refresh: "Refresh",
    keyTitle: "CoinGecko API key",
    keyHelp: "Paste your hackathon Analyst key to load live data. The key is stored only in this browser (localStorage) and is never sent anywhere except CoinGecko.",
    connect: "Connect", clear: "Clear",
    maxMcap: "Max market cap (long-tail ceiling)", minVolume: "Min 24h volume", sortBy: "Sort by",
    sortSafety: "Safety score", sortMomentum: "Momentum", sortVolume: "Volume", sortMcap: "Market cap",
    search: "Search", tokens: "Long-tail tokens", empty: "No tokens match the current filters.",
    colToken: "Token", colPrice: "Price", colMcap: "Market cap", colVolume: "24h volume",
    colLiquidity: "Vol/MCap", colSafety: "Safety", colTrend: "7d trend",
    disclaimer: "Research tool only — safety scores are heuristics from market data (liquidity, dilution, volatility), not financial advice. Always verify contracts and liquidity before any decision.",
    statTokens: "Tokens tracked", statMedianSafety: "Median safety", statFlagged: "Flagged risky", statVolume: "Tracked 24h volume",
    updated: "Updated", keySaved: "Key saved in this browser. Loading live data…", keyCleared: "Key cleared — demo data shown.",
    keyFailed: "Live load failed — showing demo data. Check the key or connection.",
    flagThinLiquidity: "Thin liquidity: 24h volume is under 2% of market cap — exits may move the price.",
    flagDilution: "High dilution: fully-diluted value is more than 3× market cap — large unlock overhang.",
    flagVolatility: "High 24h volatility: price moved more than 25% in a day.",
    flagHealthyLiquidity: "Healthy turnover: volume above 10% of market cap.",
    flagNoFlags: "No heuristic flags triggered. Contract and holder checks are still required before any decision.",
    viewCoinGecko: "View on CoinGecko", safetyScore: "Safety score", momentum: "Momentum (24h)",
    fdv: "Fully-diluted value", athChange: "From all-time high", circulating: "Circulating supply",
    trending: "Trending now", trendingNote: "CoinGecko trending search · Solana tokens in the table are marked 🔥",
    trendingDemo: "Demo trending (from demo momentum)", watchlistOnly: "Watchlist only", colWatch: "Watch",
    watch: "☆ Watch", watching: "★ Watching", searchSolscan: "Search on Solscan", rank: "Rank"
  },
  ar: {
    title: "حارس الذيل الطويل", subtitle: "مراقبة عملات سولانا صغيرة القيمة · بيانات CoinGecko",
    demoMode: "بيانات تجريبية", liveMode: "مباشر · CoinGecko", refresh: "تحديث",
    keyTitle: "مفتاح CoinGecko",
    keyHelp: "الصق مفتاح Analyst الخاص بالهاكاثون لتحميل البيانات الحية. يُحفظ المفتاح في هذا المتصفح فقط ولا يُرسل إلا إلى CoinGecko.",
    connect: "اتصال", clear: "مسح",
    maxMcap: "الحد الأعلى للقيمة السوقية", minVolume: "الحد الأدنى لحجم 24 ساعة", sortBy: "الترتيب حسب",
    sortSafety: "درجة الأمان", sortMomentum: "الزخم", sortVolume: "الحجم", sortMcap: "القيمة السوقية",
    search: "بحث", tokens: "عملات الذيل الطويل", empty: "لا توجد عملات مطابقة للفلاتر الحالية.",
    colToken: "العملة", colPrice: "السعر", colMcap: "القيمة السوقية", colVolume: "حجم 24 ساعة",
    colLiquidity: "الحجم/القيمة", colSafety: "الأمان", colTrend: "اتجاه 7 أيام",
    disclaimer: "أداة بحث فقط — درجات الأمان تقديرات من بيانات السوق (السيولة والتخفيف والتقلب) وليست نصيحة مالية. تحقق دائماً من العقود والسيولة قبل أي قرار.",
    statTokens: "عملات قيد المراقبة", statMedianSafety: "وسيط الأمان", statFlagged: "عملات موسومة بالمخاطرة", statVolume: "حجم 24 ساعة المرصود",
    updated: "آخر تحديث", keySaved: "حُفظ المفتاح في هذا المتصفح. جارٍ تحميل البيانات الحية…", keyCleared: "مُسح المفتاح — تُعرض البيانات التجريبية.",
    keyFailed: "فشل التحميل الحي — تُعرض البيانات التجريبية. تحقق من المفتاح أو الاتصال.",
    flagThinLiquidity: "سيولة ضعيفة: حجم 24 ساعة أقل من 2٪ من القيمة السوقية — الخروج قد يحرّك السعر.",
    flagDilution: "تخفيف مرتفع: القيمة المخففة بالكامل أكثر من 3 أضعاف القيمة السوقية — عبء فتح قادم.",
    flagVolatility: "تقلب مرتفع: تحرك السعر أكثر من 25٪ خلال يوم.",
    flagHealthyLiquidity: "تداول صحي: الحجم فوق 10٪ من القيمة السوقية.",
    flagNoFlags: "لا تنبيهات من المؤشرات الحالية. يبقى فحص العقد والحائزين ضرورياً قبل أي قرار.",
    viewCoinGecko: "عرض على CoinGecko", safetyScore: "درجة الأمان", momentum: "الزخم (24 ساعة)",
    fdv: "القيمة المخففة بالكامل", athChange: "من أعلى سعر تاريخي", circulating: "العرض المتداول",
    trending: "الرائج الآن", trendingNote: "بحث CoinGecko الرائج · عملات سولانا في الجدول موسومة 🔥",
    trendingDemo: "رائج تجريبي (من زخم البيانات التجريبية)", watchlistOnly: "قائمة المراقبة فقط", colWatch: "مراقبة",
    watch: "☆ راقب", watching: "★ قيد المراقبة", searchSolscan: "بحث في Solscan", rank: "الترتيب"
  }
};

const DEMO = [
  {id:"demo-alpha",symbol:"alfa",name:"Alpha Demo",image:"",current_price:0.042,market_cap:8200000,total_volume:1450000,fully_diluted_valuation:12000000,price_change_percentage_1h_in_currency:1.2,price_change_percentage_24h_in_currency:6.4,price_change_percentage_7d_in_currency:18.2,ath_change_percentage:-62,circulating_supply:195000000,sparkline_in_7d:{price:[0.035,0.036,0.038,0.037,0.040,0.041,0.042]}},
  {id:"demo-beta",symbol:"beta",name:"Beta Demo",image:"",current_price:0.00091,market_cap:2400000,total_volume:65000,fully_diluted_valuation:21000000,price_change_percentage_1h_in_currency:-3.1,price_change_percentage_24h_in_currency:-31.5,price_change_percentage_7d_in_currency:-48.0,ath_change_percentage:-94,circulating_supply:2600000000,sparkline_in_7d:{price:[0.0018,0.0016,0.0014,0.0012,0.0011,0.0010,0.00091]}},
  {id:"demo-gamma",symbol:"gama",name:"Gamma Demo",image:"",current_price:1.27,market_cap:31000000,total_volume:4200000,fully_diluted_valuation:39000000,price_change_percentage_1h_in_currency:0.4,price_change_percentage_24h_in_currency:2.1,price_change_percentage_7d_in_currency:5.6,ath_change_percentage:-38,circulating_supply:24400000,sparkline_in_7d:{price:[1.18,1.20,1.19,1.22,1.24,1.25,1.27]}},
  {id:"demo-delta",symbol:"dlta",name:"Delta Demo",image:"",current_price:0.215,market_cap:12500000,total_volume:310000,fully_diluted_valuation:15000000,price_change_percentage_1h_in_currency:-0.8,price_change_percentage_24h_in_currency:-4.9,price_change_percentage_7d_in_currency:11.3,ath_change_percentage:-71,circulating_supply:58000000,sparkline_in_7d:{price:[0.19,0.20,0.21,0.20,0.22,0.23,0.215]}},
  {id:"demo-epsilon",symbol:"epsi",name:"Epsilon Demo",image:"",current_price:0.0084,market_cap:5600000,total_volume:980000,fully_diluted_valuation:7400000,price_change_percentage_1h_in_currency:2.6,price_change_percentage_24h_in_currency:14.8,price_change_percentage_7d_in_currency:32.5,ath_change_percentage:-55,circulating_supply:666000000,sparkline_in_7d:{price:[0.0061,0.0064,0.0069,0.0072,0.0076,0.0080,0.0084]}},
  {id:"demo-zeta",symbol:"zeta",name:"Zeta Demo",image:"",current_price:0.64,market_cap:19800000,total_volume:540000,fully_diluted_valuation:72000000,price_change_percentage_1h_in_currency:-1.4,price_change_percentage_24h_in_currency:-9.2,price_change_percentage_7d_in_currency:-16.7,ath_change_percentage:-81,circulating_supply:30900000,sparkline_in_7d:{price:[0.78,0.75,0.73,0.70,0.68,0.66,0.64]}},
  {id:"demo-eta",symbol:"eta",name:"Eta Demo",image:"",current_price:0.0037,market_cap:1100000,total_volume:210000,fully_diluted_valuation:1300000,price_change_percentage_1h_in_currency:0.9,price_change_percentage_24h_in_currency:3.8,price_change_percentage_7d_in_currency:9.4,ath_change_percentage:-47,circulating_supply:297000000,sparkline_in_7d:{price:[0.0033,0.0034,0.0034,0.0035,0.0036,0.0036,0.0037]}},
  {id:"demo-theta",symbol:"thta",name:"Theta Demo",image:"",current_price:2.85,market_cap:44200000,total_volume:6100000,fully_diluted_valuation:51000000,price_change_percentage_1h_in_currency:-0.3,price_change_percentage_24h_in_currency:1.6,price_change_percentage_7d_in_currency:-2.8,ath_change_percentage:-29,circulating_supply:15500000,sparkline_in_7d:{price:[2.92,2.90,2.88,2.91,2.87,2.86,2.85]}},
  {id:"demo-iota",symbol:"iota",name:"Iota Demo",image:"",current_price:0.00028,market_cap:890000,total_volume:76000,fully_diluted_valuation:6400000,price_change_percentage_1h_in_currency:4.1,price_change_percentage_24h_in_currency:27.9,price_change_percentage_7d_in_currency:61.2,ath_change_percentage:-88,circulating_supply:3178000000,sparkline_in_7d:{price:[0.00016,0.00018,0.00021,0.00020,0.00024,0.00026,0.00028]}},
  {id:"demo-kappa",symbol:"kapa",name:"Kappa Demo",image:"",current_price:0.117,market_cap:6700000,total_volume:890000,fully_diluted_valuation:9200000,price_change_percentage_1h_in_currency:0.2,price_change_percentage_24h_in_currency:-1.9,price_change_percentage_7d_in_currency:4.7,ath_change_percentage:-58,circulating_supply:57200000,sparkline_in_7d:{price:[0.112,0.114,0.113,0.115,0.116,0.116,0.117]}},
  {id:"demo-lambda",symbol:"lmda",name:"Lambda Demo",image:"",current_price:0.052,market_cap:15400000,total_volume:390000,fully_diluted_valuation:19800000,price_change_percentage_1h_in_currency:-2.2,price_change_percentage_24h_in_currency:-13.6,price_change_percentage_7d_in_currency:-21.4,ath_change_percentage:-76,circulating_supply:296000000,sparkline_in_7d:{price:[0.066,0.064,0.061,0.059,0.056,0.054,0.052]}},
  {id:"demo-mu",symbol:"mu",name:"Mu Demo",image:"",current_price:0.91,market_cap:9300000,total_volume:1240000,fully_diluted_valuation:11700000,price_change_percentage_1h_in_currency:1.7,price_change_percentage_24h_in_currency:8.9,price_change_percentage_7d_in_currency:22.1,ath_change_percentage:-41,circulating_supply:10200000,sparkline_in_7d:{price:[0.74,0.78,0.81,0.84,0.87,0.89,0.91]}}
];

let lang = localStorage.getItem("lts-lang") || "en";
let tokens = [];
let live = false;
let trending = [];
let watchlist = new Set();
try { watchlist = new Set(JSON.parse(localStorage.getItem("lts-watchlist") || "[]")); } catch(e) { watchlist = new Set(); }
function saveWatchlist(){ localStorage.setItem("lts-watchlist", JSON.stringify([...watchlist])); }
function toggleWatch(id){ watchlist.has(id) ? watchlist.delete(id) : watchlist.add(id); saveWatchlist(); render(); }

const $ = (id) => document.getElementById(id);
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;

function fmtUSD(n){
  if(n == null || isNaN(n) || n === 0) return "—";
  if(Math.abs(n) >= 1e9) return "$" + (n/1e9).toFixed(2) + "B";
  if(Math.abs(n) >= 1e6) return "$" + (n/1e6).toFixed(2) + "M";
  if(Math.abs(n) >= 1e3) return "$" + (n/1e3).toFixed(1) + "K";
  return "$" + n.toFixed(n < 1 ? 4 : 2);
}
function fmtPct(n){
  if(n == null || isNaN(n)) return "—";
  const cls = n >= 0 ? "pos" : "neg";
  return `<span class="${cls}" dir="ltr">${n >= 0 ? "+" : ""}${n.toFixed(1)}%</span>`;
}

/* Safety heuristic (0–100). Starts at 100, deducts for thin
   liquidity, dilution overhang, and extreme 24h moves. */
function safetyOf(c){
  let score = 100; const flags = [];
  const mcap = c.market_cap || 0, vol = c.total_volume || 0;
  const ratio = mcap > 0 ? vol / mcap : 0;
  if(ratio < 0.02){ score -= 35; flags.push({level:"bad", key:"flagThinLiquidity"}); }
  else if(ratio < 0.05){ score -= 15; flags.push({level:"warn", key:"flagThinLiquidity"}); }
  else if(ratio > 0.10){ flags.push({level:"good", key:"flagHealthyLiquidity"}); }
  const fdv = c.fully_diluted_valuation;
  if(fdv && mcap > 0 && fdv / mcap > 3){ score -= 25; flags.push({level:"warn", key:"flagDilution"}); }
  const ch24 = Math.abs(c.price_change_percentage_24h_in_currency || 0);
  if(ch24 > 25){ score -= 20; flags.push({level:"warn", key:"flagVolatility"}); }
  else if(ch24 > 12){ score -= 8; }
  if(flags.length === 0) flags.push({level:"good", key:"flagNoFlags"});
  return { score: Math.max(0, Math.min(100, Math.round(score))), flags, ratio };
}

function sparklineSVG(prices){
  if(!prices || prices.length < 2) return "—";
  const w = 90, h = 26, min = Math.min(...prices), max = Math.max(...prices);
  const range = (max - min) || 1;
  const pts = prices.map((p,i)=>`${(i/(prices.length-1)*w).toFixed(1)},${(h-2-((p-min)/range)*(h-4)).toFixed(1)}`).join(" ");
  const up = prices[prices.length-1] >= prices[0];
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline fill="none" stroke="${up ? "#34d399" : "#f87171"}" stroke-width="1.6" points="${pts}"/></svg>`;
}

function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $("langToggle").textContent = lang === "ar" ? "English" : "العربية";
  const badge = $("sourceBadge");
  badge.textContent = live ? t("liveMode") : t("demoMode");
  badge.className = "badge " + (live ? "live" : "demo");
  render();
}

function filtered(){
  const maxMcap = Number($("maxMcap").value);
  const minVol = Number($("minVolume").value);
  const q = $("searchInput").value.trim().toLowerCase();
  const sort = $("sortBy").value;
  const watchOnly = $("watchlistOnly") && $("watchlistOnly").checked;
  let rows = tokens.map(c => ({ c, s: safetyOf(c) }))
    .filter(({c}) => (c.market_cap || 0) > 0 && (c.market_cap || 0) <= maxMcap && (c.total_volume || 0) >= minVol)
    .filter(({c}) => !watchOnly || watchlist.has(c.id))
    .filter(({c}) => !q || c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q));
  rows.sort((a,b)=>{
    if(sort === "safety") return b.s.score - a.s.score;
    if(sort === "momentum") return (b.c.price_change_percentage_24h_in_currency||0) - (a.c.price_change_percentage_24h_in_currency||0);
    if(sort === "volume") return (b.c.total_volume||0) - (a.c.total_volume||0);
    return (b.c.market_cap||0) - (a.c.market_cap||0);
  });
  return rows;
}

function render(){
  const rows = filtered();
  $("maxMcapLabel").textContent = fmtUSD(Number($("maxMcap").value));
  $("minVolumeLabel").textContent = fmtUSD(Number($("minVolume").value));
  const scores = rows.map(r=>r.s.score).sort((a,b)=>a-b);
  const median = scores.length ? scores[Math.floor(scores.length/2)] : 0;
  const flagged = rows.filter(r=>r.s.score < 55).length;
  const vol = rows.reduce((sum,r)=>sum + (r.c.total_volume||0), 0);
  $("statsRow").innerHTML = [
    [rows.length, t("statTokens")], [median, t("statMedianSafety")],
    [flagged, t("statFlagged")], [fmtUSD(vol), t("statVolume")]
  ].map(([v,l])=>`<div class="stat"><b>${v}</b><span>${l}</span></div>`).join("");

  const trendingIds = new Set(trending.map(x=>x.id));
  $("tokenRows").innerHTML = rows.map(({c,s})=>{
    const cls = s.score >= 75 ? "good" : s.score >= 55 ? "warn" : "bad";
    const img = c.image ? `<img src="${c.image}" alt="" onerror="this.style.display='none'">` : "";
    const star = watchlist.has(c.id) ? "★" : "☆";
    const fire = trendingIds.has(c.id) ? " 🔥" : "";
    return `<tr data-id="${c.id}">
      <td><button class="star-btn" data-watch="${c.id}" aria-label="watch">${star}</button></td>
      <td><div class="token-cell">${img}<div><strong>${c.name}${fire}</strong><small>${c.symbol.toUpperCase()}</small></div></div></td>
      <td>${fmtUSD(c.current_price)}</td>
      <td>${fmtPct(c.price_change_percentage_1h_in_currency)}</td>
      <td>${fmtPct(c.price_change_percentage_24h_in_currency)}</td>
      <td>${fmtPct(c.price_change_percentage_7d_in_currency)}</td>
      <td>${fmtUSD(c.market_cap)}</td>
      <td>${fmtUSD(c.total_volume)}</td>
      <td>${(s.ratio*100).toFixed(1)}%</td>
      <td><span class="score ${cls}">${s.score}</span></td>
      <td>${sparklineSVG(c.sparkline_in_7d && c.sparkline_in_7d.price)}</td>
    </tr>`;
  }).join("");
  $("emptyState").classList.toggle("hidden", rows.length > 0);
  document.querySelectorAll("#tokenRows tr").forEach(tr=>{
    tr.addEventListener("click", ()=> openDrawer(tr.dataset.id));
  });
  document.querySelectorAll("[data-watch]").forEach(btn=>{
    btn.addEventListener("click", (e)=>{ e.stopPropagation(); toggleWatch(btn.dataset.watch); });
  });
  renderTrending();
}

function renderTrending(){
  const strip = $("trendingStrip"); if(!strip) return;
  if(!trending.length){ strip.innerHTML = `<span class="muted">${t("trendingDemo")}</span>`; return; }
  strip.innerHTML = trending.slice(0,7).map(x=>{
    const inTable = tokens.some(c=>c.id === x.id);
    const rank = x.market_cap_rank ? ` · #${x.market_cap_rank}` : "";
    return `<button class="trend-chip" data-trend="${x.id}">${x.thumb ? `<img src="${x.thumb}" alt="" onerror="this.style.display='none'">` : ""}<span>${x.symbol.toUpperCase()}</span><small>${x.name}${rank}</small>${inTable ? "<span>🔥</span>" : ""}</button>`;
  }).join("");
  strip.querySelectorAll("[data-trend]").forEach(chip=>{
    chip.addEventListener("click", ()=>{
      const id = chip.dataset.trend;
      if(tokens.some(c=>c.id === id)) openDrawer(id);
      else window.open(`https://www.coingecko.com/en/coins/${id}`, "_blank", "noopener");
    });
  });
}

function openDrawer(id){
  const c = tokens.find(x=>x.id === id); if(!c) return;
  const s = safetyOf(c);
  const cls = s.score >= 75 ? "good" : s.score >= 55 ? "warn" : "bad";
  $("drawerBody").innerHTML = `
    <h2>${c.name} <small class="muted">${c.symbol.toUpperCase()}</small></h2>
    <p><span class="score ${cls}">${s.score}</span> ${t("safetyScore")} · ${t("momentum")}: ${fmtPct(c.price_change_percentage_24h_in_currency)}</p>
    <p>${t("colPrice")}: <strong>${fmtUSD(c.current_price)}</strong><br>
    ${t("colMcap")}: ${fmtUSD(c.market_cap)} · ${t("fdv")}: ${fmtUSD(c.fully_diluted_valuation)}<br>
    ${t("colVolume")}: ${fmtUSD(c.total_volume)} · ${t("colLiquidity")}: ${(s.ratio*100).toFixed(1)}%<br>
    ${t("athChange")}: ${fmtPct(c.ath_change_percentage)} · ${t("circulating")}: ${c.circulating_supply ? Number(c.circulating_supply).toLocaleString() : "—"}</p>
    ${s.flags.map(f=>`<div class="flag ${f.level}">${t(f.key)}</div>`).join("")}
    <p><button class="btn ghost" id="drawerWatch">${watchlist.has(c.id) ? t("watching") : t("watch")}</button></p>
    <p><a href="https://www.coingecko.com/en/coins/${c.id}" target="_blank" rel="noopener">${t("viewCoinGecko")} ↗</a><br>
    <a href="https://solscan.io/search?q=${encodeURIComponent(c.symbol)}" target="_blank" rel="noopener">${t("searchSolscan")} ↗</a></p>`;
  $("drawer").classList.remove("hidden");
  const dw = $("drawerWatch");
  if(dw) dw.addEventListener("click", ()=>{ toggleWatch(c.id); openDrawer(c.id); });
}

async function cgGet(key, path){
  const res = await fetch("https://pro-api.coingecko.com/api/v3" + path, { headers: { "x-cg-pro-api-key": key } });
  if(!res.ok) throw new Error("CoinGecko " + res.status);
  return res.json();
}

async function loadLive(key){
  const markets = (cat)=>`/coins/markets?vs_currency=usd&category=${encodeURIComponent(cat)}&order=volume_desc&per_page=100&page=1&sparkline=true&price_change_percentage=1h,24h,7d`;
  try{
    const data = await cgGet(key, markets("solana-ecosystem"));
    if(Array.isArray(data) && data.length) return data;
    throw new Error("Empty category");
  }catch(e){
    /* Category id fallback: ask CoinGecko for its category list and
       pick the Solana ecosystem id it actually publishes. */
    const cats = await cgGet(key, "/coins/categories/list");
    const sol = (cats || []).find(c=>/solana/i.test(c.category_id || "") || /solana/i.test(c.name || ""));
    if(!sol) throw e;
    const data = await cgGet(key, markets(sol.category_id));
    if(!Array.isArray(data) || data.length === 0) throw new Error("Empty response");
    return data;
  }
}

async function loadTrending(key){
  const data = await cgGet(key, "/search/trending");
  return ((data && data.coins) || []).map(x=>({
    id: x.item.id, symbol: x.item.symbol, name: x.item.name,
    thumb: x.item.thumb || "", market_cap_rank: x.item.market_cap_rank || null
  }));
}

function demoTrending(){
  return [...DEMO].sort((a,b)=>(b.price_change_percentage_24h_in_currency||0)-(a.price_change_percentage_24h_in_currency||0))
    .slice(0,4).map(c=>({ id:c.id, symbol:c.symbol, name:c.name, thumb:"", market_cap_rank:null }));
}

async function refresh(){
  const key = localStorage.getItem("lts-cg-key");
  if(key){
    try{
      tokens = await loadLive(key); live = true;
      $("keyStatus").textContent = "";
      try{ trending = await loadTrending(key); }catch(e){ trending = []; }
    }catch(e){
      tokens = DEMO; live = false; trending = demoTrending();
      $("keyStatus").textContent = t("keyFailed");
    }
  } else { tokens = DEMO; live = false; trending = demoTrending(); }
  $("updatedAt").textContent = t("updated") + ": " + new Date().toLocaleTimeString(lang === "ar" ? "ar-JO" : "en-US");
  applyLang();
}

$("keyForm").addEventListener("submit", (e)=>{
  e.preventDefault();
  const key = $("keyInput").value.trim();
  if(!key) return;
  localStorage.setItem("lts-cg-key", key);
  $("keyInput").value = "";
  $("keyStatus").textContent = t("keySaved");
  refresh();
});
$("clearKey").addEventListener("click", ()=>{
  localStorage.removeItem("lts-cg-key");
  $("keyStatus").textContent = t("keyCleared");
  refresh();
});
$("refreshBtn").addEventListener("click", refresh);
$("langToggle").addEventListener("click", ()=>{
  lang = lang === "ar" ? "en" : "ar";
  localStorage.setItem("lts-lang", lang);
  applyLang();
});
["maxMcap","minVolume","sortBy","searchInput","watchlistOnly"].forEach(id=>{
  const el = $(id); if(el) el.addEventListener("input", render);
});
$("drawerClose").addEventListener("click", ()=> $("drawer").classList.add("hidden"));

refresh();
