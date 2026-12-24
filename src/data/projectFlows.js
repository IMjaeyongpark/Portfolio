export const projectFlows = [
  {
    slug: 'hyper-v-iac',
    label: 'VM 자동화',
    icon: 'iac',
    section: 'implementation',
    layout: 'provisioning',
    initial: 2,
    nodes: [
      {
        label: 'Packer',
        text: '서버마다 OS를 설치하는 과정을 줄이기 위해 Rocky Linux 기본 이미지를 만들었습니다.',
      },
      {
        label: 'Terraform',
        text: 'VM 사양과 IP를 servers.yml에 정의하고, 프로젝트별로 Terraform 상태를 분리했습니다.',
      },
      {
        label: 'Hyper-V',
        text: 'Terraform에서 PowerShell을 실행해 기본 디스크를 복제하고 테스트 VM 8대를 생성했습니다.',
      },
      {
        label: 'Ansible',
        text: '생성한 VM에 고정 IP와 Docker, SSH, 방화벽 설정을 적용하고 디스크를 확장하도록 구성했습니다.',
      },
    ],
  },
  {
    slug: 'gitops-devops',
    label: 'GitOps 배포',
    icon: 'devops',
    section: 'implementation',
    initial: 0,
    layout: 'pipeline',
    nodes: [
      {
        label: 'Jenkins', source: 'jenkins',
        text: 'Jenkins에 백엔드 Gradle 빌드·테스트와 프론트엔드 npm 빌드를 설정했습니다.',
      },
      {
        label: 'Nexus', source: 'jenkins',
        text: 'Jenkins가 두 이미지에 같은 소스 커밋 ID를 태그로 붙여 Nexus에 저장하도록 구성했습니다.',
      },
      {
        label: 'Helm', source: 'tags',
        text: 'Jenkins가 배포 저장소의 values.yaml에 두 이미지 태그를 갱신합니다. 확인한 태그는 1e209a0입니다.',
      },
      {
        label: 'Argo CD', source: 'argocd',
        text: 'Argo CD가 배포 저장소의 Helm 차트를 추적해 Kubernetes에 변경 사항을 동기화하도록 설정했습니다.',
      },
    ],
  },
  {
    slug: 'subway-data-open',
    label: 'SFTP 이중화',
    icon: 'server',
    caption: '지하철 혼잡도 데이터 수집 서버 전환',
    section: 'troubleshooting',
    layout: 'failover',
    initial: 0,
    nodes: [
      {
        label: '58번 서버',
        text: '가상 IP로 접속하면 처음에는 58번 서버가 응답했습니다. known_hosts에는 이 서버의 호스트 키만 등록돼 있었습니다.',
      },
      {
        label: '59번 서버',
        text: '59번으로 전환되면 기존 키 검증에 실패했습니다. 이때 미리 받은 59번 서버의 호스트 공개 키로 다시 검증하도록 구현했습니다.',
      },
    ],
  },
]
