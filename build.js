// Builds report.js from the MyAdsInc report template (mau-bao-cao-truc-quan.html).
// Usage: node build.js <path to mau-bao-cao-truc-quan.html> [<output path for the data sample>]
// The optional second path receives the template's key notes and sample R only (no UI code),
// which is all a report writer needs to read before filling window.R.
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n');
const css = src.match(/<style>\n?([\s\S]*?)<\/style>/)[1];
// The last <script> block is the widget (the header comment may mention <script> tags).
const script = src.slice(src.lastIndexOf('<script>') + 8).replace(/^\n/, '').replace(/<\/script>\s*$/, '');
const start = script.indexOf('\n(function () {');
if (!/^const R = \{/.test(script) || start < 0) throw new Error('template layout changed: expected "const R = {...};" then "(function () {"');
const code = script.slice(start + 1);
const out = `/* MyAdsInc report widget. Built from the MyAdsInc report template; UI code only, no report data.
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
  // Some hosts (the Claude.ai widget) run this file before the inline <script> that sets window.R, so wait for the data.
  var tries = 0;
  (function start() {
    var R = window.ADSINC_REPORT || window.R;
    if ((!R || typeof R !== "object" || !Object.keys(R).length) && tries++ < 100) return setTimeout(start, 50);
    R = R || {};
${code}
  })();
})();
`;
fs.writeFileSync(__dirname + '/report.js', out);
console.log('report.js', out.length, 'bytes');
if (process.argv[3]) {
  const notes = src.match(/^<!--([\s\S]*?)-->/)[1].trim();
  const sample = script.slice(0, start).replace(/^const R =/, 'window.R =');
  const doc = '/* Mẫu dữ liệu báo cáo MyAdsInc: chỉ ghi chú khóa và đối tượng R mẫu, không có mã vẽ.\n' +
    ' * Sinh từ mau-bao-cao-truc-quan.html bằng adsinc-widgets/build.js; không sửa tay.\n' +
    ' * Dùng: <script>window.R = {...}</script><script src="https://cdn.jsdelivr.net/gh/naquan2/adsinc-widgets@1/report.js"></script>\n\n' +
    notes.replace(/\*\//g, '* /') + '\n*/\n' + sample + '\n';
  fs.writeFileSync(process.argv[3], doc.replace(/\n/g, '\r\n'));
  console.log('sample', doc.length, 'bytes');
}
