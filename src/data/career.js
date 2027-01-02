import { projects } from './projects'
import { miniProjects } from './miniProjects'

const projectBySlug = new Map([...projects, ...miniProjects].map((project) => [project.slug, project]))
const projectExperience = (slug, description) => {
  const project = projectBySlug.get(slug)
  const path = projects.includes(project) ? 'projects' : 'mini-projects'
  return { title: project.title, period: project.period, maintenancePeriod: project.maintenancePeriod, description, href: `/${path}/${slug}` }
}

export const careerItems = [
  {
    organization: '(주)제타럭스시스템',
    role: '백엔드 개발 · 인프라 구축 및 서비스 운영',
    period: '2025.10 — 재직 중',
    summary: '백엔드 개발과 함께 RHEL·Rocky Linux 서버 구성, 서비스 배포와 데이터 수집 자동화를 맡고 있습니다. 기존 서비스에 미칠 영향을 먼저 확인하고 반복되는 운영 작업을 코드로 관리합니다.',
    contribution: {
      title: '사업 제안 및 수주',
      description: '사업 제안서 3건 작성에 참여했습니다. 그중 1건은 제안서 작성 PL을 맡아 고객 요구사항과 기술 제약을 분석하고 제안서 전반을 작성했습니다. 해당 사업은 최종 수주로 이어졌습니다.',
    },
    experiences: [
      projectExperience('subway-data-open', 'OS 교체 이후 폐쇄망에 PostgreSQL과 Neo4j를 설치하고 DB 서버에서 NiFi를 분리했습니다. 열차 운행 로그 약 387만 행에서 시간 정보 오류와 중복 기록 51,723건을 식별했습니다. 이중화 서버 전환 시 발생한 SFTP 접속 오류는 서버별 SSH 호스트 키를 검증해 해결했습니다.'),
      projectExperience('hyper-v-iac', 'Packer 기본 이미지와 Terraform·PowerShell, Ansible로 사내 3개 프로젝트의 테스트 VM 8대를 구축했습니다. 프로젝트별 상태 파일을 분리하고 VM 이름·IP 주소·디스크 경로 충돌을 생성 전에 검사하도록 했습니다.'),
      projectExperience('national-park-databank', '파일 조회 로직과 DB의 경로 참조 관계를 확인하고 NFS로 공간을 확보한 뒤 과거 파일을 압축·분리했습니다. 기존 500GB 저장 공간 사용률은 약 98%에서 20%로 낮아졌고, 파일 조회와 다운로드가 정상 동작하는 것을 확인했습니다.'),
      projectExperience('gis-3d-building', 'GIS·3D 건물정보 서비스의 실행 설정과 네트워크 의존 관계를 분석해 마이크로서비스별 Helm 차트를 작성했습니다. KT Cloud의 기존 Kubernetes 클러스터에 담당 서비스를 배포하고 서비스 간 연계를 확인했습니다.'),
      projectExperience('public-data-open-api', 'Rocky Linux에 웹·백엔드 컨테이너를 배포하고 DMZ의 Nginx로 내부망에 API 요청을 전달했습니다. Spring Batch로 수집·검증·적재를 자동화하고 하자보수 중 PostgreSQL 인덱스와 LIST 파티션을 재설계했습니다.'),
    ],
  },
]

export const academicHighlights = [
  { label: '대학 연구', text: '스트리밍 채팅 분석과 감정 분류 관련 논문 3편' },
  { label: '교내외 수상', text: '총 12회 (교내 6회 · 교외 6회)' },
]
