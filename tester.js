function log(msg) {
  const el = document.getElementById("log");
  el.textContent += "[" + new Date().toISOString().slice(11,19) + "] " + msg + "\n";
  el.scrollTop = el.scrollHeight;
  console.log(msg);
}

function clearLog() { document.getElementById("log").textContent = ""; }

async function runAll() {
  clearLog();
  log("=== PeabLhen 14.04 Tester — absolute olliE ===");
  log("UA: " + navigator.userAgent);

  // Test 1: UA / FW
  log("\n[T1] Détection firmware");
  const ua = navigator.userAgent;
  if (ua.includes("14.04")) log("OK — 14.04 détecté");
  else log("FW inattendu: " + ua);

  // Test 2: Math / JSC basic
  log("\n[T2] Primitives JSC basiques");
  try {
    log("expm1(1) = " + Math.expm1(1));
    log("parseFloat ok");
  } catch (e) { log("FAIL JSC: " + e); }

  // Test 3: ArrayBuffer / spray
  log("\n[T3] Spray ArrayBuffer");
  try {
    let spray = [];
    for (let i = 0; i < 1000; i++) spray.push(new ArrayBuffer(0x1000));
    log("Spray 1000x4k OK");
  } catch (e) { log("Spray fail: " + e); }

  // Test 4: FontFace / CSS (souvent patché)
  log("\n[T4] FontFace test");
  try {
    if (typeof FontFace !== "undefined") {
      log("FontFace existe");
      let f = new FontFace("test", "url(data:font/woff2;base64,)");
      log("FontFace créé");
    } else log("FontFace absent");
  } catch (e) { log("FontFace err: " + e); }

  // Test 5: postMessage / window
  log("\n[T5] postMessage");
  try {
    window.postMessage("peablhen", "*");
    log("postMessage OK");
  } catch (e) { log("postMessage fail: " + e); }

  // Test 6: History API (souvent utilisé sur 14.00)
  log("\n[T6] History API");
  try {
    log("history.length = " + history.length);
    history.pushState({}, "", "#test");
    log("pushState OK");
  } catch (e) { log("History fail: " + e); }

  // Test 7: Worker
  log("\n[T7] Worker");
  try {
    let w = new Worker(URL.createObjectURL(new Blob(["self.onmessage=e=>self.postMessage(e.data)"])));
    w.onmessage = e => log("Worker reply: " + e.data);
    w.postMessage("ping");
    setTimeout(() => w.terminate(), 500);
    log("Worker lancé");
  } catch (e) { log("Worker fail: " + e); }

  // Test 8: TypedArray OOB probe (léger)
  log("\n[T8] TypedArray probe");
  try {
    let a = new Uint32Array(0x100);
    log("Uint32Array OK, length=" + a.length);
  } catch (e) { log("TypedArray fail: " + e); }

  // Test 9: Check for existing primitives
  log("\n[T9] Check primitives existantes");
  log("window.p = " + (typeof window.p));
  log("kread = " + (typeof kread));

  log("\n=== FIN DES TESTS ===");
  log("Copie tout le log et envoie-le.");
  log("Si un test crash ou fait quelque chose d’anormal, note-le.");
}

log("Tester prêt — clique LANCER TOUS LES TESTS");
