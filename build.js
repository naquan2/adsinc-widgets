// Builds report.js from the AdsInc report template (mau-bao-cao-truc-quan.html).
// Usage: node build.js <path to mau-bao-cao-truc-quan.html>
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n');
const css = src.match(/<style>\n?([\s\S]*?)<\/style>/)[1];
const script = src.match(/<script>\n?([\s\S]*?)<\/script>\s*$/)[1];
const start = script.indexOf('\n(function () {');
if (!/^const R = \{/.test(script) || start < 0) throw new Error('template layout changed: expected "const R = {...};" then "(function () {"');
const code = script.slice(start + 1);
const out = `/* AdsInc report widget. Built from the AdsInc report template; UI code only, no report data.
 * Usage: <script>window.R = { ...report data... }</script>
 *        <script src="https://cdn.jsdelivr.net/gh/naquan2/adsinc-widgets@1/report.js"></script>
 */
(function () {
  if (!document.getElementById("adsinc-rp-css")) {
    var st = document.createElement("style");
    st.id = "adsinc-rp-css";
    st.textContent = ${JSON.stringify(css)};
    (document.head || document.documentElement).appendChild(st);
  }
  if (!document.getElementById("rp")) {
    var d = document.createElement("div");
    d.className = "rp"; d.id = "rp";
    var cs = document.currentScript;
    if (cs && cs.parentNode) cs.parentNode.insertBefore(d, cs); else document.body.appendChild(d);
  }
  var R = window.R || window.ADSINC_REPORT || {};
${code}
})();
`;
fs.writeFileSync(__dirname + '/report.js', out);
console.log('report.js', out.length, 'bytes');
