import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { loadData, subjects, type Note } from '../../store'

export const Route = createFileRoute('/student/notes/$subject')({
  component: NotesPage,
})

function NotesPage() {
  const { subject } = Route.useParams()
  const subjectInfo = subjects.find(s => s.id === subject)
  const [notes, setNotes] = useState<Note[]>([])
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    const data = loadData()
    setNotes(data.notes.filter(n => n.subject === subject))
  }, [subject])

  if (!subjectInfo) {
    return <div className="text-center py-20 text-gray-500">المادة غير موجودة</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className={`${subjectInfo.cardClass} text-white py-10 px-4 text-center`}>
        <Link to="/student" className="inline-block bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl font-bold mb-4 text-sm">
          ← العودة
        </Link>
        <div className="text-5xl mb-3">{subjectInfo.icon}</div>
        <h1 className="text-2xl font-black mb-1">{subjectInfo.name}</h1>
        <p className="opacity-80">الملاحظات والمواد الدراسية</p>
      </div>

      <div className="max-w-3xl mx-auto p-4 py-6">
        {/* Quick Actions */}
        <div className="flex gap-3 mb-6">
          <Link
            to="/student/quiz/$subject"
            params={{ subject }}
            className={`flex-1 ${subjectInfo.cardClass} text-white py-3 rounded-2xl font-black text-center hover:opacity-90`}
          >
            🎯 ابدأ الاختبار
          </Link>
        </div>

        {/* Notes */}
        {notes.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 shadow text-center text-gray-400">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-xl font-bold">لا توجد ملاحظات بعد</p>
            <p className="text-sm mt-2">يمكن للمشرف إضافة ملاحظات من لوحة الإدارة</p>
          </div>
        ) : (
          <div className="space-y-4">
            {notes.map((note, i) => (
              <div
                key={note.id}
                className="bg-white rounded-3xl shadow-md overflow-hidden fade-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Note Header */}
                <div
                  className="p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => setExpanded(expanded === note.id ? null : note.id)}
                >
                  <div className="flex-1">
                    <h3 className="font-black text-gray-800 text-lg">{note.title}</h3>
                    {note.lectureLink && (
                      <a
                        href={note.lectureLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="text-blue-500 text-sm hover:underline flex items-center gap-1 mt-1"
                      >
                        🔗 رابط المحاضرة
                      </a>
                    )}
                  </div>
                  <span className="text-2xl text-gray-400 mr-3">
                    {expanded === note.id ? '▲' : '▼'}
                  </span>
                </div>

                {/* Note Content */}
                {expanded === note.id && (
                  <div className="px-5 pb-5 border-t border-gray-100 fade-in">
                    <div className="mt-4 text-gray-700 leading-relaxed whitespace-pre-line">
                      {note.content.split('\n').map((line, j) => {
                        if (line.startsWith('**') && line.endsWith('**')) {
                          return <p key={j} className="font-black text-gray-900 mt-3 mb-1">{line.replace(/\*\*/g, '')}</p>
                        }
                        if (line.startsWith('- ')) {
                          return <p key={j} className="mr-4 text-gray-600">• {line.slice(2)}</p>
                        }
                        if (/^\d+\./.test(line)) {
                          return <p key={j} className="mr-4 text-gray-600">{line}</p>
                        }
                        return <p key={j} className="text-gray-600">{line}</p>
                      })}
                    </div>
                    {note.lectureLink && (
                      <a
                        href={note.lectureLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-4 inline-flex items-center gap-2 ${subjectInfo.cardClass} text-white px-6 py-3 rounded-xl font-bold hover:opacity-90`}
                      >
                        🎬 مشاهدة المحاضرة
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Telegram Support */}
        <div className="mt-8 telegram-banner text-white rounded-3xl p-6 text-center">
          <div className="text-4xl mb-2">✈️</div>
          <h3 className="text-xl font-black mb-2">هل تحتاج مساعدة؟</h3>
          <p className="opacity-90 mb-4">تواصل معنا عبر تيليجرام للحصول على الدعم والمساعدة</p>
          <a
            href="https://t.me/kbgenius_support"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-blue-600 font-black px-8 py-3 rounded-xl hover:bg-gray-100"
          >
            تواصل معنا →
          </a>
        </div>
      </div>
    </div>
  )
}
