// 포트폴리오 내용은 이 파일에서 수정합니다.
window.portfolioContent = {
  meta: {
    title: "조용장 | 프론트엔드 개발자",
    description: "프론트엔드 개발자 조용장의 포트폴리오. 사내 결재 서비스와 어드민, 웹 메신저를 만들고 운영합니다.",
  },
  profile: {
    headline: ["복잡한 결재를", "쉬운 화면으로."],
    lede: "프론트엔드 개발자 조용장입니다. 사내 결재 서비스를 만들고 운영하며, 메신저를 웹으로 옮기고 있습니다.",
    trust: "2023년부터 Samsung SDS에서 일하고 있습니다",
    moreSkills: "JavaScript, HTML, CSS, Vitest, Git도 함께 씁니다.",
  },
  // art: scripts/illustrations.js에 있는 그림 이름
  projects: [
    {
      art: "approval",
      name: "사내 결재 서비스",
      summary: "회사마다 다른 정책과 예외를 담아 결재 작성, 검토, 승인 화면을 만들고 운영합니다.",
      badge: "Samsung SDS - Approval",
      period: "2023.02 - 현재",
      title: "사내 결재 서비스 주요 화면 개발과 운영",
      description:
        "결재 메인, 결재 작성, 관리자, 승인 흐름처럼 성격이 다른 화면을 함께 다루며 각 회사 별 정책과 예외가 많은 업무 UI를 구조적으로 개발하였습니다. 사용자가 편리하게 결재를 작성할 수 있게 화면 로직과 상태 흐름을 다듬고, 계속 수정되는 요구사항을 흡수하기 쉬운 형태로 만드는 데 집중했습니다.",
      impact:
        "실제 결재 사용자라고 생각하며 구현하고 사용자 행동 순서를 다시 설계하고, 운영 중 발생하던 복잡도를 줄이는 방향으로 화면 구조와 유지보수 작업을 하였습니다.",
      pills: ["React", "JavaScript", "Redux", "React Query"],
      detail: {
        images: [
          {
            src: "./res/결재사진1.png",
            alt: "사내 결재 서비스 주요 화면 첫 번째 이미지",
            caption: "결재 서비스 주요 화면: 미결함과 결재 상황",
          },
          {
            src: "./res/결재사진2.png",
            alt: "사내 결재 서비스 주요 화면 두 번째 이미지",
            caption: "결재 서비스 주요 화면: 결재 작성",
          },
        ],
        overview:
          "회사별 정책과 결재 흐름이 다른 상황에서도 사용자가 작성, 검토, 승인 과정을 자연스럽게 이어갈 수 있도록 주요 화면의 상태와 인터랙션을 정리했습니다.",
        tasks: [
          "결재 메인, 작성, 관리자, 승인 흐름의 화면 구현 및 운영",
          "회사별 정책과 예외 케이스를 반영하기 쉬운 화면 구조 설계",
          "운영 중 발견되는 사용성 이슈와 복잡한 상태 흐름 개선",
        ],
        result:
          "반복적으로 바뀌는 요구사항을 더 안정적으로 반영할 수 있게 되었고, 사용자 행동 순서에 맞춘 화면 개선 경험을 쌓았습니다.",
      },
    },
    {
      art: "admin",
      name: "결재 어드민",
      summary: "jQuery로 되어 있던 관리 화면을 설계부터 다시 해서 React로 옮겼습니다.",
      badge: "Samsung SDS - Approval admin",
      period: "2023.02 - 현재",
      title: "사내 결재 어드민 서비스 주요 화면 개발과 운영",
      description:
        "기존에 제이쿼리로 개발되어 있던 사내 결재 어드민 서비스를 react로 개발하고 유지보수 작업을 하였습니다.",
      impact:
        "처음 설계부터 시작하여 React 개발 및 운영까지 진행하였고, 추가 개발에 맞춰서 기능을 추가하였습니다.",
      pills: ["React", "JavaScript", "Redux", "React Query"],
      detail: {
        images: [
          {
            src: "./res/결재어드민사진.png",
            alt: "사내 결재 어드민 서비스 주요 화면 이미지",
            caption: "결재 어드민 주요 화면",
          },
        ],
        overview:
          "기존 jQuery 기반 어드민을 React 기반 화면으로 전환하며, 운영자가 여러 설정과 관리 기능을 더 예측 가능하게 다룰 수 있도록 구현했습니다.",
        tasks: [
          "React 기반 어드민 화면 설계 및 개발",
          "운영 중 추가되는 관리 기능과 정책 변경 대응",
          "기존 화면의 흐름을 유지하면서 유지보수하기 쉬운 컴포넌트 구조 정리",
        ],
        result:
          "새 기능을 추가하기 쉬운 기반을 만들고, 결재 서비스 운영에 필요한 관리 화면을 꾸준히 개선했습니다.",
      },
    },
    {
      art: "messenger",
      name: "웹 메신저 전환",
      summary: "Electron 메신저의 기능을 그대로 지키면서 웹 브라우저에서도 동작하게 넓히고 있습니다.",
      badge: "Samsung SDS - Web Messenger TF",
      period: "2026.03 - 현재",
      title: "Electron 기반의 메신저를 웹 기반 환경으로 확장하는 전환",
      description:
        "Electron 기반으로 IPC 통신 및 서버 통신등을 웹환경에서도 동작할 수 있게 개발을 진행하였습니다. Electron의 기존 모든 기능은 다 동작하면서 웹 메신저에서도 동작할 수 있게 하기 위해서 알맞은 분기 처리와 테스트 코드를 통한 점검을 진행하였습니다.",
      impact:
        "같은 제품이더라도 환경이 달라질 때 어떤 레이어를 공통화해야 하는지, 어떤 인터랙션은 새로 설계해야 하는지 더 깊게 고민하게 됐습니다.",
      pills: ["Electron", "Architecture", "Cross-platform", "UI Structure"],
      detail: {
        drawingCaption: "아직 구현 중이라 실제 화면 대신 구조를 그림으로 담았습니다.",
        overview:
          "Electron 환경에서 동작하던 메신저 기능을 웹 환경에서도 사용할 수 있도록 통신 방식과 환경별 분기 구조를 정리했습니다.",
        tasks: [
          "IPC 통신과 서버 통신 흐름의 웹 환경 대응",
          "Electron 기능을 유지하면서 웹 메신저에서도 동작하는 분기 처리",
          "환경 차이로 생기는 회귀를 줄이기 위한 테스트 코드 기반 점검",
        ],
        result:
          "플랫폼이 달라져도 공통 기능을 유지하는 방법과, 환경별로 새로 설계해야 하는 경계를 더 명확히 이해하게 됐습니다.",
      },
    },
    {
      art: "matrios",
      name: "Matrios 교육 서비스",
      summary: "React 화면 구현부터 AWS로 서비스를 연결하는 일까지 폭넓게 맡았습니다.",
      badge: "Matrios - FullStack Development",
      period: "2021.06 - 2022.05",
      title: "교육형 서비스 프론트엔드 개발",
      description:
        "React 기반 서비스 개발에 참여하며 화면 구현뿐 아니라 AWS Amplify, Lambda, DynamoDB, API Gateway를 활용한 연결 구조까지 폭넓게 경험했습니다. 제품을 실제로 굴러가게 만드는 기본기를 쌓은 시기였습니다.",
      impact:
        "프론트엔드 구현을 중심으로 서비스 연결 구조를 이해하고, 기능이 실제 사용 흐름 안에서 자연스럽게 동작하도록 다듬었습니다.",
      pills: ["React", "AWS Amplify", "Lambda", "DynamoDB"],
      detail: {
        images: [
          {
            src: "./res/Matrios사진.png",
            alt: "교육형 서비스 주요 화면 이미지",
            caption: "Matrios 주요 화면",
          },
        ],
        overview:
          "교육형 서비스의 화면 구현과 클라우드 기반 연결 구조를 함께 경험하며, 사용자가 실제로 이용하는 흐름 안에서 기능이 완성되도록 개발했습니다.",
        tasks: [
          "React 기반 주요 화면 구현",
          "AWS Amplify, Lambda, DynamoDB, API Gateway 연동 경험",
          "기능 단위 화면과 데이터 흐름을 함께 확인하며 서비스 안정화 참여",
        ],
        result:
          "프론트엔드 화면 구현을 넘어 제품이 실제 서비스로 동작하기 위해 필요한 연결 구조와 기본기를 익혔습니다.",
      },
    },
  ],
  career: [
    {
      company: "Samsung SDS",
      period: "2023.02 - 현재",
      summary: "사내 업무 서비스의 주요 화면을 개발하고 운영하며, 다양한 웹 UI를 다듬고 있습니다.",
      roles: [
        "결재 서비스 메인/작성/관리자 화면 개발 및 운영",
        "Electron 환경 확장을 위한 공통 구조 정리 참여",
      ],
    },
    {
      company: "Matrios",
      period: "2021.06 - 2022.05",
      summary: "교육형 서비스 개발에 참여하며 프론트엔드 구현과 클라우드 기반 연결 구조를 함께 경험했습니다.",
      roles: [
        "React 기반 화면 구현",
        "AWS Amplify, Lambda, DynamoDB, API Gateway 연동 경험",
      ],
    },
  ],
  contactLinks: [
    { id: "email", label: "이메일", note: "dydwkd48670@gmail.com", href: "mailto:dydwkd48670@gmail.com" },
    { id: "github", label: "GitHub", note: "github.com/dydwkd486", href: "https://github.com/dydwkd486" },
    { id: "resume", label: "이력서", note: "Word 문서 내려받기", href: "./jo_yongjang_resume.docx", download: true },
  ],
};
