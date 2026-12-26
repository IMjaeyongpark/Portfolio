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
        text: 'Jenkins 멀티브랜치 파이프라인에서 백엔드는 빌드와 테스트를, 프론트엔드는 빌드만 수행하도록 설정했습니다.',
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
    label: 'SFTP 서버 전환 대응',
    icon: 'server',
    caption: '지하철 혼잡도 수집 중 SFTP 접속 실패',
    section: 'troubleshooting',
    layout: 'failover',
    initial: 0,
    nodes: [
      {
        label: '서버 A',
        text: '두 서버가 가상 IP(VIP)를 공유했지만, known_hosts에는 서버 A의 SSH 호스트 키만 등록돼 있었습니다.',
      },
      {
        label: '서버 B',
        text: '서버 B로 전환되면 호스트 키가 달라 검증에 실패했습니다. 이때 미리 받은 서버 B의 공개 키로 다시 검증하도록 구현했습니다.',
      },
    ],
  },
]
