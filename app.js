(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  /* ---------- 아이콘 ---------- */
  function svg(p, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + (extra || "") + '</svg>'; }
  var CLOUD = '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6.2 11.5 3.3 3.3 0 0 0 7 18z"/>';
  var WX_ICON = {
    clear: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    cloud: svg(CLOUD),
    fog: svg('<path d="M4 8h16M2 12h16M6 16h16M4 20h12"/>'),
    rain: svg('<path d="M7 14h10a4 4 0 0 0 .5-8A6 6 0 0 0 6.2 7.5 3.3 3.3 0 0 0 7 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>'),
    snow: svg('<path d="M7 14h10a4 4 0 0 0 .5-8A6 6 0 0 0 6.2 7.5 3.3 3.3 0 0 0 7 14z"/><path d="M8 18h.01M12 20h.01M16 18h.01"/>'),
    storm: svg('<path d="M7 14h10a4 4 0 0 0 .5-8A6 6 0 0 0 6.2 7.5 3.3 3.3 0 0 0 7 14z"/><path d="M12 14l-2 4h3l-2 4"/>')
  };
  var SLOT_ICON = {
    outer: svg('<path d="M8 3l4 3 4-3 4 4-2 4-2-1v11H8V10l-2 1-2-4z"/>'),
    top: svg('<path d="M8 3L3 7l2 4 3-1v11h8V10l3 1 2-4-5-4c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z"/>'),
    bottom: svg('<path d="M7 3h10l1 18h-4l-2-10-2 10H6z"/>'),
    shoe: svg('<path d="M3 18v-6l4-1 3 3 5 1c3 .5 6 1.5 6 4v1H3z"/>'),
    acc: svg('<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v7a2 2 0 0 0 4 0"/>'),
    none: svg('<path d="M6 12h12"/>')
  };

  /* ---------- 데이터 ---------- */
  var COND = {
    clear: { label: "맑음", phrase: "맑은" }, cloud: { label: "흐림", phrase: "흐린" },
    fog: { label: "안개", phrase: "안개 낀" }, rain: { label: "비", phrase: "비가 내리는" },
    snow: { label: "눈", phrase: "눈이 오는" }, storm: { label: "뇌우", phrase: "천둥·번개가 치는" }
  };
  var CITIES = [
    ["서울", 37.57, 126.98], ["인천", 37.46, 126.71], ["부산", 35.18, 129.08], ["대구", 35.87, 128.6],
    ["대전", 36.35, 127.38], ["광주", 35.16, 126.85], ["제주", 33.5, 126.53], ["뉴욕", 40.71, -74.01]
  ];
  var EVENTS = [
    { id: "biz", label: "출근·비즈니스", st: 0 }, { id: "date", label: "데이트", st: 0 },
    { id: "formal", label: "결혼식·경조사", st: 0 }, { id: "interview", label: "면접", st: 0 },
    { id: "outing", label: "나들이·여행", st: 1 }, { id: "casual", label: "주말 캐주얼", st: 1 },
    { id: "workout", label: "운동", st: 2 }
  ];
  var BANDS = [-5, 2, 8, 13, 18, 23, 28];
  var BAND_NAME = ["혹한", "한겨울", "겨울", "쌀쌀함", "선선함", "포근함", "더움", "무더위"];
  /* [정장·세미, 캐주얼, 운동] */
  var OUTER = [
    ["헤비 울 코트", "롱패딩", "경량 패딩 + 방풍 재킷"], ["더블 울 코트", "숏패딩", "플리스 + 방풍 재킷"],
    ["울 코트", "푸퍼 재킷", "기모 집업 + 바람막이"], ["트렌치 코트", "가죽 · 항공 재킷", "바람막이"],
    ["블레이저 · 얇은 가디건", "데님 재킷 · 가디건", "얇은 바람막이"], ["얇은 블레이저 (실내용)", "셔츠 겉옷 (없어도 됨)", null],
    [null, null, null], [null, null, null]
  ];
  var TOP = [
    ["히트텍 + 터틀넥 니트", "히트텍 + 두꺼운 니트", "기모 긴팔 이너"], ["셔츠 + 두꺼운 니트", "기모 맨투맨", "기모 긴팔 티"],
    ["셔츠 + 니트", "맨투맨 · 니트", "긴팔 기능성 티"], ["셔츠 + 얇은 니트", "얇은 맨투맨 · 긴팔 티", "긴팔 기능성 티"],
    ["셔츠 · 얇은 니트", "긴팔 티 · 셔츠", "긴팔 기능성 티"], ["셔츠 · 폴로", "반팔 · 얇은 긴팔 티", "반팔 기능성 티"],
    ["반팔 셔츠 · 폴로", "반팔 티", "민소매 · 반팔 기능성 티"], ["린넨 반팔 셔츠", "통풍 좋은 반팔 티", "땀 배출 민소매 티"]
  ];
  var BOTTOM = [
    ["기모 울 슬랙스", "기모 팬츠 · 두꺼운 데님", "기모 트레이닝 팬츠"], ["울 슬랙스", "두꺼운 데님 · 코듀로이", "기모 레깅스"],
    ["울 슬랙스", "데님 · 코듀로이", "트레이닝 팬츠"], ["슬랙스", "데님 · 치노", "트레이닝 팬츠"],
    ["슬랙스 · 치노", "데님 · 치노", "조거 팬츠"], ["면 슬랙스", "면 치노 · 연청 데님", "얇은 트레이닝 팬츠"],
    ["얇은 슬랙스", "린넨 · 면 반바지", "러닝 쇼츠"], ["린넨 슬랙스", "반바지", "러닝 쇼츠"]
  ];
  var SHOE = [
    ["가죽 첼시부츠", "방한 워커 · 부츠", "러닝화 + 기모 양말"], ["가죽 첼시부츠", "방한 워커 · 부츠", "러닝화 + 기모 양말"],
    ["가죽 첼시부츠 · 앵클부츠", "워커 · 부츠", "러닝화"], ["더비 · 로퍼 구두", "스니커즈", "러닝화"],
    ["더비 · 로퍼 구두", "스니커즈", "러닝화"], ["로퍼 · 더비 구두", "스니커즈", "러닝화"],
    ["로퍼 구두", "스니커즈 · 샌들", "통풍 러닝화"], ["로퍼 구두", "스니커즈 · 샌들", "통풍 러닝화"]
  ];
  var RAIN_SHOE = {
    biz: "레인부츠 (사무실에서 구두로 갈아 신기)", date: "방수 첼시부츠 · 레인부츠",
    formal: "방수 가죽 구두 + 식장용 여벌 구두", interview: "방수 구두 + 여분 양말",
    outing: "레인부츠 · 방수 신발", casual: "레인부츠 · 방수 스니커즈", workout: "방수 러닝화"
  };
  var RAIN_OUTER = ["방수 트렌치 · 레인코트", "후드 레인재킷 · 레인코트", "방수 러닝 재킷"];

  /* ---------- 날씨 ---------- */
  var days = [
    { label: "오늘", hi: 11, lo: 4, cond: "rain", pop: 80, wind: 14, src: "예시 날씨" },
    { label: "내일", hi: 15, lo: 7, cond: "clear", pop: 10, wind: 9, src: "예시 날씨" },
    { label: "모레", hi: 9, lo: 2, cond: "cloud", pop: 30, wind: 20, src: "예시 날씨" }
  ];
  var S = { day: 0, ev: "biz", sens: 0, city: 0 };
  var sv = store("of.ev"); if (sv && EVENTS.some(function (e) { return e.id === sv; })) S.ev = sv;
  sv = store("of.sens"); if (sv === "-1" || sv === "0" || sv === "1") S.sens = +sv;
  sv = store("of.city"); if (sv && CITIES[+sv]) S.city = +sv;

  function codeToCond(c) {
    if (c <= 1) return "clear"; if (c <= 3) return "cloud"; if (c === 45 || c === 48) return "fog";
    if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) return "rain";
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return "snow"; if (c >= 95) return "storm"; return "cloud";
  }
  function timeoutFetch(url, ms) {
    var c = new AbortController(); var t = setTimeout(function () { c.abort(); }, ms);
    return fetch(url, { signal: c.signal }).then(function (r) { clearTimeout(t); if (!r.ok) throw new Error("http"); return r.json(); });
  }
  function loadLive(lat, lon, name) {
    setStatus("날씨를 불러오는 중…");
    var u = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=auto&forecast_days=3";
    return timeoutFetch(u, 6000).then(function (j) {
      var d = j.daily, L = ["오늘", "내일", "모레"];
      days = L.map(function (l, i) {
        return { label: l, hi: Math.round(d.temperature_2m_max[i]), lo: Math.round(d.temperature_2m_min[i]),
          cond: codeToCond(d.weather_code[i]), pop: Math.round(d.precipitation_probability_max[i] || 0),
          wind: Math.round(d.wind_speed_10m_max[i]), src: "실시간 · " + name };
      });
      $("where").textContent = name; setStatus(""); renderAll();
    }).catch(function () {
      setStatus("실시간 날씨를 불러오지 못해 예시 날씨를 보여드려요. 아래 '날씨 직접 입력'으로 바꿀 수 있어요.");
    });
  }
  function setStatus(t) { $("status").textContent = t; }

  /* ---------- 추천 엔진 ---------- */
  function bandOf(t) { var i = 0; while (i < BANDS.length && t >= BANDS[i]) i++; return i; }
  function recommend(d, ev, sens) {
    var st = ev.st, hiLoGap = d.hi - d.lo;
    var ref = d.hi * 0.6 + d.lo * 0.4;
    if (d.wind >= 25) ref -= 2;
    if (d.cond === "clear" && d.hi >= 24) ref += 1;
    ref -= sens * 3;                         // 추위 많이 탐(-1) → 더 따뜻하게, 더위 많이 탐(+1) → 더 가볍게
    ref = Math.round(ref * 10) / 10;
    var b = bandOf(ref), wet = d.cond === "rain" || d.cond === "storm", snow = d.cond === "snow";
    var items = [], notes = [], avoid = [];
    var outer = OUTER[b][st], top = TOP[b][st], bottom = BOTTOM[b][st], shoe = SHOE[b][st];
    var outerWhy = "기온 " + BAND_NAME[b] + " 기준", shoeWhy = "", botWhy = "";

    if (ev.id === "formal") { top = b >= 6 ? "드레스 셔츠 (수트 상의는 들고 가기)" : "드레스 셔츠 + 수트 재킷"; bottom = "수트 팬츠 (같은 원단)"; if (b >= 4 && b <= 5) outer = "수트 재킷 + 가벼운 코트"; }
    if (ev.id === "interview") { top = "흰색 · 연하늘 드레스 셔츠"; bottom = "네이비 · 차콜 슬랙스 (수트)"; shoe = "검정 · 짙은 갈색 옥스포드"; if (b >= 4) outer = "수트 재킷"; }
    if (ev.id === "outing") shoe = b >= 3 ? "오래 걸어도 편한 스니커즈" : shoe;

    if (wet) {
      outer = b <= 2 ? "방수 처리된 두꺼운 아우터 (코트 · 패딩)" : (b >= 6 ? "얇은 레인재킷 · 우비" : RAIN_OUTER[st]);
      outerWhy = "비를 막는 방수 소재";
      shoe = RAIN_SHOE[ev.id]; shoeWhy = "물웅덩이에도 젖지 않게";
      botWhy = "밑단은 발목 위 · 짙은 색";
      if (b >= 3 && st === 0 && ev.id === "biz") botWhy = "물 튐이 티 나지 않는 짙은 색";
    } else if (snow) {
      shoe = "방수 방한 부츠 (미끄럼 방지 밑창)"; shoeWhy = "눈길에 미끄러지지 않게";
      if (b >= 3) outer = "방수 아우터 (코트 · 패딩)";
      outerWhy = "눈에 젖지 않는 소재";
    }
    if (outer) items.push({ slot: "겉옷", ico: "outer", nm: outer, why: outerWhy });
    else items.push({ slot: "겉옷", ico: "none", nm: "겉옷 없이", why: "겉옷이 필요 없는 기온", none: 1 });
    items.push({ slot: "상의", ico: "top", nm: top, why: "" });
    items.push({ slot: "하의", ico: "bottom", nm: bottom, why: botWhy });
    items.push({ slot: "신발", ico: "shoe", nm: shoe, why: shoeWhy });

    var acc = null, accWhy = "";
    if (d.cond === "storm" || (wet && d.wind >= 30)) { acc = "우산 대신 후드 레인코트"; accWhy = "강풍에는 우산이 뒤집혀요"; }
    else if (wet) { acc = "장우산 + 가방 방수 커버"; accWhy = "강수확률 " + d.pop + "%"; }
    else if (snow) { acc = "장갑 · 모자"; accWhy = "눈 오는 날 체온 유지"; }
    else if (b <= 1) { acc = "목도리 · 장갑 · 비니"; accWhy = "체감이 가장 낮은 날"; }
    else if (b === 2) { acc = "목도리 · 장갑"; accWhy = "아침저녁 바람 대비"; }
    else if (b >= 5 && (d.cond === "clear" || d.cond === "cloud")) { acc = "선글라스 · 모자 · 자외선 차단제"; accWhy = "한낮 햇빛 대비"; }
    else if (b === 3 && st === 0) { acc = "얇은 스카프 (선택)"; accWhy = "목 주변만 막아도 따뜻해요"; }
    if (acc) items.push({ slot: "소품", ico: "acc", nm: acc, why: accWhy });

    if (hiLoGap >= 8 && !wet) notes.push("일교차가 " + hiLoGap + "도예요. 아침·저녁용으로 겹쳐 입고, 낮에는 벗을 수 있게 입으세요.");
    if (wet && d.cond === "storm") notes.push("천둥·번개가 있어요. 야외 일정은 줄이거나 실내로 옮기는 편이 좋아요.");
    if (d.wind >= 25 && !wet) notes.push("바람이 강해서 체감온도가 더 낮아요. 목을 감싸는 소품을 챙기세요.");
    if (sens === -1) notes.push("추위를 많이 탄다고 설정해서 한 단계 더 따뜻하게 맞췄어요.");
    if (sens === 1) notes.push("더위를 많이 탄다고 설정해서 한 단계 더 가볍게 맞췄어요.");

    if (ev.id === "biz" && wet) notes.push("출근길은 장화, 사무실에서는 구두로 갈아 신으면 가장 깔끔해요.");
    if (ev.id === "date") { notes.push("색은 하나만 포인트로 두고 신발은 깨끗한 걸 고르세요."); avoid.push("발이 아픈 새 신발", "너무 격식 있는 올블랙 정장"); }
    if (ev.id === "formal") { notes.push("경조사는 검정·진남색·차콜, 결혼식은 밝은 파스텔도 괜찮아요."); avoid.push("흰색 위주의 코디", "청바지 · 스니커즈", "과한 노출"); }
    if (ev.id === "interview") { notes.push("무채색·네이비로 통일하면 가장 안전해요."); avoid.push("튀는 색 · 큰 로고", wet ? "젖은 신발로 입장하기 (여분 양말 챙기기)" : "구겨진 셔츠"); }
    if (ev.id === "workout") { notes.push("운동 후 갈아입을 마른 상의를 챙기세요."); avoid.push("면 소재 (땀에 젖으면 식어요)"); if (wet || snow) notes.push("야외 운동은 미끄러우니 실내 운동으로 바꾸는 것도 방법이에요."); }
    if (ev.id === "outing") { notes.push("가벼운 크로스백과 보조배터리, 겹쳐 입기 좋은 얇은 옷이 유용해요."); avoid.push("새 신발", "굽 높은 신발"); }
    var cx = { b: b, st: st, id: ev.id, wet: wet, snow: snow };
    items.forEach(function (it) { if (!it.none) it.col = colorOf(it.slot, cx); });
    return { items: items, notes: notes, avoid: avoid, ref: ref, band: b };
  }


  /* ---------- 색상 ---------- */
  var K = {
    navy: ["네이비", "#1F2A44"], char: ["차콜", "#3A3F47"], blk: ["블랙", "#1B1B1B"], bei: ["베이지", "#C9B08B"],
    wht: ["화이트", "#F4F1EA"], lbl: ["라이트블루", "#BCD1E6"], dbr: ["다크브라운", "#4E3424"], mbr: ["브라운", "#6B4A32"],
    khk: ["카키", "#6E6B44"], ivy: ["아이보리", "#EDE6D6"], den: ["인디고 데님", "#3E5C86"], lden: ["연청 데님", "#8FAAC9"],
    gry: ["라이트그레이", "#C9CCD1"], mgy: ["그레이", "#8A8F96"], kch: ["치노 베이지", "#CBB99A"], lbe: ["라이트 베이지", "#D8CBB0"],
    bur: ["버건디", "#7A2E3A"], grn: ["포레스트 그린", "#2F4A3A"], sw: ["화이트", "#EDEDED"]
  };
  function colorOf(slot, c) {
    var b = c.b, st = c.st, id = c.id, wet = c.wet, snow = c.snow, k = K, r;
    if (slot === "겉옷") {
      if (id === "formal" || id === "interview") return k.navy;
      if (wet) return b <= 2 ? k.char : (b >= 6 ? k.lbl : (st === 0 ? k.navy : (st === 1 ? k.khk : k.navy)));
      if (b <= 2) return st === 0 ? k.char : (st === 1 ? k.blk : k.navy);
      if (b === 3) return st === 0 ? k.bei : (st === 1 ? k.dbr : k.navy);
      if (b === 4) return st === 0 ? k.navy : (st === 1 ? k.lden : k.gry);
      return st === 0 ? k.gry : k.lbl;
    }
    if (slot === "상의") {
      if (id === "formal" || id === "interview") return k.wht;
      if (b <= 2) return st === 0 ? k.ivy : (st === 1 ? k.mgy : k.blk);
      if (b === 3) return st === 0 ? k.lbl : (st === 1 ? k.ivy : k.wht);
      if (b >= 6 && st === 0) return k.lbl;
      return st === 1 && b >= 5 ? k.lbl : k.wht;
    }
    if (slot === "하의") {
      if (id === "formal" || id === "interview") return k.navy;
      if (st === 2) return k.blk;
      if (st === 0) return b <= 3 ? k.char : (b === 4 ? k.kch : (b === 5 ? k.kch : k.lbe));
      return b <= 4 ? k.den : (b === 5 ? k.lden : k.kch);
    }
    if (slot === "신발") {
      if (wet || snow) { if (id === "casual" || id === "outing") return k.grn; return k.blk; }
      if (id === "formal" || id === "interview") return k.blk;
      if (st === 2) return k.sw;
      if (st === 0) return b <= 2 ? k.blk : (b === 3 ? k.dbr : k.mbr);
      return b <= 2 ? k.blk : k.sw;
    }
    if (wet) return k.navy;
    if (snow || b <= 2) return k.bur;
    if (b === 3) return k.mgy;
    return k.blk;
  }
  function figure(items, wet) {
    var by = {}; items.forEach(function (i) { by[i.slot] = i; });
    function hex(slot, d) { return by[slot] && by[slot].col ? by[slot].col[1] : d; }
    function nm(slot) { return by[slot] && !by[slot].none ? by[slot].nm : ""; }
    var top = hex("상의", "#F4F1EA"), outC = by["겉옷"] && by["겉옷"].col ? by["겉옷"].col[1] : null, bot = hex("하의", "#3A3F47"), sh = hex("신발", "#1B1B1B"), um = hex("소품", "#1F2A44");
    var oN = nm("겉옷"), bN = nm("하의"), sN = nm("신발");
    var oK = !outC ? "" : /트렌치|레인코트/.test(oN) ? "trench" : /패딩|푸퍼/.test(oN) ? "puffer" : /블레이저/.test(oN) || /수트 재킷/.test(oN) ? "blazer" : /가디건/.test(oN) ? "cardi" : /코트/.test(oN) ? "coat" : "jacket";
    var bK = /반바지|쇼츠/.test(bN) ? "shorts" : /레깅스/.test(bN) ? "leggings" : /조거|트레이닝/.test(bN) ? "jogger" : /데님|코듀로이|청/.test(bN) ? "jeans" : "slacks";
    var sK = /부츠|워커/.test(sN) ? "boots" : /스니커즈|러닝화/.test(sN) ? "sneaker" : /샌들/.test(sN) ? "sandal" : "dress";
    var ln = ' stroke="rgba(0,0,0,.3)" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round"';
    var skin = "#D9C3AE", dk = "rgba(0,0,0,.28)";
    function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + ln + (extra || "") + '/>'; }
    function M(d, fill, extra) { return P(d, fill, extra) + '<g transform="translate(120 0) scale(-1 1)">' + P(d, fill, extra) + '</g>'; }
    var g = '<ellipse cx="60" cy="249" rx="30" ry="3.5" fill="rgba(0,0,0,.12)"/>';
    /* 다리 */
    var legEnd = sK === "boots" ? 214 : 236;
    if (bK === "shorts") { g += M("M46 236L58 236L58 168L45 168Z", skin); }
    else if (bK === "leggings") { g += M("M45 124L60 124L58 236L47 236Z", bot); }
    else if (bK === "jogger") { g += M("M41 124L60 124L59 214Q58 224 52 224L46 224Q43 224 43 214Z", bot); g += M("M43 222H58", "none", ' stroke="' + dk + '" stroke-width="3"'); g += M("M46 224L58 224L58 236L47 236Z", skin); }
    else if (bK === "jeans") { g += M("M40 124L60 124L59 " + legEnd + "L43 " + legEnd + "Z", bot); }
    else { g += M("M41 124L60 124L58.5 " + legEnd + "L45 " + legEnd + "Z", bot); g += M("M52 130L52 " + (legEnd - 4), "none", ' stroke="' + dk + '" stroke-width=".8"'); }
    if (bK === "shorts") g += M("M41 124L60 124L61 172L40 172Z", bot);
    /* 신발 */
    if (sK === "boots") g += M("M43 206L58 206L58 244L35 244Q33 238 43 234Z", sh) + M("M35 244H58", "none", ' stroke="' + dk + '" stroke-width="2"');
    else if (sK === "sneaker") g += M("M42 233L58 233L58 243L35 243Q33 237 42 233Z", sh) + M("M34 244.5H58", "none", ' stroke="#fff" stroke-width="2.6"') + M("M34 244.5H58", "none", ' stroke="' + dk + '" stroke-width=".6" transform="translate(0 1.4)"');
    else if (sK === "sandal") g += M("M42 238L58 238L58 243L36 243Z", sh);
    else g += M("M43 233L58 233L58 243L33 243Q33 236 43 233Z", sh) + M("M33 244H58", "none", ' stroke="' + dk + '" stroke-width="1.6"');
    /* 상의와 몸통 */
    g += P("M38 46Q60 39 82 46L80 126L40 126Z", top);
    g += M("M38 46L25 120L34 122L45 68Z", outC ? outC : top);
    g += P("M52 44L60 58L68 44Z", top, ' opacity=".9"');
    /* 겉옷 */
    if (oK) {
      var len = oK === "trench" || oK === "coat" ? 182 : oK === "puffer" ? 142 : 134, fl = oK === "trench" || oK === "coat" ? 8 : oK === "puffer" ? 2 : 0;
      g += M("M36 46L56 43L58 " + len + "L" + (34 - fl) + " " + len + "Z", outC);
      if (oK === "puffer") for (var y = 70; y < len - 6; y += 17) g += P("M" + (35) + " " + y + "L85 " + y, "none", ' stroke="' + dk + '" stroke-width="1"');
      if (oK === "trench") { g += P("M36 112L84 112", "none", ' stroke="' + dk + '" stroke-width="5"') + M("M54 44L45 70L58 64Z", outC, ' stroke-width="1.2"') + P("M58 116L62 116", "none", ' stroke="#fff" stroke-opacity=".6" stroke-width="3"'); }
      if (oK === "coat") g += M("M54 44L44 76L58 66Z", outC, ' stroke-width="1.2"');
      if (oK === "blazer") g += M("M54 44L46 80L58 74Z", outC, ' stroke-width="1.2"') + P("M62 100h0", "none", ' stroke="' + dk + '" stroke-width="3"');
      if (oK === "cardi") g += P("M52 44L60 120L68 44", "none", ' stroke="' + dk + '" stroke-width="1"');
      if (oK === "jacket") g += P("M60 44V" + len, "none", ' stroke="' + dk + '" stroke-width="1"') + M("M55 44L52 52", "none", ' stroke="' + dk + '"');
      g += M("M25 118L24 126L35 128L34 120Z", outC, "");
    } else {
      g += M("M25 118L24 126L35 128L34 120Z", skin);
    }
    /* 머리 */
    g += '<rect x="56" y="30" width="8" height="14" rx="3" fill="' + skin + '"/>';
    g += '<ellipse cx="60" cy="21" rx="9.5" ry="11" fill="' + skin + '"' + ln + '/>';
    g += '<path d="M49 20Q48 6 60 6Q72 6 71 20Q67 11 60 12Q53 11 49 20Z" fill="#2b2420"/>';
    var u = "";
    if (wet) u = '<path d="M6 40Q60 -22 114 40Q101 31 87 40Q74 31 60 40Q46 31 33 40Q19 31 6 40Z" fill="' + um + '"' + ln + '/><path d="M60 40V150" stroke="#555" stroke-width="2"/><path d="M60 150q0 5 -5 5" fill="none" stroke="#555" stroke-width="2"/>';
    return '<svg viewBox="0 ' + (wet ? 0 : 22) + ' 120 ' + (wet ? 282 : 240) + '" role="img" aria-label="추천 착장 일러스트">' + u + '<g transform="translate(0 ' + (wet ? 26 : 6) + ')">' + g + '</g></svg>';
  }
  function lum(hex) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (0.299 * r + 0.587 * g + 0.114 * b) / 255; }
  function imgSearch(q) { return "https://www.pinterest.com/search/pins/?q=" + encodeURIComponent(q) + "&rs=typed"; }
  function short(t) { return t.replace(/방수 처리된 |방수 /g, "").replace(/\(.*?\)/g, "").split(/[·+]/)[0].replace(/\s+/g, " ").trim(); }
  var EVQ = { biz: "출근룩", date: "데이트룩", formal: "하객룩", interview: "면접룩", outing: "여행 코디", casual: "주말 데일리룩", workout: "운동복 코디" };
  var EN_ITEM = [
    [/트렌치/, "trench coat"], [/레인코트|레인재킷|우비/, "raincoat"], [/수트 재킷/, "suit jacket"], [/블레이저/, "blazer"], [/가디건/, "cardigan"],
    [/패딩|푸퍼/, "puffer jacket"], [/데님 재킷/, "denim jacket"], [/가죽|항공/, "leather jacket"], [/바람막이/, "windbreaker"], [/플리스/, "fleece jacket"],
    [/코트/, "wool coat"], [/러닝 재킷|재킷/, "jacket"], [/셔츠 \+ 니트|셔츠 · 얇은 니트/, "shirt and knit sweater"], [/터틀넥/, "turtleneck sweater"],
    [/드레스 셔츠/, "dress shirt"], [/셔츠/, "button up shirt"], [/폴로/, "polo shirt"], [/니트/, "knit sweater"], [/맨투맨|후디/, "sweatshirt"], [/반팔|티/, "t-shirt"],
    [/수트 팬츠|수트\)?/, "suit trousers"], [/슬랙스/, "trousers"], [/데님|청|코듀로이/, "jeans"], [/치노/, "chinos"], [/조거/, "joggers"], [/레깅스/, "leggings"],
    [/반바지|쇼츠/, "shorts"], [/트레이닝/, "track pants"], [/첼시부츠/, "chelsea boots"], [/레인부츠|장화/, "rain boots"], [/워커/, "combat boots"], [/부츠/, "boots"],
    [/러닝화/, "running shoes"], [/스니커즈/, "sneakers"], [/샌들/, "sandals"], [/옥스포드/, "oxford shoes"], [/로퍼/, "loafers"], [/더비|구두/, "derby shoes"],
    [/우산/, "umbrella"], [/목도리/, "scarf"], [/선글라스/, "sunglasses"]
  ];
  var EN_COL = { "네이비": "navy", "차콜": "charcoal", "블랙": "black", "베이지": "beige", "화이트": "white", "라이트블루": "light blue", "다크브라운": "dark brown", "브라운": "brown", "카키": "khaki", "아이보리": "ivory", "인디고 데님": "indigo", "연청 데님": "light wash", "라이트그레이": "light gray", "그레이": "gray", "치노 베이지": "beige", "라이트 베이지": "beige", "버건디": "burgundy", "포레스트 그린": "forest green" };
  var EN_EV = { biz: "business casual outfit", date: "date night outfit", formal: "wedding guest outfit", interview: "interview outfit", outing: "travel outfit", casual: "casual weekend outfit", workout: "workout outfit" };
  function enItem(nm) { for (var i = 0; i < EN_ITEM.length; i++) if (EN_ITEM[i][0].test(nm)) return EN_ITEM[i][1]; return ""; }
  function enQ(col, nm) { return ((EN_COL[col] || "") + " " + enItem(nm)).trim(); }
  function clean(t) { return t.replace(/\(.*?\)/g, "").replace(/\s+/g, " ").trim(); }

  var LOOKS = {
    biz: { rain: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191149_5d3c4a3b-5e21-44a4-b98d-c903e7dbd891.png", clear: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191149_6211e7e6-3670-496d-b26d-baddb36a94ad.png" },
    date: { rain: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191149_b486c786-4984-44e6-98ed-071a891d9837.png", clear: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191150_ac01e3f3-087d-4a7f-a59f-25aa94c749b4.png" },
    formal: { rain: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191150_b34e79bc-53ac-412d-9f30-1b98bef78fd9.png", clear: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191151_b7fb966d-9c67-4989-a4a5-19c703c3a9d3.png" },
    interview: { rain: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191152_f448abc1-eecc-4576-87fb-dc311e485e5c.png", clear: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191152_0bf2a8cf-c1dd-4d73-bdd2-d192d7ce5cd9.png" },
    outing: { rain: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191153_0800805a-b32d-43e7-a5ce-055efddb3263.png", clear: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191153_b0f55ff0-dad5-4bec-8075-dfe1862da351.png" },
    casual: { rain: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191153_5976e907-f331-4f0a-92fc-648d33c76091.png", clear: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191154_20cdebe0-562e-4199-987a-f335acfb5a2f.png" },
    workout: { rain: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191200_ddd19b2f-a2c4-49da-9299-e43d54183bf7.png", clear: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_191200_3caae474-ad92-4b40-b700-374ca293079b.png" },
  };

  /* ---------- 렌더 ---------- */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var lastText = "";

  function renderAll() { renderTabs(); renderWeather(); renderLook(); syncManual(); }

  function renderTabs() {
    var box = $("days"); box.textContent = "";
    days.forEach(function (d, i) {
      var b = el("button", null, d.label); b.type = "button"; b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === S.day ? "true" : "false");
      b.addEventListener("click", function () { S.day = i; renderAll(); });
      box.appendChild(b);
    });
  }
  function renderWeather() {
    var d = days[S.day], r = recommend(d, evObj(), S.sens);
    document.documentElement.setAttribute("data-cond", d.cond);
    $("glyph").innerHTML = WX_ICON[d.cond];
    $("hi").textContent = d.hi; $("lo").textContent = d.lo + "°";
    $("pop").textContent = d.pop + "%"; $("wind").textContent = d.wind + "km/h";
    $("ref").textContent = r.ref + "°";
    $("condLabel").textContent = COND[d.cond].label; $("src").textContent = d.src;
  }
  function evObj() { return EVENTS.filter(function (e) { return e.id === S.ev; })[0]; }
  function renderLook() {
    var d = days[S.day], ev = evObj(), r = recommend(d, ev, S.sens);
    $("lookTitle").textContent = ev.label + " 착장";
    var core = r.items.filter(function (i) { return !i.none && i.slot !== "소품"; }).map(function (i) { return i.nm; });
    var s1 = d.label + "은 " + COND[d.cond].phrase + " 날씨로, 최고 " + d.hi + "도 · 최저 " + d.lo + "도입니다.";
    var s2 = ev.label + "에는 " + core.join(", ") + " 조합을 추천드립니다.";
    var say = $("say"); say.textContent = ""; say.appendChild(el("span", null, s1)); say.appendChild(el("span", null, s2));
    lastText = s1 + " " + s2;
    var ul = $("items"); ul.textContent = "";
    r.items.forEach(function (it) {
      var li = el("li", it.none ? "none" : "");
      var tile = el("div", "tile"); tile.innerHTML = SLOT_ICON[it.ico];
      if (it.col) { tile.style.background = it.col[1]; tile.style.color = lum(it.col[1]) > 0.55 ? "#16201c" : "#ffffff"; tile.style.border = "1px solid rgba(128,128,128,.35)"; }
      var tx = el("div"); tx.appendChild(el("div", "slot", it.slot)); tx.appendChild(el("div", "nm", it.nm));
      if (it.col) {
        var cl = el("div", "col"); var dot = el("i", "dot"); dot.style.background = it.col[1]; cl.appendChild(dot);
        cl.appendChild(document.createTextNode(it.col[0] + " " + it.col[1] + " · "));
        var a = el("a", "pic", "핀 보기"); a.href = imgSearch((enQ(it.col[0], it.nm) || it.col[0] + " " + short(it.nm)) + " outfit"); a.target = "_blank"; a.rel = "noopener noreferrer";
        cl.appendChild(a); tx.appendChild(cl);
      }
      if (it.why) tx.appendChild(el("div", "why", it.why));
      li.appendChild(tile); li.appendChild(tx); ul.appendChild(li);
    });
    var wetDay = d.cond === "rain" || d.cond === "storm", pf = $("photoFig"), L = LOOKS[ev.id], purl = "";
    if (L) { if (wetDay && r.band >= 2 && r.band <= 5) purl = L.rain; else if (!wetDay && d.cond !== "snow" && r.band >= 3 && r.band <= 4) purl = L.clear; }
    var pim = $("photoImg"); pf.hidden = true;
    if (purl) { pim.onload = function () { pf.hidden = false; }; pim.onerror = function () { pf.hidden = true; }; pim.src = purl; }
    $("fig").innerHTML = figure(r.items, d.cond === "rain" || d.cond === "storm");
    var pk = function (slot) { var m = r.items.filter(function (i) { return i.slot === slot && i.col; })[0]; return m ? enQ(m.col[0], m.nm) : ""; };
    var lookQ = [pk("겉옷") || pk("상의"), EN_EV[ev.id]].filter(Boolean).join(" ");
    $("photo").href = imgSearch(lookQ);
    var nb = $("notes"); nb.textContent = "";
    if (r.notes.length) { var n = el("div", "note"); n.appendChild(el("h3", null, "참고")); var u = el("ul"); r.notes.forEach(function (t) { u.appendChild(el("li", null, t)); }); n.appendChild(u); nb.appendChild(n); }
    if (r.avoid.length) { var a = el("div", "note avoid"); a.appendChild(el("h3", null, "피하면 좋은 것")); var u2 = el("ul"); r.avoid.forEach(function (t) { u2.appendChild(el("li", null, t)); }); a.appendChild(u2); nb.appendChild(a); }
  }

  /* ---------- 컨트롤 ---------- */
  function buildEvents() {
    var box = $("events"); box.textContent = "";
    EVENTS.forEach(function (e) {
      var b = el("button", null, e.label); b.type = "button"; b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", e.id === S.ev ? "true" : "false");
      b.addEventListener("click", function () {
        S.ev = e.id; store("of.ev", e.id);
        Array.prototype.forEach.call(box.children, function (c) { c.setAttribute("aria-checked", c === b ? "true" : "false"); });
        renderWeather(); renderLook();
      });
      box.appendChild(b);
    });
  }
  function buildSeg(id, opts, get, set) {
    var box = $(id); box.textContent = "";
    opts.forEach(function (o) {
      var b = el("button", null, o[1]); b.type = "button";
      function paint() { b.setAttribute("aria-pressed", get() === o[0] ? "true" : "false"); }
      b.addEventListener("click", function () { set(o[0]); Array.prototype.forEach.call(box.children, function (c, i) { c.setAttribute("aria-pressed", opts[i][0] === get() ? "true" : "false"); }); });
      paint(); box.appendChild(b);
    });
  }
  function manualEdit() {
    var d = days[S.day];
    d.hi = +$("hiR").value; d.lo = Math.min(+$("loR").value, d.hi); d.wind = +$("windR").value; d.pop = +$("popR").value; d.src = "직접 입력";
    renderWeather(); renderLook(); syncManual(true);
  }
  function syncManual(keep) {
    var d = days[S.day];
    if (!keep) { $("hiR").value = d.hi; $("loR").value = d.lo; $("windR").value = d.wind; $("popR").value = d.pop; }
    $("loR").value = d.lo;
    $("hiO").textContent = d.hi + "°"; $("loO").textContent = d.lo + "°"; $("windO").textContent = d.wind; $("popO").textContent = d.pop + "%";
    var box = $("conds");
    Array.prototype.forEach.call(box.children, function (c) { c.setAttribute("aria-pressed", c.dataset.c === d.cond ? "true" : "false"); });
  }

  function init() {
    var sel = $("city");
    CITIES.forEach(function (c, i) { var o = el("option", null, c[0]); o.value = i; sel.appendChild(o); });
    sel.value = S.city; $("where").textContent = CITIES[S.city][0];
    sel.addEventListener("change", function () { S.city = +sel.value; store("of.city", S.city); var c = CITIES[S.city]; $("where").textContent = c[0]; loadLive(c[1], c[2], c[0]); });
    $("geo").addEventListener("click", function () {
      if (!navigator.geolocation) { setStatus("이 기기에서는 위치를 사용할 수 없어요. 도시를 직접 골라 주세요."); return; }
      setStatus("위치를 확인하는 중…");
      var done = false;
      try {
        navigator.geolocation.getCurrentPosition(function (p) { done = true; var la = p.coords.latitude.toFixed(3), lo = p.coords.longitude.toFixed(3);
            $("where").textContent = "내 위치";
            timeoutFetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + la + "&longitude=" + lo + "&localityLanguage=ko", 5000)
              .then(function (g) { return g.locality || g.city || g.principalSubdivision || "내 위치"; }, function () { return "내 위치"; })
              .then(function (nm) { return loadLive(la, lo, nm); }); },
          function () { done = true; setStatus("위치를 가져오지 못했어요. 도시를 직접 골라 주세요."); }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
      } catch (e) { setStatus("위치를 가져오지 못했어요. 도시를 직접 골라 주세요."); }
      setTimeout(function () { if (!done) setStatus("위치를 가져오지 못했어요. 도시를 직접 골라 주세요."); }, 9000);
    });
    buildEvents();
    buildSeg("conds", Object.keys(COND).map(function (k) { return [k, COND[k].label]; }), function () { return days[S.day].cond; }, function (v) { days[S.day].cond = v; days[S.day].src = "직접 입력"; renderWeather(); renderLook(); });
    Array.prototype.forEach.call($("conds").children, function (b, i) { b.dataset.c = Object.keys(COND)[i]; });
    buildSeg("sens", [[-1, "추위를 많이 타요"], [0, "비슷해요"], [1, "더위를 많이 타요"]], function () { return S.sens; }, function (v) { S.sens = v; store("of.sens", String(v)); renderWeather(); renderLook(); });
    ["hiR", "loR", "windR", "popR"].forEach(function (id) { $(id).addEventListener("input", manualEdit); });
    $("copy").addEventListener("click", function () {
      var b = $("copy");
      function ok() { b.textContent = "복사됨"; setTimeout(function () { b.textContent = "추천 문장 복사"; }, 1500); }
      try { navigator.clipboard.writeText(lastText).then(ok, function () { b.textContent = "복사 실패"; }); } catch (e) { b.textContent = "복사 실패"; }
    });
    renderAll();
    var c = CITIES[S.city]; loadLive(c[1], c[2], c[0]);
  }
  init();
})();
