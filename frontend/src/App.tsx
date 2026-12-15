import { useEffect, useState } from 'react'
import { gameTasks, type Difficulty, type GameItem, type GameTask } from './content/tasks'
import packageJson from '../package.json'
import './App.css'

type Screen = 'home' | 'game' | 'result'
type Feedback = { kind: 'correct' | 'wrong'; message: string }
type Suggestion = { difficulty: Difficulty; direction: 'up' | 'down' }
type GameRound = { task: GameTask; items: GameItem[] }

const SESSION_LENGTH = 10
const difficultyNames: Record<Difficulty, string> = {
  1: 'Легко',
  2: 'Середньо',
  3: 'Складно',
}

function shuffle<T>(values: readonly T[]): T[] {
  const result = [...values]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }
  return result
}

function speak(text: string, enabled: boolean) {
  if (!enabled || !('speechSynthesis' in window)) return

  const synthesis = window.speechSynthesis
  const play = () => {
    const voices = synthesis.getVoices()
    const voice = voices.find(({ lang }) => lang.toLowerCase().startsWith('uk'))
      ?? voices.find(({ lang }) => lang.toLowerCase().startsWith('ru'))
      ?? voices[0]
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = voice?.lang ?? 'ru-RU'
    if (voice) utterance.voice = voice
    utterance.rate = 0.9
    utterance.volume = 1
    synthesis.cancel()
    synthesis.resume()
    window.setTimeout(() => synthesis.speak(utterance), 50)
  }

  if (synthesis.getVoices().length === 0) {
    let retried = false
    const retry = () => {
      if (retried) return
      retried = true
      synthesis.removeEventListener('voiceschanged', retry)
      play()
    }
    synthesis.addEventListener('voiceschanged', retry)
    window.setTimeout(retry, 700)
    return
  }

  play()
}

function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [difficulty, setDifficulty] = useState<Difficulty>(1)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [rounds, setRounds] = useState<GameRound[]>([])
  const [roundIndex, setRoundIndex] = useState(0)
  const [selectedWrongId, setSelectedWrongId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [roundHadMistake, setRoundHadMistake] = useState(false)
  const [consecutiveMisses, setConsecutiveMisses] = useState(0)
  const [recentResults, setRecentResults] = useState<boolean[]>([])
  const [firstTryScore, setFirstTryScore] = useState(0)
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null)
  const [showSuggestion, setShowSuggestion] = useState(false)

  const currentRound = rounds[roundIndex]
  const currentTask = currentRound?.task

  useEffect(() => {
    if (screen === 'game' && currentTask) speak(currentTask.question, soundEnabled)
  }, [currentTask, screen, soundEnabled])

  useEffect(() => {
    if (!soundEnabled && 'speechSynthesis' in window) window.speechSynthesis.cancel()
  }, [soundEnabled])

  const startGame = (level: Difficulty = difficulty) => {
    const availableTasks = shuffle(gameTasks.filter((task) => task.difficulty === level))
      .slice(0, SESSION_LENGTH)
      .map((task) => ({ task, items: shuffle(task.items) }))
    setDifficulty(level)
    setRounds(availableTasks)
    setRoundIndex(0)
    setFeedback(null)
    setSelectedWrongId(null)
    setFirstTryScore(0)
    setRecentResults([])
    setConsecutiveMisses(0)
    setRoundHadMistake(false)
    setSuggestion(null)
    setShowSuggestion(false)
    setScreen('game')
  }

  const chooseItem = (selectedId: string) => {
    if (!currentTask || feedback?.kind === 'correct') return
    const isCorrect = selectedId === currentTask.oddItemId

    if (!isCorrect) {
      const misses = consecutiveMisses + 1
      setConsecutiveMisses(misses)
      setRoundHadMistake(true)
      setSelectedWrongId(selectedId)
      setFeedback({ kind: 'wrong', message: 'Майже! Спробуй ще раз.' })
      if (misses >= 3 && difficulty > 1) {
        setSuggestion({ difficulty: (difficulty - 1) as Difficulty, direction: 'down' })
      }
      speak('Майже! Спробуй ще раз.', soundEnabled)
      return
    }

    const solvedOnFirstTry = !roundHadMistake
    const nextResults = [...recentResults, solvedOnFirstTry].slice(-5)
    setFirstTryScore((score) => score + (solvedOnFirstTry ? 1 : 0))
    setRecentResults(nextResults)
    setConsecutiveMisses(0)
    setFeedback({ kind: 'correct', message: currentTask.explanation })
    speak(`Правильно! ${currentTask.explanation}`, soundEnabled)

    if (!suggestion && nextResults.length === 5 && nextResults.filter(Boolean).length >= 4 && difficulty < 3) {
      setSuggestion({ difficulty: (difficulty + 1) as Difficulty, direction: 'up' })
    }
  }

  const continueAfterSuggestion = (changeDifficulty: boolean) => {
    if (changeDifficulty && suggestion) {
      const remainingRounds = rounds.length - roundIndex - 1
      const replacementTasks = shuffle(
        gameTasks.filter((task) => task.difficulty === suggestion.difficulty),
      ).slice(0, remainingRounds).map((task) => ({ task, items: shuffle(task.items) }))
      setRounds((current) => [...current.slice(0, roundIndex + 1), ...replacementTasks])
      setDifficulty(suggestion.difficulty)
    }
    setShowSuggestion(false)
    setSuggestion(null)
    setFeedback(null)
    setSelectedWrongId(null)
    setRoundHadMistake(false)
    setRoundIndex((index) => index + 1)
  }

  const continueToNextRound = () => {
    if (roundIndex + 1 >= rounds.length) {
      setScreen('result')
    } else if (suggestion) {
      setShowSuggestion(true)
    } else {
      setFeedback(null)
      setSelectedWrongId(null)
      setRoundHadMistake(false)
      setRoundIndex((index) => index + 1)
    }
  }

  const goHome = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    setScreen('home')
    setShowSuggestion(false)
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); goHome() }} aria-label="На головну">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>Знайди зайве</span>
        </a>
        <button
          className="sound-toggle"
          type="button"
          onClick={() => setSoundEnabled((enabled) => !enabled)}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Вимкнути звук' : 'Увімкнути звук'}
        >
          <span aria-hidden="true">{soundEnabled ? '🔊' : '🔇'}</span>
          <span className="sound-label">Звук {soundEnabled ? 'увімкнено' : 'вимкнено'}</span>
        </button>
      </header>

      {screen === 'home' && (
        <section className="home-screen" id="home">
          <div className="welcome-art" aria-hidden="true">
            <span className="art-sparkle sparkle-one">✦</span>
            <span className="art-sparkle sparkle-two">✦</span>
            <span className="welcome-emoji">🦊</span>
            <span className="art-dot dot-one" />
            <span className="art-dot dot-two" />
          </div>
          <p className="eyebrow">Граємо та пізнаємо світ</p>
          <h1>Знайди зайве!</h1>
          <p className="home-copy">Подивись на картинки й обери ту, що не підходить до решти.</p>

          <div className="difficulty-picker" aria-label="Обери рівень складності">
            {([1, 2, 3] as const).map((level) => (
              <button
                className={`difficulty-card ${difficulty === level ? 'selected' : ''}`}
                key={level}
                type="button"
                aria-pressed={difficulty === level}
                onClick={() => setDifficulty(level)}
              >
                <span className="difficulty-number">{level}</span>
                <span className="difficulty-name">{difficultyNames[level]}</span>
                <span className="difficulty-age">{level === 1 ? '3–4 роки' : level === 2 ? '4–5 років' : '5–6 років'}</span>
              </button>
            ))}
          </div>

          <button className="primary-button start-button" type="button" onClick={() => startGame()}>
            Почати гру <span aria-hidden="true">→</span>
          </button>
          <p className="home-note">10 веселих завдань · Можна спробувати ще раз</p>
        </section>
      )}

      {screen === 'game' && currentTask && (
        <section className="game-screen" aria-label="Ігровий екран">
          <div className="game-toolbar">
            <button className="back-button" type="button" onClick={goHome} aria-label="На головну">←</button>
            <span className="level-pill">{difficultyNames[difficulty]}</span>
            <span className="round-count">Завдання {roundIndex + 1} з {rounds.length}</span>
          </div>
          <div className="progress-track" role="progressbar" aria-label="Прогрес гри" aria-valuemin={0} aria-valuemax={rounds.length} aria-valuenow={roundIndex + 1}>
            <span style={{ width: `${((roundIndex + 1) / rounds.length) * 100}%` }} />
          </div>

          <div className="question-heading">
            <div>
              <p className="eyebrow">Подивись уважно</p>
              <h1>{currentTask.question}</h1>
            </div>
            <button className="repeat-button" type="button" onClick={() => speak(currentTask.question, soundEnabled)} aria-label="Повторити запитання">
              <span aria-hidden="true">🔈</span>
            </button>
          </div>

          <div className="item-grid" aria-label="Обери зайву картинку">
            {currentRound?.items.map((item) => {
              const isSelectedWrong = feedback?.kind === 'wrong' && item.id === selectedWrongId
              const isCorrectAnswer = feedback?.kind === 'correct' && item.id === currentTask.oddItemId
              return (
                <button
                  className={`item-card ${isSelectedWrong ? 'wrong-answer' : ''} ${isCorrectAnswer ? 'correct-answer' : ''}`}
                  key={item.id}
                  type="button"
                  onClick={() => chooseItem(item.id)}
                  disabled={feedback?.kind === 'correct'}
                  aria-label={`Обрати: ${item.label}`}
                >
                  <span className="item-emoji" role="img" aria-label={item.label}>{item.emoji}</span>
                </button>
              )
            })}
          </div>

          <div className={`feedback-area ${feedback ? `feedback-${feedback.kind}` : ''}`} aria-live="polite" role="status">
            {feedback ? (
              <>
                <span className="feedback-icon" aria-hidden="true">{feedback.kind === 'correct' ? '🌟' : '💛'}</span>
                <span>{feedback.message}</span>
              </>
            ) : <span>Торкнись картинки, яка не підходить</span>}
          </div>
          {feedback?.kind === 'correct' && !showSuggestion && (
            <button className="primary-button next-button" type="button" onClick={continueToNextRound}>
              Далі <span aria-hidden="true">→</span>
            </button>
          )}
          <p className="gentle-reminder">Тут можна помилятися — спробуй ще раз 😊</p>

          {showSuggestion && suggestion && (
            <div className="dialog-backdrop">
              <section className="suggestion-dialog" role="dialog" aria-modal="true" aria-labelledby="suggestion-title">
                <span className="dialog-emoji" aria-hidden="true">{suggestion.direction === 'up' ? '🚀' : '🌱'}</span>
                <h2 id="suggestion-title">{suggestion.direction === 'up' ? 'Спробуємо складніше?' : 'Спробуємо простіше?'}</h2>
                <p>{suggestion.direction === 'up' ? 'У тебе чудово виходить! Нові завдання будуть трішки складніші.' : 'Нічого страшного! З простішими завданнями буде легше.'}</p>
                <button className="primary-button" type="button" onClick={() => continueAfterSuggestion(true)}>
                  Так, давай · {difficultyNames[suggestion.difficulty]}
                </button>
                <button className="text-button" type="button" onClick={() => continueAfterSuggestion(false)}>Залишити цей рівень</button>
              </section>
            </div>
          )}
        </section>
      )}

      {screen === 'result' && (
        <section className="result-screen">
          <div className="result-badge" aria-hidden="true">🎉</div>
          <p className="eyebrow">Чудова робота!</p>
          <h1>Ти пройшов гру!</h1>
          <p className="result-copy">Усі {rounds.length} завдань позаду. Дякуємо, що грав разом із нами!</p>
          <div className="score-card">
            <span className="star-row" aria-label={`${firstTryScore} зірок із 10`}>
              {Array.from({ length: 5 }, (_, index) => <span key={index}>{firstTryScore >= (index + 1) * 2 ? '⭐' : '☆'}</span>)}
            </span>
            <strong>{firstTryScore} з 10</strong>
            <span>з першої спроби</span>
          </div>
          <button className="primary-button result-primary" type="button" onClick={() => startGame()}>
            Грати ще <span aria-hidden="true">↻</span>
          </button>
          <button className="text-button" type="button" onClick={goHome}>На головну</button>
        </section>
      )}

      <footer className="footer-note">
        <span>З любов’ю до маленьких дослідників <span aria-hidden="true">♥</span></span>
        <span className="app-version">Версія {packageJson.version}</span>
      </footer>
    </main>
  )
}

export default App
