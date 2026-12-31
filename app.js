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
    ["뉴욕", 40.71, -74.01], ["보스턴", 42.36, -71.06], ["워싱턴 D.C.", 38.91, -77.04], ["시카고", 41.88, -87.63],
    ["애틀랜타", 33.75, -84.39], ["마이애미", 25.76, -80.19], ["휴스턴", 29.76, -95.37], ["덴버", 39.74, -104.99],
    ["시애틀", 47.61, -122.33], ["샌프란시스코", 37.77, -122.42], ["로스앤젤레스", 34.05, -118.24], ["샌디에이고", 32.72, -117.16]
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
      store("of.wx", JSON.stringify({ on: new Date().toDateString(), name: name, days: days }));
    }).catch(function () {
      var w = null; try { w = JSON.parse(store("of.wx") || "null"); } catch (e) {}
      if (w && w.on === new Date().toDateString() && w.days && w.days.length) {
        days = w.days.map(function (x) { x.src = "저장된 날씨 · " + w.name; return x; });
        $("where").textContent = w.name; renderAll(); setStatus("인터넷 연결이 없어 오늘 마지막으로 받은 " + w.name + " 날씨로 추천해요."); return;
      }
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
  function figure(items, wet, evId) {
    var by = {}; items.forEach(function (i) { by[i.slot] = i; });
    function hex(slot, d) { return by[slot] && by[slot].col ? by[slot].col[1] : d; }
    function nm(slot) { return by[slot] && !by[slot].none ? by[slot].nm : ""; }
    var top = hex("상의", "#F4F1EA"), outC = by["겉옷"] && by["겉옷"].col ? by["겉옷"].col[1] : null, bot = hex("하의", "#3A3F47"), sh = hex("신발", "#1B1B1B"), accC = hex("소품", "#1F2A44");
    var oN = nm("겉옷"), tN = nm("상의"), bN = nm("하의"), sN = nm("신발"), aN = nm("소품");
    var oK = !outC ? "" : /트렌치|레인코트/.test(oN) ? "trench" : /패딩|푸퍼/.test(oN) ? "puffer" : /블레이저|수트 재킷/.test(oN) ? "blazer" : /가디건/.test(oN) ? "cardi" : /코트/.test(oN) ? "coat" : "jacket";
    var bK = /반바지|쇼츠/.test(bN) ? "shorts" : /레깅스/.test(bN) ? "leggings" : /조거|트레이닝/.test(bN) ? "jogger" : /데님|코듀로이|청/.test(bN) ? "jeans" : "slacks";
    var sK = /부츠|워커/.test(sN) ? "boots" : /스니커즈|러닝화/.test(sN) ? "sneaker" : /샌들/.test(sN) ? "sandal" : "dress";
    var isShirt = /셔츠|폴로/.test(tN), dressy = evId === "formal" || evId === "interview";
    var ln = ' stroke="rgba(0,0,0,.32)" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round"';
    var skin = "#D9C3AE", dk = "rgba(0,0,0,.3)";
    var defs = '<defs><linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>';
    function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + ln + (extra || "") + '/>' + (fill !== "none" ? '<path d="' + d + '" fill="url(#sh)" stroke="none"/>' : ""); }
    function M(d, fill, extra) { return P(d, fill, extra) + '<g transform="translate(120 0) scale(-1 1)">' + P(d, fill, extra) + '</g>'; }
    function L(d, w, col) { return '<path d="' + d + '" fill="none" stroke="' + (col || dk) + '" stroke-width="' + (w || 1) + '" stroke-linecap="round"/>'; }
    function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="1.5" fill="rgba(0,0,0,.5)"/>'; }
    var g = '<ellipse cx="60" cy="249" rx="32" ry="3.5" fill="rgba(0,0,0,.13)"/>';
    var legEnd = sK === "boots" ? 214 : 236;
    /* 다리 */
    if (bK === "shorts") g += M("M46 236L58 236L58 168L45 168Z", skin);
    else if (bK === "leggings") g += M("M45 124L60 124L58 236L47 236Z", bot);
    else if (bK === "jogger") { g += M("M41 124L60 124L59 214Q58 224 52 224L46 224Q43 224 43 214Z", bot) + M("M43 222H58", "none", ' stroke="' + dk + '" stroke-width="3"') + M("M46 224L58 224L58 236L47 236Z", skin); }
    else if (bK === "jeans") g += M("M40 124L60 124L59 " + legEnd + "L43 " + legEnd + "Z", bot) + M("M44 132Q50 140 54 134", "none", ' stroke="rgba(255,255,255,.35)" stroke-width=".8"');
    else g += M("M41 124L60 124L58.5 " + legEnd + "L45 " + legEnd + "Z", bot) + L("M51 128L51.5 " + (legEnd - 4)) + L("M69 128L68.5 " + (legEnd - 4));
    if (bK === "shorts") g += M("M41 124L60 124L61 172L40 172Z", bot);
    g += P("M40 120H80V128H40Z", bot);                       /* 허리 */
    g += P("M57 120H63V128H57Z", "#b79b52", ' stroke-width=".7"');
    /* 신발 */
    if (sK === "boots") g += M("M43 206L58 206L58 244L35 244Q33 238 43 234Z", sh) + M("M35 244H58", "none", ' stroke="' + dk + '" stroke-width="2.4"');
    else if (sK === "sneaker") g += M("M42 233L58 233L58 243L35 243Q33 237 42 233Z", sh) + M("M34 244.5H58", "none", ' stroke="#fff" stroke-width="3"') + M("M44 235l4 1M42 238l5 1", "none", ' stroke="rgba(255,255,255,.7)" stroke-width=".9"');
    else if (sK === "sandal") g += M("M42 238L58 238L58 243L36 243Z", sh) + M("M46 238L50 233L54 238", "none", ' stroke="' + dk + '"');
    else g += M("M43 233L58 233L58 243L33 243Q33 236 43 233Z", sh) + M("M33 244H58", "none", ' stroke="' + dk + '" stroke-width="2"') + M("M45 235l3 1M43 238l3 1", "none", ' stroke="rgba(255,255,255,.35)" stroke-width=".8"');
    /* 상의 */
    g += P("M38 46Q60 39 82 46L80 126L40 126Z", top);
    g += M("M38 46L25 120L34 122L45 68Z", outC ? outC : top);
    g += P("M52 44L60 58L68 44Z", top, ' opacity=".9"');
    if (isShirt) g += M("M52 43L60 57L55 61L49 47Z", top, ' stroke-width=".8"');
    if (isShirt && dressy) g += P("M58 57H62L63 62H57Z", evId === "formal" ? "#7A2E3A" : "#1F2A44") + P("M57.4 62H62.6L64.4 106L60 111L55.6 106Z", evId === "formal" ? "#7A2E3A" : "#1F2A44");
    /* 겉옷 */
    if (oK) {
      var len = oK === "trench" || oK === "coat" ? 182 : oK === "puffer" ? 142 : 134, fl = oK === "trench" || oK === "coat" ? 8 : oK === "puffer" ? 2 : 0;
      g += M("M36 46L56 43L58 " + len + "L" + (34 - fl) + " " + len + "Z", outC);
      if (oK === "puffer") { for (var y = 70; y < len - 6; y += 17) g += L("M35 " + y + "L85 " + y, 1); g += L("M60 44V" + len, 1); }
      if (oK === "trench") { g += L("M36 112L84 112", 5) + M("M54 44L45 70L58 64Z", outC, ' stroke-width="1.2"') + P("M56 108H64V116H56Z", "#b79b52", ' stroke-width=".7"') + dot(54, 80) + dot(54, 94) + dot(66, 80) + dot(66, 94) + L("M39 140H50") + L("M70 140H81"); }
      if (oK === "coat") g += M("M54 44L44 76L58 66Z", outC, ' stroke-width="1.2"') + dot(58, 84) + dot(58, 100) + dot(58, 116) + L("M39 142H50") + L("M70 142H81");
      if (oK === "blazer") g += M("M54 44L46 80L58 74Z", outC, ' stroke-width="1.2"') + dot(58, 100) + L("M40 118H50") + L("M70 118H80");
      if (oK === "cardi") g += L("M52 44L60 120L68 44", 1) + dot(60, 84) + dot(60, 100) + dot(60, 116);
      if (oK === "jacket") g += L("M60 44V" + len, 1.2) + M("M55 44L52 52", "none", ' stroke="' + dk + '"') + L("M40 112H50") + L("M70 112H80");
      g += M("M25 118L24 126L35 128L34 120Z", outC, "");
    } else g += M("M25 118L24 126L35 128L34 120Z", skin);
    /* 크로스백 (나들이) */
    if (evId === "outing") g += L("M40 46L82 128", 2.2, "#3b322b") + P("M76 122H93V142H76Z", "#5a4a3a") + L("M78 128H91", 1);
    /* 머리와 소품 */
    g += '<rect x="56" y="30" width="8" height="14" rx="3" fill="' + skin + '"/>';
    g += '<ellipse cx="60" cy="21" rx="9.5" ry="11" fill="' + skin + '"' + ln + '/>';
    var hat = /비니|모자/.test(aN);
    if (!hat) g += '<path d="M49 20Q48 6 60 6Q72 6 71 20Q67 11 60 12Q53 11 49 20Z" fill="#2b2420"/>';
    else g += P("M48 19Q48 3 60 3Q72 3 72 19Z", accC) + P("M46 19H74V24H46Z", accC) + L("M54 19V5M60 19V3M66 19V5", .8);
    if (/선글라스/.test(aN)) g += '<path d="M52 19H58.5V24Q58.5 27 55 27Q52 27 52 24ZM61.5 19H68V24Q68 27 65 27Q61.5 27 61.5 24Z" fill="#111"/>' + L("M58.5 20.5H61.5", 1, "#111");
    if (/목도리|스카프/.test(aN)) g += P("M49 41Q60 50 71 41L73 50Q60 60 47 50Z", accC) + P("M61 52L66 80L73 78L69 49Z", accC);
    var u = "";
    if (wet) u = '<path d="M6 40Q60 -22 114 40Q101 31 87 40Q74 31 60 40Q46 31 33 40Q19 31 6 40Z" fill="' + accC + '"' + ln + '/><path d="M6 40Q60 -22 114 40Q101 31 87 40Q74 31 60 40Q46 31 33 40Q19 31 6 40Z" fill="url(#sh)"/><path d="M60 40V150" stroke="#555" stroke-width="2"/><path d="M60 150q0 5 -5 5" fill="none" stroke="#555" stroke-width="2"/>';
    return '<svg viewBox="0 ' + (wet ? 0 : 4) + ' 120 ' + (wet ? 282 : 248) + '" role="img" aria-label="추천 착장 일러스트">' + defs + u + '<g transform="translate(0 ' + (wet ? 26 : 6) + ')">' + g + '</g></svg>';
  }
  /* ---------- 아이템 아이콘 (실제 색으로 채움) ---------- */
  var IC = {
    trench: function (p, d) { return p("M16 6L24 12L32 6L40 12L37 22L35 20L36 42H12L13 20L11 22L8 12Z") + d("M24 12L18 24M24 12L30 24M13 29H35M24 29V42") + '<circle cx="21" cy="33" r="1" fill="rgba(0,0,0,.5)"/><circle cx="27" cy="33" r="1" fill="rgba(0,0,0,.5)"/>'; },
    raincoat: function (p, d) { return p("M16 8L24 14L32 8L40 14L37 24L35 22L36 42H12L13 22L11 24L8 14Z") + d("M16 8Q24 22 32 8M24 18V42M13 31H35"); },
    coat: function (p, d) { return p("M16 6L24 12L32 6L40 12L37 24L35 22L36 43H12L13 22L11 24L8 12Z") + d("M24 12L18 26M24 12L30 26M24 26V43M15 37H19M29 37H33") + '<circle cx="22" cy="30" r="1" fill="rgba(0,0,0,.5)"/><circle cx="22" cy="35" r="1" fill="rgba(0,0,0,.5)"/>'; },
    puffer: function (p, d) { return p("M15 6Q24 11 33 6L40 12L38 28L35 27V37H13V27L10 28L8 12Z") + d("M13 16H35M13 23H35M13 30H35M24 10V37M15 6Q24 14 33 6"); },
    blazer: function (p, d) { return p("M16 6L24 14L32 6L40 13L37 27L35 26V39H13V26L11 27L8 13Z") + d("M24 14L18 27L24 31L30 27ZM24 31V39M15 34H19M29 34H33"); },
    cardi: function (p, d) { return p("M17 6H31L40 13L37 26L35 25V40H13V25L11 26L8 13Z") + d("M18 6L24 20L30 6M24 20V40") + '<circle cx="24" cy="26" r="1" fill="rgba(0,0,0,.5)"/><circle cx="24" cy="32" r="1" fill="rgba(0,0,0,.5)"/>'; },
    jacket: function (p, d) { return p("M16 7L24 11L32 7L40 13L37 25L34 24V36H14V24L11 25L8 13Z") + d("M24 11V36M16 7L24 17L32 7M14 30H20M28 30H34"); },
    shirt: function (p, d) { return p("M17 6L24 10L31 6L40 12L36 20L33 18V41H15V18L12 20L8 12Z") + d("M17 6L24 18L31 6M24 18V41") + '<circle cx="24" cy="25" r=".9" fill="rgba(0,0,0,.5)"/><circle cx="24" cy="31" r=".9" fill="rgba(0,0,0,.5)"/><circle cx="24" cy="37" r=".9" fill="rgba(0,0,0,.5)"/>'; },
    knit: function (p, d) { return p("M18 6H30L40 14L37 23L33 21V41H15V21L11 23L8 14Z") + d("M20 6Q24 12 28 6M15 37H33M8 14L12 18M40 14L36 18"); },
    turtle: function (p, d) { return p("M19 3H29V9L40 15L37 24L33 22V41H15V22L11 24L8 15L19 9Z") + d("M19 6H29M15 37H33"); },
    tee: function (p, d) { return p("M17 6Q24 11 31 6L41 12L37 20L33 17V41H15V17L11 20L7 12Z") + d("M17 6Q24 13 31 6"); },
    slacks: function (p, d) { return p("M14 6H34L36 43H26L24 19L22 43H12Z") + d("M14 11H34M19 14V40M29 14V40"); },
    jeans: function (p, d) { return p("M14 6H34L36 43H26L24 19L22 43H12Z") + d("M14 11H34M16 11Q18 18 23 16M32 11Q30 18 25 16M24 19V28"); },
    shorts: function (p, d) { return p("M14 8H34L38 30H26L24 19L22 30H10Z") + d("M14 12H34M24 19V28"); },
    jogger: function (p, d) { return p("M14 6H34L36 40Q36 43 33 43H28Q26 43 26 40L24 19L22 40Q22 43 20 43H15Q12 43 12 40Z") + d("M14 11H34M21 11V17M27 11V17M13 37H22M26 37H35"); },
    leggings: function (p, d) { return p("M16 6H32L31 43H25L24 21L23 43H17Z") + d("M16 10H32"); },
    dress: function (p, d) { return p("M6 28L16 26L22 31H33Q42 31 44 36V39H6Z") + d("M6 39H44M17 28L19 31M20 27L22 30M24 31L26 33"); },
    boot: function (p, d) { return p("M13 7H25V28L34 30Q44 31 44 37V40H10V12Z") + d("M10 40H44M13 12H25"); },
    rainboot: function (p, d) { return p("M13 4H25V28L34 30Q44 31 44 37V40H10V10Z") + d("M10 40H44M13 10H25M13 16H25"); },
    sneaker: function (p, d) { return p("M6 26L16 24L22 30H33Q42 31 44 36V39H6Z") + '<path d="M6 39H44V42H6Z" fill="#f4f1ea"/>' + d("M6 39H44M16 25L18 28M19 26L21 29M22 28L24 31"); },
    sandal: function (p, d) { return p("M7 36H42V40H7Z") + d("M16 36L22 28L28 36M30 36L34 31") ; },
    umbrella: function (p, d) { return p("M5 25Q24 -3 43 25Q37 21 31 25Q24 21 17 25Q11 21 5 25Z") + d("M24 4V25M24 25V38Q24 42 20 42") ; },
    scarf: function (p, d) { return p("M9 11Q24 23 39 11V20Q24 32 9 20Z") + p("M26 24L30 43H38L34 22Z") + d("M12 15Q24 25 36 15M29 36H35"); },
    hat: function (p, d) { return p("M11 29Q11 10 24 10Q37 10 37 29Z") + p("M9 29H39V35H9Z") + d("M17 29V18M24 29V15M31 29V18"); },
    skirt: function (p, d) { return p("M17 7H31L38 41H10Z") + d("M17 12H31M21 12L17 41M27 12L31 41"); },
    onepiece: function (p, d) { return p("M18 5L24 9L30 5L36 11L32 17V22L39 43H9L16 22V17L12 11Z") + d("M18 5Q24 13 30 5M16 22H32"); },
    tie: function (p, d) { return p("M20 6H28L30 12L27 15L31 36L24 43L17 36L21 15L18 12Z") + d("M21 15H27M19 25L29 20M18 33L30 27"); },
    bag: function (p, d) { return p("M9 19H39L42 41H6Z") + d("M17 19Q17 8 24 8Q31 8 31 19"); },
    sunglass: function (p, d) { return p("M7 19H21V28Q21 33 14 33Q7 33 7 28Z") + p("M27 19H41V28Q41 33 34 33Q27 33 27 28Z") + d("M21 21Q24 19 27 21"); }
  };
  function iconKind(slot, nm) {
    var t = function (re) { return re.test(nm); };
    if (slot === "겉옷") return t(/트렌치/) ? "trench" : t(/레인코트|레인재킷|우비/) ? "raincoat" : t(/패딩|푸퍼|다운/) ? "puffer" : t(/블레이저|수트 재킷/) ? "blazer" : t(/가디건|집업/) ? "cardi" : t(/코트/) ? "coat" : "jacket";
    if (slot === "상의") return t(/원피스|드레스(?! 셔츠)/) ? "onepiece" : t(/트위드 재킷|(재킷|블레이저) \+/) && !t(/^드레스 셔츠/) ? "blazer" : t(/^[^+]*(가디건|카디건|니트 집업)/) ? "cardi" : t(/^[^+]*터틀 ?넥/) ? "turtle" : t(/^[^+]*(니트|스웨터|스웨트|맨투맨|후디|후드|플리스|이너|집업|하프집)/) && !t(/^[^+]*폴로/) ? "knit" : t(/^[^+]*(티셔츠|슬리브)/) ? "tee" : t(/셔츠|폴로|블라우스/) ? "shirt" : "tee";
    if (slot === "하의") return t(/스커트|치마/) ? "skirt" : t(/반바지|쇼츠/) ? "shorts" : t(/레깅스|타이즈/) ? "leggings" : t(/조거|트레이닝|스웨트/) ? "jogger" : t(/데님|코듀로이|청/) ? "jeans" : "slacks";
    if (slot === "신발") return t(/레인 ?부츠|장화/) ? "rainboot" : t(/부츠|워커/) ? "boot" : t(/스니커즈|러닝화|운동화/) ? "sneaker" : t(/샌들/) ? "sandal" : "dress";
    return t(/우산|레인코트/) ? "umbrella" : t(/목도리|스카프|머플러/) ? "scarf" : t(/넥타이/) ? "tie" : t(/장갑|모자|비니|볼캡|메쉬캡|글러브/) ? "hat" : t(/선글라스|안경/) ? "sunglass" : t(/타이츠|팬티호즈/) ? "leggings" : t(/액세서리|가방|숄더백|백팩|크로스 백/) ? "bag" : "umbrella";
  }
  function itemIcon(it) {
    if (!it.col) return SLOT_ICON[it.ico];
    var c = it.col[1];
    var p = function (d) { return '<path d="' + d + '" fill="' + c + '"/>'; };
    var dt = function (d) { return '<path d="' + d + '" fill="none" stroke="rgba(0,0,0,.38)" stroke-width="1"/>'; };
    return '<svg viewBox="0 0 48 48" stroke="rgba(0,0,0,.55)" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + IC[iconKind(it.slot, it.nm)](p, dt) + '</svg>';
  }

  function lum(hex) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (0.299 * r + 0.587 * g + 0.114 * b) / 255; }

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
  function enItem(nm) { for (var i = 0; i < EN_ITEM.length; i++) if (EN_ITEM[i][0].test(nm)) return EN_ITEM[i][1]; return ""; }
  function enQ(col, nm) { return ((EN_COL[col] || "") + " " + enItem(nm)).trim(); }
  function clean(t) { return t.replace(/\(.*?\)/g, "").replace(/\s+/g, " ").trim(); }

  var OB = "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/";
  var OUTFITS = {
    m: {
      biz: { rain: OB + "hf_20261224_192405_08081e06-54a8-4bb6-aa9b-d7462085ee6b.10c12416605f6c6544ef4acf77b82e899abf6f0cca3c1ec5e17f7e6b3b5c6e2a.png", clear: OB + "hf_20261224_192406_8d096092-d100-4ad1-beb1-26167d97e30d.1ea0df76ced6785e531604125244c3dd48ca06e1b54770bf92c097d399e74ea5.png", freeze: OB + "hf_20261224_192939_3e8a6764-16a7-48cb-859d-36d875868e4d.b285ebd1d27d2cabec90173105cd915a353af2228b2eab0b0cf5f6780316a256.png", warm: OB + "hf_20261224_192943_d76740e2-17d0-43c9-98d2-6bd5fd886a50.8a346e88ffc6c6b4ddbbf2b3cec76e73f5928f1de2ed804cb028ab90af44641f.png", snow: OB + "hf_20261224_212305_8a65c940-9c86-4b74-b595-7523d594d9ba.de1c8b65fcf0592bad743ccde30cfd62a4f2c8ff836ef877f47f959d291cf193.png", hot: OB + "hf_20261224_212304_33c9da65-c5eb-4746-a2f3-a302785636e4.93bd378b38538c90db81506500762bc6e7b8094dd313fced92751fced9881e2e.png" },
      date: { rain: OB + "hf_20261224_192356_d9f07868-910f-430e-9141-092bc17185a8.0f24c7941f4f0c658c76ea1eb6a535b6e3f2035fc34cd46e847d90e79570f275.png", clear: OB + "hf_20261224_192401_c621844a-1f8e-484d-9dd5-e170f9ee1b5c.6e0306a4734d51104f25dad6ee7131428c0e07a86f6e06d43c56ee5279bcee8d.png", freeze: OB + "hf_20261224_192940_36015461-59f1-496d-b995-70c30219ad70.8d25db26fe33fc7096255625dd632d5e0f6589c1656d56d8171b443e5ab49627.png", warm: OB + "hf_20261224_192944_912ed660-1603-4e33-a9a5-9d6d1ee57bd5.639bd034db5337fa83098fb45f4e7eed971b2fe42a19f2ab082b8c3e3b015dff.png", snow: OB + "hf_20261224_212303_0396f1de-8e6f-4c2e-8863-691d70a064b2.47200121c138aeea777f44bc1e11eaed13923b974c20e038e7ad78714a84d62f.png", hot: OB + "hf_20261224_212302_68195681-1294-47f1-a78e-ab2cc8dbde6a.238b53d76cab5f7f4511ba0866817a7e6c8d396b65d7b16d49e4899d5e8b3ddc.png" },
      formal: { rain: OB + "hf_20261224_192359_072307f7-027d-4615-93d9-ef08d94c101c.cfbc50e8f6cfba90081d081ae7219c69671103e1804c9cd499f424fd29772e67.png", clear: OB + "hf_20261224_192355_74b43026-7d01-4258-b0ca-564111d6d457.edd46f306c749f9ecdb868ff7e96a6d7c0ab9bedd2ed1a41dc53cad2978df072.png", freeze: OB + "hf_20261224_192943_e45dd385-5afa-44b4-8d87-881888e9a1e2.613f6346749f9b108daddac42f5a1a43248ad705f9470fc5f60d9049713fa02e.png", warm: OB + "hf_20261224_192938_05c540f9-5ed3-4477-9a80-f83bd60c1469.0edb35a16e082d679309be7ccd3170d518bb245a34124748e3fbc6451c0bd379.png", snow: OB + "hf_20261224_212301_ac4929a8-ae73-4cba-8544-ea1dc83f6f05.40fdd1df74a252daa24da2ad45ad8d8cab05d1b237787d82bbbf7cb434de5b23.png", hot: OB + "hf_20261224_212306_f060e6db-ac12-48a2-824b-d39eda445851.0efd6f9d10142278dbeaa155eb08d5436ff2d3d76fbcd7ba118c269580d82d5f.png" },
      interview: { rain: OB + "hf_20261224_192403_700432f1-f0fa-4c8a-b6c7-9a77c3e1dda5.6a8aec050fdf7ecb1e09c03fbcd7cb85e1df5773d3286d642540fbb5da9a2697.png", clear: OB + "hf_20261224_192403_c5d61035-a4ae-4171-8ea3-86122ddb5d82.8315cb7b24e8aba8becce6479896e1427ab51fc6c722a9e3757ddd9f51866fe6.png", freeze: OB + "hf_20261224_192941_543288fa-c81d-4089-b08f-ad24716ba22c.998f26e649d7d8d4190a72e39aa4773c4393cabc242d64c3685a058eb98a2d42.png", warm: OB + "hf_20261224_192944_81b332f5-8340-44c0-9052-8f1d1767add1.fabb1b87d84ef3505b219d3aff7d49cc78a0b99f15b65cac4a791bc0bf2d206f.png", snow: OB + "hf_20261224_212306_253caef8-2eca-4a0a-a520-868f601e716f.6bb58c81bad6177e6b2af7e1715e3c920581429908e5031cc1e338ef5971d680.png", hot: OB + "hf_20261224_212307_fd0d227f-9ad0-46ef-9923-8691983cb99e.8b02d127212543cdb16f7a636d96239bc812639bed12aaad980385e39e345670.png" },
      outing: { rain: OB + "hf_20261224_192404_f6831a5a-4e01-443f-ad3d-53540a7c999a.79850be7d69a2ed3e85d769f44d13898fe61e1234fecec0269fc8243affed784.png", clear: OB + "hf_20261224_192400_4cff640d-0333-4080-9e55-febe521c9a0d.5c619bf93baecff89f894884ffc3d738c680391d8c8f3351edb7c70b445a169e.png", freeze: OB + "hf_20261224_192947_07abf757-4aef-4b6c-a392-fbd1a6d34079.4e831786d5276942645a7126bd89fcdd125383d790c605dbb80f6d1e1592a278.png", warm: OB + "hf_20261224_192941_e16c3448-9348-4f3d-a077-8851d04c5ce3.054e54712496712b3d50d0b0e033568ddfd12e64adef514af400a35ba72811e4.png", snow: OB + "hf_20261224_212307_0bb734d4-fed2-44ab-9755-963621b5509e.733a67988cd30745c80f3a0b618449a31acd98354828a040e1eea5768eda15ad.png", hot: OB + "hf_20261224_212305_aff5b626-13c5-4ea6-8a85-765685068c94.0f4d5dce8ef09ef8a76bb5ffab0189a052d8f0ee7c0da2c32ce814ac612f4926.png" },
      casual: { rain: OB + "hf_20261224_192405_17e5a05e-a696-45aa-8e19-8b41873c9927.e2e6bb072f393531cf91a40e425136bf2505136636bbaa13bd233c397edf38a1.png", clear: OB + "hf_20261224_192359_f92a36ed-bf52-4320-99c5-ccb33164ac45.f9a702f85b3ea85e1587966cb3b7aacf3d4014dc7604f9c642d945c26c8d739d.png", freeze: OB + "hf_20261224_192939_92dca923-baa3-4a53-88a8-0515cd1e09b7.7f5f9f91d7140f8ed341fa05b789daf3324e529f62a72fb6f618ce49c30c5f2b.png", warm: OB + "hf_20261224_193010_90bcc39b-668b-4d34-974f-f410e13f000d.96db562b996669dd2741e0bf9333f9d77c5c0106607948734429ecd41dd04dca.png", snow: OB + "hf_20261224_212304_2da30b2d-fc41-4389-9e79-f7dce60f8950.abc9f01f281a35d0aef03ae15d1c65a48eba779306ac78d2fd8b7356d1b1701e.png", hot: OB + "hf_20261224_212331_4ed4bbfd-b874-4fa0-98d8-aecfcd115ecf.9704e99012e2b8e9692cefdf01e7a82b69a1af7fa685ff86901ec1e8c4ce7dcc.png" },
      workout: { rain: OB + "hf_20261224_192432_1994b63c-1178-4f7e-ad2b-dfe28f91ff20.b678cb47839c25808210e429a76b4b75123e495e588a89baaaa56c41133daf58.png", clear: OB + "hf_20261224_192432_049380e0-4904-4378-9a61-3bb8d7cd64f0.dae8e593a5368a66b294844233786e847ac459e868493ac5c86c7fb8ef398a15.png", freeze: OB + "hf_20261224_192942_e0150206-e594-47de-8269-3bbdead2f7d3.ebeaef2519ce9e61ce11d0e43f95ae9e9fdbb291dfe12ac8afc77a6443975106.png", warm: OB + "hf_20261224_193013_1ab036c4-da6f-460c-b905-7ebc5dc3f565.dd0009908d4534420b48783300453e963c70ace2857f5da6b919aa0ed6ba8b4b.png", snow: OB + "hf_20261224_212302_2ea258fe-0af5-49f5-938e-058be43bd511.9c1ee8a60392719664a202f8ce45546ed0a05edc1cd70519e40f7bdf1f41463d.png", hot: OB + "hf_20261224_212330_3b932691-904f-4187-b1ad-47c5867d1dd3.161e989f858749e71d850678416dfbb54f787ea5e70c449d998958e666553deb.png" }
    },
    f: {
      biz: { rain: OB + "hf_20261224_192427_b21fe1d8-d65d-4753-b4a1-5e5d2c7fa53c.97c902cb722bbd39d55b08de27c8b420e2754654751112483ec0d3c56c7fb783.png", clear: OB + "hf_20261224_192430_f73709d9-3eba-47b5-b5bf-320332690d64.b5e82ce8141f5ee34c85a2d235955fea4f866f1da85f930085805e9de2ca65a0.png", freeze: OB + "hf_20261224_193011_ad1ab11f-000a-4f5a-8a14-ab097d6046b9.6eb740d92681a6d092227e85d126cb97ed7e266e85dddc30e01fc91f078325b1.png", warm: OB + "hf_20261224_193011_3d0924a0-bdd4-4d67-8338-deca8a1708b0.b6edd97ccb08ffd7e154a2f736bd54d74e8fdf3851a89137621c6e56c23dd5c7.png", snow: OB + "hf_20261224_212328_d2b299f4-1fc9-4f32-b54d-4dd0454c8d89.3827513a3e1854cbd596cb89d9f38acbf92c3fb5e4d2a3f5acdf11b461df5aae.png", hot: OB + "hf_20261224_212327_de3ec7c9-5787-45fb-b866-f66589fb8d26.67d6698d0931be7f149f5584794e47915c511c0f64eaf5b6cc05e59905874d9c.png" },
      date: { rain: OB + "hf_20261224_192431_4768117a-e8b2-4dd7-99b3-29f03ff2ba77.268834cfbb69cc58ee3c457888d17c0c41e5307f8a691319ad9a73e89f88e966.png", clear: OB + "hf_20261224_192430_5d6d0a23-c59e-4ae3-b417-643bb2893044.e15c81c6b6d2111de7a55dc7e0535279a0b7489a911159ccaf2dbb0619d85eaa.png", freeze: OB + "hf_20261224_193010_59bb8ef6-6ca4-450b-a236-aa95e4dac908.1e704f51dd7b06037dce5ca8757b0e1f828ea9983a00d598d1595eabf5d091f1.png", warm: OB + "hf_20261224_193016_4fb795c3-3d3b-44fe-9dcd-62b57e817cd1.03c06b56238c2c93932c336d3d303301bbbe03b3afa227daa916bb075e886ff3.png", snow: OB + "hf_20261224_212333_1745a270-3acc-4782-8e61-82f138cb4d3f.7dadc88d309cf1d953af77183811af9a5c5e9ea00846db4716670efe284894e9.png", hot: OB + "hf_20261224_212331_8988134d-0b28-4708-8037-5d5d36fd90a6.ff73a3cb682adad426d34d1f78415345fee7292a83148aa72b8bea2638aa481f.png" },
      formal: { rain: OB + "hf_20261224_192427_602d2d20-cdb5-4681-9e94-84e228223687.bf0c14592965a9cf2b85304c33dc0211dc628d506832149883e782538ba905c3.png", clear: OB + "hf_20261224_192428_c033ffb2-9fe3-4ab6-8ac4-1b6dce4e1087.2de25e2afa4f2c14649ca1f16bf0eb1ad769a693f610c71d37e4df47f8f8ad60.png", freeze: OB + "hf_20261224_193013_35963e50-05e9-41c5-b398-607eb8689f3f.33e3b13e85f9f3bd4fabaa5334a522e6f088b78de693ef32045dd779c221b761.png", warm: OB + "hf_20261224_193015_d9a51db2-3d97-459d-87be-0928a15f2b90.f3a03ef37de466058b020e8dce4a110722c5f08550582e6547a3ff87ce4b3418.png", snow: OB + "hf_20261224_212330_9c45e6e7-c959-4f1d-bff2-f18294ba93bd.c4b1074c1d3f15390611fdbf750775dfd325b6920a3c83ea997613b2d2533a4c.png", hot: OB + "hf_20261224_212327_1d88b691-f8ff-49e4-9527-773d56eaeaa1.4b66bba91059beaa88045165e6019c2c455e654912d375fd25b4f6f9b4eb9f01.png" },
      interview: { rain: OB + "hf_20261224_192426_cafd1463-8d53-4734-9a0a-8c12da3e8b77.1315b9bacc2471d0f072bafafac37060fa72fbaa92ef191f960170415be16096.png", clear: OB + "hf_20261224_192429_d3a1818b-7ceb-45c2-9bc9-109d63f7d110.a42b48014bb11e8fe06fc516ce5a327a81296254a2e33aa908d163f9f4b4ada5.png", freeze: OB + "hf_20261224_193010_48032760-ba74-446d-ac2a-87553f7e09b2.ec35ff0a2c3552cde736faf46bbb4efb9fc6755a5219dbc5c71c94fa831def81.png", warm: OB + "hf_20261224_193022_ca0ccd80-8e27-4b0d-99fe-7b686ea36e51.0db6cc7ed7f9863576d272c426f3b9aa11772f9e994d06a05110fe2c2ed5f878.png", snow: OB + "hf_20261224_212327_0051cba4-1fde-407b-adce-73269f50820b.f827accccd10d7fbad384f30af097ca4866b85530182c66c3140fd82c0bf0224.png", hot: OB + "hf_20261224_212348_7f89ca01-ff98-4e3e-bcc8-1efa35a7faa7.e313e84d326d8ee2bd830e67798addca19d6d3c4765b4516ab5a150b17de10f4.png" },
      outing: { rain: OB + "hf_20261224_192432_4e8d6dc4-6bff-42dc-bd6f-11b134bc1af5.6e4f521a4f84fa9dba3285e95be153e1fcff577044c52c9595a11934e1a251b9.png", clear: OB + "hf_20261224_192428_695aedaa-61f4-4618-8625-3685cb8223e8.209205006baa4423f8ff250549e615167ce759b5be45b2f65d0d69a4dfc98e5f.png", freeze: OB + "hf_20261224_193014_f632a970-f396-47b3-bf18-915156143ca9.e6ebadd48bf9b40f979a152a390a5fa1c29f51417b1e1f6d4fade88b1acec324.png", warm: OB + "hf_20261224_193021_997f8b74-9688-4fe7-a2c3-c94604a0e389.57f9e559f5e2f4d1a78c5f79bd19b3c5e99c52034d5947881516a9e9016317d2.png", snow: OB + "hf_20261224_212332_30c0f265-7363-40b1-b733-707bbf8086b4.ad7b3ce4baa855a6d31f3c5bff525bd026fa626b9101c4d67e52f88bec65cbf6.png", hot: OB + "hf_20261224_212347_2f75f96f-5a0a-413c-80fd-0e8199471783.cd1379b936898d52adb2d20d9dbdd3882a93c9f4fe946eb9ff612e166fcbc1c1.png" },
      casual: { rain: OB + "hf_20261224_192445_fa9c54fe-cdbd-41ee-8b58-297cb93a0e89.3db8aa930bc120cbf29bed0fa0c2b86cc2f6646df2db7409c37cc352730a3dc3.png", clear: OB + "hf_20261224_192445_b37c94c1-8138-48a6-bcbc-e46c463ef73d.d4bc42b5300b5bc44f604af2f7e61dfedb550af4f53e115a1b649c858cb50c21.png", freeze: OB + "hf_20261224_193015_a2cc1e29-58bf-4ab5-a815-d6a31808f00d.bce1866af3d3c38a93024f266dcbd2d422087c2f7d012e8ce86d5bdf82c6071f.png", warm: OB + "hf_20261224_193021_d7df764e-525a-4c7b-ac41-1c37504beed9.b4731bf8fd4723cd3abc20a6f9ea541295a9e5501e4acde3989f73d2075e4986.png", snow: OB + "hf_20261224_212328_4bff2054-55b8-42a1-aa43-c66d0fbf964b.3fccdec2de89a0f989a51562943fcf03df5fc5e520a69146b33c03107e79a258.png", hot: OB + "hf_20261224_212347_f0178666-9930-420f-addf-a18c2b78c521.fd6c1ef85edcd2684deed953ba43d8f35925adee37515e3869f23dbd705cb3a5.png" },
      workout: { rain: OB + "hf_20261224_192446_8f413258-58b9-4266-8d10-c2bf70754ebe.861b0255b9c560ff5123eb3eec51167d96f6495605af26550255bce24652d011.png", clear: OB + "hf_20261224_192443_e6264ad7-14e8-4c30-a280-ee039b386101.e637178f45ff6f3dbef46fbed889d207232036570c48ee7570c76dda39d31752.png", freeze: OB + "hf_20261224_193015_9841e638-f9ea-40c0-8f73-cb3221c011ae.1a7fae5a4164622e80efa1f1a854fa219f966302a675c36d8f5d9c90bcc54b04.png", warm: OB + "hf_20261224_193018_f87d2c4c-5dac-4a6c-9c6d-3b4595eab3a6.0e490275d3a01ab942d1c11acc50ca69fdcdaa9e9d32d086bccd074f1284aa29.png", snow: OB + "hf_20261224_212332_adaa7cb6-bae8-4c32-b4b9-0ff1504b5f97.5db062bff4937a3da190b1824eebb46cc78e2c68443446daff3ccbd0df89b6d2.png", hot: OB + "hf_20261224_212348_075d36ef-eb2b-4818-b290-cb52d273acd4.d7a6462a84346db7efe025d962e656780738ee6d46cd70d7dacf2117236838d0.png" }
    }
  };

  var CHARS = [
    { id: "m", label: "남자", url: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_192159_33c2b309-a8d9-4805-847d-9a815cc62cc8.png" },
    { id: "f", label: "여자", url: "https://d8j0ntlcm91z4.cloudfront.net/user_3LTMHpByF9XJGrOgdHWRZNVO204/hf_20261224_192200_5b734da8-f7c1-4e1c-98ad-c8db3819ec82.png" }
  ];
  S.age = null; sv = store("of.age"); if (/^(20|30|40|50)$/.test(sv || "")) S.age = sv;
  S.char = null; sv = store("of.char"); if (sv === "m" || sv === "f") S.char = sv;
  function charObj() { return CHARS.filter(function (c) { return c.id === S.char; })[0] || CHARS[0]; }
  function buildChars(boxId, after) {
    var box = $(boxId); if (!box) return; box.textContent = "";
    CHARS.forEach(function (c) {
      var bt = el("button", "charbtn"); bt.type = "button"; bt.setAttribute("role", "radio");
      bt.setAttribute("aria-checked", c.id === S.char ? "true" : "false");
      var im = el("img"); im.alt = c.label + " 캐릭터"; im.src = c.url; im.loading = "lazy";
      im.onerror = function () { im.style.visibility = "hidden"; };
      bt.appendChild(im); bt.appendChild(el("span", null, c.label));
      bt.addEventListener("click", function () {
        S.char = c.id; store("of.char", c.id);
        Array.prototype.forEach.call(box.children, function (x) { x.setAttribute("aria-checked", x === bt ? "true" : "false"); });
        renderLook(); if (after) after();
      });
      box.appendChild(bt);
    });
  }
  var AGES = [["20", "20대"], ["30", "30대"], ["40", "40대"], ["50", "50대 이상"]];
  function buildAge(id, after) {
    var box = $(id); if (!box) return; box.textContent = "";
    AGES.forEach(function (a) {
      var b = el("button", null, a[1]); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", S.age === a[0] ? "true" : "false");
      b.addEventListener("click", function () {
        S.age = a[0]; store("of.age", a[0]);
        Array.prototype.forEach.call(box.children, function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
        buildAgeSync(id); renderLook(); if (after) after();
      });
      box.appendChild(b);
    });
  }
  function buildAgeSync(except) {
    ["welcomeAge", "ageBox"].forEach(function (id) { var bx = $(id); if (bx && id !== except) Array.prototype.forEach.call(bx.children, function (x, i) { x.setAttribute("aria-checked", AGES[i][0] === S.age ? "true" : "false"); }); });
  }
  function checkWelcome() { if (S.char && S.age) showWelcome(false); }
  function showWelcome(on) { var w = $("welcome"); if (w) w.hidden = !on; document.body.style.overflow = on ? "hidden" : ""; }


  /* ---------- 캘린더(.ics 가져오기) ---------- */
  var KW = [
    ["interview", /면접|interview/i], ["formal", /결혼|웨딩|장례|조문|돌잔치|wedding|funeral/i],
    ["date", /데이트|소개팅|기념일|디너|date\b|dinner/i], ["outing", /여행|나들이|소풍|캠핑|등산|트립|trip|travel|hike/i],
    ["workout", /운동|헬스|러닝|요가|필라테스|수영|gym|run\b|workout|yoga/i],
    ["biz", /회의|미팅|출근|발표|고객|업무|상담|보고|프레젠|meeting|client|review|sync/i],
    ["casual", /약속|친구|모임|브런치|카페|영화|쇼핑|점심|저녁|파티|brunch|lunch/i]
  ];
  var RANK = ["interview", "formal", "date", "outing", "workout", "biz", "casual"];
  var calEvents = [], calOv = {};
  try { calEvents = JSON.parse(store("of.cal") || "[]"); calOv = JSON.parse(store("of.calov") || "{}"); } catch (e) {}
  function classify(ev, date) {
    if (calOv[ev.uid]) return calOv[ev.uid];
    var t = ev.title + " " + (ev.loc || "");
    for (var i = 0; i < KW.length; i++) if (KW[i][1].test(t)) return KW[i][0];
    var wk = date.getDay() === 0 || date.getDay() === 6;
    return wk ? "casual" : "biz";
  }
  function icsDate(v, params) {
    var m = /^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?$/.exec(v); if (!m) return null;
    if (!m[4]) return { d: new Date(+m[1], +m[2] - 1, +m[3]), allDay: true };
    if (m[7]) return { d: new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0))), allDay: false };
    return { d: new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0)), allDay: false };
  }
  function parseICS(text) {
    var lines = text.replace(/\r\n?/g, "\n").replace(/\n[ \t]/g, "").split("\n"), out = [], cur = null;
    lines.forEach(function (ln, idx) {
      if (ln === "BEGIN:VEVENT") { cur = { title: "", loc: "", uid: "", rr: "" }; return; }
      if (ln === "END:VEVENT") { if (cur && cur.start) { if (!cur.uid) cur.uid = "e" + out.length + "_" + cur.title; out.push(cur); } cur = null; return; }
      if (!cur) return;
      var c = ln.indexOf(":"); if (c < 0) return;
      var key = ln.slice(0, c).split(";")[0].toUpperCase(), val = ln.slice(c + 1);
      if (key === "SUMMARY") cur.title = val.replace(/\\,/g, ",").replace(/\\n/gi, " ");
      else if (key === "LOCATION") cur.loc = val.replace(/\\,/g, ",");
      else if (key === "UID") cur.uid = val;
      else if (key === "RRULE") cur.rr = val;
      else if (key === "STATUS" && val === "CANCELLED") cur.cancel = true;
      else if (key === "DTSTART") { var p = icsDate(val); if (p) { cur.start = p.d.getTime(); cur.allDay = p.allDay; } }
    });
    return out.filter(function (e) { return !e.cancel; }).slice(0, 800);
  }
  function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function occurs(e, day) {
    var st = new Date(e.start), d0 = new Date(day.getFullYear(), day.getMonth(), day.getDate());
    if (!e.rr) return sameDay(st, day);
    if (d0 < new Date(st.getFullYear(), st.getMonth(), st.getDate())) return false;
    var r = {}; e.rr.split(";").forEach(function (p) { var kv = p.split("="); r[kv[0]] = kv[1]; });
    if (r.UNTIL) { var u = icsDate(r.UNTIL.replace(/Z$/, "")); if (u && d0 > u.d) return false; }
    var days = Math.round((d0 - new Date(st.getFullYear(), st.getMonth(), st.getDate())) / 864e5), iv = +(r.INTERVAL || 1);
    if (r.FREQ === "DAILY") return days % iv === 0;
    if (r.FREQ === "WEEKLY") {
      var names = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
      var okDay = r.BYDAY ? r.BYDAY.split(",").some(function (x) { return x.slice(-2) === names[day.getDay()]; }) : st.getDay() === day.getDay();
      return okDay && Math.floor(days / 7) % iv === 0;
    }
    if (r.FREQ === "MONTHLY") return st.getDate() === day.getDate();
    if (r.FREQ === "YEARLY") return st.getDate() === day.getDate() && st.getMonth() === day.getMonth();
    return false;
  }
  function dayDate() { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + S.day); return d; }
  function dayEvents() {
    var dd = dayDate();
    return calEvents.filter(function (e) { return occurs(e, dd); }).sort(function (a, b) {
      var ta = new Date(a.start), tb = new Date(b.start);
      return (a.allDay ? -1 : ta.getHours() * 60 + ta.getMinutes()) - (b.allDay ? -1 : tb.getHours() * 60 + tb.getMinutes());
    });
  }
  function autoEv() {
    if (!calEvents.length) return false;
    var dd = dayDate(), list = dayEvents().filter(function (e) { return !e.allDay; }), best = null;
    list.forEach(function (e) { var t = classify(e, dd); if (!best || RANK.indexOf(t) < RANK.indexOf(best)) best = t; });
    if (best) { S.ev = best; store("of.ev", best); syncEvChips(); return true; }
    return false;
  }
  function syncEvChips() {
    var box = $("events"); if (!box) return;
    EVENTS.forEach(function (e, i) { if (box.children[i]) box.children[i].setAttribute("aria-checked", e.id === S.ev ? "true" : "false"); });
  }
  function evLabel(id) { return EVENTS.filter(function (e) { return e.id === id; })[0].label; }
  function renderCal() {
    var ul = $("calList"), note = $("calNote"), dd = dayDate(); ul.textContent = "";
    $("icsClear").hidden = !calEvents.length;
    if (!calEvents.length) { note.textContent = "구글·애플·아웃룩 캘린더에서 내보낸 .ics 파일을 가져오면, 그날 일정에 맞춰 착장을 추천해요. 파일은 이 기기에만 저장돼요."; return; }
    var list = dayEvents();
    if (!list.length) { note.textContent = "이 날은 가져온 일정이 없어요. 위에서 직접 고르세요."; return; }
    var timed = list.filter(function (e) { return !e.allDay; });
    note.textContent = timed.length ? "일정이 여러 개면 가장 격식 있는 일정에 맞춰요. 분류가 틀리면 오른쪽 버튼을 눌러 바꾸세요." : "종일 일정만 있어서 위 일정 선택은 그대로예요.";
    list.forEach(function (e) {
      var li = el("li"), st = new Date(e.start);
      li.appendChild(el("span", "tm", e.allDay ? "종일" : ("0" + st.getHours()).slice(-2) + ":" + ("0" + st.getMinutes()).slice(-2)));
      li.appendChild(el("span", "tt", e.title || "(제목 없음)"));
      var tg = el("button", "tag", evLabel(classify(e, dd))); tg.type = "button";
      tg.addEventListener("click", function () {
        var cur = classify(e, dd), nx = EVENTS[(EVENTS.map(function (x) { return x.id; }).indexOf(cur) + 1) % EVENTS.length].id;
        calOv[e.uid] = nx; store("of.calov", JSON.stringify(calOv)); autoEv(); renderCal(); renderWeather(); renderLook();
      });
      li.appendChild(tg); ul.appendChild(li);
    });
  }
  function initCal() {
    var f = $("icsFile");
    f.addEventListener("change", function () {
      var file = f.files && f.files[0]; if (!file) return;
      var rd = new FileReader();
      rd.onload = function () {
        var ev = parseICS(String(rd.result || ""));
        if (!ev.length) { $("calNote").textContent = "일정을 읽지 못했어요. .ics 파일이 맞는지 확인해 주세요."; return; }
        calEvents = ev; store("of.cal", JSON.stringify(ev)); autoEv(); renderCal(); renderWeather(); renderLook();
      };
      rd.readAsText(file); f.value = "";
    });
    $("icsClear").addEventListener("click", function () { calEvents = []; calOv = {}; store("of.cal", "[]"); store("of.calov", "{}"); renderCal(); });
  }


  /* ---------- 내 옷장 · 무신사 스탠다드 코디 ---------- */
  S.trendOn = store("of.trend") !== "0";
  var closet = [], RAINRE = /방수|레인|우비|고어|waterproof|rain|gore/i;
  try { closet = JSON.parse(store("of.closet") || "[]"); } catch (e) {}
  function saveCloset() {
    try { localStorage.setItem("of.closet", JSON.stringify(closet)); return true; }
    catch (e) { $("clMsg").textContent = "저장 공간이 부족해요. 사진을 빼거나 옷을 지워주세요."; return false; }
  }
  function nearestName(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex); if (!m) return hex;
    var n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, best = null, bd = 1e9;
    Object.keys(K).forEach(function (k) {
      var h = parseInt(K[k][1].slice(1), 16), d = Math.pow(r - (h >> 16), 2) + Math.pow(g - ((h >> 8) & 255), 2) + Math.pow(b - (h & 255), 2);
      if (d < bd) { bd = d; best = K[k][0]; }
    });
    return best;
  }
  function tierOf(b) { return b <= 2 ? "cold" : (b <= 4 ? "cool" : "warm"); }
  function styleOk(c, ev) {
    if (c.style === "any") return true;
    if (ev.id === "formal" || ev.id === "interview") return c.style === "smart";
    return c.style === (ev.st === 0 ? "smart" : (ev.st === 1 ? "casual" : "sport"));
  }
  var LOOKS = null, lookOff = {};
  function lookKey(ev) { return S.day + "|" + ev.id + "|" + S.char + "|" + (S.age || ""); }
  // 무신사 스탠다드 코디만 써요. 내 나이대에 인기 있는 상품이 많이 든 코디를 앞에 둬요.
  function popIds() { var a = S.age === "50" ? "40" : S.age; return (LOOKS && a && LOOKS.popular[S.char + a]) || []; }
  function popLabel() { return (S.age === "40" || S.age === "50" ? "40대 이상" : S.age + "대") + " " + (S.char === "f" ? "여성" : "남성") + " 인기 상품"; }
  // 보여준 코디를 기기에 적어두고, 아직 안 보여준 코디 → 오래전에 보여준 코디 순으로 골라요. 전날 코디는 다시 나오지 않아요.
  var hist = null, HADCHAR = !!S.char;
  function dayNum() { var n = new Date(); return Math.floor((n.getTime() - n.getTimezoneOffset() * 6e4) / 864e5); }
  function loadHist() {
    if (hist) return hist;
    try { hist = JSON.parse(store("of.hist") || "null"); } catch (e) {}
    if (!hist || !hist.k) hist = { k: {}, since: HADCHAR ? dayNum() : 0 };
    return hist;
  }
  function lookIds(l) { var o = []; for (var k in l.items) if (k !== "소품" && k !== "신발") o = o.concat(l.items[k].ids || []); return o; }
  function lookPool(ev, band) {
    var fit = function (id) { return LOOKS.looks.filter(function (l) { return l.g === S.char && l.ev.indexOf(id) >= 0 && band >= l.bands[0] && band <= l.bands[1]; }); };
    var a = fit(ev.id), sub = { outing: "casual", casual: "outing" }[ev.id];
    if (sub && a.length < 4) fit(sub).forEach(function (l) { if (a.indexOf(l) < 0) a.push(l); });
    var pop = popIds(), score = function (l) { var n = 0; for (var k in l.items) (l.items[k].ids || []).forEach(function (i) { if (pop.indexOf(i) >= 0) n++; }); return n; };
    return a.map(function (l, i) { return { l: l, s: score(l), i: i }; }).sort(function (x, y) { return y.s - x.s || x.i - y.i; });
  }
  function rankLooks(pool, seen) {
    var last = {}, prev = null, prevIds = [];
    seen.forEach(function (h) { last[h[1]] = h[0]; prev = h[1]; });
    LOOKS.looks.forEach(function (l) { if (l.id === prev) prevIds = lookIds(l); });
    var P = pool.map(function (x) { return { l: x.l, s: x.s, i: x.i, t: last[x.l.id] || 0, o: lookIds(x.l).filter(function (g) { return prevIds.indexOf(g) >= 0; }).length }; });
    var ts = P.map(function (x) { return x.t; }).sort(function (x, y) { return x - y; }), cut = ts[0] === 0 ? 0 : ts[Math.max(0, Math.ceil(P.length / 2) - 1)];
    P.forEach(function (x) { x.g = x.l.id === prev ? 2 : (x.t <= cut ? 0 : 1); });
    return P.sort(function (x, y) { return x.g - y.g || (x.g ? x.t - y.t : 0) || x.o - y.o || y.s - x.s || x.t - y.t || x.i - y.i; }).map(function (x) { return x.l; });
  }
  function lookPick(r, ev) {
    if (!S.trendOn || !LOOKS) return null;
    var H = loadHist(), key = S.char + "|" + (S.age || "") + "|" + ev.id, t0 = dayNum(), all = null;
    var past = (H.k[key] || []).filter(function (h) { return h[0] < t0; }), cur = (H.k[key] || []).filter(function (h) { return h[0] === t0; })[0];
    if (!past.length && H.since === t0) past = oldPicks(ev, t0);
    for (var k = 0; k <= S.day; k++) {
      var band = k === S.day ? r.band : recommend(days[k], ev, S.sens).band, pool = lookPool(ev, band);
      if (!pool.length) { if (k === S.day) return null; continue; }
      all = rankLooks(pool, past);
      if (k === 0 && cur) { var c = all.filter(function (l) { return l.id === cur[1]; })[0]; if (c) all = [c].concat(all.filter(function (l) { return l !== c; })); }
      if (k === 0 && (!cur || cur[1] !== all[0].id)) {
        H.k[key] = past.concat([[t0, all[0].id]]).slice(-30); store("of.hist", JSON.stringify(H));
      }
      past = past.concat([[t0 + k, all[0].id]]);
    }
    var i = (lookOff[lookKey(ev)] || 0) % all.length;
    return { look: all[i], n: all.length, i: i };
  }
  // 이전 버전에서 어제·오늘 보여준 코디. 처음 한 번만 기록이 없을 때 써요.
  function oldPicks(ev, t0) {
    var band = recommend(days[0], ev, S.sens).band;
    var P = lookPool(ev, band).map(function (x) { return x.l; }).filter(function (l) { return l.ev.indexOf(ev.id) >= 0 && +l.id.slice(1) <= 84; });
    if (!P.length) return [];
    var top = Math.min(P.length, Math.max(2, Math.ceil(P.length / 2)));
    return [[t0 - 2, P[((t0 - 1) % top) % P.length].id], [t0 - 1, P[(t0 % top) % P.length].id]];
  }
  function setGoods(it, ids, why) {
    var pop = popIds();
    it.look = true; it.none = 0; it.goods = ids.map(function (i) { var g = LOOKS.goods[i]; return { id: i, nm: g[0], col: g[1] }; });
    var g0 = LOOKS.goods[ids[0]]; it.nm = it.goods.map(function (g) { return g.nm; }).join(" + "); it.col = [g0[1], g0[2]];
    var w = []; if (why) w.push(why);
    if (ids.some(function (i) { return pop.indexOf(i) >= 0; })) w.push(popLabel());
    if (ids.some(function (i) { return LOOKS.goods[i][3]; })) w.push("여러 색 중 하나로 골랐어요");
    it.why = w.join(" · ");
  }
  function applyLook(r, d, l) {
    var wet = d.cond === "rain" || d.cond === "storm", snow = d.cond === "snow", W = "원본 코디에는 없는 상품이에요";
    ["겉옷", "상의", "하의", "신발", "소품"].forEach(function (slot) {
      var x = l.items[slot]; if (!x) return;
      if ((wet && (slot === "겉옷" || slot === "신발" || slot === "소품")) || (snow && slot === "신발")) return;
      var it = r.items.filter(function (i) { return i.slot === slot; })[0];
      if (x.none) { if (it) { it.none = 1; it.nm = "겉옷 없이"; it.why = "겉옷이 필요 없는 기온"; it.col = null; it.look = true; } return; }
      if (x.onepiece) { if (it) { it.none = 1; it.nm = "원피스라 따로 없음"; it.why = ""; it.col = null; it.look = true; } return; }
      if (!it) { it = { slot: slot, ico: "acc" }; r.items.push(it); }
      setGoods(it, x.ids, x.swap ? W : "");
    });
    r.items.forEach(function (it) {
      if (it.look || it.none) return;
      it.look = true;
      if (wet && it.slot === "신발" && S.char === "m") { if (!/러닝/.test(it.nm)) setGoods(it, ["4949149"], "비 오는 날이라 바꿨어요"); }
      else if (wet && it.slot === "소품") { if (/장우산/.test(it.nm)) setGoods(it, ["793813"], it.why); }
      else if (it.slot === "소품" && !wet && r.band <= 2) setGoods(it, [S.char === "f" ? "6707280" : "5248227"], "추워서 더했어요");
    });
    r.items.forEach(function (it) { if (!it.goods && !it.none) it.why = (it.why ? it.why + " · " : "") + "무탠다드 상품 아님"; });
    if (wet) r.notes.unshift("비가 와서 겉옷은 방수 되는 옷으로 바꿨어요.");
    else if (snow) r.notes.unshift("눈이 와서 신발은 방한 부츠로 바꿨어요.");
  }
  function personalize(r, d, ev) {
    var lp = lookPick(r, ev); r.lp = lp;
    if (lp) applyLook(r, d, lp.look);
    var wet = d.cond === "rain" || d.cond === "storm", tr = tierOf(r.band), seed = new Date().getDate() + S.day, any = false;
    r.items.forEach(function (it) {
      if (it.none) return;
      var c = closet.filter(function (x) {
        return x.slot === it.slot && (x.temp === "any" || x.temp === tr) && styleOk(x, ev) && (!wet || (it.slot !== "겉옷" && it.slot !== "신발") || RAINRE.test((x.brand || "") + " " + x.name));
      });
      if (!c.length) return;
      var m = c[seed % c.length]; any = true;
      it.mine = true; it.goods = null; it.nm = (m.brand ? m.brand + " " : "") + m.name; it.col = m.col; it.photo = m.photo || ""; it.why = "내 옷장에서 골랐어요";
    });
    r.mineUsed = any;
    if (S.trendOn && LOOKS) LOOKS.tips.forEach(function (tp) {
      if (tp.ev.indexOf(ev.id) >= 0 && (tp.g === "all" || tp.g === S.char) && (!tp.bands || (r.band >= tp.bands[0] && r.band <= tp.bands[1]))) r.notes.push(tp.text);
    });
  }
  function renderCloset() {
    var ul = $("clList"); ul.textContent = ""; $("clCount").textContent = closet.length;
    if (!closet.length) ul.appendChild(el("li", "empty", "아직 등록한 옷이 없어요."));
    closet.forEach(function (c) {
      var li = el("li"), th = el("div", "tile");
      if (c.photo) { var im = el("img"); im.src = c.photo; im.alt = c.name; th.appendChild(im); }
      else th.innerHTML = itemIcon({ slot: c.slot, nm: c.name, col: c.col, ico: 0 });
      var tx = el("div", "cltx");
      tx.appendChild(el("div", "nm", (c.brand ? c.brand + " " : "") + c.name));
      tx.appendChild(el("div", "why", c.slot + " · " + c.col[0] + " · " + ({ any: "계절 무관", cold: "추운 날", cool: "쌀쌀한 날", warm: "따뜻한 날" })[c.temp] + " · " + ({ any: "스타일 무관", smart: "격식", casual: "캐주얼", sport: "운동" })[c.style]));
      var rm = el("button", "tag", "삭제"); rm.type = "button";
      rm.addEventListener("click", function () { closet = closet.filter(function (x) { return x.id !== c.id; }); saveCloset(); renderCloset(); renderLook(); });
      li.appendChild(th); li.appendChild(tx); li.appendChild(rm); ul.appendChild(li);
    });
  }
  function shrink(file, cb) {
    var rd = new FileReader();
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        var k = 240 / Math.max(im.width, im.height, 240), cv = document.createElement("canvas");
        cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height); cb(cv.toDataURL("image/jpeg", 0.7));
      };
      im.onerror = function () { cb(""); }; im.src = String(rd.result);
    };
    rd.onerror = function () { cb(""); }; rd.readAsDataURL(file);
  }
  function initCloset() {
    var tg = $("trendOn"); tg.checked = S.trendOn;
    tg.addEventListener("change", function () { S.trendOn = tg.checked; store("of.trend", tg.checked ? "1" : "0"); renderLook(); });
    var dirty = {};
    ["clSlot", "clTemp", "clStyle", "clColor"].forEach(function (id) { $(id).addEventListener("change", function (e) { if (e.isTrusted) dirty[id] = true; }); });
    var KWS = [["겉옷", /코트|패딩|파카|다운|점퍼|바람막이|트렌치|무스탕|레인|자켓|재킷|jacket|coat|parka|puffer/i], ["신발", /신발|스니커|구두|로퍼|부츠|슈즈|운동화|샌들|더비|옥스퍼드|힐|러닝화|boot|sneaker|loafer|shoe/i], ["하의", /팬츠|바지|청바지|데님|(^|\s)진(\s|$)|슬랙스|치노|스커트|치마|레깅스|조거|쇼츠|반바지|pants|jeans|skirt|shorts/i], ["소품", /목도리|머플러|스카프|장갑|모자|비니|벨트|가방|우산|scarf|glove|beanie|hat|belt|bag/i], ["상의", /니트|스웨터|셔츠|티셔츠|(^|\s)티(\s|$)|후디|후드|맨투맨|블라우스|터틀넥|가디건|폴로|블레이저|수트|knit|sweater|shirt|hoodie|tee|blazer/i]];
    var KWC = [[/블랙|검정|black/i, "#1b1b1b"], [/화이트|흰|white/i, "#f2f2f2"], [/아이보리|크림|ivory|cream/i, "#efe6d2"], [/네이비|navy/i, "#1f2a44"], [/차콜|charcoal/i, "#3a3f47"], [/그레이|회색|grey|gray/i, "#8a8f96"], [/베이지|beige/i, "#cdb995"], [/카멜|camel/i, "#b08968"], [/브라운|갈색|brown/i, "#6b4a35"], [/올리브|카키|olive|khaki/i, "#6b6b3a"], [/버건디|와인|burgundy/i, "#6e1f2e"], [/데님|인디고|denim|indigo/i, "#3e5c86"], [/블루|파랑|blue/i, "#2f5fa0"], [/레드|빨강|red/i, "#b3262e"], [/핑크|pink/i, "#e9a3b5"], [/그린|초록|green/i, "#3c7a4f"]];
    function guess() {
      var tx = ($("clBrand").value + " " + $("clName").value).trim(), g = [];
      var lk = $("clSearch"); if (lk) { lk.hidden = !tx; lk.href = "https://www.google.com/search?tbm=isch&q=" + encodeURIComponent(tx); }
      if (!tx) return;
      var slot = null; for (var i = 0; i < KWS.length; i++) if (KWS[i][1].test(tx)) { slot = KWS[i][0]; break; }
      if (/수트|블레이저|blazer/i.test(tx)) slot = "상의";
      if (slot && !dirty.clSlot) { $("clSlot").value = slot; g.push("종류 " + slot); }
      for (var j = 0; j < KWC.length; j++) if (KWC[j][0].test(tx)) { if (!dirty.clColor) { $("clColor").value = KWC[j][1]; g.push("색 " + KWC[j][0].source.split("|")[0]); } break; }
      var tp = /패딩|다운|파카|울|캐시미어|기모|코트|니트|무스탕|wool|cashmere/i.test(tx) ? "cold" : /린넨|반팔|반바지|쇼츠|민소매|샌들|linen|shorts|sandal/i.test(tx) ? "warm" : /자켓|재킷|가디건|맨투맨|후디|후드|청바지|(^|\s)진(\s|$)/i.test(tx) ? "cool" : null;
      if (tp && !dirty.clTemp) { $("clTemp").value = tp; g.push("계절"); }
      var st = /수트|슬랙스|셔츠|구두|로퍼|블레이저|옥스퍼드|더비|블라우스|suit|blazer|oxford|loafer/i.test(tx) ? "smart" : /러닝|트레이닝|조거|요가|레깅스|스포츠|운동|run|sport|training/i.test(tx) ? "sport" : /후디|후드|맨투맨|청바지|데님|스니커|티셔츠|hoodie|jeans|sneaker|tee/i.test(tx) ? "casual" : null;
      if (st && !dirty.clStyle) { $("clStyle").value = st; g.push("스타일"); }
      $("clMsg").textContent = g.length ? "이름을 보고 " + g.join("·") + "을(를) 추측해 채웠어요. 맞는지 확인하세요." : "";
    }
    $("clBrand").addEventListener("input", guess); $("clName").addEventListener("input", guess);
    $("clAdd").addEventListener("click", function () {
      var name = $("clName").value.trim(), brand = $("clBrand").value.trim(), msg = $("clMsg"); msg.textContent = "";
      if (!name) { msg.textContent = "옷 이름(예: 니트, 후디, 울 코트)을 적어주세요."; return; }
      var hex = $("clColor").value, f = $("clPhoto").files && $("clPhoto").files[0];
      function done(photo) {
        closet.push({ id: Date.now() + "" + Math.floor(Math.random() * 1000), slot: $("clSlot").value, brand: brand, name: name, col: [nearestName(hex), hex], temp: $("clTemp").value, style: $("clStyle").value, photo: photo });
        if (saveCloset()) { $("clName").value = ""; $("clBrand").value = ""; $("clPhoto").value = ""; dirty = {}; if ($("clSearch")) $("clSearch").hidden = true; renderCloset(); renderLook(); }
        else closet.pop();
      }
      if (f) shrink(f, done); else done("");
    });
    renderCloset();
  }
  function loadLooks() {
    try {
      fetch("musinsa.json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j && j.looks && j.goods) { LOOKS = j; renderLook(); } }).catch(function () {});
    } catch (e) {}
  }

  /* ---------- 렌더 ---------- */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var lastText = "";

  function renderAll() { renderTabs(); renderWeather(); renderLook(); renderCal(); syncManual(); }

  function renderTabs() {
    var box = $("days"); box.textContent = "";
    days.forEach(function (d, i) {
      var b = el("button", null, d.label); b.type = "button"; b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === S.day ? "true" : "false");
      b.addEventListener("click", function () { S.day = i; autoEv(); renderAll(); });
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
    var d = days[S.day], ev = evObj(), r = recommend(d, ev, S.sens); personalize(r, d, ev);
    $("lookTitle").textContent = ev.label + " 착장";
    var core = r.items.filter(function (i) { return !i.none && i.slot !== "소품"; }).map(function (i) { return i.nm; });
    var s1 = d.label + "은 " + COND[d.cond].phrase + " 날씨로, 최고 " + d.hi + "도 · 최저 " + d.lo + "도입니다.";
    var s2 = ev.label + "에는 " + core.join(", ") + " 조합을 추천드립니다.";
    var say = $("say"); say.textContent = ""; say.appendChild(el("span", null, s1)); say.appendChild(el("span", null, s2));
    lastText = s1 + " " + s2;
    var lb = $("lookSrc"); lb.textContent = "";
    if (r.lp) {
      var lt = el("p", "calnote"), L = r.lp.look;
      lt.appendChild(el("strong", null, L.name)); lt.appendChild(document.createTextNode(" · "));
      if (L.snap) { var sa = el("a", null, "무신사 코디 원본"); sa.href = "https://www.musinsa.com/snap/" + L.snap; sa.target = "_blank"; sa.rel = "noopener noreferrer"; lt.appendChild(sa); }
      else lt.appendChild(document.createTextNode("무탠다드 상품으로 앱이 조합"));
      lb.appendChild(lt);
      if (r.lp.n > 1) {
        var nx = el("button", "btn ghost", "다른 코디 보기 (" + (r.lp.i + 1) + "/" + r.lp.n + ")"); nx.type = "button"; nx.id = "nextLook";
        nx.addEventListener("click", function () { var k = lookKey(ev); lookOff[k] = (lookOff[k] || 0) + 1; renderLook(); $("nextLook").focus(); });
        lb.appendChild(nx);
      }
    }
    var ul = $("items"); ul.textContent = "";
    r.items.forEach(function (it) {
      var li = el("li", it.none ? "none" : "");
      var tile = el("div", "tile"); if (it.photo) { var pi = el("img"); pi.src = it.photo; pi.alt = it.nm; tile.appendChild(pi); } else tile.innerHTML = itemIcon(it);
      var tx = el("div"); tx.appendChild(el("div", "slot", it.slot)); var nmE = el("div", "nm");
      if (it.goods) it.goods.forEach(function (g, q) { if (q) nmE.appendChild(document.createTextNode(" + ")); var ga = el("a", null, g.nm + (q ? " (" + g.col + ")" : "")); ga.href = "https://www.musinsa.com/products/" + g.id; ga.target = "_blank"; ga.rel = "noopener noreferrer"; nmE.appendChild(ga); });
      else nmE.textContent = it.nm;
      tx.appendChild(nmE);
      if (it.col) {
        var cl = el("div", "col"); var dot = el("i", "dot"); dot.style.background = it.col[1]; cl.appendChild(dot);
        cl.appendChild(document.createTextNode(it.col[0] + " " + it.col[1])); tx.appendChild(cl);
      }
      if (it.why) tx.appendChild(el("div", it.mine ? "why mine" : "why", it.why));
      li.appendChild(tile); li.appendChild(tx); ul.appendChild(li);
    });
    var wetDay = d.cond === "rain" || d.cond === "storm", band = r.band, tier;
    if (wetDay) tier = band <= 1 ? "freeze" : "rain";
    else if (d.cond === "snow") tier = "snow";
    else if (band <= 2) tier = "freeze";
    else if (band <= 4) tier = "clear";
    else if (band >= 7) tier = "hot";
    else tier = "warm";
    var CH = charObj(), OU = OUTFITS[CH.id] && OUTFITS[CH.id][ev.id], fig = $("fig");
    fig.textContent = "";
    var oim = el("img"); oim.alt = "추천 착장을 입은 내 캐릭터"; oim.src = (OU && (OU[tier] || (tier === "snow" ? OU.freeze : tier === "hot" ? OU.warm : ""))) || CH.url;
    oim.onerror = function () { if (oim.src !== CH.url) oim.src = CH.url; };
    fig.appendChild(oim);
    var pb = $("photo"); pb.href = r.lp && r.lp.look.snap ? "https://www.musinsa.com/snap/" + r.lp.look.snap : "https://www.musinsa.com/brand/" + (S.char === "f" ? "musinsastandardwoman" : "musinsastandard");
    pb.textContent = r.lp && r.lp.look.snap ? "무신사에서 이 코디 보기" : "무신사 스탠다드 둘러보기";
    var sn = $("stageNote"); if (sn) sn.textContent = r.lp || r.mineUsed ? "캐릭터 이미지는 기본 추천 착장이에요. 오늘의 코디는 아래 목록을 보세요." : "";
    var tc = $("trendCard"); if (tc) { tc.textContent = ""; tc.hidden = !LOOKS; if (LOOKS) { tc.appendChild(el("h3", null, "추천 기준: 무신사 스탠다드")); tc.appendChild(el("p", null, "옷은 무신사 스탠다드 상품으로, 인기 상품 표시는 무신사 " + LOOKS.rank + " 기준이에요. 가격과 품절 여부는 상품 페이지에서 확인하세요.")); var sp = el("p", "srcs"); LOOKS.sources.forEach(function (so, i) { var a = el("a", null, so[0]); a.href = so[1]; a.target = "_blank"; a.rel = "noopener noreferrer"; if (i) sp.appendChild(document.createTextNode(" · ")); sp.appendChild(a); }); tc.appendChild(sp); } }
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
            timeoutFetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + la + "&longitude=" + lo + "&localityLanguage=en", 5000)
              .then(function (g) { return g.locality || g.city || g.principalSubdivision || "내 위치"; }, function () { return "내 위치"; })
              .then(function (nm) { return loadLive(la, lo, nm); }); },
          function () { done = true; setStatus("위치를 가져오지 못했어요. 도시를 직접 골라 주세요."); }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
      } catch (e) { setStatus("위치를 가져오지 못했어요. 도시를 직접 골라 주세요."); }
      setTimeout(function () { if (!done) setStatus("위치를 가져오지 못했어요. 도시를 직접 골라 주세요."); }, 9000);
    });
    buildEvents(); initCal(); initCloset(); loadLooks(); autoEv(); syncEvChips(); buildChars("chars"); buildChars("welcomeChars", checkWelcome); buildAge("welcomeAge", checkWelcome); buildAge("ageBox"); showWelcome(!(S.char && S.age));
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
  if ("serviceWorker" in navigator) { window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); }); }
  var dip = null, ib = $("installBtn");
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); dip = e; if (ib) ib.hidden = false; });
  if (ib) ib.addEventListener("click", function () { if (dip) { dip.prompt(); dip = null; ib.hidden = true; } });
})();
