import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* WhatsApp Banner */}
      <div className="whatsapp-banner text-white text-center py-3 px-4">
        <a
          href="https://wa.me/966500000000"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 font-bold text-sm md:text-base hover:opacity-90 transition-opacity"
        >
          <span>📱</span>
          <span>انضم إلى مجموعتنا على واتساب للحصول على أحدث المواد والاختبارات!</span>
          <span>←</span>
        </a>
      </div>

      {/* Hero Section */}
      <div className="gradient-bg text-white py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto fade-in">
          <div className="text-7xl mb-6">🎓</div>
          <h1 className="text-5xl md:text-6xl font-black mb-4 drop-shadow-lg">KB Genius</h1>
          <p className="text-2xl font-semibold mb-2 opacity-90">منصة الاختبارات التفاعلية</p>
          <p className="text-lg opacity-80 max-w-2xl mx-auto leading-relaxed">
            منصة تعليمية متكاملة لطلاب الخدمة الاجتماعية — اختبارات، ملاحظات، ومواد دراسية في مكان واحد
          </p>
        </div>
      </div>

      {/* Main Options */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Student Mode */}
          <Link to="/student" className="block">
            <div className="bg-white rounded-3xl p-8 shadow-lg card-hover border-2 border-transparent hover:border-purple-300 text-center cursor-pointer">
              <div className="text-6xl mb-4">📚</div>
              <h2 className="text-2xl font-black text-gray-800 mb-3">وضع الطالب</h2>
              <p className="text-gray-500 leading-relaxed">
                تصفح المواد الدراسية، خذ الاختبارات التفاعلية، وراجع الملاحظات والروابط التعليمية
              </p>
              <div className="mt-6 inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full font-bold text-lg">
                ابدأ الآن ←
              </div>
            </div>
          </Link>

          {/* Admin Panel */}
          <Link to="/admin" className="block">
            <div className="bg-white rounded-3xl p-8 shadow-lg card-hover border-2 border-transparent hover:border-blue-300 text-center cursor-pointer">
              <div className="text-6xl mb-4">⚙️</div>
              <h2 className="text-2xl font-black text-gray-800 mb-3">لوحة الإدارة</h2>
              <p className="text-gray-500 leading-relaxed">
                أضف وعدّل وحذف الأسئلة والملاحظات، ونظّم المحتوى التعليمي لجميع المواد
              </p>
              <div className="mt-6 inline-block bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-full font-bold text-lg">
                دخول المشرف ←
              </div>
            </div>
          </Link>
        </div>

        {/* Subjects Preview */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-black text-gray-800 mb-3">المواد الدراسية</h2>
          <p className="text-gray-500 mb-8">خمس مواد متخصصة في الخدمة الاجتماعية</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { icon: '🌍', name: 'الخدمة الاجتماعية الدولية', cls: 'subject-card-1' },
              { icon: '🌿', name: 'الخدمة الاجتماعية البيئية', cls: 'subject-card-2' },
              { icon: '👥', name: 'رعاية الشباب', cls: 'subject-card-3' },
              { icon: '⚖️', name: 'الأخلاقيات المهنية', cls: 'subject-card-4' },
              { icon: '🏛️', name: 'إدارة المؤسسات', cls: 'subject-card-5' },
            ].map((s, i) => (
              <div key={i} className={`${s.cls} text-white rounded-2xl p-4 text-center card-hover`}>
                <div className="text-3xl mb-2">{s.icon}</div>
                <p className="text-xs font-bold leading-tight">{s.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact / Feedback Section */}
      <div className="bg-gray-800 text-white py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-black mb-6">تواصل معنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="https://t.me/kbgenius"
              target="_blank"
              rel="noopener noreferrer"
              className="telegram-banner text-white rounded-2xl p-5 flex items-center gap-3 justify-center hover:opacity-90 transition-opacity"
            >
              <span className="text-3xl">✈️</span>
              <div className="text-right">
                <p className="font-black text-lg">قناة تيليجرام</p>
                <p className="text-sm opacity-80">للإشعارات والمستجدات</p>
              </div>
            </a>
            <a
              href="https://t.me/kbgenius_support"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl p-5 flex items-center gap-3 justify-center hover:opacity-90 transition-opacity"
            >
              <span className="text-3xl">💬</span>
              <div className="text-right">
                <p className="font-black text-lg">مجموعة الدعم</p>
                <p className="text-sm opacity-80">للأسئلة والاستفسارات</p>
              </div>
            </a>
          </div>
          <p className="mt-8 text-gray-400 text-sm">
            © 2024 KB Genius — منصة تعليمية لطلاب الخدمة الاجتماعية
          </p>
        </div>
      </div>
    </div>
  )
}
