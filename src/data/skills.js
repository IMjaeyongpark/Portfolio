export const skillGroups = [
  {
    category: 'Infrastructure', icon: 'cloud', tone: 'slate',
    skills: ['Linux', 'RHEL', 'Rocky Linux', 'Hyper-V', 'GCP', 'KT Cloud'],
    related: ['NFS', 'SFTP', 'AWS EC2', 'AWS S3'],
  },
  {
    category: 'Container', icon: 'iac', tone: 'indigo',
    skills: ['Docker', 'Docker Compose', 'Kubernetes', 'Helm', 'Calico'],
    related: ['Prometheus', 'Grafana'],
  },
  {
    category: 'IaC & Automation', icon: 'backend', tone: 'indigo',
    skills: ['Terraform', 'Ansible', 'Packer', 'PowerShell', 'Python'],
    related: ['IaC', 'Paramiko'],
  },
  {
    category: 'CI/CD & GitOps', icon: 'devops', tone: 'indigo',
    skills: ['Jenkins', 'Argo CD', 'Nexus', 'GitHub Actions', 'Git'],
    related: ['GitHub', 'GitHub App', 'AWS CodeDeploy'],
  },
  {
    category: 'Web & Middleware', icon: 'server', tone: 'slate',
    skills: ['Nginx', 'WebtoB', 'JEUS'],
    related: ['Codex CLI', 'ECC', 'Skills', 'MCP'],
  },
  {
    category: 'Data Engineering', icon: 'github', tone: 'blue',
    skills: ['Apache NiFi', 'NiFi Registry', 'Spring Batch'],
  },
  {
    category: 'Database', icon: 'database', tone: 'blue',
    skills: ['PostgreSQL', 'MariaDB', 'Neo4j'],
    related: ['Oracle', 'MongoDB Atlas'],
  },
  {
    category: 'Backend', icon: 'backend', tone: 'blue',
    skills: ['Java', 'Spring Boot', 'NestJS'],
    related: ['Spring', 'Flask', 'JSP', 'Thymeleaf', 'SSE', 'JWT', 'WebClient'],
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
