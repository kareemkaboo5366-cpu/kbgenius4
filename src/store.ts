// KB Genius - Data Store using localStorage

export type QuestionType = 'multiple-choice' | 'true-false' | 'matching'

export interface MultipleChoiceQuestion {
  id: string
  type: 'multiple-choice'
  subject: string
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
}

export interface TrueFalseQuestion {
  id: string
  type: 'true-false'
  subject: string
  question: string
  correctAnswer: boolean
  explanation?: string
}

export interface MatchingQuestion {
  id: string
  type: 'matching'
  subject: string
  question: string
  pairs: { left: string; right: string }[]
  explanation?: string
}

export type Question = MultipleChoiceQuestion | TrueFalseQuestion | MatchingQuestion

export interface Note {
  id: string
  subject: string
  title: string
  content: string
  lectureLink?: string
  createdAt: string
}

export interface AppData {
  questions: Question[]
  notes: Note[]
}

const STORAGE_KEY = 'kb-genius-data'

export const subjects = [
  { id: 'international', name: 'الخدمة الاجتماعية الدولية', cardClass: 'subject-card-1', icon: '🌍' },
  { id: 'environmental', name: 'الخدمة الاجتماعية البيئية', cardClass: 'subject-card-2', icon: '🌿' },
  { id: 'youth', name: 'خدمة رعاية الشباب', cardClass: 'subject-card-3', icon: '👥' },
  { id: 'ethics', name: 'الأخلاقيات المهنية في الخدمة الاجتماعية', cardClass: 'subject-card-4', icon: '⚖️' },
  { id: 'management', name: 'إدارة المؤسسات الاجتماعية', cardClass: 'subject-card-5', icon: '🏛️' },
]

const defaultData: AppData = {
  questions: [
    {
      id: '1',
      type: 'multiple-choice',
      subject: 'international',
      question: 'ما هو الهدف الرئيسي للخدمة الاجتماعية الدولية؟',
      options: [
        'تعزيز التعاون بين الدول في مجال الرعاية الاجتماعية',
        'نشر الثقافة الغربية',
        'تقديم المساعدات المالية فقط',
        'تدريب الموظفين الحكوميين'
      ],
      correctAnswer: 0,
      explanation: 'الخدمة الاجتماعية الدولية تهدف إلى تعزيز التعاون الدولي في مجال الرعاية الاجتماعية وحقوق الإنسان.'
    },
    {
      id: '2',
      type: 'true-false',
      subject: 'international',
      question: 'تعتبر اليونيسف من أهم المنظمات الدولية في مجال الخدمة الاجتماعية للأطفال.',
      correctAnswer: true,
      explanation: 'نعم، اليونيسف هي منظمة الأمم المتحدة للطفولة وتعد من أهم المنظمات في هذا المجال.'
    },
    {
      id: '3',
      type: 'multiple-choice',
      subject: 'environmental',
      question: 'ما هو دور الأخصائي الاجتماعي في مجال البيئة؟',
      options: [
        'توعية المجتمع بالقضايا البيئية وتعبئته للتصدي لها',
        'إجراء التجارب المعملية',
        'بناء المصانع',
        'إدارة محطات الطاقة'
      ],
      correctAnswer: 0,
      explanation: 'يقوم الأخصائي الاجتماعي البيئي بتوعية المجتمع وتنظيم حملات لحماية البيئة.'
    },
    {
      id: '4',
      type: 'true-false',
      subject: 'environmental',
      question: 'يرتبط التغير المناخي بمشكلات اجتماعية كالفقر والنزوح.',
      correctAnswer: true,
      explanation: 'التغير المناخي يسبب نزوح السكان وزيادة الفقر، مما يستدعي تدخل الأخصائيين الاجتماعيين.'
    },
    {
      id: '5',
      type: 'multiple-choice',
      subject: 'youth',
      question: 'ما المقصود بـ"رعاية الشباب" في الخدمة الاجتماعية؟',
      options: [
        'تقديم الدعم والتوجيه لمساعدة الشباب على التطور الإيجابي',
        'مراقبة الشباب فقط',
        'توفير الترفيه لهم',
        'إعطاؤهم المال'
      ],
      correctAnswer: 0,
      explanation: 'رعاية الشباب تشمل الدعم النفسي والاجتماعي والتعليمي لمساعدتهم على التطور الإيجابي.'
    },
    {
      id: '6',
      type: 'multiple-choice',
      subject: 'ethics',
      question: 'أي من المبادئ التالية لا يُعدّ من مبادئ الأخلاقيات المهنية؟',
      options: [
        'الأمانة والنزاهة',
        'التحيز الشخصي',
        'السرية والخصوصية',
        'الكرامة الإنسانية'
      ],
      correctAnswer: 1,
      explanation: 'التحيز الشخصي يتعارض مع مبادئ الأخلاقيات المهنية التي تُلزم بالموضوعية والحياد.'
    },
    {
      id: '7',
      type: 'true-false',
      subject: 'ethics',
      question: 'يجوز للأخصائي الاجتماعي إفشاء أسرار العميل في جميع الأحوال.',
      correctAnswer: false,
      explanation: 'السرية مبدأ أساسي، ولا يُفشى السر إلا في حالات محددة تهدد حياة الشخص أو الآخرين.'
    },
    {
      id: '8',
      type: 'multiple-choice',
      subject: 'management',
      question: 'ما هي أهم وظائف إدارة المؤسسات الاجتماعية؟',
      options: [
        'التخطيط، التنظيم، التوجيه، الرقابة',
        'البيع، الشراء، التسويق',
        'الإنتاج فقط',
        'التوظيف فقط'
      ],
      correctAnswer: 0,
      explanation: 'وظائف الإدارة الأربع الأساسية هي: التخطيط والتنظيم والتوجيه والرقابة.'
    }
  ],
  notes: [
    {
      id: '1',
      subject: 'international',
      title: 'مقدمة في الخدمة الاجتماعية الدولية',
      content: '**تعريف الخدمة الاجتماعية الدولية:**\nهي مجموعة من الخدمات والبرامج التي تقدمها المنظمات الدولية والوطنية لمساعدة الأفراد والجماعات والمجتمعات على التغلب على التحديات الاجتماعية والاقتصادية.\n\n**أبرز المنظمات:**\n- الأمم المتحدة\n- اليونيسف\n- المفوضية السامية للأمم المتحدة لشؤون اللاجئين\n- منظمة الصحة العالمية',
      lectureLink: 'https://www.youtube.com/watch?v=example1',
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      subject: 'ethics',
      title: 'مبادئ الأخلاقيات المهنية',
      content: '**المبادئ الأساسية:**\n1. الكرامة الإنسانية\n2. العدالة الاجتماعية\n3. السرية والخصوصية\n4. الأمانة والنزاهة\n5. الكفاءة المهنية\n6. احترام حق تقرير المصير\n\n**أهمية الأخلاقيات المهنية:**\nتحمي الأخصائيين الاجتماعيين وعملاءهم، وتحافظ على سمعة المهنة.',
      createdAt: new Date().toISOString()
    }
  ]
}

export function loadData(): AppData {
  if (typeof window === 'undefined') return defaultData
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return JSON.parse(stored)
    saveData(defaultData)
    return defaultData
  } catch {
    return defaultData
  }
}

export function saveData(data: AppData): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}
