import { sortProjects } from './sortProjects'

const miniProjectItems = [
  {
    slug: 'national-park-databank',
    cover: { icon: 'server', title: '데이터 파일 제공', subtitle: 'CSV 분할 · 저장 공간 관리' },
    experience: '실무',
    status: '하자보수 담당 업무 완료',
    title: '국립공원 데이터뱅크 스토리지 사용률 개선 및 운영 유지보수',
    description: '정기 배치에 필요한 저장 공간을 확보하고, 대용량 데이터를 Excel에서 열 수 있도록 다운로드 방식을 개선했습니다.',
    outcome: 'NFS로 공간을 확보하고 과거 파일을 압축·분리해 기존 500GB 저장 공간의 사용률을 약 98%에서 20%로 낮췄습니다.',
    period: '2026.02 — 2026.08',
    skills: ['Linux', 'NFS', 'Spring Batch', 'Spring Boot', 'Java', 'PostgreSQL', 'JSP'],
    purpose: 'PostgreSQL 데이터를 주기적으로 파일로 만들어 제공하는 플랫폼입니다. 새 파일을 생성할 공간을 확보하면서도 사용자가 이전에 제공된 파일을 계속 조회하고 내려받을 수 있어야 했습니다.',
    role: [
      '스토리지 관리 — 파일 경로 참조 구조 분석, NFS 연결과 과거 파일 분리 보관, 기존 조회 기능 검증',
      '배치·웹 유지보수 — Spring Batch의 CSV 추출 방식 변경 및 Spring Boot·JSP 기반 ZIP 다운로드 구현',
    ],
    troubleshooting: [
      {
        title: '저장 공간 확보와 기존 파일 조회 기능 유지',
        problem: '운영 서버의 500GB 저장 공간 사용률이 약 98%에 도달해 다음 정기 배치에서 새 파일을 저장할 공간이 부족할 수 있었습니다.',
        cause: '기존 저장 공간에 과거 파일이 누적돼 있었습니다. 파일을 옮기면 DB에 저장된 경로를 참조하는 조회·다운로드 기능에 영향을 줄 수 있었습니다.',
        solution: '배치가 파일을 생성하는 경로와 애플리케이션이 DB에서 경로를 읽어 파일을 찾는 과정을 추적했습니다. 이동할 파일과 영향을 받는 기능을 확인한 뒤 NFS로 저장 공간을 확보하고 과거 파일을 압축해 분리 보관했습니다.',
        result: '기존 저장 공간 사용률은 약 78%p 낮아졌습니다. 파일을 옮긴 뒤에도 기존 파일 조회와 다운로드가 정상적으로 동작하는 것을 확인했습니다.',
      },
      {
        title: 'Excel의 행 제한을 초과한 CSV 파일',
        problem: '수백만 건의 데이터가 하나의 CSV 파일로 생성돼 Excel에서 전체 행을 열 수 없었습니다.',
        solution: 'Spring Batch의 추출 과정을 수정해 CSV 파일을 50만 건 단위로 분할했습니다. 사용자가 파일을 하나씩 내려받지 않아도 되도록 생성한 파일을 ZIP 하나로 묶어 제공했습니다.',
        result: '한 번의 다운로드로 전체 데이터를 받아 각 CSV 파일을 Excel에서 열어 볼 수 있게 됐습니다.',
      },
    ],
    github: '',
    architecture: '',
    architectureAlt: '',
    images: [],
  },
  {
    slug: 'career-coach-chatbot',
    cover: { icon: 'chat', title: '면접 질문·학습 로드맵', subtitle: 'Spring Boot · Gemini API' },
    experience: '개인 프로젝트',
    icon: '🤖',
    title: '커리어 코치 챗봇 API 개발',
    description: '이력서와 목표 직무를 바탕으로 면접 질문과 학습 로드맵을 생성하는 API를 구현했습니다.',
    outcome: '웹에서 이력서와 기술 스택을 입력한 뒤 생성 결과와 질의응답을 확인할 수 있도록 연결했습니다.',
    period: '2025.08.09 — 2025.08.24',
    skills: ['Spring Boot', 'Java', 'JSP', 'Gemini API', 'WebClient'],
    status: '개인 개발 완료',
    role: [
      '백엔드 개발 — Spring Boot API·서비스 구현 및 프롬프트 템플릿 작성',
      '외부 API 연동 — WebClient로 Gemini API 호출 및 예외 처리',
      '웹 화면 개발 — JSP로 사용자 정보 입력 화면과 결과 화면 구현',
    ],
    details: [
      {
        title: '프롬프트 템플릿과 Gemini API 연동',
        text: '이력서·목표 직무·기술 스택을 반영한 요청 내용과 응답 형식을 프롬프트 템플릿으로 관리했습니다. WebClient로 Gemini API를 호출하고 예외를 처리했습니다.',
      },
      {
        title: '사용자 입력과 응답 화면 연결',
        text: 'JSP와 JavaScript로 사용자 정보를 입력받고 API가 반환한 면접 질문과 학습 로드맵, 질의응답을 화면에 표시했습니다.',
      },
    ],
    troubleshooting: [],
    architecture: '',
    architectureAlt: '',
    images: [],
    links: [{ label: 'GitHub', url: 'https://github.com/IMjaeyongpark/AIChallenge' }],
    versionInfo: [
      { title: '공개 소스 설정 버전', description: 'Spring Boot 3.5.4 · Java 17 toolchain · Gradle Wrapper 8.14.3' },
    ],
    evidence: [
      { label: '챗봇 API · 프레임워크·Java 설정', url: 'https://github.com/IMjaeyongpark/AIChallenge/blob/ab2aaac9a36837ada1746a667bfcfad8eb8ce821/build.gradle', description: 'Spring Boot 3.5.4 · Java 17 toolchain 지정' },
      { supplemental: true, label: '챗봇 API · Gradle Wrapper 버전', url: 'https://github.com/IMjaeyongpark/AIChallenge/blob/ab2aaac9a36837ada1746a667bfcfad8eb8ce821/gradle/wrapper/gradle-wrapper.properties', description: 'Gradle 8.14.3 배포본 지정' },
      { label: '챗봇 API README', url: 'https://github.com/IMjaeyongpark/AIChallenge/blob/main/README.md', description: 'Gemini 연동 구조, API 요청·응답과 실행 방법' },
    ],
  },
]

export const miniProjects = sortProjects(miniProjectItems)
