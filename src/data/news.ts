export type NewsItem = {
  t: string
  u: string
  s: string
  d?: string | null
  r: 'in' | 'world'
}

export const starterNews: NewsItem[] = [
  {
    t: 'IndiaAI Mission launches three indigenous AI models',
    u: 'https://emergent.sh/news/indiaai-mission-launches-3-indigenous-ai',
    s: 'Emergent',
    d: '2026-11-04T03:38:00Z',
    r: 'in',
  },
  {
    t: 'All the important news from the India AI Impact Summit',
    u: 'https://techcrunch.com/2026/02/22/all-the-important-news-from-the-ongoing-india-ai-summit/',
    s: 'TechCrunch',
    d: '2026-02-22T00:00:00Z',
    r: 'in',
  },
  {
    t: 'Democratising AI in India: expanding access to AI resources, skills and technology',
    u: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026210784401.pdf',
    s: 'PIB (Government of India)',
    d: '2026-02-10T00:00:00Z',
    r: 'in',
  },
  {
    t: 'Transforming India with AI: over ₹10,300 crore investment and 38,000 GPUs',
    u: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/dec/doc20251230747901.pdf',
    s: 'PIB (Government of India)',
    d: '2025-12-30T00:00:00Z',
    r: 'in',
  },
  {
    t: 'National Robotics Week: latest physical AI research, breakthroughs and resources',
    u: 'https://blogs.nvidia.com/blog/national-robotics-week-2026/',
    s: 'NVIDIA Blog',
    r: 'world',
  },
  {
    t: 'Physical AI and humanoid robots: Tech Trends 2026',
    u: 'https://www.deloitte.com/global/en/insights/topics/technology-management/tech-trends/2026/physical-ai-humanoid-robots.html',
    s: 'Deloitte Insights',
    r: 'world',
  },
  {
    t: 'Physical AI powering next-gen robotics',
    u: 'https://www.electronicsforu.com/news/physical-ai-powering-next-gen-robotics',
    s: 'Electronics For You',
    r: 'world',
  },
  {
    t: 'Robotics and physical AI: latest coverage',
    u: 'https://www.unite.ai/series/vpn/robotics/',
    s: 'Unite.AI',
    r: 'world',
  },
]
