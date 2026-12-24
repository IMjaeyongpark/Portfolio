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
    role: '백엔드 개발 · 배포·운영 업무 병행',
    period: '2025.10 — 재직 중',
    summary: '공공데이터포털을 통해 지하철 혼잡도와 발전소 데이터를 개방하는 두 사업에 참여했습니다. 두 사업 모두 사용자 페이지와 관리자 페이지를 따로 구현했습니다. 공공·공간정보 서비스의 배포·운영과 Kubernetes 이전, 사내 테스트 VM 생성 자동화도 맡았습니다.',
    experiences: [
      projectExperience('subway-data-open', '폐쇄망 인프라를 재구축하고 Python과 NiFi로 실시간 혼잡도 로그를 증분 수집했습니다. 관리자 페이지에는 공개 API와 NiFi 수집 플로우를 관리하는 기능을 구현했습니다.'),
      projectExperience('hyper-v-iac', 'Packer로 기본 이미지를 만들고 Terraform과 PowerShell로 VM 생성을, Ansible로 초기 설정을 자동화했습니다. 사내 3개 프로젝트에서 테스트 VM 총 8대를 관리하고 있습니다.'),
      projectExperience('national-park-databank', '파일 생성·조회 흐름을 분석한 뒤 NFS로 공간을 확보하고 과거 파일을 압축·분리했습니다. 저장 디렉터리 사용률이 약 98%에서 20%로 낮아졌고 기존 조회 기능도 정상 작동했습니다.'),
      projectExperience('gis-3d-building', 'Docker Compose 설정을 분석해 Kubernetes 리소스와 Helm 차트를 작성하고 KT Cloud에 배포했습니다. NestJS 백엔드 유지보수와 외부 데이터 연동도 맡았습니다.'),
      projectExperience('public-data-open-api', '온프레미스 배포·운영과 Nginx를 통한 API 요청 중계를 맡았습니다. 하자보수 과정에서 React 기반 조회·관리 기능을 수정하고 인덱스와 테이블 파티션 구조를 재설계했습니다.'),
    ],
  },
]
