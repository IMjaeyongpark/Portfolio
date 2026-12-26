export const portfolio = {
  name: '박재용',
  brand: 'PORTFOLIO',
  role: 'Backend Engineer · DevOps Experience',
  intro: '백엔드와 운영 경험을 바탕으로\n배포 환경과 반복 작업을 개선합니다',
  supportingText: '공공데이터포털을 통해 지하철 혼잡도와 발전소 데이터를 개방하는 두 사업에 참여했습니다. 실서비스를 Kubernetes로 옮기고 사내 테스트 VM 생성을 자동화했으며, 개인 프로젝트로 GitOps 배포 환경을 구축했습니다.',
  projectLinkLabel: '프로젝트 살펴보기',
  homeCaption: 'Development · Deployment · Operations',
  focusTitle: 'Experience in practice',
  focusAreas: [
    { type: '실무', title: '혼잡도 데이터 개방', icon: 'train', description: '지하철 실시간 데이터 수집과 Open\u00a0API 서비스 이관', href: '/projects/subway-data-open' },
    { type: '실무', title: 'Kubernetes 이전', icon: 'cloud', description: 'Docker\u00a0Compose 서비스를 KT\u00a0Cloud Kubernetes·Helm으로 이전', href: '/mini-projects/gis-3d-building' },
    { type: '사내 테스트', title: '테스트 VM 자동화', icon: 'iac', description: '사내 3개 프로젝트에 IaC를 적용해 테스트 VM 8대 관리', href: '/projects/hyper-v-iac' },
    { type: '개인 프로젝트', title: 'GitOps 배포', icon: 'devops', description: 'Jenkins 빌드와 Nexus 이미지 저장을 Argo\u00a0CD 배포로 연결', href: '/projects/gitops-devops' },
  ],
  github: 'https://github.com/IMjaeyongpark',
  links: [
    { label: 'Tech Blog', url: 'https://undergrounddev.tistory.com/1' },
  ],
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
    description: '백엔드 개발부터 데이터 처리, 배포와 인프라 운영까지 사용한 기술입니다.',
  },
  projects: {
    title: 'Projects',
    description: '서비스를 개발하고 배포하면서 해결한 문제와 직접 구축한 자동화 환경을 소개합니다.',
  },
  'mini-projects': {
    title: 'Mini Projects',
    description: '클라우드 이전과 대용량 파일 처리, 외부 API 연동을 다룬 프로젝트입니다.',
  },
  career: {
    title: 'Career',
    description: '공공데이터와 공간정보 서비스의 개발·운영을 맡아온 과정입니다.',
  },
  'ai-environment': {
    title: 'AI Workspace',
    description: '프로젝트마다 개발 규칙과 검증 절차를 재사용할 수 있도록 정리한 개인 작업 환경입니다.',
  },
}
