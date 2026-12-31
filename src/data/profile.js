/**
 * =========================================================================
 *  PROFILE CONFIGURATION — SỬA TẤT CẢ THÔNG TIN CÁ NHÂN TẠI ĐÂY
 * =========================================================================
 */

export const profile = {
  brand: 'gnohpdg:((',
  name: 'Phong Đặng',
  greeting: 'Xin chào, mình là',
  role: 'AI & Data Engineer Intern · CS Student at UET',
  status: 'Đang học & khám phá AI · Data',
  location: 'Vietnam',
  headline: 'Mình thích khám phá cách AI và dữ liệu giải quyết những bài toán thực tế.',
  bio: 'Đây là góc nhỏ trên web của mình để lưu lại các dự án AI, phân tích dữ liệu và kỹ năng đang trau dồi. Mình đang xây dựng nền tảng vững chắc để tạo ra những sản phẩm thông minh, rõ ràng và hữu ích.',

  ctaPrimary: {
    label: 'Xem dự án',
    href: '#projects',
  },
  ctaSecondary: {
    label: 'Liên hệ',
    href: '#contact',
  },

  email: 'phonghk65lvt@gmail.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/gnohpdg' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/%C4%91%E1%BA%B7ng-phong-348b2a403/',
    },
    { label: 'LeetCode', href: 'https://leetcode.com/u/gnohpdg/' },
  ],

  projectCategories: ['All', 'AI', 'Data', 'Tool', 'Study'],

  projects: [
    {
      title: 'Study Timer Lofi',
      category: 'Tool',
      year: '2026',
      summary:
        'Ứng dụng Pomodoro tối giản kết hợp ghi chú nhanh để tập trung khi học AI & Data.',
      stack: ['React', 'Tailwind', 'LocalStorage'],
      github: 'https://github.com/gnohpdg/study-timer-lofi',
      demo: '',
      highlight: false,
    },
    {
      title: 'Smart Notes Assistant',
      category: 'AI',
      year: '2026',
      summary:
        'Prototype tóm tắt tài liệu học tập và tạo câu hỏi ôn tập tự động từ file Markdown.',
      stack: ['Python', 'FastAPI', 'LLM API'],
      github: 'https://github.com/gnohpdg/smart-notes-ai',
      demo: '',
      highlight: true,
    },
    {
      title: 'Personal Data Insights',
      category: 'Data',
      year: '2025',
      summary:
        'Phân tích và trực quan hóa dữ liệu thói quen học tập hằng tuần để tối ưu thời gian.',
      stack: ['Python', 'Pandas', 'SQLite'],
      github: 'https://github.com/gnohpdg/personal-data-insights',
      demo: '',
      highlight: false,
    },
    {
      title: 'DSA & ML Notebook',
      category: 'Study',
      year: '2025',
      summary:
        'Bộ ghi chú về giải thuật, xác suất thống kê và các khái niệm Machine Learning nền tảng.',
      stack: ['Python', 'Jupyter', 'Math'],
      github: 'https://github.com/gnohpdg/dsa-ml-notebook',
      demo: '',
      highlight: false,
    },
  ],

  skills: [
    {
      group: 'AI & Machine Learning',
      items: ['Python', 'Machine Learning Basics', 'Prompt Engineering', 'LLM APIs', 'RAG Concepts'],
    },
    {
      group: 'Data & Analytics',
      items: ['SQL / SQLite', 'Pandas & NumPy', 'Data Cleaning', 'Data Visualization', 'Statistics'],
    },
    {
      group: 'Tools & Workflow',
      items: ['Jupyter Notebook', 'Git & GitHub', 'Google Colab', 'Markdown', 'Problem Solving'],
    },
  ],
}
