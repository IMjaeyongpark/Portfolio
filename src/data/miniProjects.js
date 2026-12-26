import { sortProjects } from './sortProjects'

const miniProjectItems = [
  {
    slug: 'national-park-databank',
    cover: { icon: 'server', title: '데이터 파일 제공', subtitle: 'CSV 분할 · 저장 공간 관리' },
    experience: '실무',
    status: '하자보수 담당 업무 완료',
    title: '국립공원 데이터뱅크 플랫폼 하자보수',
    description: 'Excel에서 열 수 있도록 대용량 CSV를 50만 건씩 나누고 ZIP 파일 하나로 제공했습니다.',
    outcome: 'NFS로 공간을 추가 확보하고 과거 파일을 압축·분리해 기존 500GB 저장 공간의 사용률을 약 98%에서 약 20%로 낮췄습니다.',
    period: '2026.02 — 2026.08',
    skills: ['Spring Boot', 'Spring Batch', 'NFS', 'PostgreSQL', 'JSP'],
    purpose: 'PostgreSQL 데이터를 Spring Batch로 정기 추출하고 사용자가 파일을 내려받는 플랫폼입니다.',
    role: [
      '배치·웹 유지보수 — CSV 분할·ZIP 생성 및 Spring Boot·JSP 기반 조회·다운로드 기능 개선',
      '서버 저장 공간 관리 — NFS 연결 및 과거 파일 정리',
    ],
    troubleshooting: [
      {
        title: '대용량 CSV의 Excel 행 제한 초과',
        problem: '수백만 건의 데이터를 담은 CSV 파일이 Excel의 행 제한을 초과해 전체 데이터를 볼 수 없었습니다.',
        solution: 'Spring Batch의 데이터 추출·파일 생성 흐름과 JSP 다운로드 경로를 분석했습니다. CSV 파일을 50만 건씩 나눠 생성하고 ZIP 파일 하나로 묶어 내려받도록 수정했습니다.',
        result: '사용자는 한 번만 다운로드한 뒤 각 CSV 파일을 Excel에서 열어 전체 데이터를 나눠 볼 수 있습니다.',
      },
      {
        title: '정기 파일 생성에 필요한 저장 공간 부족',
        problem: '500GB 규모의 저장 공간을 약 98% 사용하고 있어 다음 배치에서 파일을 생성할 공간이 부족할 수 있었습니다.',
        solution: '파일 생성·조회 흐름과 DB에서 파일을 참조하는 방식을 먼저 분석했습니다. NFS로 저장 공간을 추가 확보한 뒤 과거 파일을 압축해 분리 보관했습니다.',
        result: '기존 저장 공간의 사용률이 약 20%로 낮아졌고, 파일 조회와 다운로드가 정상적으로 동작하는 것을 확인했습니다.',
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
