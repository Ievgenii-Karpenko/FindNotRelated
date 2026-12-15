import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))
const tasksPath = path.join(scriptDirectory, '..', 'src', 'content', 'tasks.ts')
const outputDirectory = path.join(scriptDirectory, '..', 'public', 'audio')
const speechKey = process.env.AZURE_SPEECH_KEY
const speechRegion = process.env.AZURE_SPEECH_REGION
const speechVoice = process.env.AZURE_SPEECH_VOICE ?? 'uk-UA-PolinaNeural'

if (!speechKey || !speechRegion) {
  throw new Error('Set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION before running the script.')
}

const tasksSource = fs.readFileSync(tasksPath, 'utf8')
const tasks = [...tasksSource.matchAll(/task\(\s*'([^']+)'\s*,\s*\d+\s*,\s*'[^']+'\s*,\s*'([^']+)'/g)]
  .map(([, id, explanation]) => ({ id, text: `Правильно! ${explanation}` }))

const phrases = [
  { fileName: 'try-again.mp3', text: 'Майже! Спробуй ще раз.' },
  ...tasks.flatMap(({ id, text }) => [
    { fileName: `question-${id}.mp3`, text: 'Що тут зайве?' },
    { fileName: `correct-${id}.mp3`, text },
  ]),
]

const escapeXml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;')

const endpoint = `https://${speechRegion}.tts.speech.microsoft.com/cognitiveservices/v1`
fs.mkdirSync(outputDirectory, { recursive: true })

for (const phrase of phrases) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': speechKey,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-24khz-160kbitrate-mono-mp3',
      'User-Agent': 'FindNotRelated-speech-generator',
    },
    body: `<speak version="1.0" xml:lang="uk-UA"><voice name="${speechVoice}">${escapeXml(phrase.text)}</voice></speak>`,
  })

  if (!response.ok) {
    const details = await response.text()
    throw new Error(`Azure Speech failed for ${phrase.fileName}: ${response.status} ${details}`)
  }

  const audio = Buffer.from(await response.arrayBuffer())
  fs.writeFileSync(path.join(outputDirectory, phrase.fileName), audio)
  console.log(`Generated ${phrase.fileName}`)
}

console.log(`Generated ${phrases.length} audio files in ${outputDirectory}`)
