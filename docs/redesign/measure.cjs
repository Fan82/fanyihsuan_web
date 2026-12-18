// Usage: node measure.js <baseUrl> [lang]
const { chromium } = require('playwright');
const base = process.argv[2], lang = process.argv[3] || 'en';
(async () => {
  const b = await chromium.launch();
  for (const path of ['/', '/about', '/projects/ecommerceAdmin', '/projects/shopifyTranslation', '/projects/roleFitAnalyzer', '/projects/shuppatsu']) {
    const p = await (await b.newContext({ viewport: { width: 1024, height: 800 }, reducedMotion: 'reduce' })).newPage();
    await p.goto(base + '/');
    await p.evaluate(l => localStorage.setItem('fan-yihsuan-language', l), lang);
    await p.goto(base + path, { waitUntil: 'load' }); await p.waitForTimeout(1200);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } scrollTo(0, 0); });
    await p.waitForTimeout(400);
    const m = await p.evaluate((lang) => {
      const H = document.documentElement.scrollHeight;
      const media = [...document.querySelectorAll('main img, main video, main svg, main [data-figure]')]
        .map(e => e.getBoundingClientRect()).filter(r => r.width > 200 && r.height > 120);
      // vertical coverage (union of intervals) so side-by-side images count once
      const iv = media.map(r => [r.top + scrollY, r.bottom + scrollY]).sort((a, b) => a[0] - b[0]);
      let cov = 0, end = -1;
      for (const [s, e] of iv) { if (e <= end) continue; cov += e - Math.max(s, end); end = e; }
      // Same count as the plan: whole-page innerText split on whitespace.
      // For Chinese, count Han characters plus Latin words instead.
      const text = document.body.innerText;
      const words = lang === 'zh'
        ? (text.match(/[\u4e00-\u9fff]/g) || []).length + text.split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length
        : text.split(/\s+/).filter(Boolean).length;
      const hero = document.querySelector('main img, main video');
      return { H, mediaShare: Math.round(cov / H * 100) + '%', words, media: media.length, heroW: hero ? Math.round(hero.getBoundingClientRect().width) : 0 };
    }, lang);
    console.log(path.padEnd(30), JSON.stringify(m));
  }
  await b.close();
})();
