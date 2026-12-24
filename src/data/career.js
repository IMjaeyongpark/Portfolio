import { projects } from './projects'
import { miniProjects } from './miniProjects'

const projectBySlug = new Map([...projects, ...miniProjects].map((project) => [project.slug, project]))
const projectExperience = (slug, description) => {
  const project = projectBySlug.get(slug)
  return { title: project.title, period: project.period, maintenancePeriod: project.maintenancePeriod, description }
}

export const careerItems = [
  {
    organization: '(주)제타럭스시스템',
    role: '백엔드 개발 · 배포·운영 업무 병행',
    period: '2025.10 — 재직 중',
    summary: '공공데이터포털을 통해 지하철 혼잡도와 발전소 데이터를 개방하는 두 사업에 참여했습니다. 두 사업 모두 사용자 페이지와 관리자 페이지를 따로 구현했습니다. 공공·공간정보 서비스의 배포·운영과 Kubernetes 이전, 사내 테스트 VM 생성 자동화도 맡았습니다.',
    experiences: [
      projectExperience('subway-data-open', '폐쇄망 인프라를 재구축하고 Python과 NiFi로 실시간 혼잡도 로그를 증분 수집했습니다. 관리자 페이지에는 공개 API와 NiFi 수집 플로우를 관리하는 기능을 구현했습니다.'),
      projectExperience('hyper-v-iac', 'Packer·Terraform·Ansible로 테스트 VM 준비를 자동화했습니다. 사내 적용 버전은 Terraform·PowerShell 방식이며, 3개 프로젝트의 테스트 환경에 적용해 총 8개 VM을 생성·관리 중입니다.'),
      projectExperience('national-park-databank', '파일 생성·조회 흐름을 분석하고 NFS 공간 확보와 과거 파일 압축·분리를 진행했습니다. 기존 조회 기능을 확인한 뒤 저장 디렉터리 사용률이 약 98%에서 20%로 낮아진 것을 확인했습니다.'),
      projectExperience('gis-3d-building', '클라우드 이전 업무에서 Compose 설정 분석, Kubernetes 리소스·Helm 차트 작성과 KT Cloud 배포를 담당했습니다. NestJS 백엔드 유지보수와 외부 데이터 연동도 맡았습니다.'),
      projectExperience('public-data-open-api', '온프레미스 배포·운영과 Nginx를 통한 API 요청 중계를 맡았습니다. 하자보수 과정에서 React 기반 조회·관리 기능을 수정하고 인덱스와 테이블 파티션 구조를 재설계했습니다.'),
    ],
  },
]
