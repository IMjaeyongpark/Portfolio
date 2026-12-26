export const portfolio = {
  name: '박재용',
  brand: 'PORTFOLIO',
  role: 'Backend Engineer · Infrastructure & DevOps',
  intro: 'Linux 인프라를 구축하고\n서비스를 배포·운영합니다',
  supportingText: '서울교통공사 사업에서 RHEL 기반 폐쇄망 서버를 재구축하고, 한국서부발전 사업에서는 Rocky\u00a0Linux 서버에 Open\u00a0API를 배포해 운영했습니다. 공간정보 서비스의 Kubernetes 이전과 사내 테스트 VM 생성 자동화도 맡았습니다.',
  projectLinkLabel: '프로젝트 살펴보기',
  homeCaption: 'Development · Deployment · Operations',
  focusTitle: 'Experience in practice',
  focusAreas: [
    { type: '실무', title: '지하철 혼잡도 데이터 개방', icon: 'train', description: '실시간 혼잡도 로그 수집과 기존 Open\u00a0API 이관', href: '/projects/subway-data-open' },
    { type: '실무', title: 'Kubernetes 이전', icon: 'cloud', description: 'Docker\u00a0Compose 서비스를 KT\u00a0Cloud Kubernetes·Helm으로 이전', href: '/projects/gis-3d-building' },
    { type: '사내 테스트', title: '테스트 VM 자동화', icon: 'iac', description: '사내 3개 프로젝트에 IaC를 적용해 테스트 VM 8대 관리', href: '/projects/hyper-v-iac' },
    { type: '개인 프로젝트', title: 'GitOps 배포', icon: 'devops', description: 'Jenkins 빌드와 Nexus 이미지 저장을 Argo\u00a0CD 배포로 연결', href: '/projects/gitops-devops' },
  ],
  github: 'https://github.com/IMjaeyongpark',
  links: [],
}

export const navigation = [
  { label: 'Home', href: '#top' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects', paths: ['/projects/', '/mini-projects/'] },
  { label: 'Career', href: '#career' },
  { label: 'AI Workspace', href: '#ai-environment' },
]

export const sections = {
  skills: {
    title: 'Skills & Tools',
    description: 'Linux 서버 운영과 배포 자동화, 백엔드 개발과 데이터 처리에 사용한 기술입니다.',
  },
  projects: {
    title: 'Projects',
    description: '서비스를 개발하고 배포하면서 해결한 문제와 직접 구축한 자동화 환경을 소개합니다.',
  },
  'mini-projects': {
    title: 'Mini Projects',
    description: '대용량 파일 처리와 외부 API 연동을 다룬 프로젝트입니다.',
  },
  career: {
    title: 'Career',
    description: '공공데이터와 공간정보 서비스의 개발·운영, 인프라 자동화와 사업 제안 경험입니다.',
  },
  'ai-environment': {
    title: 'AI Workspace',
    description: '프로젝트마다 개발 규칙과 검증 절차를 재사용할 수 있도록 정리한 개인 작업 환경입니다.',
  },
}
