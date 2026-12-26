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
    summary: '서울교통공사 지하철 혼잡도 수집 시스템을 구축하고 한국서부발전의 발전소 데이터 Open\u00a0API 배포와 운영을 맡았습니다.',
    contribution: {
      title: '사업 제안 및 수주',
      description: '사업 제안서 3건 작성에 참여했습니다. 그중 1건은 제안서 작성 PL을 맡아 고객 요구사항과 기술 제약을 분석하고 제안서 전반을 작성했습니다. 해당 사업은 최종 수주로 이어졌습니다.',
    },
    experiences: [
      projectExperience('subway-data-open', '폐쇄망 서버를 재구축하고 기존 Open\u00a0API를 이관했습니다. Python과 NiFi로 실시간 혼잡도 로그를 증분 수집하고, 하루치 원천 로그 약 387만 행을 검증해 시간 정보 오류와 중복 기록 총 51,723건을 식별했습니다.'),
      projectExperience('hyper-v-iac', 'Packer로 기본 이미지를 만들고 Terraform과 PowerShell로 VM 생성을, Ansible로 초기 설정을 자동화했습니다. 사내 3개 프로젝트에서 테스트 VM 총 8대를 관리하고 있습니다.'),
      projectExperience('national-park-databank', '파일 생성·조회 흐름을 분석한 뒤 NFS로 공간을 확보하고 과거 파일을 압축·분리했습니다. 기존 500GB 저장 공간의 사용률이 약 98%에서 약 20%로 낮아졌고, 파일 조회와 다운로드가 정상 동작하는 것을 확인했습니다.'),
      projectExperience('gis-3d-building', '담당 서비스의 Docker Compose 설정을 Deployment·Service·Ingress로 옮기고 Helm 차트를 작성해 KT Cloud에 배포했습니다. NestJS 백엔드를 유지보수하고 VWorld 데이터 3종을 연동했습니다.'),
      projectExperience('public-data-open-api', '발전소 데이터 Open\u00a0API를 온프레미스에 배포하고 Nginx로 DMZ와 내부망 간 요청을 중계했습니다. 하자보수 과정에서 React 기반 조회·관리 기능을 수정하고 조회 조건에 맞춰 인덱스와 테이블 파티션 구조를 재설계했습니다.'),
    ],
  },
]

export const academicHighlights = [
  { label: '대학 연구', text: '스트리밍 채팅 분석과 감정 분류 관련 논문 3편' },
  { label: '교내외 수상', text: '총 12회 (교내 6회 · 교외 6회)' },
]
