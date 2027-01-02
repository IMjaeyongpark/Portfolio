export const portfolio = {
  name: '박재용',
  brand: 'PORTFOLIO',
  role: 'DevOps Engineer',
  intro: 'Linux 인프라를 구축하고\n배포와 운영을 자동화합니다',
  supportingText: '백엔드 개발 경험을 바탕으로 운영 문제의 원인을 찾고 반복 작업을 코드로 옮깁니다. 사내 3개 프로젝트에서 Packer·Terraform·Ansible로 테스트 VM 8대를 구축했습니다. 온프레미스 서비스를 Kubernetes로 이전하고 공공기관 폐쇄망 인프라를 재구성했습니다. 개인 프로젝트에서는 GCP에 Kubernetes 클러스터를 직접 구축하고 Jenkins·Nexus·Argo CD로 GitOps 배포를 자동화했습니다.',
  projectLinkLabel: '프로젝트 살펴보기',
  homeCaption: 'Development · Deployment · Operations',
  focusTitle: 'Experience in practice',
  focusAreas: [
    { type: '실무', title: '폐쇄망 데이터 수집', icon: 'train', description: '서울교통공사 이중화 서버 전환 시 SFTP 접속 오류 해결', href: '/projects/subway-data-open' },
    { type: '실무', title: 'Kubernetes 이전', icon: 'cloud', description: 'Docker\u00a0Compose 구성을 Helm 차트로 옮겨 KT\u00a0Cloud에 배포', href: '/projects/gis-3d-building' },
    { type: '실무', title: '테스트 VM 자동화', icon: 'iac', description: 'Hyper-V에서 VM 생성 전 이름·IP·디스크 경로 충돌 검사', href: '/projects/hyper-v-iac' },
    { type: '개인 프로젝트', title: 'GitOps 배포', icon: 'devops', description: 'Git 커밋 ID로 배포 이미지와 소스 버전 연결', href: '/projects/gitops-devops' },
  ],
  github: '',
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
    description: '실무와 개인 프로젝트에서 인프라 구축, 배포 자동화, 데이터 처리와 백엔드 개발에 사용한 기술입니다.',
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
