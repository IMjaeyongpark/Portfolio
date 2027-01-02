const github = 'https://github.com/IMjaeyongpark/codex-ecc-template'
const revision = '9e39b8c61d9ba5283dd1591cfd7579e31077f059'
const file = (path) => `${github}/blob/${revision}/${path}`
const directory = (path) => `${github}/tree/${revision}/${path}`

export const aiEnvironment = {
  name: 'Codex ECC Template',
  headline: '인프라 변경 검토와\n배포 이력 추적',
  description: 'ECC를 기반으로 DevOps 스킬 9개를 작성했습니다. Terraform 변경 계획에서 기존 VM의 교체 원인을 찾거나, 빌드한 이미지와 실제 배포된 이미지를 대조하는 절차를 담았습니다.',
  tags: ['Codex CLI', 'ECC', 'Skills', 'MCP'],
  github,
  linkLabel: 'GitHub',
  detailsLabel: 'GitOps 진단 예시와 템플릿 구성',
  flowTitle: 'Jenkins 빌드는 성공했는데 배포 버전이 그대로라면?',
  flowSource: { label: '$ecc:gitops-delivery', href: file('.agents/skills/gitops-delivery/SKILL.md') },
  flow: [
    {
      title: 'Jenkins 빌드 기록',
      description: '프론트엔드와 백엔드가 각각 어떤 커밋을 빌드했고 어떤 테스트를 실행했는지 확인합니다.',
    },
    {
      title: 'Nexus 이미지',
      description: '커밋 ID로 만든 태그가 가리키는 이미지의 고유 식별자(digest)를 확인합니다.',
    },
    {
      title: 'Helm 배포 설정',
      description: '환경별 설정을 순서대로 적용했을 때 최종 매니페스트에 어떤 이미지 태그가 남는지 확인합니다.',
    },
    {
      title: 'Argo CD와 Kubernetes',
      description: 'Argo CD가 동기화한 커밋에 변경이 포함됐는지 확인하고, Pod에서 실행 중인 이미지를 Nexus 기록과 대조합니다.',
    },
  ],
  structureTitle: '템플릿 구성과 검증',
  structure: [
    {
      title: '작업별 스킬 32개',
      icon: 'iac',
      source: { label: 'DevOps 스킬 목록', href: file('README.md#devops-스킬') },
      description: '전체 스킬 중 운영 점검에 필요한 9개를 따로 정리했습니다. Kubernetes 장애 진단, PostgreSQL 실행 계획 분석, Ansible 재실행 시 변경 범위 검토 등이 포함됩니다.',
    },
    {
      title: '전문 에이전트 3종',
      icon: 'backend',
      source: { label: '.codex/agents/', href: directory('.codex/agents') },
      description: '코드 탐색, 변경 검토, 공식 문서 조사를 분리했습니다. 각 역할에 파일을 수정하지 않도록 지시하며, 실제 권한은 상위 세션을 따릅니다.',
    },
    {
      title: '필요할 때만 켜는 MCP 서버',
      icon: 'devops',
      source: { label: '.codex/config.toml', href: file('.codex/config.toml') },
      description: 'Windows, macOS, Linux에서 같은 설정을 씁니다. GitHub, Context7, Exa, Playwright는 기본으로 꺼 두고 해당 세션에 필요한 서버만 켭니다.',
    },
    {
      title: '오프라인 검증',
      icon: 'certificate',
      source: { label: 'scripts/', href: directory('scripts') },
      description: '설정 문법과 역할별 파일 경로를 검사합니다. 테스트용 키로 각 MCP 서버에 필요한 인증 정보만 전달되는지도 확인합니다.',
    },
  ],
  workflowTitle: '작업 규모별 검증 절차',
  workflowSource: { label: 'AGENTS.md', href: file('AGENTS.md') },
  workflowDescription: '수정 전에 변경 범위와 이유, 영향, 검증 방법을 공유하고 승인받도록 정했습니다.',
  workflows: [
    {
      id: 'small',
      label: '소형 작업',
      description: '영향 범위가 분명한 수정은 메인 에이전트가 직접 처리합니다.',
      steps: ['관련 파일 확인', '수정', '영향 범위 검사'],
    },
    {
      id: 'medium',
      label: '중형 작업',
      description: '변경한 동작을 테스트하고 직접 리뷰한 뒤 빌드가 필요한 프로젝트는 한 번 빌드합니다.',
      steps: ['계획', '구현', '동작 테스트', '자체 리뷰', '필요 시 빌드'],
      note: '별도 조사나 검토가 필요하면 전문 에이전트를 최대 1개 사용합니다.',
    },
    {
      id: 'large',
      label: '대형·고위험 작업',
      description: '여러 서비스에 영향을 주는 변경은 구현 전에 실패 사례를 재현하고, 전문 리뷰와 통합 테스트를 거칩니다.',
      steps: ['설계', '실패 사례 재현', '구현', '전문 리뷰', '통합 테스트·빌드'],
      note: '세션당 전문 에이전트는 최대 2개까지 병렬로 실행하고, 작업 위임은 한 단계로 제한했습니다.',
    },
  ],
}
