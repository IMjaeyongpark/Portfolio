export const skillGroups = [
  {
    category: 'Server / Network', icon: 'server', tone: 'slate',
    skills: ['Nginx', 'Linux', 'RHEL', 'Rocky Linux', 'NFS', 'SFTP'],
    related: ['Paramiko', 'WebtoB', 'JEUS'],
  },
  {
    category: 'DevOps', icon: 'devops', tone: 'indigo',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'Argo CD', 'Helm', 'Nexus'],
    related: ['Prometheus', 'Grafana', 'GitHub Actions', 'AWS CodeDeploy'],
  },
  {
    category: 'Infra / IaC', icon: 'iac', tone: 'indigo',
    skills: ['Terraform', 'Ansible', 'Packer', 'Hyper-V', 'PowerShell'],
    related: ['IaC'],
  },
  {
    category: 'Cloud', icon: 'cloud', tone: 'indigo',
    skills: ['GCP', 'KT Cloud', 'AWS EC2'],
    related: ['AWS S3'],
  },
  {
    category: 'Backend', icon: 'backend', tone: 'blue',
    skills: ['Java', 'Spring Boot', 'Spring', 'Spring Batch', 'Python', 'Flask'],
    related: ['NestJS', 'JSP', 'Thymeleaf', 'SSE', 'JWT', 'WebClient'],
  },
  {
    category: 'Data / Database', icon: 'database', tone: 'blue',
    skills: ['PostgreSQL', 'MariaDB', 'Neo4j', 'MongoDB Atlas', 'Apache NiFi'],
    related: ['NiFi Registry'],
  },
  {
    category: 'Collaboration / Tools', icon: 'briefcase', tone: 'slate',
    skills: ['Git', 'GitHub', 'Figma', 'Notion'],
    related: ['GitHub App', 'Codex CLI', 'ECC', 'Skills', 'MCP'],
  },
]

// Related tags inherit the color without adding entries to Skills & Tools.
const tones = new Map(skillGroups.flatMap(({ skills, related = [], tone }) =>
  [...skills, ...related].map(name => [name.toLowerCase(), tone]),
))

export function skillTone(label) {
  if (typeof label !== 'string') return
  const name = label.trim().toLowerCase()
  return tones.get(name) ?? tones.get(name.replace(/\s+v?\d+(?:\.\d+)*$/, ''))
}
