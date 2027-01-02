export const projectFlows = [
  {
    slug: 'hyper-v-iac',
    label: 'VM 자동화',
    icon: 'iac',
    section: 'implementation',
    layout: 'provisioning',
    caption: 'Hyper-V 테스트 VM 구축 자동화',
    initial: 2,
    nodes: [
      {
        label: 'Packer',
        text: '서버마다 OS를 새로 설치하지 않도록 Packer로 Rocky Linux 기본 이미지 생성을 자동화했습니다.',
      },
      {
        label: 'Terraform',
        text: '프로젝트마다 VM 사양과 IP를 servers.yml에 정의하고 Terraform 상태 파일을 분리했습니다.',
      },
      {
        label: 'Hyper-V',
        text: '사내 3개 프로젝트에서 Terraform과 PowerShell로 기본 디스크를 복제해 테스트 VM 8대를 생성했습니다.',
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
    caption: 'Kubernetes 기반 GitOps 배포 자동화',
    nodes: [
      {
        label: 'Jenkins', source: 'jenkins',
        text: 'Jenkins에서 백엔드는 Gradle 빌드 중 테스트를 수행하고, 프론트엔드는 빌드만 실행하도록 설정했습니다.',
      },
      {
        label: 'Nexus', source: 'jenkins',
        text: '백엔드와 프론트엔드 이미지에 같은 Git 커밋 ID를 태그로 붙여 Nexus에 푸시하도록 구성했습니다.',
      },
      {
        label: 'Helm', source: 'tags',
        text: 'Jenkins가 배포 저장소의 helm/values.yaml에서 두 이미지 태그를 갱신한 뒤 변경 사항을 커밋하고 푸시합니다.',
      },
      {
        label: 'Argo CD', source: 'argocd',
        text: 'Argo CD가 배포 저장소의 변경 사항을 GCP에 직접 구축한 Kubernetes 클러스터에 자동으로 동기화합니다.',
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
        text: '같은 가상 IP(VIP)를 쓰는 두 서버의 SSH 호스트 키가 달랐습니다. 수집기에는 서버 A의 키만 등록돼 있었습니다.',
      },
      {
        label: '서버 B',
        text: '서버 B로 전환되면 키가 일치하지 않아 접속이 실패했습니다. 미리 받은 서버 B의 공개 키로 다시 검증해 해결했습니다.',
      },
    ],
  },
]
