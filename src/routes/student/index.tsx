import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { loadData, subjects, type AppData } from '../../store'

export const Route = createFileRoute('/student/')({
  component: StudentPage,
})

function StudentPage() {
  const [data, setData] = useState<AppData>({ questions: [], notes: [] })

  useEffect(() => {
    setData(loadData())
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="gradient-bg text-white py-8 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="inline-block bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl font-bold transition-colors text-sm mb-4">
            ← الرئيسية
          </Link>
          <h1 className="text-3xl font-black mb-2">📚 وضع الطالب</h1>
          <p className="opacity-80">اختر مادة للبدء</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, i) => {
            const qCount = data.questions.filter(q => q.subject === subject.id).length
            const nCount = data.notes.filter(n => n.subject === subject.id).length
            return (
              <div
                key={subject.id}
                className={`${subject.cardClass} text-white rounded-3xl p-6 card-hover fade-in`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-4xl mb-3">{subject.icon}</div>
                <h2 className="text-xl font-black mb-4 leading-tight">{subject.name}</h2>
                <div className="flex gap-2 text-sm mb-5">
                  <span className="bg-white/20 rounded-full px-3 py-1">{qCount} سؤال</span>
                  <span className="bg-white/20 rounded-full px-3 py-1">{nCount} ملاحظة</span>
                </div>
                <div className="flex flex-col gap-2">
                  <Link
                    to="/student/quiz/$subject"
                    params={{ subject: subject.id }}
                    className="bg-white text-gray-800 font-black py-2 px-4 rounded-xl text-center hover:bg-gray-100 transition-colors text-sm"
                  >
                    🎯 ابدأ الاختبار
                  </Link>
                  <Link
                    to="/student/notes/$subject"
                    params={{ subject: subject.id }}
                    className="bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-4 rounded-xl text-center transition-colors text-sm"
                  >
                    📒 الملاحظات
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        {/* Tips Banner */}
        <div className="mt-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl p-6 text-white text-center">
          <div className="text-4xl mb-2">💡</div>
          <h3 className="text-xl font-black mb-2">نصيحة اليوم</h3>
          <p className="opacity-90">راجع الملاحظات قبل الاختبار وركز على فهم المفاهيم الأساسية لكل مادة!</p>
        </div>

        {/* Telegram & WhatsApp */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="https://wa.me/966500000000"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-banner text-white rounded-2xl p-4 flex items-center gap-3 hover:opacity-90 transition-opacity"
          >
            <span className="text-3xl">📱</span>
            <div>
              <p className="font-black">واتساب المجموعة</p>
              <p className="text-sm opacity-80">للنقاش وتبادل المعلومات</p>
            </div>
          </a>
          <a
            href="https://t.me/kbgenius"
            target="_blank"
            rel="noopener noreferrer"
            className="telegram-banner text-white rounded-2xl p-4 flex items-center gap-3 hover:opacity-90 transition-opacity"
          >
            <span className="text-3xl">✈️</span>
            <div>
              <p className="font-black">تيليجرام</p>
              <p className="text-sm opacity-80">للإشعارات والمستجدات</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}
