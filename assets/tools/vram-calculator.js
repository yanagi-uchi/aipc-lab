(function () {
  "use strict";
  // Model presets: values from each model's official config / model card (see sources). bits/weight: llama.cpp quantize README.
  var MODELS = [
    ["Qwen2.5-7B-Instruct（7.61B）", 7.61, 28, 4, 128],
    ["Qwen3-8B（8.2B）", 8.2, 36, 8, 128],
    ["Mistral-Nemo-Instruct-2407（12B）", 12, 40, 8, 128],
    ["Qwen3-14B（14.8B）", 14.8, 40, 8, 128],
    ["自分で入力する", null, null, null, null]
  ];
  var QUANTS = [["Q2_K", 3.1593], ["Q3_K_M", 3.996], ["Q4_K_M", 4.8944], ["Q5_K_M", 5.7036], ["Q6_K", 6.5633], ["Q8_0", 8.5008], ["F16", 16.0005]];
  function $(id) { return document.getElementById(id); }
  function v(id) { var x = parseFloat($(id).value); return isFinite(x) ? x : NaN; }
  function r1(x) { return (Math.round(x * 10) / 10).toFixed(1); }
  var m = $("model"), q = $("quant");
  MODELS.forEach(function (x, i) { var o = document.createElement("option"); o.value = i; o.textContent = x[0]; m.appendChild(o); });
  QUANTS.forEach(function (x, i) { var o = document.createElement("option"); o.value = i; o.textContent = x[0] + "（" + x[1] + " bits/weight）"; if (x[0] === "Q4_K_M") { o.selected = true; } q.appendChild(o); });
  function preset() {
    var x = MODELS[parseInt(m.value, 10)];
    if (x[1] != null) { $("params").value = x[1]; $("layers").value = x[2]; $("kvh").value = x[3]; $("hd").value = x[4]; }
    calc();
  }
  function judge(rest) { return rest >= 0.5 ? "○" : (rest >= 0 ? "△（境目付近）" : "×"); }
  function calc() {
    var P = v("params"), L = v("layers"), H = v("kvh"), D = v("hd"), ctx = v("ctx"), kb = v("kvq"), usable = v("vram") - v("reserve");
    var out = $("out"), tb = $("table");
    tb.innerHTML = "";
    if (!(P > 0 && L > 0 && H > 0 && D > 0)) { out.setAttribute("data-valid", "0"); out.textContent = "パラメータ数・層・KVヘッド・head_dim を入れてください。"; showNext(NaN, false); return; }
    var perTok = 2 * L * H * D * kb, kv = perTok * ctx / 1e9;
    var bpw = QUANTS[parseInt(q.value, 10)][1], w = P * bpw / 8, need = w + kv, rest = usable - need;
    var maxCtx = (usable - w) * 1e9 / perTok;
    out.setAttribute("data-valid", "1"); out.innerHTML = "重み：<b>" + r1(w) + " GB</b>（" + P + "B × " + bpw + " ÷ 8、計算値）<br>" +
      "KVキャッシュ：<b>" + r1(kv) + " GB</b>（1トークンあたり " + Math.round(perTok).toLocaleString() + " バイト × " + ctx + "、計算値）<br>" +
      "合計：<b>" + r1(need) + " GB</b> ／ 使えるVRAM " + r1(usable) + " GB → 判定 <b>" + judge(rest) + "</b>（残り " + r1(rest) + " GB、計算値）<br>" +
      "この量子化で入る会話の長さの上限：" + (maxCtx > 0 ? "約 " + Math.floor(maxCtx).toLocaleString() + " トークン（計算値）" : "重みだけで入りません");
    showNext(need + v("reserve"), rest >= 0);
    QUANTS.forEach(function (x) {
      var ww = P * x[1] / 8, nn = ww + kv, mc = (usable - ww) * 1e9 / perTok, tr = document.createElement("tr");
      [x[0], r1(ww), r1(nn), judge(usable - nn), mc > 0 ? "約 " + Math.floor(mc).toLocaleString() + " トークン" : "入らない"].forEach(function (t) {
        var td = document.createElement("td"); td.textContent = t; tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
  }
  // M33: the next page to read for this result (internal links only; where-to-buy is in each article).
  // Pages under an SEO measurement get a link only from the day their measurement has ended ("from").
  var NEXT = [
    {max: 11, slug: "vram-8gb-12gb-local-llm-sizing", text: "VRAM 8GB・12GBのGPU（RTX 5060・5070）で動く大きさと選び方"},
    {min: 11, max: 31, slug: "gpu-vram-16gb-comparison", text: "VRAM 16GBと32GBのGPUを容量・帯域で比べる", from: "2027-01-08"},
    {min: 31, slug: "run-70b-locally", text: "32GBを超える大きさ（70B級）を手元で動かす機材の選択肢"},
    {min: 31, slug: "mac-unified-memory-llm-sizing", text: "Mac mini・Mac Studio（ユニファイドメモリ）で動かす場合", from: "2027-01-08"},
    {any: true, slug: "local-llm-memory-guide", text: "VRAM以外（メモリ・SSD・電源）も含めたPC全体の決め方", from: "2027-01-08"}
  ];
  function today() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function showNext(need, fits) {
    var box = $("next"); if (!box) { return; }
    var t = today(), items = NEXT.filter(function (x) {
      return (!x.from || t >= x.from) && (x.any || ((x.min == null || need > x.min) && (x.max == null || need <= x.max)));
    });
    box.textContent = "";
    if (!isFinite(need) || !items.length) { return; }
    var p = document.createElement("p");
    p.textContent = fits ? "この結果で次に読む記事：" : "選んだVRAMでは足りません。必要量 " + r1(need) + " GB 以上の選択肢：";
    box.appendChild(p);
    var ul = document.createElement("ul");
    items.forEach(function (x) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = "../../a/" + x.slug + "/"; a.textContent = x.text; li.appendChild(a); ul.appendChild(li);
    });
    box.appendChild(ul);
  }
  m.onchange = preset;
  ["params", "layers", "kvh", "hd", "quant", "ctx", "kvq", "vram", "reserve"].forEach(function (id) { $(id).oninput = calc; $(id).onchange = calc; });
  ["params", "layers", "kvh", "hd"].forEach(function (id) { $(id).addEventListener("input", function () { m.value = String(MODELS.length - 1); }); });
  preset();
})();
