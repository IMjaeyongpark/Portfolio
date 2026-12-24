import gitopsArchitecture from '../assets/projects/gitops-architecture.png'
import gitopsPipeline from '../assets/projects/gitops-pipeline.png'
import streamingPartnerArchitecture from '../assets/projects/streaming-partner-architecture.png'
import hypervIacArchitecture from '../assets/projects/hyperv-iac-architecture.png'
import gitopsOptimized from '../assets/projects/gitops-architecture.webp'
import hypervOptimized from '../assets/projects/hyperv-iac-architecture.webp'
import streamingOptimized from '../assets/projects/streaming-partner-architecture.webp'
import hypervThumbnail from '../assets/projects/hyperv-iac-architecture-thumbnail.webp'
import streamingThumbnail from '../assets/projects/streaming-partner-architecture-thumbnail.webp'
import { sortProjects } from './sortProjects'

const projectItems = [
  {
    slug: 'subway-data-open',
    cover: { icon: 'database', subtitle: '실시간 혼잡도 수집 · 데이터 개방' },
    experience: '실무',
    status: '사업 완료',
    title: '서울교통공사 지하철 실시간 혼잡도 데이터 개방 사업',
    description: '공공데이터포털에 지하철 혼잡도 데이터를 제공하기 위해 폐쇄망에 실시간 수집 환경을 구축하고 기존 Open\u00a0API를 이관했습니다.',
    outcome: '사용자 페이지와 관리자 페이지를 따로 구현했습니다. 관리자는 한 화면에서 공개 API와 NiFi 수집 플로우를 관리할 수 있습니다.',
    period: '2026.07 — 2026.12 (6개월)',
    skills: ['Spring Boot', 'Apache NiFi 2.12.0', 'PostgreSQL 17.7', 'RHEL 9.8', 'Python', 'Paramiko', 'SFTP', 'Neo4j'],
    purpose: '여러 시스템에서 수집한 실시간 혼잡도 데이터를 정제해 공공데이터포털에서 Open\u00a0API로 제공하는 사업입니다.',
    role: [
      '주요 역할 — 백엔드 개발, 데이터 수집·검증, 폐쇄망 인프라 구축 및 서비스 배포',
      '보조 역할 — 사용자·관리자 화면 개발, 시스템 설계서와 운영자 매뉴얼 작성 참여',
    ],
    workflow: ['실시간 데이터 수집', '바이너리 파싱', 'DB 적재', 'Open API 제공'],
    details: [
      {
        title: '폐쇄망 서버 재구축과 서비스 배포',
        text: '보안 취약점을 개선하기 위해 RHEL 8.5 서버에 RHEL 9.8을 새로 설치하고 PostgreSQL 17.7과 Neo4j를 구성했습니다. WebtoB·JEUS·Nginx 환경에 서비스를 배포하고 L4로 부하를 분산했습니다.',
      },
      {
        title: 'NiFi 분리와 운영 자동화',
        text: 'DB 서버에서 NiFi와 NiFi Registry를 분리하고 기존 플로우를 NiFi 2.12.0으로 이관했습니다. systemd로 DB와 수집 서비스의 자동 기동을 설정하고, 플로우 버전 관리와 장애 시 롤백·데이터 재처리 절차를 마련했습니다.',
      },
      {
        title: '파일 오프셋을 이용한 증분 수집',
        text: 'NFS 사용이 제한돼 Python과 Paramiko로 마지막 수집 위치부터 로그를 이어 읽는 방식을 설계하고 NiFi 스케줄에 연결했습니다. SFTP·SSH·UDP로 수집한 바이너리 데이터를 파싱했습니다.',
      },
      {
        title: '원천 로그 검증과 개방 DB 이관',
        text: '원천 로그 약 387만 행을 검증해 시간 정보 오류와 중복 기록 총 51,723건을 식별하고 중복 적재 방지 로직을 설계했습니다. PostgreSQL에 개방 DB를 설계하고 MariaDB의 데이터를 이관했습니다.',
      },
      {
        title: '사용자·관리자 페이지 분리 구현',
        text: 'Spring Boot와 Thymeleaf로 사용자 페이지와 관리자 페이지를 각각 구현했습니다. 관리자 페이지에는 공개 API 관리 기능을 만들고, NiFi REST API를 연동해 수집 플로우도 관리할 수 있도록 했습니다.',
      },
    ],
    troubleshooting: [
      {
        title: '활성 서버 전환 후 SFTP 접속 실패',
        problem: '두 SFTP 서버가 가상 IP(VIP) x.x.x.57을 공유하는 Active–Standby 구성에서 활성 서버가 58번에서 59번으로 바뀌면 연결에 실패했습니다.',
        cause: '두 서버의 SSH 호스트 키가 서로 달랐습니다. 클라이언트의 known_hosts에는 해당 VIP에 58번 서버의 키만 등록돼 있었습니다.',
        solution: '59번 서버의 SSH 호스트 공개 키를 별도로 받았습니다. 58번 서버의 키로 검증에 실패하면 미리 받은 59번 서버의 키로 다시 검증하도록 구현했습니다.',
      },
    ],
    github: '',
    architecture: '',
    architectureAlt: '',
    images: [],
  },
  {
    slug: 'hyper-v-iac',
    experience: '사내 테스트',
    status: '구축 완료 · 사내 테스트 환경에서 사용 중',
    outcome: '3개 프로젝트에 IaC 적용 · 총 8개 VM 생성·관리 중',
    tone: 'blue',
    title: 'Hyper-V 테스트 VM 생성·설정 자동화',
    description: '프로젝트마다 반복하던 WEB·WAS·DB 테스트 VM 생성과 초기 설정을 코드로 재사용하도록 자동화했습니다.',
    period: '2026.08 — 2026.09',
    skills: ['Hyper-V', 'Rocky Linux', 'Terraform', 'Ansible', 'Packer', 'PowerShell', 'IaC'],
    purpose: '신규 프로젝트마다 반복하던 WEB·WAS·DB 테스트 서버 준비를 공통 이미지와 프로젝트별 설정으로 재사용하기 위한 환경입니다.',
    role: [
      '인프라 자동화 — Terraform·PowerShell 기반 VM 생성·변경·삭제 구성',
      '서버 설정 자동화 — Packer 기본 이미지 및 Ansible 초기 설정 구성',
      '환경 관리·검증 — 프로젝트별 설정·상태 분리 및 VM·IP 충돌 검사',
    ],
    workflow: ['기본 이미지 준비', '프로젝트별 서버 정의', 'VM 생성', 'OS 초기 설정'],
    details: [
      { text: 'Packer로 공통 OS 이미지를 준비하고, VM별 사양과 IP는 servers.yml로 분리해 프로젝트마다 재사용하도록 했습니다.', sources: ['packer'] },
      '사내 버전은 Terraform에서 PowerShell을 실행해 기본 디스크 복제와 Hyper-V VM 생성을 연결했습니다.',
      { text: 'VM 생성 후 Ansible로 고정 IP·Docker·디스크 확장·SSH·방화벽 초기 설정을 적용하도록 구성했습니다.', sources: ['ansible'] },
      '프로젝트별 설정·Terraform 상태를 분리하고 VM 이름·IP 중복과 비관리 VM·디스크 충돌을 검사하도록 했습니다. 사내 버전은 생성·삭제와 설정 재적용을 분리해 기존 VM을 보호하도록 구성하고, 충돌·재적용·삭제 흐름의 모의 테스트 코드를 작성했습니다.',
    ],
    evidenceNote: '아래 링크는 사내 적용 버전과 구현 방식이 다른 공개 템플릿입니다.',
    evidenceScope: [
      { title: '구현 방식', description: '사내는 Terraform·PowerShell, 공개 템플릿은 taliesins/hyperv Provider로 VM·디스크를 관리합니다. 사내 적용 실적과 공개 버전의 검증 범위는 구분합니다.' },
      { title: '확인 범위', description: '공개 자료는 설정·정적 검사 스크립트이며 README에는 테스트 중으로 명시했습니다. 실제 VM 생성·접속·삭제 성공 로그나 사내 모의 테스트 결과는 포함하지 않습니다.' },
    ],
    versionInfo: [
      { title: '공개 템플릿의 지정 버전', description: 'Terraform Hyper-V Provider 1.2.1 · Packer Hyper-V 플러그인 1.1.5. Terraform·Packer 본체의 설치 버전과는 구분합니다.' },
    ],
    evidence: [
      { id: 'readme', label: '공개 README · 구성·실행 절차', url: 'https://github.com/IMjaeyongpark/rocky-hyperv-template/blob/5708f74fa20322e19729bdfb27355096f7060f9e/README.md', description: '템플릿 구조와 실행·테스트 범위' },
      { id: 'packer', shortLabel: 'Packer 이미지 설정', label: 'Packer · Rocky Linux 기본 이미지', url: 'https://github.com/IMjaeyongpark/rocky-hyperv-template/blob/5708f74fa20322e19729bdfb27355096f7060f9e/packer/rocky9.pkr.hcl', description: 'hashicorp/hyperv 플러그인 1.1.5 지정, 이미지 초기 설정과 SSH 연결 구성' },
      { id: 'terraform', shortLabel: '공개 Terraform 리소스', label: 'Terraform · 공개 버전 VM·VHDX 리소스', url: 'https://github.com/IMjaeyongpark/rocky-hyperv-template/blob/5708f74fa20322e19729bdfb27355096f7060f9e/terraform/main.tf', description: '사내 PowerShell 생성 방식과 다른 Hyper-V Provider 구현' },
      { id: 'provider', supplemental: true, shortLabel: 'Provider·상태 설정', label: 'Terraform · Provider 버전·상태 backend', url: 'https://github.com/IMjaeyongpark/rocky-hyperv-template/blob/5708f74fa20322e19729bdfb27355096f7060f9e/terraform/versions.tf', description: 'taliesins/hyperv 1.2.1과 local backend 선언' },
      { id: 'ansible', shortLabel: 'Ansible OS 설정', label: 'Ansible · 네트워크·Docker·디스크·SSH 설정', url: 'https://github.com/IMjaeyongpark/rocky-hyperv-template/blob/5708f74fa20322e19729bdfb27355096f7060f9e/ansible/roles/rocky_server/tasks/main.yml', description: '게스트 초기 설정 작업과 설정 확인 명령' },
      { id: 'checks', supplemental: true, label: '정적 검사 · 설정·중복·실행 전 점검', url: 'https://github.com/IMjaeyongpark/rocky-hyperv-template/blob/5708f74fa20322e19729bdfb27355096f7060f9e/scripts/validate.ps1', description: '설정 유효성과 실행 전 충돌 검사 스크립트' },
    ],
    github: 'https://github.com/IMjaeyongpark/rocky-hyperv-template',
    architecture: hypervIacArchitecture,
    architectureOptimized: hypervOptimized,
    architectureThumbnail: hypervThumbnail,
    architectureWidth: 1536,
    architectureHeight: 1024,
    architectureAlt: 'Packer로 Rocky Linux 기본 이미지를 만들고 Terraform과 Ansible로 Hyper-V 가상 머신을 구성하는 IaC 흐름',
    images: [],
  },
  {
    slug: 'gitops-devops',
    experience: '개인 프로젝트',
    status: '개인 환경 구축 완료',
    outcome: '공개 배포 설정에서 백엔드·프론트엔드 태그와 소스 커밋 ID 연결 확인',
    tone: 'lime',
    title: 'Kubernetes GitOps 배포 파이프라인 구축',
    description: '애플리케이션 변경을 이미지 빌드와 배포 설정 갱신으로 연결하는 개인 GitOps 환경을 구축했습니다.',
    period: '2026.06 — 2026.08',
    skills: ['GCP', 'Kubernetes', 'Jenkins', 'Nexus', 'Argo CD', 'Helm', 'Prometheus', 'Grafana', 'GitHub App'],
    purpose: '소스 변경부터 이미지 저장·배포 설정 갱신까지 연결하고, 배포 버전을 Git 이력으로 관리하기 위한 개인 구축 환경입니다.',
    role: [
      'CI 구축 — Jenkins·Nexus 기반 빌드·이미지 저장 파이프라인 구성',
      '배포 자동화 — Helm·Argo CD 기반 GitOps 배포 흐름 구성',
      '인프라 구성 — GCP VM 기반 Kubernetes 클러스터 구축',
      '모니터링 구성 — Prometheus·Grafana Helm 설정 및 Argo CD 연동',
    ],
    workflow: ['애플리케이션 코드 변경', 'Jenkins 빌드·테스트', 'Nexus 이미지 저장', 'Helm 이미지 태그 갱신', 'Argo CD 동기화'],
    details: [
      { text: '애플리케이션과 배포 저장소를 분리했습니다. Jenkinsfile에서 백엔드는 Gradle 빌드와 테스트(./gradlew clean build), 프론트엔드는 npm run build만 실행하도록 구성했습니다.', sources: ['jenkins'] },
      { text: '소스 커밋의 Short Hash를 두 이미지의 공통 태그로 사용해 Nexus에 저장하도록 했습니다. Jenkins가 별도 배포 저장소의 values.yaml에 backendTag·frontendTag를 갱신하고 커밋·푸시해 소스와 배포 버전을 연결합니다.', sources: ['jenkins', 'tags'] },
      { text: 'Argo CD는 배포 저장소의 main 브랜치·Helm 경로를 추적하도록 설정했습니다. Deployment는 갱신된 태그를 참조하며, 백엔드 Actuator와 프론트엔드 / 경로에 Readiness·Liveness Probe를 정의했습니다.', sources: ['argocd', 'backend-deployment', 'frontend-deployment'] },
      { text: '인증 정보를 코드와 분리하기 위해 Nexus는 Jenkins Credentials, GitHub는 빌드 시 발급하는 GitHub App Token으로 접근하도록 구성했습니다.', sources: ['jenkins'] },
      { text: 'Prometheus·Grafana의 Helm 값과 Argo CD Application을 작성했습니다.', sources: ['monitoring'] },
    ],
    improvements: [
      'GitOps 흐름 연결을 우선해 하나로 구성한 Jenkins 파이프라인은 향후 백엔드·프론트엔드의 변경·배포 주기에 맞춰 분리를 고려하고 있습니다.',
      '프론트엔드 테스트 실행과 배포 실패·이전 이미지 복구 시나리오는 추가 검증 대상입니다.',
    ],
    evidenceNote: '검토한 커밋의 빌드·배포 설정입니다. 공개 values.yaml의 두 이미지 태그가 소스 커밋 1e209a0을 가리키는 것을 확인했습니다.',
    evidenceScope: [
      { title: '확인 범위', description: '코드·설정의 연결을 확인한 범위입니다. 실행 로그를 통한 테스트 통과·동기화·장애 복구 검증이나 실제 지표 수집·알림 운영 성과와는 구분합니다.' },
    ],
    versionInfo: [
      { title: '백엔드 설정 버전', description: '공개 Gradle 설정 기준 Spring Boot 3.5.9, Kotlin 2.1.21, Java 17 toolchain을 사용하며, Wrapper는 Gradle 9.0.0으로 지정했습니다.' },
      { title: '프론트엔드 잠금 버전', description: '공개 package-lock.json 기준 React 19.2.6 · TypeScript 5.9.3 · Vite 5.4.21입니다.' },
    ],
    evidence: [
      { id: 'jenkins', shortLabel: 'Jenkinsfile', label: 'Jenkinsfile · 빌드 명령·이미지 저장·태그 갱신', url: 'https://github.com/IMjaeyongpark/deploy-history-app/blob/1e209a073365e52a685dcfe9e6cbecf9373f71e0/Jenkinsfile', description: '백엔드 Gradle 빌드와 프론트엔드 빌드 명령, Nexus·배포 저장소 연결' },
      { id: 'gradle', supplemental: true, shortLabel: 'Gradle 테스트 설정', label: 'Gradle · 백엔드 JUnit Platform 설정', url: 'https://github.com/IMjaeyongpark/deploy-history-app/blob/1e209a073365e52a685dcfe9e6cbecf9373f71e0/backend/build.gradle.kts', description: '테스트 의존성과 Test 태스크 설정' },
      { id: 'frontend', supplemental: true, shortLabel: '프론트엔드 스크립트', label: '프론트엔드 · build와 test 스크립트', url: 'https://github.com/IMjaeyongpark/deploy-history-app/blob/1e209a073365e52a685dcfe9e6cbecf9373f71e0/frontend/package.json', description: '빌드·테스트 명령과 의존성 선언' },
      { id: 'frontend-lock', supplemental: true, label: '프론트엔드 · 의존성 잠금 버전', url: 'https://github.com/IMjaeyongpark/deploy-history-app/blob/1e209a073365e52a685dcfe9e6cbecf9373f71e0/frontend/package-lock.json', description: 'React 19.2.6 · TypeScript 5.9.3 · Vite 5.4.21' },
      { id: 'gradle-wrapper', supplemental: true, label: 'Gradle Wrapper · 빌드 도구 버전', url: 'https://github.com/IMjaeyongpark/deploy-history-app/blob/1e209a073365e52a685dcfe9e6cbecf9373f71e0/backend/gradle/wrapper/gradle-wrapper.properties', description: 'Gradle 9.0.0 배포본 지정' },
      { id: 'tags', shortLabel: 'Helm 이미지 태그', label: 'Helm values · backendTag·frontendTag', url: 'https://github.com/IMjaeyongpark/deploy-history-manifest/blob/808878b1e6abf1e65cd5846bfecdc5580004eac5/helm/values.yaml', description: '두 이미지의 배포 버전을 커밋 ID로 연결한 설정' },
      { id: 'argocd', shortLabel: 'Argo CD Application', label: 'Argo CD · 추적 브랜치·경로·동기화 정책', url: 'https://github.com/IMjaeyongpark/deploy-history-manifest/blob/808878b1e6abf1e65cd5846bfecdc5580004eac5/argocd/application.yaml', description: 'main 브랜치, helm 경로와 automated 정책' },
      { id: 'backend-deployment', shortLabel: '백엔드 Deployment·Probe', label: '백엔드 Deployment · 이미지·Actuator Probe', url: 'https://github.com/IMjaeyongpark/deploy-history-manifest/blob/808878b1e6abf1e65cd5846bfecdc5580004eac5/helm/templates/backend-deployment.yaml', description: '이미지 태그 참조 및 readiness/liveness 경로 정의' },
      { id: 'frontend-deployment', shortLabel: '프론트엔드 Deployment·Probe', label: '프론트엔드 Deployment · 이미지·HTTP Probe', url: 'https://github.com/IMjaeyongpark/deploy-history-manifest/blob/808878b1e6abf1e65cd5846bfecdc5580004eac5/helm/templates/frontend-deployment.yaml', description: '프론트엔드 이미지 태그와 / 경로의 상태 확인 설정' },
      { id: 'monitoring', supplemental: true, shortLabel: '모니터링 Helm 값', label: '모니터링 Helm · Prometheus·Grafana 설정', url: 'https://github.com/IMjaeyongpark/deploy-history-manifest/blob/808878b1e6abf1e65cd5846bfecdc5580004eac5/monitoring/values-monitoring.yaml', description: '컴포넌트 활성화와 자원 설정' },
      { supplemental: true, label: '배포 저장소 README', url: 'https://github.com/IMjaeyongpark/deploy-history-manifest/blob/808878b1e6abf1e65cd5846bfecdc5580004eac5/README.md', description: '저장소 구조와 Helm·Argo CD 적용 절차' },
    ],
    github: '',
    links: [
      { label: 'Application', url: 'https://github.com/IMjaeyongpark/deploy-history-app' },
      { label: 'Manifest', url: 'https://github.com/IMjaeyongpark/deploy-history-manifest' },
      { label: 'Project Article', url: 'https://undergrounddev.tistory.com/19' },
      { label: 'Figma', url: 'https://www.figma.com/design/5l6SJI7bQfSXs783Fsslby/Untitled?node-id=0-1&t=HSZxkm7IFNteKsCM-1' },
    ],
    architecture: gitopsArchitecture,
    architectureOptimized: gitopsOptimized,
    architectureWidth: 1507,
    architectureHeight: 637,
    architectureAlt: 'GCP Kubernetes, Jenkins, Nexus, Argo CD, Prometheus, Grafana로 구성한 GitOps CI/CD Architecture',
    images: [
      {
        src: gitopsPipeline,
        width: 1286,
        height: 219,
        alt: 'Code Push부터 Jenkins CI, Nexus Image Push, Argo CD Sync, Kubernetes 배포, Monitoring으로 이어지는 Pipeline',
        caption: 'GitOps 배포 흐름 개요 · 실행 결과가 아닌 구성도',
      },
    ],
  },
  {
    slug: 'public-data-open-api',
    cover: { icon: 'database', title: '발전소 데이터 개방 사업', subtitle: '온프레미스 배포 · API 연동' },
    experience: '실무',
    status: '구축 완료',
    title: '발전소 데이터 개방 사업',
    description: '공공데이터포털에 발전소 데이터를 제공하는 Open\u00a0API를 온프레미스에 배포하고 Nginx로 DMZ와 내부망 간 요청을 중계했습니다.',
    outcome: '사용자 페이지와 관리자 페이지를 따로 구현했습니다. 하자보수 과정에서는 조회 조건에 맞춰 인덱스와 테이블 파티션 구조를 재설계했습니다.',
    period: '2025.10 — 2025.12',
    maintenancePeriod: '2026.01 — 2026.12',
    sortPeriod: '2025.10 — 2025.12',
    skills: ['Docker', 'Rocky Linux', 'Nginx', 'PostgreSQL', 'Spring Boot', 'Spring Batch', 'React'],
    purpose: '외부망과 내부망이 분리된 환경에서 발전소 데이터를 주기적으로 수집·가공해 공공데이터포털에서 Open\u00a0API로 제공하는 사업입니다.',
    role: [
      '배포·운영 — Rocky Linux 서버에 Docker 이미지 배포 및 Nginx API 중계 설정',
      '데이터 처리·DB 설계 — Spring Batch 수집·적재 작업 구성 및 인덱스·파티션 재설계',
      '웹 개발 — 사용자·관리자 화면 개발 및 React 기반 조회·관리 기능 유지보수',
    ],
    details: [
      {
        title: '망 분리 환경의 API 연동',
        text: '애플리케이션을 Docker 이미지로 만들어 온프레미스 Rocky Linux 서버에 배포했습니다. DMZ와 내부망 간 API 요청은 Nginx로 중계하고, 연동에 문제가 생기면 포트와 방화벽 설정을 점검했습니다.',
      },
      {
        title: '사용자·관리자 페이지 분리 구현',
        text: '데이터를 조회하는 사용자 페이지와 데이터를 관리하는 관리자 페이지를 각각 구현했습니다. 구축 후에는 React 기반 조회·관리 기능을 유지보수했습니다.',
      },
      {
        title: '정기 데이터 적재와 조회 구조 개선',
        text: 'Spring Batch로 발전소 데이터를 주기적으로 수집·정제·적재하도록 구성했습니다. 하자보수 과정에서 조회 조건을 분석해 인덱스와 테이블 파티션 구조를 다시 설계했습니다.',
      },
    ],
    troubleshooting: [],
    github: '',
    architecture: '',
    architectureAlt: '',
    images: [],
  },
  {
    slug: 'streaming-partner',
    experience: '대학 프로젝트',
    status: '팀 프로젝트 완료',
    tone: 'cyan',
    title: '나의 방송파트너',
    description: '플랫폼마다 나뉜 채팅을 한 화면에서 받도록 API를 구성하고 Spring 백엔드 배포를 자동화했습니다.',
    period: '2023.03 — 2024.06',
    skills: ['AWS EC2', 'GitHub Actions', 'AWS CodeDeploy', 'AWS S3', 'Spring Boot', 'Java', 'Flask', 'Python', 'SSE', 'JWT', 'PostgreSQL', 'MongoDB Atlas'],
    purpose: '여러 방송 플랫폼의 실시간 채팅과 감정 분석 결과를 한 화면에서 확인하는 팀 프로젝트입니다.',
    role: [
      '백엔드 개발 — Flask·SSE 기반 플랫폼별 실시간 채팅 API 구현',
      '배포 자동화 — GitHub Actions·S3·CodeDeploy 기반 EC2 배포 구성',
      '백엔드 개발 — Spring Boot 기반 인증·방송 데이터 관리 API 구현',
      '데이터·API 연동 — MongoDB·PostgreSQL 저장 구조 및 외부 분석 API 연결',
    ],
    details: [
      'GitHub Actions 빌드 → S3 저장 → CodeDeploy의 EC2 배포 흐름을 구성했습니다. 환경 설정은 Secrets로 주입하고 설치·시작 절차는 배포 스크립트로 관리했습니다.',
      '3개 플랫폼의 채팅 수집 API를 Flask로 구성하고 SSE로 클라이언트에 전달했습니다. 유튜브·치지직 채팅에는 외부 감정 분석 API의 결과를 함께 전달했습니다.',
      'Spring Boot로 JWT 인증·토큰 재발급·방송 데이터 관리 API를 구현하고 MongoDB·PostgreSQL 저장 구조를 구성했습니다.',
    ],
    achievements: [
      '결과물을 바탕으로 논문 3편을 작성했고, 교내외 공모전에서 대상을 포함해 총 10회 수상했습니다.',
    ],
    github: '',
    links: [
      { label: 'Spring Backend', url: 'https://github.com/IMjaeyongpark/MyBroadcastPartner-Spring' },
      { label: 'Flask Chat API', url: 'https://github.com/IMjaeyongpark/MyBroadcastPartner-Flask' },
      { label: 'Demo Video', url: 'https://www.youtube.com/watch?v=g4iZemAs8WM' },
    ],
    video: {
      youtubeId: 'g4iZemAs8WM',
      title: '라이브 채팅 감정 분석 기술 프로젝트 소개 영상',
    },
    versionInfo: [
      { title: '공개 소스 설정 버전', description: 'Spring Boot 3.2.1 · Java 17 컴파일 설정 · Gradle Wrapper 8.5 · Flask 3.0.3(requirements.txt)' },
    ],
    evidence: [
      { label: 'Spring 백엔드 · 프레임워크·Java 설정', url: 'https://github.com/IMjaeyongpark/MyBroadcastPartner-Spring/blob/86ac0c25cb8150d0a0f1959d78e9aadb0c3b3bb4/build.gradle', description: 'Spring Boot 3.2.1 · Java sourceCompatibility 17' },
      { supplemental: true, label: 'Spring 백엔드 · Gradle Wrapper 버전', url: 'https://github.com/IMjaeyongpark/MyBroadcastPartner-Spring/blob/86ac0c25cb8150d0a0f1959d78e9aadb0c3b3bb4/gradle/wrapper/gradle-wrapper.properties', description: 'Gradle 8.5 배포본 지정' },
      { supplemental: true, label: 'Flask 채팅 API · 의존성 지정 버전', url: 'https://github.com/IMjaeyongpark/MyBroadcastPartner-Flask/blob/5313067a002c9674a08cb9fab3a0619f9beef3ac/python/requirements.txt', description: 'Flask 3.0.3 지정 및 채팅 API 의존성 목록' },
      { label: 'Spring 백엔드 배포 Workflow', url: 'https://github.com/IMjaeyongpark/MyBroadcastPartner-Spring/blob/main/.github/workflows/main.yml', description: '빌드 결과물을 S3에 저장하고 CodeDeploy에 배포를 요청하는 구성' },
    ],
    architecture: streamingPartnerArchitecture,
    architectureOptimized: streamingOptimized,
    architectureThumbnail: streamingThumbnail,
    architectureWidth: 5671,
    architectureHeight: 3803,
    architectureAlt: 'AWS 기반 나의 방송파트너 서비스 아키텍처',
    images: [],
  },
]

export const projects = sortProjects(projectItems)
