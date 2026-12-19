/**
 * Credentials shown in the "Certifications" section of the portfolio and
 * mirrored in the README.
 *
 * ── How to add a certificate ────────────────────────────────────────────────
 * Each entry renders as a card. Keep the list ordered newest → oldest.
 *
 *   {
 *     id: 'unique-slug',
 *     title: 'Google Cybersecurity Professional Certificate',
 *     issuer: 'Google',
 *     year: '2025',
 *     credentialUrl: 'https://www.coursera.org/verify/XXXXXXXX',
 *     skills: ['SIEM', 'Linux', 'Incident response']
 *   }
 *
 * `credentialUrl` should be the public verification page, never a private
 * dashboard link. The full, continuously updated list lives on LinkedIn and is
 * linked from the section automatically.
 * ───────────────────────────────────────────────────────────────────────────
 */

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  credentialUrl?: string;
  skills?: string[];
}

export interface LabProfile {
  id: string;
  name: string;
  handle: string;
  description: string;
  url: string;
  tag: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'ibm-networking-storage',
    title: 'Networking and Storage Essentials',
    issuer: 'IBM · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/6e7b2fb6280b49f1b8b7e2483c9e904b',
    skills: ['Computer networking', 'Storage systems', 'Infrastructure']
  },
  {
    id: 'ibm-cloud-computing',
    title: 'Introduction to Cloud Computing',
    issuer: 'IBM · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/86acd35210dd4ad1ade1d2655bd671a2',
    skills: ['Cloud computing', 'Virtualization', 'Cloud architecture']
  },
  {
    id: 'edx-applied-local-llms',
    title: 'Applied Local Large Language Models',
    issuer: 'AI · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/3e1b07f55db04f8ca1d28087869ed9ad',
    skills: ['Local LLMs', 'Model deployment', 'Applied AI']
  },
  {
    id: 'edx-small-language-models',
    title: 'Small Language Models',
    issuer: 'AI · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/f08ec4e89e714fefaa60a4618821abd3',
    skills: ['Small language models', 'Efficiency', 'Edge AI']
  },
  {
    id: 'ibm-foundations-of-ai-cert',
    title: 'Foundations of AI (Professional Certificate)',
    issuer: 'IBM · edX',
    year: '2026',
    credentialUrl: 'https://credentials.edx.org/credentials/13146d6a7afa442481679017eb1b5ec3/',
    skills: ['Artificial intelligence', 'Generative AI', 'Prompt engineering']
  },
  {
    id: 'harvardx-leading-remote-cert',
    title: 'Leading in a Remote Environment (Professional Certificate)',
    issuer: 'HarvardX · edX',
    year: '2026',
    credentialUrl: 'https://credentials.edx.org/credentials/015d1d42c2744b2798029c8dd089e982/',
    skills: ['Technical leadership', 'Remote operations']
  },
  {
    id: 'claude-tool-use-api',
    title: 'Tool use with the Messages API',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/cbf7c5ed13043d5088413dfb1a69d292',
    skills: ['AI agents', 'Messages API', 'Tool calling']
  },
  {
    id: 'claude-ai-capabilities',
    title: 'AI capabilities and limitations',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/dc0d5de3dfdddfca1a60e1847ae0ecbf',
    skills: ['AI evaluation', 'Model safety']
  },
  {
    id: 'claude-ai-fluency-foundations',
    title: 'AI Fluency: Framework and foundations',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/651230a51a694744cfbeb181b64d59b2',
    skills: ['AI workflows', 'Applied AI']
  },
  {
    id: 'claude-human-agent-teams',
    title: 'Building effective human-agent teams (beta)',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/a2bbda29092f229a442b8d2bba963e16',
    skills: ['AI agents', 'Multi-agent orchestration']
  },
  {
    id: 'claude-intro-evals',
    title: 'Introduction to evals',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/ed7063977b4f0d2fd468b44cb3395503',
    skills: ['LLM evaluation', 'Testing']
  },
  {
    id: 'claude-enterprise-rollout',
    title: 'Deploying Claude Enterprise with confidence',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/18705c85f1a5bd35e01b7f48de5e8857',
    skills: ['Enterprise AI', 'Governance']
  },
  {
    id: 'claude-intro-mcp',
    title: 'Introduction to Model Context Protocol',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/4202f98fc10882732c35be3e0c82e7b6',
    skills: ['Model Context Protocol (MCP)', 'Tool integration']
  },
  {
    id: 'claude-advanced-mcp',
    title: 'Model Context Protocol: Advanced topics',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/de8dfdc5b13ba8152cf10b2f58d01b72',
    skills: ['Model Context Protocol (MCP)', 'Agent architecture']
  },
  {
    id: 'claude-ai-fluency-builders',
    title: 'AI Fluency for builders',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/39988e8831e32cb0258ab0ec8b3084f3',
    skills: ['AI engineering', 'Prompt engineering']
  },
  {
    id: 'claude-code-in-action',
    title: 'Claude Code in action',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/a0177f0b05a8fbf344e703837a7ba7e7',
    skills: ['Claude Code', 'AI agents', 'Developer tooling']
  },
  {
    id: 'claude-platform-101',
    title: 'Claude Platform 101',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/a446ba7e2d58801c7cc8770cbefe827b',
    skills: ['Claude API', 'Platform engineering']
  },
  {
    id: 'claude-intro-tag',
    title: 'Introduction to Claude Tag',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/b228e4b4b86dbaca4aa046156d267bcb',
    skills: ['Claude', 'Workspace workflows']
  },
  {
    id: 'claude-intro-cowork',
    title: 'Introduction to Claude Cowork',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/159894de8d9478ef6debba16b389174e',
    skills: ['Claude', 'Collaboration workflows']
  },
  {
    id: 'ai-intro-genai-nov',
    title: 'Introduction to Generative AI',
    issuer: 'AI · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/3444672a430a4b439840c9d8359285d2',
    skills: ['Generative AI', 'LLMs', 'Applied AI']
  },
  {
    id: 'ibm-hardware-os',
    title: 'Hardware and Operating Systems',
    issuer: 'IBM · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/23a1e1b1830349e183d58a72a0535aa4',
    skills: ['Operating systems', 'Hardware', 'Systems administration']
  },
  {
    id: 'ibm-beginners-cybersecurity',
    title: 'Beginners Guide to Cybersecurity',
    issuer: 'IBM · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/dc8bfd66f001450dbd9a81827aca18a9',
    skills: ['Cybersecurity', 'Threat defense', 'Security fundamentals']
  },
  {
    id: 'ibm-prompt-engineering',
    title: 'Introduction to Prompt Engineering',
    issuer: 'IBM · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/7b89e7f2d63741f19e5201a4847e3c6e',
    skills: ['Prompt engineering', 'LLMs', 'Structured outputs']
  },
  {
    id: 'nyif-reporting-firm-resources',
    title: 'Reporting Firm Resources, Obligations and Performance',
    issuer: 'NYIF · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/17d9a587a06740b6801cb2f134ac2ef3',
    skills: ['Financial reporting', 'Quantitative analysis']
  },
  {
    id: 'ibm-python-data-science',
    title: 'Python Basics for Data Science',
    issuer: 'IBM · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/28dafd0a3786468db4eaee39767aa777',
    skills: ['Python', 'Data science', 'NumPy / Pandas']
  },
  {
    id: 'ibm-cybersecurity-basics',
    title: 'Cybersecurity Basics',
    issuer: 'IBM · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/7bc180624e2643098e4ad6b3a4c6b6bc',
    skills: ['Cybersecurity', 'Network security', 'Risk management']
  },
  {
    id: 'harvardx-exercising-leadership',
    title: 'Exercising Leadership: Foundational Principles',
    issuer: 'HarvardX · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/f74d97cc9e734d4b8bfd4c8a7f2f298f',
    skills: ['Leadership', 'Adaptive problem solving']
  },
  {
    id: 'harvardx-remote-work',
    title: 'Remote Work Revolution for Everyone',
    issuer: 'HarvardX · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/9e2676c5afed4a22b71fb630c5eb1521',
    skills: ['Distributed collaboration', 'Remote operations']
  },
  {
    id: 'ibm-ai-for-everyone',
    title: 'AI for Everyone: Master the Basics',
    issuer: 'IBM · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/6b8b1db8d70b42738296a7ebf0658e58',
    skills: ['Artificial intelligence', 'Machine learning', 'Neural networks']
  },
  {
    id: 'claude-code-101',
    title: 'Claude Code 101 — Course Completion Badge',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/1bee622df7ba6b1c62c37efc304ab429',
    skills: ['Claude Code', 'Agentic workflows', 'Developer tooling']
  },
  {
    id: 'claude-101',
    title: 'Claude 101 — Course Completion Badge',
    issuer: 'Claude Academy · Anthropic',
    year: '2026',
    credentialUrl: 'https://academy.claude.com/verify/7fad98f6f41c208e1639f36f57691fcf',
    skills: ['Claude', 'AI workflows', 'Prompting']
  },
  {
    id: 'ibm-intro-genai-oct',
    title: 'Introduction to Generative AI',
    issuer: 'IBM · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/4d8d9060f0324df4a1be2f705b619524',
    skills: ['Generative AI', 'Foundation models']
  },
  {
    id: 'ibm-tech-support-basics',
    title: 'Technical Support Basics for Everyone',
    issuer: 'IBM · edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/55d9db6614a4472f806dc1e22b2df562',
    skills: ['IT support', 'Troubleshooting', 'Systems']
  },
  {
    id: 'edx-how-to-learn-online',
    title: 'How to Learn Online',
    issuer: 'edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/05d1c777c7ed47bba759e0088ecb7e9a',
    skills: ['Self-directed learning']
  },
  {
    id: 'edx-verizon-skill-forward',
    title: 'Verizon Skill Forward Orientation Course',
    issuer: 'edX',
    year: '2026',
    credentialUrl: 'https://courses.edx.org/certificates/d92831ab6d0c4fb0837ba862053e4cf5',
    skills: ['Career readiness']
  }
];

export const LINKEDIN_CREDENTIALS_URL =
  'https://www.linkedin.com/in/beamlak-sintayehu-abebe-a47b4b281/details/certifications/';

export const LAB_PROFILES: LabProfile[] = [
  {
    id: 'tryhackme',
    name: 'TryHackMe',
    handle: 'Mr.nobody.',
    description: 'Guided offensive-security rooms, CTF challenges and write-ups across web, recon and crypto.',
    url: 'https://tryhackme.com/p/Mr.nobody.',
    tag: 'Active practitioner'
  },
  {
    id: 'hackthebox',
    name: 'HackTheBox',
    handle: '2355243',
    description: 'Retired and active machines, privilege-escalation paths and red-team style lab work.',
    url: 'https://app.hackthebox.com/users/2355243',
    tag: 'Labs & machines'
  }
];

export const FOCUS_AREAS = [
  'Offensive security',
  'Penetration testing',
  'Web application exploitation',
  'Threat modeling',
  'Threat intelligence',
  'Secure engineering'
];
