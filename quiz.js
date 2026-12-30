// 앱에 들어 있는 단어로 만든 체험 퀴즈. {漢字|かんじ} 는 후리가나 표기.
(() => {
  const box = document.getElementById("quiz");
  const cards = [
    {
      ask: "알맞은 뜻을 고르세요", level: "N4", q: "景色", qLang: "ja", cLang: "ko",
      choices: ["계절", "경치, 풍경", "습관", "의견"], right: 1,
      entry: "{景色|けしき}", mean: "경치, 풍경",
      jp: "{山|やま}の{上|うえ}からの{景色|けしき}がとてもきれいです。",
      ko: "산 위에서 보는 경치가 매우 아름답습니다.",
    },
    {
      ask: "읽는 법을 고르세요", level: "N4", q: "約束", qLang: "ja", cLang: "ja",
      choices: ["よてい", "きせつ", "やくそく", "りゆう"], right: 2,
      entry: "{約束|やくそく}", mean: "약속",
      jp: "{約束|やくそく}の{時間|じかん}を{守|まも}りましょう。",
      ko: "약속 시간을 지킵시다.",
    },
    {
      ask: "알맞은 단어를 고르세요", level: "N3", q: "그립다, 정겹다", qLang: "ko", cLang: "ja",
      choices: ["懐かしい", "怪しい", "詳しい", "親しい"], right: 0,
      entry: "{懐|なつ}かしい", mean: "그립다, 정겹다",
      jp: "{昔|むかし}の{写真|しゃしん}を{見|み}て{懐|なつ}かしくなりました。",
      ko: "옛날 사진을 보고 그리워졌습니다.",
    },
  ];
  const ruby = (s) => s.replace(/\{(.+?)\|(.+?)\}/g, "<ruby>$1<rt>$2</rt></ruby>");
  let at = 0;
  let score = 0;

  function ask(moveFocus) {
    const c = cards[at];
    box.innerHTML = `
      <div class="quiz-head"><span>${c.ask}</span><span>${c.level} · ${at + 1}/${cards.length}</span></div>
      <p class="quiz-word" lang="${c.qLang}">${c.q}</p>
      <div class="choices">${c.choices.map((t) => `<button type="button" lang="${c.cLang}">${t}</button>`).join("")}</div>`;
    const buttons = [...box.querySelectorAll(".choices button")];
    buttons.forEach((b, i) => b.addEventListener("click", () => {
      const ok = i === c.right;
      if (ok) score++;
      buttons.forEach((x) => { x.disabled = true; });
      buttons[c.right].classList.add("right");
      if (!ok) b.classList.add("wrong");
      setTimeout(() => explain(ok), 750);
    }));
    if (moveFocus) buttons[0].focus({ preventScroll: true });
  }

  function explain(ok) {
    const c = cards[at];
    const last = at === cards.length - 1;
    box.innerHTML = `
      <div class="answer">
        <p class="verdict ${ok ? "ok" : "no"}">${ok ? "정답이에요!" : "괜찮아요, 지금 외우면 돼요."}</p>
        <p class="entry" lang="ja">${ruby(c.entry)}</p>
        <p class="mean">${c.mean}</p>
        <div class="example"><p class="jp" lang="ja">${ruby(c.jp)}</p><p class="ko">${c.ko}</p></div>
        <button type="button" class="btn">${last ? "결과 보기" : "다음"}</button>
      </div>`;
    const next = box.querySelector(".btn");
    next.addEventListener("click", () => { at++; last ? done() : ask(true); });
    next.focus({ preventScroll: true });
  }

  function done() {
    box.innerHTML = `
      <div class="done">
        <img src="images/hana-jump.webp" width="244" height="421" alt="기뻐서 뛰어오르는 하나">
        <h3>${cards.length}문제 중 ${score}개 맞혔어요</h3>
        <p>앱에서는 틀린 단어를 하나가 기억해 뒀다가 다시 물어봐요.</p>
        <button type="button" class="btn">다시 풀기</button>
      </div>`;
    const again = box.querySelector(".btn");
    again.addEventListener("click", () => { at = 0; score = 0; ask(true); });
    again.focus({ preventScroll: true });
  }

  new Image().src = "images/hana-jump.webp";
  ask(false);
})();
