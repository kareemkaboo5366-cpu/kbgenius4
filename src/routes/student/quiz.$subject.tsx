import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { loadData, subjects, type Question, type MultipleChoiceQuestion, type TrueFalseQuestion, type MatchingQuestion } from '../../store'

export const Route = createFileRoute('/student/quiz/$subject')({
  component: QuizPage,
})

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

type QuizState = 'idle' | 'running' | 'finished'

function QuizPage() {
  const { subject } = Route.useParams()
  const subjectInfo = subjects.find(s => s.id === subject)
  const [questions, setQuestions] = useState<Question[]>([])
  const [quizState, setQuizState] = useState<QuizState>('idle')
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<(number | boolean | Record<string, string>)[]>([])
  const [selected, setSelected] = useState<number | boolean | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({})

  useEffect(() => {
    const data = loadData()
    const subjectQs = data.questions.filter(q => q.subject === subject)
    setQuestions(shuffle(subjectQs))
  }, [subject])

  if (!subjectInfo) {
    return <div className="text-center py-20 text-gray-500">المادة غير موجودة</div>
  }

  const q = questions[current]

  function startQuiz() {
    setQuizState('running')
    setCurrent(0)
    setAnswers([])
    setSelected(null)
    setShowExplanation(false)
    setScore(0)
    setMatchAnswers({})
  }

  function isCorrect(question: Question, answer: number | boolean | Record<string, string>): boolean {
    if (question.type === 'multiple-choice') {
      return answer === (question as MultipleChoiceQuestion).correctAnswer
    }
    if (question.type === 'true-false') {
      return answer === (question as TrueFalseQuestion).correctAnswer
    }
    if (question.type === 'matching') {
      const q = question as MatchingQuestion
      const ans = answer as Record<string, string>
      return q.pairs.every(p => ans[p.left] === p.right)
    }
    return false
  }

  function handleAnswer(answer: number | boolean) {
    if (selected !== null) return
    setSelected(answer)
    setShowExplanation(true)
    if (isCorrect(q, answer)) setScore(s => s + 1)
    setAnswers(a => [...a, answer])
  }

  function handleMatchSubmit() {
    if (showExplanation) return
    setShowExplanation(true)
    if (isCorrect(q, matchAnswers)) setScore(s => s + 1)
    setAnswers(a => [...a, matchAnswers])
    setSelected(0) // mark as answered
  }

  function nextQuestion() {
    if (current + 1 >= questions.length) {
      setQuizState('finished')
    } else {
      setCurrent(c => c + 1)
      setSelected(null)
      setShowExplanation(false)
      setMatchAnswers({})
    }
  }

  const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0

  // Idle state
  if (quizState === 'idle') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className={`${subjectInfo.cardClass} text-white py-12 px-4 text-center`}>
          <Link to="/student" className="inline-block bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl font-bold mb-4 text-sm">
            ← العودة
          </Link>
          <div className="text-6xl mb-4">{subjectInfo.icon}</div>
          <h1 className="text-3xl font-black mb-2">{subjectInfo.name}</h1>
          <p className="opacity-80">{questions.length} سؤال متاح</p>
        </div>
        <div className="max-w-xl mx-auto p-6 text-center">
          {questions.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 shadow text-gray-400">
              <div className="text-5xl mb-4">📭</div>
              <p className="text-xl font-bold">لا توجد أسئلة لهذه المادة بعد</p>
              <p className="text-sm mt-2">يمكن للمشرف إضافة أسئلة من لوحة الإدارة</p>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 shadow-lg fade-in">
              <div className="text-5xl mb-4">🎯</div>
              <h2 className="text-2xl font-black text-gray-800 mb-3">مستعد للاختبار؟</h2>
              <p className="text-gray-500 mb-6">{questions.length} سؤال • اختيار متعدد وصح/خطأ ومطابقة</p>
              <button
                onClick={startQuiz}
                className={`w-full ${subjectInfo.cardClass} text-white py-4 rounded-2xl font-black text-xl hover:opacity-90 transition-opacity`}
              >
                ابدأ الاختبار ←
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Finished state
  if (quizState === 'finished') {
    const grade = percentage >= 90 ? { text: 'ممتاز! 🏆', color: 'text-yellow-600' }
      : percentage >= 75 ? { text: 'جيد جداً! 🌟', color: 'text-green-600' }
      : percentage >= 60 ? { text: 'جيد 👍', color: 'text-blue-600' }
      : { text: 'يحتاج مراجعة 📚', color: 'text-red-500' }

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-md w-full text-center fade-in">
          <div className="text-6xl mb-4">
            {percentage >= 75 ? '🎉' : percentage >= 50 ? '💪' : '📖'}
          </div>
          <h2 className="text-3xl font-black text-gray-800 mb-2">انتهى الاختبار!</h2>
          <p className={`text-2xl font-black mb-6 ${grade.color}`}>{grade.text}</p>

          <div className="bg-gray-50 rounded-2xl p-6 mb-6">
            <div className="text-5xl font-black text-gray-800 mb-1">{score}/{questions.length}</div>
            <div className="text-gray-500">إجاباتك الصحيحة</div>
            <div className="mt-4 bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${subjectInfo.cardClass}`}
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="text-2xl font-black mt-2 text-gray-700">{percentage}%</div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={startQuiz}
              className={`w-full ${subjectInfo.cardClass} text-white py-3 rounded-2xl font-black hover:opacity-90`}
            >
              🔄 إعادة الاختبار
            </button>
            <Link
              to="/student/notes/$subject"
              params={{ subject }}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-2xl font-black hover:bg-gray-200 block text-center"
            >
              📒 مراجعة الملاحظات
            </Link>
            <Link to="/student" className="text-gray-400 hover:text-gray-600 font-bold py-2">
              ← العودة لقائمة المواد
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Running state
  if (!q) return null

  const progress = ((current) / questions.length) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Progress Header */}
      <div className={`${subjectInfo.cardClass} text-white py-4 px-4`}>
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-2 text-sm font-bold">
            <span>سؤال {current + 1} من {questions.length}</span>
            <span>النتيجة: {score}</span>
          </div>
          <div className="bg-white/30 rounded-full h-2">
            <div className="bg-white rounded-full h-2 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-4 py-6">
        {/* Question Card */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-4 fade-in">
          <div className="flex items-center gap-2 mb-4">
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${q.type === 'multiple-choice' ? 'bg-purple-100 text-purple-700' : q.type === 'true-false' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
              {q.type === 'multiple-choice' ? 'اختيار متعدد' : q.type === 'true-false' ? 'صح أم خطأ' : 'مطابقة'}
            </span>
          </div>
          <h2 className="text-xl font-black text-gray-800 leading-relaxed">{q.question}</h2>
        </div>

        {/* Multiple Choice */}
        {q.type === 'multiple-choice' && (
          <div className="space-y-3">
            {(q as MultipleChoiceQuestion).options.map((opt, i) => {
              let cls = 'quiz-option bg-white shadow'
              if (showExplanation) {
                if (i === (q as MultipleChoiceQuestion).correctAnswer) cls += ' correct'
                else if (selected === i) cls += ' incorrect'
              } else if (selected === i) {
                cls += ' selected'
              }
              return (
                <div
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className={`${cls} rounded-2xl p-4 font-bold text-gray-800 cursor-pointer`}
                >
                  <span className="inline-block w-7 h-7 rounded-full bg-gray-100 text-center leading-7 text-sm font-black ml-2">
                    {String.fromCharCode(0x0041 + i)}
                  </span>
                  {opt}
                </div>
              )
            })}
          </div>
        )}

        {/* True/False */}
        {q.type === 'true-false' && (
          <div className="grid grid-cols-2 gap-4">
            {[true, false].map(val => {
              let cls = 'quiz-option bg-white shadow'
              if (showExplanation) {
                if (val === (q as TrueFalseQuestion).correctAnswer) cls += ' correct'
                else if (selected === val) cls += ' incorrect'
              } else if (selected === val) {
                cls += ' selected'
              }
              return (
                <div
                  key={String(val)}
                  onClick={() => handleAnswer(val)}
                  className={`${cls} rounded-2xl p-6 font-black text-2xl text-center text-gray-800`}
                >
                  {val ? '✓ صح' : '✗ خطأ'}
                </div>
              )
            })}
          </div>
        )}

        {/* Matching */}
        {q.type === 'matching' && (
          <div>
            <div className="space-y-3 mb-4">
              {(q as MatchingQuestion).pairs.map((pair, i) => {
                const shuffledRights = shuffle((q as MatchingQuestion).pairs.map(p => p.right))
                const isAnswered = showExplanation
                const isRightAnswer = matchAnswers[pair.left] === pair.right
                return (
                  <div key={i} className="bg-white rounded-2xl p-4 shadow flex items-center gap-3">
                    <span className={`flex-1 font-bold text-gray-800 ${isAnswered ? (isRightAnswer ? 'text-green-600' : 'text-red-500') : ''}`}>
                      {pair.left}
                    </span>
                    <span className="text-gray-300">↔</span>
                    {isAnswered ? (
                      <span className={`flex-1 font-bold ${isRightAnswer ? 'text-green-600' : 'text-red-500'}`}>
                        {matchAnswers[pair.left] || '—'} {isRightAnswer ? '✓' : `(الصحيح: ${pair.right})`}
                      </span>
                    ) : (
                      <select
                        value={matchAnswers[pair.left] ?? ''}
                        onChange={e => setMatchAnswers(m => ({ ...m, [pair.left]: e.target.value }))}
                        className="flex-1 border-2 border-gray-200 rounded-xl p-2 text-right focus:outline-none focus:border-purple-400"
                      >
                        <option value="">-- اختر --</option>
                        {shuffledRights.map((r, j) => <option key={j} value={r}>{r}</option>)}
                      </select>
                    )}
                  </div>
                )
              })}
            </div>
            {!showExplanation && (
              <button
                onClick={handleMatchSubmit}
                disabled={Object.keys(matchAnswers).length < (q as MatchingQuestion).pairs.length}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-2xl font-black disabled:opacity-50"
              >
                تأكيد الإجابة
              </button>
            )}
          </div>
        )}

        {/* Explanation */}
        {showExplanation && q.explanation && (
          <div className="mt-4 bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4 fade-in">
            <p className="font-black text-yellow-800 mb-1">💡 الشرح:</p>
            <p className="text-yellow-700">{q.explanation}</p>
          </div>
        )}

        {/* Next Button */}
        {showExplanation && (
          <button
            onClick={nextQuestion}
            className={`w-full mt-4 ${subjectInfo.cardClass} text-white py-4 rounded-2xl font-black text-lg hover:opacity-90 fade-in`}
          >
            {current + 1 >= questions.length ? '📊 عرض النتائج' : 'السؤال التالي →'}
          </button>
        )}
      </div>
    </div>
  )
}
