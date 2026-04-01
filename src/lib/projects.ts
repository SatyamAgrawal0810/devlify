import vpaay from '@/assets/vpaay.png'
export interface Project {
  id: string
  title: string
  slug: string
  tagline: string
  description: string
  tags: string[]
  image: string
  color: string
  link?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'AI Study Genius',
    slug: 'ai-study-genius',
    tagline: 'AI-powered personalized learning platform',
    description:
      'An intelligent study companion that generates personalized quizzes, flashcards, and summaries from any document or textbook. Powered by GPT-4 with a vector database for semantic search across your study materials.',
    tags: ['AI', 'EdTech', 'SaaS', 'React', 'OpenAI'],
    image: '/assets/ai-study-genius.PNG',
    color: '#c8ff00',
    featured: true,
    link: 'https://ai-study-genius-frontend.vercel.app',
  },
  {
    id: '2',
    title: 'Vpaay App',
    slug: 'vpaay-app',
    tagline: 'Next-gen digital payments & wallet',
    description:
      'A seamless peer-to-peer payment platform with instant transfers, split bills, QR payments, and smart spending analytics. Built with Flutter for cross-platform delivery and Node.js microservices backend.',
    tags: ['FinTech', 'Flutter', 'Mobile', 'Node.js', 'Payments'],
    image: '/assets/vpaay.PNG',
    color: '#6ee7b7',
    featured: true,
    link: 'https://vyaparapp.in',
  },
  {
    id: '3',
    title: 'Bukkad',
    slug: 'bukkad',
    tagline: 'Social marketplace for pre-loved goods',
    description:
      'A community-driven marketplace for buying and selling second-hand items. Features AI-powered pricing suggestions, in-app chat, and real-time notifications. Hyper-local discovery with map-based browsing.',
    tags: ['Marketplace', 'Flutter', 'Social', 'MongoDB', 'AWS'],
    image: '/assets/bukkad.PNG',
    color: '#f59e0b',
    featured: true,
    link: 'https://bukkad.com',
  },
  {
    id: '4',
    title: 'Apna Kirana',
    slug: 'apna-kirana',
    tagline: 'Digital transformation for local grocery stores',
    description:
      'Helping neighborhood kirana stores go digital with inventory management, WhatsApp ordering, home delivery routing, and a customer-facing app. Empowering over 500+ stores across Tier-2 cities.',
    tags: ['Retail', 'SaaS', 'B2B', 'Flutter', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=1200&q=90',
    color: '#f97316',
    link: 'https://apnakirana.store',
  },
  {
    id: '5',
    title: 'CyreneAI',
    slug: 'cyrene-ai',
    tagline: 'Autonomous AI agent for business workflows',
    description:
      'An enterprise-grade AI agent platform that automates complex multi-step business workflows. Integrates with 50+ tools, supports LLM fine-tuning, and includes a no-code workflow builder for non-technical teams.',
    tags: ['AI Agents', 'LLM', 'Enterprise', 'Python', 'Pinecone'],
    image: '/assets/cyreneai.JPG',
    color: '#a78bfa',
    featured: true,
    link: 'https://cyreneai.com',
  },
  {
    id: '6',
    title: 'Horone Cloud',
    slug: 'horone-cloud',
    tagline: 'Developer-first cloud infrastructure platform',
    description:
      'A managed cloud platform built for developers with one-click deployments, auto-scaling, built-in CI/CD, and real-time observability. Competing with Vercel and Railway with Europe-first pricing and latency.',
    tags: ['DevOps', 'Cloud', 'SaaS', 'Docker', 'AWS', 'CI/CD'],
    image: '/assets/horone.PNG',
    color: '#38bdf8',
    featured: true,
    link: 'https://hrone.cloud',
  },
  {
    id: '7',
    title: 'First 500 Days',
    slug: 'first-500-days',
    tagline: 'Habit tracking for ambitious founders',
    description:
      'A minimalist habit and goal tracker designed specifically for early-stage startup founders. Track daily rituals, celebrate streaks, and build routines that compound — with AI insights on your productivity patterns.',
    tags: ['Productivity', 'AI', 'Mobile', 'Flutter', 'Firebase'],
    image: '/assets/first500.PNG',
    color: '#fb7185',
    link: 'https://first500days.com',
  },
  {
    id: '8',
    title: 'EagleX Platform',
    slug: 'eaglex-platform',
    tagline: 'All-in-one freelancer & startup OS',
    description:
      'A comprehensive platform for freelancers and micro-startups to manage clients, invoices, proposals, contracts, and time tracking in one unified workspace. Built with Next.js and a real-time collaboration layer.',
    tags: ['SaaS', 'Productivity', 'Next.js', 'Full Stack', 'B2B'],
    image: '/assets/eagle.PNG',
    color: '#34d399',
    link: 'https://www.eaglex.co.in',
  },
]
