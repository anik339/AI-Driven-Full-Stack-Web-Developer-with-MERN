// Browser JS calls the Express API. It never contains server credentials or API keys.
const listEl = document.getElementById('records');
const resultEl = document.getElementById('result');
const analyticsEl = document.getElementById('analytics');
const feedbackEl = document.getElementById('feedback');
const form = document.getElementById('create-form');
const links = document.getElementById('links');
const show = value => JSON.stringify(value, null, 2);
let config;
async function getJson(url, options) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) throw Error(`${response.status} ${data.error || 'Request failed'}`);
  return data;
}
async function refresh() {
  try {
    const [records, stats] = await Promise.all([getJson(config.list), getJson('/api/analytics')]);
    resultEl.textContent = show(records);
    analyticsEl.textContent = show(stats);
    listEl.replaceChildren();
    for (const record of records.items || records) {
      const div = document.createElement('div');
      div.className = 'item';
      // textContent prevents HTML injection from user-entered fields.
      div.textContent = show(record);
      listEl.appendChild(div);
    }
  } catch (error) {
    feedbackEl.textContent = error.message;
  }
}
function fieldInput(field) {
  const [name, label, type, placeholder] = field;
  const group = document.createElement('div');
  const l = document.createElement('label');
  l.textContent = label;
  l.htmlFor = name;
  const el = document.createElement('input');
  el.name = name;
  el.id = name;
  el.type = type;
  el.required = true;
  if (placeholder) el.placeholder = placeholder;
  if (type === 'datetime-local') {
    const d = new Date(Date.now() + 86400000);
    el.value = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  }
  group.append(l, el);
  return group;
}
function makePayload(raw) {
  const data = Object.fromEntries(raw.entries());
  for (const [name, , type] of config.fields) {
    if (type === 'number') data[name] = Number(data[name]);
    if (type === 'datetime-local') data[name] = new Date(data[name]).toISOString();
  }
  if (config.label === 'Orders') return {customer: data.customer, lines: [{productId: data.productId, qty: data.qty}]};
  if (config.label === 'Articles') data.tags = data.tags.split(',').map(x => x.trim()).filter(Boolean);
  return data;
}
async function main() {
  config = await getJson('/config.json');
  for (const field of config.fields) form.appendChild(fieldInput(field));
  const submit = document.createElement('button');
  submit.textContent = 'Create';
  submit.type = 'submit';
  form.appendChild(submit);
  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    feedbackEl.textContent = 'Sending request...';
    try {
      const payload = makePayload(new FormData(form));
      const data = await getJson(config.submit, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload)});
      feedbackEl.textContent =`Created record #${data.id}`;
      await refresh();
    } catch (err) {
      feedbackEl.textContent = err.message;
    }
  });
  document.getElementById('refresh').addEventListener('click', refresh);
  for (const endpoint of ['/api/health', '/api/analytics', config.list, config.secondary].filter(Boolean)) {
    const a = document.createElement('a');
    a.href = endpoint;
    a.textContent = endpoint;
    links.appendChild(a);
  }
  if (config.ask) {
    const card = document.createElement('section');
    card.className = 'card';
    const h = document.createElement('h2');
    h.textContent = 'Ask knowledge assistant (offline retrieval unless server provider configured)';
    const question = document.createElement('input');
    question.placeholder = 'What is middleware?';
    const button = document.createElement('button');
    button.textContent = 'Ask';
    button.style.marginTop = '12px';
    const pre = document.createElement('pre');
    pre.textContent = 'Your answer appears here';
    button.addEventListener('click', async() => {
      try {
        pre.textContent = show(await getJson('/api/assistant/ask', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({question: question.value})}));
      } catch (err) {
        pre.textContent = err.message;
      }
    });
    card.append(h, question, button, pre);
    document.querySelector('.layout').appendChild(card);
  }
  await refresh();
}
main().catch (err => feedbackEl.textContent = err.message);
