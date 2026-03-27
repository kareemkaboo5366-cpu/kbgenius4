import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import {
  loadData,
  saveData,
  subjects,
  generateId,
  type AppData,
  type Question,
  type Note,
  type MultipleChoiceQuestion,
  type TrueFalseQuestion,
  type MatchingQuestion,
} from '../store'

export const Route = createFileRoute('/admin')({
  component: AdminPage,
})

const ADMIN_PASSWORD = 'kbgenius2024'

type AdminView = 'questions' | 'notes'

function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [data, setData] = useState<AppData>({ questions: [], notes: [] })
  const [view, setView] = useState<AdminView>('questions')
  const [selectedSubject, setSelectedSubject] = useState('international')
  const [showQuestionForm, setShowQuestionForm] = useState(false)
  const [showNoteForm, setShowNoteForm] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null)
  const [editingNote, setEditingNote] = useState<Note | null>(null)

  useEffect(() => {
    if (authenticated) {
      setData(loadData())
    }
  }, [authenticated])

  function handleLogin() {
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true)
      setError('')
    } else {
      setError('كلمة المرور غير صحيحة')
    }
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-md w-full text-center fade-in">
          <div className="text-5xl mb-4">🔐</div>
          <h1 className="text-2xl font-black text-gray-800 mb-2">لوحة الإدارة</h1>
          <p className="text-gray-500 mb-6">أدخل كلمة المرور للوصول</p>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            placeholder="كلمة المرور..."
            className="w-full border-2 border-gray-200 rounded-xl p-3 text-right mb-4 focus:outline-none focus:border-purple-400 text-lg"
          />
          {error && <p className="text-red-500 mb-4 font-semibold">{error}</p>}
          <button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-black text-lg hover:opacity-90 transition-opacity"
          >
            دخول
          </button>
          <Link to="/" className="block mt-4 text-gray-400 hover:text-gray-600 text-sm">
            ← العودة للرئيسية
          </Link>
        </div>
      </div>
    )
  }

  const filteredQuestions = data.questions.filter(q => q.subject === selectedSubject)
  const filteredNotes = data.notes.filter(n => n.subject === selectedSubject)

  function deleteQuestion(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا السؤال؟')) return
    const newData = { ...data, questions: data.questions.filter(q => q.id !== id) }
    setData(newData)
    saveData(newData)
  }

  function deleteNote(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذه الملاحظة؟')) return
    const newData = { ...data, notes: data.notes.filter(n => n.id !== id) }
    setData(newData)
    saveData(newData)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="gradient-bg text-white py-6 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl font-bold transition-colors text-sm">
            ← الرئيسية
          </Link>
          <div className="text-center">
            <h1 className="text-2xl font-black">⚙️ لوحة الإدارة</h1>
            <p className="text-sm opacity-80">KB Genius</p>
          </div>
          <button
            onClick={() => setAuthenticated(false)}
            className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl font-bold transition-colors text-sm"
          >
            خروج
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* View Toggle */}
        <div className="flex gap-2 my-6 bg-white rounded-2xl p-1 shadow w-fit mx-auto">
          <button
            onClick={() => setView('questions')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${view === 'questions' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            📝 الأسئلة
          </button>
          <button
            onClick={() => setView('notes')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${view === 'notes' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            📒 الملاحظات
          </button>
        </div>

        {/* Subject Filter */}
        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          {subjects.map(s => (
            <button
              key={s.id}
              onClick={() => setSelectedSubject(s.id)}
              className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${selectedSubject === s.id ? `${s.cardClass} text-white shadow-lg` : 'bg-white text-gray-600 hover:bg-gray-100 shadow'}`}
            >
              {s.icon} {s.name}
            </button>
          ))}
        </div>

        {/* Questions View */}
        {view === 'questions' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-black text-gray-700">
                أسئلة {subjects.find(s => s.id === selectedSubject)?.name}
                <span className="mr-2 text-sm font-normal text-gray-400">({filteredQuestions.length} سؤال)</span>
              </h2>
              <button
                onClick={() => { setEditingQuestion(null); setShowQuestionForm(true) }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-2 rounded-xl font-bold hover:opacity-90 transition-opacity"
              >
                + إضافة سؤال
              </button>
            </div>

            {showQuestionForm && (
              <QuestionForm
                subject={selectedSubject}
                question={editingQuestion}
                onSave={(q) => {
                  let newData: AppData
                  if (editingQuestion) {
                    newData = { ...data, questions: data.questions.map(x => x.id === q.id ? q : x) }
                  } else {
                    newData = { ...data, questions: [...data.questions, q] }
                  }
                  setData(newData)
                  saveData(newData)
                  setShowQuestionForm(false)
                  setEditingQuestion(null)
                }}
                onCancel={() => { setShowQuestionForm(false); setEditingQuestion(null) }}
              />
            )}

            <div className="space-y-3">
              {filteredQuestions.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <div className="text-5xl mb-3">📭</div>
                  <p className="text-lg">لا توجد أسئلة لهذه المادة بعد</p>
                </div>
              )}
              {filteredQuestions.map(q => (
                <div key={q.id} className="bg-white rounded-2xl p-4 shadow flex items-start gap-4">
                  <div className="flex-1">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${q.type === 'multiple-choice' ? 'bg-purple-100 text-purple-700' : q.type === 'true-false' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                      {q.type === 'multiple-choice' ? 'اختيار متعدد' : q.type === 'true-false' ? 'صح أم خطأ' : 'مطابقة'}
                    </span>
                    <p className="font-bold text-gray-800 mt-2">{q.question}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setEditingQuestion(q); setShowQuestionForm(true) }}
                      className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg font-bold text-sm hover:bg-blue-200"
                    >
                      تعديل
                    </button>
                    <button
                      onClick={() => deleteQuestion(q.id)}
                      className="bg-red-100 text-red-700 px-3 py-1 rounded-lg font-bold text-sm hover:bg-red-200"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notes View */}
        {view === 'notes' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-black text-gray-700">
                ملاحظات {subjects.find(s => s.id === selectedSubject)?.name}
                <span className="mr-2 text-sm font-normal text-gray-400">({filteredNotes.length} ملاحظة)</span>
              </h2>
              <button
                onClick={() => { setEditingNote(null); setShowNoteForm(true) }}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-5 py-2 rounded-xl font-bold hover:opacity-90 transition-opacity"
              >
                + إضافة ملاحظة
              </button>
            </div>

            {showNoteForm && (
              <NoteForm
                subject={selectedSubject}
                note={editingNote}
                onSave={(n) => {
                  let newData: AppData
                  if (editingNote) {
                    newData = { ...data, notes: data.notes.map(x => x.id === n.id ? n : x) }
                  } else {
                    newData = { ...data, notes: [...data.notes, n] }
                  }
                  setData(newData)
                  saveData(newData)
                  setShowNoteForm(false)
                  setEditingNote(null)
                }}
                onCancel={() => { setShowNoteForm(false); setEditingNote(null) }}
              />
            )}

            <div className="space-y-3">
              {filteredNotes.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <div className="text-5xl mb-3">📭</div>
                  <p className="text-lg">لا توجد ملاحظات لهذه المادة بعد</p>
                </div>
              )}
              {filteredNotes.map(n => (
                <div key={n.id} className="bg-white rounded-2xl p-4 shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-black text-gray-800 text-lg">{n.title}</h3>
                      {n.lectureLink && (
                        <a href={n.lectureLink} target="_blank" rel="noopener noreferrer" className="text-blue-500 text-sm hover:underline">
                          🔗 رابط المحاضرة
                        </a>
                      )}
                      <p className="text-gray-500 text-sm mt-2 line-clamp-2 whitespace-pre-line">{n.content.slice(0, 100)}...</p>
                    </div>
                    <div className="flex gap-2 mr-4">
                      <button
                        onClick={() => { setEditingNote(n); setShowNoteForm(true) }}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg font-bold text-sm hover:bg-blue-200"
                      >
                        تعديل
                      </button>
                      <button
                        onClick={() => deleteNote(n.id)}
                        className="bg-red-100 text-red-700 px-3 py-1 rounded-lg font-bold text-sm hover:bg-red-200"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Question Form Component
function QuestionForm({
  subject,
  question,
  onSave,
  onCancel,
}: {
  subject: string
  question: Question | null
  onSave: (q: Question) => void
  onCancel: () => void
}) {
  const [type, setType] = useState<Question['type']>(question?.type ?? 'multiple-choice')
  const [text, setText] = useState(question?.question ?? '')
  const [explanation, setExplanation] = useState(question?.explanation ?? '')

  // Multiple choice
  const [options, setOptions] = useState<string[]>(
    question?.type === 'multiple-choice' ? (question as MultipleChoiceQuestion).options : ['', '', '', '']
  )
  const [correctMC, setCorrectMC] = useState<number>(
    question?.type === 'multiple-choice' ? (question as MultipleChoiceQuestion).correctAnswer : 0
  )

  // True/False
  const [correctTF, setCorrectTF] = useState<boolean>(
    question?.type === 'true-false' ? (question as TrueFalseQuestion).correctAnswer : true
  )

  // Matching
  const [pairs, setPairs] = useState<{ left: string; right: string }[]>(
    question?.type === 'matching' ? (question as MatchingQuestion).pairs : [{ left: '', right: '' }, { left: '', right: '' }]
  )

  function handleSave() {
    if (!text.trim()) return alert('أدخل نص السؤال')
    const base = { id: question?.id ?? generateId(), subject, question: text, explanation }

    if (type === 'multiple-choice') {
      if (options.some(o => !o.trim())) return alert('أكمل جميع الخيارات')
      onSave({ ...base, type, options, correctAnswer: correctMC } as MultipleChoiceQuestion)
    } else if (type === 'true-false') {
      onSave({ ...base, type, correctAnswer: correctTF } as TrueFalseQuestion)
    } else {
      if (pairs.some(p => !p.left.trim() || !p.right.trim())) return alert('أكمل جميع أزواج المطابقة')
      onSave({ ...base, type, pairs } as MatchingQuestion)
    }
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg mb-6 border-2 border-purple-200 fade-in">
      <h3 className="font-black text-xl text-gray-800 mb-4">
        {question ? '✏️ تعديل السؤال' : '➕ إضافة سؤال جديد'}
      </h3>

      {/* Question Type */}
      <div className="flex gap-2 mb-4">
        {(['multiple-choice', 'true-false', 'matching'] as const).map(t => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${type === t ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {t === 'multiple-choice' ? 'اختيار متعدد' : t === 'true-false' ? 'صح أم خطأ' : 'مطابقة'}
          </button>
        ))}
      </div>

      {/* Question Text */}
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="نص السؤال..."
        rows={2}
        className="w-full border-2 border-gray-200 rounded-xl p-3 text-right mb-4 focus:outline-none focus:border-purple-400 resize-none"
      />

      {/* Multiple Choice Options */}
      {type === 'multiple-choice' && (
        <div className="space-y-2 mb-4">
          <p className="font-bold text-gray-700">الخيارات (انقر على زر الاختيار للإجابة الصحيحة):</p>
          {options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="radio"
                name="correct"
                checked={correctMC === i}
                onChange={() => setCorrectMC(i)}
                className="w-5 h-5 accent-purple-600"
              />
              <input
                value={opt}
                onChange={e => { const o = [...options]; o[i] = e.target.value; setOptions(o) }}
                placeholder={`الخيار ${i + 1}`}
                className="flex-1 border-2 border-gray-200 rounded-xl p-2 text-right focus:outline-none focus:border-purple-400"
              />
            </div>
          ))}
          <button
            onClick={() => setOptions([...options, ''])}
            className="text-purple-600 font-bold text-sm hover:underline"
          >
            + إضافة خيار
          </button>
        </div>
      )}

      {/* True/False */}
      {type === 'true-false' && (
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setCorrectTF(true)}
            className={`flex-1 py-3 rounded-xl font-black text-lg transition-all ${correctTF ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-500'}`}
          >
            ✓ صح
          </button>
          <button
            onClick={() => setCorrectTF(false)}
            className={`flex-1 py-3 rounded-xl font-black text-lg transition-all ${!correctTF ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-500'}`}
          >
            ✗ خطأ
          </button>
        </div>
      )}

      {/* Matching */}
      {type === 'matching' && (
        <div className="space-y-2 mb-4">
          <p className="font-bold text-gray-700">أزواج المطابقة:</p>
          {pairs.map((pair, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input
                value={pair.left}
                onChange={e => { const p = [...pairs]; p[i] = { ...p[i], left: e.target.value }; setPairs(p) }}
                placeholder="العمود الأيمن"
                className="flex-1 border-2 border-gray-200 rounded-xl p-2 text-right focus:outline-none focus:border-purple-400"
              />
              <span className="text-gray-400">↔</span>
              <input
                value={pair.right}
                onChange={e => { const p = [...pairs]; p[i] = { ...p[i], right: e.target.value }; setPairs(p) }}
                placeholder="العمود الأيسر"
                className="flex-1 border-2 border-gray-200 rounded-xl p-2 text-right focus:outline-none focus:border-purple-400"
              />
              {pairs.length > 2 && (
                <button onClick={() => setPairs(pairs.filter((_, j) => j !== i))} className="text-red-400 hover:text-red-600 font-bold">✕</button>
              )}
            </div>
          ))}
          <button
            onClick={() => setPairs([...pairs, { left: '', right: '' }])}
            className="text-purple-600 font-bold text-sm hover:underline"
          >
            + إضافة زوج
          </button>
        </div>
      )}

      {/* Explanation */}
      <textarea
        value={explanation}
        onChange={e => setExplanation(e.target.value)}
        placeholder="شرح الإجابة (اختياري)..."
        rows={2}
        className="w-full border-2 border-gray-200 rounded-xl p-3 text-right mb-4 focus:outline-none focus:border-purple-400 resize-none"
      />

      <div className="flex gap-3">
        <button onClick={handleSave} className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-black hover:opacity-90">
          💾 حفظ
        </button>
        <button onClick={onCancel} className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-black hover:bg-gray-200">
          إلغاء
        </button>
      </div>
    </div>
  )
}

// Note Form Component
function NoteForm({
  subject,
  note,
  onSave,
  onCancel,
}: {
  subject: string
  note: Note | null
  onSave: (n: Note) => void
  onCancel: () => void
}) {
  const [title, setTitle] = useState(note?.title ?? '')
  const [content, setContent] = useState(note?.content ?? '')
  const [lectureLink, setLectureLink] = useState(note?.lectureLink ?? '')

  function handleSave() {
    if (!title.trim()) return alert('أدخل عنوان الملاحظة')
    if (!content.trim()) return alert('أدخل محتوى الملاحظة')
    onSave({
      id: note?.id ?? generateId(),
      subject,
      title,
      content,
      lectureLink: lectureLink || undefined,
      createdAt: note?.createdAt ?? new Date().toISOString(),
    })
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg mb-6 border-2 border-blue-200 fade-in">
      <h3 className="font-black text-xl text-gray-800 mb-4">
        {note ? '✏️ تعديل الملاحظة' : '➕ إضافة ملاحظة جديدة'}
      </h3>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="عنوان الملاحظة..."
        className="w-full border-2 border-gray-200 rounded-xl p-3 text-right mb-3 focus:outline-none focus:border-blue-400"
      />

      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="محتوى الملاحظة..."
        rows={5}
        className="w-full border-2 border-gray-200 rounded-xl p-3 text-right mb-3 focus:outline-none focus:border-blue-400 resize-none"
      />

      <input
        value={lectureLink}
        onChange={e => setLectureLink(e.target.value)}
        placeholder="رابط المحاضرة (اختياري)..."
        className="w-full border-2 border-gray-200 rounded-xl p-3 text-right mb-4 focus:outline-none focus:border-blue-400"
        dir="ltr"
      />

      <div className="flex gap-3">
        <button onClick={handleSave} className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-xl font-black hover:opacity-90">
          💾 حفظ
        </button>
        <button onClick={onCancel} className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-black hover:bg-gray-200">
          إلغاء
        </button>
      </div>
    </div>
  )
}
