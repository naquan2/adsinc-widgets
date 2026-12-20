/* MyAdsInc report widget. Built from the MyAdsInc report template; UI code only, no report data.
 * Usage: <script>window.R = { ...report data... }</script>
 *        <script src="https://cdn.jsdelivr.net/gh/naquan2/adsinc-widgets@1/report.js"></script>
 */
(function () {
  if (!document.getElementById("adsinc-rp-css")) {
    var st = document.createElement("style");
    st.id = "adsinc-rp-css";
    st.textContent = ".rp{--fg:var(--text-primary,#1f2328);--mut:var(--text-secondary,#6b7280);--bd:var(--border,#e5e7eb);--sf:var(--surface-1,#fff);\n --good:#1a7f37;--warn:#b26a00;--bad:#cf222e;--spend:#5b6b85;--good-bg:rgba(26,127,55,.13);--warn-bg:rgba(194,124,14,.15);--bad-bg:rgba(207,34,46,.11);--mut-bg:rgba(127,127,127,.15);font:14px/1.5 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;color:var(--fg)}\n.rp.dark{--good:#4ac26b;--warn:#e0a83a;--bad:#ff7b72;--spend:#8fa1bf;--good-bg:rgba(74,194,107,.16);--warn-bg:rgba(224,168,58,.16);--bad-bg:rgba(255,123,114,.15);--mut-bg:rgba(170,170,170,.16)}\n.rp h2{font-size:20px;margin:24px 0 10px}.rp h3{font-size:16px;margin:0 0 12px}\n.rp .sub{color:var(--mut);font-size:13px}.rp .badge{display:inline-block;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:600;background:var(--good-bg);color:var(--good)}\n.rp .badge.paused{background:var(--mut-bg);color:var(--mut)}\n.rp .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}\n.rp .card{border:1px solid var(--bd);border-radius:14px;padding:16px 18px;background:var(--sf)}\n.rp .big{font-size:34px;font-weight:700;letter-spacing:-.5px;line-height:1.15;margin:4px 0}\n.rp .up{color:var(--good)}.rp .down{color:var(--bad)}.rp .neutral{color:var(--mut)}.rp .rise{color:#2563eb}.rp .fall{color:#d97706}\n.rp .stack{display:flex;height:12px;border-radius:999px;overflow:hidden;margin:14px 0}\n.rp .leg{display:flex;justify-content:space-between;padding:6px 0}.rp .leg b{font-weight:600}\n.rp .dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px;vertical-align:middle}\n.rp .hb{margin:10px 0}.rp .hb .row{display:flex;justify-content:space-between;margin-bottom:4px}\n.rp .track{height:14px;border-radius:7px;background:rgba(127,127,127,.15);overflow:hidden}.rp .fill{height:100%;border-radius:7px}\n.rp .prog{height:8px;border-radius:4px;background:rgba(127,127,127,.15);margin-top:8px}.rp .prog>div{height:100%;border-radius:4px;background:var(--spend)}\n.rp svg text{fill:var(--mut);font-size:12px}.rp .note{color:var(--mut);font-size:12px;margin-top:8px}\n.rp .insight{font-weight:600;margin-top:10px}\n.rp .periods{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.rp .periods button{padding:5px 12px;border:1px solid var(--bd);border-radius:999px;background:transparent;color:var(--fg);cursor:pointer;font:inherit;font-size:13px}\n.rp .periods button.on{background:#2563eb;border-color:#2563eb;color:#fff;font-weight:600}\n.rp .chip{display:inline-block;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:600;margin:2px 4px 2px 0}\n.rp .chip.good{background:var(--good-bg);color:var(--good)}.rp .chip.warn{background:var(--warn-bg);color:var(--warn)}.rp .chip.bad{background:var(--bad-bg);color:var(--bad)}.rp .chip.mut{background:var(--mut-bg);color:var(--mut)}\n.rp table.vs{width:100%;border-collapse:collapse}.rp table.vs td,.rp table.vs th{padding:7px 6px;border-bottom:1px solid var(--bd);text-align:right}\n.rp table.vs td:first-child,.rp table.vs th:first-child{text-align:left}.rp table.vs .win{font-weight:700;color:var(--good)}\n.rp .verdict{display:flex;gap:10px;align-items:flex-start;border-left:4px solid var(--spend);padding:10px 14px;background:rgba(127,127,127,.06);border-radius:0 10px 10px 0;margin:14px 0}\n.rp .brand{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:22px;padding:12px 16px;border:1px solid var(--bd);border-radius:12px;font-size:13px;color:var(--mut)}\n.rp .brand .mark{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:7px;background:#2f54eb;color:#fff;font-weight:800;font-size:13px}\n.rp .brand b{color:var(--fg)}.rp .brand a{color:var(--fg);font-weight:600}\n.rp details.sec{border:1px solid var(--bd);border-radius:14px;margin:10px 0;background:var(--sf)}\n.rp details.sec>summary{list-style:none;cursor:pointer;padding:14px 18px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n.rp details.sec>summary::-webkit-details-marker{display:none}\n.rp details.sec>summary .t{font-weight:700;font-size:15px}.rp details.sec>summary .h{color:var(--mut);font-size:13px;flex:1 1 220px}\n.rp details.sec>summary .deep{margin-left:auto;padding:5px 12px;border-radius:999px;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer;font:600 12px/1.2 inherit;white-space:nowrap}.rp details.sec>summary .deep:hover{background:#111;border-color:#111;color:#fff}\n.rp details.sec>summary .deep+.go,.rp details.sec>summary .deep+.deep{margin-left:0}\n.rp details.sec>summary .btns{margin-left:auto;display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:8px}.rp details.sec>summary .btns .deep,.rp details.sec>summary .btns .go{margin-left:0}\n.rp .grp{margin:22px 0 4px;font-weight:700;font-size:13px;color:var(--mut)}.rp .next{margin-top:14px}.rp .next button{margin:6px 6px 0 0;padding:7px 14px;border:1px solid var(--bd);border-radius:999px;background:transparent;color:var(--fg);cursor:pointer;font:inherit}.rp .next button.main{border-color:#2563eb;background:#2563eb;color:#fff;font-weight:600}\n.rp details.sec>summary .go{margin-left:auto;font-size:12px;font-weight:600;color:inherit;white-space:nowrap}\n.rp details.sec[open]>summary .go::after{content:\" ▲\"}.rp details.sec:not([open])>summary .go::after{content:\" ▼\"}\n.rp details.sec>.body{padding:0 14px 14px}.rp details.sec>.body>h2{display:none}\n.rp .calc .in{margin:10px 0}.rp .calc .in .row{display:flex;justify-content:space-between;gap:8px}.rp .calc .in .row b{white-space:nowrap}\n.rp .calc input[type=range]{width:100%;accent-color:#2563eb;margin:6px 0 0}.rp .calc .src{color:var(--mut);font-size:12px}\n.rp .calc .out{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;border-top:1px solid var(--bd);margin-top:14px;padding-top:12px}\n.rp .calc .out .v{font-size:22px;font-weight:700}.rp .calc .reset{margin-top:12px;width:100%;padding:8px;border:1px solid var(--bd);border-radius:999px;background:transparent;color:var(--fg);cursor:pointer;font:inherit}\n.rp .verdict.good{border-color:var(--good)}.rp .verdict.warn{border-color:var(--warn)}.rp .verdict.bad{border-color:var(--bad)}\n";
    (document.head || document.documentElement).appendChild(st);
  }
  if (!document.getElementById("rp")) {
    var d = document.createElement("div");
    d.className = "rp"; d.id = "rp";
    var cs = document.currentScript;
    if (cs && cs.parentNode) cs.parentNode.insertBefore(d, cs); else document.body.appendChild(d);
  }
  // Some hosts (the Claude.ai widget) run this file before the inline <script> that sets window.R, so wait for the data.
  var tries = 0;
  (function start() {
    var R = window.ADSINC_REPORT || window.R;
    if ((!R || typeof R !== "object" || !Object.keys(R).length) && tries++ < 100) return setTimeout(start, 50);
    R = R || {};
(function () {
  const C = { good: "var(--good)", warn: "var(--warn)", bad: "var(--bad)", spend: "var(--spend)" };
  const PAL = ["#5b6b85", "#0f8a7a", "#d97706", "#6366f1", "#db2777", "#0891b2", "#65a30d"];
  const nf = (v) => (typeof v === "string" && (v.trim() === "" || !isFinite(Number(v))) ? v : Number(v).toLocaleString("vi-VN", { maximumFractionDigits: 2 }));
  const money = (v) => nf(v) + " " + (R.currency || "đ");
  const el = document.getElementById("rp");
  let h = "";
  if (R.title) h += `<h2 style="font-size:26px;margin-top:0">${R.title}</h2><div class="sub">${R.meta || ""}</div>
    <div style="margin:8px 0"><span class="badge ${R.status === "ACTIVE" ? "" : "paused"}">${R.status || ""}</span> <span class="sub">${R.source || ""}</span></div>
    ${R.summary ? `<div class="insight">${R.summary}</div>` : ""}`;
  if (R.verdict) h += `<div class="verdict ${R.verdict.tone || ""}"><div>${R.verdict.text}</div></div>`;
  if (R.kpis) h += `<div class="grid" style="margin-top:16px">` + R.kpis.map((k) => `<div class="card"><div class="sub">${k.label}</div>
    <div class="big">${k.money && isFinite(Number(k.value)) ? money(k.value) : nf(k.value)}</div>${k.sub ? `<div class="sub">${k.sub}</div>` : ""}
    ${k.progress != null ? `<div class="prog"><div style="width:${Math.min(k.progress, 100)}%"></div></div>` : ""}
    ${k.delta ? `<div class="${k.good === true ? "up" : k.good === false ? "down" : k.trend === "up" ? "rise" : k.trend === "down" ? "fall" : "neutral"}" style="font-size:13px;margin-top:4px">${k.delta}</div>` : ""}</div>`).join("") + `</div>`;
  if (R.spend) {
    const tot = R.spend.items.reduce((s, i) => s + i[1], 0);
    h += `<h2>${R.spend.title}</h2><div class="card"><div class="sub">Tổng</div><div class="big">${money(tot)}</div><div class="stack">` +
      R.spend.items.map((i, n) => `<div style="width:${(i[1] / tot) * 100}%;background:${PAL[n % PAL.length]}"></div>`).join("") + `</div>` +
      R.spend.items.map((i, n) => `<div class="leg"><span><span class="dot" style="background:${PAL[n % PAL.length]}"></span>${i[0]}</span><span><b>${money(i[1])}</b> <span class="sub">${nf((i[1] / tot) * 100)}%</span></span></div>`).join("") +
      (R.spend.note ? `<div class="note">${R.spend.note}</div>` : "") + `</div>`;
  }
  const axis = (max) => { const step = Math.pow(10, Math.floor(Math.log10(max || 1))); const top = Math.ceil(max / step) * step || 1; return [top, top / 2, 0]; };
  if (R.daily) {
    const W = 640, H = 236, P = 36, n = R.daily.values.length, top = axis(Math.max(...R.daily.values))[0], bw = (W - P) / n * 0.62;
    let s = "";
    axis(top).forEach((t) => { const y = 26 + (H - 56) * (1 - t / top); s += `<line x1="${P}" x2="${W}" y1="${y}" y2="${y}" stroke="rgba(127,127,127,.2)" stroke-dasharray="3 3"/><text x="0" y="${y + 4}">${nf(t)}</text>`; });
    // Trên 14 ngày: nhãn ngày cách 7 ngày (và ngày cuối), bỏ số trên cột để nhãn không chồng nhau.
    const step = n > 14 ? 7 : 1;
    R.daily.values.forEach((v, i) => { const x = P + (W - P) / n * i + ((W - P) / n - bw) / 2, bh = (H - 56) * v / top, last = R.daily.labels[i].endsWith("*");
      const showLabel = i === n - 1 || (i % step === 0 && n - 1 - i >= 3);
      s += `<rect x="${x}" y="${26 + (H - 56) - bh}" width="${bw}" height="${bh}" rx="${n > 14 ? 3 : 6}" fill="${last ? "#93b4f5" : "#3b82f6"}"/>` +
        (n <= 14 ? `<text x="${x + bw / 2}" y="${22 + (H - 56) - bh}" text-anchor="middle">${nf(v)}</text>` : "") +
        (showLabel ? `<text x="${i === n - 1 && n > 14 ? x + bw : x + bw / 2}" y="${H - 8}" text-anchor="${i === n - 1 && n > 14 ? "end" : "middle"}">${R.daily.labels[i]}</text>` : ""); });
    (R.daily.markers || []).forEach(([i, label], k) => { const x = P + (W - P) / n * i + 2;
      s += `<line x1="${x}" x2="${x}" y1="14" y2="${H - 30}" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/><text x="${x + 4}" y="${12 + k * 13}" style="fill:#d97706">${label}</text>`; });
    h += `<h2>${R.daily.title}</h2><div class="card"><svg viewBox="0 0 ${W} ${H}" width="100%">${s}</svg><div class="note">* Hôm nay, kỳ chưa kết thúc.${R.daily.markers ? " Vạch cam: thay đổi trên tài khoản." : ""}</div></div>`;
  }
  if (R.line) {
    const W = 640, H = 220, P = 56, v = R.line.values, n = v.length, top = axis(Math.max(...v))[0];
    const pt = (i) => [P + 10 + (W - P - 50) * i / (n - 1), 10 + (H - 40) * (1 - v[i] / top)];
    let s = "";
    axis(top).forEach((t) => { const y = 10 + (H - 40) * (1 - t / top); s += `<line x1="${P}" x2="${W}" y1="${y}" y2="${y}" stroke="rgba(127,127,127,.2)" stroke-dasharray="3 3"/><text x="0" y="${y + 4}">${nf(t)}</text>`; });
    s += `<polyline fill="none" stroke="#3b82f6" stroke-width="2.5" points="${v.map((_, i) => pt(i).join(",")).join(" ")}"/>`;
    v.forEach((val, i) => { const [x, y] = pt(i); s += `<circle cx="${x}" cy="${y}" r="4" fill="#3b82f6"/><text x="${x}" y="${H - 8}" text-anchor="middle">${R.line.labels[i]}</text>`; });
    h += `<h2>${R.line.title}</h2><div class="card"><svg viewBox="0 0 ${W} ${H}" width="100%">${s}</svg></div>`;
  }
  // Bộ tính chi phí mục tiêu và mô phỏng cải thiện: thanh trượt, tính lại ngay trong widget.
  const slider = (calc, key, label, a, fmt) => `<div class="in"><div class="row"><span>${label}${a[4] ? ` <span class="src">· ${esc0(a[4])}</span>` : ""}</span><b data-o="${key}">${fmt(a[0])}</b></div>
    <input type="range" data-calc="${calc}" data-k="${key}" min="${a[1]}" max="${a[2]}" step="${a[3]}" value="${a[0]}"></div>`;
  const esc0 = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const pct = (v) => nf(v) + "%";
  const CES_PARTS = [["attention", "Khả năng thu hút"], ["engagement", "Khả năng tương tác"], ["action", "Khả năng tạo hành động"], ["cost", "Hiệu quả chi phí"], ["durability", "Độ bền nội dung"]];
  // Trọng số 8 tiêu chí chấm nội dung (hình ảnh, thu hút, nổi bật sản phẩm, thuyết phục, CTA, khác biệt, niềm tin, phù hợp mục tiêu) theo mục tiêu.
  const AI_W = { message: [15, 15, 10, 15, 15, 10, 10, 10], profile: [15, 20, 10, 10, 20, 10, 5, 10], purchase: [10, 15, 15, 15, 15, 10, 15, 5], traffic: [15, 20, 10, 10, 20, 10, 5, 10] };
  const wavg = (vals, W) => { let a = 0, b = 0; vals.forEach((x, i) => { if (x != null) { const w = W ? (W[i] || 0) : 1; a += x * w; b += w; } }); return b ? a / b : 0; };
  const GOALS = [["message", "Tin nhắn"], ["profile", "Truy cập trang cá nhân"], ["purchase", "Mua hàng"], ["traffic", "Lưu lượng"]];
  const goalSel = (cur) => `<div class="in"><span class="sub">Trọng số theo mục tiêu </span><select data-goal style="padding:4px 8px;border:1px solid var(--bd);border-radius:8px;background:transparent;color:var(--fg);font:inherit">${GOALS.map(([k, l]) => `<option value="${k}"${k === cur ? " selected" : ""}>${l}</option>`).join("")}</select></div>`;
  // Vòng điểm (CES) và đồng hồ nửa vòng (chấm nội dung trước khi chạy).
  const ring = (v, label, sub) => { const [t, tone] = lvl(v), C = 2 * Math.PI * 40; return `<div style="display:flex;align-items:center;gap:18px;margin-bottom:8px"><svg width="110" height="110" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="var(--bd)" stroke-width="9"/>
    <circle cx="50" cy="50" r="40" fill="none" stroke="var(--${tone})" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C * Math.min(v, 100) / 100} ${C}" transform="rotate(-90 50 50)"/><text x="50" y="52" text-anchor="middle" style="font-size:20px;font-weight:700;fill:currentColor">${nf(Math.round(v * 10) / 10)}</text><text x="50" y="66" text-anchor="middle" style="font-size:8px;fill:currentColor;opacity:.6">/ 100</text></svg>
    <div><div class="sub">${label}</div><div style="font-size:20px;font-weight:700;color:var(--${tone})">${t}</div><div class="sub" data-r="ringsub">${sub || ""}</div></div></div>`; };
  const gauge = (v, label) => { const [, tone] = lvl(v), L = Math.PI * 40; return `<div style="text-align:center"><div class="sub">${label}</div><svg width="200" height="120" viewBox="0 0 100 60"><path d="M10 55 A40 40 0 0 1 90 55" fill="none" stroke="var(--bd)" stroke-width="8" stroke-linecap="round"/>
    <path d="M10 55 A40 40 0 0 1 90 55" fill="none" stroke="var(--${tone})" stroke-width="8" stroke-linecap="round" stroke-dasharray="${L * Math.min(v, 100) / 100} ${L}"/><text x="50" y="45" text-anchor="middle" style="font-size:14px;font-weight:700;fill:currentColor">${nf(Math.round(v * 10) / 10)}</text><text x="50" y="55" text-anchor="middle" style="font-size:5px;fill:currentColor;opacity:.6">/ 100</text></svg></div>`; };
  const CES_W = { message: [15, 10, 35, 30, 10], profile: [20, 20, 25, 25, 10], purchase: [10, 5, 35, 40, 10], traffic: [20, 30, 20, 20, 10] };
  const lvl = (v) => v >= 75 ? ["Tốt", "good"] : v >= 50 ? ["Đạt mốc", "warn"] : ["Dưới mốc", "bad"];
  const scoreBar = (label, v, note) => { const [t, tone] = lvl(v); return `<div style="margin:6px 0 12px"><div class="sub">${label}</div><div class="big" style="color:var(--${tone})">${nf(Math.round(v * 10) / 10)}<span class="sub" style="font-size:16px">/100 · ${t}</span></div>
    <div class="track"><div class="fill" style="width:${Math.min(v, 100)}%;background:var(--${tone})"></div></div>${note ? `<div class="sub" style="margin-top:4px">${note}</div>` : ""}</div>`; };
  let qcard = "";
  if (R.creative && R.creative.score) {
    const q = R.creative.score, rk = R.creative.rankings;
    // Điểm chất lượng nội dung: đặt ngay đầu khối nội dung để người dùng thấy trước.
    qcard = `<div class="card" style="margin-bottom:12px"><div class="grid">` +
      (q.ces != null ? `<div>${scoreBar("Điểm hiệu quả (số thực so với mốc)", q.ces)}</div>` : "") + (q.ai != null ? `<div>${scoreBar("Điểm nội dung (AI chấm bài)", q.ai)}</div>` : "") + `</div>` +
      (rk ? `<div class="sub">Facebook đánh giá: chất lượng ${({ ABOVE_AVERAGE: "trên trung bình", AVERAGE: "trung bình", UNKNOWN: "chưa đủ dữ liệu" })[rk.quality] || "dưới trung bình"}, tương tác ${({ ABOVE_AVERAGE: "trên trung bình", AVERAGE: "trung bình", UNKNOWN: "chưa đủ dữ liệu" })[rk.engagement] || "dưới trung bình"}, chuyển đổi ${({ ABOVE_AVERAGE: "trên trung bình", AVERAGE: "trung bình", UNKNOWN: "chưa đủ dữ liệu" })[rk.conversion] || "dưới trung bình"}.</div>` : "") +
      (q.strengths ? `<div style="margin-top:6px">Điểm mạnh: ${q.strengths}</div>` : "") + (q.improve ? `<div>Cần cải thiện: ${q.improve}</div>` : "") +
      `<div class="note">50 điểm là bằng mốc (quảng cáo tương tự của tài khoản hoặc benchmark Meta), 100 là gấp đôi mốc. Không phải điểm của Meta.</div>
      <button type="button" class="act" data-send="So sánh quảng cáo đối thủ cho ${esc0(R.creative.name || R.creative.hook || "quảng cáo này")}" style="margin-top:10px;width:100%;padding:8px;border:1px solid var(--bd);border-radius:999px;background:transparent;color:var(--fg);cursor:pointer;font:inherit;font-weight:600">So sánh quảng cáo đối thủ</button></div>`;
  }
  if (R.creative) {
    const c = R.creative, RK = { ABOVE_AVERAGE: ["Trên TB", "good"], AVERAGE: ["Trung bình", "mut"], BELOW_AVERAGE_35: ["Dưới TB · 35% cuối", "warn"],
      BELOW_AVERAGE_20: ["Dưới TB · 20% cuối", "bad"], BELOW_AVERAGE_10: ["Dưới TB · 10% cuối", "bad"], UNKNOWN: ["Chưa đủ dữ liệu", "mut"] };
    const rk = (name, v) => v ? `<span class="chip ${(RK[v] || RK.UNKNOWN)[1]}">${name}: ${(RK[v] || RK.UNKNOWN)[0]}</span>` : "";
    const facts = [["Định dạng", c.format], ["Câu mở", c.hook], ["Góc bán", c.angle], ["Ưu đãi", c.offer], ["CTA", c.cta], ["Đích", c.match]].filter((f) => f[1]);
    h += `<h2>${c.title || "Nội dung quảng cáo"}</h2>${qcard}<div class="card">` +
      `<div style="display:grid;grid-template-columns:110px 1fr;gap:4px 12px">` + facts.map((f) => `<div class="sub">${f[0]}</div><div>${f[1]}</div>`).join("") + `</div>` +
      (c.rankings ? `<div style="margin-top:10px">${rk("Chất lượng", c.rankings.quality)}${rk("Tương tác", c.rankings.engagement)}${rk("Chuyển đổi", c.rankings.conversion)}</div>` : "") +
      (c.signals ? `<table class="vs" style="margin-top:10px"><tr><th>Tín hiệu</th><th>Giá trị</th><th style="text-align:left">Nội dung đang nói gì</th></tr>` +
        c.signals.map((g) => `<tr><td>${g[0]}</td><td><span class="chip ${g[2]}">${g[1]}</span></td><td style="text-align:left">${g[3]}</td></tr>`).join("") + `</table>` : "") +
      (c.fix ? `<div class="insight">Sửa trước: ${c.fix}</div>` : "") + `</div>`;
  }
  if (R.ces) {
    const c = R.ces;
    h += `<h2>${c.title || "Điểm hiệu quả nội dung (CES)"}</h2><div class="card calc" data-box="ces"><div data-r="score"></div>
      <div class="in"><span class="sub">Bộ trọng số theo mục tiêu </span><select data-goal style="padding:4px 8px;border:1px solid var(--bd);border-radius:8px;background:transparent;color:var(--fg);font:inherit">` +
      [["message", "Tin nhắn"], ["profile", "Truy cập trang cá nhân"], ["purchase", "Mua hàng"], ["traffic", "Lưu lượng"]].map(([k, l]) => `<option value="${k}"${k === c.goal ? " selected" : ""}>${l}</option>`).join("") + `</select></div>` +
      CES_PARTS.map(([k, l]) => slider("ces", k, `${l} <span class="src" data-w="${k}"></span>`, c[k], (v) => v + "/100")).join("") +
      `<div class="insight" data-r="weak"></div><button type="button" class="reset">Đặt lại điểm</button>
      <div class="note">Điểm thành phần = min(100, 50 × thực tế ÷ mốc); chi phí đảo ngược (mốc ÷ thực tế). Trọng số đề xuất của MyAdsInc, không phải thuật toán của Meta.</div></div>`;
  }
  if (R.aiscore) {
    const a = R.aiscore;
    a.items.forEach(([l, mx, v, n], i) => { a["c" + i] = [Math.round(v / mx * 100), 0, 100, 1, n || ""]; });
    h += `<h2>${a.title || "Chấm nội dung bằng AI"}</h2><div class="card calc" data-box="aiscore"><div data-r="gauge"></div>${goalSel(a.goal || "message")}` +
      a.items.map(([l], i) => slider("aiscore", "c" + i, `${esc0(l)} <span class="src" data-w="c${i}"></span>`, a["c" + i], (v) => v + "/100")).join("") +
      `<div class="insight" data-r="weak"></div><button type="button" class="reset">Đặt lại điểm</button>` +
      `<div class="note">AI chấm từ hình, video, chữ của bài; trọng số đề xuất theo mục tiêu. Không phải xếp hạng chất lượng hay EAR của Meta.</div></div>`;
  }
  if (R.rivals) {
    const v = R.rivals, L = "ABCDE";
    const ok = (a) => a.filter((x) => x != null), avg = (a) => { const b = ok(a); return b.reduce((x, y) => x + y, 0) / (b.length || 1); }, tone = (g) => g >= 5 ? "up" : g <= -5 ? "down" : "neutral";
    const RW = v.criteria.length === 8 ? AI_W[v.goal || (R.aiscore && R.aiscore.goal) || "message"] : null;
    const mineT = wavg(v.criteria.map((c) => c[1]), RW), rivT = v.ads.map((_, i) => wavg(v.criteria.map((c) => c[2][i]), RW)), best = Math.max(...rivT), bestI = rivT.indexOf(best);
    const gaps = v.criteria.map((c) => [c[0], c[1] - avg(c[2]), c[1] - Math.max(...ok(c[2])), c[3]]).filter((g) => g[1] < -3 || g[2] < -10).sort((x, y) => x[1] - y[1]);
    h += `<h2>${v.title || "So sánh với quảng cáo đối thủ"}</h2><div class="card">` +
      (v.keywords ? `<div class="grid">${v.keywords.map(([k, n]) => `<div><div class="sub">Từ khóa "${esc0(k)}"</div><div class="v" style="font-size:22px;font-weight:700">${nf(n)}</div><div class="sub">quảng cáo đang chạy</div></div>`).join("")}</div>` : "") +
      `<table class="vs" style="margin-top:10px"><tr><th></th><th style="text-align:left">Đối thủ</th><th style="text-align:left">Tín hiệu</th><th>Bắt đầu</th><th></th></tr>` +
      v.ads.map((a, i) => `<tr><td><b>${L[i]}</b></td><td style="text-align:left"><b>${esc0(a[1])}</b> · ${esc0(a[0])}<div class="sub">${esc0(a[2] || "")}</div></td><td style="text-align:left">${esc0(a[3] || "")}</td><td>${esc0(a[5] || "")}</td><td>${a[4] ? `<a href="${esc0(a[4])}" target="_blank" rel="noopener">Xem mẫu</a>` : ""}</td></tr>`).join("") + `</table>` +
      (v.compare ? `<table class="vs" style="margin-top:10px"><tr><th style="text-align:left">Tiêu chí</th><th style="text-align:left">${esc0(v.mine || "Bài của bạn")}</th><th style="text-align:left">Đối thủ đang làm</th></tr>` + v.compare.map((c) => `<tr><td style="text-align:left">${esc0(c[0])}</td><td style="text-align:left">${esc0(c[1])}</td><td style="text-align:left">${esc0(c[2])}</td></tr>`).join("") + `</table>` : "") +
      (v.weakness ? `<div class="insight">Điểm yếu lớn nhất: ${esc0(v.weakness)}</div>` : "") +
      `<div class="grid" style="margin-top:12px"><div>${scoreBar("Bài của bạn", mineT)}</div><div>${scoreBar(`Đối thủ tốt nhất (${L[bestI]} · ${esc0(v.ads[bestI][1])})`, best)}</div></div>
      <table class="vs"><tr><th style="text-align:left">Tiêu chí</th><th>Bạn</th>${v.ads.map((_, i) => `<th>${L[i]}</th>`).join("")}<th>TB đối thủ</th><th>Chênh</th></tr>` +
      v.criteria.map((c) => { const g = c[1] - avg(c[2]), mx = Math.max(...ok(c[2])); return `<tr><td style="text-align:left">${esc0(c[0])}</td><td><b>${c[1]}</b></td>${c[2].map((x) => `<td${x === mx && x > c[1] ? ' style="font-weight:700"' : ""}>${x == null ? "—" : x}</td>`).join("")}<td>${nf(Math.round(avg(c[2])))}</td><td class="${tone(g)}">${g > 0 ? "+" : ""}${nf(Math.round(g))}</td></tr>`; }).join("") +
      `<tr><td style="text-align:left"><b>Tổng</b></td><td><b>${nf(Math.round(mineT))}</b></td>${rivT.map((x) => `<td><b>${nf(Math.round(x))}</b></td>`).join("")}<td><b>${nf(Math.round(avg(rivT)))}</b></td><td class="${tone(mineT - avg(rivT))}"><b>${mineT >= avg(rivT) ? "+" : ""}${nf(Math.round(mineT - avg(rivT)))}</b></td></tr></table>` +
      (gaps.length ? `<div class="insight"><b>Điểm cải thiện</b>${gaps.slice(0, 3).map((g, i) => `<div>${i + 1}. ${esc0(g[0])}: thấp hơn trung bình đối thủ ${nf(Math.round(-g[1]))} điểm${g[3] ? ` · ${esc0(g[3])}` : ""}</div>`).join("")}</div>` : `<div class="insight">Bài của bạn không thua đối thủ ở tiêu chí nào quá 3 điểm.</div>`) +
      `<div class="note">Đối thủ chọn từ Meta Ads Library theo tín hiệu; không có chi tiêu, doanh số hay chi phí/kết quả của họ. AI chấm mọi bài cùng thang 0–100 từ nội dung công khai, "—" là chưa đọc được mẫu.</div></div>`;
  }
  if (R.concepts) {
    const k = R.concepts, pre = "white-space:pre-wrap;border:1px solid var(--bd);border-radius:10px;padding:10px 12px;margin:8px 0";
    const tagOf = (c, i) => String(c.name || "").split("·")[0].trim() || "Mẫu " + (i + 1), low = (x) => x.charAt(0).toLowerCase() + x.slice(1);
    const kv = (rows) => `<table class="vs" style="margin-top:8px">${rows.map(([a, b]) => `<tr><td style="text-align:left;width:32%">${esc0(a)}</td><td style="text-align:left">${esc0(b)}</td></tr>`).join("")}</table>`;
    h += `<h2>${k.title || "Đề xuất mẫu nội dung và hình ảnh"}</h2>` + k.items.map((c, ci) => `<div class="card" style="margin-bottom:12px"><h3>${esc0(c.name)} ${c.tag ? `<span class="chip good">${esc0(c.tag)}</span>` : ""}</h3>
      <div class="sub">Góc bán: ${esc0(c.angle || "")}</div><div style="${pre}" data-cap="${ci}">${esc0(c.caption || "")}</div>
      <button type="button" data-copy="${ci}" style="padding:5px 14px;margin:0 6px 6px 0;border:1px solid var(--bd);border-radius:999px;background:transparent;color:var(--fg);cursor:pointer;font:inherit;font-size:13px">Sao chép nội dung</button>${[["Hoàn thiện " + low(tagOf(c, ci)), "Hoàn thiện " + c.name + ": bài viết đầy đủ, nội dung hình ảnh, chấm lại 8 tiêu chí"]].concat(k.pick ? [["Tạo quảng cáo với " + low(tagOf(c, ci)), "Tiếp tục tạo quảng cáo với " + c.name]] : []).map(([l, t]) => `<button type="button" data-send="${esc0(t)}" style="padding:5px 14px;margin:0 6px 6px 0;border:1px solid var(--bd);border-radius:999px;background:transparent;color:var(--fg);cursor:pointer;font:inherit;font-size:13px">${esc0(l)}</button>`).join("")}` +
      (c.fields ? kv(c.fields) : "") + (c.visual ? `<div class="sub" style="margin-top:10px">Nội dung hình ảnh</div>` + kv(c.visual) : "") +
      (c.slides ? `<div class="sub" style="margin-top:10px">Các ảnh carousel</div><table class="vs">${c.slides.map(([a, b]) => `<tr><td style="width:60px">Ảnh ${esc0(a)}</td><td style="text-align:left">${esc0(b)}</td></tr>`).join("")}</table>` : "") +
      (c.script ? `<div class="sub" style="margin-top:10px">Kịch bản video</div><table class="vs"><tr><th>Thời điểm</th><th style="text-align:left">Cảnh và góc quay</th><th style="text-align:left">Chữ trên video</th><th style="text-align:left">Lời</th></tr>` +
        c.script.map((r) => `<tr><td>${esc0(r[0])}</td><td style="text-align:left"><b>${esc0(r[1])}</b> · ${esc0(r[2])}</td><td style="text-align:left">${esc0(r[3])}</td><td style="text-align:left">${esc0(r[4] || "")}</td></tr>`).join("") + `</table>` : "") +
      (c.palette ? `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px">${c.palette.map(([n, hx]) => `<div style="text-align:center"><div style="width:44px;height:44px;border-radius:10px;border:1px solid var(--bd);background:${esc0(hx)}"></div><div class="sub">${esc0(n)}</div></div>`).join("")}</div>` : "") + `</div>`).join("");
    const sc = k.items.filter((c) => c.scores);
    if (sc.length) h += `<div class="card" style="margin-bottom:12px"><h3>So sánh các mẫu</h3><table class="vs"><tr><th style="text-align:left">Mẫu</th><th>Thu hút</th><th>Niềm tin</th><th>Thúc đẩy mua</th><th style="text-align:left">Vai trò</th><th style="text-align:left">Đối tượng</th></tr>` +
      sc.map((c) => `<tr><td style="text-align:left">${esc0(c.name.split("·")[0].trim())}</td>${c.scores.map((x) => `<td>${x}/10</td>`).join("")}<td style="text-align:left">${esc0(c.role || "")}</td><td style="text-align:left">${esc0(c.audience || "")}</td></tr>`).join("") +
      `</table><div class="note">Điểm ý tưởng do AI đánh giá, không phải dự báo hiệu suất.</div></div>`;
    if (k.test) { const t = k.test, nw = t.budget * t.split / 100;
      h += `<div class="card" style="margin-bottom:12px"><h3>Kế hoạch thử nghiệm</h3><div class="out" style="border-top:0;margin-top:0;padding-top:0"><div><div class="sub">Đối chứng/ngày</div><div class="v">${money(t.budget - nw)}</div></div><div><div class="sub">Mẫu mới/ngày</div><div class="v">${money(nw)}</div></div>
        <div><div class="sub">Trần chi ${t.days} ngày</div><div class="v">${money(t.budget * t.days)}</div></div>${t.goal ? `<div><div class="sub">${t.resultLabel || "Kết quả"} mẫu mới theo mục tiêu</div><div class="v">${nf(Math.floor(nw * t.days / t.goal))}</div></div>` : ""}</div>
        <div class="note">Thử lần lượt từng mẫu, bài đang chạy làm đối chứng, giữ nguyên tệp và vị trí. Ngân sách test nằm trong tổng ngân sách, không cộng thêm.</div>` +
        (k.accept ? `<table class="vs" style="margin-top:10px"><tr><th style="text-align:left">KPI</th><th>Hiện tại</th><th>Mục tiêu thử nghiệm</th></tr>${k.accept.map((r) => `<tr><td style="text-align:left">${esc0(r[0])}</td><td>${esc0(r[1])}</td><td>${esc0(r[2])}</td></tr>`).join("")}</table>` : "") + `</div>`; }
    if (k.checklist) h += `<div class="card" style="margin-bottom:12px"><h3>Checklist triển khai</h3>${k.checklist.map((x) => `<label style="display:block;padding:3px 0"><input type="checkbox"> ${esc0(x)}</label>`).join("")}</div>`;
    if (k.actions) h += `<div class="card"><div class="sub">Thao tác tiếp theo</div>${k.actions.map((x) => `<button type="button" data-send="${esc0(x)}" style="margin:6px 6px 0 0;padding:6px 14px;border:1px solid var(--bd);border-radius:999px;background:transparent;color:var(--fg);cursor:pointer;font:inherit">${esc0(x)}</button>`).join("")}</div>`;
  }
  if (R.similar) {
    const m = R.similar, use = m.rows.filter((r) => r[1] >= 60), w = use.reduce((x, r) => x + r[1], 0) || 1, avg = (i) => use.reduce((x, r) => x + r[i] * r[1], 0) / w;
    const cost = (r) => r[2] / (1000 * r[3] / 100 * r[4] / 100), costs = use.map(cost).sort((x, y) => x - y);
    const cpm = avg(2), ctr = avg(3), cvr = avg(4), pc = cpm / (1000 * ctr / 100 * cvr / 100), lo = costs[0], hi = costs[costs.length - 1];
    const pos = hi > lo ? (pc - lo) / (hi - lo) * 100 : 50;
    h += `<h2>${m.title || "Quảng cáo tương tự và dự đoán trước khi chạy"}</h2><div class="card"><table class="vs"><tr><th>Quảng cáo</th><th>Tương đồng</th><th>CPM</th><th>CTR liên kết</th><th>${m.resultLabel || "Kết quả"}/nhấp</th><th>Chi phí/${m.resultLabel || "kết quả"}</th></tr>` +
      m.rows.map((r) => `<tr${r[1] < 60 ? ' style="opacity:.5"' : ""}><td>${esc0(r[0])}</td><td>${r[1]}%</td><td>${money(r[2])}</td><td>${nf(r[3])}%</td><td>${nf(r[4])}%</td><td>${money(Math.round(cost(r)))}</td></tr>`).join("") + `</table>` +
      (use.length ? `<div class="out"><div><div class="sub">CPM dự kiến</div><div class="v">${money(Math.round(cpm / 100) * 100)}</div></div><div><div class="sub">CTR liên kết dự kiến</div><div class="v">${nf(Math.round(ctr * 100) / 100)}%</div></div>
      <div><div class="sub">CPC dự kiến</div><div class="v">${money(Math.round(cpm / (10 * ctr)))}</div></div><div><div class="sub">${m.resultLabel || "Kết quả"}/hiển thị</div><div class="v">${nf(Math.round(ctr * cvr) / 100)}%</div></div>
      <div><div class="sub">Chi phí/${m.resultLabel || "kết quả"}</div><div class="v">${money(Math.round(pc))}</div></div>${m.budget ? `<div><div class="sub">${m.resultLabel || "Kết quả"}/ngày với ${money(m.budget)}</div><div class="v">${nf(Math.round(m.budget / pc))}</div></div>` : ""}</div>
      <div class="sub" style="margin-top:12px">Khoảng chi phí/${m.resultLabel || "kết quả"} của các quảng cáo tương tự</div><div style="position:relative;height:28px;margin:6px 0"><div style="position:absolute;top:12px;left:0;right:0;height:4px;background:var(--bd);border-radius:2px"></div>
      <div style="position:absolute;top:6px;left:calc(${pos}% - 8px);width:16px;height:16px;border-radius:50%;background:#2563eb"></div></div><div class="leg"><span>${money(Math.round(lo))}</span><b>${money(Math.round(pc))}</b><span>${money(Math.round(hi))}</span></div>` :
      `<div class="insight">Chưa có quảng cáo nào tương đồng từ 60%: dùng benchmark ngành của Meta và chạy thử với trần chi nhỏ.</div>`) +
      `<div class="note">Dự đoán = trung bình có trọng số độ tương đồng, chỉ dùng quảng cáo từ 60%. Khoảng là thấp nhất đến cao nhất của các quảng cáo đó, chưa phải khoảng tin cậy.</div></div>`;
  }
  if (R.forecast) {
    const f = R.forecast, cpc = f.cpm / (10 * f.ctr), rate = f.ctr * f.c2r / 100, cost = cpc / (f.c2r / 100), n = f.budget / cost, rl = f.resultLabel || "kết quả";
    const tile = (l, v) => `<div><div class="sub">${l}</div><div class="v">${v}</div></div>`;
    h += `<h2>${f.title || "Dự báo hiệu quả phân phối"}</h2><div class="card calc">${f.tag ? `<span class="chip mut" style="float:right">${esc0(f.tag)}</span>` : ""}
      <div class="out" style="border-top:0;margin-top:0;padding-top:0;grid-template-columns:repeat(2,1fr)">${f.showBudget === false ? "" : tile("Ngân sách/ngày", money(f.budget))}${tile("CPM dự kiến", money(f.cpm))}${tile("CTR dự kiến", pct(f.ctr))}${tile("CPC dự kiến", money(Math.round(cpc)))}
      ${tile(`Tỷ lệ ${rl} dự kiến`, nf(Math.round(rate * 100) / 100) + "%")}${tile(`Chi phí/${rl}`, money(Math.round(cost)))}</div>
      <div style="border-top:1px solid var(--bd);margin-top:14px;padding-top:12px"><div class="sub">${rl[0].toUpperCase() + rl.slice(1)} dự kiến/ngày</div><div class="big" style="color:var(--good)">${nf(Math.round(n))} ${esc0(f.unit || "")}</div>
      ${f.assumption ? `<div class="sub">${esc0(f.assumption)}</div>` : ""}${f.range ? (() => { const [lo, hi] = f.range, a = Math.min(lo, cost) * 0.8, b = Math.max(hi, cost) * 1.15, x = (v) => (v - a) / (b - a) * 100;
        return `<div style="margin-top:14px"><div class="sub">Khoảng dự báo chi phí/${rl}</div><div style="text-align:center;font-weight:700;font-size:20px;margin:6px 0">${money(Math.round(cost))}</div>
        <div style="position:relative;height:30px"><div style="position:absolute;top:13px;left:0;right:0;height:4px;border-radius:2px;background:var(--bd)"></div>
        <div style="position:absolute;top:5px;height:20px;border-radius:10px;background:rgba(37,99,235,.18);left:${x(lo)}%;width:${x(hi) - x(lo)}%"></div>
        <div style="position:absolute;top:6px;width:18px;height:18px;border-radius:50%;background:#2563eb;left:calc(${x(cost)}% - 9px)"></div></div>
        <div style="position:relative;height:22px"><span style="position:absolute;left:${x(lo)}%;transform:translateX(-50%);font-weight:600">${money(lo)}</span><span style="position:absolute;left:${x(hi)}%;transform:translateX(-50%);font-weight:600">${money(hi)}</span></div>
        ${f.rangeNote ? `<div class="note">${esc0(f.rangeNote)}</div>` : ""}</div>`; })() : ""}${f.source ? `<div class="note">Nguồn: ${esc0(f.source)}. Tỷ lệ là ước tính của MyAdsInc, không phải EAR của Meta.</div>` : ""}</div></div>`;
  }
  if (R.whatif) {
    const w = R.whatif, rl = w.resultLabel || "kết quả", d = w.days || 7, cap = (t) => t[0].toUpperCase() + t.slice(1);
    h += `<h2>${w.title || "Nếu tiếp tục chạy như hiện tại"}</h2><div class="card calc" data-box="whatif">${w.tag ? `<span class="chip mut" style="float:right">${esc0(w.tag)}</span>` : ""}<div class="sub">Giữ nguyên target, nội dung và chất lượng quảng cáo.</div>` +
      slider("whatif", "budget", "Ngân sách mỗi ngày", w.budget, money) + slider("whatif", "cpm", "CPM", w.cpm, money) + slider("whatif", "rate", `Tỷ lệ ${rl} trên hiển thị`, w.rate, pct) +
      `<div class="out"><div><div class="sub">${cap(rl)}/ngày ước tính</div><div class="v" data-r="day" style="color:var(--good)"></div></div><div><div class="sub">Chi phí/${rl}</div><div class="v" data-r="cost"></div></div>
      <div><div class="sub">${cap(rl)}/${d} ngày</div><div class="v" data-r="sum"></div></div><div><div class="sub">Ngân sách/${d} ngày</div><div class="v" data-r="bud"></div></div></div>
      <div class="insight" data-r="wmsg"></div><button type="button" class="reset">Khôi phục số liệu thực tế</button>
      <div class="note">Ngoại suy từ hiệu suất đã quan sát, không phải dự báo của Meta. CPM và tỷ lệ kết quả có thể đổi khi tăng ngân sách, nội dung mỏi dần hoặc vào mùa cao điểm.</div></div>`;
  }
  if (R.prelaunch) {
    const m = R.prelaunch;
    h += `<h2>${m.title || "Mô phỏng hiệu quả bài viết trước khi chạy"}</h2><div class="card calc" data-box="prelaunch">` +
      slider("prelaunch", "budget", "Ngân sách/ngày", m.budget, money) + slider("prelaunch", "cpm", "CPM dự kiến", m.cpm, money) + slider("prelaunch", "ctr", "CTR liên kết dự kiến", m.ctr, pct) +
      slider("prelaunch", "c2m", `Nhấp → ${m.resultLabel || "kết quả"}`, m.c2m, pct) + (m.m2o ? slider("prelaunch", "m2o", `${m.resultLabel || "Kết quả"} → đơn`, m.m2o, pct) + slider("prelaunch", "aov", "Giá trị đơn hàng", m.aov, money) : "") +
      `<div data-r="fun" style="margin-top:14px"></div><div class="out"><div><div class="sub">Chi phí/${m.resultLabel || "kết quả"}</div><div class="v" data-r="cr"></div></div>${m.m2o ? `<div><div class="sub">Chi phí/đơn</div><div class="v" data-r="co"></div></div>
      <div><div class="sub">Doanh thu/ngày</div><div class="v" data-r="rev"></div></div><div><div class="sub">ROAS</div><div class="v" data-r="roas"></div></div>` : `<div><div class="sub">${(m.resultLabel || "kết quả")[0].toUpperCase() + (m.resultLabel || "kết quả").slice(1)}/ngày</div><div class="v" data-r="nres"></div></div>`}</div><div class="insight" data-r="pmsg"></div>
      <button type="button" class="reset">Đặt lại thông số</button><div class="note">Số dự kiến, chưa có dữ liệu chạy thật. Đọc lại sau 3 ngày hoặc 50 ${m.resultLabel || "kết quả"} đầu.</div></div>`;
  }
  if (R.ear) {
    const e = R.ear, w = e.parts.reduce((x, p) => x + p[2], 0) || 1, rate = e.parts.reduce((x, p) => x + p[1] * p[2], 0) / w;
    h += `<h2>${e.title || "Tỷ lệ hành động dự kiến khi chưa chạy"}</h2><div class="card"><div class="big">${nf(Math.round(rate * 1000) / 1000)}%<span class="sub" style="font-size:14px"> ${e.resultLabel || "kết quả"}/hiển thị</span></div>` +
      (e.cpm ? `<div class="sub">Với CPM ${money(e.cpm)}: khoảng ${money(Math.round(e.cpm / (10 * rate)))}/${e.resultLabel || "kết quả"}</div>` : "") +
      `<table class="vs" style="margin-top:10px"><tr><th>Mô hình</th><th>Tỷ lệ</th><th>Trọng số</th><th style="text-align:left">Căn cứ</th></tr>` +
      e.parts.map((p) => `<tr><td>${esc0(p[0])}</td><td>${nf(p[1])}%</td><td>${nf(Math.round(p[2] / w * 100))}%</td><td style="text-align:left">${esc0(p[3] || "")}</td></tr>`).join("") +
      `</table><div class="note">Tỷ lệ = Σ trọng số × tỷ lệ của từng mô hình. Là ước tính của MyAdsInc, không phải EAR nội bộ của Meta (Meta không công bố số này).</div></div>`;
  }
  if (R.vs) {
    const f = (v, t) => t === "money" ? money(v) : t === "%" ? nf(v) + "%" : nf(v);
    h += `<h2>${R.vs.title || R.vs.a + " so với " + R.vs.b}</h2><div class="card"><table class="vs"><tr><th>Chỉ số</th><th>${R.vs.a}</th><th>${R.vs.b}</th><th>Chênh</th></tr>` +
      R.vs.rows.map(([label, a, b, lower, t]) => { const d = a ? (b - a) / a * 100 : 0, better = d === 0 ? null : (lower ? d < 0 : d > 0);
        return `<tr><td>${label}</td><td class="${better === false ? "win" : ""}">${f(a, t)}</td><td class="${better ? "win" : ""}">${f(b, t)}</td>
        <td class="${better == null ? "neutral" : better ? "up" : "down"}">${d > 0 ? "▲" : d < 0 ? "▼" : "="} ${nf(Math.abs(d))}%</td></tr>`; }).join("") + `</table></div>`;
  }
  if (R.waterfall) {
    const w = R.waterfall, W = 640, H = 230, n = w.items.length + 2, bw = (W - 40) / n * 0.6;
    const steps = []; let run = w.from[1];
    steps.push([w.from[0], 0, run, "spend"]);
    w.items.forEach(([label, v]) => { steps.push([label, run, run + v, v > 0 ? "bad" : v < 0 ? "good" : "spend"]); run += v; });
    steps.push([w.to[0], 0, w.to[1], "spend"]);
    const top = Math.max(...steps.map((x) => Math.max(x[1], x[2]))) * 1.12, y = (v) => 20 + (H - 60) * (1 - v / top);
    let s = "";
    steps.forEach(([label, a, b, col], i) => { const x = 20 + (W - 40) / n * i + ((W - 40) / n - bw) / 2, lo = Math.min(a, b), hi = Math.max(a, b);
      s += `<rect x="${x}" y="${y(hi)}" width="${bw}" height="${Math.max(y(lo) - y(hi), 2)}" rx="5" fill="${C[col]}"/>` +
        `<text x="${x + bw / 2}" y="${y(hi) - 6}" text-anchor="middle">${i === 0 || i === n - 1 ? nf(b) : (b - a >= 0 ? "+" : "") + nf(b - a)}</text>` +
        `<text x="${x + bw / 2}" y="${H - 22}" text-anchor="middle">${label.split(" ").slice(0, 2).join(" ")}</text><text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle">${label.split(" ").slice(2).join(" ")}</text>`; });
    h += `<h2>${w.title}</h2><div class="card"><svg viewBox="0 0 ${W} ${H}" width="100%">${s}</svg><div class="note">Đỏ làm chi phí tăng, xanh làm chi phí giảm. Đơn vị ${R.currency}.</div></div>`;
  }
  (R.bars || []).forEach((b) => {
    const max = Math.max(...b.items.map((i) => i[1]));
    h += `<div class="card" style="margin-top:16px"><h3>${b.title}</h3>` + b.items.map((i) => `<div class="hb"><div class="row"><span>${i[0]}</span><b>${b.unit === "%" ? nf(i[1]) + "%" : money(i[1])}</b></div>
      <div class="track"><div class="fill" style="width:${Math.max((i[1] / (b.unit === "%" ? 100 : max)) * 100, 0.5)}%;background:${C[i[2]] || C.spend}"></div></div></div>`).join("") + `</div>`;
  });
  if (R.donut) {
    let acc = 0; const stops = R.donut.items.map((i) => { const a = acc; acc += i[1]; return `${i[2]} ${a}% ${acc}%`; }).join(",");
    h += `<h2>${R.donut.title}</h2><div class="card" style="display:flex;flex-wrap:wrap;align-items:center;gap:32px">
      <div style="width:190px;height:190px;border-radius:50%;background:conic-gradient(${stops});display:grid;place-items:center">
      <div style="width:120px;height:120px;border-radius:50%;background:var(--sf);display:grid;place-items:center;text-align:center"><div><div class="sub">Chi tiêu</div><b style="font-size:22px">${R.donut.center}</b></div></div></div>
      <div style="flex:1;min-width:180px">` + R.donut.items.map((i) => `<div class="leg" style="font-size:16px"><span><span class="dot" style="background:${i[2]};border-radius:3px"></span>${i[0]}</span><b>${nf(i[1])}%</b></div>`).join("") + `</div></div>`;
  }
  if (R.gauge) {
    const v = R.gauge.value, col = v < 25 ? "var(--bad)" : v < 50 ? "var(--warn)" : v < 75 ? "var(--spend)" : "var(--good)";
    h += `<h2>${R.gauge.title}</h2><div class="card"><div class="big" style="color:${col}">Percentile ${nf(v)}</div>
      <div style="position:relative;margin:28px 0 6px"><div style="display:flex;gap:3px;height:16px">
      <div style="flex:1;background:#ef7b7b;border-radius:8px 0 0 8px"></div><div style="flex:1;background:#f0b060"></div><div style="flex:1;background:#8a9bb5"></div><div style="flex:1;background:#5cae6e;border-radius:0 8px 8px 0"></div></div>
      <div style="position:absolute;left:${v}%;top:-14px;transform:translateX(-50%);font-size:18px;line-height:1">▼</div></div>
      <div style="display:flex;justify-content:space-between" class="sub"><span>0 · Hiệu suất thấp</span><span>25</span><span>50</span><span>75</span><span>100 · Hiệu suất cao</span></div>
      <div class="note">${R.gauge.note || ""}</div></div>`;
  }
  if (R.gap) {
    const max = Math.max(...R.gap.items.map((i) => i[1]));
    h += `<h2>${R.gap.title}</h2><div class="card">` + R.gap.items.map((i) => `<div class="hb"><div class="row"><span>${i[0]}</span><b>${money(i[1])}</b></div>
      <div class="track"><div class="fill" style="width:${(i[1] / max) * 100}%;background:${C[i[2]] || C.spend}"></div></div></div>`).join("") + `</div>`;
  }
  if (R.campaigns) {
    const TAG = { good: ["Tốt", "var(--good-bg)", "var(--good)"], watch: ["Theo dõi", "var(--warn-bg)", "var(--warn)"], bad: ["Cần tối ưu", "var(--bad-bg)", "var(--bad)"] };
    h += `<h2>Chiến dịch</h2>` + R.campaigns.map((c) => { const t = TAG[c.tag] || TAG.watch;
      return `<div class="card" style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
      <b style="font-size:16px">${c.name}</b><span class="badge" style="background:${t[1]};color:${t[2]}">${t[0]}</span></div>
      <div class="sub">${c.id} · ${c.objective}</div>
      <div style="display:flex;gap:24px;flex-wrap:wrap;margin-top:8px"><div><div class="sub">Chi hôm nay</div><b>${money(c.spend)}</b>${c.budgetPct != null ? ` <span class="sub">${nf(c.budgetPct)}% ngân sách</span>` : ""}</div>
      <div><div class="sub">Kết quả hôm nay</div><b>${c.result}</b> <span class="sub">${c.vs7d || ""}</span></div></div>
      <div style="margin-top:6px">${c.note || ""}</div>
      <button onclick="(window.sendPrompt||function(t){navigator.clipboard&&navigator.clipboard.writeText(t)})('Báo cáo chi tiết chiến dịch ${c.name.replace(/'/g, "")} (${c.id})')"
        style="margin-top:10px;width:100%;padding:9px;border:1px solid var(--bd);border-radius:999px;background:transparent;color:var(--fg);cursor:pointer;font:inherit">Báo cáo chi tiết ${c.name}</button></div>`; }).join("");
  }
  // Mục có bộ chọn kỳ nhúng sẵn số (periodSections): vẽ kỳ đang chọn, đổi kỳ ngay trong mục.
  const PERIODS = [["today", "Hôm nay"], ["yesterday", "Hôm qua"], ["last_7d", "7 ngày qua"], ["last_30d", "30 ngày qua"], ["maximum", "Toàn bộ"]];
  const periodBody = (d) => {
    if (!d) return `<div class="note">Chưa có số kỳ này.</div>`;
    let out = "";
    if (d.items) { const max = Math.max(...d.items.map((i) => i[1]), 1);
      out += d.items.map((i) => `<div class="hb"><div class="row"><span>${i[0]}${i[3] ? ` <span class="sub">· ${i[3]}</span>` : ""}</span><b>${d.unit === "%" ? nf(i[1]) + "%" : d.unit === "n" ? nf(i[1]) : money(i[1])}</b></div>
        <div class="track"><div class="fill" style="width:${Math.max((i[1] / (d.unit === "%" ? 100 : max)) * 100, 0.5)}%;background:${C[i[2]] || C.spend}"></div></div></div>`).join(""); }
    if (d.rows) out += `<table class="vs"><tr>${(d.head || []).map((x) => `<th>${x}</th>`).join("")}</tr>` + d.rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("") + `</table>`;
    return out + (d.note ? `<div class="note">${d.note}</div>` : "");
  };
  (R.periodSections || []).forEach((p, n) => {
    const cur = p.current || "today";
    h += `<h2>${p.title}</h2><div class="card" data-ps="${n}"><div class="periods">` +
      PERIODS.map(([k, label]) => `<button type="button" data-k="${k}" class="${k === cur ? "on" : ""}">${label}</button>`).join("") +
      `</div><div class="pbody">${periodBody(p.data && p.data[cur])}</div></div>`;
  });
  // Thẻ mục (cards): mỗi mục một thẻ thu gọn có chip, tóm tắt, nút thao tác riêng, Phân tích và Bấm để xem; tự điền sections.
  if (R.cards && R.cards.items) {
    const K = R.cards, S = (R.sections = R.sections || {});
    S.hints = S.hints || {}; S.open = S.open || []; S.actions = S.actions || {};
    if (K.report && !S.report) S.report = K.report;
    [R.daily, R.line].forEach((x) => { if (x && x.title && !S.open.includes(x.title)) S.open.push(x.title); });
    if (K.title) h += `<div class="grp">${esc0(K.title)}</div>`;
    K.items.forEach((c) => {
      S.hints[c.title] = { tone: c.tone, chip: c.chip, text: c.text };
      if (c.action) S.actions[c.title] = c.action;
      if (c.open) S.open.push(c.title);
      h += `<h2>${esc0(c.title)}</h2><div class="card">${c.items || c.rows || c.note ? periodBody(c) : ""}${(c.lines || []).map((x) => `<div style="margin-top:8px">${x}</div>`).join("")}</div>`;
    });
  }
  if (R.target) {
    const t = R.target;
    h += `<h2>${t.title || "Bộ tính chi phí mục tiêu quảng cáo"}</h2><div class="card calc" data-box="target">` +
      slider("target", "aov", "Giá trị đơn hàng trung bình", t.aov, money) + slider("target", "margin", "Biên lợi nhuận trước quảng cáo", t.margin, pct) +
      slider("target", "close", `Tỷ lệ chốt đơn từ ${t.resultLabel || "hội thoại"}`, t.close, pct) + slider("target", "profit", "Lợi nhuận mong muốn mỗi đơn", t.profit, money) +
      (t.delivered ? slider("target", "delivered", "Tỷ lệ giao thành công", t.delivered, pct) : "") + (t.returnCost ? slider("target", "returnCost", "Chi phí mỗi đơn hoàn", t.returnCost, money) : "") +
      `<div class="out"><div><div class="sub">Chi phí/đơn tối đa</div><div class="v" data-r="cpa"></div></div><div><div class="sub">Chi phí/${t.resultLabel || "hội thoại"} mục tiêu</div><div class="v" data-r="cpm"></div></div>
      <div><div class="sub">Chi phí/${t.resultLabel || "hội thoại"} hòa vốn</div><div class="v" data-r="be"></div></div><div><div class="sub">ROAS tối thiểu (doanh thu giao)</div><div class="v" data-r="roas"></div></div>
      <div><div class="sub">Ngân sách ngày đủ học (50 kết quả/tuần)</div><div class="v" data-r="learn"></div></div>${t.actual ? `<div><div class="sub">Thực tế ${t.actualLabel || ""}</div><div class="v" data-r="act"></div></div>` : ""}</div>
      <div class="insight" data-r="msg"></div>${R.entities && R.entities.length > 1 ? `<table class="vs" style="margin-top:10px"><tr><th>Mục</th><th>Chi tiêu</th><th>${t.resultLabel || "Kết quả"}</th><th>Chi phí/${t.resultLabel || "kết quả"}</th><th>So với mục tiêu</th></tr>` +
        R.entities.map((e, i) => `<tr data-ent="${i}"><td>${esc0(e.name)}</td><td>${money(e.spend)}</td><td>${nf(e.results)}</td><td>${e.results ? money(Math.round(e.spend / e.results)) : "—"}</td><td data-c="vs"></td></tr>`).join("") + `</table>` : ""}
      <button type="button" class="reset">Đặt lại thông số</button>
      <div class="note">Chi phí mục tiêu kinh doanh, không phải giới hạn giá thầu. Biên lợi nhuận đã trừ giá vốn, phí ship, phí sàn; chưa trừ quảng cáo.</div></div>`;
  }
  if (R.simulate) {
    const m = R.simulate;
    h += `<h2>${m.title || "Mô phỏng cải thiện hiệu quả quảng cáo"}</h2><div class="card calc" data-box="simulate"><div class="sub">Điểm xuất phát: số thực ${m.period || ""}. Chi phí/kết quả = CPM ÷ (1000 × CTR liên kết × CVR).</div>` +
      (R.entities && R.entities.length > 1 ? `<div class="in"><span class="sub">Mô phỏng cho </span><select data-ent-pick style="padding:4px 8px;border:1px solid var(--bd);border-radius:8px;background:transparent;color:var(--fg);font:inherit">${R.entities.map((e, i) => `<option value="${i}">${esc0(e.name)}</option>`).join("")}</select></div>` : "") +
      slider("simulate", "budget", "Ngân sách", m.budget, money) + slider("simulate", "cpm", "CPM", m.cpm, money) +
      slider("simulate", "ctr", "CTR liên kết", m.ctr, pct) + slider("simulate", "cvr", `CVR (${m.resultLabel || "kết quả"} ÷ nhấp liên kết)`, m.cvr, pct) +
      `<div class="out"><div><div class="sub">Chi phí/${m.resultLabel || "kết quả"}</div><div class="v" data-r="cost"></div></div><div><div class="sub">Số ${m.resultLabel || "kết quả"} kỳ vọng</div><div class="v" data-r="n"></div></div>
      <div><div class="sub">Lượt hiển thị</div><div class="v" data-r="imp"></div></div><div><div class="sub">CPC liên kết</div><div class="v" data-r="cpc"></div></div></div>
      <div class="insight" data-r="need"></div><button type="button" class="reset">Đặt lại thông số</button>
      <div class="note">Mô hình toán học giả định từng yếu tố độc lập, không phải dự báo của Meta: tăng ngân sách thường làm CPM tăng.</div></div>`;
  }
  if (R.funnel) {
    const f = R.funnel, max = Math.max(...f.steps.map((x) => x[1] / f.impressions * 100), 0.001);
    h += `<h2>${f.title || "Tỷ lệ hành động trên lượt hiển thị"}</h2><div class="card"><div class="sub">${nf(f.impressions)} lượt hiển thị ${f.period || ""}. Cột phải: tỷ lệ so với bước trước.</div>` +
      f.steps.map(([label, n], i) => { const r = n / f.impressions * 100, prev = i ? f.steps[i - 1][1] : f.impressions;
        return `<div class="hb"><div class="row"><span>${label} <span class="sub">· ${nf(n)}</span></span><b>${nf(Math.round(r * 1000) / 1000)}% <span class="sub">· ${prev ? nf(Math.round(n / prev * 1000) / 10) + "% bước trước" : "—"}</span></b></div>
        <div class="track"><div class="fill" style="width:${Math.max(r / max * 100, 0.5)}%;background:#2563eb"></div></div></div>`; }).join("") +
      (R.entities && R.entities.length > 1 ? `<table class="vs" style="margin-top:10px"><tr><th>Mục</th><th>Hiển thị</th><th>Nhấp/hiển thị</th><th>Kết quả/hiển thị</th><th>Kết quả/nhấp</th>${R.entities.some((e) => e.orders != null) ? "<th>Đơn/kết quả</th>" : ""}</tr>` +
        R.entities.map((e) => { const r = (a, b, d) => b ? nf(Math.round(a / b * Math.pow(10, d + 2)) / Math.pow(10, d)) + "%" : "—";
          return `<tr><td>${esc0(e.name)}</td><td>${nf(e.impressions)}</td><td>${r(e.clicks, e.impressions, 2)}</td><td>${r(e.results, e.impressions, 3)}</td><td>${r(e.results, e.clicks, 1)}</td>${R.entities.some((x) => x.orders != null) ? `<td>${e.orders != null ? r(e.orders, e.results, 1) : "—"}</td>` : ""}</tr>`; }).join("") + `</table>` : "") +
      `<div class="note">Tỷ lệ quan sát được trên lượt hiển thị, không phải xác suất Meta dự đoán. Bước có dưới 30 lượt là mẫu nhỏ.</div></div>`;
  }
  if (R.bayes && !R.bayes.items && R.entities) R.bayes.items = R.entities.filter((e) => e.level !== "campaign").map((e) => [e.name, e.clicks, e.results]);
  if (R.bayes && R.bayes.items) {
    const b = R.bayes;
    h += `<h2>${b.title || "Tỷ lệ đã hiệu chỉnh"}</h2><div class="card calc" data-box="bayes">` +
      slider("bayes", "prior", "Tỷ lệ nền", b.prior, pct) + slider("bayes", "weight", "Trọng số tỷ lệ nền (lượt quan sát)", b.weight, nf) +
      `<table class="vs" style="margin-top:10px"><tr><th>Mục</th><th>${b.nLabel || "Quan sát"}</th><th>${b.kLabel || "Hành động"}</th><th>Tỷ lệ quan sát</th><th>Đã hiệu chỉnh</th><th>Khoảng 90%</th></tr>` +
      b.items.map((it, i) => `<tr data-row="${i}"><td>${esc0(it[0])}</td><td>${nf(it[1])}</td><td>${nf(it[2])}</td><td>${it[1] ? nf(Math.round(it[2] / it[1] * 1000) / 10) + "%" : "—"}</td><td data-c="adj"></td><td data-c="ci"></td></tr>`).join("") +
      `</table><div class="insight" data-r="rank"></div><button type="button" class="reset">Đặt lại thông số</button>
      <div class="note">Mục ít dữ liệu được kéo về tỷ lệ nền, mục nhiều dữ liệu giữ gần tỷ lệ quan sát. Hai mục có khoảng 90% chồng nhau thì chưa kết luận bên nào tốt hơn.</div></div>`;
  }
  if (R.priorities) h += `<h2>Ưu tiên hôm nay</h2><div class="card">` + R.priorities.map((p) => `<div style="padding:4px 0">${p}</div>`).join("") + `</div>`;
  // Chân trang MyAdsInc: một dòng cuối "Báo cáo bởi <tích xanh lá> MyAdsInc · Meta Ads AI · Website" (không ghi liên hệ).
  if (R.more || R.next) {
    const pair = (x) => (Array.isArray(x) ? x : [x, x]);
    h += `<div class="next">` + (R.more ? `<button type="button" class="main" data-send="${esc0(pair(R.more)[1])}">${esc0(pair(R.more)[0])}</button>` : "") +
      (R.next && R.next.length ? `<div class="sub" style="margin-top:10px">Thao tác tiếp theo</div>` + R.next.map((x) => `<button type="button" data-send="${esc0(pair(x)[1])}">${esc0(pair(x)[0])}</button>`).join("") : "") + `</div>`;
  }
  // Hai nút khi tạo (aiscore.actions) nằm cuối cùng, sau mọi khối của phần đánh giá.
  if (R.aiscore && R.aiscore.actions) h += `<div style="display:flex;gap:10px;margin-top:16px">${R.aiscore.actions.map(([l, t], i) => `<button type="button" data-send="${esc0(t)}" style="flex:1;padding:9px;border-radius:999px;cursor:pointer;font:inherit;font-weight:600;${i ? "border:1px solid #2563eb;background:#2563eb;color:#fff" : "border:1px solid var(--bd);background:transparent;color:var(--fg)"}">${esc0(l)}</button>`).join("")}</div>`;
  const B = Object.assign({ url: "https://myadsinc.io.vn/" }, R.brand || {});
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  h += `<div class="brand"><span>Báo cáo bởi<svg width="16" height="16" viewBox="0 0 24 24" style="vertical-align:-3px;margin:0 4px" aria-label="MyAdsInc đã xác minh"><defs><linearGradient id="adsinc-seal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fc26a"/><stop offset="1" stop-color="#16a34a"/></linearGradient></defs><path d="M12.00 0.70L12.73 0.87L13.40 1.34L13.99 2.00L14.50 2.68L14.97 3.24L15.48 3.59L16.09 3.71L16.82 3.64L17.67 3.52L18.54 3.47L19.35 3.62L19.99 4.01L20.38 4.65L20.53 5.46L20.48 6.33L20.36 7.17L20.29 7.91L20.41 8.52L20.76 9.03L21.32 9.50L22.00 10.01L22.66 10.60L23.13 11.27L23.30 12.00L23.13 12.73L22.66 13.40L22.00 13.99L21.32 14.50L20.76 14.97L20.41 15.48L20.29 16.09L20.36 16.82L20.48 17.67L20.53 18.54L20.38 19.35L19.99 19.99L19.35 20.38L18.54 20.53L17.67 20.48L16.82 20.36L16.09 20.29L15.48 20.41L14.97 20.76L14.50 21.32L13.99 22.00L13.40 22.66L12.73 23.13L12.00 23.30L11.27 23.13L10.60 22.66L10.01 22.00L9.50 21.32L9.03 20.76L8.52 20.41L7.91 20.29L7.17 20.36L6.33 20.48L5.46 20.53L4.65 20.38L4.01 19.99L3.62 19.35L3.47 18.54L3.52 17.67L3.64 16.83L3.71 16.09L3.59 15.48L3.24 14.97L2.68 14.50L2.00 13.99L1.34 13.40L0.87 12.73L0.70 12.00L0.87 11.27L1.34 10.60L2.00 10.01L2.68 9.50L3.24 9.03L3.59 8.52L3.71 7.91L3.64 7.17L3.52 6.33L3.47 5.46L3.62 4.65L4.01 4.01L4.65 3.62L5.46 3.47L6.33 3.52L7.17 3.64L7.91 3.71L8.52 3.59L9.03 3.24L9.50 2.68L10.01 2.00L10.60 1.34L11.27 0.87Z" fill="url(#adsinc-seal)"/><path d="M7.5 12.3l3 3 6-6.3" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>MyAdsInc</b> · Meta Ads AI</span>
    <a href="${esc(B.url)}" target="_blank" rel="noopener">Website</a></div>`;
  el.innerHTML = h;
  try { const c = getComputedStyle(el).color.match(/[\d.]+/g); if (c) el.classList.toggle("dark", 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2] > 150); } catch (e) {}
  el.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => { const t = R.concepts.items[+b.dataset.copy].caption || ""; navigator.clipboard && navigator.clipboard.writeText(t); b.textContent = "Đã sao chép"; }));
  el.querySelectorAll("[data-send]").forEach((b) => b.addEventListener("click", () => (window.sendPrompt || function (x) { navigator.clipboard && navigator.clipboard.writeText(x); })(b.dataset.send)));
  // Báo cáo chi tiết: gom mỗi mục (h2 và phần sau nó) vào một thẻ thu gọn; bấm tiêu đề để mở.
  if (R.sections) {
    const S = R.sections, open = S.open || [], hints = S.hints || {};
    [...el.querySelectorAll(":scope > h2")].slice(R.title ? 1 : 0).forEach((h2) => {
      const title = h2.textContent.trim(), d = document.createElement("details"), sum = document.createElement("summary"), body = document.createElement("div");
      const hint = hints[title] || {};
      d.className = "sec"; body.className = "body";
      if (open.includes(title)) d.open = true;
      sum.innerHTML = `<span class="t">${esc(title)}</span>${hint.tone ? `<span class="chip ${hint.tone}">${esc(hint.chip || "")}</span>` : ""}<span class="h">${esc(hint.text || "")}</span><span class="go">${d.open ? "Thu gọn" : "Bấm để xem"}</span>`;
      d.addEventListener("toggle", () => { sum.querySelector(".go").textContent = d.open ? "Thu gọn" : "Bấm để xem"; });
      let n = h2.nextSibling;
      h2.before(d); d.append(sum, body);
      while (n && !(n.nodeType === 1 && (n.tagName === "H2" || /(^| )(brand|next|grp)( |$)/.test(n.className)))) { const next = n.nextSibling; body.append(n); n = next; }
      body.prepend(h2);
      // Nút "Phân tích" cho mỗi mục (CAM-01): nằm cạnh "Bấm để xem" trên tiêu đề thẻ, bấm không mở/đóng thẻ.
      if (S.deep !== false) {
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "deep"; btn.textContent = "Phân tích";
        btn.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); (window.sendPrompt || function (x) { navigator.clipboard && navigator.clipboard.writeText(x); })(`Phân tích chuyên sâu mục ${title} của ${S.report || (R.periods && R.periods.report) || "báo cáo"}`); });
        sum.querySelector(".go").before(btn);
      }
      const act = (S.actions || {})[title] || hint.action;
      if (act) {
        const [label, prompt] = Array.isArray(act) ? act : [act, `${act} cho ${S.report || (R.periods && R.periods.report) || "báo cáo"}`];
        const b = document.createElement("button");
        b.type = "button"; b.className = "deep"; b.textContent = label;
        b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); (window.sendPrompt || function (x) { navigator.clipboard && navigator.clipboard.writeText(x); })(prompt); });
        (sum.querySelector(".deep") || sum.querySelector(".go")).before(b);
      }
      const bt = document.createElement("span");
      bt.className = "btns"; sum.querySelectorAll(".deep, .go").forEach((x) => bt.append(x)); sum.append(bt);
    });
  }
  // Tính lại bộ tính và mô phỏng khi kéo thanh trượt.
  const calcState = { target: {}, simulate: {}, bayes: {}, ces: {}, prelaunch: {}, aiscore: {}, whatif: {} };
  const recalc = () => {
    const T = calcState.target, M = calcState.simulate, tb = el.querySelector('[data-box="target"]'), sb = el.querySelector('[data-box="simulate"]');
    let goal = null;
    if (tb) {
      const d = (T.delivered != null ? T.delivered : 100) / 100, rc = T.returnCost || 0;
      const gross = d * T.aov * T.margin / 100 - (1 - d) * rc, cpa = gross - T.profit, goalCost = cpa * T.close / 100, be = gross * T.close / 100;
      goal = goalCost > 0 ? goalCost : null;
      const set = (k, v) => { const x = tb.querySelector(`[data-r="${k}"]`); if (x) x.textContent = v; };
      set("cpa", cpa > 0 ? money(Math.round(cpa)) : "Lỗ"); set("cpm", goal ? money(Math.round(goal)) : "—"); set("be", be > 0 ? money(Math.round(be)) : "—");
      set("roas", cpa > 0 ? nf(Math.round(T.aov * d / cpa * 100) / 100) + "x" : "—"); set("learn", goal ? money(Math.ceil(goal * 50 / 7 / 1000) * 1000) : "—");
      const act = R.target.actual;
      if (act) { const x = tb.querySelector('[data-r="act"]'); x.textContent = money(act); x.style.color = goal && act <= goal ? "var(--good)" : be && act <= be ? "var(--warn)" : "var(--bad)"; }
      tb.querySelector('[data-r="msg"]').textContent = cpa <= 0 ? "Biên lợi nhuận không đủ cho lợi nhuận mong muốn: giảm lợi nhuận mục tiêu, tăng giá hoặc giảm giá vốn trước khi chạy." :
        !act ? "" : act <= goal ? `Đang đạt mục tiêu: rẻ hơn ${money(Math.round(goal - act))} mỗi ${R.target.resultLabel || "kết quả"}.` :
        act <= be ? `Có lãi nhưng chưa đạt lợi nhuận mong muốn: cần giảm ${nf(Math.round((1 - goal / act) * 100))}% chi phí/${R.target.resultLabel || "kết quả"}.` :
        `Đang lỗ trên mỗi đơn: chi phí/${R.target.resultLabel || "kết quả"} cao hơn hòa vốn ${nf(Math.round((act / be - 1) * 100))}%.`;
      tb.querySelectorAll("tr[data-ent]").forEach((tr) => { const e = R.entities[+tr.dataset.ent], c = tr.querySelector('[data-c="vs"]');
        if (!e.results || !goal) { c.textContent = e.results ? "—" : "Chưa có kết quả"; c.className = "neutral"; return; }
        const cost = e.spend / e.results; c.textContent = cost <= goal ? "Đạt" : cost <= be ? `Lãi, cao hơn mục tiêu ${nf(Math.round((cost / goal - 1) * 100))}%` : `Lỗ, cao hơn hòa vốn ${nf(Math.round((cost / be - 1) * 100))}%`;
        c.className = cost <= goal ? "up" : cost <= be ? "neutral" : "down"; c.style.color = cost <= be && cost > goal ? "var(--warn)" : ""; });
    }
    const bb = el.querySelector('[data-box="bayes"]');
    if (bb) {
      const B = calcState.bayes, a = B.prior / 100 * B.weight, bt = (1 - B.prior / 100) * B.weight;
      const rows = R.bayes.items.map((it, i) => { const n = it[1], k = it[2], m = (k + a) / (n + a + bt || 1), sd = Math.sqrt(m * (1 - m) / (n + a + bt + 1)), lo = Math.max(0, m - 1.645 * sd), hi = Math.min(1, m + 1.645 * sd);
        const tr = bb.querySelector(`[data-row="${i}"]`); tr.querySelector('[data-c="adj"]').textContent = nf(Math.round(m * 1000) / 10) + "%"; tr.querySelector('[data-c="ci"]').textContent = nf(Math.round(lo * 1000) / 10) + "–" + nf(Math.round(hi * 1000) / 10) + "%";
        return { name: it[0], m, lo, hi }; }).sort((x, y) => y.m - x.m);
      const msg = bb.querySelector('[data-r="rank"]');
      msg.textContent = rows.length < 2 ? "" : rows[0].lo > rows[1].hi ? `${rows[0].name} tốt hơn rõ: khoảng 90% không chồng với mục thứ hai.` : `${rows[0].name} đang dẫn nhưng chưa chắc: khoảng 90% còn chồng với ${rows[1].name}, cần thêm dữ liệu.`;
    }
    const cb = el.querySelector('[data-box="ces"]');
    if (cb) {
      const C = calcState.ces, W = R.ces.weights || CES_W[cb.querySelector("[data-goal]").value] || CES_W.message, ws = W.reduce((x, y) => x + y, 0);
      const v = CES_PARTS.reduce((x, [k], i) => x + C[k] * W[i], 0) / ws;
      CES_PARTS.forEach(([k], i) => { cb.querySelector(`[data-w="${k}"]`).textContent = `· trọng số ${W[i]}%`; });
      cb.querySelector('[data-r="score"]').innerHTML = ring(v, "Creative Effectiveness Score", CES_PARTS.some(([k]) => C[k] !== R.ces[k][0]) ? "Dữ liệu mô phỏng" : "Số thực so với mốc");
      const weak = CES_PARTS.map(([k, l], i) => [l, C[k], (100 - C[k]) * W[i]]).sort((x, y) => y[2] - x[2])[0];
      cb.querySelector('[data-r="weak"]').textContent = `Cải thiện ${weak[0].toLowerCase()} trước (${weak[1]}/100): lên 50 điểm thì tổng tăng ${nf(Math.round(Math.max(0, 50 - weak[1]) * W[CES_PARTS.findIndex((x) => x[1] === weak[0])] / ws * 10) / 10)} điểm.`;
    }
    const ab = el.querySelector('[data-box="aiscore"]');
    if (ab) {
      const A = calcState.aiscore, items = R.aiscore.items, W = R.aiscore.weights || (items.length === 8 ? AI_W[ab.querySelector("[data-goal]").value] : items.map(() => 1));
      const vals = items.map((_, i) => A["c" + i]), v = wavg(vals, W), ws = W.reduce((x, y) => x + y, 0);
      items.forEach((_, i) => { ab.querySelector(`[data-w="c${i}"]`).textContent = `(${nf(Math.round(W[i] / ws * 100))}%)`; });
      ab.querySelector('[data-r="gauge"]').innerHTML = gauge(v, "AI Creative Quality Score · trước khi chạy");
      const weak = items.map(([l], i) => [l, vals[i], (100 - vals[i]) * W[i]]).sort((x, y) => y[2] - x[2])[0];
      ab.querySelector('[data-r="weak"]').textContent = `Sửa "${weak[0]}" trước (${weak[1]}/100): kéo lên 85 thì tổng tăng ${nf(Math.round(Math.max(0, 85 - weak[1]) * W[items.findIndex((x) => x[0] === weak[0])] / ws * 10) / 10)} điểm.`;
    }
    const wb = el.querySelector('[data-box="whatif"]');
    if (wb) {
      const W = calcState.whatif, w = R.whatif, goal = w.goal, d = w.days || 7, rl = w.resultLabel || "kết quả", day = W.budget / W.cpm * 1000 * W.rate / 100, cost = W.cpm / (10 * W.rate);
      const set = (k, v) => { wb.querySelector(`[data-r="${k}"]`).textContent = v; };
      set("day", nf(Math.floor(day))); set("cost", money(Math.round(cost))); set("sum", nf(Math.floor(day * d))); set("bud", money(W.budget * d));
      wb.querySelector('[data-r="cost"]').style.color = goal ? (cost <= goal ? "var(--good)" : "var(--bad)") : "";
      const real = w.budget[0] === W.budget && w.cpm[0] === W.cpm && w.rate[0] === W.rate;
      wb.querySelector('[data-r="wmsg"]').textContent = (real ? `Giữ nguyên như hiện tại: khoảng ${nf(Math.floor(day * d))} ${rl} trong ${d} ngày, ${money(Math.round(cost))}/${rl}.` : `Theo số đã chỉnh: khoảng ${nf(Math.floor(day * d))} ${rl} trong ${d} ngày.`) +
        (goal ? (cost <= goal ? ` Đạt chi phí mục tiêu ${money(Math.round(goal))}.` : ` Cao hơn chi phí mục tiêu ${money(Math.round(goal))} ${nf(Math.round((cost / goal - 1) * 100))}%.`) : "") +
        (W.budget > w.budget[0] * 1.3 ? " Tăng trên 30% một lần dễ làm CPM tăng và học lại." : "");
    }
    const pb = el.querySelector('[data-box="prelaunch"]');
    if (pb) {
      const P = calcState.prelaunch, imp = P.budget / P.cpm * 1000, clk = imp * P.ctr / 100, res = clk * P.c2m / 100, ord = P.m2o ? res * P.m2o / 100 : null, rl = R.prelaunch.resultLabel || "Kết quả";
      const steps = [["Hiển thị", imp], ["Nhấp liên kết", clk], [rl[0].toUpperCase() + rl.slice(1), res], ["Đơn hàng", ord]].filter((x) => x[1] != null);
      pb.querySelector('[data-r="fun"]').innerHTML = steps.map(([l, n], i) => `<div style="margin:4px auto;width:${100 - i * 16}%;padding:6px;border-radius:8px;text-align:center;background:rgba(37,99,235,${0.35 - i * 0.07})"><b>${nf(n >= 100 ? Math.round(n) : Math.round(n * 10) / 10)}</b> <span class="sub">${l}</span></div>`).join("");
      const set = (k, v) => { const x = pb.querySelector(`[data-r="${k}"]`); if (x) x.textContent = v; };
      const cr = res ? P.budget / res : 0, co = ord ? P.budget / ord : 0, rev = (ord || 0) * (P.aov || 0);
      set("cr", res ? money(Math.round(cr)) : "—"); set("co", ord ? money(Math.round(co)) : "—"); set("rev", money(Math.round(rev))); set("roas", nf(Math.round(rev / P.budget * 100) / 100) + "x"); set("nres", nf(Math.round(res)));
      pb.querySelector('[data-r="cr"]').style.color = goal ? (cr <= goal ? "var(--good)" : "var(--bad)") : "";
      pb.querySelector('[data-r="pmsg"]').textContent = goal ? (cr <= goal ? `Dự kiến đạt chi phí mục tiêu ${money(Math.round(goal))}/${rl}.` : `Dự kiến cao hơn mục tiêu ${money(Math.round(goal))}/${rl} ${nf(Math.round((cr / goal - 1) * 100))}%: sửa nội dung trước khi chạy hoặc chạy thử với trần chi nhỏ.`) : "";
    }
    if (sb) {
      const ctr = M.ctr / 100, cvr = M.cvr / 100, cost = M.cpm / (1000 * ctr * cvr), set = (k, v) => { sb.querySelector(`[data-r="${k}"]`).textContent = v; };
      set("cost", money(Math.round(cost))); set("n", nf(Math.round(M.budget / cost * 10) / 10)); set("imp", nf(Math.round(M.budget / M.cpm * 1000))); set("cpc", money(Math.round(M.cpm / (1000 * ctr))));
      sb.querySelector('[data-r="cost"]').style.color = goal ? (cost <= goal ? "var(--good)" : "var(--bad)") : "";
      sb.querySelector('[data-r="need"]').textContent = !goal ? "" : cost <= goal ? `Đạt chi phí mục tiêu ${money(Math.round(goal))}.` :
        `Để đạt ${money(Math.round(goal))}/${R.simulate.resultLabel || "kết quả"} cần một trong ba: CPM ≤ ${money(Math.round(M.cpm * goal / cost))}, CTR liên kết ≥ ${nf(Math.round(M.ctr * cost / goal * 100) / 100)}%, hoặc CVR ≥ ${nf(Math.round(M.cvr * cost / goal * 10) / 10)}%.`;
    }
  };
  ["target", "simulate", "bayes", "ces", "prelaunch", "aiscore", "whatif"].forEach((name) => {
    const box = el.querySelector(`[data-box="${name}"]`);
    if (!box) return;
    const inputs = [...box.querySelectorAll("input[type=range]")], fmt = (k, v) => ["margin", "close", "delivered", "ctr", "cvr", "prior", "c2m", "m2o", "rate"].includes(k) ? pct(v) : k === "weight" ? nf(v) : name === "ces" || name === "aiscore" ? v + "/100" : money(v);
    // exact: lấy đúng số thực trong R (thanh trượt làm tròn theo step), dùng lúc mở và khi đặt lại.
    const read = (exact) => inputs.forEach((i) => { const k = i.dataset.k; calcState[name][k] = exact ? R[name][k][0] : +i.value; box.querySelector(`[data-o="${k}"]`).textContent = fmt(k, calcState[name][k]); });
    inputs.forEach((i) => i.addEventListener("input", () => { read(); recalc(); }));
    box.querySelector(".reset").addEventListener("click", () => { inputs.forEach((i) => { i.value = R[name][i.dataset.k][0]; }); read(true); recalc(); });
    read(true);
    const gsel = box.querySelector("[data-goal]");
    if (gsel) gsel.addEventListener("change", () => { delete R[name].weights; recalc(); });
    const pick = box.querySelector("[data-ent-pick]");
    if (pick) pick.addEventListener("change", () => { const e = R.entities[+pick.value], sim = R.simulate;
      if (!e.impressions || !e.clicks || !e.results) { box.querySelector('[data-r="need"]').textContent = `${e.name} chưa đủ hiển thị, nhấp và kết quả để mô phỏng.`; return; }
      const v = { budget: e.spend, cpm: e.spend / e.impressions * 1000, ctr: e.clicks / e.impressions * 100, cvr: e.results / e.clicks * 100 };
      Object.entries(v).forEach(([k, x]) => { sim[k][0] = Math.round(x * 100) / 100; const i = box.querySelector(`input[data-k="${k}"]`); i.max = Math.max(+i.max, x * 1.5); i.value = x; });
      read(true); recalc(); });
  });
  recalc();
  el.querySelectorAll("[data-ps]").forEach((card) => {
    const p = R.periodSections[+card.dataset.ps];
    card.querySelectorAll(".periods button").forEach((b) => b.addEventListener("click", () => {
      const d = p.data && p.data[b.dataset.k];
      if (!d) { const label = b.textContent; (window.sendPrompt || function () {})(`Xem mục ${p.title} của ${(R.periods && R.periods.report) || "báo cáo"} kỳ ${label}`); return; }
      card.querySelectorAll(".periods button").forEach((x) => x.classList.toggle("on", x === b));
      card.querySelector(".pbody").innerHTML = periodBody(d);
    }));
  });
  // Bộ chọn kỳ dự phòng (chưa nhúng số): hàng nút trong mỗi mục có tên trong periods.sections; bấm gửi yêu cầu.
  if (R.periods) {
    const P = R.periods, OPTS = [["today", "Hôm nay"], ["yesterday", "Hôm qua"], ["last_7d", "7 ngày qua"], ["last_30d", "30 ngày qua"], ["maximum", "Toàn bộ"]];
    const send = (t) => (window.sendPrompt || function (x) { navigator.clipboard && navigator.clipboard.writeText(x); })(t);
    [...el.querySelectorAll("h2, h3")].forEach((h2) => {
      const title = h2.textContent.trim();
      if (!(P.sections || []).includes(title)) return;
      const cur = (typeof P.current === "object" && P.current ? P.current[title] : P.current) || "today";
      const row = document.createElement("div");
      row.className = "periods";
      OPTS.forEach(([key, label]) => {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = label;
        if (key === cur) b.className = "on";
        b.addEventListener("click", () => { if (key !== cur) send(`Xem mục ${title} của ${P.report || "báo cáo"} kỳ ${label}`); });
        row.append(b);
      });
      h2.after(row);
    });
  }
})();

  })();
})();
