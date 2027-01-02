import gitopsArchitecture from '../assets/projects/gitops-architecture.png'
import gitopsPipeline from '../assets/projects/gitops-pipeline.png'
import streamingPartnerArchitecture from '../assets/projects/streaming-partner-architecture.png'
import hypervIacArchitecture from '../assets/projects/hyperv-iac-architecture.png'
import gitopsOptimized from '../assets/projects/gitops-architecture.webp'
import hypervOptimized from '../assets/projects/hyperv-iac-architecture.webp'
import streamingOptimized from '../assets/projects/streaming-partner-architecture.webp'
import hypervThumbnail from '../assets/projects/hyperv-iac-architecture-thumbnail.webp'
import streamingThumbnail from '../assets/projects/streaming-partner-architecture-thumbnail.webp'
import gisBuildingArchitecture from '../assets/projects/gis-3d-building-kt-cloud-architecture.png'
import gisOptimized from '../assets/projects/gis-3d-building-kt-cloud-architecture.webp'
import { sortProjects } from './sortProjects'

const gitopsSource = 'https://github.com/IMjaeyongpark/deploy-history-app/blob/1e209a073365e52a685dcfe9e6cbecf9373f71e0'

const projectItems = [
  {
    slug: 'subway-data-open',
    cover: { icon: 'train', subtitle: '실시간 혼잡도 수집 · 데이터 개방' },
    experience: '실무',
    status: '사업 완료',
    title: '서울교통공사 폐쇄망 인프라 재구축 및 실시간 데이터 수집 자동화',
    description: '지하철 혼잡도 데이터를 개방하기 위해 폐쇄망의 DB와 수집 환경을 재구성하고 열차 운행 로그 수집을 자동화했습니다.',
    outcome: '서버 전환 후에도 SSH 호스트 키를 검증할 수 있도록 수집기를 수정해 SFTP 접속 오류를 해결했습니다.',
    period: '2026.07 — 2026.12 (6개월)',
    skills: ['RHEL 9.8', 'Apache NiFi 2.12.0', 'Python', 'PostgreSQL 17.7', 'Neo4j', 'NiFi Registry', 'Paramiko', 'SFTP', 'Nginx', 'WebtoB', 'JEUS', 'MariaDB', 'Spring Boot', 'Thymeleaf'],
    purpose: '실시간 지하철 혼잡도와 안전시설 정보를 공공데이터포털에 제공하는 사업입니다. 폐쇄망에서 원천 데이터를 수집·검증하고, 운영자가 수집 흐름을 관리할 수 있는 환경이 필요했습니다.',
    role: [
      '인프라·배포 — OS 교체 이후 DB와 수집 서버 환경 재구성, 기존 Open\u00a0API 이관 및 서비스 배포',
      '데이터 처리·백엔드 — SFTP 증분 수집기와 NiFi 처리 흐름 개발, 데이터 이관·품질 검증 및 운영 기능 구현',
      '화면·문서 — 사용자·관리자 화면 개발과 시스템 설계서·운영자 매뉴얼 작성에 참여',
    ],
    workflow: ['운행 로그 수집', 'HEX 로그 해석', '품질 검증·적재', 'Open\u00a0API 제공'],
    details: [
      {
        title: 'OS 교체 이후 폐쇄망 DB 환경 재구성',
        text: '보안 취약점 개선을 위한 OS 교체(RHEL 8.5 → 9.8)가 끝난 뒤 서버 실행 환경을 재구성했습니다. 폐쇄망에서 RPM과 의존성 패키지로 PostgreSQL 17.7과 Neo4j를 설치했습니다. PostgreSQL 데이터 저장 경로를 분리하고 디렉터리 권한을 설정했습니다. postgresql.conf에서 접속을 받을 네트워크 인터페이스를 지정하고 pg_hba.conf에서 접근 범위와 인증 방식을 설정했습니다.',
      },
      {
        title: 'DB 서버에서 수집 서비스 분리',
        text: 'DB 서버에서 함께 실행되던 NiFi와 NiFi Registry를 별도 서버에 구축하고 기존 처리 흐름을 NiFi 2.12.0으로 이관했습니다. DB와 수집 서비스를 systemd에 등록해 부팅 시 자동으로 시작하도록 했습니다. NiFi Registry에서 Process Group별 버전을 관리하고 장애 시 이전 버전으로 되돌리는 절차와 데이터 재처리 절차를 마련했습니다.',
      },
      {
        title: '파일을 공유하지 않고 새로 쌓인 로그만 수집',
        text: '보안 정책상 NFS로 원천 파일을 공유하기 어려워 Python과 Paramiko로 SFTP 수집기를 개발했습니다. 일자별 로그 파일에서 마지막으로 읽은 위치를 기록하고, NiFi가 정해진 주기에 수집기를 실행할 때 그 위치부터 추가된 내용만 읽도록 했습니다.',
      },
      {
        title: '열차 운행 로그 해석과 적재 전 검증',
        text: 'SFTP와 UDP로 수집한 데이터에서 열차 운행 로그의 16진수(HEX) 구조를 분석해 편성번호, 열차번호, 역 코드와 객실별 혼잡도를 추출했습니다. 하루치 원천 로그 약 387만 행을 검증해 시간 정보 오류와 중복 기록 총 51,723건을 식별하고, 중복 적재를 방지하는 로직을 설계했습니다. 개방 DB는 PostgreSQL로 설계하고 기존 MariaDB 데이터를 이관했습니다.',
      },
      {
        title: '기존 L4 이중화 환경에 서비스 배포',
        text: '기존 L4 이중화 환경에서 WebtoB·JEUS·Nginx를 사용해 서비스를 배포했습니다. 내부 도메인을 매핑하고 Nginx에 인증서와 개인 키 경로를 지정해 HTTPS를 적용했습니다. 시스템 간 연결을 점검하고 서버별 역할, 통신 경로, 방화벽 정책과 장애 복구 절차를 문서화했습니다.',
      },
      {
        title: '관리자 화면에서 수집 흐름 제어',
        text: 'Spring Boot와 Thymeleaf로 사용자 화면과 관리자 화면을 나눠 개발했습니다. 운영자가 관리자 화면에서 Open\u00a0API와 데이터 수집 흐름을 함께 관리할 수 있도록 NiFi REST API를 연동했습니다.',
      },
    ],
    troubleshooting: [
      {
        title: '활성 서버 전환 시 SFTP 호스트 키 검증 실패',
        problem: '동일한 가상 IP(VIP)로 접속하는데도 이중화 서버의 활성 노드가 A에서 B로 바뀌면 로그 수집기의 SFTP 연결이 실패했습니다.',
        cause: '두 서버가 서로 다른 SSH 호스트 키를 반환했습니다. 수집기의 known_hosts에는 해당 VIP에 대해 서버 A의 키만 등록돼 있어 서버 B가 응답하면 키가 일치하지 않았습니다.',
        solution: '서버 B의 호스트 공개 키를 미리 받아 두고, 서버 A의 키와 일치하지 않을 때 서버 B의 키와 다시 대조하도록 Python 수집기를 수정했습니다.',
        result: 'SSH 호스트 키 검증을 유지하면서 활성 서버 전환에 따른 SFTP 접속 오류를 해결했습니다.',
      },
    ],
    github: '',
    architecture: '',
    architectureAlt: '',
    images: [],
  },
  {
    slug: 'hyper-v-iac',
    experience: '실무',
    status: '구축 완료 · 사용 중',
    title: 'IaC 기반 사내 Hyper-V 테스트 인프라 구축 자동화',
    description: '프로젝트마다 반복하던 웹·WAS·DB용 테스트 VM 생성과 Linux 초기 설정을 코드로 자동화했습니다.',
    outcome: '사내 3개 프로젝트에 적용해 테스트 VM 8대를 구축했으며, 현재도 이 방식으로 관리하고 있습니다.',
    period: '2026.08 — 2026.09',
    skills: ['Hyper-V', 'Packer', 'Terraform', 'Ansible', 'Rocky Linux', 'PowerShell'],
    purpose: '여러 프로젝트가 하나의 Hyper-V 환경을 함께 사용했습니다. 새 테스트 서버를 준비할 때 기존 VM과 디스크를 보호하면서 공통 설정을 재사용할 수 있도록 구축 절차를 표준화했습니다.',
    role: [
      '이미지·초기 설정 — Packer 이미지 빌드 자동화 및 Ansible 플레이북 작성',
      'VM 관리 — Terraform과 PowerShell을 연계해 Hyper-V VM 생성·변경·삭제 자동화',
      '변경 범위 검증 — 프로젝트별 상태 분리, 기존 자원과의 충돌 검사 및 모의 테스트 코드 작성',
    ],
    workflow: ['기본 이미지 생성', '서버 정의·충돌 검사', 'Hyper-V VM 생성', 'Linux 초기 설정'],
    details: [
      {
        title: '공통 이미지와 프로젝트별 설정 분리',
        text: '매번 OS를 설치하지 않도록 Packer로 Rocky Linux 기본 이미지 생성 과정을 코드화했습니다. 서버마다 달라지는 VM 사양과 IP 주소는 프로젝트별 servers.yml에 정의해 같은 이미지를 재사용했습니다.',
        sources: ['packer'],
      },
      {
        title: 'Terraform 상태 분리와 자원 충돌 사전 검사',
        text: '프로젝트별로 Terraform 상태 파일을 나눠 변경 대상을 구분했습니다. 다만 다른 프로젝트에서 만든 VM과 디스크는 현재 상태 파일만으로 확인할 수 없습니다. 생성 전에 기존 Hyper-V 자원과 요청한 설정을 대조해 VM 이름, IP 주소, 가상 디스크 경로가 겹치는지 검사하도록 했습니다.',
      },
      {
        title: 'VM 생성과 설정 재적용 분리',
        text: '사내 버전에서는 Terraform이 PowerShell을 실행해 기본 가상 디스크를 복제하고 Hyper-V에 VM을 생성하도록 구성했습니다. 설정만 다시 적용할 때 기존 VM을 삭제하거나 새로 만들지 않도록 실행 절차를 분리하고, 충돌·재적용·삭제 시나리오의 모의 테스트 코드를 작성했습니다.',
      },
      {
        title: 'Ansible로 서버 초기 설정 표준화',
        text: '새 VM에 고정 IP를 설정하고 Docker를 설치한 뒤 디스크 확장, SSH와 방화벽 설정을 적용하도록 Ansible 플레이북을 작성했습니다. VM 생성 후 같은 초기 설정 절차를 프로젝트별로 반복해서 사용할 수 있습니다.',
        sources: ['ansible'],
      },
    ],
    evidenceNote: '사내 3개 프로젝트에 적용한 버전과 공개 템플릿은 VM 생성 방식이 다릅니다.',
    evidenceScope: [
      { title: '구현 방식', description: '사내에서는 Terraform과 PowerShell을 연계했습니다. 공개 템플릿은 taliesins/hyperv Provider로 VM과 디스크를 관리합니다.' },
      { title: '확인 범위', description: '공개 템플릿은 README 기준 테스트 중입니다. 아래 자료에서 구성 파일과 정적 검사 스크립트를 확인할 수 있습니다. 실제 VM 생성·접속·삭제 로그와 사내 모의 테스트 결과는 포함하지 않습니다.' },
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
    title: 'Kubernetes 기반 CI/CD 및 GitOps 배포 자동화 환경 구축',
    description: 'GCP에 Kubernetes 클러스터를 직접 구축하고 코드 변경부터 이미지 빌드와 배포까지 자동화했습니다.',
    outcome: '백엔드와 프론트엔드 이미지에 같은 Git 커밋 ID를 태그로 붙여 배포 설정에서 소스 버전을 추적할 수 있습니다.',
    period: '2026.06 — 2026.08',
    skills: ['Kubernetes', 'Jenkins', 'Nexus', 'Argo CD', 'GCP', 'Rocky Linux', 'Calico', 'Docker', 'Helm', 'GitHub', 'GitHub App', 'Prometheus', 'Grafana'],
    purpose: '소스 변경이 어떤 이미지로 만들어지고 클러스터에 어떻게 반영되는지 직접 확인하기 위한 개인 프로젝트입니다. 애플리케이션 코드와 배포 설정을 별도 저장소로 나눠 각각의 변경 이력을 Git에서 관리했습니다.',
    role: [
      '클러스터 구축 — GCP VM 구성, Kubernetes 설치 및 Calico 기반 Pod 네트워크 구성',
      'CI 구축 — GitHub App과 Jenkins 연동, 빌드·테스트 단계 구성 및 Nexus 이미지 저장 자동화',
      'GitOps 배포 — Helm 템플릿 작성, 이미지 태그 갱신 및 Argo CD 자동 동기화 설정',
      '모니터링 설정 — Prometheus·Grafana 배포를 위한 Helm 설정 작성',
    ],
    workflow: ['소스 코드 변경', 'Jenkins 빌드·테스트', 'Nexus 이미지 저장', 'Helm 태그 갱신', 'Argo CD 동기화'],
    details: [
      {
        title: 'GCP에 Kubernetes 클러스터 직접 구축',
        text: 'GCP Compute Engine의 Rocky Linux VM에 컨트롤 플레인 노드 1대와 워커 노드 2대를 구성했습니다. 노드 간 Pod 통신을 위해 Calico CNI를 설치하고, 빌드 작업을 수행할 Jenkins 서버를 별도로 구성했습니다.',
      },
      {
        title: '브랜치별 빌드와 테스트 범위',
        text: 'GitHub App과 Jenkins 멀티브랜치 파이프라인을 연동해 브랜치별 Jenkinsfile을 읽도록 했습니다. 백엔드는 ./gradlew clean build 과정에서 테스트를 수행하고, 프론트엔드는 npm run build로 빌드만 실행하도록 설정했습니다.',
        sources: ['jenkins', 'multibranch', 'gradle'],
      },
      {
        title: 'Docker 이미지의 빌드 환경과 실행 환경 분리',
        text: 'Jenkins에서 Docker-in-Docker로 이미지를 빌드했습니다. 실행 이미지에 빌드 도구를 남기지 않기 위해 멀티스테이지 빌드를 사용했습니다. 백엔드는 Eclipse Temurin 17 JDK에서 Gradle bootJar로 만든 JAR 파일을 JRE 이미지에 복사하고, 프론트엔드는 Node.js 20에서 빌드한 정적 파일을 Nginx 이미지에 복사했습니다.',
        sources: ['backend-dockerfile', 'frontend-dockerfile'],
      },
      {
        title: '소스 커밋과 배포 이미지 연결',
        text: 'Jenkins에서 git rev-parse --short HEAD로 얻은 커밋 ID를 두 이미지의 공통 태그로 사용해 Nexus 비공개 레지스트리에 푸시했습니다. 이어서 배포 저장소의 helm/values.yaml에서 backendTag와 frontendTag를 갱신하고 변경 사항을 커밋·푸시하도록 구성했습니다.',
        sources: ['jenkins', 'tags'],
      },
      {
        title: '서비스별 리소스 정의와 Argo CD 자동 동기화',
        text: '하나의 Helm 차트 안에서 백엔드·프론트엔드·PostgreSQL의 Deployment와 Service 템플릿을 분리했습니다. Argo CD가 배포 저장소 main 브랜치의 helm 경로를 추적하고, 이미지 태그 변경을 클러스터에 자동으로 동기화하도록 설정했습니다.',
        sources: ['chart', 'argocd'],
      },
      {
        title: '트래픽 수신 준비와 프로세스 상태 구분',
        text: '요청을 받을 준비가 됐는지와 컨테이너를 다시 시작해야 하는지를 구분하기 위해 Readiness·Liveness Probe를 정의했습니다. 백엔드는 Spring Boot Actuator의 readiness와 liveness 경로를 각각 사용하고, 프론트엔드는 두 검사 모두 Nginx의 루트 경로(/)를 사용했습니다.',
        sources: ['backend-deployment', 'frontend-deployment'],
      },
      {
        title: '저장소 인증 정보 관리',
        text: '접속 정보를 소스에 넣지 않도록 Nexus 인증 정보는 Jenkins Credentials에서 가져오고, 배포 저장소에 푸시할 때는 빌드 중 발급한 GitHub App 토큰을 사용하도록 설정했습니다.',
        sources: ['jenkins'],
      },
      {
        title: '모니터링 구성 범위',
        text: 'Kubernetes 모니터링을 위해 Prometheus와 Grafana의 활성화 여부와 리소스 설정을 Helm 값 파일에 작성했습니다.',
        sources: ['monitoring'],
      },
    ],
    improvements: [
      'GitOps 배포 흐름을 먼저 구현하기 위해 두 애플리케이션을 한 파이프라인에서 빌드했습니다. 향후 각 서비스의 변경과 배포 주기에 맞춰 파이프라인을 분리하는 방안을 검토하고 있습니다.',
      '프론트엔드 테스트와 배포 실패 시 이전 이미지로 복구하는 시나리오는 아직 검증하지 않았습니다.',
    ],
    evidenceNote: '공개 배포 설정에서 backendTag와 frontendTag가 모두 애플리케이션 소스 커밋 1e209a0과 일치합니다.',
    evidenceScope: [
      { title: '확인 범위', description: '아래 자료는 빌드 명령과 배포 설정을 보여줍니다. 테스트 통과나 배포·복구 실행 로그는 포함하지 않습니다. 모니터링은 Helm 설정 작성까지 진행했습니다.' },
    ],
    versionInfo: [
      { title: '백엔드 설정 버전', description: '공개 Gradle 설정 기준 Spring Boot 3.5.9, Kotlin 2.1.21, Java 17 toolchain을 사용하며, Wrapper는 Gradle 9.0.0으로 지정했습니다.' },
      { title: '프론트엔드 잠금 버전', description: '공개 package-lock.json 기준 React 19.2.6 · TypeScript 5.9.3 · Vite 5.4.21입니다.' },
    ],
    evidence: [
      { id: 'jenkins', shortLabel: 'Jenkinsfile', label: 'Jenkinsfile · 빌드 명령·이미지 저장·태그 갱신', url: `${gitopsSource}/Jenkinsfile`, description: '백엔드 빌드·테스트, 프론트엔드 빌드, Nexus 푸시와 Helm 태그 변경·커밋' },
      { id: 'multibranch', supplemental: true, shortLabel: '멀티브랜치 구성 안내', label: 'README · Jenkins 멀티브랜치 구성', url: `${gitopsSource}/README.md#L117-L123`, description: 'GitHub App과 Jenkins 작업 설정에 필요한 항목' },
      { id: 'backend-dockerfile', supplemental: true, shortLabel: '백엔드 Dockerfile', label: '백엔드 Dockerfile · JDK 빌드와 JRE 실행', url: `${gitopsSource}/backend/Dockerfile#L2-L18`, description: 'Gradle로 생성한 JAR 파일을 실행 이미지에 복사하는 단계' },
      { id: 'frontend-dockerfile', supplemental: true, shortLabel: '프론트엔드 Dockerfile', label: '프론트엔드 Dockerfile · Node.js 빌드와 Nginx 배포', url: `${gitopsSource}/frontend/Dockerfile#L2-L13`, description: '빌드한 정적 파일을 Nginx 이미지에 복사하는 단계' },
      { id: 'gradle', supplemental: true, shortLabel: 'Gradle 테스트 설정', label: 'Gradle · 백엔드 JUnit Platform 설정', url: `${gitopsSource}/backend/build.gradle.kts`, description: '테스트 의존성과 Test 태스크 설정' },
      { id: 'frontend', supplemental: true, shortLabel: '프론트엔드 스크립트', label: '프론트엔드 · build와 test 스크립트', url: `${gitopsSource}/frontend/package.json`, description: '빌드·테스트 명령과 의존성 선언' },
      { id: 'frontend-lock', supplemental: true, label: '프론트엔드 · 의존성 잠금 버전', url: `${gitopsSource}/frontend/package-lock.json`, description: 'React 19.2.6 · TypeScript 5.9.3 · Vite 5.4.21' },
      { id: 'gradle-wrapper', supplemental: true, label: 'Gradle Wrapper · 빌드 도구 버전', url: `${gitopsSource}/backend/gradle/wrapper/gradle-wrapper.properties`, description: 'Gradle 9.0.0 배포본 지정' },
      { id: 'tags', shortLabel: 'Helm 이미지 태그', label: 'Helm values · backendTag·frontendTag', url: 'https://github.com/IMjaeyongpark/deploy-history-manifest/blob/808878b1e6abf1e65cd5846bfecdc5580004eac5/helm/values.yaml', description: '두 이미지의 배포 버전을 커밋 ID로 연결한 설정' },
      { id: 'chart', shortLabel: 'Helm 차트 구성', label: 'Helm · 차트와 서비스별 템플릿', url: 'https://github.com/IMjaeyongpark/deploy-history-manifest/tree/808878b1e6abf1e65cd5846bfecdc5580004eac5/helm', description: '공통 Chart.yaml과 서비스별 Deployment·Service 템플릿' },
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
    slug: 'gis-3d-building',
    legacyPath: '/mini-projects/gis-3d-building',
    experience: '실무',
    status: '이전·유지보수 담당 업무 완료',
    title: 'Docker Compose 기반 MSA 서비스의 KT Cloud Kubernetes 마이그레이션',
    description: '온프레미스 GIS·3D 건물정보 서비스의 실행 설정과 통신 경로를 분석해 서비스별 Helm 차트로 옮겼습니다.',
    outcome: '담당 서비스를 KT Cloud의 기존 Kubernetes 클러스터에 배포하고 서비스 간 연계를 확인했습니다.',
    period: '2026.03 — 2026.05',
    skills: ['KT Cloud', 'Kubernetes', 'Docker Compose', 'Helm', 'Docker', 'NestJS', 'Nginx', 'VWorld WFS API'],
    purpose: 'Docker Compose로 운영하던 GIS·3D 건물정보 서비스를 KT Cloud로 이전하는 사업입니다. 마이크로서비스 간 호출 관계를 유지하면서 각 서비스의 실행 환경과 접근 경로를 Kubernetes 리소스로 정의해야 했습니다.',
    role: [
      '이전 설계 — 담당 서비스의 컨테이너 실행 설정, 포트 매핑과 네트워크 의존 관계 분석',
      '서비스 배포 — Kubernetes 리소스와 서비스별 Helm 차트 작성, 기존 클러스터에 배포 및 연계 확인',
      '백엔드 유지보수 — NestJS 기능 수정 및 VWorld WFS API 데이터 3종 연동',
    ],
    workflow: ['Compose 구성 분석', '실행·통신 설정 분리', 'Helm 차트 작성', '배포·연계 확인'],
    details: [
      {
        title: '컨테이너 실행 설정과 통신 경로 분석',
        text: 'Compose 파일에서 서비스별 컨테이너 실행 설정과 포트 매핑을 확인했습니다. 한 서비스가 다른 서비스를 호출할 때 사용하는 포트와 외부 요청이 들어오는 경로를 구분해 이전할 대상을 정리했습니다.',
      },
      {
        title: '서비스별로 배포 설정을 관리하는 Helm 차트 작성',
        text: '컨테이너 실행 설정은 Deployment에, 클러스터 내부에서 사용할 주소와 포트는 Service에 정의했습니다. 외부 요청을 해당 Service로 전달하는 규칙은 Ingress로 옮겼습니다. 관련 리소스를 마이크로서비스별 Helm 차트로 묶어 각 서비스의 배포 설정을 코드로 관리했습니다.',
      },
      {
        title: 'KT Cloud 배포와 백엔드 연계',
        text: '기존 KT Cloud Kubernetes 환경에 담당 서비스를 배포한 뒤 서비스 간 연결을 확인했습니다. NestJS 백엔드에서는 건축물대장 관련 VWorld WFS 데이터 3종을 프록시를 통해 조회할 수 있도록 연동했습니다.',
      },
    ],
    troubleshooting: [],
    github: '',
    architecture: gisBuildingArchitecture,
    architectureOptimized: gisOptimized,
    architectureWidth: 977,
    architectureHeight: 619,
    architectureAlt: 'KT Cloud Kubernetes 기반 GIS·3D 건물정보 서비스 아키텍처',
    images: [],
  },
  {
    slug: 'public-data-open-api',
    cover: { icon: 'power', subtitle: '온프레미스 배포 · API 연동' },
    experience: '실무',
    status: '구축 완료',
    title: '한국서부발전 DMZ·내부망 서비스 배포 및 대용량 데이터 처리 자동화',
    description: '망 분리 환경에 발전소 Open\u00a0API를 배포하고 원천 데이터 수집부터 개방 DB 적재까지 자동화했습니다.',
    outcome: '하자보수 중 수십억 행 규모의 발전소 운영 데이터에 맞춰 인덱스와 LIST 파티션 구조를 재설계했습니다.',
    period: '2025.10 — 2025.12',
    maintenancePeriod: '2026.01 — 2026.12',
    sortPeriod: '2025.10 — 2025.12',
    skills: ['Rocky Linux', 'Docker', 'Nginx', 'PostgreSQL 16', 'Oracle', 'Java', 'Spring Boot', 'Spring Batch', 'React'],
    purpose: '한국서부발전의 신재생에너지·발전소 운영 정보를 공공데이터포털에 제공하는 사업입니다. 내부망의 원천 데이터를 정제해 외부에 개방하고, 망 분리 환경에서 API 요청을 전달할 경로가 필요했습니다.',
    role: [
      '배포·운영 — 온프레미스 컨테이너 실행 환경 구성, 웹·백엔드 배포 및 DMZ와 내부망 연계',
      '데이터 처리 — Spring Batch 수집·검증·이관 로직 개발 및 PostgreSQL 인덱스·파티션 재설계',
      '서비스 개발 — Spring Boot Open\u00a0API와 인증키 검증 구현, React 사용자·관리자 페이지 개발 및 유지보수',
    ],
    details: [
      {
        title: 'DMZ에서 내부망으로 API 요청 전달',
        text: 'Rocky Linux 서버에서 웹과 백엔드 서비스를 Docker 컨테이너로 배포했습니다. DMZ의 Nginx를 리버스 프록시로 구성해 외부 API 요청을 내부망 백엔드로 전달했습니다. 시스템 간 통신을 점검할 때는 요청 경로를 따라 포트와 방화벽 설정을 확인했습니다.',
      },
      {
        title: '원천 데이터와 외부 개방 데이터 분리',
        text: '수집한 데이터와 검증을 마친 데이터를 구분하기 위해 원천 수집용 ODS DB와 외부 제공용 OPEN DB를 분리했습니다. Spring Batch로 Oracle과 외부 API에서 데이터를 주기적으로 수집하고, 중복 제거와 정제·품질 검증을 거쳐 PostgreSQL 개방 DB에 적재하도록 구현했습니다.',
      },
      {
        title: 'Open\u00a0API 인증과 웹 화면 구현',
        text: 'Spring Boot로 발전소 데이터를 제공하는 Open\u00a0API와 요청별 인증키 검증 기능을 구현했습니다. React로 데이터 조회용 사용자 페이지와 관리용 페이지를 나눠 개발하고 구축 후에도 조회·관리 기능을 유지보수했습니다.',
      },
      {
        title: '대용량 테이블의 조회 조건과 분할 기준 검토',
        text: '하자보수 중 수십억 행이 쌓인 테이블에서 API가 사용하는 조회 조건을 분석했습니다. 조회 대상을 좁힐 수 있도록 PostgreSQL 16의 LIST 파티션 분할 기준과 인덱스 구조를 함께 재설계했습니다.',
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
    title: '나의 방송파트너',
    description: '여러 방송 플랫폼의 실시간 채팅을 수집하는 API를 개발하고 Spring Boot 백엔드 배포를 자동화했습니다.',
    outcome: '3개 플랫폼의 채팅을 한 화면에 모으고 유튜브·치지직 채팅에는 감정 분석 결과도 함께 표시했습니다.',
    period: '2023.03 — 2024.06',
    skills: ['AWS EC2', 'GitHub Actions', 'AWS CodeDeploy', 'AWS S3', 'Spring Boot', 'Java', 'Flask', 'Python', 'SSE', 'JWT', 'PostgreSQL', 'MongoDB Atlas'],
    purpose: '여러 방송 플랫폼의 실시간 채팅과 감정 분석 결과를 한 화면에서 확인하는 팀 프로젝트입니다.',
    role: [
      '실시간 채팅 — Flask·SSE 기반 플랫폼별 채팅 API 구현',
      '배포 자동화 — GitHub Actions·S3·CodeDeploy 기반 EC2 배포 구성',
      '백엔드 개발 — Spring Boot 기반 인증·방송 데이터 관리 API 구현',
      '데이터·API 연동 — MongoDB·PostgreSQL 저장 구조 및 외부 분석 API 연결',
    ],
    details: [
      {
        title: 'Spring Boot 백엔드 배포 자동화',
        text: 'GitHub Actions의 빌드 결과물을 S3에 저장하고 CodeDeploy로 EC2에 배포하도록 구성했습니다. 환경 설정은 Secrets로 주입하고 설치·시작 절차는 배포 스크립트로 관리했습니다.',
      },
      {
        title: '플랫폼별 채팅 수집과 감정 분석 연동',
        text: 'Flask로 3개 플랫폼의 채팅을 수집하고 SSE로 클라이언트에 전달했습니다. 유튜브와 치지직 채팅에는 외부 감정 분석 API의 응답을 함께 보냈습니다.',
      },
      {
        title: '인증과 방송 데이터 관리',
        text: 'Spring Boot로 JWT 인증·토큰 재발급·방송 데이터 관리 API를 구현하고 MongoDB와 PostgreSQL에 데이터를 저장하도록 구성했습니다.',
      },
    ],
    achievements: [
      '스트리밍 채팅 분석과 감정 분류를 주제로 졸업 논문을 포함해 논문 3편을 작성했습니다.',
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
