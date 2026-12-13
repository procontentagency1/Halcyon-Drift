// Freeze the simulation between captures, never the camera during its approach.
const { chromium } = require('playwright');
const H = require('../helpers');
(async () => {
  const browser = await chromium.launch();
  try {
    for (const [width, height] of [
      [390, 844],
      [844, 390],
      [1280, 720]
    ]) {
      const p = await H.open(
        browser,
        { viewport: { width, height }, isMobile: width < 1000, hasTouch: width < 1000, deviceScaleFactor: 2 },
        '?kettle=1&midway=1&aq=0'
      );
      await H.closePanels(p);
      await p.evaluate(async () => {
        await document.fonts.ready;
        const original = window.requestAnimationFrame;
        window.requestAnimationFrame = fn => (fn === frame ? 0 : original.call(window, fn));
        S.wx = 'clear';
        S.ev = null;
        S.deb = [];
        S.tips.pip = 1;
        S.tips.ring = 1;
        S.tips['first-build'] = 1;
        S.pip.fed = S.day;
        talkT = 999;
        talk.id = null;
        document.querySelector('#hint').classList.add('gone');
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      for (const hour of [9, 21]) {
        for (const step of ['helm', 'approach', 'room']) {
          await p.evaluate(
            ({ hour, step }) => {
              const advance = n => {
                for (let i = 0; i < n; i++) {
                  update(1 / 60);
                  S.time = hour * 60;
                }
              };
              if (step === 'helm') {
                if (scene === 'aboard') leaveCabin();
                S.time = hour * 60;
                T = 1;
                advance(120);
                ringExpand();
              } else if (step === 'approach') {
                enterCabin();
                advance(10);
              } else {
                advance(70);
                kettle.visit(1);
                advance(500);
              }
              S.time = hour * 60;
              ringExpand(1e6);
              el.toast.replaceChildren();
              // A time jump changes every palette key. Wait for a frame with no sprite refresh.
              for (let i = 0; i < 60; i++) {
                render();
                if (spBudget === 3) break;
              }
              if (spBudget !== 3) throw Error('Harbor palette did not settle');
              hud();
            },
            { hour, step }
          );
          await H.wait(p, 240);
          await H.shot(p, [process.argv[2], width, hour, step].join('-'));
        }
      }
      if (p.errs.length) throw Error(p.errs[0]);
      await p.context().close();
    }
  } finally {
    await browser.close();
  }
})();
