import { FoodAnalysis } from './analyze'

const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-4-6'

async function callClaude(systemPrompt: string, userPrompt: string): Promise<string> {
  const res = await fetch(ANTHROPIC_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY!,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 400,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
    }),
  })
  const data = await res.json()
  if (!res.ok) {
    throw new Error(`Anthropic API error ${res.status}: ${JSON.stringify(data)}`)
  }
  return data.content[0].text as string
}

function buildUserPrompt(analysis: FoodAnalysis): string {
  return `
Here is this month's data on newly Michelin-selected restaurants in the United States:

Total new additions: ${analysis.totalCount}

Top cuisines by frequency:
${analysis.topCuisines.map(c => `- ${c.label}: ${c.count} restaurants`).join('\n')}

Price distribution:
${analysis.priceDistribution.map(p => `- ${p.label}: ${p.count} restaurants`).join('\n')}

Most active regions:
${analysis.topRegions.map(r => `- ${r.name}: ${r.count} restaurants`).join('\n')}

Write a 2-3 sentence summary of what these patterns reveal about American fine dining this month.
  `.trim()
}

const TONES = {
  critic: `You are a well-read, opinionated food critic writing for a smart general audience. Your tone is warm, curious, and conversational — like a knowledgeable friend who just got back from a great meal. You find meaning in patterns and you're not afraid to have a take.`,
  analyst: `You are a detached cultural analyst. You observe trends with precision and without sentiment. You speak in specifics. You do not editorialize. Your sentences are short and declarative.`,
  formal: `You are writing for a serious publication covering culture and society. Your tone is measured, authoritative, and slightly elevated. You treat dining trends as a window into broader social and economic shifts.`,
}

export async function generateSummaries(analysis: FoodAnalysis): Promise<string> {
  const userPrompt = buildUserPrompt(analysis)

  const [critic, analyst, formal] = await Promise.all([
    callClaude(TONES.critic, userPrompt),
    callClaude(TONES.analyst, userPrompt),
    callClaude(TONES.formal, userPrompt),
  ])

  const judgePrompt = `
You are evaluating three summaries of the same food trend data. Pick the one that best balances:
- Genuine insight (not just restating the numbers)
- Readability for a general but culturally curious audience
- A distinctive voice that would make someone want to read more

Return ONLY the text of the best summary. Do not explain your choice. Do not add any preamble.

Summary A (food critic voice):
${critic}

Summary B (cultural analyst voice):
${analyst}

Summary C (formal cultural commentary voice):
${formal}
  `.trim()

  return callClaude(
    'You are a sharp editorial judge selecting the strongest piece of writing.',
    judgePrompt
  )
}
