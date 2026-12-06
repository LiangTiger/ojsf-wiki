(() => {
  const box = document.querySelector('.find');
  const input = document.querySelector('#lookup');
  const units = [...document.querySelectorAll('.unit')];
  const list = [...document.querySelectorAll('.unit li')];
  const status = document.querySelector('#matches');
  const norm = s => s.normalize('NFKC').toLowerCase();
  for (const el of list) el.words = norm(el.dataset.terms);
  function update() {
    const q = norm(input.value).trim();
    const order = q.match(/^(?:第\s*)?(\d{1,3})(?:\s*节)?$/);
    const code = q.match(/^([kt])\s*(\d{1,3})$/);
    const codeKey = code && (code[1] + String(+code[2]).padStart(code[1] === 'k' ? 3 : 2,'0'));
    const terms = q.split(/\s+/).filter(Boolean);
    let count = 0;
    for (const el of list) {
      const ok = order ? +el.dataset.seq === +order[1] :
        code ? el.dataset.code.toLowerCase() === codeKey :
        terms.every(term => el.words.includes(term));
      el.hidden = !ok;
      if (ok) count++;
    }
    for (const unit of units) unit.hidden = !unit.querySelector('li:not([hidden])');
    document.querySelector('.bands').hidden = Boolean(q);
    status.textContent = !q ? '按授课顺序浏览全部 144 节。' :
      count ? `找到 ${count} 节课。` : '没找到课程。可以试试课号或更短的关键词。';
  }
  input.addEventListener('input',update);
  document.querySelector('#clear').addEventListener('click',() => {input.value=''; update(); input.focus();});
  box.hidden = false;
  update();
})();
