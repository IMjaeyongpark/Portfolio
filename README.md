# Developer Portfolio

**배포 사이트:** [jaeyong-portfolio.vercel.app](https://jaeyong-portfolio.vercel.app/)

Linux 인프라 구축·운영과 백엔드 개발, 배포 자동화 경험을 담은 박재용의 포트폴리오입니다. 메인 화면은 원 페이지 형식이며, 주요 프로젝트와 미니 프로젝트의 상세 내용은 별도 경로에서 확인할 수 있습니다. 콘텐츠는 `src/data` 파일에서 관리하고, 별도 서버 없이 Vercel에 정적 사이트로 배포합니다.

## 기술 스택

- React 19
- Vite 7
- Tailwind CSS 4
- JavaScript
- Pretendard Variable (로컬 제공) · Lucide React
- Vercel

## 주요 기능

- Intro, Skills, Projects, Mini Projects, Career, AI Workspace 순서의 원 페이지 구성
- AI Workspace에서 Codex ECC의 DevOps 스킬과 GitOps 진단 예시, 작업 규모별 검증 절차를 확인할 수 있습니다.
- 홈에서 VM 자동화, GitOps 배포, SFTP 서버 전환 대응 장면을 선택하고 단계별 작업과 관련 자료 확인
- WebGL 2 애니메이션 재생·정지, 화면 이탈 시 자동 정지, 모션 감소 설정과 그래픽 미지원 환경 지원
- 카테고리별 기술 아이콘과 기술 배지
- Projects와 Mini Projects에 공통 카드·상세 페이지 적용
- 카드에 경험 구분(실무·사내 테스트·개인 프로젝트·대학 프로젝트), 결과와 진행 상태 표시
- 주요·미니 프로젝트는 종료일 기준 최신순으로 노출하며, 종료일이 같으면 시작일이 최근인 프로젝트가 먼저 표시됨
- 상세 페이지에 구현 흐름과 공개 코드·설정 자료 링크 표시
- 상세 목차의 현재 위치 표시, 트러블슈팅 바로가기, 아키텍처 원본 보기 및 키보드 탐색 지원
- 지하철 프로젝트에서 활성 서버 전환에 따른 SFTP 접속 오류와 SSH 호스트 키 검증 개선 사례 설명
- 섹션을 넘길 때의 전환 효과와 항목별 최초 1회 등장 효과 (키보드 탐색·모션 감소 설정 지원)
- 해시가 포함된 `/assets/` 파일의 장기 캐시 (HTML에는 적용하지 않음)
- 아키텍처, 파이프라인, 스크린샷 갤러리 지원 (WebP·썸네일 최적화와 PNG 원본 유지)
- GitHub, 프론트엔드, 백엔드, 블로그, Figma, 데모 등 복수 링크 지원
- 스크롤 위치에 따라 현재 영역을 표시하는 고정 내비게이션
- 프로젝트 상세 페이지에서 메뉴를 선택하면 홈의 해당 영역으로 이동하는 해시 내비게이션
- 데이터 파일에 객체를 추가하면 카드가 자동 생성되는 구조

## 실행 방법

Node.js 20.19 이상 또는 22.12 이상을 권장합니다.

```bash
npm install
npm run dev
```

기본 개발 서버 주소는 `http://localhost:5173`입니다.

## 검증과 빌드

```bash
npm run lint
npm test
npm run build
npm run preview
```

`npm test`는 화면 주사율에 따른 스크롤 위치, 방향 전환, 섹션 경계에서의 휠 입력 처리를 검사합니다. 프로덕션 빌드 결과는 `dist/`에 생성됩니다.

## 프로젝트 구조

```text
src/
├── assets/projects/       # 아키텍처·파이프라인·스크린샷
├── graphics/              # 3D 모델·렌더링·포인터 인터랙션
├── components/
│   ├── Header.jsx
│   ├── Intro.jsx
│   ├── ProjectMap.jsx     # 홈 구성도
│   ├── Skills.jsx
│   ├── SkillBadge.jsx
│   ├── Projects.jsx
│   ├── MiniProjects.jsx
│   ├── Career.jsx
│   ├── AIEnvironment.jsx
│   ├── SectionHeading.jsx # 공통 제목·설명
│   ├── ProjectList.jsx    # 주요·미니 프로젝트 공통 목록
│   ├── ProjectCard.jsx    # 공통 카드 템플릿
│   ├── ProjectSummary.jsx # 목록·상세 공통 요약 및 링크
│   ├── ProjectCover.jsx   # 카드 일러스트 및 대체 이미지
│   ├── ProjectDetail.jsx  # 주요·미니 프로젝트 공통 상세 페이지
│   ├── ProjectNavigation.jsx # 상세 목차와 현재 위치
│   ├── ProjectImage.jsx   # 최적화 이미지·원본 대체 로딩
│   ├── DiagramViewer.jsx  # 아키텍처·갤러리 확대 보기
│   ├── Reveal.jsx
│   ├── Icon.jsx
│   └── Footer.jsx
├── data/
│   ├── portfolio.js       # 브랜드·Intro·외부 링크
│   ├── skills.js          # 기술 카테고리와 기술 목록
│   ├── projects.js        # 주요 프로젝트
│   ├── projectFlows.js    # 구성도별 설명과 단계 연결
│   ├── miniProjects.js    # 미니 프로젝트
│   ├── archivedMiniProjects.js # 미노출 프로젝트 원본·복구 안내
│   ├── aiEnvironment.js   # AI 작업 환경 소개·구성·실행 절차
│   └── career.js          # 경력
├── App.jsx
├── index.css
└── main.jsx
```

## 콘텐츠 수정

| 수정 내용 | 파일 |
| --- | --- |
| 상단 브랜드, Intro, GitHub 및 추가 링크, 섹션 제목 및 소개 | `src/data/portfolio.js` |
| 기술 카테고리와 기술 | `src/data/skills.js` |
| 주요 프로젝트 | `src/data/projects.js` |
| 홈 3D 구성도 | `src/data/projectFlows.js` |
| 미니 프로젝트 | `src/data/miniProjects.js` |
| 미노출 프로젝트 보관 | `src/data/archivedMiniProjects.js` |
| 경력 | `src/data/career.js` |
| AI 작업 환경·템플릿 GitHub·작업 절차 | `src/data/aiEnvironment.js` |
| 아키텍처·파이프라인·스크린샷 | `src/assets/projects/` |

색상·타이포그래피·여백·모션 기준은 `DESIGN.md`에 정리되어 있으며, 공통 스타일은 `src/index.css`에서 관리합니다. 이미지에는 `architectureWidth` / `architectureHeight` 또는 갤러리의 `width` / `height`를 함께 지정하면 로딩 중 레이아웃 이동을 줄일 수 있습니다.

PC 왼쪽과 모바일 상단에 `Home · Skills · Projects · Career · AI Workspace` 메뉴가 있습니다. `Projects` 메뉴는 주요 프로젝트와 미니 프로젝트를 함께 가리키며, 각 카드 전체를 선택하면 상세 페이지로 이동합니다.

홈의 구성도는 `projectFlows.js`의 `slug`로 프로젝트를 찾습니다. 제목과 경험 구분은 프로젝트 데이터에서 가져옵니다. 긴 이름은 `caption`으로 줄여 표시할 수 있습니다. `layout`은 3D 장면, `nodes`는 설명 순서, `initial`은 처음 보여줄 단계의 인덱스입니다. 각 단계의 `source`는 같은 프로젝트에 있는 `evidence`의 `id`를 참조합니다. 사내 VM 생성 방식은 Terraform·PowerShell 기반입니다. 구현 방식이 다른 공개 템플릿은 상세 페이지의 안내와 함께 제공합니다.

카드와 상세 페이지에는 경험 구분, 진행 상태(`status`), 기간을 함께 표시합니다. 결과(`outcome`)는 요약 아래에 따로 표시하고, 작업별 검증 수치는 상세 페이지의 주요 구현에 작성합니다.

AI 작업 환경은 소개와 저장소 링크를 먼저 보여주고, GitOps 진단 예시와 템플릿 구성, 작업 규모별 검증 절차는 접어 둡니다. 섹션 소개는 `src/data/portfolio.js`에서, 본문과 링크는 `src/data/aiEnvironment.js`에서 수정합니다. ECC 템플릿을 갱신할 때는 설명과 함께 근거 링크의 기준 커밋인 `revision`도 확인하세요.

경력의 프로젝트명과 기간은 `career.js`의 `projectExperience(slug, description)`을 통해 프로젝트 데이터에서 가져옵니다. 구축 기간은 `period`, 별도 하자보수 기간은 `maintenancePeriod`로 작성하면 카드·상세·경력에 함께 반영됩니다. 회사별 제안·협업 경험은 `contribution`, 회사와 무관한 연구 및 전체 수상 실적은 `academicHighlights`에서 관리합니다.

`details`는 기존 문자열 외에 선택적으로 소제목을 붙인 `{ title, text, sources: ['evidence-id'] }` 형식도 지원합니다. `evidence` 항목의 `id`와 연결하면 해당 설명 바로 아래에 관련 코드 링크가 표시됩니다. `evidenceScope`는 공개 자료와 사내 구현의 차이, 코드에서 확인 가능한 범위를 설명할 때 사용합니다. 자료가 없는 프로젝트는 해당 필드를 생략합니다. 공개 접근이 불가능한 링크·증빙에는 `available: false`를 지정하면 데이터를 보관하면서 UI에서 제외할 수 있습니다. GitOps·IaC 증빙 링크는 이번에 확인한 커밋으로 고정했으므로 구현을 갱신할 때 링크와 설명도 함께 검토하세요.

`versionInfo`는 `{ title, description }` 목록으로 소스에서 확인한 버전을 기록합니다. `evidence`에 `supplemental: true`를 지정한 보조 링크와 함께 ‘버전·보조 자료 보기’에 접어서 표시됩니다. 주요 구현 링크와 `evidenceScope`의 확인 범위는 항상 표시합니다.

기술 배지의 색상은 `src/data/skills.js`의 카테고리별 `tone`(`blue`, `indigo`, `slate`)으로 정합니다. `skills`에 등록한 기술은 목록과 상세에서도 같은 색으로 표시합니다. Skills & Tools에 추가하지 않고 배지 색상만 맞출 기술은 `related`에 넣습니다. 등록되지 않은 기술은 중립색으로 표시합니다.

기술 배지에는 기술 이름을, 공개 소스에서 확인한 세부 버전은 `versionInfo`에 작성합니다. 지하철 프로젝트의 NiFi 버전 전환과 실제 설치한 DB·OS처럼 작업 내용을 설명하는 데 필요한 버전은 해당 프로젝트의 배지·본문에도 유지합니다.

## 프로젝트 추가

주요 프로젝트는 서울교통공사 지하철 실시간 혼잡도 데이터 개방 사업(2026.07 — 2026.12, 사업 완료), Hyper-V, Kubernetes 기반 GitOps 배포 파이프라인 구축, GIS·3D 건물정보 서비스의 KT Cloud Kubernetes 이전, 한국서부발전 발전소 데이터 개방 사업, 나의 방송파트너입니다. 국립공원 데이터뱅크 플랫폼 하자보수와 커리어 코치 챗봇 API 개발은 미니 프로젝트에 포함됩니다.

두 데이터 개방 사업 모두 공공데이터포털에서 Open API로 데이터를 제공하며, 사용자 페이지와 관리자 페이지를 따로 구현했습니다. 한국서부발전 사업은 구축(2025.10 — 2025.12)과 하자보수(2026.01 — 2026.12) 기간을 구분해 표시합니다. `sortPeriod`는 화면에 표시할 기간과 별도로 정렬에 사용할 기간입니다. 한국서부발전 사업은 구축 기간을 기준으로 정렬합니다. 이전 상세 주소로 접근해도 이동한 프로젝트를 확인할 수 있습니다.

DLMO, 지하철 최단 경로와 게시판 서비스는 `src/data/archivedMiniProjects.js`에 원본을 보관하며, 현재 목록과 상세 페이지에는 노출하지 않습니다. 복구하려면 `miniProjects.js`에서 다음과 같이 가져오고 `miniProjectItems` 배열에 추가하세요. 개별 복구는 해당 객체만 `miniProjectItems`로 옮기면 됩니다.

```js
import { archivedMiniProjects } from './archivedMiniProjects'

const miniProjectItems = [
  ...archivedMiniProjects,
  // 기존 미니 프로젝트 객체들
]
```

`projects.js` 또는 `miniProjects.js`의 배열에 다음 객체를 추가합니다. 두 영역은 동일한 데이터 구조와 UI 템플릿을 사용합니다.

```js
import architectureImage from '../assets/projects/architecture.png'
import pipelineImage from '../assets/projects/pipeline.png'

{
  slug: 'project-name',
  experience: '개인 프로젝트',
  status: '개인 환경 구축',
  outcome: '구현 결과 또는 현재 사용 테스트 상태',
  title: 'Project Name',
  description: '한 줄 설명',
  period: '2026.01 — 2026.06',
  skills: ['Spring Boot', 'Docker'],
  purpose: '프로젝트 목적',
  role: ['백엔드 개발 — 맡은 기능과 담당 범위'],
  details: [{ title: '구현 주제', text: '기술을 선택한 이유와 구현 방법' }],
  workflow: ['입력', '처리', '결과'],
  challenges: [
    {
      problem: '구축 과정에서 해결해야 할 요구사항',
      solution: '과제를 해결하기 위한 접근 방법',
      result: '구현 결과 또는 현재 검증 상태',
    },
  ],
  troubleshooting: [
    {
      title: '사례 제목',
      problem: '발생한 문제',
      cause: '확인한 원인',
      solution: '해결 방법',
      result: '개선 결과',
    },
  ],
  improvements: ['향후 확장 방향'],
  evidenceNote: '공개 자료로 확인할 수 있는 범위와 실제 실행 결과의 구분',
  evidence: [
    { label: '배포 설정', url: 'https://github.com/user/backend/blob/main/Jenkinsfile', description: '자료에서 확인할 수 있는 구현 내용' },
  ],
  achievements: ['프로젝트 성과'],
  links: [
    { label: 'Backend', url: 'https://github.com/user/backend' },
    { label: 'Frontend', url: 'https://github.com/user/frontend' },
    { label: 'Figma', url: 'https://figma.com/...' },
  ],
  architecture: architectureImage,
  architectureAlt: '시스템 아키텍처 설명',
  images: [
    {
      src: pipelineImage,
      alt: 'CI/CD 파이프라인 설명',
      caption: 'CI/CD 파이프라인',
    },
  ],
  video: {
    youtubeId: 'YouTube 영상 ID',
    title: '영상 접근성 설명',
  },
}
```

### 필수 값과 선택 값

- `slug`: 상세 페이지 주소에 사용하는 고유한 영문 식별자입니다.
- `period`: `2026.01 — 2026.06` 또는 `2026.01.01 — 2026.06.30` 형식의 기간입니다. 주요·미니 프로젝트 모두 종료일 기준 최신순으로 자동 정렬하며, 종료일이 같으면 시작일을 비교합니다. `진행중` 또는 `현재`인 프로젝트는 먼저 표시됩니다.
- `experience`: 실무·사내 테스트·개인 프로젝트·대학 프로젝트 등 경험의 성격입니다. 카드와 상세 페이지에 표시합니다.
- `status`, `outcome`: 담당 범위·진행 상태와 결과 요약입니다. 수치가 있다면 해당 조회·디렉터리 등 측정 대상을 함께 적습니다. 생략하면 해당 영역이 숨겨집니다.
- `workflow`: 주요 구현 앞에 순서대로 표시할 짧은 단계 이름입니다. 생략하면 기존 구현 목록만 표시합니다.
- `role`은 `영역 — 담당 범위` 형식으로 작성하면 영역과 설명이 구분되어 표시됩니다. 일반 문자열도 지원합니다.
- `github`: 링크가 하나인 경우 저장소 URL을 문자열로 지정할 수 있습니다.
- `links`: 링크가 여러 개인 경우 `{ label, url }` 객체를 배열로 추가합니다. 카드와 상세 페이지에 함께 표시됩니다.
- `challenges`: 반복 작업 자동화나 설계 요구사항을 `{ problem, solution, result }` 형식으로 작성합니다. 상세 페이지의 ‘해결 과제’에 표시됩니다.
- `troubleshooting`에는 실제 발생한 문제와 해결 방법을 작성합니다. `title`, `cause`, `result`는 필요한 경우에만 추가합니다.
- 두 항목은 함께 사용할 수 있으며, 생략하거나 `[]`로 지정하면 해당 영역이 숨겨집니다.
- `improvements`: 확장 방향이 없으면 생략하거나 `[]`로 지정합니다.
- `evidenceNote`, `evidence`: ‘코드·설정 자료’에 표시할 설명과 `{ label, url, description }` 링크 목록입니다. 공개 코드·설정·README와 실제 테스트 결과의 범위를 구분합니다. 회사의 비공개 주소·설정·로그는 추가하지 않습니다.
- `versionInfo`: `{ title, description }` 목록입니다. 확인한 버전 정보이며 기본적으로 접어서 표시합니다. 보조 증빙 링크는 `supplemental: true`로 지정합니다.
- `achievements`: 논문·수상 등 구현 내용과 구분할 성과를 문자열 배열로 작성합니다. 생략하거나 `[]`로 지정하면 ‘성과’ 영역이 숨겨집니다.
- `architecture`: 없으면 `''`로 지정합니다.
- 카드 표지는 `architecture`에 등록한 도면을 우선 표시합니다. WebP 파일이 있으면 `architectureThumbnail`, `architectureOptimized` 순으로 사용하며, 상세 페이지에서 원본을 열 수 있습니다. 도면이 없으면 `ProjectCover.jsx`에서 `slug`에 연결한 일러스트를 표시합니다. 별도 일러스트가 없는 프로젝트는 `cover: { icon: 'database', subtitle: '관련 기술·기능' }`을 지정할 수 있습니다.
- `images`: 없으면 `[]`로 지정합니다. 여러 장을 넣으면 반응형 갤러리로 표시됩니다.
- `video`: YouTube 영상을 상세 페이지에서 바로 재생하려면 `youtubeId`와 `title`을 지정합니다. 영상이 없으면 생략합니다.

상세 페이지에서 아키텍처나 갤러리 이미지를 누르면 원본을 확대해서 볼 수 있습니다. `+`와 `-`로 배율을 조절하고 `0`으로 화면에 맞춥니다. `Esc`를 누르면 닫힙니다.

이미지는 외부 URL에 직접 연결하기보다 `src/assets/projects/`에 저장한 뒤 import하는 방식을 권장합니다. 현재 아키텍처·파이프라인 이미지도 해당 디렉터리에서 import합니다.

## Git 주의사항

`.gitignore`에서 다음 항목을 제외합니다.

- `node_modules/`, `dist/`, `.vite/`, `coverage/`
- `.env`, `.env.*` (`.env.example`은 제외하지 않음)
- `.vercel/`, 로그, IDE, OS 생성 파일
- 개인 정보가 포함된 `*이력서*.pdf`

## Vercel 배포

1. GitHub 저장소에 프로젝트를 push합니다.
2. Vercel 대시보드에서 **Add New → Project**를 선택합니다.
3. GitHub 저장소를 연결합니다.
4. Framework Preset을 `Vite`로 선택합니다.
5. Build Command는 `npm run build`, Output Directory는 `dist`로 설정합니다.
6. **Deploy**를 선택합니다.

`vercel.json`에 동일한 설정이 포함되어 있으며, 이후 GitHub의 연결된 브랜치에 push하면 Vercel이 자동으로 빌드·배포합니다.

```text
로컬 수정 → Git Commit → GitHub Push → Vercel 빌드·배포
```
