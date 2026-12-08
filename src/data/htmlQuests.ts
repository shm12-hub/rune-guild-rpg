import { QuestDefinition } from '../types/rpg';

export const HTML_QUESTS: QuestDefinition[] = [
  {
    "id": "H1-1",
    "version": "5.0.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-basic",
    "sectionTitle": "HTML 기초 태그 (제목 · 문단 · 목록 · 강조)",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "웹 페이지 첫 제목(h1)과 소개 문단(p)",
    "conceptTag": "h1 · p 태그",
    "story": "웹 페이지의 가장 큰 제목은 <h1>, 본문 문단은 <p> 태그로 작성합니다.",
    "goal": "<h1> 태그에 'PyRPG 모험가 길드'를, <p> 태그에 '코딩으로 성장하는 도트 RPG'를 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "h1 제목에 PyRPG 포함 · p 문단에 도트 RPG 포함",
    "starterCode": "<___>PyRPG 모험가 길드</___>\n<p>코딩으로 성장하는 도트 RPG</p>\n",
    "solutionCode": "<h1>PyRPG 모험가 길드</h1>\n<p>코딩으로 성장하는 도트 RPG</p>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "h1",
          "textIncludes": "PyRPG",
          "description": "h1 제목에 PyRPG 포함"
        },
        {
          "selector": "p",
          "textIncludes": "도트 RPG",
          "description": "p 문단에 도트 RPG 포함"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "h1 · p 태그 접근 순서",
        "body": "<h1>...</h1>으로 최상위 제목을 감쌉니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `<h1>PyRPG 모험가 길드</h1>` 입니다.",
        "codeExample": "<h1>PyRPG 모험가 길드</h1>"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `<h1>PyRPG 모험가 길드</h1>` 를 적용해 보세요.",
        "codeExample": "<h1>PyRPG 모험가 길드</h1>"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<h1>PyRPG 모험가 길드</h1>\n<p>코딩으로 성장하는 도트 RPG</p>"
      }
    ],
    "sourceRef": "HTML/CSS H1A — h1 · p 태그",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 공지 제목과 안내문",
      "story": "웹 페이지 첫 제목(h1)과 소개 문단(p)의 변형 실습입니다.",
      "goal": "<h2>공지사항</h2>과 <p>오늘의 퀘스트를 확인하세요</p>를 작성하세요.",
      "providedData": "DOM 검사 2개",
      "expectedOutput": "h2 공지사항 · p 안내문",
      "starterCode": "<___>공지사항</___>\n<p>오늘의 퀘스트를 확인하세요</p>\n",
      "solutionCode": "<h2>공지사항</h2>\n<p>오늘의 퀘스트를 확인하세요</p>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "h2",
            "textIncludes": "공지사항",
            "description": "h2 공지사항"
          },
          {
            "selector": "p",
            "textIncludes": "퀘스트",
            "description": "p 안내문"
          }
        ]
      }
    }
  },
  {
    "id": "H1-2",
    "version": "5.0.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-basic",
    "sectionTitle": "HTML 기초 태그 (제목 · 문단 · 목록 · 강조)",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "순서 없는 목록(ul · li) 만들기",
    "conceptTag": "ul · li 목록",
    "story": "장비 목록처럼 순서가 중요하지 않은 항목들은 <ul> 안에 <li> 태그로 나열합니다.",
    "goal": "<ul> 안에 최소 3개의 <li> 항목(검, 방패, 포션)을 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "ul 안에 li 3개 이상 · 포션 항목 포함",
    "starterCode": "<ul>\n  <li>검</li>\n  <li>방패</li>\n  <___>포션</___>\n</ul>\n",
    "solutionCode": "<ul>\n  <li>검</li>\n  <li>방패</li>\n  <li>포션</li>\n</ul>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "ul > li",
          "minCount": 3,
          "description": "ul 안에 li 3개 이상"
        },
        {
          "selector": "li",
          "textIncludes": "포션",
          "description": "포션 항목 포함"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "ul · li 목록 접근 순서",
        "body": "목록 항목은 <li>...</li> 태그를 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `<li>포션</li>` 입니다.",
        "codeExample": "<li>포션</li>"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `<li>포션</li>` 를 적용해 보세요.",
        "codeExample": "<li>포션</li>"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<ul>\n  <li>검</li>\n  <li>방패</li>\n  <li>포션</li>\n</ul>"
      }
    ],
    "sourceRef": "HTML/CSS H1A — ul · li 목록",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 순서 있는 목록(ol)",
      "story": "순서 없는 목록(ul · li) 만들기의 변형 실습입니다.",
      "goal": "<ol> 안에 <li> 3개(1단계, 2단계, 3단계)를 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "ol 안에 li 3개 이상",
      "starterCode": "<___>\n  <li>1단계</li>\n  <li>2단계</li>\n  <li>3단계</li>\n</___>\n",
      "solutionCode": "<ol>\n  <li>1단계</li>\n  <li>2단계</li>\n  <li>3단계</li>\n</ol>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "ol > li",
            "minCount": 3,
            "description": "ol 안에 li 3개 이상"
          }
        ]
      }
    }
  },
  {
    "id": "H1-3",
    "version": "5.0.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-basic",
    "sectionTitle": "HTML 기초 태그 (제목 · 문단 · 목록 · 강조)",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "중요 텍스트 강조 (strong · em)",
    "conceptTag": "strong · em",
    "story": "시각적 굵기뿐 아니라 의미상 중요한 내용은 <strong>, 기울임 강조는 <em>을 씁니다.",
    "goal": "<p> 문장 안에 <strong>보스전</strong>과 <em>필수</em> 강조 태그를 모두 포함하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "strong 강조(보스전) · em 강조(필수)",
    "starterCode": "<p>오늘의 <___>보스전</___>은 <em>필수</em> 참여입니다.</p>\n",
    "solutionCode": "<p>오늘의 <strong>보스전</strong>은 <em>필수</em> 참여입니다.</p>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "p strong",
          "textIncludes": "보스전",
          "description": "strong 강조(보스전)"
        },
        {
          "selector": "p em",
          "textIncludes": "필수",
          "description": "em 강조(필수)"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "strong · em 접근 순서",
        "body": "중요 키워드를 <strong>보스전</strong>으로 감쌉니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `<strong>보스전</strong>` 입니다.",
        "codeExample": "<strong>보스전</strong>"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `<strong>보스전</strong>` 를 적용해 보세요.",
        "codeExample": "<strong>보스전</strong>"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<p>오늘의 <strong>보스전</strong>은 <em>필수</em> 참여입니다.</p>"
      }
    ],
    "sourceRef": "HTML/CSS H1A — strong · em",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 코드 인라인 강조(code)",
      "story": "중요 텍스트 강조 (strong · em)의 변형 실습입니다.",
      "goal": "<p> 안에 <code>print()</code> 태그를 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "code 태그 포함",
      "starterCode": "<p>파이썬 출력 함수는 <___>print()</___> 입니다.</p>\n",
      "solutionCode": "<p>파이썬 출력 함수는 <code>print()</code> 입니다.</p>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "p code",
            "textIncludes": "print()",
            "description": "code 태그 포함"
          }
        ]
      }
    }
  },
  {
    "id": "H1-4",
    "version": "5.0.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-basic",
    "sectionTitle": "HTML 기초 태그 (제목 · 문단 · 목록 · 강조)",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "제목 계층 구조 (h1 → h2 → h3)",
    "conceptTag": "Heading 계층",
    "story": "문서의 검색엔진 최적화(SEO)와 접근성을 위해 제목은 h1 → h2 → h3 순서로 계층화합니다.",
    "goal": "h1('학습 로드맵'), h2('1단계 입문'), h3('HTML 기초') 세 계층을 모두 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 3개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "h1 제목 · h2 소제목 · h3 세부 제목",
    "starterCode": "<h1>학습 로드맵</h1>\n<___>1단계 입문</___>\n<h3>HTML 기초</h3>\n",
    "solutionCode": "<h1>학습 로드맵</h1>\n<h2>1단계 입문</h2>\n<h3>HTML 기초</h3>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "h1",
          "textIncludes": "로드맵",
          "description": "h1 제목"
        },
        {
          "selector": "h2",
          "textIncludes": "입문",
          "description": "h2 소제목"
        },
        {
          "selector": "h3",
          "textIncludes": "HTML",
          "description": "h3 세부 제목"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Heading 계층 접근 순서",
        "body": "중간 단계 제목은 <h2>...</h2>를 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `<h2>1단계 입문</h2>` 입니다.",
        "codeExample": "<h2>1단계 입문</h2>"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `<h2>1단계 입문</h2>` 를 적용해 보세요.",
        "codeExample": "<h2>1단계 입문</h2>"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<h1>학습 로드맵</h1>\n<h2>1단계 입문</h2>\n<h3>HTML 기초</h3>"
      }
    ],
    "sourceRef": "HTML/CSS H1A — Heading 계층",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 수평선 구분(hr)",
      "story": "제목 계층 구조 (h1 → h2 → h3)의 변형 실습입니다.",
      "goal": "<h1>제목</h1>, <hr>, <p>본문</p>을 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "hr 구분선 존재",
      "starterCode": "<h1>제목</h1>\n<___>\n<p>본문</p>\n",
      "solutionCode": "<h1>제목</h1>\n<hr>\n<p>본문</p>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "hr",
            "minCount": 1,
            "description": "hr 구분선 존재"
          }
        ]
      }
    }
  },
  {
    "id": "H1-5",
    "version": "5.0.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-basic",
    "sectionTitle": "HTML 기초 태그 (제목 · 문단 · 목록 · 강조)",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "H1A 보스: 모험가 프로필 카드 초안",
    "conceptTag": "HTML 기초 종합",
    "story": "HTML 기초 구간의 수호자가 제목·문단·강조·목록이 모두 담긴 프로필 HTML을 요구합니다!",
    "goal": "<article> 안에 <h1>('모험가 리아'), <p>(<strong>레벨 10</strong> 포함), <ul> 안에 <li> 2개 이상을 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 3개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "article 내 h1 이름 · strong 레벨 표시 · 스킬 li 2개 이상",
    "starterCode": "<article>\n  <h1>모험가 리아</h1>\n  <p>현재 <___>레벨 10</___> 마법사입니다.</p>\n  <ul>\n    <li>Python</li>\n    <li>SQL</li>\n  </ul>\n</article>\n",
    "solutionCode": "<article>\n  <h1>모험가 리아</h1>\n  <p>현재 <strong>레벨 10</strong> 마법사입니다.</p>\n  <ul>\n    <li>Python</li>\n    <li>SQL</li>\n  </ul>\n</article>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "article h1",
          "textIncludes": "리아",
          "description": "article 내 h1 이름"
        },
        {
          "selector": "article p strong",
          "textIncludes": "레벨 10",
          "description": "strong 레벨 표시"
        },
        {
          "selector": "article ul li",
          "minCount": 2,
          "description": "스킬 li 2개 이상"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "HTML 기초 종합 접근 순서",
        "body": "<strong>레벨 10</strong>으로 강조를 완성합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `<strong>레벨 10</strong>` 입니다.",
        "codeExample": "<strong>레벨 10</strong>"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `<strong>레벨 10</strong>` 를 적용해 보세요.",
        "codeExample": "<strong>레벨 10</strong>"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<article>\n  <h1>모험가 리아</h1>\n  <p>현재 <strong>레벨 10</strong> 마법사입니다.</p>\n  <ul>\n    <li>Python</li>\n    <li>SQL</li>\n  </ul>\n</article>"
      }
    ],
    "sourceRef": "HTML/CSS H1A — HTML 기초 종합",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 퀘스트 공고 카드",
      "story": "H1A 보스: 모험가 프로필 카드 초안의 변형 실습입니다.",
      "goal": "<section> 안에 <h2>('오늘의 의뢰'), <p>, <ol><li> 2개를 작성하세요.",
      "providedData": "DOM 검사 2개",
      "expectedOutput": "section h2 · ol li 2개 이상",
      "starterCode": "<section>\n  <h2>오늘의 의뢰</h2>\n  <p>아래 순서로 진행하세요.</p>\n  <ol><li>코드 작성</li><___>제출</___></ol>\n</section>\n",
      "solutionCode": "<section>\n  <h2>오늘의 의뢰</h2>\n  <p>아래 순서로 진행하세요.</p>\n  <ol><li>코드 작성</li><li>제출</li></ol>\n</section>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "section h2",
            "textIncludes": "의뢰",
            "description": "section h2"
          },
          {
            "selector": "section ol li",
            "minCount": 2,
            "description": "ol li 2개 이상"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "H1A 마크업 수호자",
      "title": "HTML/CSS H1A 보스",
      "maxHp": 170,
      "introLine": "HTML 기초 종합 구조로 완벽한 웹 화면을 렌더링해 보아라!",
      "defeatLine": "견고하고 아름다운 시맨틱 마크업이로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H1-6",
    "version": "5.0.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-sem",
    "sectionTitle": "링크 · 이미지 · 시맨틱 레이아웃 태그",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "하이퍼링크(a)와 새 탭 열기",
    "conceptTag": "a · href · target",
    "story": "다른 페이지로 이동하는 링크는 <a> 태그의 href 속성으로 주소를 지정합니다.",
    "goal": "href='https://example.com'이고 target='_blank'인 <a> 링크('공식 문서 보기')를 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "href 주소 일치 · 새 탭 target='_blank'",
    "starterCode": "<a ___=\"https://example.com\" target=\"_blank\" rel=\"noopener\">공식 문서 보기</a>\n",
    "solutionCode": "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">공식 문서 보기</a>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "a",
          "attrName": "href",
          "attrValue": "https://example.com",
          "description": "href 주소 일치"
        },
        {
          "selector": "a",
          "attrName": "target",
          "attrValue": "_blank",
          "description": "새 탭 target='_blank'"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "a · href · target 접근 순서",
        "body": "링크 대상 URL 속성은 href입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `href` 입니다.",
        "codeExample": "href"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `href` 를 적용해 보세요.",
        "codeExample": "href"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">공식 문서 보기</a>"
      }
    ],
    "sourceRef": "HTML/CSS H1B — a · href · target",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 이메일 링크",
      "story": "하이퍼링크(a)와 새 탭 열기의 변형 실습입니다.",
      "goal": "href='mailto:help@pyrpg.dev'인 <a> 링크를 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "mailto 링크",
      "starterCode": "<a href=\"___\">문의하기</a>\n",
      "solutionCode": "<a href=\"mailto:help@pyrpg.dev\">문의하기</a>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "a",
            "attrName": "href",
            "attrValue": "mailto:help@pyrpg.dev",
            "description": "mailto 링크"
          }
        ]
      }
    }
  },
  {
    "id": "H1-7",
    "version": "5.0.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-sem",
    "sectionTitle": "링크 · 이미지 · 시맨틱 레이아웃 태그",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "이미지(img)와 대체 텍스트(alt)",
    "conceptTag": "img · src · alt",
    "story": "이미지가 로드되지 않거나 스크린 리더가 읽을 때를 위해 alt 속성은 필수입니다.",
    "goal": "src='/hero.png'이고 alt='도트 모험가 캐릭터' 속성을 가진 <img> 태그를 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "img src 속성 · 접근성 alt 속성",
    "starterCode": "<img src=\"/hero.png\" ___=\"도트 모험가 캐릭터\" width=\"120\">\n",
    "solutionCode": "<img src=\"/hero.png\" alt=\"도트 모험가 캐릭터\" width=\"120\">",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "img",
          "attrName": "src",
          "attrValue": "/hero.png",
          "description": "img src 속성"
        },
        {
          "selector": "img",
          "attrName": "alt",
          "attrValue": "도트 모험가 캐릭터",
          "description": "접근성 alt 속성"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "img · src · alt 접근 순서",
        "body": "이미지 대체 설명 속성은 alt입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `alt` 입니다.",
        "codeExample": "alt"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `alt` 를 적용해 보세요.",
        "codeExample": "alt"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<img src=\"/hero.png\" alt=\"도트 모험가 캐릭터\" width=\"120\">"
      }
    ],
    "sourceRef": "HTML/CSS H1B — img · src · alt",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: figure와 figcaption",
      "story": "이미지(img)와 대체 텍스트(alt)의 변형 실습입니다.",
      "goal": "<figure> 안에 <img>와 <figcaption>('길드 지도')을 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "figcaption 캡션",
      "starterCode": "<figure>\n  <img src=\"/map.png\" alt=\"지도\">\n  <___>길드 지도</___>\n</figure>\n",
      "solutionCode": "<figure>\n  <img src=\"/map.png\" alt=\"지도\">\n  <figcaption>길드 지도</figcaption>\n</figure>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "figure figcaption",
            "textIncludes": "길드 지도",
            "description": "figcaption 캡션"
          }
        ]
      }
    }
  },
  {
    "id": "H1-8",
    "version": "5.0.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-sem",
    "sectionTitle": "링크 · 이미지 · 시맨틱 레이아웃 태그",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "시맨틱 헤더와 내비게이션 (header · nav)",
    "conceptTag": "header · nav",
    "story": "<div>만 남발하는 대신 <header>와 <nav>를 쓰면 문서 구조가 명확해집니다.",
    "goal": "<header> 안에 <h1>('PyRPG')와 <nav>를 넣고, <nav> 안에 <a> 링크 2개 이상을 배치하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "header 내 h1 · nav 내 링크 2개 이상",
    "starterCode": "<header>\n  <h1>PyRPG</h1>\n  <___>\n    <a href=\"#map\">월드맵</a>\n    <a href=\"#shop\">상점</a>\n  </___>\n</header>\n",
    "solutionCode": "<header>\n  <h1>PyRPG</h1>\n  <nav>\n    <a href=\"#map\">월드맵</a>\n    <a href=\"#shop\">상점</a>\n  </nav>\n</header>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "header h1",
          "textIncludes": "PyRPG",
          "description": "header 내 h1"
        },
        {
          "selector": "header nav a",
          "minCount": 2,
          "description": "nav 내 링크 2개 이상"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "header · nav 접근 순서",
        "body": "메뉴 영역은 시맨틱 태그 <nav>...</nav>로 감쌉니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `<nav>` 입니다.",
        "codeExample": "<nav>"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `<nav>` 를 적용해 보세요.",
        "codeExample": "<nav>"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<header>\n  <h1>PyRPG</h1>\n  <nav>\n    <a href=\"#map\">월드맵</a>\n    <a href=\"#shop\">상점</a>\n  </nav>\n</header>"
      }
    ],
    "sourceRef": "HTML/CSS H1B — header · nav",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: footer 저작권 영역",
      "story": "시맨틱 헤더와 내비게이션 (header · nav)의 변형 실습입니다.",
      "goal": "<footer> 안에 <p>('© 2026 PyRPG')를 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "footer 내 p",
      "starterCode": "<___><p>© 2026 PyRPG</p></___>\n",
      "solutionCode": "<footer><p>© 2026 PyRPG</p></footer>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "footer p",
            "textIncludes": "PyRPG",
            "description": "footer 내 p"
          }
        ]
      }
    }
  },
  {
    "id": "H1-9",
    "version": "5.0.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-sem",
    "sectionTitle": "링크 · 이미지 · 시맨틱 레이아웃 태그",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "본문(main)과 구역(section) 구조화",
    "conceptTag": "main · section · footer",
    "story": "페이지의 핵심 본문은 <main>으로 감싸고 주제별 구역은 <section>으로 나눕니다.",
    "goal": "<main> 안에 2개 이상의 <section>과 그 아래 <footer>를 배치하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "main 내 section 2개 이상 · footer 존재",
    "starterCode": "<main>\n  <section><h2>Python</h2></section>\n  <___><h2>SQL</h2></___>\n</main>\n<footer>PyRPG</footer>\n",
    "solutionCode": "<main>\n  <section><h2>Python</h2></section>\n  <section><h2>SQL</h2></section>\n</main>\n<footer>PyRPG</footer>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "main > section",
          "minCount": 2,
          "description": "main 내 section 2개 이상"
        },
        {
          "selector": "footer",
          "minCount": 1,
          "description": "footer 존재"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "main · section · footer 접근 순서",
        "body": "두 번째 주제 구역도 <section>...</section>으로 감쌉니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `<section>` 입니다.",
        "codeExample": "<section>"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `<section>` 를 적용해 보세요.",
        "codeExample": "<section>"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<main>\n  <section><h2>Python</h2></section>\n  <section><h2>SQL</h2></section>\n</main>\n<footer>PyRPG</footer>"
      }
    ],
    "sourceRef": "HTML/CSS H1B — main · section · footer",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: aside 사이드바 추가",
      "story": "본문(main)과 구역(section) 구조화의 변형 실습입니다.",
      "goal": "<main>과 <aside>를 나란히 배치하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "aside 사이드바",
      "starterCode": "<main><p>본문</p></main>\n<___><p>사이드바</p></___>\n",
      "solutionCode": "<main><p>본문</p></main>\n<aside><p>사이드바</p></aside>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "aside",
            "textIncludes": "사이드바",
            "description": "aside 사이드바"
          }
        ]
      }
    }
  },
  {
    "id": "H1-10",
    "version": "5.0.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-sem",
    "sectionTitle": "링크 · 이미지 · 시맨틱 레이아웃 태그",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "H1B 보스: 시맨틱 풀페이지 골격 완성",
    "conceptTag": "시맨틱 HTML5 종합",
    "story": "HTML 입문 최종 보스! header·nav·main·article·footer가 완벽히 갖춰진 페이지를 세우세요.",
    "goal": "<header>(<nav> 포함), <main>(<article>과 <img> 포함), <footer> 구조를 모두 완성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 3개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "header nav 링크 · article 이미지 + alt · footer 구역",
    "starterCode": "<header>\n  <nav><a href=\"#home\">홈</a></nav>\n</header>\n<main>\n  <article>\n    <h2>오늘의 퀘스트</h2>\n    <img src=\"/boss.png\" alt=\"보스\">\n  </article>\n</main>\n<___><p>PyRPG</p></___>\n",
    "solutionCode": "<header>\n  <nav><a href=\"#home\">홈</a></nav>\n</header>\n<main>\n  <article>\n    <h2>오늘의 퀘스트</h2>\n    <img src=\"/boss.png\" alt=\"보스\">\n  </article>\n</main>\n<footer><p>PyRPG</p></footer>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "header nav a",
          "minCount": 1,
          "description": "header nav 링크"
        },
        {
          "selector": "main article img",
          "attrName": "alt",
          "description": "article 이미지 + alt"
        },
        {
          "selector": "footer",
          "minCount": 1,
          "description": "footer 구역"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "시맨틱 HTML5 종합 접근 순서",
        "body": "페이지 하단 영역은 <footer>...</footer>로 마무리합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `<footer>` 입니다.",
        "codeExample": "<footer>"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `<footer>` 를 적용해 보세요.",
        "codeExample": "<footer>"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<header>\n  <nav><a href=\"#home\">홈</a></nav>\n</header>\n<main>\n  <article>\n    <h2>오늘의 퀘스트</h2>\n    <img src=\"/boss.png\" alt=\"보스\">\n  </article>\n</main>\n<footer><p>PyRPG</p></footer>"
      }
    ],
    "sourceRef": "HTML/CSS H1B — 시맨틱 HTML5 종합",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: details/summary 접이식 안내",
      "story": "H1B 보스: 시맨틱 풀페이지 골격 완성의 변형 실습입니다.",
      "goal": "<details> 안에 <summary>('힌트 보기')와 <p>를 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "summary 태그",
      "starterCode": "<details>\n  <___>힌트 보기</___>\n  <p>시맨틱 태그를 활용하세요.</p>\n</details>\n",
      "solutionCode": "<details>\n  <summary>힌트 보기</summary>\n  <p>시맨틱 태그를 활용하세요.</p>\n</details>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "details summary",
            "textIncludes": "힌트",
            "description": "summary 태그"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "H1B 마크업 수호자",
      "title": "HTML/CSS H1B 보스",
      "maxHp": 170,
      "introLine": "시맨틱 HTML5 종합 구조로 완벽한 웹 화면을 렌더링해 보아라!",
      "defeatLine": "견고하고 아름다운 시맨틱 마크업이로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H1-11",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-text",
    "sectionTitle": "인용문(blockquote) · 코드블록(pre/code) · 정의목록(dl)",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "인용문 블록 (blockquote · cite)",
    "conceptTag": "blockquote · cite",
    "story": "외부 명언이나 문헌을 길게 인용할 때는 <blockquote>와 출처 <cite>를 함께 사용합니다.",
    "goal": "<blockquote> 안에 문장 '코드는 읽히기 위해 쓴다'와 <cite>PyRPG 지침서</cite>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "blockquote 본문 · cite 출처",
    "starterCode": "<___>\n  <p>코드는 읽히기 위해 쓴다</p>\n  <cite>PyRPG 지침서</cite>\n</___>\n",
    "solutionCode": "<blockquote>\n  <p>코드는 읽히기 위해 쓴다</p>\n  <cite>PyRPG 지침서</cite>\n</blockquote>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "blockquote p",
          "textIncludes": "코드",
          "description": "blockquote 본문"
        },
        {
          "selector": "blockquote cite",
          "textIncludes": "PyRPG",
          "description": "cite 출처"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "blockquote · cite 접근 순서",
        "body": "긴 인용문 블록 태그는 <blockquote>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `blockquote` 입니다.",
        "codeExample": "blockquote"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `blockquote` 를 적용해 보세요.",
        "codeExample": "blockquote"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<blockquote>\n  <p>코드는 읽히기 위해 쓴다</p>\n  <cite>PyRPG 지침서</cite>\n</blockquote>"
      }
    ],
    "sourceRef": "HTML/CSS H1C — blockquote · cite",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 짧은 인라인 인용(q)",
      "story": "인용문 블록 (blockquote · cite)의 변형 실습입니다.",
      "goal": "<p> 안에 <q>배움에는 끝이 없다</q>를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "q 인라인 인용",
      "starterCode": "<p>선배가 말하길 <___>배움에는 끝이 없다</___>고 했다.</p>\n",
      "solutionCode": "<p>선배가 말하길 <q>배움에는 끝이 없다</q>고 했다.</p>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "p q",
            "textIncludes": "배움",
            "description": "q 인라인 인용"
          }
        ]
      }
    }
  },
  {
    "id": "H1-12",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-text",
    "sectionTitle": "인용문(blockquote) · 코드블록(pre/code) · 정의목록(dl)",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "여러 줄 코드 블록 (pre · code)",
    "conceptTag": "pre · code",
    "story": "들여쓰기와 줄바꿈을 그대로 유지해 코드를 보여줄 때는 <pre> 안에 <code>를 감쌉니다.",
    "goal": "<pre><code> 안에 파이썬 코드 print('PyRPG')를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "pre > code 블록",
    "starterCode": "<___><code>print('PyRPG')</code></___>\n",
    "solutionCode": "<pre><code>print('PyRPG')</code></pre>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "pre > code",
          "textIncludes": "PyRPG",
          "description": "pre > code 블록"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pre · code 접근 순서",
        "body": "서식과 줄바꿈을 보존하는 태그는 <pre>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `pre` 입니다.",
        "codeExample": "pre"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `pre` 를 적용해 보세요.",
        "codeExample": "pre"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<pre><code>print('PyRPG')</code></pre>"
      }
    ],
    "sourceRef": "HTML/CSS H1C — pre · code",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 프로그램 출력(samp)",
      "story": "여러 줄 코드 블록 (pre · code)의 변형 실습입니다.",
      "goal": "<p> 안에 <samp>OK 200</samp>을 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "samp 출력 태그",
      "starterCode": "<p>응답: <___>OK 200</___></p>\n",
      "solutionCode": "<p>응답: <samp>OK 200</samp></p>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "p samp",
            "textIncludes": "OK 200",
            "description": "samp 출력 태그"
          }
        ]
      }
    }
  },
  {
    "id": "H1-13",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-text",
    "sectionTitle": "인용문(blockquote) · 코드블록(pre/code) · 정의목록(dl)",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "용어 정의 목록 (dl · dt · dd)",
    "conceptTag": "dl · dt · dd",
    "story": "사전이나 FAQ처럼 '용어(dt) + 설명(dd)' 쌍을 나열할 때는 <dl> 정의 목록이 시맨틱합니다.",
    "goal": "<dl> 안에 <dt>HTML</dt>과 <dd>웹 문서 구조 언어</dd>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "dt 용어 · dd 설명",
    "starterCode": "<dl>\n  <dt>HTML</dt>\n  <___>웹 문서 구조 언어</___>\n</dl>\n",
    "solutionCode": "<dl>\n  <dt>HTML</dt>\n  <dd>웹 문서 구조 언어</dd>\n</dl>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "dl dt",
          "textIncludes": "HTML",
          "description": "dt 용어"
        },
        {
          "selector": "dl dd",
          "textIncludes": "웹 문서",
          "description": "dd 설명"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "dl · dt · dd 접근 순서",
        "body": "정의 설명 태그는 <dd>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `dd` 입니다.",
        "codeExample": "dd"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `dd` 를 적용해 보세요.",
        "codeExample": "dd"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<dl>\n  <dt>HTML</dt>\n  <dd>웹 문서 구조 언어</dd>\n</dl>"
      }
    ],
    "sourceRef": "HTML/CSS H1C — dl · dt · dd",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 두 개 용어 정의",
      "story": "용어 정의 목록 (dl · dt · dd)의 변형 실습입니다.",
      "goal": "<dl> 안에 <dt> 2개와 <dd> 2개를 작성하세요.",
      "providedData": "DOM · CSS 검증 2개",
      "expectedOutput": "dt 2개 · dd 2개",
      "starterCode": "<dl><dt>SQL</dt><dd>질의어</dd><dt>JS</dt><___>스크립트</___></dl>\n",
      "solutionCode": "<dl><dt>SQL</dt><dd>질의어</dd><dt>JS</dt><dd>스크립트</dd></dl>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "dl dt",
            "minCount": 2,
            "description": "dt 2개"
          },
          {
            "selector": "dl dd",
            "minCount": 2,
            "description": "dd 2개"
          }
        ]
      }
    }
  },
  {
    "id": "H1-14",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-text",
    "sectionTitle": "인용문(blockquote) · 코드블록(pre/code) · 정의목록(dl)",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "형광펜 강조(mark)와 수정 이력(del · ins)",
    "conceptTag": "mark · del · ins",
    "story": "가격 할인이나 문서 변경 이력에서 취소선은 <del>, 새 내용은 <ins>, 검색어 강조는 <mark>를 씁니다.",
    "goal": "<p> 안에 <del>100G</del>, <ins>80G</ins>, <mark>특가</mark>를 모두 포함하세요.",
    "providedData": "실시간 DOM · CSS 검증 (3개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "del 원가 · ins 할인가 · mark 강조",
    "starterCode": "<p><del>100G</del> <ins>80G</ins> <___>특가</___></p>\n",
    "solutionCode": "<p><del>100G</del> <ins>80G</ins> <mark>특가</mark></p>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "p del",
          "textIncludes": "100G",
          "description": "del 원가"
        },
        {
          "selector": "p ins",
          "textIncludes": "80G",
          "description": "ins 할인가"
        },
        {
          "selector": "p mark",
          "textIncludes": "특가",
          "description": "mark 강조"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "mark · del · ins 접근 순서",
        "body": "하이라이트 태그는 <mark>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `mark` 입니다.",
        "codeExample": "mark"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `mark` 를 적용해 보세요.",
        "codeExample": "mark"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<p><del>100G</del> <ins>80G</ins> <mark>특가</mark></p>"
      }
    ],
    "sourceRef": "HTML/CSS H1C — mark · del · ins",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 위첨자(sup)와 아래첨자(sub)",
      "story": "형광펜 강조(mark)와 수정 이력(del · ins)의 변형 실습입니다.",
      "goal": "H<sub>2</sub>O와 2<sup>10</sup>을 작성하세요.",
      "providedData": "DOM · CSS 검증 2개",
      "expectedOutput": "sub 아래첨자 · sup 위첨자",
      "starterCode": "<p>H<___>2</___>O, 2<sup>10</sup></p>\n",
      "solutionCode": "<p>H<sub>2</sub>O, 2<sup>10</sup></p>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "sub",
            "textIncludes": "2",
            "description": "sub 아래첨자"
          },
          {
            "selector": "sup",
            "textIncludes": "10",
            "description": "sup 위첨자"
          }
        ]
      }
    }
  },
  {
    "id": "H1-15",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-text",
    "sectionTitle": "인용문(blockquote) · 코드블록(pre/code) · 정의목록(dl)",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "H1C 보스: 블로그 게시물 메타(time · address)",
    "conceptTag": "time · datetime · address",
    "story": "텍스트 시맨틱 보스! 기계가 읽을 수 있는 날짜(<time datetime>)와 작성자(<address>)를 갖춘 글을 완성하세요.",
    "goal": "<article> 안에 <h2>('릴리즈 노트'), <time datetime='2026-12-03'>, <address>('PyRPG 팀')을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "time datetime 속성 · address 작성자",
    "starterCode": "<article>\n  <h2>릴리즈 노트</h2>\n  <___ datetime=\"2026-12-03\">2026년 12월 3일</___>\n  <address>PyRPG 팀</address>\n</article>\n",
    "solutionCode": "<article>\n  <h2>릴리즈 노트</h2>\n  <time datetime=\"2026-12-03\">2026년 12월 3일</time>\n  <address>PyRPG 팀</address>\n</article>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "article time",
          "attrName": "datetime",
          "attrValue": "2026-12-03",
          "description": "time datetime 속성"
        },
        {
          "selector": "article address",
          "textIncludes": "PyRPG",
          "description": "address 작성자"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "time · datetime · address 접근 순서",
        "body": "날짜·시간 시맨틱 태그는 <time datetime=\"...\">입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `time` 입니다.",
        "codeExample": "time"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `time` 를 적용해 보세요.",
        "codeExample": "time"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<article>\n  <h2>릴리즈 노트</h2>\n  <time datetime=\"2026-12-03\">2026년 12월 3일</time>\n  <address>PyRPG 팀</address>\n</article>"
      }
    ],
    "sourceRef": "HTML/CSS H1C — time · datetime · address",
    "verified": true,
    "baseXp": 100,
    "baseCoins": 100,
    "variant": {
      "titleSuffix": "변형: 인용+날짜 카드",
      "story": "H1C 보스: 블로그 게시물 메타(time · address)의 변형 실습입니다.",
      "goal": "<article>에 <blockquote>와 <time datetime='2026-01-01'>을 넣으세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "time 태그",
      "starterCode": "<article><blockquote>공지</blockquote><___ datetime=\"2026-01-01\">새해</___></article>\n",
      "solutionCode": "<article><blockquote>공지</blockquote><time datetime=\"2026-01-01\">새해</time></article>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "article time",
            "attrName": "datetime",
            "attrValue": "2026-01-01",
            "description": "time 태그"
          }
        ]
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "H1C 마크업 수호자",
      "title": "HTML/CSS H1C 보스",
      "maxHp": 185,
      "introLine": "time · datetime · address 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H1-16",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-media",
    "sectionTitle": "내부 앵커 · audio/video · iframe · picture 미디어",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "페이지 내부 목차 점프 (id · #앵커)",
    "conceptTag": "a href='#id'",
    "story": "긴 문서에서 목차를 클릭해 특정 섹션으로 바로 이동하려면 href='#섹션ID'와 id='섹션ID'를 연결합니다.",
    "goal": "href='#faq'인 <a> 링크와 id='faq'인 <section>을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "href='#faq' 앵커 · 대상 section#faq",
    "starterCode": "<a href=\"___\">FAQ로 이동</a>\n<section id=\"faq\"><h2>자주 묻는 질문</h2></section>\n",
    "solutionCode": "<a href=\"#faq\">FAQ로 이동</a>\n<section id=\"faq\"><h2>자주 묻는 질문</h2></section>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "a",
          "attrName": "href",
          "attrValue": "#faq",
          "description": "href='#faq' 앵커"
        },
        {
          "selector": "section#faq",
          "minCount": 1,
          "description": "대상 section#faq"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "a href='#id' 접근 순서",
        "body": "같은 페이지 내 ID로 이동하는 링크는 #을 붙여 \"#faq\"로 씁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `#faq` 입니다.",
        "codeExample": "#faq"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `#faq` 를 적용해 보세요.",
        "codeExample": "#faq"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<a href=\"#faq\">FAQ로 이동</a>\n<section id=\"faq\"><h2>자주 묻는 질문</h2></section>"
      }
    ],
    "sourceRef": "HTML/CSS H1D — a href='#id'",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 다운로드 링크 속성",
      "story": "페이지 내부 목차 점프 (id · #앵커)의 변형 실습입니다.",
      "goal": "download 속성이 있는 <a> 링크를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "download 속성",
      "starterCode": "<a href=\"/guide.pdf\" ___>가이드 받기</a>\n",
      "solutionCode": "<a href=\"/guide.pdf\" download>가이드 받기</a>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "a[download]",
            "minCount": 1,
            "description": "download 속성"
          }
        ]
      }
    }
  },
  {
    "id": "H1-17",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-media",
    "sectionTitle": "내부 앵커 · audio/video · iframe · picture 미디어",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "오디오 플레이어 삽입 (audio · controls)",
    "conceptTag": "audio · controls",
    "story": "배경음악이나 효과음 미리듣기를 제공할 때 <audio controls src='...'>를 사용합니다.",
    "goal": "controls 속성과 src='/bgm.mp3'를 가진 <audio> 태그를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "audio controls + src",
    "starterCode": "<___ controls src=\"/bgm.mp3\">오디오 미지원 브라우저</___>\n",
    "solutionCode": "<audio controls src=\"/bgm.mp3\">오디오 미지원 브라우저</audio>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "audio[controls]",
          "attrName": "src",
          "attrValue": "/bgm.mp3",
          "description": "audio controls + src"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "audio · controls 접근 순서",
        "body": "오디오 재생 태그는 <audio>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `audio` 입니다.",
        "codeExample": "audio"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `audio` 를 적용해 보세요.",
        "codeExample": "audio"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<audio controls src=\"/bgm.mp3\">오디오 미지원 브라우저</audio>"
      }
    ],
    "sourceRef": "HTML/CSS H1D — audio · controls",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 음소거 자동 반복 오디오",
      "story": "오디오 플레이어 삽입 (audio · controls)의 변형 실습입니다.",
      "goal": "controls와 loop 속성이 있는 <audio src='/sfx.mp3'>를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "audio loop 속성",
      "starterCode": "<audio controls ___ src=\"/sfx.mp3\"></audio>\n",
      "solutionCode": "<audio controls loop src=\"/sfx.mp3\"></audio>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "audio[controls][loop]",
            "minCount": 1,
            "description": "audio loop 속성"
          }
        ]
      }
    }
  },
  {
    "id": "H1-18",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-media",
    "sectionTitle": "내부 앵커 · audio/video · iframe · picture 미디어",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "비디오 플레이어와 썸네일 (video · poster)",
    "conceptTag": "video · poster · controls",
    "story": "<video>에 poster 속성을 주면 재생 전에 표시될 대표 썸네일 이미지를 지정할 수 있습니다.",
    "goal": "controls, poster='/thumb.png', src='/intro.mp4' 속성을 가진 <video>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "video poster 속성",
    "starterCode": "<video controls ___=\"/thumb.png\" src=\"/intro.mp4\"></video>\n",
    "solutionCode": "<video controls poster=\"/thumb.png\" src=\"/intro.mp4\"></video>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "video[controls]",
          "attrName": "poster",
          "attrValue": "/thumb.png",
          "description": "video poster 속성"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "video · poster · controls 접근 순서",
        "body": "비디오 썸네일 이미지 속성은 poster입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `poster` 입니다.",
        "codeExample": "poster"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `poster` 를 적용해 보세요.",
        "codeExample": "poster"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<video controls poster=\"/thumb.png\" src=\"/intro.mp4\"></video>"
      }
    ],
    "sourceRef": "HTML/CSS H1D — video · poster · controls",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 음소거 비디오",
      "story": "비디오 플레이어와 썸네일 (video · poster)의 변형 실습입니다.",
      "goal": "controls muted 속성을 가진 <video src='/demo.mp4'>를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "video muted",
      "starterCode": "<video controls ___ src=\"/demo.mp4\"></video>\n",
      "solutionCode": "<video controls muted src=\"/demo.mp4\"></video>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "video[controls][muted]",
            "minCount": 1,
            "description": "video muted"
          }
        ]
      }
    }
  },
  {
    "id": "H1-19",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-media",
    "sectionTitle": "내부 앵커 · audio/video · iframe · picture 미디어",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "외부 문서 임베드 (iframe · title)",
    "conceptTag": "iframe · title",
    "story": "지도나 미리보기 창을 넣는 <iframe>은 웹 접근성을 위해 반드시 title 속성을 적어야 합니다.",
    "goal": "src='/preview.html'이고 title='미리보기 화면'인 <iframe>을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "iframe title 속성",
    "starterCode": "<___ src=\"/preview.html\" title=\"미리보기 화면\"></___>\n",
    "solutionCode": "<iframe src=\"/preview.html\" title=\"미리보기 화면\"></iframe>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "iframe",
          "attrName": "title",
          "attrValue": "미리보기 화면",
          "description": "iframe title 속성"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "iframe · title 접근 순서",
        "body": "인라인 프레임 태그는 <iframe>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `iframe` 입니다.",
        "codeExample": "iframe"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `iframe` 를 적용해 보세요.",
        "codeExample": "iframe"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<iframe src=\"/preview.html\" title=\"미리보기 화면\"></iframe>"
      }
    ],
    "sourceRef": "HTML/CSS H1D — iframe · title",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 지연 로딩 이미지",
      "story": "외부 문서 임베드 (iframe · title)의 변형 실습입니다.",
      "goal": "loading='lazy'인 <img src='/pic.png' alt='사진'>을 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "loading='lazy'",
      "starterCode": "<img src=\"/pic.png\" alt=\"사진\" ___=\"lazy\">\n",
      "solutionCode": "<img src=\"/pic.png\" alt=\"사진\" loading=\"lazy\">",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "img",
            "attrName": "loading",
            "attrValue": "lazy",
            "description": "loading='lazy'"
          }
        ]
      }
    }
  },
  {
    "id": "H1-20",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-media",
    "sectionTitle": "내부 앵커 · audio/video · iframe · picture 미디어",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "H1D 보스: 반응형 이미지 (<picture> · <source>)",
    "conceptTag": "picture · source · srcset",
    "story": "미디어 구간의 보스! 화면 크기에 따라 최적 이미지를 선택하는 <picture>+<source>+<img> 구조를 완성하세요.",
    "goal": "<picture> 안에 <source media='(min-width: 800px)' srcset='/wide.png'>와 폴백 <img src='/small.png' alt='배너'>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "source srcset · 폴백 img + alt",
    "starterCode": "<picture>\n  <___ media=\"(min-width: 800px)\" srcset=\"/wide.png\">\n  <img src=\"/small.png\" alt=\"배너\">\n</picture>\n",
    "solutionCode": "<picture>\n  <source media=\"(min-width: 800px)\" srcset=\"/wide.png\">\n  <img src=\"/small.png\" alt=\"배너\">\n</picture>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "picture source",
          "attrName": "srcset",
          "attrValue": "/wide.png",
          "description": "source srcset"
        },
        {
          "selector": "picture img",
          "attrName": "alt",
          "attrValue": "배너",
          "description": "폴백 img + alt"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "picture · source · srcset 접근 순서",
        "body": "조건별 미디어 소스를 지정하는 태그는 <source>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `source` 입니다.",
        "codeExample": "source"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `source` 를 적용해 보세요.",
        "codeExample": "source"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<picture>\n  <source media=\"(min-width: 800px)\" srcset=\"/wide.png\">\n  <img src=\"/small.png\" alt=\"배너\">\n</picture>"
      }
    ],
    "sourceRef": "HTML/CSS H1D — picture · source · srcset",
    "verified": true,
    "baseXp": 100,
    "baseCoins": 100,
    "variant": {
      "titleSuffix": "변형: audio 내부 source",
      "story": "H1D 보스: 반응형 이미지 (<picture> · <source>)의 변형 실습입니다.",
      "goal": "<audio controls> 안에 <source src='/a.mp3' type='audio/mpeg'>를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "audio source",
      "starterCode": "<audio controls><___ src=\"/a.mp3\" type=\"audio/mpeg\"></audio>\n",
      "solutionCode": "<audio controls><source src=\"/a.mp3\" type=\"audio/mpeg\"></audio>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "audio source",
            "attrName": "type",
            "attrValue": "audio/mpeg",
            "description": "audio source"
          }
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "H1D 마크업 수호자",
      "title": "HTML/CSS H1D 보스",
      "maxHp": 185,
      "introLine": "picture · source · srcset 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H1-21",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-doc",
    "sectionTitle": "약어(abbr) · 키보드(kbd) · 접이식(details) & 입문 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "약어 툴팁 설명 (<abbr title>)",
    "conceptTag": "abbr · title",
    "story": "SQL, API 같은 약어 위에 마우스를 올리면 풀네임이 뜨도록 <abbr title='...'>를 사용합니다.",
    "goal": "title='Structured Query Language'인 <abbr>SQL</abbr> 태그를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "abbr title 속성",
    "starterCode": "<p><___ title=\"Structured Query Language\">SQL</___>을 배웁니다.</p>\n",
    "solutionCode": "<p><abbr title=\"Structured Query Language\">SQL</abbr>을 배웁니다.</p>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "abbr",
          "attrName": "title",
          "attrValue": "Structured Query Language",
          "description": "abbr title 속성"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "abbr · title 접근 순서",
        "body": "약어 태그는 <abbr>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `abbr` 입니다.",
        "codeExample": "abbr"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `abbr` 를 적용해 보세요.",
        "codeExample": "abbr"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<p><abbr title=\"Structured Query Language\">SQL</abbr>을 배웁니다.</p>"
      }
    ],
    "sourceRef": "HTML/CSS H1E — abbr · title",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: DOM 약어",
      "story": "약어 툴팁 설명 (<abbr title>)의 변형 실습입니다.",
      "goal": "title='Document Object Model'인 <abbr>DOM</abbr>을 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "abbr DOM",
      "starterCode": "<___ title=\"Document Object Model\">DOM</___>\n",
      "solutionCode": "<abbr title=\"Document Object Model\">DOM</abbr>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "abbr",
            "textIncludes": "DOM",
            "description": "abbr DOM"
          }
        ]
      }
    }
  },
  {
    "id": "H1-22",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-doc",
    "sectionTitle": "약어(abbr) · 키보드(kbd) · 접이식(details) & 입문 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "키보드 단축키 표기 (<kbd>)",
    "conceptTag": "kbd",
    "story": "Ctrl+Enter 실행 단축키 안내처럼 사용자가 눌러야 할 키 입력은 <kbd> 태그로 표현합니다.",
    "goal": "<p> 안에 <kbd>Ctrl</kbd> + <kbd>Enter</kbd>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "kbd 2개 이상 · Ctrl 키",
    "starterCode": "<p>실행 단축키: <___>Ctrl</___> + <kbd>Enter</kbd></p>\n",
    "solutionCode": "<p>실행 단축키: <kbd>Ctrl</kbd> + <kbd>Enter</kbd></p>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "p kbd",
          "minCount": 2,
          "description": "kbd 2개 이상"
        },
        {
          "selector": "kbd",
          "textIncludes": "Ctrl",
          "description": "Ctrl 키"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "kbd 접근 순서",
        "body": "키보드 입력 표시 태그는 <kbd>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `kbd` 입니다.",
        "codeExample": "kbd"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `kbd` 를 적용해 보세요.",
        "codeExample": "kbd"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<p>실행 단축키: <kbd>Ctrl</kbd> + <kbd>Enter</kbd></p>"
      }
    ],
    "sourceRef": "HTML/CSS H1E — kbd",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: Tab 들여쓰기 안내",
      "story": "키보드 단축키 표기 (<kbd>)의 변형 실습입니다.",
      "goal": "<kbd>Tab</kbd> 태그를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "kbd Tab",
      "starterCode": "<p><___>Tab</___> 키로 들여쓰기</p>\n",
      "solutionCode": "<p><kbd>Tab</kbd> 키로 들여쓰기</p>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "kbd",
            "textIncludes": "Tab",
            "description": "kbd Tab"
          }
        ]
      }
    }
  },
  {
    "id": "H1-23",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-doc",
    "sectionTitle": "약어(abbr) · 키보드(kbd) · 접이식(details) & 입문 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "접고 펼치는 FAQ (<details> · <summary>)",
    "conceptTag": "details · summary",
    "story": "JavaScript 없이도 HTML만으로 클릭해서 열고 닫는 아코디언 FAQ를 만들 수 있습니다.",
    "goal": "<details open> 안에 <summary>('클라우드 저장이 되나요?')와 <p>('네, 자동 동기화됩니다.')를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "기본 열린 details[open] · 답변 본문",
    "starterCode": "<details ___>\n  <summary>클라우드 저장이 되나요?</summary>\n  <p>네, 자동 동기화됩니다.</p>\n</details>\n",
    "solutionCode": "<details open>\n  <summary>클라우드 저장이 되나요?</summary>\n  <p>네, 자동 동기화됩니다.</p>\n</details>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "details[open] summary",
          "textIncludes": "클라우드",
          "description": "기본 열린 details[open]"
        },
        {
          "selector": "details p",
          "textIncludes": "동기화",
          "description": "답변 본문"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "details · summary 접근 순서",
        "body": "처음부터 펼쳐진 상태로 두려면 open 속성을 추가합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `open` 입니다.",
        "codeExample": "open"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `open` 를 적용해 보세요.",
        "codeExample": "open"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<details open>\n  <summary>클라우드 저장이 되나요?</summary>\n  <p>네, 자동 동기화됩니다.</p>\n</details>"
      }
    ],
    "sourceRef": "HTML/CSS H1E — details · summary",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 닫힌 FAQ",
      "story": "접고 펼치는 FAQ (<details> · <summary>)의 변형 실습입니다.",
      "goal": "<details> 안에 <summary>('상자 확률')과 <p>('에픽 이상')을 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "details summary",
      "starterCode": "<___><summary>상자 확률</summary><p>에픽 이상</p></___>\n",
      "solutionCode": "<details><summary>상자 확률</summary><p>에픽 이상</p></details>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "details summary",
            "textIncludes": "상자",
            "description": "details summary"
          }
        ]
      }
    }
  },
  {
    "id": "H1-24",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-doc",
    "sectionTitle": "약어(abbr) · 키보드(kbd) · 접이식(details) & 입문 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "본문(main)과 보조 사이드바(aside) 문서 구조",
    "conceptTag": "main · article · aside",
    "story": "메인 콘텐츠와 관련 팁 사이드바를 시맨틱하게 분리해 문서 구조를 잡습니다.",
    "goal": "<main> 안에 <article>(<h2> 본문)과 <aside>(<h3> 팁)를 모두 배치하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "main article · main aside",
    "starterCode": "<main>\n  <article><h2>학습 가이드</h2><p>단계별로 풀어보세요.</p></article>\n  <___><h3>오늘의 팁</h3><p>단축키를 써보세요.</p></___>\n</main>\n",
    "solutionCode": "<main>\n  <article><h2>학습 가이드</h2><p>단계별로 풀어보세요.</p></article>\n  <aside><h3>오늘의 팁</h3><p>단축키를 써보세요.</p></aside>\n</main>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "main article h2",
          "textIncludes": "가이드",
          "description": "main article"
        },
        {
          "selector": "main aside h3",
          "textIncludes": "팁",
          "description": "main aside"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "main · article · aside 접근 순서",
        "body": "보조 콘텐츠 구역 태그는 <aside>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `aside` 입니다.",
        "codeExample": "aside"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `aside` 를 적용해 보세요.",
        "codeExample": "aside"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<main>\n  <article><h2>학습 가이드</h2><p>단계별로 풀어보세요.</p></article>\n  <aside><h3>오늘의 팁</h3><p>단축키를 써보세요.</p></aside>\n</main>"
      }
    ],
    "sourceRef": "HTML/CSS H1E — main · article · aside",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 작은 저작권 문구(small)",
      "story": "본문(main)과 보조 사이드바(aside) 문서 구조의 변형 실습입니다.",
      "goal": "<footer> 안에 <small>All rights reserved</small>를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "footer small",
      "starterCode": "<footer><___>All rights reserved</___></footer>\n",
      "solutionCode": "<footer><small>All rights reserved</small></footer>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "footer small",
            "textIncludes": "reserved",
            "description": "footer small"
          }
        ]
      }
    }
  },
  {
    "id": "H1-25",
    "version": "5.1.0",
    "subject": "html",
    "stage": 1,
    "sectionId": "html-1-doc",
    "sectionTitle": "약어(abbr) · 키보드(kbd) · 접이식(details) & 입문 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "HTML 입문 최종 보스: 튜토리얼 문서 풀페이지 마크업",
    "conceptTag": "HTML5 시맨틱 총정리",
    "story": "HTML 입문 최종 보스! 헤더 목차, 코드 예제, 용어 사전, FAQ, 푸터까지 순수 시맨틱 HTML로 완성하세요!",
    "goal": "<header><nav><a href='#faq'>, <main><article><pre><code>, <dl><dt><dd>, <section id='faq'><details><summary>, <footer> 구조를 완성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (5개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "헤더 앵커 · 코드 블록 · 용어 정의 · FAQ summary · 푸터 small",
    "starterCode": "<header><h1>PyRPG 입문서</h1><nav><a href=\"#faq\">FAQ</a></nav></header>\n<main>\n  <article><pre><code>print('Hello')</code></pre></article>\n  <dl><dt>HTML</dt><dd>구조</dd></dl>\n  <section id=\"faq\"><details><___>무료인가요?</___><p>네!</p></details></section>\n</main>\n<footer><small>© PyRPG</small></footer>\n",
    "solutionCode": "<header><h1>PyRPG 입문서</h1><nav><a href=\"#faq\">FAQ</a></nav></header>\n<main>\n  <article><pre><code>print('Hello')</code></pre></article>\n  <dl><dt>HTML</dt><dd>구조</dd></dl>\n  <section id=\"faq\"><details><summary>무료인가요?</summary><p>네!</p></details></section>\n</main>\n<footer><small>© PyRPG</small></footer>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "header nav a[href='#faq']",
          "minCount": 1,
          "description": "헤더 앵커"
        },
        {
          "selector": "main article pre code",
          "minCount": 1,
          "description": "코드 블록"
        },
        {
          "selector": "main dl dt",
          "minCount": 1,
          "description": "용어 정의"
        },
        {
          "selector": "section#faq details summary",
          "textIncludes": "무료",
          "description": "FAQ summary"
        },
        {
          "selector": "footer small",
          "minCount": 1,
          "description": "푸터 small"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "HTML5 시맨틱 총정리 접근 순서",
        "body": "details의 제목 태그는 <summary>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `summary` 입니다.",
        "codeExample": "summary"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `summary` 를 적용해 보세요.",
        "codeExample": "summary"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<header><h1>PyRPG 입문서</h1><nav><a href=\"#faq\">FAQ</a></nav></header>\n<main>\n  <article><pre><code>print('Hello')</code></pre></article>\n  <dl><dt>HTML</dt><dd>구조</dd></dl>\n  <section id=\"faq\"><details><summary>무료인가요?</summary><p>네!</p></details></section>\n</main>\n<footer><small>© PyRPG</small></footer>"
      }
    ],
    "sourceRef": "HTML/CSS H1E — HTML5 시맨틱 총정리",
    "verified": true,
    "baseXp": 210,
    "baseCoins": 210,
    "variant": {
      "titleSuffix": "변형: figure+time 기사 카드",
      "story": "HTML 입문 최종 보스: 튜토리얼 문서 풀페이지 마크업의 변형 실습입니다.",
      "goal": "<article> 안에 <figure><img><figcaption>과 <time datetime='2026-12-03'>을 작성하세요.",
      "providedData": "DOM · CSS 검증 2개",
      "expectedOutput": "figcaption · time",
      "starterCode": "<article><figure><img src=\"/a.png\" alt=\"표지\"><___>표지</___></figure><time datetime=\"2026-12-03\">오늘</time></article>\n",
      "solutionCode": "<article><figure><img src=\"/a.png\" alt=\"표지\"><figcaption>표지</figcaption></figure><time datetime=\"2026-12-03\">오늘</time></article>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "article figure figcaption",
            "textIncludes": "표지",
            "description": "figcaption"
          },
          {
            "selector": "article time",
            "attrName": "datetime",
            "attrValue": "2026-12-03",
            "description": "time"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "HTML/CSS 1스테이지 최종 보스",
      "title": "HTML/CSS 1스테이지 최종 보스",
      "maxHp": 310,
      "introLine": "HTML5 시맨틱 총정리 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H2-1",
    "version": "5.0.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-form",
    "sectionTitle": "표(table) · 입력 폼(form · label · input)",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "성적표 테이블 만들기 (table · thead · tbody)",
    "conceptTag": "table · th · td",
    "story": "행과 열이 있는 데이터를 표현할 때는 <table>, <thead>, <tbody>, <th>, <td>를 사용합니다.",
    "goal": "<thead>에 <th> 2개(이름, 점수), <tbody>에 <tr><td> 2칸 이상을 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "thead 헤더 th 2개 이상 · tbody 데이터 td 2개 이상",
    "starterCode": "<table>\n  <thead><tr><th>이름</th><th>점수</th></tr></thead>\n  <tbody>\n    <tr><td>리아</td><___>95</___></tr>\n  </tbody>\n</table>\n",
    "solutionCode": "<table>\n  <thead><tr><th>이름</th><th>점수</th></tr></thead>\n  <tbody>\n    <tr><td>리아</td><td>95</td></tr>\n  </tbody>\n</table>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "table thead th",
          "minCount": 2,
          "description": "thead 헤더 th 2개 이상"
        },
        {
          "selector": "table tbody td",
          "minCount": 2,
          "description": "tbody 데이터 td 2개 이상"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "table · th · td 접근 순서",
        "body": "표의 일반 데이터 셀은 <td>...</td>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `<td>95</td>` 입니다.",
        "codeExample": "<td>95</td>"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `<td>95</td>` 를 적용해 보세요.",
        "codeExample": "<td>95</td>"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<table>\n  <thead><tr><th>이름</th><th>점수</th></tr></thead>\n  <tbody>\n    <tr><td>리아</td><td>95</td></tr>\n  </tbody>\n</table>"
      }
    ],
    "sourceRef": "HTML/CSS H2A — table · th · td",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 표 제목(caption)",
      "story": "성적표 테이블 만들기 (table · thead · tbody)의 변형 실습입니다.",
      "goal": "<table> 안에 <caption>('랭킹표')을 추가하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "caption 존재",
      "starterCode": "<table><___>랭킹표</___><tr><td>1위</td></tr></table>\n",
      "solutionCode": "<table><caption>랭킹표</caption><tr><td>1위</td></tr></table>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "table caption",
            "textIncludes": "랭킹표",
            "description": "caption 존재"
          }
        ]
      }
    }
  },
  {
    "id": "H2-2",
    "version": "5.0.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-form",
    "sectionTitle": "표(table) · 입력 폼(form · label · input)",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "로그인 입력 폼 (form · label · input)",
    "conceptTag": "form · label · input",
    "story": "<label for='id'>와 <input id='id'>를 연결하면 라벨을 클릭해도 입력창에 포커스됩니다.",
    "goal": "<form> 안에 for='email'인 <label>, id='email' type='email'인 <input>, type='submit'인 <button>을 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 3개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "label for='email' · email input · submit 버튼",
    "starterCode": "<form>\n  <label for=\"email\">이메일</label>\n  <input id=\"email\" type=\"___\" required>\n  <button type=\"submit\">로그인</button>\n</form>\n",
    "solutionCode": "<form>\n  <label for=\"email\">이메일</label>\n  <input id=\"email\" type=\"email\" required>\n  <button type=\"submit\">로그인</button>\n</form>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "form label",
          "attrName": "for",
          "attrValue": "email",
          "description": "label for='email'"
        },
        {
          "selector": "form input#email",
          "attrName": "type",
          "attrValue": "email",
          "description": "email input"
        },
        {
          "selector": "form button",
          "attrName": "type",
          "attrValue": "submit",
          "description": "submit 버튼"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "form · label · input 접근 순서",
        "body": "이메일 입력 필드는 type=\"email\"로 지정합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `email` 입니다.",
        "codeExample": "email"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `email` 를 적용해 보세요.",
        "codeExample": "email"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<form>\n  <label for=\"email\">이메일</label>\n  <input id=\"email\" type=\"email\" required>\n  <button type=\"submit\">로그인</button>\n</form>"
      }
    ],
    "sourceRef": "HTML/CSS H2A — form · label · input",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 비밀번호 입력창",
      "story": "로그인 입력 폼 (form · label · input)의 변형 실습입니다.",
      "goal": "type='password'이고 placeholder='비밀번호'인 input을 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "password 타입",
      "starterCode": "<form><input type=\"___\" placeholder=\"비밀번호\"></form>\n",
      "solutionCode": "<form><input type=\"password\" placeholder=\"비밀번호\"></form>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "input",
            "attrName": "type",
            "attrValue": "password",
            "description": "password 타입"
          }
        ]
      }
    }
  },
  {
    "id": "H2-3",
    "version": "5.0.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-form",
    "sectionTitle": "표(table) · 입력 폼(form · label · input)",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "드롭다운 선택 메뉴 (select · option)",
    "conceptTag": "select · option",
    "story": "과목이나 직업 선택처럼 정해진 목록에서 하나를 고를 때는 <select>와 <option>을 씁니다.",
    "goal": "name='subject'인 <select> 안에 최소 3개의 <option>(Python, SQL, HTML)을 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "option 3개 이상 · HTML 옵션 존재",
    "starterCode": "<select name=\"subject\">\n  <option value=\"python\">Python</option>\n  <option value=\"sql\">SQL</option>\n  <___ value=\"html\">HTML</___>\n</select>\n",
    "solutionCode": "<select name=\"subject\">\n  <option value=\"python\">Python</option>\n  <option value=\"sql\">SQL</option>\n  <option value=\"html\">HTML</option>\n</select>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "select[name='subject'] option",
          "minCount": 3,
          "description": "option 3개 이상"
        },
        {
          "selector": "option[value='html']",
          "textIncludes": "HTML",
          "description": "HTML 옵션 존재"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "select · option 접근 순서",
        "body": "선택 항목은 <option value=\"html\">HTML</option>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `option` 입니다.",
        "codeExample": "option"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `option` 를 적용해 보세요.",
        "codeExample": "option"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<select name=\"subject\">\n  <option value=\"python\">Python</option>\n  <option value=\"sql\">SQL</option>\n  <option value=\"html\">HTML</option>\n</select>"
      }
    ],
    "sourceRef": "HTML/CSS H2A — select · option",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 여러 줄 입력창(textarea)",
      "story": "드롭다운 선택 메뉴 (select · option)의 변형 실습입니다.",
      "goal": "name='memo'이고 rows='4'인 <textarea>를 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "textarea rows=4",
      "starterCode": "<___ name=\"memo\" rows=\"4\"></___>\n",
      "solutionCode": "<textarea name=\"memo\" rows=\"4\"></textarea>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "textarea[name='memo']",
            "attrName": "rows",
            "attrValue": "4",
            "description": "textarea rows=4"
          }
        ]
      }
    }
  },
  {
    "id": "H2-4",
    "version": "5.0.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-form",
    "sectionTitle": "표(table) · 입력 폼(form · label · input)",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "체크박스와 라디오 버튼 그룹",
    "conceptTag": "checkbox · radio",
    "story": "라디오 버튼은 같은 name 속성을 공유해야 그룹 중 하나만 선택됩니다.",
    "goal": "name='level'인 type='radio' input 2개와 type='checkbox' input 1개를 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "같은 name 라디오 2개 · 체크박스 1개 이상",
    "starterCode": "<label><input type=\"radio\" name=\"level\" value=\"1\"> 입문</label>\n<label><input type=\"___\" name=\"level\" value=\"2\"> 초급</label>\n<label><input type=\"checkbox\" name=\"agree\"> 동의</label>\n",
    "solutionCode": "<label><input type=\"radio\" name=\"level\" value=\"1\"> 입문</label>\n<label><input type=\"radio\" name=\"level\" value=\"2\"> 초급</label>\n<label><input type=\"checkbox\" name=\"agree\"> 동의</label>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "input[type='radio'][name='level']",
          "minCount": 2,
          "description": "같은 name 라디오 2개"
        },
        {
          "selector": "input[type='checkbox']",
          "minCount": 1,
          "description": "체크박스 1개 이상"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "checkbox · radio 접근 순서",
        "body": "단일 선택 버튼은 type=\"radio\"입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `radio` 입니다.",
        "codeExample": "radio"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `radio` 를 적용해 보세요.",
        "codeExample": "radio"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<label><input type=\"radio\" name=\"level\" value=\"1\"> 입문</label>\n<label><input type=\"radio\" name=\"level\" value=\"2\"> 초급</label>\n<label><input type=\"checkbox\" name=\"agree\"> 동의</label>"
      }
    ],
    "sourceRef": "HTML/CSS H2A — checkbox · radio",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 숫자 입력 범위",
      "story": "체크박스와 라디오 버튼 그룹의 변형 실습입니다.",
      "goal": "type='number' min='1' max='10'인 input을 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "number input",
      "starterCode": "<input type=\"___\" min=\"1\" max=\"10\">\n",
      "solutionCode": "<input type=\"number\" min=\"1\" max=\"10\">",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "input[type='number']",
            "attrName": "max",
            "attrValue": "10",
            "description": "number input"
          }
        ]
      }
    }
  },
  {
    "id": "H2-5",
    "version": "5.0.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-form",
    "sectionTitle": "표(table) · 입력 폼(form · label · input)",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "H2A 보스: 모험가 등록 신청 폼 종합",
    "conceptTag": "form · fieldset · legend",
    "story": "표와 폼 구간의 보스! <fieldset>과 <legend>로 그룹화된 완전한 신청 폼을 제출하세요.",
    "goal": "<form> 안에 <fieldset>, <legend>('모험가 등록'), text input, select(option 2개 이상), submit button을 모두 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 4개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "fieldset legend · 이름 text input · 직업 option 2개 이상 · submit 버튼",
    "starterCode": "<form>\n  <fieldset>\n    <___>모험가 등록</___>\n    <input type=\"text\" name=\"hero\" required>\n    <select name=\"job\"><option>전사</option><option>마법사</option></select>\n    <button type=\"submit\">등록</button>\n  </fieldset>\n</form>\n",
    "solutionCode": "<form>\n  <fieldset>\n    <legend>모험가 등록</legend>\n    <input type=\"text\" name=\"hero\" required>\n    <select name=\"job\"><option>전사</option><option>마법사</option></select>\n    <button type=\"submit\">등록</button>\n  </fieldset>\n</form>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "form fieldset legend",
          "textIncludes": "등록",
          "description": "fieldset legend"
        },
        {
          "selector": "form input[type='text']",
          "minCount": 1,
          "description": "이름 text input"
        },
        {
          "selector": "form select option",
          "minCount": 2,
          "description": "직업 option 2개 이상"
        },
        {
          "selector": "form button[type='submit']",
          "minCount": 1,
          "description": "submit 버튼"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "form · fieldset · legend 접근 순서",
        "body": "fieldset의 제목 태그는 <legend>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `<legend>모험가 등록</legend>` 입니다.",
        "codeExample": "<legend>모험가 등록</legend>"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `<legend>모험가 등록</legend>` 를 적용해 보세요.",
        "codeExample": "<legend>모험가 등록</legend>"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<form>\n  <fieldset>\n    <legend>모험가 등록</legend>\n    <input type=\"text\" name=\"hero\" required>\n    <select name=\"job\"><option>전사</option><option>마법사</option></select>\n    <button type=\"submit\">등록</button>\n  </fieldset>\n</form>"
      }
    ],
    "sourceRef": "HTML/CSS H2A — form · fieldset · legend",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 검색 폼",
      "story": "H2A 보스: 모험가 등록 신청 폼 종합의 변형 실습입니다.",
      "goal": "<form> 안에 type='search' input과 button을 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "search input",
      "starterCode": "<form><input type=\"___\" placeholder=\"검색\"><button>찾기</button></form>\n",
      "solutionCode": "<form><input type=\"search\" placeholder=\"검색\"><button>찾기</button></form>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "form input[type='search']",
            "minCount": 1,
            "description": "search input"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "H2A 마크업 수호자",
      "title": "HTML/CSS H2A 보스",
      "maxHp": 170,
      "introLine": "form · fieldset · legend 구조로 완벽한 웹 화면을 렌더링해 보아라!",
      "defeatLine": "견고하고 아름다운 시맨틱 마크업이로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H2-6",
    "version": "5.0.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-css",
    "sectionTitle": "CSS 선택자 · 색상 · 박스 모델 · 카드 UI",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "클래스 선택자(.class)와 색상 스타일링",
    "conceptTag": "style · .class · color",
    "story": "<style> 블록 안에서 점(.)으로 시작하는 클래스 선택자로 요소의 글자색과 배경색을 꾸밉니다.",
    "goal": ".badge 클래스에 background와 color를 지정하고, <span class='badge'>EPIC</span> 요소를 렌더링하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "style 태그 존재 · span.badge 요소",
    "starterCode": "<style>\n  .___ { background: #6b46c1; color: #ffffff; padding: 4px 10px; border-radius: 6px; }\n</style>\n<span class=\"badge\">EPIC</span>\n",
    "solutionCode": "<style>\n  .badge { background: #6b46c1; color: #ffffff; padding: 4px 10px; border-radius: 6px; }\n</style>\n<span class=\"badge\">EPIC</span>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "style",
          "minCount": 1,
          "description": "style 태그 존재"
        },
        {
          "selector": "span.badge",
          "textIncludes": "EPIC",
          "description": "span.badge 요소"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": ".badge",
          "label": "클래스 선택자(.badge)"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "style · .class · color 접근 순서",
        "body": "HTML class=\"badge\"에 대응하는 CSS 선택자는 .badge입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `.badge` 입니다.",
        "codeExample": ".badge"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `.badge` 를 적용해 보세요.",
        "codeExample": ".badge"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .badge { background: #6b46c1; color: #ffffff; padding: 4px 10px; border-radius: 6px; }\n</style>\n<span class=\"badge\">EPIC</span>"
      }
    ],
    "sourceRef": "HTML/CSS H2B — style · .class · color",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: ID 선택자(#hero)",
      "story": "클래스 선택자(.class)와 색상 스타일링의 변형 실습입니다.",
      "goal": "#hero 선택자에 color를 지정하고 <div id='hero'>리아</div>를 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "div#hero 요소",
      "starterCode": "<style>___ { color: #f59e0b; }</style>\n<div id=\"hero\">리아</div>\n",
      "solutionCode": "<style>#hero { color: #f59e0b; }</style>\n<div id=\"hero\">리아</div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div#hero",
            "textIncludes": "리아",
            "description": "div#hero 요소"
          }
        ]
      }
    }
  },
  {
    "id": "H2-7",
    "version": "5.0.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-css",
    "sectionTitle": "CSS 선택자 · 색상 · 박스 모델 · 카드 UI",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "CSS 박스 모델 (padding · border · margin)",
    "conceptTag": "Box Model",
    "story": "안쪽 여백은 padding, 테두리는 border, 바깥 여백은 margin으로 조절합니다.",
    "goal": ".card 클래스에 padding, border, border-radius를 설정하고 <div class='card'>퀘스트 카드</div>를 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 1개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "div.card 렌더링",
    "starterCode": "<style>\n  .card { ___: 16px; border: 2px solid #d4af37; border-radius: 8px; background: #1e2430; color: #fff; }\n</style>\n<div class=\"card\">퀘스트 카드</div>\n",
    "solutionCode": "<style>\n  .card { padding: 16px; border: 2px solid #d4af37; border-radius: 8px; background: #1e2430; color: #fff; }\n</style>\n<div class=\"card\">퀘스트 카드</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.card",
          "textIncludes": "퀘스트 카드",
          "description": "div.card 렌더링"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "padding",
          "label": "padding 속성"
        },
        {
          "keyword": "border",
          "label": "border 속성"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Box Model 접근 순서",
        "body": "안쪽 여백 속성은 padding입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `padding` 입니다.",
        "codeExample": "padding"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `padding` 를 적용해 보세요.",
        "codeExample": "padding"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .card { padding: 16px; border: 2px solid #d4af37; border-radius: 8px; background: #1e2430; color: #fff; }\n</style>\n<div class=\"card\">퀘스트 카드</div>"
      }
    ],
    "sourceRef": "HTML/CSS H2B — Box Model",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: box-sizing: border-box",
      "story": "CSS 박스 모델 (padding · border · margin)의 변형 실습입니다.",
      "goal": ".box에 box-sizing: border-box와 width: 200px를 지정하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "div.box 요소",
      "starterCode": "<style>.box { ___: border-box; width: 200px; padding: 12px; border: 2px solid #999; }</style>\n<div class=\"box\">BOX</div>\n",
      "solutionCode": "<style>.box { box-sizing: border-box; width: 200px; padding: 12px; border: 2px solid #999; }</style>\n<div class=\"box\">BOX</div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.box",
            "textIncludes": "BOX",
            "description": "div.box 요소"
          }
        ]
      }
    }
  },
  {
    "id": "H2-8",
    "version": "5.0.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-css",
    "sectionTitle": "CSS 선택자 · 색상 · 박스 모델 · 카드 UI",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "버튼 호버(:hover) 인터랙션",
    "conceptTag": ":hover · cursor",
    "story": "마우스를 올렸을 때 색상이 바뀌는 :hover 가상 클래스로 살아있는 버튼 UI를 만듭니다.",
    "goal": ".btn과 .btn:hover 규칙을 작성하고 <button class='btn'>도전하기</button>를 배치하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 1개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "button.btn 존재",
    "starterCode": "<style>\n  .btn { background: #3b82f6; color: #fff; padding: 8px 16px; border: none; border-radius: 6px; cursor: pointer; }\n  .btn:___ { background: #2563eb; }\n</style>\n<button class=\"btn\">도전하기</button>\n",
    "solutionCode": "<style>\n  .btn { background: #3b82f6; color: #fff; padding: 8px 16px; border: none; border-radius: 6px; cursor: pointer; }\n  .btn:hover { background: #2563eb; }\n</style>\n<button class=\"btn\">도전하기</button>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "button.btn",
          "textIncludes": "도전하기",
          "description": "button.btn 존재"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": ":hover",
          "label": ":hover 가상 클래스"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": ":hover · cursor 접근 순서",
        "body": "마우스 오버 상태는 :hover 가상 클래스입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `hover` 입니다.",
        "codeExample": "hover"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `hover` 를 적용해 보세요.",
        "codeExample": "hover"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .btn { background: #3b82f6; color: #fff; padding: 8px 16px; border: none; border-radius: 6px; cursor: pointer; }\n  .btn:hover { background: #2563eb; }\n</style>\n<button class=\"btn\">도전하기</button>"
      }
    ],
    "sourceRef": "HTML/CSS H2B — :hover · cursor",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 테두리 둥근 알약 버튼",
      "story": "버튼 호버(:hover) 인터랙션의 변형 실습입니다.",
      "goal": ".pill에 border-radius: 999px를 지정하고 <button class='pill'>START</button>를 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "button.pill",
      "starterCode": "<style>.pill { border-radius: ___; padding: 6px 16px; }</style>\n<button class=\"pill\">START</button>\n",
      "solutionCode": "<style>.pill { border-radius: 999px; padding: 6px 16px; }</style>\n<button class=\"pill\">START</button>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "button.pill",
            "textIncludes": "START",
            "description": "button.pill"
          }
        ]
      }
    }
  },
  {
    "id": "H2-9",
    "version": "5.0.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-css",
    "sectionTitle": "CSS 선택자 · 색상 · 박스 모델 · 카드 UI",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "CSS 변수(:root --var) 테마 토큰",
    "conceptTag": ":root · var()",
    "story": "색상을 :root의 커스텀 속성(--accent)으로 정의해 두면 전체 테마를 한 번에 바꿀 수 있습니다.",
    "goal": ":root에 --gold 변수를 정의하고 var(--gold)로 .title 색상을 지정하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 1개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "h2.title 존재",
    "starterCode": "<style>\n  :root { --gold: #f5c542; }\n  .title { color: ___(--gold); font-weight: bold; }\n</style>\n<h2 class=\"title\">PyRPG 랭킹</h2>\n",
    "solutionCode": "<style>\n  :root { --gold: #f5c542; }\n  .title { color: var(--gold); font-weight: bold; }\n</style>\n<h2 class=\"title\">PyRPG 랭킹</h2>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "h2.title",
          "textIncludes": "PyRPG",
          "description": "h2.title 존재"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "--gold",
          "label": "CSS 변수(--gold)"
        },
        {
          "keyword": "var(--gold)",
          "label": "var() 참조"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": ":root · var() 접근 순서",
        "body": "CSS 변수를 불러올 때는 var(--변수명)을 씁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `var` 입니다.",
        "codeExample": "var"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `var` 를 적용해 보세요.",
        "codeExample": "var"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  :root { --gold: #f5c542; }\n  .title { color: var(--gold); font-weight: bold; }\n</style>\n<h2 class=\"title\">PyRPG 랭킹</h2>"
      }
    ],
    "sourceRef": "HTML/CSS H2B — :root · var()",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 보조 색상 변수",
      "story": "CSS 변수(:root --var) 테마 토큰의 변형 실습입니다.",
      "goal": ":root에 --mint: #34d399를 정의하고 .tag에 적용하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "span.tag",
      "starterCode": "<style>:root { --mint: #34d399; } .tag { color: ___(--mint); }</style>\n<span class=\"tag\">CLEAR</span>\n",
      "solutionCode": "<style>:root { --mint: #34d399; } .tag { color: var(--mint); }</style>\n<span class=\"tag\">CLEAR</span>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "span.tag",
            "textIncludes": "CLEAR",
            "description": "span.tag"
          }
        ]
      }
    }
  },
  {
    "id": "H2-10",
    "version": "5.0.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-css",
    "sectionTitle": "CSS 선택자 · 색상 · 박스 모델 · 카드 UI",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "H2B 보스: RPG 아이템 상점 카드 컴포넌트",
    "conceptTag": "카드 UI · 박스 모델 종합",
    "story": "HTML/CSS 초급 최종 보스! 등급 배지, 아이템 이름, 가격 버튼이 들어간 상점 카드를 완성하세요.",
    "goal": ".item-card 안에 .rarity('LEGENDARY'), <h3>('뇌전 할버드'), <button class='buy-btn'>('상자 전용')을 스타일과 함께 완성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 3개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "등급 배지 · 아이템 제목 · 버튼 존재",
    "starterCode": "<style>\n  .item-card { padding: 16px; border: 2px solid #f59e0b; border-radius: 10px; background: #181c24; color: #f8fafc; }\n  .rarity { color: #f59e0b; font-size: 12px; font-weight: bold; }\n  .buy-btn { margin-top: 8px; padding: 6px 12px; background: #f59e0b; color: #111; border: none; border-radius: 6px; }\n</style>\n<div class=\"item-card\">\n  <span class=\"___\">LEGENDARY</span>\n  <h3>뇌전 할버드</h3>\n  <button class=\"buy-btn\">상자 전용</button>\n</div>\n",
    "solutionCode": "<style>\n  .item-card { padding: 16px; border: 2px solid #f59e0b; border-radius: 10px; background: #181c24; color: #f8fafc; }\n  .rarity { color: #f59e0b; font-size: 12px; font-weight: bold; }\n  .buy-btn { margin-top: 8px; padding: 6px 12px; background: #f59e0b; color: #111; border: none; border-radius: 6px; }\n</style>\n<div class=\"item-card\">\n  <span class=\"rarity\">LEGENDARY</span>\n  <h3>뇌전 할버드</h3>\n  <button class=\"buy-btn\">상자 전용</button>\n</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.item-card span.rarity",
          "textIncludes": "LEGENDARY",
          "description": "등급 배지"
        },
        {
          "selector": "div.item-card h3",
          "textIncludes": "뇌전 할버드",
          "description": "아이템 제목"
        },
        {
          "selector": "div.item-card button.buy-btn",
          "minCount": 1,
          "description": "버튼 존재"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "border-radius",
          "label": "border-radius 스타일"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "카드 UI · 박스 모델 종합 접근 순서",
        "body": "span의 클래스 이름을 rarity로 맞춥니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `rarity` 입니다.",
        "codeExample": "rarity"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `rarity` 를 적용해 보세요.",
        "codeExample": "rarity"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .item-card { padding: 16px; border: 2px solid #f59e0b; border-radius: 10px; background: #181c24; color: #f8fafc; }\n  .rarity { color: #f59e0b; font-size: 12px; font-weight: bold; }\n  .buy-btn { margin-top: 8px; padding: 6px 12px; background: #f59e0b; color: #111; border: none; border-radius: 6px; }\n</style>\n<div class=\"item-card\">\n  <span class=\"rarity\">LEGENDARY</span>\n  <h3>뇌전 할버드</h3>\n  <button class=\"buy-btn\">상자 전용</button>\n</div>"
      }
    ],
    "sourceRef": "HTML/CSS H2B — 카드 UI · 박스 모델 종합",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: HP 진행 바 UI",
      "story": "H2B 보스: RPG 아이템 상점 카드 컴포넌트의 변형 실습입니다.",
      "goal": ".hp-bar 안에 .hp-fill(width: 75%)을 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "hp-fill 내부 바",
      "starterCode": "<style>.hp-bar{background:#333;height:12px;border-radius:6px;overflow:hidden;}.hp-fill{background:#ef4444;height:100%;width:75%;}</style>\n<div class=\"hp-bar\"><div class=\"___\"></div></div>\n",
      "solutionCode": "<style>.hp-bar{background:#333;height:12px;border-radius:6px;overflow:hidden;}.hp-fill{background:#ef4444;height:100%;width:75%;}</style>\n<div class=\"hp-bar\"><div class=\"hp-fill\"></div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.hp-bar > div.hp-fill",
            "minCount": 1,
            "description": "hp-fill 내부 바"
          }
        ]
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "H2B 마크업 수호자",
      "title": "HTML/CSS H2B 보스",
      "maxHp": 170,
      "introLine": "카드 UI · 박스 모델 종합 구조로 완벽한 웹 화면을 렌더링해 보아라!",
      "defeatLine": "견고하고 아름다운 시맨틱 마크업이로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H2-11",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-tbl2",
    "sectionTitle": "표 병합(colspan/rowspan) · tfoot · 폼 검증 속성",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "표 가로 셀 병합 (colspan)",
    "conceptTag": "td colspan",
    "story": "표의 합계 행에서 2개 열을 하나로 가로 합칠 때 colspan='2' 속성을 사용합니다.",
    "goal": "<tfoot>의 <tr> 안에 colspan='2'인 <td>('총합')과 <td>('300')을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "tfoot colspan='2'",
    "starterCode": "<table>\n  <tbody><tr><td>Python</td><td>150</td></tr><tr><td>SQL</td><td>150</td></tr></tbody>\n  <tfoot><tr><td ___=\"2\">총합: 300</td></tr></tfoot>\n</table>\n",
    "solutionCode": "<table>\n  <tbody><tr><td>Python</td><td>150</td></tr><tr><td>SQL</td><td>150</td></tr></tbody>\n  <tfoot><tr><td colspan=\"2\">총합: 300</td></tr></tfoot>\n</table>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "table tfoot td",
          "attrName": "colspan",
          "attrValue": "2",
          "description": "tfoot colspan='2'"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "td colspan 접근 순서",
        "body": "가로 열 병합 속성은 colspan입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `colspan` 입니다.",
        "codeExample": "colspan"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `colspan` 를 적용해 보세요.",
        "codeExample": "colspan"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<table>\n  <tbody><tr><td>Python</td><td>150</td></tr><tr><td>SQL</td><td>150</td></tr></tbody>\n  <tfoot><tr><td colspan=\"2\">총합: 300</td></tr></tfoot>\n</table>"
      }
    ],
    "sourceRef": "HTML/CSS H2C — td colspan",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 세로 행 병합(rowspan)",
      "story": "표 가로 셀 병합 (colspan)의 변형 실습입니다.",
      "goal": "rowspan='2'인 <td>를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "rowspan='2'",
      "starterCode": "<table><tr><td ___=\"2\">1단계</td><td>입문</td></tr><tr><td>초급</td></tr></table>\n",
      "solutionCode": "<table><tr><td rowspan=\"2\">1단계</td><td>입문</td></tr><tr><td>초급</td></tr></table>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "table td",
            "attrName": "rowspan",
            "attrValue": "2",
            "description": "rowspan='2'"
          }
        ]
      }
    }
  },
  {
    "id": "H2-12",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-tbl2",
    "sectionTitle": "표 병합(colspan/rowspan) · tfoot · 폼 검증 속성",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "표 헤더 방향 명시 (th scope)",
    "conceptTag": "th scope='col'/'row'",
    "story": "스크린 리더가 표의 열 헤더와 행 헤더를 구분할 수 있도록 scope='col'을 지정합니다.",
    "goal": "<thead>의 <th> 2개에 scope='col' 속성을 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "scope='col' 헤더 2개",
    "starterCode": "<table><thead><tr><th ___=\"col\">과목</th><th scope=\"col\">문제수</th></tr></thead></table>\n",
    "solutionCode": "<table><thead><tr><th scope=\"col\">과목</th><th scope=\"col\">문제수</th></tr></thead></table>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "thead th[scope='col']",
          "minCount": 2,
          "description": "scope='col' 헤더 2개"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "th scope='col'/'row' 접근 순서",
        "body": "헤더 적용 범위 속성은 scope입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `scope` 입니다.",
        "codeExample": "scope"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `scope` 를 적용해 보세요.",
        "codeExample": "scope"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<table><thead><tr><th scope=\"col\">과목</th><th scope=\"col\">문제수</th></tr></thead></table>"
      }
    ],
    "sourceRef": "HTML/CSS H2C — th scope='col'/'row'",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 행 헤더 scope='row'",
      "story": "표 헤더 방향 명시 (th scope)의 변형 실습입니다.",
      "goal": "<tbody>의 첫 번째 <th>에 scope='row'를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "scope='row'",
      "starterCode": "<table><tbody><tr><th ___=\"row\">Python</th><td>150</td></tr></tbody></table>\n",
      "solutionCode": "<table><tbody><tr><th scope=\"row\">Python</th><td>150</td></tr></tbody></table>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "tbody th[scope='row']",
            "minCount": 1,
            "description": "scope='row'"
          }
        ]
      }
    }
  },
  {
    "id": "H2-13",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-tbl2",
    "sectionTitle": "표 병합(colspan/rowspan) · tfoot · 폼 검증 속성",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "입력창 자동완성 목록 (<datalist>)",
    "conceptTag": "input list · datalist",
    "story": "자유 입력과 추천 목록을 동시에 제공하는 HTML5 자동완성은 input의 list와 datalist의 id를 연결합니다.",
    "goal": "list='langs'인 <input>과 id='langs'인 <datalist>(<option> 2개 이상)를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "input list 연결 · datalist option 2개 이상",
    "starterCode": "<input list=\"langs\" name=\"lang\">\n<___ id=\"langs\">\n  <option value=\"Python\">\n  <option value=\"JavaScript\">\n</___>\n",
    "solutionCode": "<input list=\"langs\" name=\"lang\">\n<datalist id=\"langs\">\n  <option value=\"Python\">\n  <option value=\"JavaScript\">\n</datalist>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "input[list='langs']",
          "minCount": 1,
          "description": "input list 연결"
        },
        {
          "selector": "datalist#langs option",
          "minCount": 2,
          "description": "datalist option 2개 이상"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "input list · datalist 접근 순서",
        "body": "자동완성 후보 목록 태그는 <datalist>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `datalist` 입니다.",
        "codeExample": "datalist"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `datalist` 를 적용해 보세요.",
        "codeExample": "datalist"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<input list=\"langs\" name=\"lang\">\n<datalist id=\"langs\">\n  <option value=\"Python\">\n  <option value=\"JavaScript\">\n</datalist>"
      }
    ],
    "sourceRef": "HTML/CSS H2C — input list · datalist",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 날짜 선택(type='date')",
      "story": "입력창 자동완성 목록 (<datalist>)의 변형 실습입니다.",
      "goal": "type='date'인 <input name='due'>를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "date input",
      "starterCode": "<input type=\"___\" name=\"due\">\n",
      "solutionCode": "<input type=\"date\" name=\"due\">",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "input[type='date']",
            "minCount": 1,
            "description": "date input"
          }
        ]
      }
    }
  },
  {
    "id": "H2-14",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-tbl2",
    "sectionTitle": "표 병합(colspan/rowspan) · tfoot · 폼 검증 속성",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "HTML5 폼 유효성 검증 (minlength · pattern)",
    "conceptTag": "required · minlength · pattern",
    "story": "JS를 쓰기 전에 HTML 속성만으로 아이디 길이(minlength='4')와 영소문자 패턴을 검증할 수 있습니다.",
    "goal": "type='text', required, minlength='4', pattern='[a-z0-9]+' 속성을 가진 <input>을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "minlength='4' · pattern 정규식 검증",
    "starterCode": "<form><input type=\"text\" required ___=\"4\" pattern=\"[a-z0-9]+\"></form>\n",
    "solutionCode": "<form><input type=\"text\" required minlength=\"4\" pattern=\"[a-z0-9]+\"></form>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "input[required]",
          "attrName": "minlength",
          "attrValue": "4",
          "description": "minlength='4'"
        },
        {
          "selector": "input[pattern]",
          "minCount": 1,
          "description": "pattern 정규식 검증"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "required · minlength · pattern 접근 순서",
        "body": "최소 글자 수 제한 속성은 minlength입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `minlength` 입니다.",
        "codeExample": "minlength"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `minlength` 를 적용해 보세요.",
        "codeExample": "minlength"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<form><input type=\"text\" required minlength=\"4\" pattern=\"[a-z0-9]+\"></form>"
      }
    ],
    "sourceRef": "HTML/CSS H2C — required · minlength · pattern",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 읽기 전용(readonly)과 비활성(disabled)",
      "story": "HTML5 폼 유효성 검증 (minlength · pattern)의 변형 실습입니다.",
      "goal": "readonly input과 disabled button을 작성하세요.",
      "providedData": "DOM · CSS 검증 2개",
      "expectedOutput": "readonly · disabled",
      "starterCode": "<input value=\"PR\" ___><button disabled>잠김</button>\n",
      "solutionCode": "<input value=\"PR\" readonly><button disabled>잠김</button>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "input[readonly]",
            "minCount": 1,
            "description": "readonly"
          },
          {
            "selector": "button[disabled]",
            "minCount": 1,
            "description": "disabled"
          }
        ]
      }
    }
  },
  {
    "id": "H2-15",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-tbl2",
    "sectionTitle": "표 병합(colspan/rowspan) · tfoot · 폼 검증 속성",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "H2C 보스: 슬라이더(range)와 색상(color) 설정 폼",
    "conceptTag": "range · color · output",
    "story": "설정 화면에 쓰이는 볼륨 슬라이더(type='range')와 테마 색상 피커(type='color') 폼을 완성하세요!",
    "goal": "<form> 안에 type='range'(min='0' max='100'), type='color', <button type='reset'>을 모두 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (3개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "range 슬라이더 · color 피커 · reset 버튼",
    "starterCode": "<form>\n  <label for=\"vol\">볼륨</label>\n  <input id=\"vol\" type=\"___\" min=\"0\" max=\"100\" value=\"50\">\n  <input type=\"color\" value=\"#f59e0b\">\n  <button type=\"reset\">초기화</button>\n</form>\n",
    "solutionCode": "<form>\n  <label for=\"vol\">볼륨</label>\n  <input id=\"vol\" type=\"range\" min=\"0\" max=\"100\" value=\"50\">\n  <input type=\"color\" value=\"#f59e0b\">\n  <button type=\"reset\">초기화</button>\n</form>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "form input[type='range']",
          "attrName": "max",
          "attrValue": "100",
          "description": "range 슬라이더"
        },
        {
          "selector": "form input[type='color']",
          "minCount": 1,
          "description": "color 피커"
        },
        {
          "selector": "form button[type='reset']",
          "minCount": 1,
          "description": "reset 버튼"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "range · color · output 접근 순서",
        "body": "슬라이더 입력 타입은 type=\"range\"입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `range` 입니다.",
        "codeExample": "range"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `range` 를 적용해 보세요.",
        "codeExample": "range"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<form>\n  <label for=\"vol\">볼륨</label>\n  <input id=\"vol\" type=\"range\" min=\"0\" max=\"100\" value=\"50\">\n  <input type=\"color\" value=\"#f59e0b\">\n  <button type=\"reset\">초기화</button>\n</form>"
      }
    ],
    "sourceRef": "HTML/CSS H2C — range · color · output",
    "verified": true,
    "baseXp": 100,
    "baseCoins": 100,
    "variant": {
      "titleSuffix": "변형: 파일 업로드 input",
      "story": "H2C 보스: 슬라이더(range)와 색상(color) 설정 폼의 변형 실습입니다.",
      "goal": "type='file' accept='.json' input을 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "json 파일 업로드",
      "starterCode": "<input type=\"___\" accept=\".json\">\n",
      "solutionCode": "<input type=\"file\" accept=\".json\">",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "input[type='file']",
            "attrName": "accept",
            "attrValue": ".json",
            "description": "json 파일 업로드"
          }
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "H2C 마크업 수호자",
      "title": "HTML/CSS H2C 보스",
      "maxHp": 185,
      "introLine": "range · color · output 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H2-16",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-sel",
    "sectionTitle": "CSS 결합·속성·가상클래스(:nth-child/:focus) · 가상요소",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "직계 자식 선택자 (>)",
    "conceptTag": "CSS 자식 선택자 (A > B)",
    "story": "깊숙한 후손이 아니라 바로 아래 직계 자식만 꾸밀 때는 '>' 결합자를 사용합니다.",
    "goal": ".menu > li 선택자로 직계 목록 항목의 color를 지정하고 <ul class='menu'><li>홈</li></ul>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "ul.menu > li 2개",
    "starterCode": "<style>\n  .menu ___ li { color: #38bdf8; }\n</style>\n<ul class=\"menu\"><li>홈</li><li>상점</li></ul>\n",
    "solutionCode": "<style>\n  .menu > li { color: #38bdf8; }\n</style>\n<ul class=\"menu\"><li>홈</li><li>상점</li></ul>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "ul.menu > li",
          "minCount": 2,
          "description": "ul.menu > li 2개"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": ".menu > li",
          "label": "직계 자식 선택자(>)"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "CSS 자식 선택자 (A > B) 접근 순서",
        "body": "직계 자식 결합자는 > 기호입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `>` 입니다.",
        "codeExample": ">"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `>` 를 적용해 보세요.",
        "codeExample": ">"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .menu > li { color: #38bdf8; }\n</style>\n<ul class=\"menu\"><li>홈</li><li>상점</li></ul>"
      }
    ],
    "sourceRef": "HTML/CSS H2D — CSS 자식 선택자 (A > B)",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 그룹 선택자(,)",
      "story": "직계 자식 선택자 (>)의 변형 실습입니다.",
      "goal": "h1, h2에 color를 한 번에 지정하세요.",
      "providedData": "DOM · CSS 검증 2개",
      "expectedOutput": "h1 · h2",
      "starterCode": "<style>h1___ h2 { color: #fbbf24; }</style><h1>제목</h1><h2>부제</h2>\n",
      "solutionCode": "<style>h1, h2 { color: #fbbf24; }</style><h1>제목</h1><h2>부제</h2>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "h1",
            "minCount": 1,
            "description": "h1"
          },
          {
            "selector": "h2",
            "minCount": 1,
            "description": "h2"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "h1, h2",
            "label": "그룹 선택자(,)"
          }
        ]
      }
    }
  },
  {
    "id": "H2-17",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-sel",
    "sectionTitle": "CSS 결합·속성·가상클래스(:nth-child/:focus) · 가상요소",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "속성 선택자 ([type='email'])",
    "conceptTag": "CSS Attribute Selector",
    "story": "클래스를 따로 붙이지 않고 HTML 속성만으로 스타일을 입히는 속성 선택자입니다.",
    "goal": "input[type='email'] 선택자에 border를 지정하고 해당 <input type='email'>을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "email input",
    "starterCode": "<style>\n  input[___=\"email\"] { border: 2px solid #38bdf8; padding: 6px; }\n</style>\n<input type=\"email\" placeholder=\"you@pyrpg.dev\">\n",
    "solutionCode": "<style>\n  input[type=\"email\"] { border: 2px solid #38bdf8; padding: 6px; }\n</style>\n<input type=\"email\" placeholder=\"you@pyrpg.dev\">",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "input[type='email']",
          "minCount": 1,
          "description": "email input"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "input[type=\"email\"]",
          "label": "속성 선택자"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "CSS Attribute Selector 접근 순서",
        "body": "대괄호 안에 속성 이름 type을 적습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `type` 입니다.",
        "codeExample": "type"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `type` 를 적용해 보세요.",
        "codeExample": "type"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  input[type=\"email\"] { border: 2px solid #38bdf8; padding: 6px; }\n</style>\n<input type=\"email\" placeholder=\"you@pyrpg.dev\">"
      }
    ],
    "sourceRef": "HTML/CSS H2D — CSS Attribute Selector",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 외부 링크 선택자",
      "story": "속성 선택자 ([type='email'])의 변형 실습입니다.",
      "goal": "a[target=\"_blank\"] 선택자에 color를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "새 탭 링크",
      "starterCode": "<style>a[___=\"_blank\"] { color: #a78bfa; }</style><a href=\"#\" target=\"_blank\">외부</a>\n",
      "solutionCode": "<style>a[target=\"_blank\"] { color: #a78bfa; }</style><a href=\"#\" target=\"_blank\">외부</a>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "a[target='_blank']",
            "minCount": 1,
            "description": "새 탭 링크"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "a[target=\"_blank\"]",
            "label": "target 속성 선택자"
          }
        ]
      }
    }
  },
  {
    "id": "H2-18",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-sel",
    "sectionTitle": "CSS 결합·속성·가상클래스(:nth-child/:focus) · 가상요소",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "짝수 행 줄무늬 스타일 (:nth-child(even))",
    "conceptTag": ":nth-child(even)",
    "story": "표나 리스트의 가독성을 높이기 위해 짝수 번째 행만 배경색을 살짝 다르게 칠합니다.",
    "goal": ".rank li:nth-child(even)에 background를 지정하고 4개 이상의 <li>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "목록 4개 이상",
    "starterCode": "<style>\n  .rank li:___(even) { background: #1e293b; color: #fff; }\n</style>\n<ol class=\"rank\"><li>1위</li><li>2위</li><li>3위</li><li>4위</li></ol>\n",
    "solutionCode": "<style>\n  .rank li:nth-child(even) { background: #1e293b; color: #fff; }\n</style>\n<ol class=\"rank\"><li>1위</li><li>2위</li><li>3위</li><li>4위</li></ol>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "ol.rank li",
          "minCount": 4,
          "description": "목록 4개 이상"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": ":nth-child(even)",
          "label": ":nth-child(even)"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": ":nth-child(even) 접근 순서",
        "body": "짝수 번째 자식 선택자는 :nth-child(even)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `nth-child` 입니다.",
        "codeExample": "nth-child"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `nth-child` 를 적용해 보세요.",
        "codeExample": "nth-child"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .rank li:nth-child(even) { background: #1e293b; color: #fff; }\n</style>\n<ol class=\"rank\"><li>1위</li><li>2위</li><li>3위</li><li>4위</li></ol>"
      }
    ],
    "sourceRef": "HTML/CSS H2D — :nth-child(even)",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 첫 번째 자식(:first-child)",
      "story": "짝수 행 줄무늬 스타일 (:nth-child(even))의 변형 실습입니다.",
      "goal": ".rank li:first-child에 font-weight: bold를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "목록 2개",
      "starterCode": "<style>.rank li:___ { font-weight: bold; }</style><ul class=\"rank\"><li>1등</li><li>2등</li></ul>\n",
      "solutionCode": "<style>.rank li:first-child { font-weight: bold; }</style><ul class=\"rank\"><li>1등</li><li>2등</li></ul>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "ul.rank li",
            "minCount": 2,
            "description": "목록 2개"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": ":first-child",
            "label": ":first-child"
          }
        ]
      }
    }
  },
  {
    "id": "H2-19",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-sel",
    "sectionTitle": "CSS 결합·속성·가상클래스(:nth-child/:focus) · 가상요소",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "입력창 포커스 스타일 (:focus · outline)",
    "conceptTag": ":focus · outline",
    "story": "키보드 탭이나 클릭으로 입력창에 포커스가 들어왔을 때 테두리를 강조해 사용성을 높입니다.",
    "goal": ".field:focus에 border-color와 outline을 지정하고 <input class='field'>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "input.field",
    "starterCode": "<style>\n  .field { border: 2px solid #475569; padding: 8px; border-radius: 6px; }\n  .field:___ { border-color: #f59e0b; outline: 2px solid rgba(245,158,11,0.4); }\n</style>\n<input class=\"field\" placeholder=\"모험가 이름\">\n",
    "solutionCode": "<style>\n  .field { border: 2px solid #475569; padding: 8px; border-radius: 6px; }\n  .field:focus { border-color: #f59e0b; outline: 2px solid rgba(245,158,11,0.4); }\n</style>\n<input class=\"field\" placeholder=\"모험가 이름\">",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "input.field",
          "minCount": 1,
          "description": "input.field"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": ":focus",
          "label": ":focus 가상 클래스"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": ":focus · outline 접근 순서",
        "body": "입력 포커스 상태 가상 클래스는 :focus입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `focus` 입니다.",
        "codeExample": "focus"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `focus` 를 적용해 보세요.",
        "codeExample": "focus"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .field { border: 2px solid #475569; padding: 8px; border-radius: 6px; }\n  .field:focus { border-color: #f59e0b; outline: 2px solid rgba(245,158,11,0.4); }\n</style>\n<input class=\"field\" placeholder=\"모험가 이름\">"
      }
    ],
    "sourceRef": "HTML/CSS H2D — :focus · outline",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 체크된 상태(:checked)",
      "story": "입력창 포커스 스타일 (:focus · outline)의 변형 실습입니다.",
      "goal": "input:checked에 accent-color를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "체크박스",
      "starterCode": "<style>input:___ { accent-color: #10b981; }</style><input type=\"checkbox\" checked>\n",
      "solutionCode": "<style>input:checked { accent-color: #10b981; }</style><input type=\"checkbox\" checked>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "input[type='checkbox']",
            "minCount": 1,
            "description": "체크박스"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": ":checked",
            "label": ":checked"
          }
        ]
      }
    }
  },
  {
    "id": "H2-20",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-sel",
    "sectionTitle": "CSS 결합·속성·가상클래스(:nth-child/:focus) · 가상요소",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "H2D 보스: 가상 요소(::before)로 장식 배지 붙이기",
    "conceptTag": "::before · content",
    "story": "HTML 태그를 늘리지 않고 CSS ::before 가상 요소로 필수 항목 별표(*)나 아이콘을 자동으로 붙입니다.",
    "goal": ".required::before에 content: '* '; color: #ef4444;를 지정하고 <span class='required'>이메일</span>을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "span.required",
    "starterCode": "<style>\n  .required::___ { content: '* '; color: #ef4444; font-weight: bold; }\n</style>\n<span class=\"required\">이메일</span>\n",
    "solutionCode": "<style>\n  .required::before { content: '* '; color: #ef4444; font-weight: bold; }\n</style>\n<span class=\"required\">이메일</span>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "span.required",
          "textIncludes": "이메일",
          "description": "span.required"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "::before",
          "label": "::before 가상 요소"
        },
        {
          "keyword": "content:",
          "label": "content 속성"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "::before · content 접근 순서",
        "body": "요소 앞쪽에 가상 콘텐츠를 삽입하는 선택자는 ::before입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `before` 입니다.",
        "codeExample": "before"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `before` 를 적용해 보세요.",
        "codeExample": "before"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .required::before { content: '* '; color: #ef4444; font-weight: bold; }\n</style>\n<span class=\"required\">이메일</span>"
      }
    ],
    "sourceRef": "HTML/CSS H2D — ::before · content",
    "verified": true,
    "baseXp": 100,
    "baseCoins": 100,
    "variant": {
      "titleSuffix": "변형: ::after 단위 표시",
      "story": "H2D 보스: 가상 요소(::before)로 장식 배지 붙이기의 변형 실습입니다.",
      "goal": ".gold::after에 content: 'G';를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "span.gold",
      "starterCode": "<style>.gold::___ { content: 'G'; color: #f59e0b; }</style><span class=\"gold\">500</span>\n",
      "solutionCode": "<style>.gold::after { content: 'G'; color: #f59e0b; }</style><span class=\"gold\">500</span>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "span.gold",
            "textIncludes": "500",
            "description": "span.gold"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "::after",
            "label": "::after"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "H2D 마크업 수호자",
      "title": "HTML/CSS H2D 보스",
      "maxHp": 185,
      "introLine": "::before · content 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H2-21",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-typo",
    "sectionTitle": "타이포그래피 · 그림자 · 말줄임(ellipsis) & 초급 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "타이포그래피 (line-height · letter-spacing)",
    "conceptTag": "line-height · letter-spacing",
    "story": "읽기 편한 본문은 적절한 줄간격(line-height: 1.6)과 자간(letter-spacing)에서 나옵니다.",
    "goal": ".prose에 font-size: 15px; line-height: 1.6;을 지정하고 <p class='prose'>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "p.prose",
    "starterCode": "<style>\n  .prose { font-size: 15px; ___: 1.6; letter-spacing: 0.02em; }\n</style>\n<p class=\"prose\">가독성 좋은 줄간격 설정입니다.</p>\n",
    "solutionCode": "<style>\n  .prose { font-size: 15px; line-height: 1.6; letter-spacing: 0.02em; }\n</style>\n<p class=\"prose\">가독성 좋은 줄간격 설정입니다.</p>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "p.prose",
          "textIncludes": "가독성",
          "description": "p.prose"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "line-height",
          "label": "line-height"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "line-height · letter-spacing 접근 순서",
        "body": "줄 간격 속성은 line-height입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `line-height` 입니다.",
        "codeExample": "line-height"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `line-height` 를 적용해 보세요.",
        "codeExample": "line-height"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .prose { font-size: 15px; line-height: 1.6; letter-spacing: 0.02em; }\n</style>\n<p class=\"prose\">가독성 좋은 줄간격 설정입니다.</p>"
      }
    ],
    "sourceRef": "HTML/CSS H2E — line-height · letter-spacing",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 대문자 변환(text-transform)",
      "story": "타이포그래피 (line-height · letter-spacing)의 변형 실습입니다.",
      "goal": ".code-tag에 text-transform: uppercase;를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "span.code-tag",
      "starterCode": "<style>.code-tag { ___: uppercase; }</style><span class=\"code-tag\">epic</span>\n",
      "solutionCode": "<style>.code-tag { text-transform: uppercase; }</style><span class=\"code-tag\">epic</span>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "span.code-tag",
            "textIncludes": "epic",
            "description": "span.code-tag"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "text-transform",
            "label": "text-transform"
          }
        ]
      }
    }
  },
  {
    "id": "H2-22",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-typo",
    "sectionTitle": "타이포그래피 · 그림자 · 말줄임(ellipsis) & 초급 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "카드 그림자(box-shadow)와 둥근 모서리",
    "conceptTag": "box-shadow",
    "story": "평면 카드에 은은한 box-shadow를 더하면 배경 위로 살짝 떠 있는 깊이감이 생깁니다.",
    "goal": ".panel에 box-shadow를 지정하고 <div class='panel'>보상 카드</div>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "div.panel",
    "starterCode": "<style>\n  .panel { padding: 16px; border-radius: 10px; background: #1e2430; color: #fff; ___: 0 8px 20px rgba(0,0,0,0.35); }\n</style>\n<div class=\"panel\">보상 카드</div>\n",
    "solutionCode": "<style>\n  .panel { padding: 16px; border-radius: 10px; background: #1e2430; color: #fff; box-shadow: 0 8px 20px rgba(0,0,0,0.35); }\n</style>\n<div class=\"panel\">보상 카드</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.panel",
          "textIncludes": "보상 카드",
          "description": "div.panel"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "box-shadow",
          "label": "box-shadow"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "box-shadow 접근 순서",
        "body": "박스 그림자 속성은 box-shadow입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `box-shadow` 입니다.",
        "codeExample": "box-shadow"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `box-shadow` 를 적용해 보세요.",
        "codeExample": "box-shadow"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .panel { padding: 16px; border-radius: 10px; background: #1e2430; color: #fff; box-shadow: 0 8px 20px rgba(0,0,0,0.35); }\n</style>\n<div class=\"panel\">보상 카드</div>"
      }
    ],
    "sourceRef": "HTML/CSS H2E — box-shadow",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 투명도(opacity)",
      "story": "카드 그림자(box-shadow)와 둥근 모서리의 변형 실습입니다.",
      "goal": ".muted에 opacity: 0.6;을 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "p.muted",
      "starterCode": "<style>.muted { ___: 0.6; }</style><p class=\"muted\">보조 문구</p>\n",
      "solutionCode": "<style>.muted { opacity: 0.6; }</style><p class=\"muted\">보조 문구</p>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "p.muted",
            "textIncludes": "보조",
            "description": "p.muted"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "opacity",
            "label": "opacity"
          }
        ]
      }
    }
  },
  {
    "id": "H2-23",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-typo",
    "sectionTitle": "타이포그래피 · 그림자 · 말줄임(ellipsis) & 초급 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "한 줄 말줄임표 처리 (text-overflow: ellipsis)",
    "conceptTag": "overflow · white-space · ellipsis",
    "story": "좁은 카드에서 긴 제목이 깨지지 않게 '...'으로 자르려면 3가지 CSS 속성을 함께 써야 합니다.",
    "goal": ".truncate에 white-space: nowrap; overflow: hidden; text-overflow: ellipsis;를 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "div.truncate",
    "starterCode": "<style>\n  .truncate { width: 160px; white-space: nowrap; overflow: hidden; text-overflow: ___; }\n</style>\n<div class=\"truncate\">아주 긴 퀘스트 제목이 깔끔하게 줄어듭니다</div>\n",
    "solutionCode": "<style>\n  .truncate { width: 160px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n</style>\n<div class=\"truncate\">아주 긴 퀘스트 제목이 깔끔하게 줄어듭니다</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.truncate",
          "minCount": 1,
          "description": "div.truncate"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "text-overflow: ellipsis",
          "label": "text-overflow: ellipsis"
        },
        {
          "keyword": "white-space: nowrap",
          "label": "white-space: nowrap"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "overflow · white-space · ellipsis 접근 순서",
        "body": "말줄임표(...) 값은 ellipsis입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `ellipsis` 입니다.",
        "codeExample": "ellipsis"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `ellipsis` 를 적용해 보세요.",
        "codeExample": "ellipsis"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .truncate { width: 160px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n</style>\n<div class=\"truncate\">아주 긴 퀘스트 제목이 깔끔하게 줄어듭니다</div>"
      }
    ],
    "sourceRef": "HTML/CSS H2E — overflow · white-space · ellipsis",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 스크롤 박스(overflow-y: auto)",
      "story": "한 줄 말줄임표 처리 (text-overflow: ellipsis)의 변형 실습입니다.",
      "goal": ".log에 max-height: 120px; overflow-y: auto;를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "div.log",
      "starterCode": "<style>.log { max-height: 120px; ___: auto; }</style><div class=\"log\">로그</div>\n",
      "solutionCode": "<style>.log { max-height: 120px; overflow-y: auto; }</style><div class=\"log\">로그</div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.log",
            "textIncludes": "로그",
            "description": "div.log"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "overflow-y: auto",
            "label": "overflow-y: auto"
          }
        ]
      }
    }
  },
  {
    "id": "H2-24",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-typo",
    "sectionTitle": "타이포그래피 · 그림자 · 말줄임(ellipsis) & 초급 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "블록 중앙 정렬 (max-width · margin: 0 auto)",
    "conceptTag": "max-width · margin: 0 auto",
    "story": "콘텐츠가 초대형 모니터에서 끝없이 늘어나지 않도록 max-width와 margin: 0 auto로 가운데 정렬합니다.",
    "goal": ".container에 max-width: 720px; margin: 0 auto;를 지정하고 <main class='container'>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "main.container",
    "starterCode": "<style>\n  .container { max-width: 720px; margin: ___; padding: 16px; }\n</style>\n<main class=\"container\"><h1>중앙 컨테이너</h1></main>\n",
    "solutionCode": "<style>\n  .container { max-width: 720px; margin: 0 auto; padding: 16px; }\n</style>\n<main class=\"container\"><h1>중앙 컨테이너</h1></main>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "main.container h1",
          "textIncludes": "중앙",
          "description": "main.container"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "max-width",
          "label": "max-width"
        },
        {
          "keyword": "margin: 0 auto",
          "label": "margin: 0 auto"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "max-width · margin: 0 auto 접근 순서",
        "body": "좌우 여백을 자동 배분해 중앙 정렬하는 값은 0 auto입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `0 auto` 입니다.",
        "codeExample": "0 auto"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `0 auto` 를 적용해 보세요.",
        "codeExample": "0 auto"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .container { max-width: 720px; margin: 0 auto; padding: 16px; }\n</style>\n<main class=\"container\"><h1>중앙 컨테이너</h1></main>"
      }
    ],
    "sourceRef": "HTML/CSS H2E — max-width · margin: 0 auto",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: display: inline-block 배지",
      "story": "블록 중앙 정렬 (max-width · margin: 0 auto)의 변형 실습입니다.",
      "goal": ".chip에 display: inline-block;을 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "span.chip",
      "starterCode": "<style>.chip { display: ___; padding: 4px 8px; }</style><span class=\"chip\">NEW</span>\n",
      "solutionCode": "<style>.chip { display: inline-block; padding: 4px 8px; }</style><span class=\"chip\">NEW</span>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "span.chip",
            "textIncludes": "NEW",
            "description": "span.chip"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "display: inline-block",
            "label": "inline-block"
          }
        ]
      }
    }
  },
  {
    "id": "H2-25",
    "version": "5.1.0",
    "subject": "html",
    "stage": 2,
    "sectionId": "html-2-typo",
    "sectionTitle": "타이포그래피 · 그림자 · 말줄임(ellipsis) & 초급 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "HTML/CSS 초급 최종 보스: 줄무늬 랭킹표 + 입력 폼 스타일 페이지",
    "conceptTag": "표·폼·CSS 기초 총정리",
    "story": "HTML/CSS 초급 최종 보스! :root 변수, 줄무늬 랭킹표(:nth-child), :focus 검색 폼, 그림자 컨테이너를 완성하세요.",
    "goal": ":root --gold, .wrap(max-width+margin:0 auto+box-shadow), .tbl tr:nth-child(even), .search:focus 스타일과 HTML을 완성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (3개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "검색창 · 표 헤더 2개 · 표 데이터 2행",
    "starterCode": "<style>\n  :root { --gold: #f59e0b; }\n  .wrap { max-width: 640px; margin: 0 auto; padding: 16px; background: #141821; color: #fff; box-shadow: 0 6px 18px rgba(0,0,0,0.4); border-radius: 10px; }\n  .tbl tr:___(even) { background: #1e2430; }\n  .search:focus { border-color: var(--gold); outline: none; }\n</style>\n<div class=\"wrap\">\n  <form><input class=\"search\" type=\"search\" placeholder=\"검색\"></form>\n  <table class=\"tbl\"><thead><tr><th scope=\"col\">이름</th><th scope=\"col\">점수</th></tr></thead><tbody><tr><td>리아</td><td>95</td></tr><tr><td>카일</td><td>90</td></tr></tbody></table>\n</div>\n",
    "solutionCode": "<style>\n  :root { --gold: #f59e0b; }\n  .wrap { max-width: 640px; margin: 0 auto; padding: 16px; background: #141821; color: #fff; box-shadow: 0 6px 18px rgba(0,0,0,0.4); border-radius: 10px; }\n  .tbl tr:nth-child(even) { background: #1e2430; }\n  .search:focus { border-color: var(--gold); outline: none; }\n</style>\n<div class=\"wrap\">\n  <form><input class=\"search\" type=\"search\" placeholder=\"검색\"></form>\n  <table class=\"tbl\"><thead><tr><th scope=\"col\">이름</th><th scope=\"col\">점수</th></tr></thead><tbody><tr><td>리아</td><td>95</td></tr><tr><td>카일</td><td>90</td></tr></tbody></table>\n</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.wrap form input.search",
          "minCount": 1,
          "description": "검색창"
        },
        {
          "selector": "table.tbl thead th[scope='col']",
          "minCount": 2,
          "description": "표 헤더 2개"
        },
        {
          "selector": "table.tbl tbody tr",
          "minCount": 2,
          "description": "표 데이터 2행"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": ":nth-child(even)",
          "label": ":nth-child(even)"
        },
        {
          "keyword": "var(--gold)",
          "label": "CSS 변수"
        },
        {
          "keyword": ":focus",
          "label": ":focus"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "표·폼·CSS 기초 총정리 접근 순서",
        "body": "짝수 행 선택자는 :nth-child(even)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `nth-child` 입니다.",
        "codeExample": "nth-child"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `nth-child` 를 적용해 보세요.",
        "codeExample": "nth-child"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  :root { --gold: #f59e0b; }\n  .wrap { max-width: 640px; margin: 0 auto; padding: 16px; background: #141821; color: #fff; box-shadow: 0 6px 18px rgba(0,0,0,0.4); border-radius: 10px; }\n  .tbl tr:nth-child(even) { background: #1e2430; }\n  .search:focus { border-color: var(--gold); outline: none; }\n</style>\n<div class=\"wrap\">\n  <form><input class=\"search\" type=\"search\" placeholder=\"검색\"></form>\n  <table class=\"tbl\"><thead><tr><th scope=\"col\">이름</th><th scope=\"col\">점수</th></tr></thead><tbody><tr><td>리아</td><td>95</td></tr><tr><td>카일</td><td>90</td></tr></tbody></table>\n</div>"
      }
    ],
    "sourceRef": "HTML/CSS H2E — 표·폼·CSS 기초 총정리",
    "verified": true,
    "baseXp": 210,
    "baseCoins": 210,
    "variant": {
      "titleSuffix": "변형: 회원가입 미니 카드",
      "story": "HTML/CSS 초급 최종 보스: 줄무늬 랭킹표 + 입력 폼 스타일 페이지의 변형 실습입니다.",
      "goal": ":root --accent와 .card(padding+box-shadow)로 이메일 폼을 완성하세요.",
      "providedData": "DOM · CSS 검증 2개",
      "expectedOutput": "이메일 입력 · 제출 버튼",
      "starterCode": "<style>:root{--accent:#38bdf8;} .card{padding:14px;___:0 4px 12px rgba(0,0,0,0.3);}</style><div class=\"card\"><form><input type=\"email\" required><button type=\"submit\">가입</button></form></div>\n",
      "solutionCode": "<style>:root{--accent:#38bdf8;} .card{padding:14px;box-shadow:0 4px 12px rgba(0,0,0,0.3);}</style><div class=\"card\"><form><input type=\"email\" required><button type=\"submit\">가입</button></form></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.card form input[type='email']",
            "minCount": 1,
            "description": "이메일 입력"
          },
          {
            "selector": "button[type='submit']",
            "minCount": 1,
            "description": "제출 버튼"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "box-shadow",
            "label": "box-shadow"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "HTML/CSS 2스테이지 최종 보스",
      "title": "HTML/CSS 2스테이지 최종 보스",
      "maxHp": 310,
      "introLine": "표·폼·CSS 기초 총정리 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H3-1",
    "version": "5.0.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-flex",
    "sectionTitle": "Flexbox · CSS Grid · 네비게이션 레이아웃",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "Flexbox 가로 네비게이션 바",
    "conceptTag": "display: flex · justify-content",
    "story": "Flexbox의 space-between으로 왼쪽 로고와 오른쪽 메뉴를 양 끝으로 깔끔하게 정렬합니다.",
    "goal": ".navbar에 display: flex와 justify-content: space-between을 지정하고 로고와 메뉴 링크 2개를 배치하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 1개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "네비바 링크 2개 이상",
    "starterCode": "<style>\n  .navbar { display: ___; justify-content: space-between; align-items: center; padding: 12px 16px; background: #1e2430; color: #fff; }\n  .links { display: flex; gap: 12px; }\n</style>\n<header class=\"navbar\">\n  <strong>PR PyRPG</strong>\n  <nav class=\"links\"><a href=\"#\">월드맵</a><a href=\"#\">상점</a></nav>\n</header>\n",
    "solutionCode": "<style>\n  .navbar { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: #1e2430; color: #fff; }\n  .links { display: flex; gap: 12px; }\n</style>\n<header class=\"navbar\">\n  <strong>PR PyRPG</strong>\n  <nav class=\"links\"><a href=\"#\">월드맵</a><a href=\"#\">상점</a></nav>\n</header>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "header.navbar nav.links a",
          "minCount": 2,
          "description": "네비바 링크 2개 이상"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "display: flex",
          "label": "display: flex"
        },
        {
          "keyword": "justify-content",
          "label": "justify-content"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "display: flex · justify-content 접근 순서",
        "body": "Flexbox 컨테이너는 display: flex;로 선언합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `flex` 입니다.",
        "codeExample": "flex"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `flex` 를 적용해 보세요.",
        "codeExample": "flex"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .navbar { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: #1e2430; color: #fff; }\n  .links { display: flex; gap: 12px; }\n</style>\n<header class=\"navbar\">\n  <strong>PR PyRPG</strong>\n  <nav class=\"links\"><a href=\"#\">월드맵</a><a href=\"#\">상점</a></nav>\n</header>"
      }
    ],
    "sourceRef": "HTML/CSS H3A — display: flex · justify-content",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: Flexbox 중앙 정렬",
      "story": "Flexbox 가로 네비게이션 바의 변형 실습입니다.",
      "goal": ".center에 display: flex; justify-content: center; align-items: center;를 적용하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "중앙 배치",
      "starterCode": "<style>.center { display: flex; justify-content: ___; align-items: center; height: 100px; }</style>\n<div class=\"center\"><span>중앙</span></div>\n",
      "solutionCode": "<style>.center { display: flex; justify-content: center; align-items: center; height: 100px; }</style>\n<div class=\"center\"><span>중앙</span></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.center span",
            "textIncludes": "중앙",
            "description": "중앙 배치"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "justify-content: center",
            "label": "justify-content: center"
          }
        ]
      }
    }
  },
  {
    "id": "H3-2",
    "version": "5.0.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-flex",
    "sectionTitle": "Flexbox · CSS Grid · 네비게이션 레이아웃",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "CSS Grid 3열 과목 카드 레이아웃",
    "conceptTag": "display: grid · grid-template-columns",
    "story": "CSS Grid의 repeat(3, 1fr)을 사용하면 균등한 3열 대시보드 카드를 한 줄로 구성할 수 있습니다.",
    "goal": ".grid에 display: grid와 grid-template-columns: repeat(3, 1fr)을 설정하고 .cell 카드 3개를 배치하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 1개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "3열 Grid 셀 3개",
    "starterCode": "<style>\n  .grid { display: ___; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n  .cell { padding: 12px; background: #1e2430; color: #fff; border-radius: 8px; }\n</style>\n<div class=\"grid\">\n  <div class=\"cell\">Python</div>\n  <div class=\"cell\">SQL</div>\n  <div class=\"cell\">HTML</div>\n</div>\n",
    "solutionCode": "<style>\n  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n  .cell { padding: 12px; background: #1e2430; color: #fff; border-radius: 8px; }\n</style>\n<div class=\"grid\">\n  <div class=\"cell\">Python</div>\n  <div class=\"cell\">SQL</div>\n  <div class=\"cell\">HTML</div>\n</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.grid > div.cell",
          "minCount": 3,
          "description": "3열 Grid 셀 3개"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "display: grid",
          "label": "display: grid"
        },
        {
          "keyword": "grid-template-columns",
          "label": "grid-template-columns"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "display: grid · grid-template-columns 접근 순서",
        "body": "Grid 컨테이너 선언은 display: grid;입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `grid` 입니다.",
        "codeExample": "grid"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `grid` 를 적용해 보세요.",
        "codeExample": "grid"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n  .cell { padding: 12px; background: #1e2430; color: #fff; border-radius: 8px; }\n</style>\n<div class=\"grid\">\n  <div class=\"cell\">Python</div>\n  <div class=\"cell\">SQL</div>\n  <div class=\"cell\">HTML</div>\n</div>"
      }
    ],
    "sourceRef": "HTML/CSS H3A — display: grid · grid-template-columns",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 2열 Grid 레이아웃",
      "story": "CSS Grid 3열 과목 카드 레이아웃의 변형 실습입니다.",
      "goal": "repeat(2, 1fr)로 2열 카드 2개를 배치하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "2열 자식 2개",
      "starterCode": "<style>.g2 { display: grid; grid-template-columns: ___; gap: 10px; }</style>\n<div class=\"g2\"><div>좌</div><div>우</div></div>\n",
      "solutionCode": "<style>.g2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }</style>\n<div class=\"g2\"><div>좌</div><div>우</div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.g2 > div",
            "minCount": 2,
            "description": "2열 자식 2개"
          }
        ]
      }
    }
  },
  {
    "id": "H3-3",
    "version": "5.0.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-flex",
    "sectionTitle": "Flexbox · CSS Grid · 네비게이션 레이아웃",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "Flex Wrap 태그 클라우드",
    "conceptTag": "flex-wrap: wrap · gap",
    "story": "화면 너비가 좁아질 때 태그 배지들이 자연스럽게 다음 줄로 넘어가도록 flex-wrap을 씁니다.",
    "goal": ".tags에 display: flex와 flex-wrap: wrap을 지정하고 .tag 4개 이상을 배치하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 1개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "태그 4개 이상",
    "starterCode": "<style>\n  .tags { display: flex; flex-wrap: ___; gap: 8px; }\n  .tag { padding: 4px 10px; border-radius: 999px; background: #334155; color: #fff; font-size: 12px; }\n</style>\n<div class=\"tags\">\n  <span class=\"tag\">Python</span><span class=\"tag\">SQL</span><span class=\"tag\">Java</span><span class=\"tag\">JS</span>\n</div>\n",
    "solutionCode": "<style>\n  .tags { display: flex; flex-wrap: wrap; gap: 8px; }\n  .tag { padding: 4px 10px; border-radius: 999px; background: #334155; color: #fff; font-size: 12px; }\n</style>\n<div class=\"tags\">\n  <span class=\"tag\">Python</span><span class=\"tag\">SQL</span><span class=\"tag\">Java</span><span class=\"tag\">JS</span>\n</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.tags > span.tag",
          "minCount": 4,
          "description": "태그 4개 이상"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "flex-wrap: wrap",
          "label": "flex-wrap: wrap"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "flex-wrap: wrap · gap 접근 순서",
        "body": "줄바꿈 허용 값은 wrap입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `wrap` 입니다.",
        "codeExample": "wrap"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `wrap` 를 적용해 보세요.",
        "codeExample": "wrap"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .tags { display: flex; flex-wrap: wrap; gap: 8px; }\n  .tag { padding: 4px 10px; border-radius: 999px; background: #334155; color: #fff; font-size: 12px; }\n</style>\n<div class=\"tags\">\n  <span class=\"tag\">Python</span><span class=\"tag\">SQL</span><span class=\"tag\">Java</span><span class=\"tag\">JS</span>\n</div>"
      }
    ],
    "sourceRef": "HTML/CSS H3A — flex-wrap: wrap · gap",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 세로 Flex 스택",
      "story": "Flex Wrap 태그 클라우드의 변형 실습입니다.",
      "goal": "flex-direction: column으로 2개 아이템을 세로로 쌓으세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "세로 스택 2개",
      "starterCode": "<style>.stack { display: flex; flex-direction: ___; gap: 8px; }</style>\n<div class=\"stack\"><div>1</div><div>2</div></div>\n",
      "solutionCode": "<style>.stack { display: flex; flex-direction: column; gap: 8px; }</style>\n<div class=\"stack\"><div>1</div><div>2</div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.stack > div",
            "minCount": 2,
            "description": "세로 스택 2개"
          }
        ]
      }
    }
  },
  {
    "id": "H3-4",
    "version": "5.0.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-flex",
    "sectionTitle": "Flexbox · CSS Grid · 네비게이션 레이아웃",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "포지셔닝(relative · absolute) 알림 배지",
    "conceptTag": "position: relative / absolute",
    "story": "부모에 relative, 우측 상단 숫자 배지에 absolute를 걸어 인벤토리 알림 뱃지를 만듭니다.",
    "goal": ".chest-box(relative) 안에 .count-badge(absolute)로 숫자 '3'을 띄우세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 1개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "알림 배지 3",
    "starterCode": "<style>\n  .chest-box { position: relative; display: inline-block; padding: 12px 18px; background: #1e2430; color: #fff; border-radius: 8px; }\n  .count-badge { position: ___; top: -6px; right: -6px; background: #ef4444; color: #fff; border-radius: 999px; padding: 2px 6px; font-size: 11px; }\n</style>\n<div class=\"chest-box\">보물상자<span class=\"count-badge\">3</span></div>\n",
    "solutionCode": "<style>\n  .chest-box { position: relative; display: inline-block; padding: 12px 18px; background: #1e2430; color: #fff; border-radius: 8px; }\n  .count-badge { position: absolute; top: -6px; right: -6px; background: #ef4444; color: #fff; border-radius: 999px; padding: 2px 6px; font-size: 11px; }\n</style>\n<div class=\"chest-box\">보물상자<span class=\"count-badge\">3</span></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.chest-box span.count-badge",
          "textIncludes": "3",
          "description": "알림 배지 3"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "position: relative",
          "label": "position: relative"
        },
        {
          "keyword": "position: absolute",
          "label": "position: absolute"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "position: relative / absolute 접근 순서",
        "body": "부모 기준 절대 위치는 position: absolute;입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `absolute` 입니다.",
        "codeExample": "absolute"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `absolute` 를 적용해 보세요.",
        "codeExample": "absolute"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .chest-box { position: relative; display: inline-block; padding: 12px 18px; background: #1e2430; color: #fff; border-radius: 8px; }\n  .count-badge { position: absolute; top: -6px; right: -6px; background: #ef4444; color: #fff; border-radius: 999px; padding: 2px 6px; font-size: 11px; }\n</style>\n<div class=\"chest-box\">보물상자<span class=\"count-badge\">3</span></div>"
      }
    ],
    "sourceRef": "HTML/CSS H3A — position: relative / absolute",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 상단 고정 헤더(sticky)",
      "story": "포지셔닝(relative · absolute) 알림 배지의 변형 실습입니다.",
      "goal": ".top에 position: sticky; top: 0;을 지정하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "sticky 헤더",
      "starterCode": "<style>.top { position: ___; top: 0; background: #111; color: #fff; padding: 8px; }</style>\n<div class=\"top\">고정 바</div>\n",
      "solutionCode": "<style>.top { position: sticky; top: 0; background: #111; color: #fff; padding: 8px; }</style>\n<div class=\"top\">고정 바</div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.top",
            "textIncludes": "고정 바",
            "description": "sticky 헤더"
          }
        ]
      }
    }
  },
  {
    "id": "H3-5",
    "version": "5.0.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-flex",
    "sectionTitle": "Flexbox · CSS Grid · 네비게이션 레이아웃",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "H3A 보스: 반응형 미디어 쿼리(@media) 카드 그리드",
    "conceptTag": "@media · Grid",
    "story": "PC에서는 2열, 모바일(max-width: 600px)에서는 1열로 바뀌는 반응형 레이아웃을 완성하세요!",
    "goal": "@media (max-width: 600px) 규칙을 포함하고 .board 안에 .panel 2개를 배치하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 1개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "2패널 반응형 보드",
    "starterCode": "<style>\n  .board { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }\n  .panel { padding: 14px; background: #1e2430; color: #fff; border-radius: 8px; }\n  ___ (max-width: 600px) { .board { grid-template-columns: 1fr; } }\n</style>\n<section class=\"board\">\n  <div class=\"panel\">문제 설명</div>\n  <div class=\"panel\">코드 에디터</div>\n</section>\n",
    "solutionCode": "<style>\n  .board { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }\n  .panel { padding: 14px; background: #1e2430; color: #fff; border-radius: 8px; }\n  @media (max-width: 600px) { .board { grid-template-columns: 1fr; } }\n</style>\n<section class=\"board\">\n  <div class=\"panel\">문제 설명</div>\n  <div class=\"panel\">코드 에디터</div>\n</section>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "section.board > div.panel",
          "minCount": 2,
          "description": "2패널 반응형 보드"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "@media",
          "label": "@media 반응형 쿼리"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "@media · Grid 접근 순서",
        "body": "미디어 쿼리는 @media로 시작합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `@media` 입니다.",
        "codeExample": "@media"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `@media` 를 적용해 보세요.",
        "codeExample": "@media"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .board { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }\n  .panel { padding: 14px; background: #1e2430; color: #fff; border-radius: 8px; }\n  @media (max-width: 600px) { .board { grid-template-columns: 1fr; } }\n</style>\n<section class=\"board\">\n  <div class=\"panel\">문제 설명</div>\n  <div class=\"panel\">코드 에디터</div>\n</section>"
      }
    ],
    "sourceRef": "HTML/CSS H3A — @media · Grid",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 태블릿 브레이크포인트",
      "story": "H3A 보스: 반응형 미디어 쿼리(@media) 카드 그리드의 변형 실습입니다.",
      "goal": "@media (max-width: 768px) 규칙을 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "래퍼 자식 2개",
      "starterCode": "<style>.wrap { display: flex; } ___ (max-width: 768px) { .wrap { flex-direction: column; } }</style>\n<div class=\"wrap\"><div>A</div><div>B</div></div>\n",
      "solutionCode": "<style>.wrap { display: flex; } @media (max-width: 768px) { .wrap { flex-direction: column; } }</style>\n<div class=\"wrap\"><div>A</div><div>B</div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.wrap > div",
            "minCount": 2,
            "description": "래퍼 자식 2개"
          }
        ]
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "H3A 마크업 수호자",
      "title": "HTML/CSS H3A 보스",
      "maxHp": 170,
      "introLine": "@media · Grid 구조로 완벽한 웹 화면을 렌더링해 보아라!",
      "defeatLine": "견고하고 아름다운 시맨틱 마크업이로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H3-6",
    "version": "5.0.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-a11y",
    "sectionTitle": "접근성(ARIA) · 시맨틱 대시보드 & HTML 보스",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "아이콘 버튼 접근성 (aria-label)",
    "conceptTag": "aria-label · a11y",
    "story": "텍스트 없이 아이콘만 있는 버튼에는 스크린 리더를 위해 aria-label 속성을 반드시 넣어야 합니다.",
    "goal": "aria-label='닫기' 속성을 가진 <button>을 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 1개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "aria-label='닫기'",
    "starterCode": "<button type=\"button\" ___=\"닫기\">✕</button>\n",
    "solutionCode": "<button type=\"button\" aria-label=\"닫기\">✕</button>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "button",
          "attrName": "aria-label",
          "attrValue": "닫기",
          "description": "aria-label='닫기'"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "aria-label · a11y 접근 순서",
        "body": "시각적 텍스트가 없는 버튼에 aria-label=\"닫기\"를 추가합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `aria-label` 입니다.",
        "codeExample": "aria-label"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `aria-label` 를 적용해 보세요.",
        "codeExample": "aria-label"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<button type=\"button\" aria-label=\"닫기\">✕</button>"
      }
    ],
    "sourceRef": "HTML/CSS H3B — aria-label · a11y",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 네비게이션 aria-label",
      "story": "아이콘 버튼 접근성 (aria-label)의 변형 실습입니다.",
      "goal": "aria-label='주요 메뉴'인 <nav>를 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "nav aria-label",
      "starterCode": "<nav ___=\"주요 메뉴\"><a href=\"#\">홈</a></nav>\n",
      "solutionCode": "<nav aria-label=\"주요 메뉴\"><a href=\"#\">홈</a></nav>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "nav",
            "attrName": "aria-label",
            "attrValue": "주요 메뉴",
            "description": "nav aria-label"
          }
        ]
      }
    }
  },
  {
    "id": "H3-7",
    "version": "5.0.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-a11y",
    "sectionTitle": "접근성(ARIA) · 시맨틱 대시보드 & HTML 보스",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "진행률 표시기 (<progress> · role)",
    "conceptTag": "progress · value · max",
    "story": "퀘스트 진행률은 시맨틱 <progress value='...' max='100'> 태그로 표현할 수 있습니다.",
    "goal": "value='65', max='100'인 <progress> 태그와 연결된 <label>을 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "progress value=65 · progress max=100",
    "starterCode": "<label for=\"xp\">경험치 진행률</label>\n<___ id=\"xp\" value=\"65\" max=\"100\">65%</___>\n",
    "solutionCode": "<label for=\"xp\">경험치 진행률</label>\n<progress id=\"xp\" value=\"65\" max=\"100\">65%</progress>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "progress#xp",
          "attrName": "value",
          "attrValue": "65",
          "description": "progress value=65"
        },
        {
          "selector": "progress#xp",
          "attrName": "max",
          "attrValue": "100",
          "description": "progress max=100"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "progress · value · max 접근 순서",
        "body": "HTML5 표준 진행 바 태그는 <progress>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `progress` 입니다.",
        "codeExample": "progress"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `progress` 를 적용해 보세요.",
        "codeExample": "progress"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<label for=\"xp\">경험치 진행률</label>\n<progress id=\"xp\" value=\"65\" max=\"100\">65%</progress>"
      }
    ],
    "sourceRef": "HTML/CSS H3B — progress · value · max",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 게이지(<meter>) 태그",
      "story": "진행률 표시기 (<progress> · role)의 변형 실습입니다.",
      "goal": "value='80' min='0' max='100'인 <meter>를 작성하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "meter value=80",
      "starterCode": "<___ value=\"80\" min=\"0\" max=\"100\">80/100</___>\n",
      "solutionCode": "<meter value=\"80\" min=\"0\" max=\"100\">80/100</meter>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "meter",
            "attrName": "value",
            "attrValue": "80",
            "description": "meter value=80"
          }
        ]
      }
    }
  },
  {
    "id": "H3-8",
    "version": "5.0.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-a11y",
    "sectionTitle": "접근성(ARIA) · 시맨틱 대시보드 & HTML 보스",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "속성 선택자([data-rarity])와 Flexbox 등급 배지 카드",
    "conceptTag": "[data-*] 속성 선택자 · Flex 배지 카드",
    "story": "HTML data-* 메타 속성과 CSS 속성 선택자([data-rarity=\"legendary\"])를 결합해 전설 등급 아이템 카드에만 자동으로 황금 테두리와 광채를 부여합니다.",
    "goal": ".loot-card(display:flex; justify-content:space-between; align-items:center)와 .loot-card[data-rarity=\"legendary\"] 선택자 스타일을 작성하고 data-rarity=\"legendary\" data-power=\"950\" 속성을 가진 <article class=\"loot-card\"> 카드를 완성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 2개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "data-id='4-1' · data-rarity='legendary'",
    "starterCode": "<style>\n  .loot-card { display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 2px solid #334155; border-radius: 10px; background: #141821; color: #fff; }\n  .loot-card[___=\"legendary\"] { border-color: #f59e0b; box-shadow: 0 0 12px rgba(245,158,11,0.35); }\n</style>\n<article class=\"loot-card\" data-rarity=\"legendary\" data-power=\"950\">\n  <h3>용기사 대검</h3>\n  <span class=\"badge\">전설</span>\n</article>\n",
    "solutionCode": "<style>\n  .loot-card { display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 2px solid #334155; border-radius: 10px; background: #141821; color: #fff; }\n  .loot-card[data-rarity=\"legendary\"] { border-color: #f59e0b; box-shadow: 0 0 12px rgba(245,158,11,0.35); }\n</style>\n<article class=\"loot-card\" data-rarity=\"legendary\" data-power=\"950\">\n  <h3>용기사 대검</h3>\n  <span class=\"badge\">전설</span>\n</article>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "article.loot-card",
          "attrName": "data-rarity",
          "attrValue": "legendary",
          "description": "data-rarity='legendary' 카드"
        },
        {
          "selector": "article.loot-card",
          "attrName": "data-power",
          "attrValue": "950",
          "description": "data-power='950' 속성"
        },
        {
          "selector": "article.loot-card span.badge",
          "textIncludes": "전설",
          "description": "전설 배지"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "display: flex",
          "label": "display: flex"
        },
        {
          "keyword": "[data-rarity=\"legendary\"]",
          "label": "[data-rarity] 속성 선택자"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "[data-*] 속성 선택자 · Flex 배지 카드 접근 순서",
        "body": "CSS 속성 선택자 [data-rarity=\"legendary\"]로 특정 등급 카드만 자동 강조합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `data-rarity` 입니다.",
        "codeExample": "data-rarity"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `data-rarity` 를 적용해 보세요.",
        "codeExample": "data-rarity"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .loot-card { display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 2px solid #334155; border-radius: 10px; background: #141821; color: #fff; }\n  .loot-card[data-rarity=\"legendary\"] { border-color: #f59e0b; box-shadow: 0 0 12px rgba(245,158,11,0.35); }\n</style>\n<article class=\"loot-card\" data-rarity=\"legendary\" data-power=\"950\">\n  <h3>용기사 대검</h3>\n  <span class=\"badge\">전설</span>\n</article>"
      }
    ],
    "sourceRef": "HTML/CSS H3B — data-* 속성",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: [data-status='cleared'] 완료 카드 스타일",
      "story": "완료 상태 data-status='cleared' 속성에 맞춰 초록 테두리를 적용합니다.",
      "goal": ".q-item[data-status=\"cleared\"] 선택자에 border-color: #22c55e;를 지정하고 data-status=\"cleared\" 카드를 작성하세요.",
      "providedData": "DOM · CSS 검증 2개",
      "expectedOutput": "data-status='cleared' 카드 · [data-status] 선택자",
      "starterCode": "<style>.q-item{display:flex;justify-content:space-between;border:1px solid #334155;padding:10px;} .q-item[___=\"cleared\"]{border-color:#22c55e;}</style><div class=\"q-item\" data-status=\"cleared\"><span>완료 퀘스트</span></div>\n",
      "solutionCode": "<style>.q-item{display:flex;justify-content:space-between;border:1px solid #334155;padding:10px;} .q-item[data-status=\"cleared\"]{border-color:#22c55e;}</style><div class=\"q-item\" data-status=\"cleared\"><span>완료 퀘스트</span></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.q-item",
            "attrName": "data-status",
            "attrValue": "cleared",
            "description": "cleared 카드"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "[data-status=\"cleared\"]",
            "label": "속성 선택자"
          }
        ]
      }
    }
  },
  {
    "id": "H3-9",
    "version": "5.0.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-a11y",
    "sectionTitle": "접근성(ARIA) · 시맨틱 대시보드 & HTML 보스",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "CSS 전환 효과 (transition) 카드",
    "conceptTag": "transition · transform",
    "story": "호버 시 카드가 살짝 떠오르는 부드러운 애니메이션을 transition과 transform으로 구현합니다.",
    "goal": ".hover-card에 transition을 지정하고 .hover-card:hover에 transform: translateY(-4px)를 작성하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 1개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "hover-card 렌더링",
    "starterCode": "<style>\n  .hover-card { padding: 14px; background: #1e2430; color: #fff; border-radius: 8px; transition: transform 0.2s ease; }\n  .hover-card:hover { ___: translateY(-4px); }\n</style>\n<div class=\"hover-card\">마우스를 올려보세요</div>\n",
    "solutionCode": "<style>\n  .hover-card { padding: 14px; background: #1e2430; color: #fff; border-radius: 8px; transition: transform 0.2s ease; }\n  .hover-card:hover { transform: translateY(-4px); }\n</style>\n<div class=\"hover-card\">마우스를 올려보세요</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.hover-card",
          "minCount": 1,
          "description": "hover-card 렌더링"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "transition",
          "label": "transition 속성"
        },
        {
          "keyword": "transform",
          "label": "transform 속성"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "transition · transform 접근 순서",
        "body": "위치 이동 변형 속성은 transform입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `transform` 입니다.",
        "codeExample": "transform"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `transform` 를 적용해 보세요.",
        "codeExample": "transform"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .hover-card { padding: 14px; background: #1e2430; color: #fff; border-radius: 8px; transition: transform 0.2s ease; }\n  .hover-card:hover { transform: translateY(-4px); }\n</style>\n<div class=\"hover-card\">마우스를 올려보세요</div>"
      }
    ],
    "sourceRef": "HTML/CSS H3B — transition · transform",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: opacity 페이드",
      "story": "CSS 전환 효과 (transition) 카드의 변형 실습입니다.",
      "goal": ".fade:hover에 opacity: 0.8을 지정하세요.",
      "providedData": "DOM 검사 1개",
      "expectedOutput": "div.fade",
      "starterCode": "<style>.fade { transition: opacity 0.2s; } .fade:hover { ___: 0.8; }</style>\n<div class=\"fade\">FADE</div>\n",
      "solutionCode": "<style>.fade { transition: opacity 0.2s; } .fade:hover { opacity: 0.8; }</style>\n<div class=\"fade\">FADE</div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.fade",
            "textIncludes": "FADE",
            "description": "div.fade"
          }
        ]
      }
    }
  },
  {
    "id": "H3-10",
    "version": "5.0.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-a11y",
    "sectionTitle": "접근성(ARIA) · 시맨틱 대시보드 & HTML 보스",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "H3B 보스: PyRPG 학습 대시보드 위젯",
    "conceptTag": "시맨틱 · Grid · 접근성 종합",
    "story": "HTML/CSS 최종 보스! 헤더, 3열 통계 Grid, 진행률 바, 접근성 버튼까지 갖춘 완벽한 대시보드 위젯을 완성하세요!",
    "goal": "<section class='dash'> 안에 <header><h2>('PyRPG 대시보드'), .stats-grid(display: grid, .stat 3개), <progress value='80' max='100'>, aria-label 있는 <button>을 모두 구현하세요.",
    "providedData": "실시간 DOM 검사 · 체크 항목 4개 (실행 시 우측에 HTML 미리보기 표시)",
    "expectedOutput": "대시보드 헤더 · 3열 통계 카드 · 진행률 progress · 접근성 aria-label 버튼",
    "starterCode": "<style>\n  .dash { padding: 16px; background: #141821; color: #f8fafc; border-radius: 10px; }\n  .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; }\n  .stat { padding: 10px; background: #1f2634; border-radius: 6px; text-align: center; }\n</style>\n<section class=\"dash\">\n  <header><h2>PyRPG 대시보드</h2></header>\n  <div class=\"stats-grid\">\n    <div class=\"stat\">Python 150</div>\n    <div class=\"stat\">SQL 150</div>\n    <div class=\"stat\">신규 120</div>\n  </div>\n  <progress value=\"80\" max=\"100\">80%</progress>\n  <button type=\"button\" ___=\"퀘스트 시작\">도전 시작</button>\n</section>\n",
    "solutionCode": "<style>\n  .dash { padding: 16px; background: #141821; color: #f8fafc; border-radius: 10px; }\n  .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; }\n  .stat { padding: 10px; background: #1f2634; border-radius: 6px; text-align: center; }\n</style>\n<section class=\"dash\">\n  <header><h2>PyRPG 대시보드</h2></header>\n  <div class=\"stats-grid\">\n    <div class=\"stat\">Python 150</div>\n    <div class=\"stat\">SQL 150</div>\n    <div class=\"stat\">신규 120</div>\n  </div>\n  <progress value=\"80\" max=\"100\">80%</progress>\n  <button type=\"button\" aria-label=\"퀘스트 시작\">도전 시작</button>\n</section>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "section.dash header h2",
          "textIncludes": "PyRPG",
          "description": "대시보드 헤더"
        },
        {
          "selector": "div.stats-grid > div.stat",
          "minCount": 3,
          "description": "3열 통계 카드"
        },
        {
          "selector": "section.dash progress",
          "attrName": "value",
          "attrValue": "80",
          "description": "진행률 progress"
        },
        {
          "selector": "section.dash button",
          "attrName": "aria-label",
          "description": "접근성 aria-label 버튼"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "display: grid",
          "label": "display: grid"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "시맨틱 · Grid · 접근성 종합 접근 순서",
        "body": "버튼 접근성 속성 aria-label을 채워 완성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `aria-label` 입니다.",
        "codeExample": "aria-label"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `aria-label` 를 적용해 보세요.",
        "codeExample": "aria-label"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .dash { padding: 16px; background: #141821; color: #f8fafc; border-radius: 10px; }\n  .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; }\n  .stat { padding: 10px; background: #1f2634; border-radius: 6px; text-align: center; }\n</style>\n<section class=\"dash\">\n  <header><h2>PyRPG 대시보드</h2></header>\n  <div class=\"stats-grid\">\n    <div class=\"stat\">Python 150</div>\n    <div class=\"stat\">SQL 150</div>\n    <div class=\"stat\">신규 120</div>\n  </div>\n  <progress value=\"80\" max=\"100\">80%</progress>\n  <button type=\"button\" aria-label=\"퀘스트 시작\">도전 시작</button>\n</section>"
      }
    ],
    "sourceRef": "HTML/CSS H3B — 시맨틱 · Grid · 접근성 종합",
    "verified": true,
    "baseXp": 170,
    "baseCoins": 170,
    "variant": {
      "titleSuffix": "변형: 미니 알림 배너",
      "story": "HTML/CSS 최종 보스: PyRPG 학습 대시보드 위젯의 변형 실습입니다.",
      "goal": "<div role='alert'>에 <strong>완료</strong>와 닫기 버튼(aria-label='닫기')을 작성하세요.",
      "providedData": "DOM 검사 2개",
      "expectedOutput": "alert role · 닫기 버튼",
      "starterCode": "<div role=\"___\"><strong>완료</strong> <button aria-label=\"닫기\">✕</button></div>\n",
      "solutionCode": "<div role=\"alert\"><strong>완료</strong> <button aria-label=\"닫기\">✕</button></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div[role='alert'] strong",
            "textIncludes": "완료",
            "description": "alert role"
          },
          {
            "selector": "button",
            "attrName": "aria-label",
            "attrValue": "닫기",
            "description": "닫기 버튼"
          }
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "돔 아키텍트 히드라",
      "title": "HTML/CSS H3B 보스",
      "maxHp": 280,
      "introLine": "시맨틱 · Grid · 접근성 종합 구조로 완벽한 웹 화면을 렌더링해 보아라!",
      "defeatLine": "견고하고 아름다운 시맨틱 마크업이로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H3-11",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-flex2",
    "sectionTitle": "Flexbox 심화 (flex:1 · align-self · order · auto 마진)",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "Flexbox 가변 확장 영역 (flex: 1)",
    "conceptTag": "flex: 1",
    "story": "고정 폭 사이드바 옆의 본문 영역이 남은 공간을 꽉 채우도록 flex: 1을 지정합니다.",
    "goal": ".layout(display: flex) 안에 .side(width: 120px)와 .content(flex: 1)를 배치하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "사이드바 · 가변 본문",
    "starterCode": "<style>\n  .layout { display: flex; gap: 12px; }\n  .side { width: 120px; background: #1e293b; color: #fff; padding: 10px; }\n  .content { ___: 1; background: #334155; color: #fff; padding: 10px; }\n</style>\n<div class=\"layout\"><aside class=\"side\">메뉴</aside><main class=\"content\">본문</main></div>\n",
    "solutionCode": "<style>\n  .layout { display: flex; gap: 12px; }\n  .side { width: 120px; background: #1e293b; color: #fff; padding: 10px; }\n  .content { flex: 1; background: #334155; color: #fff; padding: 10px; }\n</style>\n<div class=\"layout\"><aside class=\"side\">메뉴</aside><main class=\"content\">본문</main></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.layout aside.side",
          "minCount": 1,
          "description": "사이드바"
        },
        {
          "selector": "div.layout main.content",
          "minCount": 1,
          "description": "가변 본문"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "flex: 1",
          "label": "flex: 1"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "flex: 1 접근 순서",
        "body": "남은 공간을 모두 차지하게 하는 축약 속성은 flex: 1입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `flex` 입니다.",
        "codeExample": "flex"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `flex` 를 적용해 보세요.",
        "codeExample": "flex"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .layout { display: flex; gap: 12px; }\n  .side { width: 120px; background: #1e293b; color: #fff; padding: 10px; }\n  .content { flex: 1; background: #334155; color: #fff; padding: 10px; }\n</style>\n<div class=\"layout\"><aside class=\"side\">메뉴</aside><main class=\"content\">본문</main></div>"
      }
    ],
    "sourceRef": "HTML/CSS H3C — flex: 1",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 축소 방지 (flex-shrink: 0)",
      "story": "Flexbox 가변 확장 영역 (flex: 1)의 변형 실습입니다.",
      "goal": ".avatar에 flex-shrink: 0;을 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "고정 아바타",
      "starterCode": "<style>.row{display:flex;} .avatar{width:48px;___:0;}</style><div class=\"row\"><div class=\"avatar\">PR</div><div>소개</div></div>\n",
      "solutionCode": "<style>.row{display:flex;} .avatar{width:48px;flex-shrink:0;}</style><div class=\"row\"><div class=\"avatar\">PR</div><div>소개</div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.row div.avatar",
            "minCount": 1,
            "description": "고정 아바타"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "flex-shrink:0",
            "label": "flex-shrink"
          }
        ]
      }
    }
  },
  {
    "id": "H3-12",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-flex2",
    "sectionTitle": "Flexbox 심화 (flex:1 · align-self · order · auto 마진)",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "특정 아이템만 우측 끝 밀기 (margin-left: auto)",
    "conceptTag": "margin-left: auto",
    "story": "Flex 헤더에서 로고와 메뉴는 왼쪽에 두고 로그인 버튼만 오른쪽 끝으로 밀 때 margin-left: auto가 표준입니다.",
    "goal": ".bar(display: flex) 안의 .login 버튼에 margin-left: auto를 적용하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "우측 정렬 로그인 버튼",
    "starterCode": "<style>\n  .bar { display: flex; align-items: center; gap: 12px; padding: 10px; background: #1e2430; color: #fff; }\n  .login { ___: auto; }\n</style>\n<header class=\"bar\"><span>PyRPG</span><a href=\"#\">맵</a><button class=\"login\">로그인</button></header>\n",
    "solutionCode": "<style>\n  .bar { display: flex; align-items: center; gap: 12px; padding: 10px; background: #1e2430; color: #fff; }\n  .login { margin-left: auto; }\n</style>\n<header class=\"bar\"><span>PyRPG</span><a href=\"#\">맵</a><button class=\"login\">로그인</button></header>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "header.bar button.login",
          "textIncludes": "로그인",
          "description": "우측 정렬 로그인 버튼"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "margin-left: auto",
          "label": "margin-left: auto"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "margin-left: auto 접근 순서",
        "body": "왼쪽 여백을 자동으로 채워 우측 끝으로 미는 속성은 margin-left: auto입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `margin-left` 입니다.",
        "codeExample": "margin-left"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `margin-left` 를 적용해 보세요.",
        "codeExample": "margin-left"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .bar { display: flex; align-items: center; gap: 12px; padding: 10px; background: #1e2430; color: #fff; }\n  .login { margin-left: auto; }\n</style>\n<header class=\"bar\"><span>PyRPG</span><a href=\"#\">맵</a><button class=\"login\">로그인</button></header>"
      }
    ],
    "sourceRef": "HTML/CSS H3C — margin-left: auto",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 개별 교차축 정렬 (align-self)",
      "story": "특정 아이템만 우측 끝 밀기 (margin-left: auto)의 변형 실습입니다.",
      "goal": ".pin에 align-self: flex-end;를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "align-self 요소",
      "starterCode": "<style>.box{display:flex;height:80px;} .pin{___:flex-end;}</style><div class=\"box\"><span class=\"pin\">하단</span></div>\n",
      "solutionCode": "<style>.box{display:flex;height:80px;} .pin{align-self:flex-end;}</style><div class=\"box\"><span class=\"pin\">하단</span></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.box span.pin",
            "minCount": 1,
            "description": "align-self 요소"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "align-self",
            "label": "align-self"
          }
        ]
      }
    }
  },
  {
    "id": "H3-13",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-flex2",
    "sectionTitle": "Flexbox 심화 (flex:1 · align-self · order · auto 마진)",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "Flexbox 시각적 순서 변경 (order)",
    "conceptTag": "order",
    "story": "HTML 마크업 순서를 유지한 채 특정 배너를 맨 앞으로 당길 때 order: -1을 사용합니다.",
    "goal": ".featured에 order: -1을 지정하고 .list(display: flex) 안에 3개 카드를 배치하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "추천 카드",
    "starterCode": "<style>\n  .list { display: flex; gap: 8px; }\n  .featured { ___: -1; color: #f59e0b; }\n</style>\n<div class=\"list\"><div>일반1</div><div>일반2</div><div class=\"featured\">추천</div></div>\n",
    "solutionCode": "<style>\n  .list { display: flex; gap: 8px; }\n  .featured { order: -1; color: #f59e0b; }\n</style>\n<div class=\"list\"><div>일반1</div><div>일반2</div><div class=\"featured\">추천</div></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.list div.featured",
          "textIncludes": "추천",
          "description": "추천 카드"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "order: -1",
          "label": "order: -1"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "order 접근 순서",
        "body": "Flex 항목의 표시 순서를 바꾸는 속성은 order입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `order` 입니다.",
        "codeExample": "order"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `order` 를 적용해 보세요.",
        "codeExample": "order"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .list { display: flex; gap: 8px; }\n  .featured { order: -1; color: #f59e0b; }\n</style>\n<div class=\"list\"><div>일반1</div><div>일반2</div><div class=\"featured\">추천</div></div>"
      }
    ],
    "sourceRef": "HTML/CSS H3C — order",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 역순 가로 배치",
      "story": "Flexbox 시각적 순서 변경 (order)의 변형 실습입니다.",
      "goal": "flex-direction: row-reverse를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "2개 span",
      "starterCode": "<style>.rev{display:flex;flex-direction:___;}</style><div class=\"rev\"><span>A</span><span>B</span></div>\n",
      "solutionCode": "<style>.rev{display:flex;flex-direction:row-reverse;}</style><div class=\"rev\"><span>A</span><span>B</span></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.rev span",
            "minCount": 2,
            "description": "2개 span"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "row-reverse",
            "label": "row-reverse"
          }
        ]
      }
    }
  },
  {
    "id": "H3-14",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-flex2",
    "sectionTitle": "Flexbox 심화 (flex:1 · align-self · order · auto 마진)",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "카드 하단 버튼 정렬 (flex-direction: column)",
    "conceptTag": "세로 Flex 카드 정렬",
    "story": "내용 길이가 다른 카드들의 액션 버튼을 항상 맨 아래 줄에 딱 맞추려면 세로 Flex + margin-top: auto를 씁니다.",
    "goal": ".card에 display: flex; flex-direction: column;을, .cta에 margin-top: auto;를 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "하단 고정 버튼",
    "starterCode": "<style>\n  .card { display: flex; flex-direction: column; min-height: 160px; padding: 14px; background: #1e2430; color: #fff; }\n  .cta { ___: auto; }\n</style>\n<article class=\"card\"><h3>퀘스트</h3><p>설명</p><button class=\"cta\">입장</button></article>\n",
    "solutionCode": "<style>\n  .card { display: flex; flex-direction: column; min-height: 160px; padding: 14px; background: #1e2430; color: #fff; }\n  .cta { margin-top: auto; }\n</style>\n<article class=\"card\"><h3>퀘스트</h3><p>설명</p><button class=\"cta\">입장</button></article>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "article.card button.cta",
          "textIncludes": "입장",
          "description": "하단 고정 버튼"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "flex-direction: column",
          "label": "flex-direction: column"
        },
        {
          "keyword": "margin-top: auto",
          "label": "margin-top: auto"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "세로 Flex 카드 정렬 접근 순서",
        "body": "세로 Flex에서 버튼을 바닥으로 미는 속성은 margin-top: auto입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `margin-top` 입니다.",
        "codeExample": "margin-top"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `margin-top` 를 적용해 보세요.",
        "codeExample": "margin-top"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .card { display: flex; flex-direction: column; min-height: 160px; padding: 14px; background: #1e2430; color: #fff; }\n  .cta { margin-top: auto; }\n</style>\n<article class=\"card\"><h3>퀘스트</h3><p>설명</p><button class=\"cta\">입장</button></article>"
      }
    ],
    "sourceRef": "HTML/CSS H3C — 세로 Flex 카드 정렬",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 세로 양끝 배치",
      "story": "카드 하단 버튼 정렬 (flex-direction: column)의 변형 실습입니다.",
      "goal": "justify-content: space-between;으로 상하 양끝 배치하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "상하 2개",
      "starterCode": "<style>.col{display:flex;flex-direction:column;___:space-between;height:120px;}</style><div class=\"col\"><div>위</div><div>아래</div></div>\n",
      "solutionCode": "<style>.col{display:flex;flex-direction:column;justify-content:space-between;height:120px;}</style><div class=\"col\"><div>위</div><div>아래</div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.col > div",
            "minCount": 2,
            "description": "상하 2개"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "space-between",
            "label": "space-between"
          }
        ]
      }
    }
  },
  {
    "id": "H3-15",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-flex2",
    "sectionTitle": "Flexbox 심화 (flex:1 · align-self · order · auto 마진)",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "H3C 보스: 풀높이 성배(Holy Grail) Flex 페이지",
    "conceptTag": "min-height: 100vh · Flex 레이아웃",
    "story": "헤더-본문(flex:1)-푸터가 화면 높이를 꽉 채우는 웹앱 표준 쉘 레이아웃을 완성하세요!",
    "goal": ".shell(display:flex; flex-direction:column; min-height:100vh) 안에 header, main.body(flex:1), footer를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (3개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "header · flex:1 main · footer",
    "starterCode": "<style>\n  .shell { display: flex; flex-direction: column; min-height: 100vh; }\n  .body { ___: 1; padding: 16px; }\n</style>\n<div class=\"shell\"><header>PR</header><main class=\"body\">콘텐츠</main><footer>푸터</footer></div>\n",
    "solutionCode": "<style>\n  .shell { display: flex; flex-direction: column; min-height: 100vh; }\n  .body { flex: 1; padding: 16px; }\n</style>\n<div class=\"shell\"><header>PR</header><main class=\"body\">콘텐츠</main><footer>푸터</footer></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.shell header",
          "minCount": 1,
          "description": "header"
        },
        {
          "selector": "div.shell main.body",
          "minCount": 1,
          "description": "flex:1 main"
        },
        {
          "selector": "div.shell footer",
          "minCount": 1,
          "description": "footer"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "min-height: 100vh",
          "label": "100vh"
        },
        {
          "keyword": "flex: 1",
          "label": "flex: 1"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "min-height: 100vh · Flex 레이아웃 접근 순서",
        "body": "가운데 본문이 남은 세로 높이를 채우도록 flex: 1을 지정합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `flex` 입니다.",
        "codeExample": "flex"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `flex` 를 적용해 보세요.",
        "codeExample": "flex"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .shell { display: flex; flex-direction: column; min-height: 100vh; }\n  .body { flex: 1; padding: 16px; }\n</style>\n<div class=\"shell\"><header>PR</header><main class=\"body\">콘텐츠</main><footer>푸터</footer></div>"
      }
    ],
    "sourceRef": "HTML/CSS H3C — min-height: 100vh · Flex 레이아웃",
    "verified": true,
    "baseXp": 100,
    "baseCoins": 100,
    "variant": {
      "titleSuffix": "변형: 2단 Flex 본문",
      "story": "H3C 보스: 풀높이 성배(Holy Grail) Flex 페이지의 변형 실습입니다.",
      "goal": ".mid(display:flex) 안에 nav와 main(flex:1)을 넣으세요.",
      "providedData": "DOM · CSS 검증 2개",
      "expectedOutput": "nav · main",
      "starterCode": "<style>.mid{display:flex;} .mid main{___:1;}</style><div class=\"mid\"><nav>좌</nav><main>우</main></div>\n",
      "solutionCode": "<style>.mid{display:flex;} .mid main{flex:1;}</style><div class=\"mid\"><nav>좌</nav><main>우</main></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.mid nav",
            "minCount": 1,
            "description": "nav"
          },
          {
            "selector": "div.mid main",
            "minCount": 1,
            "description": "main"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "flex:1",
            "label": "flex:1"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "H3C 마크업 수호자",
      "title": "HTML/CSS H3C 보스",
      "maxHp": 185,
      "introLine": "min-height: 100vh · Flex 레이아웃 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H3-16",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-grid2",
    "sectionTitle": "CSS Grid 심화 (span · areas · auto-fit/minmax · place-items)",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "Grid 열 병합 카드 (grid-column: span 2)",
    "conceptTag": "grid-column: span 2",
    "story": "대시보드에서 중요 배너 카드 하나만 가로 2칸을 차지하도록 grid-column: span 2를 씁니다.",
    "goal": ".g(display:grid; grid-template-columns: repeat(2, 1fr)) 안에 .wide(grid-column: span 2)와 일반 카드 2개를 배치하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "2칸 병합 배너 · 총 3개 셀",
    "starterCode": "<style>\n  .g { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }\n  .wide { ___: span 2; background: #312e81; color: #fff; padding: 12px; }\n</style>\n<div class=\"g\"><div class=\"wide\">전체 배너</div><div>좌</div><div>우</div></div>\n",
    "solutionCode": "<style>\n  .g { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }\n  .wide { grid-column: span 2; background: #312e81; color: #fff; padding: 12px; }\n</style>\n<div class=\"g\"><div class=\"wide\">전체 배너</div><div>좌</div><div>우</div></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.g div.wide",
          "textIncludes": "배너",
          "description": "2칸 병합 배너"
        },
        {
          "selector": "div.g > div",
          "minCount": 3,
          "description": "총 3개 셀"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "grid-column: span 2",
          "label": "grid-column: span 2"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "grid-column: span 2 접근 순서",
        "body": "가로 2열을 합치는 속성은 grid-column: span 2입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `grid-column` 입니다.",
        "codeExample": "grid-column"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `grid-column` 를 적용해 보세요.",
        "codeExample": "grid-column"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .g { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }\n  .wide { grid-column: span 2; background: #312e81; color: #fff; padding: 12px; }\n</style>\n<div class=\"g\"><div class=\"wide\">전체 배너</div><div>좌</div><div>우</div></div>"
      }
    ],
    "sourceRef": "HTML/CSS H3D — grid-column: span 2",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 세로 2행 병합(grid-row: span 2)",
      "story": "Grid 열 병합 카드 (grid-column: span 2)의 변형 실습입니다.",
      "goal": ".tall에 grid-row: span 2;를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "tall 셀",
      "starterCode": "<style>.g{display:grid;grid-template-columns:1fr 1fr;} .tall{___:span 2;}</style><div class=\"g\"><div class=\"tall\">세로</div><div>1</div><div>2</div></div>\n",
      "solutionCode": "<style>.g{display:grid;grid-template-columns:1fr 1fr;} .tall{grid-row:span 2;}</style><div class=\"g\"><div class=\"tall\">세로</div><div>1</div><div>2</div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.g div.tall",
            "minCount": 1,
            "description": "tall 셀"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "grid-row:span 2",
            "label": "grid-row: span 2"
          }
        ]
      }
    }
  },
  {
    "id": "H3-17",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-grid2",
    "sectionTitle": "CSS Grid 심화 (span · areas · auto-fit/minmax · place-items)",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "미디어 쿼리 없는 자동 반응형 Grid (auto-fit · minmax)",
    "conceptTag": "repeat(auto-fit, minmax())",
    "story": "repeat(auto-fit, minmax(160px, 1fr)) 한 줄이면 @media 없이도 화면 폭에 맞춰 열 수가 자동 조절됩니다!",
    "goal": ".auto-grid에 grid-template-columns: repeat(auto-fit, minmax(160px, 1fr))을 지정하고 카드 3개를 배치하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "카드 3개",
    "starterCode": "<style>\n  .auto-grid { display: grid; grid-template-columns: repeat(___, minmax(160px, 1fr)); gap: 12px; }\n  .item { padding: 12px; background: #1e2430; color: #fff; }\n</style>\n<div class=\"auto-grid\"><div class=\"item\">1</div><div class=\"item\">2</div><div class=\"item\">3</div></div>\n",
    "solutionCode": "<style>\n  .auto-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }\n  .item { padding: 12px; background: #1e2430; color: #fff; }\n</style>\n<div class=\"auto-grid\"><div class=\"item\">1</div><div class=\"item\">2</div><div class=\"item\">3</div></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.auto-grid > div.item",
          "minCount": 3,
          "description": "카드 3개"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "auto-fit",
          "label": "auto-fit"
        },
        {
          "keyword": "minmax(",
          "label": "minmax()"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "repeat(auto-fit, minmax()) 접근 순서",
        "body": "자동 열 맞춤 키워드는 auto-fit입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `auto-fit` 입니다.",
        "codeExample": "auto-fit"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `auto-fit` 를 적용해 보세요.",
        "codeExample": "auto-fit"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .auto-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }\n  .item { padding: 12px; background: #1e2430; color: #fff; }\n</style>\n<div class=\"auto-grid\"><div class=\"item\">1</div><div class=\"item\">2</div><div class=\"item\">3</div></div>"
      }
    ],
    "sourceRef": "HTML/CSS H3D — repeat(auto-fit, minmax())",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: place-items 중앙 정렬",
      "story": "미디어 쿼리 없는 자동 반응형 Grid (auto-fit · minmax)의 변형 실습입니다.",
      "goal": ".center-g에 display:grid; place-items:center;를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "중앙 OK",
      "starterCode": "<style>.center-g{display:grid;___:center;height:100px;}</style><div class=\"center-g\"><span>OK</span></div>\n",
      "solutionCode": "<style>.center-g{display:grid;place-items:center;height:100px;}</style><div class=\"center-g\"><span>OK</span></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.center-g span",
            "textIncludes": "OK",
            "description": "중앙 OK"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "place-items:center",
            "label": "place-items"
          }
        ]
      }
    }
  },
  {
    "id": "H3-18",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-grid2",
    "sectionTitle": "CSS Grid 심화 (span · areas · auto-fit/minmax · place-items)",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "이름 기반 Grid 레이아웃 (grid-template-areas)",
    "conceptTag": "grid-template-areas · grid-area",
    "story": "레이아웃 설계도처럼 영역에 이름(\"head head\", \"nav main\")을 붙여 직관적으로 배치합니다.",
    "goal": "grid-template-areas와 각 자식의 grid-area(head/nav/main)를 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "header.h · main.m",
    "starterCode": "<style>\n  .page { display: grid; grid-template-areas: \"head head\" \"nav main\"; grid-template-columns: 140px 1fr; gap: 8px; }\n  .h { ___: head; } .n { grid-area: nav; } .m { grid-area: main; }\n</style>\n<div class=\"page\"><header class=\"h\">H</header><nav class=\"n\">N</nav><main class=\"m\">M</main></div>\n",
    "solutionCode": "<style>\n  .page { display: grid; grid-template-areas: \"head head\" \"nav main\"; grid-template-columns: 140px 1fr; gap: 8px; }\n  .h { grid-area: head; } .n { grid-area: nav; } .m { grid-area: main; }\n</style>\n<div class=\"page\"><header class=\"h\">H</header><nav class=\"n\">N</nav><main class=\"m\">M</main></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.page header.h",
          "minCount": 1,
          "description": "header.h"
        },
        {
          "selector": "div.page main.m",
          "minCount": 1,
          "description": "main.m"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "grid-template-areas",
          "label": "grid-template-areas"
        },
        {
          "keyword": "grid-area: head",
          "label": "grid-area"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "grid-template-areas · grid-area 접근 순서",
        "body": "자식 요소를 특정 영역에 매핑하는 속성은 grid-area입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `grid-area` 입니다.",
        "codeExample": "grid-area"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `grid-area` 를 적용해 보세요.",
        "codeExample": "grid-area"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .page { display: grid; grid-template-areas: \"head head\" \"nav main\"; grid-template-columns: 140px 1fr; gap: 8px; }\n  .h { grid-area: head; } .n { grid-area: nav; } .m { grid-area: main; }\n</style>\n<div class=\"page\"><header class=\"h\">H</header><nav class=\"n\">N</nav><main class=\"m\">M</main></div>"
      }
    ],
    "sourceRef": "HTML/CSS H3D — grid-template-areas · grid-area",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 2행 영역 템플릿",
      "story": "이름 기반 Grid 레이아웃 (grid-template-areas)의 변형 실습입니다.",
      "goal": "grid-template-areas: \"top\" \"bot\";을 작성하세요.",
      "providedData": "DOM · CSS 검증 2개",
      "expectedOutput": "top · bot",
      "starterCode": "<style>.p{display:grid;___:\"top\" \"bot\";} .t{grid-area:top;} .b{grid-area:bot;}</style><div class=\"p\"><div class=\"t\">T</div><div class=\"b\">B</div></div>\n",
      "solutionCode": "<style>.p{display:grid;grid-template-areas:\"top\" \"bot\";} .t{grid-area:top;} .b{grid-area:bot;}</style><div class=\"p\"><div class=\"t\">T</div><div class=\"b\">B</div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.p div.t",
            "minCount": 1,
            "description": "top"
          },
          {
            "selector": "div.p div.b",
            "minCount": 1,
            "description": "bot"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "grid-template-areas",
            "label": "grid-template-areas"
          }
        ]
      }
    }
  },
  {
    "id": "H3-19",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-grid2",
    "sectionTitle": "CSS Grid 심화 (span · areas · auto-fit/minmax · place-items)",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "Grid 행·열 개별 간격 (row-gap · column-gap)",
    "conceptTag": "row-gap · column-gap",
    "story": "가로 간격과 세로 간격을 다르게 조절해야 할 때 row-gap과 column-gap을 분리해 지정합니다.",
    "goal": ".g에 display:grid; grid-template-columns: 1fr 1fr; row-gap: 16px; column-gap: 8px;를 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "4셀 그리드",
    "starterCode": "<style>\n  .g { display: grid; grid-template-columns: 1fr 1fr; ___: 16px; column-gap: 8px; }\n</style>\n<div class=\"g\"><div>A</div><div>B</div><div>C</div><div>D</div></div>\n",
    "solutionCode": "<style>\n  .g { display: grid; grid-template-columns: 1fr 1fr; row-gap: 16px; column-gap: 8px; }\n</style>\n<div class=\"g\"><div>A</div><div>B</div><div>C</div><div>D</div></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.g > div",
          "minCount": 4,
          "description": "4셀 그리드"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "row-gap",
          "label": "row-gap"
        },
        {
          "keyword": "column-gap",
          "label": "column-gap"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "row-gap · column-gap 접근 순서",
        "body": "행 사이 세로 간격 속성은 row-gap입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `row-gap` 입니다.",
        "codeExample": "row-gap"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `row-gap` 를 적용해 보세요.",
        "codeExample": "row-gap"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .g { display: grid; grid-template-columns: 1fr 1fr; row-gap: 16px; column-gap: 8px; }\n</style>\n<div class=\"g\"><div>A</div><div>B</div><div>C</div><div>D</div></div>"
      }
    ],
    "sourceRef": "HTML/CSS H3D — row-gap · column-gap",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 비율 열(1fr 2fr)",
      "story": "Grid 행·열 개별 간격 (row-gap · column-gap)의 변형 실습입니다.",
      "goal": "grid-template-columns: 1fr 2fr;를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "2셀",
      "starterCode": "<style>.g{display:grid;grid-template-columns:___;}</style><div class=\"g\"><div>1</div><div>2</div></div>\n",
      "solutionCode": "<style>.g{display:grid;grid-template-columns:1fr 2fr;}</style><div class=\"g\"><div>1</div><div>2</div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.g > div",
            "minCount": 2,
            "description": "2셀"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "1fr 2fr",
            "label": "1fr 2fr"
          }
        ]
      }
    }
  },
  {
    "id": "H3-20",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-grid2",
    "sectionTitle": "CSS Grid 심화 (span · areas · auto-fit/minmax · place-items)",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "H3D 보스: Bento 스타일 비대칭 대시보드 그리드",
    "conceptTag": "Grid span + auto-fit 종합",
    "story": "요즘 대세 Bento 그리드! 대표 지표 카드는 2칸을 차지하고 하단 세부 카드는 1칸씩 배치하세요.",
    "goal": ".bento(display:grid; grid-template-columns:repeat(3,1fr)) 안에 .hero(grid-column:span 2)와 카드 4개 이상을 구성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "Bento 타일 5개 · 강조 hero 타일",
    "starterCode": "<style>\n  .bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n  .tile { padding: 14px; background: #1e2430; color: #fff; border-radius: 10px; }\n  .hero { grid-column: ___ 2; background: #312e81; }\n</style>\n<section class=\"bento\"><div class=\"tile hero\">총 700문제</div><div class=\"tile\">Python</div><div class=\"tile\">SQL</div><div class=\"tile\">HTML</div><div class=\"tile\">JS</div></section>\n",
    "solutionCode": "<style>\n  .bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n  .tile { padding: 14px; background: #1e2430; color: #fff; border-radius: 10px; }\n  .hero { grid-column: span 2; background: #312e81; }\n</style>\n<section class=\"bento\"><div class=\"tile hero\">총 700문제</div><div class=\"tile\">Python</div><div class=\"tile\">SQL</div><div class=\"tile\">HTML</div><div class=\"tile\">JS</div></section>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "section.bento > div.tile",
          "minCount": 5,
          "description": "Bento 타일 5개"
        },
        {
          "selector": "div.tile.hero",
          "textIncludes": "700",
          "description": "강조 hero 타일"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "grid-column: span 2",
          "label": "grid-column: span 2"
        },
        {
          "keyword": "repeat(3, 1fr)",
          "label": "3열 Grid"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Grid span + auto-fit 종합 접근 순서",
        "body": "2칸 확장 키워드는 span입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `span` 입니다.",
        "codeExample": "span"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `span` 를 적용해 보세요.",
        "codeExample": "span"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n  .tile { padding: 14px; background: #1e2430; color: #fff; border-radius: 10px; }\n  .hero { grid-column: span 2; background: #312e81; }\n</style>\n<section class=\"bento\"><div class=\"tile hero\">총 700문제</div><div class=\"tile\">Python</div><div class=\"tile\">SQL</div><div class=\"tile\">HTML</div><div class=\"tile\">JS</div></section>"
      }
    ],
    "sourceRef": "HTML/CSS H3D — Grid span + auto-fit 종합",
    "verified": true,
    "baseXp": 100,
    "baseCoins": 100,
    "variant": {
      "titleSuffix": "변형: 2x2 타일 대시보드",
      "story": "H3D 보스: Bento 스타일 비대칭 대시보드 그리드의 변형 실습입니다.",
      "goal": "repeat(2, 1fr)로 .tile 4개를 배치하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "타일 4개",
      "starterCode": "<style>.b{display:grid;grid-template-columns:___(2,1fr);gap:8px;}</style><div class=\"b\"><div class=\"tile\">1</div><div class=\"tile\">2</div><div class=\"tile\">3</div><div class=\"tile\">4</div></div>\n",
      "solutionCode": "<style>.b{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;}</style><div class=\"b\"><div class=\"tile\">1</div><div class=\"tile\">2</div><div class=\"tile\">3</div><div class=\"tile\">4</div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.b > div.tile",
            "minCount": 4,
            "description": "타일 4개"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "repeat(2,1fr)",
            "label": "repeat(2,1fr)"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "H3D 마크업 수호자",
      "title": "HTML/CSS H3D 보스",
      "maxHp": 185,
      "introLine": "Grid span + auto-fit 종합 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H3-21",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-motion",
    "sectionTitle": "@keyframes · 그라데이션 · z-index · ARIA & 중급 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "CSS 키프레임 애니메이션 (@keyframes · animation)",
    "conceptTag": "@keyframes · animation",
    "story": "보물 상자가 살짝 둥실거리는 연속 애니메이션을 @keyframes로 정의합니다.",
    "goal": "@keyframes float 규칙을 만들고 .chest에 animation: float 2s ease-in-out infinite;를 적용하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "div.chest",
    "starterCode": "<style>\n  ___ float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }\n  .chest { display: inline-block; animation: float 2s ease-in-out infinite; }\n</style>\n<div class=\"chest\">보물상자</div>\n",
    "solutionCode": "<style>\n  @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }\n  .chest { display: inline-block; animation: float 2s ease-in-out infinite; }\n</style>\n<div class=\"chest\">보물상자</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.chest",
          "textIncludes": "보물상자",
          "description": "div.chest"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "@keyframes",
          "label": "@keyframes"
        },
        {
          "keyword": "animation:",
          "label": "animation"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "@keyframes · animation 접근 순서",
        "body": "애니메이션 단계를 정의하는 규칙은 @keyframes입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `@keyframes` 입니다.",
        "codeExample": "@keyframes"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `@keyframes` 를 적용해 보세요.",
        "codeExample": "@keyframes"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }\n  .chest { display: inline-block; animation: float 2s ease-in-out infinite; }\n</style>\n<div class=\"chest\">보물상자</div>"
      }
    ],
    "sourceRef": "HTML/CSS H3E — @keyframes · animation",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 회전 스피너",
      "story": "CSS 키프레임 애니메이션 (@keyframes · animation)의 변형 실습입니다.",
      "goal": "@keyframes spin으로 360도 회전 animation을 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "스피너",
      "starterCode": "<style>___ spin{to{transform:rotate(360deg);}} .sp{animation:spin 1s linear infinite;}</style><div class=\"sp\">◎</div>\n",
      "solutionCode": "<style>@keyframes spin{to{transform:rotate(360deg);}} .sp{animation:spin 1s linear infinite;}</style><div class=\"sp\">◎</div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.sp",
            "minCount": 1,
            "description": "스피너"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "@keyframes",
            "label": "@keyframes"
          }
        ]
      }
    }
  },
  {
    "id": "H3-22",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-motion",
    "sectionTitle": "@keyframes · 그라데이션 · z-index · ARIA & 중급 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "선형 그라데이션 배너 (linear-gradient)",
    "conceptTag": "linear-gradient()",
    "story": "단색 대신 linear-gradient(135deg, 색1, 색2)로 고급스러운 RPG 등급 배너를 만듭니다.",
    "goal": ".legend-banner에 background: linear-gradient(135deg, #f59e0b, #ef4444)를 적용하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "그라데이션 배너",
    "starterCode": "<style>\n  .legend-banner { padding: 14px; color: #fff; border-radius: 8px; background: ___(135deg, #f59e0b, #ef4444); }\n</style>\n<div class=\"legend-banner\">전설 등급 배너</div>\n",
    "solutionCode": "<style>\n  .legend-banner { padding: 14px; color: #fff; border-radius: 8px; background: linear-gradient(135deg, #f59e0b, #ef4444); }\n</style>\n<div class=\"legend-banner\">전설 등급 배너</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.legend-banner",
          "textIncludes": "전설",
          "description": "그라데이션 배너"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "linear-gradient",
          "label": "linear-gradient"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "linear-gradient() 접근 순서",
        "body": "선형 그라데이션 CSS 함수는 linear-gradient입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `linear-gradient` 입니다.",
        "codeExample": "linear-gradient"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `linear-gradient` 를 적용해 보세요.",
        "codeExample": "linear-gradient"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .legend-banner { padding: 14px; color: #fff; border-radius: 8px; background: linear-gradient(135deg, #f59e0b, #ef4444); }\n</style>\n<div class=\"legend-banner\">전설 등급 배너</div>"
      }
    ],
    "sourceRef": "HTML/CSS H3E — linear-gradient()",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 원형 그라데이션 (radial-gradient)",
      "story": "선형 그라데이션 배너 (linear-gradient)의 변형 실습입니다.",
      "goal": "radial-gradient를 적용한 .aura를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "div.aura",
      "starterCode": "<style>.aura{padding:16px;background:___(circle,#f59e0b,#111);color:#fff;}</style><div class=\"aura\">오라</div>\n",
      "solutionCode": "<style>.aura{padding:16px;background:radial-gradient(circle,#f59e0b,#111);color:#fff;}</style><div class=\"aura\">오라</div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.aura",
            "textIncludes": "오라",
            "description": "div.aura"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "radial-gradient",
            "label": "radial-gradient"
          }
        ]
      }
    }
  },
  {
    "id": "H3-23",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-motion",
    "sectionTitle": "@keyframes · 그라데이션 · z-index · ARIA & 중급 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "레이어 겹침 우선순위 (z-index)",
    "conceptTag": "position · z-index",
    "story": "모달 오버레이가 배경이나 헤더 위로 확실히 올라오게 하려면 position과 함께 z-index를 지정합니다.",
    "goal": ".overlay에 position: fixed; inset: 0; z-index: 50;을 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "overlay 레이어",
    "starterCode": "<style>\n  .overlay { position: fixed; inset: 0; ___: 50; background: rgba(0,0,0,0.6); }\n</style>\n<div class=\"overlay\">모달 배경</div>\n",
    "solutionCode": "<style>\n  .overlay { position: fixed; inset: 0; z-index: 50; background: rgba(0,0,0,0.6); }\n</style>\n<div class=\"overlay\">모달 배경</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.overlay",
          "textIncludes": "모달",
          "description": "overlay 레이어"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "z-index: 50",
          "label": "z-index"
        },
        {
          "keyword": "position: fixed",
          "label": "position: fixed"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "position · z-index 접근 순서",
        "body": "쌓임 순서(앞뒤 우선순위) 속성은 z-index입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `z-index` 입니다.",
        "codeExample": "z-index"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `z-index` 를 적용해 보세요.",
        "codeExample": "z-index"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .overlay { position: fixed; inset: 0; z-index: 50; background: rgba(0,0,0,0.6); }\n</style>\n<div class=\"overlay\">모달 배경</div>"
      }
    ],
    "sourceRef": "HTML/CSS H3E — position · z-index",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 상단 z-index 헤더",
      "story": "레이어 겹침 우선순위 (z-index)의 변형 실습입니다.",
      "goal": "position: sticky; z-index: 10; 헤더를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "header.hd",
      "starterCode": "<style>.hd{position:sticky;top:0;___:10;}</style><header class=\"hd\">헤더</header>\n",
      "solutionCode": "<style>.hd{position:sticky;top:0;z-index:10;}</style><header class=\"hd\">헤더</header>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "header.hd",
            "minCount": 1,
            "description": "header.hd"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "z-index:10",
            "label": "z-index"
          }
        ]
      }
    }
  },
  {
    "id": "H3-24",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-motion",
    "sectionTitle": "@keyframes · 그라데이션 · z-index · ARIA & 중급 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "접근성 토글 상태 (aria-expanded · aria-controls)",
    "conceptTag": "aria-expanded · aria-controls",
    "story": "아코디언이나 드롭다운 버튼에는 현재 열려 있는지(aria-expanded)와 제어 대상 ID(aria-controls)를 명시합니다.",
    "goal": "aria-expanded='true'와 aria-controls='hint-box'를 가진 <button> 및 <div id='hint-box'>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (3개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "aria-expanded='true' · aria-controls 연결 · 대상 hint-box",
    "starterCode": "<button type=\"button\" ___=\"true\" aria-controls=\"hint-box\">힌트 닫기</button>\n<div id=\"hint-box\">1단계 힌트 내용</div>\n",
    "solutionCode": "<button type=\"button\" aria-expanded=\"true\" aria-controls=\"hint-box\">힌트 닫기</button>\n<div id=\"hint-box\">1단계 힌트 내용</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "button",
          "attrName": "aria-expanded",
          "attrValue": "true",
          "description": "aria-expanded='true'"
        },
        {
          "selector": "button",
          "attrName": "aria-controls",
          "attrValue": "hint-box",
          "description": "aria-controls 연결"
        },
        {
          "selector": "div#hint-box",
          "minCount": 1,
          "description": "대상 hint-box"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "aria-expanded · aria-controls 접근 순서",
        "body": "펼침 상태를 알리는 ARIA 속성은 aria-expanded입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `aria-expanded` 입니다.",
        "codeExample": "aria-expanded"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `aria-expanded` 를 적용해 보세요.",
        "codeExample": "aria-expanded"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<button type=\"button\" aria-expanded=\"true\" aria-controls=\"hint-box\">힌트 닫기</button>\n<div id=\"hint-box\">1단계 힌트 내용</div>"
      }
    ],
    "sourceRef": "HTML/CSS H3E — aria-expanded · aria-controls",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 숨김 장식 아이콘 (aria-hidden)",
      "story": "접근성 토글 상태 (aria-expanded · aria-controls)의 변형 실습입니다.",
      "goal": "aria-hidden='true'인 장식 <span>★</span>을 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "aria-hidden='true'",
      "starterCode": "<button><span ___=\"true\">★</span> 즐겨찾기</button>\n",
      "solutionCode": "<button><span aria-hidden=\"true\">★</span> 즐겨찾기</button>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "span",
            "attrName": "aria-hidden",
            "attrValue": "true",
            "description": "aria-hidden='true'"
          }
        ]
      }
    }
  },
  {
    "id": "H3-25",
    "version": "5.1.0",
    "subject": "html",
    "stage": 3,
    "sectionId": "html-3-motion",
    "sectionTitle": "@keyframes · 그라데이션 · z-index · ARIA & 중급 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "HTML/CSS 중급 최종 보스: 반응형 그라데이션 영웅 배너 + Bento 카드",
    "conceptTag": "중급 레이아웃·모션·접근성 총정리",
    "story": "HTML/CSS 중급 최종 보스! 그라데이션 헤더, 자동 반응형 Grid, @keyframes 뱃지, 접근성 버튼까지 완벽히 조립하세요!",
    "goal": "@keyframes, linear-gradient, repeat(auto-fit, minmax(140px, 1fr)), aria-label 버튼이 모두 포함된 배너 대시보드를 완성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (3개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "애니메이션 배지 · 반응형 카드 3개 · 접근성 버튼",
    "starterCode": "<style>\n  @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.7;} }\n  .hero { padding: 16px; border-radius: 12px; background: linear-gradient(135deg, #1e1b4b, #312e81); color: #fff; }\n  .cards { display: grid; grid-template-columns: repeat(___, minmax(140px, 1fr)); gap: 10px; margin-top: 12px; }\n  .badge { animation: pulse 2s infinite; color: #fbbf24; }\n</style>\n<section class=\"hero\">\n  <span class=\"badge\">LIVE v5.1</span>\n  <h2>PyRPG 학습 센터</h2>\n  <div class=\"cards\"><div>Python</div><div>SQL</div><div>HTML</div></div>\n  <button type=\"button\" aria-label=\"학습 시작\">시작</button>\n</section>\n",
    "solutionCode": "<style>\n  @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.7;} }\n  .hero { padding: 16px; border-radius: 12px; background: linear-gradient(135deg, #1e1b4b, #312e81); color: #fff; }\n  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; margin-top: 12px; }\n  .badge { animation: pulse 2s infinite; color: #fbbf24; }\n</style>\n<section class=\"hero\">\n  <span class=\"badge\">LIVE v5.1</span>\n  <h2>PyRPG 학습 센터</h2>\n  <div class=\"cards\"><div>Python</div><div>SQL</div><div>HTML</div></div>\n  <button type=\"button\" aria-label=\"학습 시작\">시작</button>\n</section>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "section.hero span.badge",
          "textIncludes": "LIVE",
          "description": "애니메이션 배지"
        },
        {
          "selector": "div.cards > div",
          "minCount": 3,
          "description": "반응형 카드 3개"
        },
        {
          "selector": "section.hero button",
          "attrName": "aria-label",
          "description": "접근성 버튼"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "@keyframes",
          "label": "@keyframes"
        },
        {
          "keyword": "linear-gradient",
          "label": "linear-gradient"
        },
        {
          "keyword": "auto-fit",
          "label": "auto-fit"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "중급 레이아웃·모션·접근성 총정리 접근 순서",
        "body": "자동 반응형 그리드 키워드 auto-fit을 채우세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `auto-fit` 입니다.",
        "codeExample": "auto-fit"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `auto-fit` 를 적용해 보세요.",
        "codeExample": "auto-fit"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.7;} }\n  .hero { padding: 16px; border-radius: 12px; background: linear-gradient(135deg, #1e1b4b, #312e81); color: #fff; }\n  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; margin-top: 12px; }\n  .badge { animation: pulse 2s infinite; color: #fbbf24; }\n</style>\n<section class=\"hero\">\n  <span class=\"badge\">LIVE v5.1</span>\n  <h2>PyRPG 학습 센터</h2>\n  <div class=\"cards\"><div>Python</div><div>SQL</div><div>HTML</div></div>\n  <button type=\"button\" aria-label=\"학습 시작\">시작</button>\n</section>"
      }
    ],
    "sourceRef": "HTML/CSS H3E — 중급 레이아웃·모션·접근성 총정리",
    "verified": true,
    "baseXp": 210,
    "baseCoins": 210,
    "variant": {
      "titleSuffix": "변형: 반응형 Flex 배너",
      "story": "HTML/CSS 중급 최종 보스: 반응형 그라데이션 영웅 배너 + Bento 카드의 변형 실습입니다.",
      "goal": "@media와 linear-gradient를 갖춘 .banner를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "배너 2열",
      "starterCode": "<style>.banner{display:flex;background:___(90deg,#1e293b,#334155);color:#fff;} @media(max-width:600px){.banner{flex-direction:column;}}</style><div class=\"banner\"><div>좌</div><div>우</div></div>\n",
      "solutionCode": "<style>.banner{display:flex;background:linear-gradient(90deg,#1e293b,#334155);color:#fff;} @media(max-width:600px){.banner{flex-direction:column;}}</style><div class=\"banner\"><div>좌</div><div>우</div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.banner > div",
            "minCount": 2,
            "description": "배너 2열"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "linear-gradient",
            "label": "linear-gradient"
          },
          {
            "keyword": "@media",
            "label": "@media"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "HTML/CSS 3스테이지 최종 보스",
      "title": "HTML/CSS 3스테이지 최종 보스",
      "maxHp": 310,
      "introLine": "중급 레이아웃·모션·접근성 총정리 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H4-1",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-cssfn",
    "sectionTitle": "고급 CSS 함수 (calc · clamp · aspect-ratio · object-fit)",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "calc() + CSS 변수(--sidebar-w) + Flexbox 대시보드 레이아웃",
    "conceptTag": "calc() · var() · Flexbox Shell",
    "story": "사이드바 폭을 CSS 변수(--sidebar-w)로 선언하고, 본문 영역 너비를 calc(100% - var(--sidebar-w))로 동적 연동하는 실무 대시보드 쉘을 구성합니다.",
    "goal": ":root { --sidebar-w: 220px; }와 .shell(display:flex) 안에 .side(width: var(--sidebar-w)) 및 .content(width: calc(100% - var(--sidebar-w)))를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "사이드바 · 동적 계산 본문",
    "starterCode": "<style>\n  :root { --sidebar-w: 220px; }\n  .shell { display: flex; min-height: 200px; }\n  .side { width: var(--sidebar-w); background: #0f172a; color: #fff; padding: 12px; }\n  .content { width: ___(100% - var(--sidebar-w)); background: #1e293b; color: #fff; padding: 12px; }\n</style>\n<div class=\"shell\"><aside class=\"side\">메뉴</aside><main class=\"content\">본문 영역</main></div>\n",
    "solutionCode": "<style>\n  :root { --sidebar-w: 220px; }\n  .shell { display: flex; min-height: 200px; }\n  .side { width: var(--sidebar-w); background: #0f172a; color: #fff; padding: 12px; }\n  .content { width: calc(100% - var(--sidebar-w)); background: #1e293b; color: #fff; padding: 12px; }\n</style>\n<div class=\"shell\"><aside class=\"side\">메뉴</aside><main class=\"content\">본문 영역</main></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.shell aside.side",
          "textIncludes": "메뉴",
          "description": "사이드바"
        },
        {
          "selector": "div.shell main.content",
          "textIncludes": "본문",
          "description": "동적 계산 본문"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "--sidebar-w",
          "label": "CSS 변수 --sidebar-w"
        },
        {
          "keyword": "calc(100% - var(--sidebar-w))",
          "label": "calc()+var() 연동"
        },
        {
          "keyword": "display: flex",
          "label": "Flex 쉘"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "calc() · var() · Flexbox Shell 접근 순서",
        "body": "CSS 변수 var(--sidebar-w)를 calc() 안에서 100%에서 빼면 사이드바 폭 변경 시 본문 너비가 자동 동기화됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `calc` 입니다.",
        "codeExample": "calc"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `calc` 를 적용해 보세요.",
        "codeExample": "calc"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  :root { --sidebar-w: 220px; }\n  .shell { display: flex; min-height: 200px; }\n  .side { width: var(--sidebar-w); background: #0f172a; color: #fff; padding: 12px; }\n  .content { width: calc(100% - var(--sidebar-w)); background: #1e293b; color: #fff; padding: 12px; }\n</style>\n<div class=\"shell\"><aside class=\"side\">메뉴</aside><main class=\"content\">본문 영역</main></div>"
      }
    ],
    "sourceRef": "HTML/CSS H4A — calc() · var() · Flexbox Shell",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: min() + CSS 변수 반응형 컨테이너",
      "story": "calc() + CSS 변수(--sidebar-w) + Flexbox 대시보드 레이아웃의 변형 실습입니다.",
      "goal": "--max-w: 640px 변수와 width: min(92%, var(--max-w));를 적용하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "main.box",
      "starterCode": "<style>:root{--max-w:640px;} .box{width:___(92%, var(--max-w));margin:0 auto;}</style><main class=\"box\">컨테이너</main>\n",
      "solutionCode": "<style>:root{--max-w:640px;} .box{width:min(92%, var(--max-w));margin:0 auto;}</style><main class=\"box\">컨테이너</main>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "main.box",
            "minCount": 1,
            "description": "main.box"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "min(92%, var(--max-w))",
            "label": "min()+var()"
          }
        ]
      }
    }
  },
  {
    "id": "H4-2",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-cssfn",
    "sectionTitle": "고급 CSS 함수 (calc · clamp · aspect-ratio · object-fit)",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "유동 타이포그래피 (clamp())",
    "conceptTag": "clamp(min, ideal, max)",
    "story": "화면 너비에 따라 글자 크기가 부드럽게 커지되 최소·최대 한계를 넘지 않게 clamp()로 제어합니다.",
    "goal": ".hero-title에 font-size: clamp(1.25rem, 3vw, 2.5rem);를 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "유동 제목",
    "starterCode": "<style>\n  .hero-title { font-size: ___(1.25rem, 3vw, 2.5rem); font-weight: 800; }\n</style>\n<h1 class=\"hero-title\">PyRPG v5.1</h1>\n",
    "solutionCode": "<style>\n  .hero-title { font-size: clamp(1.25rem, 3vw, 2.5rem); font-weight: 800; }\n</style>\n<h1 class=\"hero-title\">PyRPG v5.1</h1>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "h1.hero-title",
          "textIncludes": "PyRPG",
          "description": "유동 제목"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "clamp(",
          "label": "clamp()"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "clamp(min, ideal, max) 접근 순서",
        "body": "최솟값·권장값·최댓값을 한 번에 지정하는 함수는 clamp()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `clamp` 입니다.",
        "codeExample": "clamp"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `clamp` 를 적용해 보세요.",
        "codeExample": "clamp"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .hero-title { font-size: clamp(1.25rem, 3vw, 2.5rem); font-weight: 800; }\n</style>\n<h1 class=\"hero-title\">PyRPG v5.1</h1>"
      }
    ],
    "sourceRef": "HTML/CSS H4A — clamp(min, ideal, max)",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 유동 패딩 clamp",
      "story": "유동 타이포그래피 (clamp())의 변형 실습입니다.",
      "goal": "padding: clamp(12px, 2vw, 28px);를 적용하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "section.pad",
      "starterCode": "<style>.pad{padding:___(12px, 2vw, 28px);}</style><section class=\"pad\">내용</section>\n",
      "solutionCode": "<style>.pad{padding:clamp(12px, 2vw, 28px);}</style><section class=\"pad\">내용</section>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "section.pad",
            "minCount": 1,
            "description": "section.pad"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "clamp(",
            "label": "clamp()"
          }
        ]
      }
    }
  },
  {
    "id": "H4-3",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-cssfn",
    "sectionTitle": "고급 CSS 함수 (calc · clamp · aspect-ratio · object-fit)",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "aspect-ratio 16:9 + object-fit + 절대위치 오버레이 캡션 카드",
    "conceptTag": "aspect-ratio · object-fit · position Overlay",
    "story": "레이아웃 시프트(CLS)를 막는 16:9 고정 비율 컨테이너 안에 꽉 채운 이미지와 그라데이션 하단 오버레이 캡션을 결합합니다.",
    "goal": ".vid-card(position:relative; aspect-ratio: 16 / 9; overflow:hidden) 안에 img(object-fit:cover)와 하단 절대위치 figcaption 오버레이를 완성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "16:9 이미지 · 하단 오버레이 캡션",
    "starterCode": "<style>\n  .vid-card { position: relative; max-width: 360px; ___: 16 / 9; overflow: hidden; border-radius: 10px; }\n  .vid-card img { width: 100%; height: 100%; object-fit: cover; display: block; }\n  .vid-card figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 10px; background: linear-gradient(transparent, rgba(0,0,0,0.85)); color: #fff; }\n</style>\n<figure class=\"vid-card\"><img src=\"/bg.png\" alt=\"던전 공략\"><figcaption>16:9 오버레이 캡션</figcaption></figure>\n",
    "solutionCode": "<style>\n  .vid-card { position: relative; max-width: 360px; aspect-ratio: 16 / 9; overflow: hidden; border-radius: 10px; }\n  .vid-card img { width: 100%; height: 100%; object-fit: cover; display: block; }\n  .vid-card figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 10px; background: linear-gradient(transparent, rgba(0,0,0,0.85)); color: #fff; }\n</style>\n<figure class=\"vid-card\"><img src=\"/bg.png\" alt=\"던전 공략\"><figcaption>16:9 오버레이 캡션</figcaption></figure>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "figure.vid-card img",
          "attrName": "alt",
          "description": "16:9 이미지"
        },
        {
          "selector": "figure.vid-card figcaption",
          "textIncludes": "오버레이",
          "description": "하단 오버레이 캡션"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "aspect-ratio: 16 / 9",
          "label": "aspect-ratio 16/9"
        },
        {
          "keyword": "object-fit: cover",
          "label": "object-fit: cover"
        },
        {
          "keyword": "position: absolute",
          "label": "오버레이 position"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "aspect-ratio · object-fit · position Overlay 접근 순서",
        "body": "컨테이너의 가로세로 비율을 고정하는 속성은 aspect-ratio입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `aspect-ratio` 입니다.",
        "codeExample": "aspect-ratio"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `aspect-ratio` 를 적용해 보세요.",
        "codeExample": "aspect-ratio"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .vid-card { position: relative; max-width: 360px; aspect-ratio: 16 / 9; overflow: hidden; border-radius: 10px; }\n  .vid-card img { width: 100%; height: 100%; object-fit: cover; display: block; }\n  .vid-card figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 10px; background: linear-gradient(transparent, rgba(0,0,0,0.85)); color: #fff; }\n</style>\n<figure class=\"vid-card\"><img src=\"/bg.png\" alt=\"던전 공략\"><figcaption>16:9 오버레이 캡션</figcaption></figure>"
      }
    ],
    "sourceRef": "HTML/CSS H4A — aspect-ratio · object-fit · position Overlay",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 1:1 정사각형 원형 아바타 + 배지",
      "story": "aspect-ratio 16:9 + object-fit + 절대위치 오버레이 캡션 카드의 변형 실습입니다.",
      "goal": "aspect-ratio: 1 / 1; border-radius: 50%; object-fit: cover;를 적용하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "정사각형 아바타",
      "starterCode": "<style>.av{width:64px;___:1 / 1;border-radius:50%;object-fit:cover;}</style><img class=\"av\" src=\"/hero.png\" alt=\"아바타\">\n",
      "solutionCode": "<style>.av{width:64px;aspect-ratio:1 / 1;border-radius:50%;object-fit:cover;}</style><img class=\"av\" src=\"/hero.png\" alt=\"아바타\">",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "img.av",
            "attrName": "alt",
            "description": "정사각형 아바타"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "aspect-ratio",
            "label": "aspect-ratio"
          },
          {
            "keyword": "object-fit:cover",
            "label": "object-fit:cover"
          }
        ]
      }
    }
  },
  {
    "id": "H4-4",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-cssfn",
    "sectionTitle": "고급 CSS 함수 (calc · clamp · aspect-ratio · object-fit)",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "반응형 <picture> 아트 디렉션 + object-fit 히어로 배너",
    "conceptTag": "<picture> · <source media> · object-fit",
    "story": "화면 폭에 따라 데스크톱/모바일용 별도 이미지를 내려주는 <picture>+<source> 아트 디렉션과 object-fit: cover, aspect-ratio를 결합합니다.",
    "goal": "<picture class='hero-pic'> 안에 media='(min-width: 768px)' <source>와 fallback <img>를 넣고, .hero-pic img에 aspect-ratio: 21 / 9; object-fit: cover;를 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "반응형 source media · fallback img",
    "starterCode": "<style>\n  .hero-pic img { width: 100%; aspect-ratio: 21 / 9; ___: cover; object-position: center; border-radius: 10px; display: block; }\n</style>\n<picture class=\"hero-pic\">\n  <source media=\"(min-width: 768px)\" srcset=\"/hero-lg.webp\">\n  <img src=\"/hero-sm.webp\" alt=\"반응형 히어로\">\n</picture>\n",
    "solutionCode": "<style>\n  .hero-pic img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; object-position: center; border-radius: 10px; display: block; }\n</style>\n<picture class=\"hero-pic\">\n  <source media=\"(min-width: 768px)\" srcset=\"/hero-lg.webp\">\n  <img src=\"/hero-sm.webp\" alt=\"반응형 히어로\">\n</picture>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "picture.hero-pic source",
          "attrName": "media",
          "description": "반응형 source media"
        },
        {
          "selector": "picture.hero-pic img",
          "attrName": "alt",
          "attrValue": "반응형 히어로",
          "description": "fallback img"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "object-fit: cover",
          "label": "object-fit: cover"
        },
        {
          "keyword": "aspect-ratio",
          "label": "aspect-ratio"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "<picture> · <source media> · object-fit 접근 순서",
        "body": "이미지를 비율 왜곡 없이 꽉 채워 자르는 속성은 object-fit: cover입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `object-fit` 입니다.",
        "codeExample": "object-fit"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `object-fit` 를 적용해 보세요.",
        "codeExample": "object-fit"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .hero-pic img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; object-position: center; border-radius: 10px; display: block; }\n</style>\n<picture class=\"hero-pic\">\n  <source media=\"(min-width: 768px)\" srcset=\"/hero-lg.webp\">\n  <img src=\"/hero-sm.webp\" alt=\"반응형 히어로\">\n</picture>"
      }
    ],
    "sourceRef": "HTML/CSS H4A — <picture> · <source media> · object-fit",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 도트 아트 픽셀 선명 크롭",
      "story": "반응형 <picture> 아트 디렉션 + object-fit 히어로 배너의 변형 실습입니다.",
      "goal": "image-rendering: pixelated; object-fit: contain;을 함께 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "도트 img",
      "starterCode": "<style>.px{width:96px;height:96px;___:pixelated;object-fit:contain;}</style><img class=\"px\" src=\"/hero.png\" alt=\"도트\">\n",
      "solutionCode": "<style>.px{width:96px;height:96px;image-rendering:pixelated;object-fit:contain;}</style><img class=\"px\" src=\"/hero.png\" alt=\"도트\">",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "img.px",
            "minCount": 1,
            "description": "도트 img"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "image-rendering",
            "label": "image-rendering"
          },
          {
            "keyword": "object-fit:contain",
            "label": "object-fit:contain"
          }
        ]
      }
    }
  },
  {
    "id": "H4-5",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-cssfn",
    "sectionTitle": "고급 CSS 함수 (calc · clamp · aspect-ratio · object-fit)",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "H4A 보스: CSS 함수 종합 미디어 카드",
    "conceptTag": "calc · clamp · aspect-ratio · object-fit",
    "story": "CSS 현대 함수 4총사(calc, clamp, aspect-ratio, object-fit)를 하나의 미디어 카드에 결합하세요!",
    "goal": ".media-card(width: calc(100% - 16px)), .media-card img(aspect-ratio: 16 / 9; object-fit: cover), h3(clamp)를 완성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "카드 이미지 · 유동 제목",
    "starterCode": "<style>\n  .media-card { width: calc(100% - 16px); max-width: 360px; background: #1e2430; color: #fff; border-radius: 10px; overflow: hidden; }\n  .media-card img { width: 100%; aspect-ratio: 16 / 9; ___: cover; display: block; }\n  .media-card h3 { font-size: clamp(1rem, 2.5vw, 1.4rem); padding: 12px; margin: 0; }\n</style>\n<article class=\"media-card\"><img src=\"/bg.png\" alt=\"스테이지\"><h3>고급 던전</h3></article>\n",
    "solutionCode": "<style>\n  .media-card { width: calc(100% - 16px); max-width: 360px; background: #1e2430; color: #fff; border-radius: 10px; overflow: hidden; }\n  .media-card img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; }\n  .media-card h3 { font-size: clamp(1rem, 2.5vw, 1.4rem); padding: 12px; margin: 0; }\n</style>\n<article class=\"media-card\"><img src=\"/bg.png\" alt=\"스테이지\"><h3>고급 던전</h3></article>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "article.media-card img",
          "attrName": "alt",
          "description": "카드 이미지"
        },
        {
          "selector": "article.media-card h3",
          "textIncludes": "던전",
          "description": "유동 제목"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "calc(",
          "label": "calc()"
        },
        {
          "keyword": "aspect-ratio",
          "label": "aspect-ratio"
        },
        {
          "keyword": "object-fit: cover",
          "label": "object-fit: cover"
        },
        {
          "keyword": "clamp(",
          "label": "clamp()"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "calc · clamp · aspect-ratio · object-fit 접근 순서",
        "body": "이미지 비율 유지 크롭 속성은 object-fit입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `object-fit` 입니다.",
        "codeExample": "object-fit"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `object-fit` 를 적용해 보세요.",
        "codeExample": "object-fit"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .media-card { width: calc(100% - 16px); max-width: 360px; background: #1e2430; color: #fff; border-radius: 10px; overflow: hidden; }\n  .media-card img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; }\n  .media-card h3 { font-size: clamp(1rem, 2.5vw, 1.4rem); padding: 12px; margin: 0; }\n</style>\n<article class=\"media-card\"><img src=\"/bg.png\" alt=\"스테이지\"><h3>고급 던전</h3></article>"
      }
    ],
    "sourceRef": "HTML/CSS H4A — calc · clamp · aspect-ratio · object-fit",
    "verified": true,
    "baseXp": 100,
    "baseCoins": 100,
    "variant": {
      "titleSuffix": "변형: min()+aspect-ratio 배너",
      "story": "H4A 보스: CSS 함수 종합 미디어 카드의 변형 실습입니다.",
      "goal": "width: min(100%, 400px); aspect-ratio: 2 / 1; 배너를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "배너",
      "starterCode": "<style>.bn{width:min(100%,400px);___:2 / 1;background:#1e293b;color:#fff;}</style><div class=\"bn\">배너</div>\n",
      "solutionCode": "<style>.bn{width:min(100%,400px);aspect-ratio:2 / 1;background:#1e293b;color:#fff;}</style><div class=\"bn\">배너</div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.bn",
            "textIncludes": "배너",
            "description": "배너"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "min(",
            "label": "min()"
          },
          {
            "keyword": "aspect-ratio",
            "label": "aspect-ratio"
          }
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "H4A 마크업 수호자",
      "title": "HTML/CSS H4A 보스",
      "maxHp": 185,
      "introLine": "calc · clamp · aspect-ratio · object-fit 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H4-6",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-modern",
    "sectionTitle": "모던 CSS 선택자 (:not · :focus-within · :has · backdrop-filter)",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": ":not(:disabled) + :focus-visible + CSS 변수 버튼 시스템",
    "conceptTag": ":not(:disabled) · :focus-visible · var()",
    "story": "실무 디자인 시스템 버튼은 비활성(:disabled) 호버를 차단하고 키보드 전용 포커스 링(:focus-visible)과 테마 변수(--accent)를 함께 제어합니다.",
    "goal": ":root { --accent: #3b82f6; }, .btn:not(:disabled):hover, .btn:focus-visible 규칙을 갖춘 버튼 그룹(활성 1개, disabled 1개)을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "버튼 그룹 2개 · disabled 버튼",
    "starterCode": "<style>\n  :root { --accent: #3b82f6; }\n  .btn-group { display: flex; gap: 8px; }\n  .btn { padding: 8px 14px; border-radius: 6px; border: 1px solid #475569; }\n  .btn:___(:disabled):hover { background: var(--accent); color: #fff; }\n  .btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n</style>\n<div class=\"btn-group\"><button class=\"btn\">실행</button><button class=\"btn\" disabled>잠김</button></div>\n",
    "solutionCode": "<style>\n  :root { --accent: #3b82f6; }\n  .btn-group { display: flex; gap: 8px; }\n  .btn { padding: 8px 14px; border-radius: 6px; border: 1px solid #475569; }\n  .btn:not(:disabled):hover { background: var(--accent); color: #fff; }\n  .btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n</style>\n<div class=\"btn-group\"><button class=\"btn\">실행</button><button class=\"btn\" disabled>잠김</button></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.btn-group button.btn",
          "minCount": 2,
          "description": "버튼 그룹 2개"
        },
        {
          "selector": "button.btn[disabled]",
          "minCount": 1,
          "description": "disabled 버튼"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": ":not(:disabled):hover",
          "label": ":not(:disabled):hover"
        },
        {
          "keyword": ":focus-visible",
          "label": ":focus-visible"
        },
        {
          "keyword": "var(--accent)",
          "label": "var(--accent)"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": ":not(:disabled) · :focus-visible · var() 접근 순서",
        "body": "비활성 상태(:disabled)를 제외한 버튼만 선택하는 가상 클래스는 :not(:disabled)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `not` 입니다.",
        "codeExample": "not"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `not` 를 적용해 보세요.",
        "codeExample": "not"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  :root { --accent: #3b82f6; }\n  .btn-group { display: flex; gap: 8px; }\n  .btn { padding: 8px 14px; border-radius: 6px; border: 1px solid #475569; }\n  .btn:not(:disabled):hover { background: var(--accent); color: #fff; }\n  .btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n</style>\n<div class=\"btn-group\"><button class=\"btn\">실행</button><button class=\"btn\" disabled>잠김</button></div>"
      }
    ],
    "sourceRef": "HTML/CSS H4B — :not(:disabled) · :focus-visible · var()",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 마지막 항목 제외 구분선 + :hover",
      "story": ":not(:disabled) + :focus-visible + CSS 변수 버튼 시스템의 변형 실습입니다.",
      "goal": ".item:not(:last-child)에 border-bottom과 :hover 강조를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "li 2개",
      "starterCode": "<style>.item:___(:last-child){border-bottom:1px solid #334155;} .item:hover{background:#1e293b;}</style><ul><li class=\"item\">1</li><li class=\"item\">2</li></ul>\n",
      "solutionCode": "<style>.item:not(:last-child){border-bottom:1px solid #334155;} .item:hover{background:#1e293b;}</style><ul><li class=\"item\">1</li><li class=\"item\">2</li></ul>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "li.item",
            "minCount": 2,
            "description": "li 2개"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": ":not(:last-child)",
            "label": ":not(:last-child)"
          }
        ]
      }
    }
  },
  {
    "id": "H4-7",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-modern",
    "sectionTitle": "모던 CSS 선택자 (:not · :focus-within · :has · backdrop-filter)",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "내부 포커스 감지 (:focus-within)",
    "conceptTag": ":focus-within",
    "story": "검색창(<input>)에 포커스가 들어가면 바깥 래퍼(.search-box) 전체 테두리가 빛나게 하는 현대 CSS입니다.",
    "goal": ".search-box:focus-within에 border-color를 지정하고 내부에 <input>과 <button>을 배치하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "내부 input · 내부 button",
    "starterCode": "<style>\n  .search-box { display: flex; border: 2px solid #475569; border-radius: 8px; padding: 4px; }\n  .search-box:___ { border-color: #f59e0b; }\n</style>\n<div class=\"search-box\"><input placeholder=\"문제 검색\"><button>찾기</button></div>\n",
    "solutionCode": "<style>\n  .search-box { display: flex; border: 2px solid #475569; border-radius: 8px; padding: 4px; }\n  .search-box:focus-within { border-color: #f59e0b; }\n</style>\n<div class=\"search-box\"><input placeholder=\"문제 검색\"><button>찾기</button></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.search-box input",
          "minCount": 1,
          "description": "내부 input"
        },
        {
          "selector": "div.search-box button",
          "minCount": 1,
          "description": "내부 button"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": ":focus-within",
          "label": ":focus-within"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": ":focus-within 접근 순서",
        "body": "자손 중 하나라도 포커스될 때 매칭되는 가상 클래스는 :focus-within입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `focus-within` 입니다.",
        "codeExample": "focus-within"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `focus-within` 를 적용해 보세요.",
        "codeExample": "focus-within"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .search-box { display: flex; border: 2px solid #475569; border-radius: 8px; padding: 4px; }\n  .search-box:focus-within { border-color: #f59e0b; }\n</style>\n<div class=\"search-box\"><input placeholder=\"문제 검색\"><button>찾기</button></div>"
      }
    ],
    "sourceRef": "HTML/CSS H4B — :focus-within",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 키보드 전용 포커스 (:focus-visible)",
      "story": "내부 포커스 감지 (:focus-within)의 변형 실습입니다.",
      "goal": "button:focus-visible에 outline을 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "button",
      "starterCode": "<style>button:___ { outline: 3px solid #38bdf8; }</style><button>키보드 버튼</button>\n",
      "solutionCode": "<style>button:focus-visible { outline: 3px solid #38bdf8; }</style><button>키보드 버튼</button>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "button",
            "minCount": 1,
            "description": "button"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": ":focus-visible",
            "label": ":focus-visible"
          }
        ]
      }
    }
  },
  {
    "id": "H4-8",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-modern",
    "sectionTitle": "모던 CSS 선택자 (:not · :focus-within · :has · backdrop-filter)",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "CSS 부모 선택자 (:has())",
    "conceptTag": ":has(input:checked)",
    "story": "체크박스가 체크되면 그 바깥 카드(.todo) 배경색을 JS 없이 순수 CSS로 바꾸는 최신 :has() 선택자입니다!",
    "goal": ".todo:has(input:checked)에 background를 지정하고 <label class='todo'><input type='checkbox' checked>완료</label>을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "todo 체크박스",
    "starterCode": "<style>\n  .todo { display: block; padding: 10px; border: 1px solid #475569; border-radius: 8px; }\n  .todo:___(input:checked) { background: #064e3b; color: #a7f3d0; }\n</style>\n<label class=\"todo\"><input type=\"checkbox\" checked> 퀘스트 완료</label>\n",
    "solutionCode": "<style>\n  .todo { display: block; padding: 10px; border: 1px solid #475569; border-radius: 8px; }\n  .todo:has(input:checked) { background: #064e3b; color: #a7f3d0; }\n</style>\n<label class=\"todo\"><input type=\"checkbox\" checked> 퀘스트 완료</label>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "label.todo input[type='checkbox']",
          "minCount": 1,
          "description": "todo 체크박스"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": ":has(",
          "label": ":has() 부모 선택자"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": ":has(input:checked) 접근 순서",
        "body": "특정 자식을 포함할 때 부모를 선택하는 최신 가상 클래스는 :has()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `has` 입니다.",
        "codeExample": "has"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `has` 를 적용해 보세요.",
        "codeExample": "has"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .todo { display: block; padding: 10px; border: 1px solid #475569; border-radius: 8px; }\n  .todo:has(input:checked) { background: #064e3b; color: #a7f3d0; }\n</style>\n<label class=\"todo\"><input type=\"checkbox\" checked> 퀘스트 완료</label>"
      }
    ],
    "sourceRef": "HTML/CSS H4B — :has(input:checked)",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 이미지 있는 카드 강조",
      "story": "CSS 부모 선택자 (:has())의 변형 실습입니다.",
      "goal": ".post:has(img)에 border-color를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "post img",
      "starterCode": "<style>.post:___(img){border:2px solid #f59e0b;}</style><article class=\"post\"><img src=\"/a.png\" alt=\"이미지\"></article>\n",
      "solutionCode": "<style>.post:has(img){border:2px solid #f59e0b;}</style><article class=\"post\"><img src=\"/a.png\" alt=\"이미지\"></article>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "article.post img",
            "minCount": 1,
            "description": "post img"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": ":has(img)",
            "label": ":has(img)"
          }
        ]
      }
    }
  },
  {
    "id": "H4-9",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-modern",
    "sectionTitle": "모던 CSS 선택자 (:not · :focus-within · :has · backdrop-filter)",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "글래스모피즘 흐림 효과 (backdrop-filter)",
    "conceptTag": "backdrop-filter: blur()",
    "story": "반투명 유리 패널 뒤 배경을 부드럽게 흐리는 backdrop-filter: blur(10px) 효과를 구현합니다.",
    "goal": ".glass에 background: rgba(255,255,255,0.12); backdrop-filter: blur(10px);를 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "glass 패널",
    "starterCode": "<style>\n  .glass { padding: 16px; border-radius: 12px; background: rgba(255,255,255,0.12); ___: blur(10px); border: 1px solid rgba(255,255,255,0.25); color: #fff; }\n</style>\n<div class=\"glass\">유리 패널 UI</div>\n",
    "solutionCode": "<style>\n  .glass { padding: 16px; border-radius: 12px; background: rgba(255,255,255,0.12); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.25); color: #fff; }\n</style>\n<div class=\"glass\">유리 패널 UI</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.glass",
          "textIncludes": "유리",
          "description": "glass 패널"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "backdrop-filter",
          "label": "backdrop-filter"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "backdrop-filter: blur() 접근 순서",
        "body": "요소 뒤쪽 배경에 필터를 거는 속성은 backdrop-filter입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `backdrop-filter` 입니다.",
        "codeExample": "backdrop-filter"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `backdrop-filter` 를 적용해 보세요.",
        "codeExample": "backdrop-filter"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .glass { padding: 16px; border-radius: 12px; background: rgba(255,255,255,0.12); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.25); color: #fff; }\n</style>\n<div class=\"glass\">유리 패널 UI</div>"
      }
    ],
    "sourceRef": "HTML/CSS H4B — backdrop-filter: blur()",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: CSS 필터 흑백",
      "story": "글래스모피즘 흐림 효과 (backdrop-filter)의 변형 실습입니다.",
      "goal": ".locked에 filter: grayscale(100%);를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "locked img",
      "starterCode": "<style>.locked{___:grayscale(100%);}</style><img class=\"locked\" src=\"/a.png\" alt=\"잠김\">\n",
      "solutionCode": "<style>.locked{filter:grayscale(100%);}</style><img class=\"locked\" src=\"/a.png\" alt=\"잠김\">",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "img.locked",
            "minCount": 1,
            "description": "locked img"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "grayscale",
            "label": "filter: grayscale"
          }
        ]
      }
    }
  },
  {
    "id": "H4-10",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-modern",
    "sectionTitle": "모던 CSS 선택자 (:not · :focus-within · :has · backdrop-filter)",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "H4B 보스: CSS Scroll Snap 가로 카드 캐러셀",
    "conceptTag": "scroll-snap-type · scroll-snap-align",
    "story": "JS 라이브러리 없이 모바일/iPad에서 스와이프 시 카드가 착착 맞춰지는 CSS Scroll Snap 캐러셀을 만듭니다!",
    "goal": ".rail(display:flex; overflow-x:auto; scroll-snap-type: x mandatory) 안에 .slide(scroll-snap-align: start) 3개를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "스냅 슬라이드 3개",
    "starterCode": "<style>\n  .rail { display: flex; gap: 12px; overflow-x: auto; ___: x mandatory; }\n  .slide { flex: 0 0 220px; scroll-snap-align: start; padding: 16px; background: #1e293b; color: #fff; border-radius: 10px; }\n</style>\n<div class=\"rail\"><div class=\"slide\">카드 1</div><div class=\"slide\">카드 2</div><div class=\"slide\">카드 3</div></div>\n",
    "solutionCode": "<style>\n  .rail { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; }\n  .slide { flex: 0 0 220px; scroll-snap-align: start; padding: 16px; background: #1e293b; color: #fff; border-radius: 10px; }\n</style>\n<div class=\"rail\"><div class=\"slide\">카드 1</div><div class=\"slide\">카드 2</div><div class=\"slide\">카드 3</div></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.rail > div.slide",
          "minCount": 3,
          "description": "스냅 슬라이드 3개"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "scroll-snap-type",
          "label": "scroll-snap-type"
        },
        {
          "keyword": "scroll-snap-align",
          "label": "scroll-snap-align"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "scroll-snap-type · scroll-snap-align 접근 순서",
        "body": "스크롤 스냅 축과 강도를 지정하는 속성은 scroll-snap-type입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `scroll-snap-type` 입니다.",
        "codeExample": "scroll-snap-type"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `scroll-snap-type` 를 적용해 보세요.",
        "codeExample": "scroll-snap-type"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .rail { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; }\n  .slide { flex: 0 0 220px; scroll-snap-align: start; padding: 16px; background: #1e293b; color: #fff; border-radius: 10px; }\n</style>\n<div class=\"rail\"><div class=\"slide\">카드 1</div><div class=\"slide\">카드 2</div><div class=\"slide\">카드 3</div></div>"
      }
    ],
    "sourceRef": "HTML/CSS H4B — scroll-snap-type · scroll-snap-align",
    "verified": true,
    "baseXp": 100,
    "baseCoins": 100,
    "variant": {
      "titleSuffix": "변형: 부드러운 스크롤",
      "story": "H4B 보스: CSS Scroll Snap 가로 카드 캐러셀의 변형 실습입니다.",
      "goal": "html { scroll-behavior: smooth; }를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "맨 위로 링크",
      "starterCode": "<style>html{___:smooth;}</style><a href=\"#top\">맨 위로</a><div id=\"top\">상단</div>\n",
      "solutionCode": "<style>html{scroll-behavior:smooth;}</style><a href=\"#top\">맨 위로</a><div id=\"top\">상단</div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "a[href='#top']",
            "minCount": 1,
            "description": "맨 위로 링크"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "scroll-behavior:smooth",
            "label": "scroll-behavior"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "H4B 마크업 수호자",
      "title": "HTML/CSS H4B 보스",
      "maxHp": 185,
      "introLine": "scroll-snap-type · scroll-snap-align 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H4-11",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-a11y2",
    "sectionTitle": "고급 웹 접근성 (Skip Link · tablist · aria-live · dialog · SVG)",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "키보드 본문 바로가기 링크 (Skip Link)",
    "conceptTag": "Skip Navigation · A11y",
    "story": "키보드 사용자가 매번 상단 메뉴를 탭으로 건너뛰지 않도록 최상단에 Skip Link를 둡니다.",
    "goal": "href='#main-content'인 <a class='skip-link'>본문 바로가기</a>와 <main id='main-content'>를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "skip-link #main-content · 대상 main#main-content",
    "starterCode": "<a class=\"skip-link\" href=\"___\">본문 바로가기</a>\n<header><nav><a href=\"#\">메뉴</a></nav></header>\n<main id=\"main-content\"><h1>학습 본문</h1></main>\n",
    "solutionCode": "<a class=\"skip-link\" href=\"#main-content\">본문 바로가기</a>\n<header><nav><a href=\"#\">메뉴</a></nav></header>\n<main id=\"main-content\"><h1>학습 본문</h1></main>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "a.skip-link",
          "attrName": "href",
          "attrValue": "#main-content",
          "description": "skip-link #main-content"
        },
        {
          "selector": "main#main-content",
          "minCount": 1,
          "description": "대상 main#main-content"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Skip Navigation · A11y 접근 순서",
        "body": "본문 ID와 일치하는 \"#main-content\"를 href에 넣습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `#main-content` 입니다.",
        "codeExample": "#main-content"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `#main-content` 를 적용해 보세요.",
        "codeExample": "#main-content"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<a class=\"skip-link\" href=\"#main-content\">본문 바로가기</a>\n<header><nav><a href=\"#\">메뉴</a></nav></header>\n<main id=\"main-content\"><h1>학습 본문</h1></main>"
      }
    ],
    "sourceRef": "HTML/CSS H4C — Skip Navigation · A11y",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 현재 페이지 메뉴 표시 (aria-current)",
      "story": "키보드 본문 바로가기 링크 (Skip Link)의 변형 실습입니다.",
      "goal": "aria-current='page'인 <a href='/map'>월드맵</a>을 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "aria-current='page'",
      "starterCode": "<nav><a href=\"/map\" ___=\"page\">월드맵</a></nav>\n",
      "solutionCode": "<nav><a href=\"/map\" aria-current=\"page\">월드맵</a></nav>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "nav a",
            "attrName": "aria-current",
            "attrValue": "page",
            "description": "aria-current='page'"
          }
        ]
      }
    }
  },
  {
    "id": "H4-12",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-a11y2",
    "sectionTitle": "고급 웹 접근성 (Skip Link · tablist · aria-live · dialog · SVG)",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "WAI-ARIA 탭 패턴 (tablist · tab · tabpanel)",
    "conceptTag": "role='tablist' · aria-selected",
    "story": "접근성 표준 탭 UI는 tablist 안에 aria-selected 속성을 가진 tab 버튼들과 tabpanel을 짝지어 구성합니다.",
    "goal": "role='tablist' 컨테이너 안에 role='tab'(aria-selected='true' 1개 이상, 총 2개)과 role='tabpanel'을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (3개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "tablist 내 tab 2개 · 선택된 탭 · tabpanel",
    "starterCode": "<div role=\"___\">\n  <button role=\"tab\" aria-selected=\"true\">Python</button>\n  <button role=\"tab\" aria-selected=\"false\">SQL</button>\n</div>\n<div role=\"tabpanel\">Python 커리큘럼</div>\n",
    "solutionCode": "<div role=\"tablist\">\n  <button role=\"tab\" aria-selected=\"true\">Python</button>\n  <button role=\"tab\" aria-selected=\"false\">SQL</button>\n</div>\n<div role=\"tabpanel\">Python 커리큘럼</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "[role='tablist'] [role='tab']",
          "minCount": 2,
          "description": "tablist 내 tab 2개"
        },
        {
          "selector": "[role='tab'][aria-selected='true']",
          "minCount": 1,
          "description": "선택된 탭"
        },
        {
          "selector": "[role='tabpanel']",
          "minCount": 1,
          "description": "tabpanel"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "role='tablist' · aria-selected 접근 순서",
        "body": "탭 버튼 묶음의 역할은 role=\"tablist\"입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `tablist` 입니다.",
        "codeExample": "tablist"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `tablist` 를 적용해 보세요.",
        "codeExample": "tablist"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<div role=\"tablist\">\n  <button role=\"tab\" aria-selected=\"true\">Python</button>\n  <button role=\"tab\" aria-selected=\"false\">SQL</button>\n</div>\n<div role=\"tabpanel\">Python 커리큘럼</div>"
      }
    ],
    "sourceRef": "HTML/CSS H4C — role='tablist' · aria-selected",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 스위치 역할 (role='switch')",
      "story": "WAI-ARIA 탭 패턴 (tablist · tab · tabpanel)의 변형 실습입니다.",
      "goal": "role='switch' aria-checked='true' 버튼을 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "switch 역할",
      "starterCode": "<button role=\"___\" aria-checked=\"true\">효과음 켜짐</button>\n",
      "solutionCode": "<button role=\"switch\" aria-checked=\"true\">효과음 켜짐</button>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "button[role='switch']",
            "attrName": "aria-checked",
            "attrValue": "true",
            "description": "switch 역할"
          }
        ]
      }
    }
  },
  {
    "id": "H4-13",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-a11y2",
    "sectionTitle": "고급 웹 접근성 (Skip Link · tablist · aria-live · dialog · SVG)",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "실시간 상태 알림 영역 (aria-live='polite')",
    "conceptTag": "aria-live · role='status'",
    "story": "클라우드 저장 완료나 채점 결과처럼 화면이 동적으로 바뀔 때 스크린 리더가 부드럽게 읽어주도록 aria-live를 씁니다.",
    "goal": "role='status'와 aria-live='polite'를 가진 알림 영역에 '클라우드 저장 완료'를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "aria-live='polite'",
    "starterCode": "<div role=\"status\" ___=\"polite\">클라우드 저장 완료</div>\n",
    "solutionCode": "<div role=\"status\" aria-live=\"polite\">클라우드 저장 완료</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div[role='status']",
          "attrName": "aria-live",
          "attrValue": "polite",
          "description": "aria-live='polite'"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "aria-live · role='status' 접근 순서",
        "body": "비동기 상태 변경을 알리는 속성은 aria-live입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `aria-live` 입니다.",
        "codeExample": "aria-live"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `aria-live` 를 적용해 보세요.",
        "codeExample": "aria-live"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<div role=\"status\" aria-live=\"polite\">클라우드 저장 완료</div>"
      }
    ],
    "sourceRef": "HTML/CSS H4C — aria-live · role='status'",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 폼 설명 연결 (aria-describedby)",
      "story": "실시간 상태 알림 영역 (aria-live='polite')의 변형 실습입니다.",
      "goal": "aria-describedby='pw-help' input과 <p id='pw-help'>를 연결하세요.",
      "providedData": "DOM · CSS 검증 2개",
      "expectedOutput": "aria-describedby · 도움말 p",
      "starterCode": "<input type=\"password\" ___=\"pw-help\"><p id=\"pw-help\">8자 이상 입력</p>\n",
      "solutionCode": "<input type=\"password\" aria-describedby=\"pw-help\"><p id=\"pw-help\">8자 이상 입력</p>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "input",
            "attrName": "aria-describedby",
            "attrValue": "pw-help",
            "description": "aria-describedby"
          },
          {
            "selector": "p#pw-help",
            "minCount": 1,
            "description": "도움말 p"
          }
        ]
      }
    }
  },
  {
    "id": "H4-14",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-a11y2",
    "sectionTitle": "고급 웹 접근성 (Skip Link · tablist · aria-live · dialog · SVG)",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "네이티브 모달 대화상자 (<dialog open>)",
    "conceptTag": "<dialog> · method='dialog'",
    "story": "div로 모달을 억지로 만드는 대신 HTML5 네이티브 <dialog>를 쓰면 포커스 트랩과 ESC 닫기가 쉬워집니다.",
    "goal": "<dialog open aria-labelledby='dlg-title'> 안에 <h2 id='dlg-title'>보물 상자</h2>와 <form method='dialog'><button>닫기</button></form>을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "dialog 제목 · dialog 닫기 폼",
    "starterCode": "<___ open aria-labelledby=\"dlg-title\">\n  <h2 id=\"dlg-title\">보물 상자</h2>\n  <form method=\"dialog\"><button>닫기</button></form>\n</___>\n",
    "solutionCode": "<dialog open aria-labelledby=\"dlg-title\">\n  <h2 id=\"dlg-title\">보물 상자</h2>\n  <form method=\"dialog\"><button>닫기</button></form>\n</dialog>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "dialog[open] h2#dlg-title",
          "textIncludes": "보물",
          "description": "dialog 제목"
        },
        {
          "selector": "dialog form[method='dialog'] button",
          "minCount": 1,
          "description": "dialog 닫기 폼"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "<dialog> · method='dialog' 접근 순서",
        "body": "네이티브 모달 태그는 <dialog>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `dialog` 입니다.",
        "codeExample": "dialog"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `dialog` 를 적용해 보세요.",
        "codeExample": "dialog"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<dialog open aria-labelledby=\"dlg-title\">\n  <h2 id=\"dlg-title\">보물 상자</h2>\n  <form method=\"dialog\"><button>닫기</button></form>\n</dialog>"
      }
    ],
    "sourceRef": "HTML/CSS H4C — <dialog> · method='dialog'",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: aria-modal 속성",
      "story": "네이티브 모달 대화상자 (<dialog open>)의 변형 실습입니다.",
      "goal": "role='dialog' aria-modal='true' 컨테이너를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "aria-modal='true'",
      "starterCode": "<div role=\"dialog\" ___=\"true\"><h2>알림</h2></div>\n",
      "solutionCode": "<div role=\"dialog\" aria-modal=\"true\"><h2>알림</h2></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div[role='dialog']",
            "attrName": "aria-modal",
            "attrValue": "true",
            "description": "aria-modal='true'"
          }
        ]
      }
    }
  },
  {
    "id": "H4-15",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-a11y2",
    "sectionTitle": "고급 웹 접근성 (Skip Link · tablist · aria-live · dialog · SVG)",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "H4C 보스: 접근성 인라인 SVG 아이콘 (<svg role='img'>)",
    "conceptTag": "svg · viewBox · title",
    "story": "접근성 보스! 인라인 <svg>에 role='img', aria-label, <title>과 도형(<circle>+<rect>)을 갖춰 픽셀 배지를 그리세요.",
    "goal": "viewBox='0 0 24 24', role='img', aria-label='골드 코인'인 <svg> 안에 <title>과 <circle>을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (3개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "svg role='img' + aria-label · svg title · svg circle 도형",
    "starterCode": "<svg viewBox=\"0 0 24 24\" width=\"32\" height=\"32\" role=\"___\" aria-label=\"골드 코인\">\n  <title>골드 코인</title>\n  <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#f59e0b\" />\n</svg>\n",
    "solutionCode": "<svg viewBox=\"0 0 24 24\" width=\"32\" height=\"32\" role=\"img\" aria-label=\"골드 코인\">\n  <title>골드 코인</title>\n  <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#f59e0b\" />\n</svg>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "svg[role='img']",
          "attrName": "aria-label",
          "attrValue": "골드 코인",
          "description": "svg role='img' + aria-label"
        },
        {
          "selector": "svg title",
          "textIncludes": "코인",
          "description": "svg title"
        },
        {
          "selector": "svg circle",
          "minCount": 1,
          "description": "svg circle 도형"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "svg · viewBox · title 접근 순서",
        "body": "SVG를 이미지로 인식시키는 역할은 role=\"img\"입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `img` 입니다.",
        "codeExample": "img"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `img` 를 적용해 보세요.",
        "codeExample": "img"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<svg viewBox=\"0 0 24 24\" width=\"32\" height=\"32\" role=\"img\" aria-label=\"골드 코인\">\n  <title>골드 코인</title>\n  <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#f59e0b\" />\n</svg>"
      }
    ],
    "sourceRef": "HTML/CSS H4C — svg · viewBox · title",
    "verified": true,
    "baseXp": 100,
    "baseCoins": 100,
    "variant": {
      "titleSuffix": "변형: SVG 사각형 픽셀",
      "story": "H4C 보스: 접근성 인라인 SVG 아이콘 (<svg role='img'>)의 변형 실습입니다.",
      "goal": "viewBox='0 0 16 16' <svg> 안에 <rect> 2개를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "svg rect 2개",
      "starterCode": "<svg viewBox=\"0 0 16 16\" role=\"img\" aria-label=\"블록\"><rect x=\"2\" y=\"2\" width=\"5\" height=\"5\" fill=\"#38bdf8\" /><___ x=\"9\" y=\"9\" width=\"5\" height=\"5\" fill=\"#f59e0b\" /></svg>\n",
      "solutionCode": "<svg viewBox=\"0 0 16 16\" role=\"img\" aria-label=\"블록\"><rect x=\"2\" y=\"2\" width=\"5\" height=\"5\" fill=\"#38bdf8\" /><rect x=\"9\" y=\"9\" width=\"5\" height=\"5\" fill=\"#f59e0b\" /></svg>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "svg rect",
            "minCount": 2,
            "description": "svg rect 2개"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "H4C 마크업 수호자",
      "title": "HTML/CSS H4C 보스",
      "maxHp": 185,
      "introLine": "svg · viewBox · title 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H4-16",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-comp",
    "sectionTitle": "실무 디자인 시스템 (다크 토큰 · 스켈레톤 · 스티키 헤더 · 카운터)",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "다크/라이트 테마 토큰 전환 ([data-theme])",
    "conceptTag": "[data-theme='dark'] CSS 변수",
    "story": "실무 디자인 시스템처럼 data-theme 속성만으로 전체 색상 팔레트를 전환하는 구조를 작성합니다.",
    "goal": "[data-theme='dark']에 --bg와 --fg 변수를 선언하고 .surface에서 var(--bg), var(--fg)를 참조하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "다크 테마 영역",
    "starterCode": "<style>\n  [data-theme=\"___\"] { --bg: #0f172a; --fg: #f8fafc; }\n  .surface { background: var(--bg); color: var(--fg); padding: 16px; border-radius: 8px; }\n</style>\n<div data-theme=\"dark\"><div class=\"surface\">다크 테마 적용</div></div>\n",
    "solutionCode": "<style>\n  [data-theme=\"dark\"] { --bg: #0f172a; --fg: #f8fafc; }\n  .surface { background: var(--bg); color: var(--fg); padding: 16px; border-radius: 8px; }\n</style>\n<div data-theme=\"dark\"><div class=\"surface\">다크 테마 적용</div></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "[data-theme='dark'] .surface",
          "textIncludes": "다크 테마",
          "description": "다크 테마 영역"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "[data-theme=\"dark\"]",
          "label": "테마 속성 선택자"
        },
        {
          "keyword": "var(--bg)",
          "label": "var(--bg)"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "[data-theme='dark'] CSS 변수 접근 순서",
        "body": "다크 테마 속성값 \"dark\"를 지정합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `dark` 입니다.",
        "codeExample": "dark"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `dark` 를 적용해 보세요.",
        "codeExample": "dark"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  [data-theme=\"dark\"] { --bg: #0f172a; --fg: #f8fafc; }\n  .surface { background: var(--bg); color: var(--fg); padding: 16px; border-radius: 8px; }\n</style>\n<div data-theme=\"dark\"><div class=\"surface\">다크 테마 적용</div></div>"
      }
    ],
    "sourceRef": "HTML/CSS H4D — [data-theme='dark'] CSS 변수",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 시스템 다크모드 미디어쿼리",
      "story": "다크/라이트 테마 토큰 전환 ([data-theme])의 변형 실습입니다.",
      "goal": "@media (prefers-color-scheme: dark) 규칙을 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "div.box",
      "starterCode": "<style>___ (prefers-color-scheme: dark) { .box { background: #111; color: #fff; } }</style><div class=\"box\">테마</div>\n",
      "solutionCode": "<style>@media (prefers-color-scheme: dark) { .box { background: #111; color: #fff; } }</style><div class=\"box\">테마</div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.box",
            "minCount": 1,
            "description": "div.box"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "prefers-color-scheme: dark",
            "label": "prefers-color-scheme"
          }
        ]
      }
    }
  },
  {
    "id": "H4-17",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-comp",
    "sectionTitle": "실무 디자인 시스템 (다크 토큰 · 스켈레톤 · 스티키 헤더 · 카운터)",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "스켈레톤(Skeleton) 로딩 Shimmer UI",
    "conceptTag": "Skeleton Loader · linear-gradient",
    "story": "데이터를 불러오는 동안 빈 화면 대신 반짝이는 스켈레톤 플레이스홀더를 보여줘 체감 속도를 높입니다.",
    "goal": "@keyframes shimmer와 .skeleton(aria-busy='true') 로딩 UI를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "aria-busy 스켈레톤",
    "starterCode": "<style>\n  @keyframes shimmer { 0%{background-position:-200px 0;} 100%{background-position:200px 0;} }\n  .skeleton { height: 18px; border-radius: 6px; background: linear-gradient(90deg, #1e293b 25%, #334155 50%, #1e293b 75%); background-size: 400px 100%; ___: shimmer 1.4s infinite; }\n</style>\n<div aria-busy=\"true\" aria-label=\"불러오는 중\"><div class=\"skeleton\"></div></div>\n",
    "solutionCode": "<style>\n  @keyframes shimmer { 0%{background-position:-200px 0;} 100%{background-position:200px 0;} }\n  .skeleton { height: 18px; border-radius: 6px; background: linear-gradient(90deg, #1e293b 25%, #334155 50%, #1e293b 75%); background-size: 400px 100%; animation: shimmer 1.4s infinite; }\n</style>\n<div aria-busy=\"true\" aria-label=\"불러오는 중\"><div class=\"skeleton\"></div></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "[aria-busy='true'] .skeleton",
          "minCount": 1,
          "description": "aria-busy 스켈레톤"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "@keyframes shimmer",
          "label": "shimmer 키프레임"
        },
        {
          "keyword": "animation:",
          "label": "animation"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Skeleton Loader · linear-gradient 접근 순서",
        "body": "키프레임을 실행하는 속성은 animation입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `animation` 입니다.",
        "codeExample": "animation"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `animation` 를 적용해 보세요.",
        "codeExample": "animation"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  @keyframes shimmer { 0%{background-position:-200px 0;} 100%{background-position:200px 0;} }\n  .skeleton { height: 18px; border-radius: 6px; background: linear-gradient(90deg, #1e293b 25%, #334155 50%, #1e293b 75%); background-size: 400px 100%; animation: shimmer 1.4s infinite; }\n</style>\n<div aria-busy=\"true\" aria-label=\"불러오는 중\"><div class=\"skeleton\"></div></div>"
      }
    ],
    "sourceRef": "HTML/CSS H4D — Skeleton Loader · linear-gradient",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 2줄 스켈레톤 카드",
      "story": "스켈레톤(Skeleton) 로딩 Shimmer UI의 변형 실습입니다.",
      "goal": ".skeleton 요소 2개를 배치하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "스켈레톤 2줄",
      "starterCode": "<style>.skeleton{height:14px;background:#334155;margin-bottom:8px;border-radius:4px;}</style><div aria-busy=\"true\"><div class=\"skeleton\"></div><div class=\"___\"></div></div>\n",
      "solutionCode": "<style>.skeleton{height:14px;background:#334155;margin-bottom:8px;border-radius:4px;}</style><div aria-busy=\"true\"><div class=\"skeleton\"></div><div class=\"skeleton\"></div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "[aria-busy='true'] .skeleton",
            "minCount": 2,
            "description": "스켈레톤 2줄"
          }
        ]
      }
    }
  },
  {
    "id": "H4-18",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-comp",
    "sectionTitle": "실무 디자인 시스템 (다크 토큰 · 스켈레톤 · 스티키 헤더 · 카운터)",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "스크롤 테이블 고정 헤더 (thead th sticky)",
    "conceptTag": "position: sticky · overflow-y",
    "story": "수백 행의 학습 기록 표를 스크롤해도 상단 열 제목이 항상 고정되어 보이도록 sticky 헤더를 만듭니다.",
    "goal": ".table-wrap(max-height: 160px; overflow-y: auto) 안의 thead th에 position: sticky; top: 0;을 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "고정 헤더 th 2개",
    "starterCode": "<style>\n  .table-wrap { max-height: 160px; overflow-y: auto; }\n  .table-wrap thead th { position: ___; top: 0; background: #1e2430; color: #fff; padding: 8px; }\n</style>\n<div class=\"table-wrap\"><table><thead><tr><th>번호</th><th>제목</th></tr></thead><tbody><tr><td>1</td><td>입문</td></tr></tbody></table></div>\n",
    "solutionCode": "<style>\n  .table-wrap { max-height: 160px; overflow-y: auto; }\n  .table-wrap thead th { position: sticky; top: 0; background: #1e2430; color: #fff; padding: 8px; }\n</style>\n<div class=\"table-wrap\"><table><thead><tr><th>번호</th><th>제목</th></tr></thead><tbody><tr><td>1</td><td>입문</td></tr></tbody></table></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.table-wrap table thead th",
          "minCount": 2,
          "description": "고정 헤더 th 2개"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "position: sticky",
          "label": "position: sticky"
        },
        {
          "keyword": "overflow-y: auto",
          "label": "overflow-y: auto"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "position: sticky · overflow-y 접근 순서",
        "body": "스크롤 영역 상단에 붙어 유지되는 값은 sticky입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `sticky` 입니다.",
        "codeExample": "sticky"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `sticky` 를 적용해 보세요.",
        "codeExample": "sticky"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .table-wrap { max-height: 160px; overflow-y: auto; }\n  .table-wrap thead th { position: sticky; top: 0; background: #1e2430; color: #fff; padding: 8px; }\n</style>\n<div class=\"table-wrap\"><table><thead><tr><th>번호</th><th>제목</th></tr></thead><tbody><tr><td>1</td><td>입문</td></tr></tbody></table></div>"
      }
    ],
    "sourceRef": "HTML/CSS H4D — position: sticky · overflow-y",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: border-collapse 표",
      "story": "스크롤 테이블 고정 헤더 (thead th sticky)의 변형 실습입니다.",
      "goal": "table에 border-collapse: collapse;를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "셀 2개",
      "starterCode": "<style>table{___:collapse;width:100%;} td{border:1px solid #475569;}</style><table><tr><td>A</td><td>B</td></tr></table>\n",
      "solutionCode": "<style>table{border-collapse:collapse;width:100%;} td{border:1px solid #475569;}</style><table><tr><td>A</td><td>B</td></tr></table>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "table td",
            "minCount": 2,
            "description": "셀 2개"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "border-collapse",
            "label": "border-collapse"
          }
        ]
      }
    }
  },
  {
    "id": "H4-19",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-comp",
    "sectionTitle": "실무 디자인 시스템 (다크 토큰 · 스켈레톤 · 스티키 헤더 · 카운터)",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "CSS 자동 번호 매기기 (counter-reset · counter-increment)",
    "conceptTag": "CSS Counters",
    "story": "CSS 카운터를 사용하면 목록이나 단계 카드 앞에 'Step 1.', 'Step 2.' 번호를 자동으로 생성할 수 있습니다.",
    "goal": ".steps에 counter-reset: step;을, .step::before에 counter-increment: step; content: counter(step) '. ';를 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "단계 2개",
    "starterCode": "<style>\n  .steps { counter-reset: step; }\n  .step::before { ___: step; content: counter(step) '. '; color: #f59e0b; font-weight: bold; }\n</style>\n<div class=\"steps\"><div class=\"step\">코드 작성</div><div class=\"step\">검증</div></div>\n",
    "solutionCode": "<style>\n  .steps { counter-reset: step; }\n  .step::before { counter-increment: step; content: counter(step) '. '; color: #f59e0b; font-weight: bold; }\n</style>\n<div class=\"steps\"><div class=\"step\">코드 작성</div><div class=\"step\">검증</div></div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.steps > div.step",
          "minCount": 2,
          "description": "단계 2개"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "counter-reset",
          "label": "counter-reset"
        },
        {
          "keyword": "counter-increment",
          "label": "counter-increment"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "CSS Counters 접근 순서",
        "body": "카운터를 1 증가시키는 속성은 counter-increment입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `counter-increment` 입니다.",
        "codeExample": "counter-increment"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `counter-increment` 를 적용해 보세요.",
        "codeExample": "counter-increment"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .steps { counter-reset: step; }\n  .step::before { counter-increment: step; content: counter(step) '. '; color: #f59e0b; font-weight: bold; }\n</style>\n<div class=\"steps\"><div class=\"step\">코드 작성</div><div class=\"step\">검증</div></div>"
      }
    ],
    "sourceRef": "HTML/CSS H4D — CSS Counters",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 커스텀 목록 마커 (::marker)",
      "story": "CSS 자동 번호 매기기 (counter-reset · counter-increment)의 변형 실습입니다.",
      "goal": "li::marker에 color: #f59e0b;를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "li 2개",
      "starterCode": "<style>li::___ { color: #f59e0b; }</style><ul><li>Python</li><li>SQL</li></ul>\n",
      "solutionCode": "<style>li::marker { color: #f59e0b; }</style><ul><li>Python</li><li>SQL</li></ul>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "ul li",
            "minCount": 2,
            "description": "li 2개"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "::marker",
            "label": "::marker"
          }
        ]
      }
    }
  },
  {
    "id": "H4-20",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-comp",
    "sectionTitle": "실무 디자인 시스템 (다크 토큰 · 스켈레톤 · 스티키 헤더 · 카운터)",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "H4D 보스: 3단 요금제(Pricing) 추천 강조 카드",
    "conceptTag": "Grid + Transform + A11y 종합",
    "story": "SaaS 랜딩 페이지의 핵심! 3단 Grid 요금제 카드 중 가운데 추천 플랜(.popular)을 강조해 완성하세요.",
    "goal": ".pricing(display:grid; grid-template-columns:repeat(3,1fr)) 안에 .plan 3개와 가운데 .plan.popular(border 강조 + 추천 배지)를 구성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "요금제 카드 3개 · 강조 popular 카드",
    "starterCode": "<style>\n  .pricing { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n  .plan { padding: 16px; border: 1px solid #334155; border-radius: 10px; background: #141821; color: #fff; }\n  .plan.popular { border: 2px solid #f59e0b; transform: ___(1.03); }\n</style>\n<section class=\"pricing\"><article class=\"plan\"><h3>Free</h3></article><article class=\"plan popular\"><span>추천</span><h3>Pro</h3></article><article class=\"plan\"><h3>Team</h3></article></section>\n",
    "solutionCode": "<style>\n  .pricing { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n  .plan { padding: 16px; border: 1px solid #334155; border-radius: 10px; background: #141821; color: #fff; }\n  .plan.popular { border: 2px solid #f59e0b; transform: scale(1.03); }\n</style>\n<section class=\"pricing\"><article class=\"plan\"><h3>Free</h3></article><article class=\"plan popular\"><span>추천</span><h3>Pro</h3></article><article class=\"plan\"><h3>Team</h3></article></section>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "section.pricing > article.plan",
          "minCount": 3,
          "description": "요금제 카드 3개"
        },
        {
          "selector": "article.plan.popular",
          "textIncludes": "추천",
          "description": "강조 popular 카드"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "scale(",
          "label": "transform: scale()"
        },
        {
          "keyword": "repeat(3, 1fr)",
          "label": "3단 Grid"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Grid + Transform + A11y 종합 접근 순서",
        "body": "요소를 확대하는 transform 함수는 scale(1.03)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `scale` 입니다.",
        "codeExample": "scale"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `scale` 를 적용해 보세요.",
        "codeExample": "scale"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .pricing { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n  .plan { padding: 16px; border: 1px solid #334155; border-radius: 10px; background: #141821; color: #fff; }\n  .plan.popular { border: 2px solid #f59e0b; transform: scale(1.03); }\n</style>\n<section class=\"pricing\"><article class=\"plan\"><h3>Free</h3></article><article class=\"plan popular\"><span>추천</span><h3>Pro</h3></article><article class=\"plan\"><h3>Team</h3></article></section>"
      }
    ],
    "sourceRef": "HTML/CSS H4D — Grid + Transform + A11y 종합",
    "verified": true,
    "baseXp": 100,
    "baseCoins": 100,
    "variant": {
      "titleSuffix": "변형: 2단 비교 카드",
      "story": "H4D 보스: 3단 요금제(Pricing) 추천 강조 카드의 변형 실습입니다.",
      "goal": "repeat(2, 1fr)로 .plan 2개를 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "2개 카드",
      "starterCode": "<style>.p{display:grid;grid-template-columns:___(2,1fr);gap:10px;}</style><div class=\"p\"><div class=\"plan\">A</div><div class=\"plan\">B</div></div>\n",
      "solutionCode": "<style>.p{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;}</style><div class=\"p\"><div class=\"plan\">A</div><div class=\"plan\">B</div></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.p > div.plan",
            "minCount": 2,
            "description": "2개 카드"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "repeat(2,1fr)",
            "label": "repeat(2,1fr)"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "H4D 마크업 수호자",
      "title": "HTML/CSS H4D 보스",
      "maxHp": 185,
      "introLine": "Grid + Transform + A11y 종합 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "H4-21",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-boss",
    "sectionTitle": "모션 접근성 · template · clip-path & HTML/CSS 고급 최종 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "움직임 줄이기 접근성 (@media prefers-reduced-motion)",
    "conceptTag": "prefers-reduced-motion: reduce",
    "story": "어지럼증 민감 사용자를 위해 OS 설정이 '움직임 줄이기'일 때 애니메이션을 끄는 필수 접근성 미디어 쿼리입니다.",
    "goal": "@media (prefers-reduced-motion: reduce) 안에서 .anim의 animation: none;을 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "div.anim",
    "starterCode": "<style>\n  .anim { animation: spin 2s linear infinite; }\n  @media (___: reduce) { .anim { animation: none; } }\n</style>\n<div class=\"anim\">모션 대응 요소</div>\n",
    "solutionCode": "<style>\n  .anim { animation: spin 2s linear infinite; }\n  @media (prefers-reduced-motion: reduce) { .anim { animation: none; } }\n</style>\n<div class=\"anim\">모션 대응 요소</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.anim",
          "minCount": 1,
          "description": "div.anim"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "prefers-reduced-motion: reduce",
          "label": "prefers-reduced-motion"
        },
        {
          "keyword": "animation: none",
          "label": "animation: none"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "prefers-reduced-motion: reduce 접근 순서",
        "body": "모션 감소 감지 미디어 기능은 prefers-reduced-motion입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `prefers-reduced-motion` 입니다.",
        "codeExample": "prefers-reduced-motion"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `prefers-reduced-motion` 를 적용해 보세요.",
        "codeExample": "prefers-reduced-motion"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .anim { animation: spin 2s linear infinite; }\n  @media (prefers-reduced-motion: reduce) { .anim { animation: none; } }\n</style>\n<div class=\"anim\">모션 대응 요소</div>"
      }
    ],
    "sourceRef": "HTML/CSS H4E — prefers-reduced-motion: reduce",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: transition 제거",
      "story": "움직임 줄이기 접근성 (@media prefers-reduced-motion)의 변형 실습입니다.",
      "goal": "prefers-reduced-motion: reduce에서 transition: none;을 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "button.btn",
      "starterCode": "<style>.btn{transition:transform 0.2s;} @media(___:reduce){.btn{transition:none;}}</style><button class=\"btn\">버튼</button>\n",
      "solutionCode": "<style>.btn{transition:transform 0.2s;} @media(prefers-reduced-motion:reduce){.btn{transition:none;}}</style><button class=\"btn\">버튼</button>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "button.btn",
            "minCount": 1,
            "description": "button.btn"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "prefers-reduced-motion",
            "label": "prefers-reduced-motion"
          }
        ]
      }
    }
  },
  {
    "id": "H4-22",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-boss",
    "sectionTitle": "모션 접근성 · template · clip-path & HTML/CSS 고급 최종 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "<template> + data-slot + aria-live 동적 카드 리스트 아키텍처",
    "conceptTag": "<template> · data-slot · aria-live",
    "story": "프레임워크 없이 동적 카드를 렌더링할 때: <section aria-live='polite'> 컨테이너와 data-slot 마커를 품은 <template>을 함께 설계합니다.",
    "goal": "id='quest-feed' aria-live='polite' 컨테이너와, 내부에 data-slot='title'·data-slot='xp'를 포함한 <template id='quest-tpl'>을 작성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "aria-live='polite' 피드 · template#quest-tpl",
    "starterCode": "<section id=\"quest-feed\" aria-live=\"polite\"></section>\n<___ id=\"quest-tpl\">\n  <article class=\"q-card\">\n    <h3 data-slot=\"title\">제목</h3>\n    <span data-slot=\"xp\">+100 XP</span>\n  </article>\n</___>\n",
    "solutionCode": "<section id=\"quest-feed\" aria-live=\"polite\"></section>\n<template id=\"quest-tpl\">\n  <article class=\"q-card\">\n    <h3 data-slot=\"title\">제목</h3>\n    <span data-slot=\"xp\">+100 XP</span>\n  </article>\n</template>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "section#quest-feed[aria-live='polite']",
          "minCount": 1,
          "description": "aria-live='polite' 피드"
        },
        {
          "selector": "template#quest-tpl",
          "minCount": 1,
          "description": "template#quest-tpl"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "data-slot=\"title\"",
          "label": "data-slot title"
        },
        {
          "keyword": "data-slot=\"xp\"",
          "label": "data-slot xp"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "<template> · data-slot · aria-live 접근 순서",
        "body": "비렌더링 복제용 표준 HTML5 마크업 태그는 <template>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `template` 입니다.",
        "codeExample": "template"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `template` 를 적용해 보세요.",
        "codeExample": "template"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<section id=\"quest-feed\" aria-live=\"polite\"></section>\n<template id=\"quest-tpl\">\n  <article class=\"q-card\">\n    <h3 data-slot=\"title\">제목</h3>\n    <span data-slot=\"xp\">+100 XP</span>\n  </article>\n</template>"
      }
    ],
    "sourceRef": "HTML/CSS H4E — <template> · data-slot · aria-live",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: <output> 실시간 계산 결과 + aria-live",
      "story": "<template> + data-slot + aria-live 동적 카드 리스트 아키텍처의 변형 실습입니다.",
      "goal": "<form> 안에 role='status'와 <output name='total' for='qty'>100</output>을 연결하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "output + aria-live",
      "starterCode": "<form><input id=\"qty\" type=\"number\" value=\"2\"><___ name=\"total\" for=\"qty\" aria-live=\"polite\">100</___></form>\n",
      "solutionCode": "<form><input id=\"qty\" type=\"number\" value=\"2\"><output name=\"total\" for=\"qty\" aria-live=\"polite\">100</output></form>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "form output[name='total'][aria-live='polite']",
            "textIncludes": "100",
            "description": "output + aria-live"
          }
        ]
      }
    }
  },
  {
    "id": "H4-23",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-boss",
    "sectionTitle": "모션 접근성 · template · clip-path & HTML/CSS 고급 최종 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "accent-color + :has(:checked) + :focus-within 인터랙티브 설정 카드",
    "conceptTag": "accent-color · :has() · :focus-within",
    "story": "자바스크립트 없이 순수 모던 CSS만으로 체크 여부에 따라 카드 테두리가 강조되고 포커스 링과 브랜드 강조색까지 통일되는 설정 카드를 구현합니다.",
    "goal": ".setting-card에 accent-color: #f59e0b;와 :has(input:checked) 및 :focus-within 상태 스타일을 모두 적용하세요.",
    "providedData": "실시간 DOM · CSS 검증 (2개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "checkbox · range",
    "starterCode": "<style>\n  .setting-card { display: flex; align-items: center; gap: 10px; padding: 12px; border: 2px solid #334155; border-radius: 10px; ___: #f59e0b; }\n  .setting-card:has(input:checked) { border-color: #f59e0b; background: rgba(245,158,11,0.12); }\n  .setting-card:focus-within { outline: 2px solid #38bdf8; outline-offset: 2px; }\n</style>\n<label class=\"setting-card\"><input type=\"checkbox\" checked><span>클라우드 자동 동기화</span><input type=\"range\" value=\"80\"></label>\n",
    "solutionCode": "<style>\n  .setting-card { display: flex; align-items: center; gap: 10px; padding: 12px; border: 2px solid #334155; border-radius: 10px; accent-color: #f59e0b; }\n  .setting-card:has(input:checked) { border-color: #f59e0b; background: rgba(245,158,11,0.12); }\n  .setting-card:focus-within { outline: 2px solid #38bdf8; outline-offset: 2px; }\n</style>\n<label class=\"setting-card\"><input type=\"checkbox\" checked><span>클라우드 자동 동기화</span><input type=\"range\" value=\"80\"></label>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "label.setting-card input[type='checkbox']",
          "minCount": 1,
          "description": "checkbox"
        },
        {
          "selector": "label.setting-card input[type='range']",
          "minCount": 1,
          "description": "range"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "accent-color",
          "label": "accent-color"
        },
        {
          "keyword": ":has(input:checked)",
          "label": ":has(input:checked)"
        },
        {
          "keyword": ":focus-within",
          "label": ":focus-within"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "accent-color · :has() · :focus-within 접근 순서",
        "body": "네이티브 폼 컨트롤의 브랜드 강조색 속성은 accent-color입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `accent-color` 입니다.",
        "codeExample": "accent-color"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `accent-color` 를 적용해 보세요.",
        "codeExample": "accent-color"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .setting-card { display: flex; align-items: center; gap: 10px; padding: 12px; border: 2px solid #334155; border-radius: 10px; accent-color: #f59e0b; }\n  .setting-card:has(input:checked) { border-color: #f59e0b; background: rgba(245,158,11,0.12); }\n  .setting-card:focus-within { outline: 2px solid #38bdf8; outline-offset: 2px; }\n</style>\n<label class=\"setting-card\"><input type=\"checkbox\" checked><span>클라우드 자동 동기화</span><input type=\"range\" value=\"80\"></label>"
      }
    ],
    "sourceRef": "HTML/CSS H4E — accent-color · :has() · :focus-within",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: caret-color + :focus-within 입력 래퍼",
      "story": "accent-color + :has(:checked) + :focus-within 인터랙티브 설정 카드의 변형 실습입니다.",
      "goal": ".field:focus-within과 input { caret-color: #f59e0b; }를 함께 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "input",
      "starterCode": "<style>.field:focus-within{border-color:#f59e0b;} .field input{___:#f59e0b;}</style><div class=\"field\"><input value=\"PyRPG\"></div>\n",
      "solutionCode": "<style>.field:focus-within{border-color:#f59e0b;} .field input{caret-color:#f59e0b;}</style><div class=\"field\"><input value=\"PyRPG\"></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.field input",
            "minCount": 1,
            "description": "input"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "caret-color",
            "label": "caret-color"
          },
          {
            "keyword": ":focus-within",
            "label": ":focus-within"
          }
        ]
      }
    }
  },
  {
    "id": "H4-24",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-boss",
    "sectionTitle": "모션 접근성 · template · clip-path & HTML/CSS 고급 최종 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "다각형 배지 클리핑 (clip-path: polygon)",
    "conceptTag": "clip-path: polygon()",
    "story": "이미지 없이 순수 CSS clip-path: polygon()만으로 육각형·리본형 RPG 랭크 배지를 깎아냅니다.",
    "goal": ".hex-badge에 clip-path: polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%);를 지정하세요.",
    "providedData": "실시간 DOM · CSS 검증 (1개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "육각형 PR 배지",
    "starterCode": "<style>\n  .hex-badge { width: 80px; height: 70px; background: #f59e0b; color: #111; display: grid; place-items: center; font-weight: bold; ___: polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%); }\n</style>\n<div class=\"hex-badge\">PR</div>\n",
    "solutionCode": "<style>\n  .hex-badge { width: 80px; height: 70px; background: #f59e0b; color: #111; display: grid; place-items: center; font-weight: bold; clip-path: polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%); }\n</style>\n<div class=\"hex-badge\">PR</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "div.hex-badge",
          "textIncludes": "PR",
          "description": "육각형 PR 배지"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "clip-path: polygon",
          "label": "clip-path: polygon"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "clip-path: polygon() 접근 순서",
        "body": "요소를 도형으로 잘라내는 속성은 clip-path입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `clip-path` 입니다.",
        "codeExample": "clip-path"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `clip-path` 를 적용해 보세요.",
        "codeExample": "clip-path"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  .hex-badge { width: 80px; height: 70px; background: #f59e0b; color: #111; display: grid; place-items: center; font-weight: bold; clip-path: polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%); }\n</style>\n<div class=\"hex-badge\">PR</div>"
      }
    ],
    "sourceRef": "HTML/CSS H4E — clip-path: polygon()",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 원형 클립",
      "story": "다각형 배지 클리핑 (clip-path: polygon)의 변형 실습입니다.",
      "goal": "clip-path: circle(50%);를 지정하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "div.dot",
      "starterCode": "<style>.dot{width:40px;height:40px;background:#38bdf8;___:circle(50%);}</style><div class=\"dot\"></div>\n",
      "solutionCode": "<style>.dot{width:40px;height:40px;background:#38bdf8;clip-path:circle(50%);}</style><div class=\"dot\"></div>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "div.dot",
            "minCount": 1,
            "description": "div.dot"
          }
        ],
        "requiredKeywords": [
          {
            "keyword": "clip-path:circle",
            "label": "clip-path: circle"
          }
        ]
      }
    }
  },
  {
    "id": "H4-25",
    "version": "5.1.0",
    "subject": "html",
    "stage": 4,
    "sectionId": "html-4-boss",
    "sectionTitle": "모션 접근성 · template · clip-path & HTML/CSS 고급 최종 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "HTML/CSS 고급 최종 보스: 프로덕션 웹앱 대시보드 UI 아키텍처",
    "conceptTag": "모던 CSS · WAI-ARIA · 반응형 총결산",
    "story": "HTML/CSS 100문제 최종 보스! Skip Link, 다크 테마 토큰, clamp() 제목, auto-fit Grid, ARIA tablist, aria-live 상태바, prefers-reduced-motion까지 모두 갖춘 실무급 UI를 완성하세요!",
    "goal": "Skip Link(#app-main), [data-theme='dark'] 토큰, clamp() 제목, auto-fit Grid 카드 3개, role='tablist'(tab 2개), role='status' aria-live='polite', prefers-reduced-motion을 모두 완성하세요.",
    "providedData": "실시간 DOM · CSS 검증 (4개 항목, 실행 시 우측에 라이브 렌더링)",
    "expectedOutput": "Skip Link · ARIA tablist · KPI 카드 3개 · aria-live 상태바",
    "starterCode": "<style>\n  [data-theme=\"dark\"] { --bg: #0f172a; --card: #1e293b; --gold: #f59e0b; }\n  .app { background: var(--bg); color: #f8fafc; padding: 16px; border-radius: 12px; }\n  .app h1 { font-size: clamp(1.2rem, 3vw, 2rem); margin: 0 0 12px; }\n  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; }\n  .kpi { background: var(--card); padding: 12px; border-radius: 8px; transition: transform 0.2s; }\n  @media (___: reduce) { .kpi { transition: none; } }\n</style>\n<div data-theme=\"dark\" class=\"app\">\n  <a class=\"skip\" href=\"#app-main\">본문 바로가기</a>\n  <div role=\"tablist\"><button role=\"tab\" aria-selected=\"true\">전체</button><button role=\"tab\" aria-selected=\"false\">고급</button></div>\n  <main id=\"app-main\">\n    <h1>PyRPG 700 아키텍처</h1>\n    <div class=\"grid\"><div class=\"kpi\">Python 150</div><div class=\"kpi\">SQL 150</div><div class=\"kpi\">4과목 400</div></div>\n    <div role=\"status\" aria-live=\"polite\">모든 시스템 정상</div>\n  </main>\n</div>\n",
    "solutionCode": "<style>\n  [data-theme=\"dark\"] { --bg: #0f172a; --card: #1e293b; --gold: #f59e0b; }\n  .app { background: var(--bg); color: #f8fafc; padding: 16px; border-radius: 12px; }\n  .app h1 { font-size: clamp(1.2rem, 3vw, 2rem); margin: 0 0 12px; }\n  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; }\n  .kpi { background: var(--card); padding: 12px; border-radius: 8px; transition: transform 0.2s; }\n  @media (prefers-reduced-motion: reduce) { .kpi { transition: none; } }\n</style>\n<div data-theme=\"dark\" class=\"app\">\n  <a class=\"skip\" href=\"#app-main\">본문 바로가기</a>\n  <div role=\"tablist\"><button role=\"tab\" aria-selected=\"true\">전체</button><button role=\"tab\" aria-selected=\"false\">고급</button></div>\n  <main id=\"app-main\">\n    <h1>PyRPG 700 아키텍처</h1>\n    <div class=\"grid\"><div class=\"kpi\">Python 150</div><div class=\"kpi\">SQL 150</div><div class=\"kpi\">4과목 400</div></div>\n    <div role=\"status\" aria-live=\"polite\">모든 시스템 정상</div>\n  </main>\n</div>",
    "grading": {
      "mode": "html_dom",
      "htmlChecks": [
        {
          "selector": "a.skip[href='#app-main']",
          "minCount": 1,
          "description": "Skip Link"
        },
        {
          "selector": "[role='tablist'] [role='tab']",
          "minCount": 2,
          "description": "ARIA tablist"
        },
        {
          "selector": "main#app-main div.grid > div.kpi",
          "minCount": 3,
          "description": "KPI 카드 3개"
        },
        {
          "selector": "[role='status'][aria-live='polite']",
          "textIncludes": "정상",
          "description": "aria-live 상태바"
        }
      ],
      "requiredKeywords": [
        {
          "keyword": "[data-theme=\"dark\"]",
          "label": "다크 토큰"
        },
        {
          "keyword": "clamp(",
          "label": "clamp()"
        },
        {
          "keyword": "auto-fit",
          "label": "auto-fit Grid"
        },
        {
          "keyword": "prefers-reduced-motion",
          "label": "모션 접근성"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "모던 CSS · WAI-ARIA · 반응형 총결산 접근 순서",
        "body": "모션 감소 미디어 쿼리 기능 이름은 prefers-reduced-motion입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `prefers-reduced-motion` 입니다.",
        "codeExample": "prefers-reduced-motion"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `prefers-reduced-motion` 를 적용해 보세요.",
        "codeExample": "prefers-reduced-motion"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "<style>\n  [data-theme=\"dark\"] { --bg: #0f172a; --card: #1e293b; --gold: #f59e0b; }\n  .app { background: var(--bg); color: #f8fafc; padding: 16px; border-radius: 12px; }\n  .app h1 { font-size: clamp(1.2rem, 3vw, 2rem); margin: 0 0 12px; }\n  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; }\n  .kpi { background: var(--card); padding: 12px; border-radius: 8px; transition: transform 0.2s; }\n  @media (prefers-reduced-motion: reduce) { .kpi { transition: none; } }\n</style>\n<div data-theme=\"dark\" class=\"app\">\n  <a class=\"skip\" href=\"#app-main\">본문 바로가기</a>\n  <div role=\"tablist\"><button role=\"tab\" aria-selected=\"true\">전체</button><button role=\"tab\" aria-selected=\"false\">고급</button></div>\n  <main id=\"app-main\">\n    <h1>PyRPG 700 아키텍처</h1>\n    <div class=\"grid\"><div class=\"kpi\">Python 150</div><div class=\"kpi\">SQL 150</div><div class=\"kpi\">4과목 400</div></div>\n    <div role=\"status\" aria-live=\"polite\">모든 시스템 정상</div>\n  </main>\n</div>"
      }
    ],
    "sourceRef": "HTML/CSS H4E — 모던 CSS · WAI-ARIA · 반응형 총결산",
    "verified": true,
    "baseXp": 210,
    "baseCoins": 210,
    "variant": {
      "titleSuffix": "변형: 접근성 네이티브 모달 대시보드",
      "story": "HTML/CSS 고급 최종 보스: 프로덕션 웹앱 대시보드 UI 아키텍처의 변형 실습입니다.",
      "goal": "<dialog open> 안에 aria-live='polite' 상태와 닫기 버튼을 작성하세요.",
      "providedData": "DOM · CSS 검증 1개",
      "expectedOutput": "dialog + aria-live",
      "starterCode": "<___ open><h2>동기화 완료</h2><div role=\"status\" aria-live=\"polite\">저장됨</div><form method=\"dialog\"><button>확인</button></form></___>\n",
      "solutionCode": "<dialog open><h2>동기화 완료</h2><div role=\"status\" aria-live=\"polite\">저장됨</div><form method=\"dialog\"><button>확인</button></form></dialog>",
      "grading": {
        "mode": "html_dom",
        "htmlChecks": [
          {
            "selector": "dialog[open] [aria-live='polite']",
            "minCount": 1,
            "description": "dialog + aria-live"
          }
        ]
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "HTML/CSS 4스테이지 최종 보스",
      "title": "HTML/CSS 4스테이지 최종 보스",
      "maxHp": 310,
      "introLine": "모던 CSS · WAI-ARIA · 반응형 총결산 마크업으로 완벽한 화면을 구성해 보아라!",
      "defeatLine": "견고하고 접근성 높은 시맨틱 UI로구나!",
      "dropItemIds": []
    }
  }
];
