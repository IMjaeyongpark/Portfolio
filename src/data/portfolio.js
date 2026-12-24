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
    { title: '실무 · 배포 환경 이전', description: 'Docker Compose 서비스를 KT Cloud Kubernetes·Helm으로 이전' },
    { title: '사내 테스트 · VM 자동화', description: '3개 프로젝트에 IaC 적용 · Terraform으로 총 8개 VM 생성·관리 중' },
    { title: '개인 프로젝트 · GitOps', description: 'Jenkins 빌드와 Nexus 이미지 저장을 Argo CD 배포로 연결' },
    { title: '실무 · 운영 문제 개선', description: '망 분리 환경의 API 연동과 파일 저장 공간 부족 문제 대응' },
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
