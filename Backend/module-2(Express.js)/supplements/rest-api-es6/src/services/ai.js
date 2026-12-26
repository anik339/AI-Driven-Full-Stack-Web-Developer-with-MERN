// Default: predictable offline exercise, not a real AI model.
// Live mode only when intentionally enabled on localhost with server-side secrets.
const instructions = {
  summarize: 'Summarize the supplied text in at most three short sentences.',
  classify: 'Classify the supplied text into one of: support, sales, other. Return only the label.',
  describe: 'Write a short factual product description from the provided details. Do not invent features.'
};

export function validateAI(body) {
  const { task, text } = body || {};
  if (typeof task !== 'string' || !Object.hasOwn(instructions, task) || typeof text !== 'string' || !text.trim() || text.length > 2000) {
    throw Object.assign(new Error('Choose summarize, classify or describe and provide 1-2000 characters'), { status: 400 });
  }
  return { task, text: text.trim() };
}

export async function generate(fields, { env = process.env, fetcher = fetch } = {}) {
  const { task, text } = validateAI(fields);
  if (env.AI_LIVE !== 'true') {
    const preview = text.slice(0, 120);
    return {
      mode: 'offline-demo',
      output: task === 'classify' ? (/refund|help|problem/i.test(text) ? 'support' : /buy|price|order/i.test(text) ? 'sales' : 'other') : preview
    };
  }
  if (!env.OPENAI_API_KEY || !env.OPENAI_MODEL) {
    throw Object.assign(new Error('Live AI configuration missing'), { status: 503 });
  }
  // Input is separate from developer instructions; no tools or private data passed.
  // Model selection stays configurable; never log credentials or raw provider errors.
  const response = await fetcher('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + env.OPENAI_API_KEY },
    signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({
      model: env.OPENAI_MODEL,
      instructions: instructions[task],
      input: text,
      max_output_tokens: 600,
      store: false
    })
  });
  if (!response.ok) throw Object.assign(new Error('AI provider unavailable'), { status: 502 });
  const payload = await response.json();
  const output = (payload.output || []).flatMap(item => item.type === 'message' ? (item.content || []) : [])
    .filter(content => content.type === 'output_text').map(content => content.text).join('\n');
  if (!output.trim()) throw Object.assign(new Error('No text returned by AI provider'), { status: 502 });
  return { mode: 'live', output };
}
