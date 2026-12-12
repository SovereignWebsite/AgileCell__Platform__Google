for (const panel of document.querySelectorAll('.board-section')) {
  const tools = panel.querySelector('.tools');
  const input = tools.querySelector('input');
  const buttons = [...tools.querySelectorAll('button')];
  const cards = [...panel.querySelectorAll('.ticket')];
  const terms = cards.map(card => card.textContent.toLowerCase());
  const lanes = panel.querySelectorAll('.lane');
  const result = panel.querySelector('output');
  const empty = panel.querySelector('.empty');
  let filter = 'all';

  function update() {
    const words = input.value.trim().toLowerCase().split(/\s+/);
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.value === filter));
    }
    let total = 0;
    cards.forEach((card, i) => {
      const phase = card.closest('.lane').dataset.phase;
      card.hidden = (filter !== 'all' && phase !== filter) || !words.every(word => terms[i].includes(word));
      if (!card.hidden) total++;
    });
    for (const lane of lanes) {
      const count = lane.querySelectorAll('.ticket:not([hidden])').length;
      lane.querySelector('.count').textContent = count;
      lane.hidden = count === 0;
    }
    result.textContent = total + ' of ' + cards.length;
    empty.hidden = total > 0;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      filter = button.value;
      update();
    });
  }
  input.addEventListener('input', update);
  function reveal() {
    const card = document.getElementById(location.hash.slice(1));
    if (!cards.includes(card)) return;
    filter = 'all';
    input.value = '';
    update();
    card.open = true;
    card.scrollIntoView({ block: 'center' });
  }
  window.addEventListener('hashchange', reveal);
  tools.hidden = false;
  update();
  reveal();
}
