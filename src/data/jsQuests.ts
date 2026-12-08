import { QuestDefinition } from '../types/rpg';

export const JS_QUESTS: QuestDefinition[] = [
  {
    "id": "J1-1",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-io",
    "sectionTitle": "ex01~02: 출력 · 변수(let/const) · 자료형 · 형 변환",
    "orderInStage": 1,
    "type": "predict",
    "bossTier": "none",
    "title": "변수 선언(let)과 값 재할당 읽기 (ex01)",
    "conceptTag": "let 재할당 · console.log()",
    "story": "JavaScript 첫걸음(수업 ex01)! **let**으로 만든 변수는 값을 새 값으로 다시 덮어쓸(재할당) 수 있습니다.\n코드는 위에서 아래로 한 줄씩 실행되므로, 마지막 `console.log(num1)`이 화면에 어떤 숫자를 출력할지 골라 보세요.",
    "goal": "아래 JavaScript 코드를 위에서 아래로 따라가며 최종 출력 결과를 고르세요. (궁금하면 \"코드 직접 실행해 보기\"로 바로 확인할 수 있습니다)",
    "providedData": "let num1 = 20;\nnum1 = 30;\nconsole.log(num1);",
    "expectedOutput": "let 변수 num1의 값이 20에서 30으로 바뀐 뒤 출력됩니다.",
    "starterCode": "let num1 = 20;\nnum1 = 30;\nconsole.log(num1);\n",
    "solutionCode": "let num1 = 20;\nnum1 = 30;\nconsole.log(num1);",
    "grading": {
      "mode": "predict_choice",
      "choices": [
        {
          "id": "a",
          "text": "20"
        },
        {
          "id": "b",
          "text": "30"
        },
        {
          "id": "c",
          "text": "20 30"
        },
        {
          "id": "d",
          "text": "num1"
        }
      ],
      "correctChoiceId": "b"
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "let 변수의 재할당 규칙",
        "body": "수업 ex01에서 배운 대로 `let`은 같은 이름으로 다시 선언할 수는 없지만, 이미 만든 변수에 `num1 = 30`처럼 새 값을 덮어쓰는(재할당) 것은 가능합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "다른 값으로 보는 let 재할당",
        "body": "먼저 넣은 값은 사라지고 가장 마지막에 대입한 값만 남습니다.",
        "codeExample": "let hp = 50;\nhp = 100;\nconsole.log(hp); // 출력: 100"
      },
      {
        "level": 3,
        "label": "3단계 · 핵심 확인",
        "title": "마지막 줄 추적하기",
        "body": "2번째 줄에서 `num1`이 30으로 바뀌었으므로 3번째 줄 `console.log(num1)`은 숫자 30을 출력합니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "정답: B (30)",
        "body": "`let` 변수는 재할당이 가능해 최종 값이 30이 됩니다. (반면 `const` 상수는 재할당 시 오류가 납니다!)",
        "codeExample": "// 출력 결과\n30"
      }
    ],
    "sourceRef": "JavaScript/ex01prac.html — 변수(var/let/const) · console.log",
    "verified": true,
    "baseXp": 35,
    "baseCoins": 30,
    "variant": {
      "titleSuffix": "변형: 문자열 변수 덮어쓰기 예측",
      "story": "수업 ex01의 let 재할당 변형 문제입니다. 마지막 console.log 결과를 예측해 보세요.",
      "goal": "아래 코드가 출력할 결과를 선택하세요.",
      "providedData": "let hero = \"초보\";\nhero = \"기사\";\nconsole.log(hero);",
      "expectedOutput": "변수 hero에 마지막으로 담긴 문자열이 출력됩니다.",
      "starterCode": "let hero = \"초보\";\nhero = \"기사\";\nconsole.log(hero);\n",
      "solutionCode": "let hero = \"초보\";\nhero = \"기사\";\nconsole.log(hero);",
      "grading": {
        "mode": "predict_choice",
        "choices": [
          {
            "id": "a",
            "text": "초보"
          },
          {
            "id": "b",
            "text": "기사"
          },
          {
            "id": "c",
            "text": "초보 기사"
          },
          {
            "id": "d",
            "text": "에러 발생"
          }
        ],
        "correctChoiceId": "b"
      }
    }
  },
  {
    "id": "J1-2",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-io",
    "sectionTitle": "ex01~02: 출력 · 변수(let/const) · 자료형 · 형 변환",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "백틱(`) 템플릿 리터럴로 인사말 출력하기 (ex01)",
    "conceptTag": "백틱(`) · ${변수} · console.log()",
    "story": "수업 `ex01prac.html`의 마지막 실습입니다! 파이썬의 `f\"...\"`처럼 JavaScript에서는 **백틱( ` )**으로 문자열을 감싸고 변수 자리에 **`${변수명}`**을 적으면 글자와 변수를 깔끔하게 합쳐 출력할 수 있습니다.\n(백틱 ` 기호는 영문 상태에서 키보드 숫자 1 왼쪽 ~ 키를 누르면 입력됩니다.)",
    "goal": "변수 name(\"리아\")을 템플릿 리터럴 안에 넣어 `반갑습니다. 리아 님 즐거운 하루 되세요.`가 출력되도록 빈칸(___)을 채우세요.",
    "providedData": "let name = \"리아\";",
    "expectedOutput": "반갑습니다. 리아 님 즐거운 하루 되세요.",
    "starterCode": "let name = \"리아\";\n// 빈칸(___)을 지우고 이름 변수 name을 넣어 보세요\nconsole.log(`반갑습니다. ${___} 님 즐거운 하루 되세요.`);\n",
    "solutionCode": "let name = \"리아\";\nconsole.log(`반갑습니다. ${name} 님 즐거운 하루 되세요.`);",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "반갑습니다. 리아 님 즐거운 하루 되세요."
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "템플릿 리터럴 ${변수} 사용법",
        "body": "백틱(`) 문자열 안에서 `${...}` 안에 변수 이름을 넣으면, 그 자리가 변수의 값으로 자동 치환되어 출력됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "다른 변수로 보는 템플릿 리터럴 출력",
        "body": "작은따옴표가 아닌 백틱(`)을 써야 `${...}`가 동작합니다.",
        "codeExample": "let city = \"광주\";\nconsole.log(`여기는 ${city} 입니다.`);\n// 출력: 여기는 광주 입니다."
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "빈칸(___)에 들어갈 변수 이름",
        "body": "첫 줄에 선언된 변수 이름이 `name`이므로 `${___}`의 ___을 지우고 `name`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`${name}` 자리에 `\"리아\"`가 들어가 예상 문장과 글자·띄어쓰기가 정확히 일치하게 출력됩니다.",
        "codeExample": "let name = \"리아\";\nconsole.log(`반갑습니다. ${name} 님 즐거운 하루 되세요.`);"
      }
    ],
    "sourceRef": "JavaScript/ex01prac.html — 템플릿 리터럴 인사말 실습",
    "verified": true,
    "baseXp": 40,
    "baseCoins": 35,
    "variant": {
      "titleSuffix": "변형: 이름과 나이 한 줄 출력",
      "story": "수업 ex01 템플릿 리터럴 변형 실습입니다. 두 변수를 백틱 문자열로 출력해 보세요.",
      "goal": "name(\"민수\")과 age(25)를 이용해 `민수(25세)`를 console.log로 출력하세요.",
      "providedData": "let name = \"민수\";\nlet age = 25;",
      "expectedOutput": "민수(25세)",
      "starterCode": "let name = \"민수\";\nlet age = 25;\n// 백틱(`)과 ${}를 사용해 민수(25세)를 출력하세요\nconsole.log(___);\n",
      "solutionCode": "let name = \"민수\";\nlet age = 25;\nconsole.log(`${name}(${age}세)`);",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "민수(25세)"
        ]
      }
    }
  },
  {
    "id": "J1-3",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-io",
    "sectionTitle": "ex01~02: 출력 · 변수(let/const) · 자료형 · 형 변환",
    "orderInStage": 3,
    "type": "predict",
    "bossTier": "none",
    "title": "숫자 + 문자열 자동 형 변환 예측 (ex02)",
    "conceptTag": "자동 형 변환 · typeof",
    "story": "수업 `ex02자료형.html` 핵심 포인트! JavaScript에서 숫자 `10`과 문자열 `'10'`을 `+`로 더하면, 숫자가 문자열로 **자동 형 변환**되어 덧셈이 아니라 글자 이어 붙이기가 일어납니다!",
    "goal": "아래 `console.log(10 + '10')`이 출력할 결과를 선택하세요.",
    "providedData": "console.log(10 + '10');",
    "expectedOutput": "숫자와 문자열의 + 연산 결과를 예측합니다.",
    "starterCode": "console.log(10 + '10');\n",
    "solutionCode": "console.log(10 + '10');",
    "grading": {
      "mode": "predict_choice",
      "choices": [
        {
          "id": "a",
          "text": "20"
        },
        {
          "id": "b",
          "text": "1010"
        },
        {
          "id": "c",
          "text": "10 10"
        },
        {
          "id": "d",
          "text": "에러 발생"
        }
      ],
      "correctChoiceId": "b"
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "JS의 + 연산자와 자동 형 변환",
        "body": "파이썬에서는 `10 + \"10\"`이 TypeError가 나지만, JavaScript에서는 한쪽이 문자열이면 다른 숫자도 문자열로 자동 변환해 이어 붙입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "자동 형 변환 예시",
        "body": "문자열이 섞인 `+` 연산은 글자 연결이 됩니다.",
        "codeExample": "console.log(5 + '3');   // 출력: 53\nconsole.log('점수:' + 90); // 출력: 점수:90"
      },
      {
        "level": 3,
        "label": "3단계 · 핵심 확인",
        "title": "10과 '10'을 이어 붙이면?",
        "body": "숫자 10이 문자열 '10'으로 바뀌어 '10' + '10' = '1010'이 됩니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "정답: B (1010)",
        "body": "그래서 `prompt()`로 입력받은 숫자 문자열을 진짜 덧셈하려면 반드시 `Number()`나 `parseInt()`로 강제 형 변환을 해야 합니다!",
        "codeExample": "// 출력 결과\n1010"
      }
    ],
    "sourceRef": "JavaScript/ex02자료형.html — 자동 형 변환(10 + \"10\")",
    "verified": true,
    "baseXp": 40,
    "baseCoins": 35,
    "variant": {
      "titleSuffix": "변형: typeof 결과 예측",
      "story": "수업 ex02의 typeof 연산자 변형 문제입니다. 문자열의 자료형 이름을 예측해 보세요.",
      "goal": "아래 코드가 출력할 결과를 선택하세요.",
      "providedData": "let str1 = 'front';\nconsole.log(typeof(str1));",
      "expectedOutput": "str1 변수의 자료형 이름이 소문자 영어로 출력됩니다.",
      "starterCode": "let str1 = 'front';\nconsole.log(typeof(str1));\n",
      "solutionCode": "let str1 = 'front';\nconsole.log(typeof(str1));",
      "grading": {
        "mode": "predict_choice",
        "choices": [
          {
            "id": "a",
            "text": "str"
          },
          {
            "id": "b",
            "text": "string"
          },
          {
            "id": "c",
            "text": "text"
          },
          {
            "id": "d",
            "text": "front"
          }
        ],
        "correctChoiceId": "b"
      }
    }
  },
  {
    "id": "J1-4",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-io",
    "sectionTitle": "ex01~02: 출력 · 변수(let/const) · 자료형 · 형 변환",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "문자열을 숫자로 강제 형 변환해 더하기 (ex02)",
    "conceptTag": "Number() · parseInt()",
    "story": "수업 `ex02자료형.html`의 형 변환 실습입니다! `prompt()`로 받은 값은 항상 **문자열**이라서 그대로 더하면 `\"15\" + \"27\" = \"1527\"`이 되어 버립니다.\n진짜 숫자 덧셈(`42`)을 하려면 **`Number(문자열)`** 또는 **`parseInt(문자열)`**로 숫자로 강제 형 변환을 해야 합니다!",
    "goal": "문자열 변수 num5(\"15\")와 num6(\"27\")를 숫자로 변환해 더한 결과 `두 숫자를 더한 결과 : 42`가 출력되도록 빈칸(___)을 채우세요.",
    "providedData": "let num5 = \"15\";\nlet num6 = \"27\";",
    "expectedOutput": "두 숫자를 더한 결과 : 42",
    "starterCode": "let num5 = \"15\";\nlet num6 = \"27\";\n// 빈칸(___)에 문자열을 숫자로 바꾸는 변환 함수(Number 또는 parseInt)를 넣으세요\nconsole.log(`두 숫자를 더한 결과 : ${___(num5) + ___(num6)}`);\n",
    "solutionCode": "let num5 = \"15\";\nlet num6 = \"27\";\nconsole.log(`두 숫자를 더한 결과 : ${Number(num5) + Number(num6)}`);",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "두 숫자를 더한 결과 : 42"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "문자열 → 숫자 강제 형 변환 함수 2가지",
        "body": "수업 ex02에서 배운 숫자 변환 함수는 `Number(값)`과 `parseInt(값)`(정수 변환)이 있습니다. 둘 다 `\"15\"`를 숫자 `15`로 바꿔 줍니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "Number()와 parseInt() 변환 예시",
        "body": "문자열 두 개를 숫자로 바꿔 더하는 예시입니다.",
        "codeExample": "let a = \"10\";\nlet b = \"20\";\nconsole.log(Number(a) + Number(b));     // 30\nconsole.log(parseInt(a) + parseInt(b)); // 30"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "두 빈칸(___) 채우기",
        "body": "두 빈칸 모두 `Number` (또는 `parseInt`)로 바꾸면 `${Number(num5) + Number(num6)}`이 42로 계산됩니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`Number(\"15\") + Number(\"27\")`이 `15 + 27 = 42`가 되어 `\"두 숫자를 더한 결과 : 42\"`가 정확히 출력됩니다.",
        "codeExample": "let num5 = \"15\";\nlet num6 = \"27\";\nconsole.log(`두 숫자를 더한 결과 : ${Number(num5) + Number(num6)}`);"
      }
    ],
    "sourceRef": "JavaScript/ex02자료형.html — 강제 형 변환(Number/parseInt) 실습",
    "verified": true,
    "baseXp": 45,
    "baseCoins": 40,
    "variant": {
      "titleSuffix": "변형: parseFloat 실수 덧셈",
      "story": "수업 ex02의 parseFloat 변형 실습입니다. 소수점이 있는 문자열은 parseInt가 아니라 parseFloat로 변환해야 합니다.",
      "goal": "a(\"10.5\")와 b(\"2.5\")를 실수로 변환해 더한 값 13을 console.log로 출력하세요.",
      "providedData": "let a = \"10.5\";\nlet b = \"2.5\";",
      "expectedOutput": "13",
      "starterCode": "let a = \"10.5\";\nlet b = \"2.5\";\n// parseFloat 또는 Number로 실수 변환 후 합계를 출력하세요\nconsole.log(___);\n",
      "solutionCode": "let a = \"10.5\";\nlet b = \"2.5\";\nconsole.log(parseFloat(a) + parseFloat(b));",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "13"
        ]
      }
    }
  },
  {
    "id": "J1-5",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-io",
    "sectionTitle": "ex01~02: 출력 · 변수(let/const) · 자료형 · 형 변환",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "J1A 보스: 실수 변환과 소수점 자리 맞추기 (.toFixed) (ex02)",
    "conceptTag": "parseFloat() · .toFixed(2)",
    "story": "첫 번째 구간 보스전(수업 `ex02자료형.html` 총정리)! 소수점이 있는 문자열 `\"3.14159\"`를 실수로 바꿀 때는 **`parseFloat()`**, 숫자를 원하는 소수점 자리수까지 문자열로 고정할 때는 **`.toFixed(자리수)`**를 사용합니다.",
    "goal": "문자열 piStr(\"3.14159\")를 실수로 변환해 2를 곱한 뒤, 소수점 둘째 자리까지(`6.28`) 출력하도록 빈칸(___)을 채우세요.",
    "providedData": "let piStr = \"3.14159\";",
    "expectedOutput": "결과 : 6.28",
    "starterCode": "let piStr = \"3.14159\";\nlet doubled = parseFloat(piStr) * 2;\n// 빈칸(___)에 소수점 2자리까지 고정하는 숫자 메서드를 적으세요\nconsole.log(`결과 : ${doubled.___(2)}`);\n",
    "solutionCode": "let piStr = \"3.14159\";\nlet doubled = parseFloat(piStr) * 2;\nconsole.log(`결과 : ${doubled.toFixed(2)}`);",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "결과 : 6.28"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "소수점 자릿수 고정 메서드",
        "body": "수업 ex02에서 `let num11 = 3.14; console.log(num11.toFixed(2));`처럼 원하는 소수점 자리만큼 표현하는 메서드를 배웠습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": ".toFixed(자리수) 예시",
        "body": "숫자 뒤에 `.toFixed(자릿수)`를 붙이면 반올림된 고정 소수점 문자열이 됩니다.",
        "codeExample": "let avg = 85.6666;\nconsole.log(avg.toFixed(1)); // \"85.7\"\nconsole.log(avg.toFixed(2)); // \"85.67\""
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "카멜케이스 철자 확인",
        "body": "`doubled.___(2)`의 빈칸에 대문자 F에 주의해 `toFixed`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`parseFloat(\"3.14159\") * 2`는 `6.28318`이며 `.toFixed(2)`가 소수 둘째 자리 `\"6.28\"`로 정리해 출력합니다.",
        "codeExample": "let piStr = \"3.14159\";\nlet doubled = parseFloat(piStr) * 2;\nconsole.log(`결과 : ${doubled.toFixed(2)}`);"
      }
    ],
    "sourceRef": "JavaScript/ex02자료형.html — parseFloat · toFixed() 보스",
    "verified": true,
    "baseXp": 95,
    "baseCoins": 90,
    "boss": {
      "id": "golem_slate",
      "name": "J1A 형변환 골렘",
      "title": "JavaScript ex01~02 보스",
      "maxHp": 190,
      "introLine": "변수와 형 변환의 기초를 완벽히 이해했는지 시험해 보겠다!",
      "defeatLine": "수업 핵심 개념을 정확히 익혔구나! 다음 단원으로 나아가자!",
      "dropItemIds": []
    },
    "variant": {
      "titleSuffix": "변형: parseInt 정수 부분만 꺼내기",
      "story": "수업 ex02 변형 실습입니다. 실수 문자열에서 정수 부분만 꺼내 출력해 보세요.",
      "goal": "let raw = \"19.8\"; 에서 소수점을 버린 정수 19를 parseInt로 출력하세요.",
      "providedData": "let raw = \"19.8\";",
      "expectedOutput": "19",
      "starterCode": "let raw = \"19.8\";\n// parseInt로 정수 부분만 출력하세요\nconsole.log(___);\n",
      "solutionCode": "let raw = \"19.8\";\nconsole.log(parseInt(raw));",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "19"
        ]
      }
    }
  },
  {
    "id": "J1-6",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-op",
    "sectionTitle": "ex03~04: 연산자(몫·===·삼항) · 조건문(if · else if · switch)",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "산술 연산자로 백의 자리 이하 버리기 (ex03)",
    "conceptTag": "산술 연산자 · parseInt(몫)",
    "story": "수업 `ex03연산자.html`의 대표 실습입니다! Java와 달리 JavaScript에서 `315 / 100`은 `3`이 아니라 실수 `3.15`가 됩니다.\n그래서 몫 `3`만 얻으려면 **`parseInt(num / 100)`**으로 소수점을 버린 뒤 `* 100`을 곱해 `300`을 만듭니다!",
    "goal": "num(315)의 백의 자리 이하(십의 자리·일의 자리)를 버려 `백의 자리 이하 버린 결과 >> 300`을 출력하도록 빈칸(___)을 채우세요.",
    "providedData": "let num = 315;",
    "expectedOutput": "백의 자리 이하 버린 결과 >> 300",
    "starterCode": "let num = 315;\n// 빈칸(___)에 315를 100으로 나눈 정수 몫을 구하는 식을 적으세요\nlet result = ___(num / 100) * 100;\nconsole.log(\"백의 자리 이하 버린 결과 >>\", result);\n",
    "solutionCode": "let num = 315;\nlet result = parseInt(num / 100) * 100;\nconsole.log(\"백의 자리 이하 버린 결과 >>\", result);",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "백의 자리 이하 버린 결과 >> 300"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "JS 나눗셈(/)과 정수 몫 구하기",
        "body": "`315 / 100`은 `3.15`입니다. 여기서 소수점 아래 `.15`를 버려 정수 `3`을 만든 뒤 `100`을 곱하면 `300`이 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "parseInt로 정수 몫 구하기 예시",
        "body": "수업 ex03에서 `console.log(parseInt(11 / 5));` → `2`처럼 몫을 구했습니다.",
        "codeExample": "let n = 478;\nconsole.log(parseInt(n / 100) * 100); // 400"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "정수 변환 함수 이름",
        "body": "빈칸에 `parseInt` (또는 `Math.floor`)를 적으면 `parseInt(3.15) * 100 = 300`이 됩니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`parseInt(num / 100)`이 3이 되고 `* 100`을 곱해 300이 출력됩니다.",
        "codeExample": "let num = 315;\nlet result = parseInt(num / 100) * 100;\nconsole.log(\"백의 자리 이하 버린 결과 >>\", result);"
      }
    ],
    "sourceRef": "JavaScript/ex03연산자.html — 백의 자리 이하 버리기 실습",
    "verified": true,
    "baseXp": 45,
    "baseCoins": 40,
    "variant": {
      "titleSuffix": "변형: 일의 자리 1로 바꾸기",
      "story": "수업 ex03 나눗셈 몫 응용 실습입니다. 일의 자리를 버리고 1을 더해 보세요.",
      "goal": "let num = 456; 의 일의 자리를 버리고 1을 더해 451을 출력하세요.",
      "providedData": "let num = 456;",
      "expectedOutput": "451",
      "starterCode": "let num = 456;\n// parseInt(num / 10) * 10 + 1을 이용해 451을 출력하세요\nconsole.log(___);\n",
      "solutionCode": "let num = 456;\nconsole.log(parseInt(num / 10) * 10 + 1);",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "451"
        ]
      }
    }
  },
  {
    "id": "J1-7",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-op",
    "sectionTitle": "ex03~04: 연산자(몫·===·삼항) · 조건문(if · else if · switch)",
    "orderInStage": 7,
    "type": "predict",
    "bossTier": "none",
    "title": "동등(==) vs 일치(===)와 논리 연산자 예측 (ex03)",
    "conceptTag": "=== 일치 연산자 · && · ||",
    "story": "수업 `ex03연산자.html` 핵심 비교!\n- **`==` (동등 연산자)**: 자료형이 달라도 자동으로 변환해 값만 비교 (`20 == '20'` → `true`)\n- **`===` (일치 연산자)**: 값과 **자료형까지 모두 같아야** `true` (`20 === '20'` → `false`)",
    "goal": "아래 코드가 출력할 두 줄의 결과를 정확히 골라 보세요.",
    "providedData": "let num6 = 20;\nlet num7 = '20';\nconsole.log(num6 === num7);\nconsole.log(10 > 8 || 3 > 20);",
    "expectedOutput": "첫 줄은 일치(===) 비교 결과, 둘째 줄은 OR(||) 논리 연산 결과입니다.",
    "starterCode": "let num6 = 20;\nlet num7 = '20';\nconsole.log(num6 === num7);\nconsole.log(10 > 8 || 3 > 20);\n",
    "solutionCode": "let num6 = 20;\nlet num7 = '20';\nconsole.log(num6 === num7);\nconsole.log(10 > 8 || 3 > 20);",
    "grading": {
      "mode": "predict_choice",
      "choices": [
        {
          "id": "a",
          "text": "true / true"
        },
        {
          "id": "b",
          "text": "false / true"
        },
        {
          "id": "c",
          "text": "true / false"
        },
        {
          "id": "d",
          "text": "false / false"
        }
      ],
      "correctChoiceId": "b"
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "=== 와 || 의 동작 원리",
        "body": "`num6`은 숫자(Number) 20이고 `num7`은 문자열(String) '20'입니다. 자료형이 다르므로 `===`는 거짓! 그리고 `||`(OR)는 양쪽 중 하나라도 참이면 참입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "비교·논리 연산 결과 예시",
        "body": "일치 연산자와 OR 연산자 결과 예시입니다.",
        "codeExample": "5 === '5';        // false (숫자 vs 문자열)\n3 > 1 || 1 > 9;   // true (왼쪽이 참이므로 전체 참)"
      },
      {
        "level": 3,
        "label": "3단계 · 핵심 확인",
        "title": "두 줄 각각 확인하기",
        "body": "첫째 줄 `20 === '20'`은 `false`, 둘째 줄 `10 > 8`(true) `||` `3 > 20`(false)는 `true`입니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "정답: B (false / true)",
        "body": "실무에서는 의도치 않은 자동 형 변환 버그를 막기 위해 `==`보다 `===` 사용을 권장합니다.",
        "codeExample": "// 출력 결과\nfalse\ntrue"
      }
    ],
    "sourceRef": "JavaScript/ex03연산자.html — 일치연산자(===) · 논리연산자(||)",
    "verified": true,
    "baseXp": 45,
    "baseCoins": 40,
    "variant": {
      "titleSuffix": "변형: NOT(!)과 AND(&&) 예측",
      "story": "수업 ex03의 !와 && 논리 연산자 변형 문제입니다.",
      "goal": "아래 코드의 출력 결과를 선택하세요.",
      "providedData": "console.log(!(3 > 2));\nconsole.log(3 > 2 && 5 < 4);",
      "expectedOutput": "!(참)과 (참 && 거짓)의 결과가 차례로 출력됩니다.",
      "starterCode": "console.log(!(3 > 2));\nconsole.log(3 > 2 && 5 < 4);\n",
      "solutionCode": "console.log(!(3 > 2));\nconsole.log(3 > 2 && 5 < 4);",
      "grading": {
        "mode": "predict_choice",
        "choices": [
          {
            "id": "a",
            "text": "true / true"
          },
          {
            "id": "b",
            "text": "false / true"
          },
          {
            "id": "c",
            "text": "true / false"
          },
          {
            "id": "d",
            "text": "false / false"
          }
        ],
        "correctChoiceId": "d"
      }
    }
  },
  {
    "id": "J1-8",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-op",
    "sectionTitle": "ex03~04: 연산자(몫·===·삼항) · 조건문(if · else if · switch)",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "삼항 연산자(? :)로 짝수·홀수 판별 출력 (ex03)",
    "conceptTag": "삼항 연산자 (조건 ? 참 : 거짓)",
    "story": "수업 `ex03연산자.html`의 마지막 삼항 연산자 실습입니다!\n**`조건 ? 참일때값 : 거짓일때값`** 형태로, 조건이 참이면 물음표(?) 뒤의 값이, 거짓이면 콜론(:) 뒤의 값이 선택됩니다.",
    "goal": "num(8)이 2로 나누어떨어지면 `8은(는) 짝수`, 아니면 `8은(는) 홀수`가 출력되도록 빈칸(___)을 채우세요.",
    "providedData": "let num = 8;",
    "expectedOutput": "8은(는) 짝수",
    "starterCode": "let num = 8;\n// 빈칸(___)에 짝수(나머지가 0)인지 검사하는 나머지 연산식을 적으세요\nlet msg = num % 2 === ___ ? `${num}은(는) 짝수` : `${num}은(는) 홀수`;\nconsole.log(msg);\n",
    "solutionCode": "let num = 8;\nlet msg = num % 2 === 0 ? `${num}은(는) 짝수` : `${num}은(는) 홀수`;\nconsole.log(msg);",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "8은(는) 짝수"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "짝수 판별 공식 (num % 2)",
        "body": "`%`는 나눗셈의 나머지를 구하는 연산자입니다. 짝수는 2로 나누었을 때 나머지가 얼마일까요?"
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "삼항 연산자 조건 출력 예시",
        "body": "점수가 60 이상이면 합격, 아니면 불합격을 출력하는 예시입니다.",
        "codeExample": "let score = 75;\nlet res = score >= 60 ? '합격' : '불합격';\nconsole.log(res); // 합격"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "나머지 비교 숫자",
        "body": "2로 나눈 나머지가 `0`이면 짝수입니다. 빈칸에 숫자 `0`을 넣으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`8 % 2 === 0`이 참(true)이므로 물음표 뒤의 `8은(는) 짝수`가 선택되어 출력됩니다.",
        "codeExample": "let num = 8;\nlet msg = num % 2 === 0 ? `${num}은(는) 짝수` : `${num}은(는) 홀수`;\nconsole.log(msg);"
      }
    ],
    "sourceRef": "JavaScript/ex03연산자.html — 삼항연산자 짝수·홀수 실습",
    "verified": true,
    "baseXp": 45,
    "baseCoins": 40,
    "variant": {
      "titleSuffix": "변형: 성인·미성년자 삼항 판별",
      "story": "수업 ex03 삼항 연산자 변형 실습입니다.",
      "goal": "age(22)가 20 이상이면 \"성인\", 미만이면 \"미성년자\"를 console.log로 출력하세요.",
      "providedData": "let age = 22;",
      "expectedOutput": "성인",
      "starterCode": "let age = 22;\n// 삼항 연산자로 성인 여부를 출력하세요\nconsole.log(___);\n",
      "solutionCode": "let age = 22;\nconsole.log(age >= 20 ? \"성인\" : \"미성년자\");",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "성인"
        ]
      }
    }
  },
  {
    "id": "J1-9",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-op",
    "sectionTitle": "ex03~04: 연산자(몫·===·삼항) · 조건문(if · else if · switch)",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "if ~ else문으로 2와 6의 공배수 판별하기 (ex04)",
    "conceptTag": "if ~ else · && 공배수 조건",
    "story": "수업 `ex04조건문.html`의 공배수 실습입니다!\n어떤 숫자가 **2의 배수이면서 동시에 6의 배수**인지 확인하려면 두 조건을 **`&&`(AND 연산자)**로 묶어 `if` 문에 넣습니다.",
    "goal": "num1(12)이 2의 배수이고 동시에 6의 배수이면 `2와 6의 배수입니다.`를 출력하도록 빈칸(___)에 논리 연산자를 채우세요.",
    "providedData": "let num1 = 12;",
    "expectedOutput": "2와 6의 배수입니다.",
    "starterCode": "let num1 = 12;\n// 빈칸(___)에 \"두 조건이 모두 참일 때\"를 뜻하는 AND 연산자를 넣으세요\nif (num1 % 2 === 0 ___ num1 % 6 === 0) {\n  console.log(\"2와 6의 배수입니다.\");\n} else {\n  console.log(\"2와 6의 배수가 아닙니다.\");\n}\n",
    "solutionCode": "let num1 = 12;\nif (num1 % 2 === 0 && num1 % 6 === 0) {\n  console.log(\"2와 6의 배수입니다.\");\n} else {\n  console.log(\"2와 6의 배수가 아닙니다.\");\n}",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "2와 6의 배수입니다."
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "두 조건을 동시에 만족하는 연산자",
        "body": "파이썬에서는 `and`라고 쓰지만, JavaScript에서는 기호 두 개를 붙여 AND를 표현합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "if ~ else와 && 사용 예시",
        "body": "3과 5의 공배수를 판별하는 예시입니다.",
        "codeExample": "let n = 15;\nif (n % 3 === 0 && n % 5 === 0) {\n  console.log(\"3과 5의 공배수\");\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "AND 연산자 기호",
        "body": "빈칸에 `&&`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`12 % 2 === 0`(true)과 `12 % 6 === 0`(true)이 `&&`로 연결되어 참이므로 if 블록이 실행됩니다.",
        "codeExample": "let num1 = 12;\nif (num1 % 2 === 0 && num1 % 6 === 0) {\n  console.log(\"2와 6의 배수입니다.\");\n} else {\n  console.log(\"2와 6의 배수가 아닙니다.\");\n}"
      }
    ],
    "sourceRef": "JavaScript/ex04조건문.html — if~else 공배수 실습",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: switch문 짝수·홀수 판별",
      "story": "수업 ex04의 switch-case 변형 실습입니다.",
      "goal": "sw_num(8)을 2로 나눈 나머지에 따라 0이면 \"짝수입니다.\", 1이면 \"홀수입니다.\"를 출력하세요.",
      "providedData": "let sw_num = 8;",
      "expectedOutput": "짝수입니다.",
      "starterCode": "let sw_num = 8;\nswitch (sw_num % 2) {\n  case ___:\n    console.log(\"짝수입니다.\");\n    break;\n  case 1:\n    console.log(\"홀수입니다.\");\n    break;\n}\n",
      "solutionCode": "let sw_num = 8;\nswitch (sw_num % 2) {\n  case 0:\n    console.log(\"짝수입니다.\");\n    break;\n  case 1:\n    console.log(\"홀수입니다.\");\n    break;\n}",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "짝수입니다."
        ]
      }
    }
  },
  {
    "id": "J1-10",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-op",
    "sectionTitle": "ex03~04: 연산자(몫·===·삼항) · 조건문(if · else if · switch)",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "J1B 보스: 다중 if문 국·영·수 총점·평균·학점 계산 (ex04)",
    "conceptTag": "if ~ else if ~ else 종합",
    "story": "두 번째 구간 보스전! 수업 `ex04조건문.html`의 **국·영·수 3과목 총점, 평균, 학점 계산 실습** 그대로입니다!\n평균이 90 이상이면 A, 80 이상이면 B, 70 이상이면 C, 그 미만이면 F를 출력합니다.",
    "goal": "국어(85)·영어(80)·수학(84)의 총점, 정수 평균(parseInt), 그리고 학점을 순서대로 3줄 출력하도록 빈칸(___)에 B학점 기준 조건을 채우세요.",
    "providedData": "let kor = 85, eng = 80, math = 84;\n// 총점 = 249, 정수 평균 = 83 → B학점",
    "expectedOutput": "총점 : 249\n평균 : 83\n당신의 평균은 83이고 B학점 입니다.",
    "starterCode": "let kor = 85;\nlet eng = 80;\nlet math = 84;\nlet total = kor + eng + math;\nlet avg = parseInt(total / 3);\n\nconsole.log(`총점 : ${total}`);\nconsole.log(`평균 : ${avg}`);\n\nif (avg >= 90) {\n  console.log(`당신의 평균은 ${avg}이고 A학점 입니다.`);\n// 빈칸(___)에 B학점 기준(80 이상) 조건을 완성하세요\n} else if (avg >= ___) {\n  console.log(`당신의 평균은 ${avg}이고 B학점 입니다.`);\n} else if (avg >= 70) {\n  console.log(`당신의 평균은 ${avg}이고 C학점 입니다.`);\n} else {\n  console.log(`당신의 평균은 ${avg}이고 F학점 입니다.`);\n}\n",
    "solutionCode": "let kor = 85;\nlet eng = 80;\nlet math = 84;\nlet total = kor + eng + math;\nlet avg = parseInt(total / 3);\n\nconsole.log(`총점 : ${total}`);\nconsole.log(`평균 : ${avg}`);\n\nif (avg >= 90) {\n  console.log(`당신의 평균은 ${avg}이고 A학점 입니다.`);\n} else if (avg >= 80) {\n  console.log(`당신의 평균은 ${avg}이고 B학점 입니다.`);\n} else if (avg >= 70) {\n  console.log(`당신의 평균은 ${avg}이고 C학점 입니다.`);\n} else {\n  console.log(`당신의 평균은 ${avg}이고 F학점 입니다.`);\n}",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "총점 : 249",
        "평균 : 83",
        "당신의 평균은 83이고 B학점 입니다."
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "다중 if ~ else if 조건 순서",
        "body": "90 이상은 이미 위에서 A학점으로 처리됩니다. 다음 `else if`는 B학점이 시작되는 기준 점수를 검사합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "다중 else if 학점 분기 예시",
        "body": "높은 기준부터 내려오며 검사합니다.",
        "codeExample": "if (score >= 90) console.log(\"A\");\nelse if (score >= 80) console.log(\"B\");\nelse console.log(\"C\");"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "B학점 기준 숫자",
        "body": "B학점은 80점 이상이므로 빈칸에 숫자 `80`을 넣으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "총점 249, `parseInt(249 / 3) = 83`이 되어 `avg >= 80` 분기에 들어가 B학점이 출력됩니다.",
        "codeExample": "let kor = 85;\nlet eng = 80;\nlet math = 84;\nlet total = kor + eng + math;\nlet avg = parseInt(total / 3);\n\nconsole.log(`총점 : ${total}`);\nconsole.log(`평균 : ${avg}`);\n\nif (avg >= 90) {\n  console.log(`당신의 평균은 ${avg}이고 A학점 입니다.`);\n} else if (avg >= 80) {\n  console.log(`당신의 평균은 ${avg}이고 B학점 입니다.`);\n} else if (avg >= 70) {\n  console.log(`당신의 평균은 ${avg}이고 C학점 입니다.`);\n} else {\n  console.log(`당신의 평균은 ${avg}이고 F학점 입니다.`);\n}"
      }
    ],
    "sourceRef": "JavaScript/ex04조건문.html — 국·영·수 총점·평균·학점 보스",
    "verified": true,
    "baseXp": 100,
    "baseCoins": 95,
    "boss": {
      "id": "sphinx_string",
      "name": "J1B 조건문 스핑크스",
      "title": "JavaScript ex03~04 보스",
      "maxHp": 190,
      "introLine": "연산자와 다중 조건문으로 정확한 등급을 판정해 보아라!",
      "defeatLine": "수업 핵심 개념을 정확히 익혔구나! 다음 단원으로 나아가자!",
      "dropItemIds": []
    },
    "variant": {
      "titleSuffix": "변형: 70점대 C학점 판정",
      "story": "수업 ex04 다중 if문 변형 실습입니다.",
      "goal": "avg(74)가 90 이상 A, 80 이상 B, 70 이상 C, 그 외 F를 출력하세요.",
      "providedData": "let avg = 74;",
      "expectedOutput": "C",
      "starterCode": "let avg = 74;\n// 다중 if문으로 알맞은 학점(A/B/C/F) 1글자를 출력하세요\nif (avg >= 90) console.log(\"A\");\nelse if (avg >= 80) console.log(\"B\");\nelse if (avg >= ___) console.log(\"C\");\nelse console.log(\"F\");\n",
      "solutionCode": "let avg = 74;\nif (avg >= 90) console.log(\"A\");\nelse if (avg >= 80) console.log(\"B\");\nelse if (avg >= 70) console.log(\"C\");\nelse console.log(\"F\");",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "C"
        ]
      }
    }
  },
  {
    "id": "J1-11",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-loop",
    "sectionTitle": "ex05~06: while문 · break · 누적합 · for문",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "while문으로 1부터 5까지 반복 출력하기 (ex05)",
    "conceptTag": "while 반복문 · += 1",
    "story": "수업 `ex05while문.html` 첫 번째 예제입니다! **`while (조건)`**은 조건이 참인 동안 중괄호 안을 계속 반복합니다.\n반복 안에서 변수를 늘려 주지 않으면 무한 루프에 빠지므로 반드시 `num += 1` (또는 `num++`)으로 값을 증가시켜야 합니다!",
    "goal": "1부터 5까지 숫자가 한 줄씩 출력되도록 while문 안의 빈칸(___)에 1 증가 식을 채우세요.",
    "providedData": "let num = 1;\n// 1, 2, 3, 4, 5 순서로 5줄 출력",
    "expectedOutput": "1\n2\n3\n4\n5",
    "starterCode": "let num = 1;\nwhile (num <= 5) {\n  console.log(num);\n  // 빈칸(___)에 num을 1씩 증가시키는 코드를 적으세요\n  ___;\n}\n",
    "solutionCode": "let num = 1;\nwhile (num <= 5) {\n  console.log(num);\n  num += 1;\n}",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "1",
        "2",
        "3",
        "4",
        "5"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "while문 종료를 위한 값 증가",
        "body": "현재 `num`이 1에서 시작해 `num <= 5`인 동안 반복합니다. 한 번 출력할 때마다 `num`을 1씩 올려야 6이 되었을 때 멈춥니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "while문 기본 반복 예시",
        "body": "`num += 1` 또는 `num++` 둘 다 1 증가를 뜻합니다.",
        "codeExample": "let i = 1;\nwhile (i <= 3) {\n  console.log(i);\n  i += 1;\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "빈칸(___) 작성",
        "body": "빈칸에 `num += 1` (또는 `num++`)을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "num이 1, 2, 3, 4, 5를 출력한 뒤 6이 되면 `num <= 5`가 거짓이 되어 깔끔히 종료됩니다.",
        "codeExample": "let num = 1;\nwhile (num <= 5) {\n  console.log(num);\n  num += 1;\n}"
      }
    ],
    "sourceRef": "JavaScript/ex05while문.html — 기본 while 반복문",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: while문 카운트다운 3→1",
      "story": "수업 ex05 while문 변형 실습입니다. 3부터 1까지 거꾸로 출력해 보세요.",
      "goal": "while문으로 3, 2, 1을 한 줄씩 출력하세요.",
      "providedData": "let n = 3;",
      "expectedOutput": "3\n2\n1",
      "starterCode": "let n = 3;\nwhile (n >= 1) {\n  console.log(n);\n  // n을 1 감소시키세요\n  ___;\n}\n",
      "solutionCode": "let n = 3;\nwhile (n >= 1) {\n  console.log(n);\n  n--;\n}",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "3",
          "2",
          "1"
        ]
      }
    }
  },
  {
    "id": "J1-12",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-loop",
    "sectionTitle": "ex05~06: while문 · break · 누적합 · for문",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "while(true)와 break로 0 입력 전까지 합계 구하기 (ex05)",
    "conceptTag": "while(true) · break · 누적합",
    "story": "수업 `ex05while문.html`의 누적합 실습입니다! 입력 목록 `[10, 20, 5, 0, 100]`을 앞에서부터 읽으며 `sum`에 더하다가, **`0`을 만나면 `break`로 반복을 즉시 종료**하고 최종 합계(`35`)를 출력합니다.",
    "goal": "입력 값이 0이면 반복문을 즉시 탈출하고 `최종 결과 : 35`가 출력되도록 빈칸(___)에 탈출 키워드를 채우세요.",
    "providedData": "let inputs = [10, 20, 5, 0, 100];\n// 0을 만나면 뒤의 100은 더하지 않고 종료",
    "expectedOutput": "최종 결과 : 35\n프로그램을 종료합니다.",
    "starterCode": "let inputs = [10, 20, 5, 0, 100];\nlet sum = 0;\nlet idx = 0;\n\nwhile (true) {\n  let num10 = inputs[idx];\n  if (num10 === 0) {\n    // 빈칸(___)에 반복문을 즉시 빠져나가는 키워드를 넣으세요\n    ___;\n  }\n  sum += num10;\n  idx++;\n}\nconsole.log(`최종 결과 : ${sum}`);\nconsole.log(\"프로그램을 종료합니다.\");\n",
    "solutionCode": "let inputs = [10, 20, 5, 0, 100];\nlet sum = 0;\nlet idx = 0;\n\nwhile (true) {\n  let num10 = inputs[idx];\n  if (num10 === 0) {\n    break;\n  }\n  sum += num10;\n  idx++;\n}\nconsole.log(`최종 결과 : ${sum}`);\nconsole.log(\"프로그램을 종료합니다.\");",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "최종 결과 : 35",
        "프로그램을 종료합니다."
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "while(true) 무한 반복을 멈추는 방법",
        "body": "조건이 항상 `true`인 while문은 안에서 종료 조건(`num10 === 0`)을 만났을 때 강제로 반복을 끊어 주는 키워드가 반드시 필요합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "if + break 종료 패턴",
        "body": "특정 값을 만나면 즉시 반복을 끝내는 예시입니다.",
        "codeExample": "let i = 1;\nwhile (true) {\n  if (i === 5) break;\n  i++;\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "탈출 키워드 입력",
        "body": "빈칸에 `break`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "10 + 20 + 5 = 35가 누적된 뒤 0을 만나 `break`로 탈출하므로 뒤의 100은 더해지지 않고 종료됩니다.",
        "codeExample": "let inputs = [10, 20, 5, 0, 100];\nlet sum = 0;\nlet idx = 0;\n\nwhile (true) {\n  let num10 = inputs[idx];\n  if (num10 === 0) {\n    break;\n  }\n  sum += num10;\n  idx++;\n}\nconsole.log(`최종 결과 : ${sum}`);\nconsole.log(\"프로그램을 종료합니다.\");"
      }
    ],
    "sourceRef": "JavaScript/ex05while문.html — while(true) + break 누적합 실습",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 음수 전까지 합산",
      "story": "수업 ex05 break 변형 실습입니다.",
      "goal": "배열 [4, 6, -1, 50]에서 음수(< 0)를 만나면 멈추고 그 전까지의 합 10을 출력하세요.",
      "providedData": "let nums = [4, 6, -1, 50];",
      "expectedOutput": "10",
      "starterCode": "let nums = [4, 6, -1, 50];\nlet sum = 0, i = 0;\nwhile (i < nums.length) {\n  if (nums[i] < 0) ___;\n  sum += nums[i];\n  i++;\n}\nconsole.log(sum);\n",
      "solutionCode": "let nums = [4, 6, -1, 50];\nlet sum = 0, i = 0;\nwhile (i < nums.length) {\n  if (nums[i] < 0) break;\n  sum += nums[i];\n  i++;\n}\nconsole.log(sum);",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "10"
        ]
      }
    }
  },
  {
    "id": "J1-13",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-loop",
    "sectionTitle": "ex05~06: while문 · break · 누적합 · for문",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "목표 몸무게 감량 시뮬레이션 (-= 복합대입) (ex05)",
    "conceptTag": "while · -= 복합대입 · 달성 분기",
    "story": "수업 `ex05while문.html` 맨 아래에 직접 작성하셨던 **목표 몸무게 감량 실습**입니다!\n현재 몸무게 `b1`(70kg)에서 주차별 감량 무게 `[3, 4, 5]`를 **`-=`**로 빼면서 `goal`(60kg) 이하가 되면 달성 메시지를 출력하고 종료합니다!",
    "goal": "현재 몸무게 b1에서 이번 주 감량 f1을 빼도록 복합대입 연산자 빈칸(___)을 채워 주차별 결과와 달성 메시지를 출력하세요.",
    "providedData": "let b1 = 70; // 현재 몸무게\nlet goal = 60; // 목표 몸무게\nlet losses = [3, 4, 5]; // 1~3주차 감량",
    "expectedOutput": "1주차 몸무게 : 67kg\n2주차 몸무게 : 63kg\n3주차 몸무게 : 58kg\n60kg 달성!!",
    "starterCode": "let b1 = 70;\nlet goal = 60;\nlet losses = [3, 4, 5];\nlet w1 = 1;\n\nwhile (b1 > goal) {\n  let f1 = losses[w1 - 1];\n  // 빈칸(___)에 b1에서 f1을 빼서 저장하는 복합대입 연산자를 적으세요\n  b1 ___ f1;\n  console.log(`${w1}주차 몸무게 : ${b1}kg`);\n  if (b1 <= goal) {\n    console.log(`${goal}kg 달성!!`);\n    break;\n  }\n  w1++;\n}\n",
    "solutionCode": "let b1 = 70;\nlet goal = 60;\nlet losses = [3, 4, 5];\nlet w1 = 1;\n\nwhile (b1 > goal) {\n  let f1 = losses[w1 - 1];\n  b1 -= f1;\n  console.log(`${w1}주차 몸무게 : ${b1}kg`);\n  if (b1 <= goal) {\n    console.log(`${goal}kg 달성!!`);\n    break;\n  }\n  w1++;\n}",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "1주차 몸무게 : 67kg",
        "2주차 몸무게 : 63kg",
        "3주차 몸무게 : 58kg",
        "60kg 달성!!"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "복합대입 연산자 -= 의미",
        "body": "`b1 = b1 - f1`을 줄여 쓰는 연산자입니다. 더할 때 `+=`를 쓰듯 뺄 때는 무엇을 쓸까요?"
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "체력 감소 복합대입 예시",
        "body": "기존 값에서 일정량을 빼서 다시 저장합니다.",
        "codeExample": "let hp = 100;\nhp -= 15; // hp는 85"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "복합대입 연산자 기호",
        "body": "`b1 ___ f1;`의 빈칸에 `-=`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "70 → 67 → 63 → 58kg 순서로 감량되며, 3주차에 `58 <= 60`이 되어 달성 메시지를 출력하고 종료됩니다.",
        "codeExample": "let b1 = 70;\nlet goal = 60;\nlet losses = [3, 4, 5];\nlet w1 = 1;\n\nwhile (b1 > goal) {\n  let f1 = losses[w1 - 1];\n  b1 -= f1;\n  console.log(`${w1}주차 몸무게 : ${b1}kg`);\n  if (b1 <= goal) {\n    console.log(`${goal}kg 달성!!`);\n    break;\n  }\n  w1++;\n}"
      }
    ],
    "sourceRef": "JavaScript/ex05while문.html — 목표 몸무게 감량 실습",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 목표 저축액 달성 (+=)",
      "story": "수업 ex05 복합대입 변형 실습입니다. 매달 저축해 목표액에 도달한 달을 출력해 보세요.",
      "goal": "현재 0원에서 매달 30만원씩 더해 90만원 이상이 되는 달 수(3)를 출력하세요.",
      "providedData": "let saved = 0, goal = 90, months = 0;",
      "expectedOutput": "3",
      "starterCode": "let saved = 0;\nlet goal = 90;\nlet months = 0;\nwhile (saved < goal) {\n  saved ___ 30;\n  months++;\n}\nconsole.log(months);\n",
      "solutionCode": "let saved = 0;\nlet goal = 90;\nlet months = 0;\nwhile (saved < goal) {\n  saved += 30;\n  months++;\n}\nconsole.log(months);",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "3"
        ]
      }
    }
  },
  {
    "id": "J1-14",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-loop",
    "sectionTitle": "ex05~06: while문 · break · 누적합 · for문",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "for문으로 1~15 중 3의 배수만 출력하기 (ex06)",
    "conceptTag": "for (초기화; 조건; 증감) · 배수 조건",
    "story": "수업 `ex06for문.html`의 3의 배수 예제입니다! 반복 횟수가 정해져 있을 때는 **`for (let i = 1; i <= 15; i++)`**을 사용합니다.\n1부터 15까지 돌면서 `i`를 3으로 나눈 나머지가 0인 숫자만 골라 출력해 보세요.",
    "goal": "1부터 15까지의 숫자 중 3의 배수(3, 6, 9, 12, 15)만 한 줄씩 출력하도록 조건식의 빈칸(___)을 채우세요.",
    "providedData": "범위: 1 ~ 15 (3의 배수만 출력)",
    "expectedOutput": "3\n6\n9\n12\n15",
    "starterCode": "for (let i = 1; i <= 15; i++) {\n  // 빈칸(___)에 i가 3의 배수인지 확인하는 나머지 조건식을 적으세요\n  if (i % ___ === 0) {\n    console.log(i);\n  }\n}\n",
    "solutionCode": "for (let i = 1; i <= 15; i++) {\n  if (i % 3 === 0) {\n    console.log(i);\n  }\n}",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "3",
        "6",
        "9",
        "12",
        "15"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "for문 + if 배수 필터링",
        "body": "어떤 수 `i`가 N의 배수라는 것은 `i % N === 0`(N으로 나눈 나머지가 0)이라는 뜻입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "5의 배수만 출력하는 for문 예시",
        "body": "1~20 중 5의 배수를 출력하는 예시입니다.",
        "codeExample": "for (let i = 1; i <= 20; i++) {\n  if (i % 5 === 0) console.log(i);\n}\n// 5, 10, 15, 20"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "나누는 숫자 입력",
        "body": "3의 배수를 찾는 것이므로 빈칸에 숫자 `3`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`i`가 1~15를 도는 동안 3, 6, 9, 12, 15일 때만 `i % 3 === 0`이 참이 되어 출력됩니다.",
        "codeExample": "for (let i = 1; i <= 15; i++) {\n  if (i % 3 === 0) {\n    console.log(i);\n  }\n}"
      }
    ],
    "sourceRef": "JavaScript/ex06for문.html — for문 3의 배수 출력 예제",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 10부터 6까지 거꾸로 출력",
      "story": "수업 ex06 거꾸로 도는 for문 변형 실습입니다.",
      "goal": "for문으로 10, 9, 8, 7, 6을 한 줄씩 출력하세요.",
      "providedData": "시작: 10, 끝: 6 (1씩 감소)",
      "expectedOutput": "10\n9\n8\n7\n6",
      "starterCode": "for (let i = 10; i >= 6; ___) {\n  console.log(i);\n}\n",
      "solutionCode": "for (let i = 10; i >= 6; i--) {\n  console.log(i);\n}",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "10",
          "9",
          "8",
          "7",
          "6"
        ]
      }
    }
  },
  {
    "id": "J1-15",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-loop",
    "sectionTitle": "ex05~06: while문 · break · 누적합 · for문",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "J1C 보스: 1~20 짝수의 합과 홀수의 합 구하기 (ex06)",
    "conceptTag": "for · if~else · 누적합 종합",
    "story": "세 번째 구간 보스전! 수업 `ex06for문.html`의 마지막 핵심 실습 그대로입니다!\n1부터 20까지 `for`문으로 돌면서 짝수는 `evensum`에, 홀수는 `oddsum`에 나누어 더한 뒤 두 합계를 출력합니다.",
    "goal": "1~20 중 짝수의 합(110)과 홀수의 합(100)이 출력되도록 else 블록의 빈칸(___)을 채우세요.",
    "providedData": "범위: 1 ~ 20\n• 짝수: 2, 4, ..., 20 (합 110)\n• 홀수: 1, 3, ..., 19 (합 100)",
    "expectedOutput": "짝수의 합 : 110\n홀수의 합 : 100",
    "starterCode": "let evensum = 0;\nlet oddsum = 0;\n\nfor (let i = 1; i <= 20; i++) {\n  if (i % 2 === 0) {\n    evensum += i;\n  } else {\n    // 빈칸(___)에 홀수 합계 변수 oddsum에 i를 더하는 코드를 적으세요\n    ___ += i;\n  }\n}\nconsole.log(`짝수의 합 : ${evensum}`);\nconsole.log(`홀수의 합 : ${oddsum}`);\n",
    "solutionCode": "let evensum = 0;\nlet oddsum = 0;\n\nfor (let i = 1; i <= 20; i++) {\n  if (i % 2 === 0) {\n    evensum += i;\n  } else {\n    oddsum += i;\n  }\n}\nconsole.log(`짝수의 합 : ${evensum}`);\nconsole.log(`홀수의 합 : ${oddsum}`);",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "짝수의 합 : 110",
        "홀수의 합 : 100"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "짝수 바구니와 홀수 바구니 나누어 누적하기",
        "body": "if 블록에서는 짝수를 `evensum += i;`로 누적했습니다. else 블록은 홀수 차례이므로 홀수 합계 바구니에 `i`를 더해야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "조건별 두 합계 동시 집계 예시",
        "body": "1~10 중 5 이하 합과 6 이상 합을 나누어 더하는 예시입니다.",
        "codeExample": "let low = 0, high = 0;\nfor (let i = 1; i <= 10; i++) {\n  if (i <= 5) low += i;\n  else high += i;\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "홀수 합계 변수 이름",
        "body": "둘째 줄에 선언된 변수 이름이 `oddsum`이므로 빈칸에 `oddsum`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "1~20 중 짝수(2+4+...+20=110)는 `evensum`, 홀수(1+3+...+19=100)는 `oddsum`에 각각 누적되어 출력됩니다.",
        "codeExample": "let evensum = 0;\nlet oddsum = 0;\n\nfor (let i = 1; i <= 20; i++) {\n  if (i % 2 === 0) {\n    evensum += i;\n  } else {\n    oddsum += i;\n  }\n}\nconsole.log(`짝수의 합 : ${evensum}`);\nconsole.log(`홀수의 합 : ${oddsum}`);"
      }
    ],
    "sourceRef": "JavaScript/ex06for문.html — 1~20 짝수·홀수 합 보스",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 100,
    "boss": {
      "id": "clock_loop",
      "name": "J1C 반복의 시계탑",
      "title": "JavaScript ex05~06 보스",
      "maxHp": 190,
      "introLine": "while과 for 반복문으로 정확한 누적 집계를 완성해 보아라!",
      "defeatLine": "수업 핵심 개념을 정확히 익혔구나! 다음 단원으로 나아가자!",
      "dropItemIds": []
    },
    "variant": {
      "titleSuffix": "변형: 1~10 전체 합계 구하기",
      "story": "수업 ex06 for문 누적합 변형 실습입니다.",
      "goal": "for문으로 1부터 10까지의 총합 55를 출력하세요.",
      "providedData": "범위: 1 ~ 10",
      "expectedOutput": "55",
      "starterCode": "let total = 0;\nfor (let i = 1; i <= 10; i++) {\n  total += ___;\n}\nconsole.log(total);\n",
      "solutionCode": "let total = 0;\nfor (let i = 1; i <= 10; i++) {\n  total += i;\n}\nconsole.log(total);",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "55"
        ]
      }
    }
  },
  {
    "id": "J1-16",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-arr",
    "sectionTitle": "ex07: 배열(push · pop · splice · includes · slice · 2D 배열)",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "배열 생성 · push() 추가 · for문 전체 출력 (ex07)",
    "conceptTag": "Array · push() · array.length",
    "story": "수업 `ex07배열.html` 첫 부분입니다! 빈 배열 `[]`을 만든 뒤 맨 끝에 새 데이터를 추가할 때는 **`.push(값)`**을 사용합니다.\n그리고 배열의 모든 데이터를 처음부터 끝까지 꺼낼 때는 `for (let i = 0; i < array.length; i++)` 패턴을 씁니다!",
    "goal": "배열 array에 3과 4를 push로 추가한 뒤 모든 원소(1, 2, 3, 4)를 한 줄씩 출력하도록 빈칸(___)을 채우세요.",
    "providedData": "let array = [];\narray[0] = 1; array[1] = 2;\n// 3, 4를 뒤에 추가 후 전체 출력",
    "expectedOutput": "1\n2\n3\n4",
    "starterCode": "let array = [];\narray[0] = 1;\narray[1] = 2;\n// 빈칸(___)에 배열 맨 뒤에 값을 추가하는 메서드를 넣으세요\narray.___(3);\narray.push(4);\n\nfor (let i = 0; i < array.length; i++) {\n  console.log(array[i]);\n}\n",
    "solutionCode": "let array = [];\narray[0] = 1;\narray[1] = 2;\narray.push(3);\narray.push(4);\n\nfor (let i = 0; i < array.length; i++) {\n  console.log(array[i]);\n}",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "1",
        "2",
        "3",
        "4"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "배열 끝에 데이터 넣기",
        "body": "파이썬의 `.append()`에 해당하는 JavaScript 배열 추가 메서드입니다. 바로 아래 줄 `array.push(4);`에도 힌트가 나와 있어요!"
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "push()와 length 순회 예시",
        "body": "빈 배열에 과일을 추가하고 모두 출력하는 예시입니다.",
        "codeExample": "let fruits = [];\nfruits.push(\"사과\");\nfruits.push(\"배\");\nfor (let i = 0; i < fruits.length; i++) console.log(fruits[i]);"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "배열 추가 메서드 이름",
        "body": "`array.___(3);`의 빈칸에 `push`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`array`가 `[1, 2, 3, 4]`가 되고 `for`문이 인덱스 `0`부터 `array.length - 1`(3)까지 한 줄씩 출력합니다.",
        "codeExample": "let array = [];\narray[0] = 1;\narray[1] = 2;\narray.push(3);\narray.push(4);\n\nfor (let i = 0; i < array.length; i++) {\n  console.log(array[i]);\n}"
      }
    ],
    "sourceRef": "JavaScript/ex07배열.html — 배열 생성 · push() · length 순회",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 배열 길이와 마지막 원소 출력",
      "story": "수업 ex07 배열 길이와 인덱스 변형 실습입니다.",
      "goal": "arr([\"봄\", \"여름\", \"가을\"])에 \"겨울\"을 push한 뒤 총 개수(4)를 출력하세요.",
      "providedData": "let arr = [\"봄\", \"여름\", \"가을\"];",
      "expectedOutput": "4",
      "starterCode": "let arr = [\"봄\", \"여름\", \"가을\"];\narr.push(\"겨울\");\nconsole.log(arr.___);\n",
      "solutionCode": "let arr = [\"봄\", \"여름\", \"가을\"];\narr.push(\"겨울\");\nconsole.log(arr.length);",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "4"
        ]
      }
    }
  },
  {
    "id": "J1-17",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-arr",
    "sectionTitle": "ex07: 배열(push · pop · splice · includes · slice · 2D 배열)",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "배열 요소 수정과 삭제 (pop · splice) (ex07)",
    "conceptTag": "array[idx] 수정 · pop() · splice()",
    "story": "수업 `ex07배열.html`의 수정·삭제 실습 그대로입니다!\n- 특정 위치 값 수정: `array[2] = 7`\n- 맨 마지막 원소 삭제: **`array.pop()`**\n- 원하는 위치에서 원하는 개수 삭제: **`array.splice(시작인덱스, 삭제개수)`**",
    "goal": "배열 [1, 2, 3, 4]에서 2번을 7로 바꾸고 → 마지막 원소를 pop으로 지우고 → 0번 위치 원소 1개를 splice로 지워 최종 배열 `[2, 7]`을 출력하도록 빈칸(___)을 채우세요.",
    "providedData": "let array = [1, 2, 3, 4];\n// 1) array[2] = 7  → [1, 2, 7, 4]\n// 2) pop()         → [1, 2, 7]\n// 3) splice(0, 1)  → [2, 7]",
    "expectedOutput": "[2,7]",
    "starterCode": "let array = [1, 2, 3, 4];\narray[2] = 7;\narray.pop();\n// 빈칸(___)에 0번 인덱스부터 1개 데이터를 삭제하는 배열 메서드를 적으세요\narray.___(0, 1);\nconsole.log(array);\n",
    "solutionCode": "let array = [1, 2, 3, 4];\narray[2] = 7;\narray.pop();\narray.splice(0, 1);\nconsole.log(array);",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "[2,7]"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "splice(스타트넘버, 딜리트카운트)",
        "body": "수업 ex07 주석 그대로 `splice(삭제할 위치, 삭제할 개수)`를 쓰면 배열의 원하는 위치 데이터를 깔끔하게 지울 수 있습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "pop()과 splice() 삭제 예시",
        "body": "중간 원소 1개를 지우는 예시입니다.",
        "codeExample": "let list = [10, 20, 30, 40];\nlist.pop();         // [10, 20, 30]\nlist.splice(1, 1);  // [10, 30] (1번 인덱스 20 삭제)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "p가 들어간 철자 주의",
        "body": "`slice`가 아니라 `splice`입니다. 빈칸에 `splice`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`[1, 2, 3, 4]` → `[1, 2, 7, 4]` → `pop()`으로 `[1, 2, 7]` → `splice(0, 1)`로 `[2, 7]`이 완성됩니다.",
        "codeExample": "let array = [1, 2, 3, 4];\narray[2] = 7;\narray.pop();\narray.splice(0, 1);\nconsole.log(array);"
      }
    ],
    "sourceRef": "JavaScript/ex07배열.html — 배열 수정 · pop() · splice()",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 중간 원소 1개 삭제하기",
      "story": "수업 ex07 splice 변형 실습입니다.",
      "goal": "[\"a\", \"b\", \"c\"]에서 1번 인덱스(\"b\")를 splice로 지우고 배열을 출력하세요.",
      "providedData": "let arr = [\"a\", \"b\", \"c\"];",
      "expectedOutput": "[\"a\",\"c\"]",
      "starterCode": "let arr = [\"a\", \"b\", \"c\"];\narr.splice(___, 1);\nconsole.log(arr);\n",
      "solutionCode": "let arr = [\"a\", \"b\", \"c\"];\narr.splice(1, 1);\nconsole.log(arr);",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "[\"a\",\"c\"]"
        ]
      }
    }
  },
  {
    "id": "J1-18",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-arr",
    "sectionTitle": "ex07: 배열(push · pop · splice · includes · slice · 2D 배열)",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "배열 탐색 3종: includes · indexOf · slice (ex07)",
    "conceptTag": "includes() · indexOf() · slice()",
    "story": "수업 `ex07배열.html`의 추가 배열 메서드 3총사입니다!\n1) **`.includes(값)`**: 배열에 값이 있으면 `true`, 없으면 `false`\n2) **`.indexOf(값)`**: 값의 인덱스 위치 (없으면 `-1`)\n3) **`.slice(시작, 끝)`**: 시작부터 **끝 - 1** 인덱스까지 복사해 추출!",
    "goal": "배열 [1, 2, 3, 4, 5]에서 3 포함 여부(true), 5의 위치(4), 1~4번 조각([2,3,4,5])이 순서대로 출력되도록 빈칸(___)을 채우세요.",
    "providedData": "let array3 = [1, 2, 3, 4, 5];",
    "expectedOutput": "true\n4\n[2,3,4,5]",
    "starterCode": "let array3 = [1, 2, 3, 4, 5];\nconsole.log(array3.includes(3));\n// 빈칸(___)에 값 5의 인덱스 위치를 찾는 배열 메서드를 적으세요\nconsole.log(array3.___(5));\nconsole.log(array3.slice(1, 5));\n",
    "solutionCode": "let array3 = [1, 2, 3, 4, 5];\nconsole.log(array3.includes(3));\nconsole.log(array3.indexOf(5));\nconsole.log(array3.slice(1, 5));",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "true",
        "4",
        "[2,3,4,5]"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "인덱스 위치를 찾아 주는 메서드",
        "body": "수업 ex07에서 배운 3가지 중 포함 여부는 `includes`, 잘라내기는 `slice`, 그리고 값의 위치(인덱스)를 알려주는 메서드가 남아 있습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "indexOf() 사용 예시",
        "body": "찾는 값이 있으면 0부터 시작하는 위치를, 없으면 -1을 돌려줍니다.",
        "codeExample": "let colors = [\"red\", \"green\", \"blue\"];\ncolors.indexOf(\"green\"); // 1\ncolors.indexOf(\"pink\");  // -1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대문자 O 카멜케이스 확인",
        "body": "`array3.___(5)`의 빈칸에 `indexOf`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "숫자 5는 4번 인덱스에 있으므로 `array3.indexOf(5)`가 `4`를 반환합니다.",
        "codeExample": "let array3 = [1, 2, 3, 4, 5];\nconsole.log(array3.includes(3));\nconsole.log(array3.indexOf(5));\nconsole.log(array3.slice(1, 5));"
      }
    ],
    "sourceRef": "JavaScript/ex07배열.html — includes · indexOf · slice",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: slice로 앞 3개 원소 자르기",
      "story": "수업 ex07 slice 변형 실습입니다.",
      "goal": "nums([10, 20, 30, 40, 50])에서 앞 3개 원소 [10,20,30]만 slice로 잘라 출력하세요.",
      "providedData": "let nums = [10, 20, 30, 40, 50];",
      "expectedOutput": "[10,20,30]",
      "starterCode": "let nums = [10, 20, 30, 40, 50];\nconsole.log(nums.slice(0, ___));\n",
      "solutionCode": "let nums = [10, 20, 30, 40, 50];\nconsole.log(nums.slice(0, 3));",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "[10,20,30]"
        ]
      }
    }
  },
  {
    "id": "J1-19",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-arr",
    "sectionTitle": "ex07: 배열(push · pop · splice · includes · slice · 2D 배열)",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "2차원 배열 생성과 행·열 인덱스 접근 (ex07)",
    "conceptTag": "2차원 배열 · array[행][열]",
    "story": "수업 `ex07배열.html`의 2차원 배열 예제입니다! `[[1, 2, 3], [4, 5, 6], [7, 8, 9]]`처럼 배열 안에 배열이 들어있을 때는 **`배열[행번호][열번호]`**로 두 번 대괄호를 써서 값을 꺼냅니다.\n(행과 열 모두 0번부터 시작합니다! 0번 행: `[1,2,3]`, 1번 행: `[4,5,6]`, 2번 행: `[7,8,9]`)",
    "goal": "2차원 배열 array4에서 숫자 4(1번 행, 0번 열)와 숫자 9(2번 행, 2번 열)를 차례로 출력하도록 빈칸(___)을 채우세요.",
    "providedData": "let array4 = [\n  [1, 2, 3], // 0번 행\n  [4, 5, 6], // 1번 행\n  [7, 8, 9]  // 2번 행\n];",
    "expectedOutput": "4\n9",
    "starterCode": "let array4 = [\n  [1, 2, 3],\n  [4, 5, 6],\n  [7, 8, 9]\n];\nconsole.log(array4[1][0]);\n// 빈칸(___)에 숫자 9가 들어있는 [행][열] 인덱스를 채우세요\nconsole.log(array4[___][2]);\n",
    "solutionCode": "let array4 = [\n  [1, 2, 3],\n  [4, 5, 6],\n  [7, 8, 9]\n];\nconsole.log(array4[1][0]);\nconsole.log(array4[2][2]);",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "4",
        "9"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "2차원 배열의 [행][열] 좌표 읽기",
        "body": "`array4[1][0]`은 1번 행 `[4, 5, 6]`의 0번 칸인 `4`를 꺼냅니다. 숫자 `9`는 몇 번 행에 들어 있는지 세어 보세요 (0번부터 시작!)."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "2차원 배열 원소 꺼내기 예시",
        "body": "바깥 대괄호가 줄(행), 안쪽 대괄호가 칸(열)입니다.",
        "codeExample": "let grid = [[10, 20], [30, 40]];\ngrid[0][1]; // 20 (0번 행, 1번 열)\ngrid[1][1]; // 40 (1번 행, 1번 열)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "숫자 9의 행 인덱스",
        "body": "`[7, 8, 9]`는 2번 행이므로 빈칸에 숫자 `2`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`array4[1][0]`은 4, `array4[2][2]`는 9가 되어 순서대로 출력됩니다.",
        "codeExample": "let array4 = [\n  [1, 2, 3],\n  [4, 5, 6],\n  [7, 8, 9]\n];\nconsole.log(array4[1][0]);\nconsole.log(array4[2][2]);"
      }
    ],
    "sourceRef": "JavaScript/ex07배열.html — 2차원 배열 인덱스 접근",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 2차원 배열 가운데 숫자 5 출력",
      "story": "수업 ex07 2차원 배열 변형 실습입니다.",
      "goal": "array4에서 정중앙 숫자 5를 console.log로 출력하세요.",
      "providedData": "let array4 = [[1,2,3], [4,5,6], [7,8,9]];",
      "expectedOutput": "5",
      "starterCode": "let array4 = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];\nconsole.log(array4[___][___]);\n",
      "solutionCode": "let array4 = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];\nconsole.log(array4[1][1]);",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "5"
        ]
      }
    }
  },
  {
    "id": "J1-20",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-arr",
    "sectionTitle": "ex07: 배열(push · pop · splice · includes · slice · 2D 배열)",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "J1D 보스: 과목 점수 배열 총합과 평균 구하기 (ex07)",
    "conceptTag": "배열 · for · parseInt · .toFixed()",
    "story": "네 번째 구간 보스전! 수업 `ex07배열.html` 마지막 **과목명·점수 배열 총합·평균 계산 실습**입니다!\n문자열 점수 배열 `J = [\"85\", \"90\", \"95\"]`를 `for`문으로 순회하며 `parseInt()`로 정수로 바꿔 합산하고, 과목 수로 나누어 평균까지 출력합니다!",
    "goal": "과목 점수 배열 J의 총합(270)과 평균(90)을 출력하도록 for문 안의 빈칸(___)에 형 변환 함수를 채우세요.",
    "providedData": "let S = [\"HTML\", \"CSS\", \"JS\"];\nlet J = [\"85\", \"90\", \"95\"];",
    "expectedOutput": "과목수 : 3\n총합 : 270\n평균 : 90",
    "starterCode": "let S = [\"HTML\", \"CSS\", \"JS\"];\nlet J = [\"85\", \"90\", \"95\"];\nlet sum = 0;\n\nfor (let i = 0; i < J.length; i++) {\n  // 빈칸(___)에 문자열 점수 J[i]를 정수로 바꾸는 함수를 넣으세요\n  sum += ___(J[i]);\n}\nlet avg = sum / J.length;\n\nconsole.log(`과목수 : ${S.length}`);\nconsole.log(`총합 : ${sum}`);\nconsole.log(`평균 : ${avg.toFixed()}`);\n",
    "solutionCode": "let S = [\"HTML\", \"CSS\", \"JS\"];\nlet J = [\"85\", \"90\", \"95\"];\nlet sum = 0;\n\nfor (let i = 0; i < J.length; i++) {\n  sum += parseInt(J[i]);\n}\nlet avg = sum / J.length;\n\nconsole.log(`과목수 : ${S.length}`);\nconsole.log(`총합 : ${sum}`);\nconsole.log(`평균 : ${avg.toFixed()}`);",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "과목수 : 3",
        "총합 : 270",
        "평균 : 90"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "문자열 배열 합산 시 형 변환 필수",
        "body": "`J[i]`가 `\"85\"` 문자열이므로 그대로 `sum += J[i]` 하면 `\"0859095\"`가 되어 버립니다! 반드시 숫자로 변환해 더해야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "문자열 점수 배열 합산 예시",
        "body": "수업 ex07에서 `sum += parseInt(J[i])`로 합계를 구했습니다.",
        "codeExample": "let arr = [\"10\", \"20\", \"30\"];\nlet total = 0;\nfor (let i = 0; i < arr.length; i++) {\n  total += parseInt(arr[i]);\n} // total === 60"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "정수 변환 함수 입력",
        "body": "빈칸에 `parseInt` (또는 `Number`)를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "85 + 90 + 95 = 270, 평균 `270 / 3 = 90`이 계산되어 3줄이 정확히 출력됩니다.",
        "codeExample": "let S = [\"HTML\", \"CSS\", \"JS\"];\nlet J = [\"85\", \"90\", \"95\"];\nlet sum = 0;\n\nfor (let i = 0; i < J.length; i++) {\n  sum += parseInt(J[i]);\n}\nlet avg = sum / J.length;\n\nconsole.log(`과목수 : ${S.length}`);\nconsole.log(`총합 : ${sum}`);\nconsole.log(`평균 : ${avg.toFixed()}`);"
      }
    ],
    "sourceRef": "JavaScript/ex07배열.html — 과목 점수표 총합·평균 보스",
    "verified": true,
    "baseXp": 110,
    "baseCoins": 105,
    "boss": {
      "id": "gargoyle_data",
      "name": "J1D 배열 수호자",
      "title": "JavaScript ex07 보스",
      "maxHp": 190,
      "introLine": "배열 순회와 형 변환으로 과목 성적표를 완성해 보아라!",
      "defeatLine": "수업 핵심 개념을 정확히 익혔구나! 다음 단원으로 나아가자!",
      "dropItemIds": []
    },
    "variant": {
      "titleSuffix": "변형: 배열 최고점 찾기",
      "story": "수업 ex07 배열 순회 변형 실습입니다.",
      "goal": "scores([72, 95, 88, 64]) 중 가장 큰 점수 95를 찾아 console.log로 출력하세요.",
      "providedData": "let scores = [72, 95, 88, 64];",
      "expectedOutput": "95",
      "starterCode": "let scores = [72, 95, 88, 64];\nlet max = scores[0];\nfor (let i = 1; i < scores.length; i++) {\n  if (scores[i] > max) max = ___;\n}\nconsole.log(max);\n",
      "solutionCode": "let scores = [72, 95, 88, 64];\nlet max = scores[0];\nfor (let i = 1; i < scores.length; i++) {\n  if (scores[i] > max) max = scores[i];\n}\nconsole.log(max);",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "95"
        ]
      }
    }
  },
  {
    "id": "J1-21",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-fn",
    "sectionTitle": "ex08: 함수 선언 · return · 화살표 함수 · 콜백 · 계산기",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "함수(function) 선언과 return 첫걸음 (ex08)",
    "conceptTag": "function 선언 · 매개변수 · return",
    "story": "드디어 수업 `ex08함수.html`입니다! 자주 쓰는 기능을 이름으로 묶어 재사용하는 것이 **함수(`function`)**입니다.\n- `function add(a, b)`: `a`와 `b` 두 값을 전달받는(매개변수) 함수 선언\n- **`return 결과;`**: 계산한 결과값을 함수를 부른 자리로 돌려주는 키워드!",
    "goal": "두 숫자 a, b를 더해 돌려주는 함수 add(a, b)를 완성해 `console.log(add(3, 5))`가 8을 출력하도록 빈칸(___)에 반환 키워드를 채우세요.",
    "providedData": "function add(a, b) 호출 예시:\n• add(3, 5) → 8\n• add(10, 20) → 30",
    "expectedOutput": "8\n30",
    "starterCode": "function add(a, b) {\n  // 빈칸(___)에 계산 결과(a + b)를 돌려주는 키워드를 적으세요\n  ___ a + b;\n}\nconsole.log(add(3, 5));\nconsole.log(add(10, 20));\n",
    "solutionCode": "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 5));\nconsole.log(add(10, 20));",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "8",
        "30"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "함수 결과를 돌려주는 키워드",
        "body": "함수 안에서 계산만 하고 돌려주지 않으면 `add(3, 5)`의 결과는 `undefined`가 됩니다. 값을 밖으로 돌려주는 영어 단어를 앞에 붙이세요."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "기본 함수 선언과 return 예시",
        "body": "두 수를 곱해 돌려주는 함수 예시입니다.",
        "codeExample": "function multiply(x, y) {\n  return x * y;\n}\nconsole.log(multiply(4, 5)); // 20"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "반환 키워드 입력",
        "body": "`___ a + b;`의 빈칸에 `return`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`return a + b;` 덕분에 `add(3, 5)` 자리가 8로, `add(10, 20)` 자리가 30으로 바뀌어 출력됩니다.",
        "codeExample": "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 5));\nconsole.log(add(10, 20));"
      }
    ],
    "sourceRef": "JavaScript/ex08함수.html — 함수 선언과 return 기초",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 제곱 반환 함수 만들기",
      "story": "수업 ex08 함수 선언 변형 실습입니다.",
      "goal": "숫자 n의 제곱(n * n)을 반환하는 square(n) 함수를 완성해 7의 제곱 49를 출력하세요.",
      "providedData": "square(7) → 49",
      "expectedOutput": "49",
      "starterCode": "function square(n) {\n  return ___;\n}\nconsole.log(square(7));\n",
      "solutionCode": "function square(n) {\n  return n * n;\n}\nconsole.log(square(7));",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "49"
        ]
      }
    }
  },
  {
    "id": "J1-22",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-fn",
    "sectionTitle": "ex08: 함수 선언 · return · 화살표 함수 · 콜백 · 계산기",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "매개변수 2개와 템플릿 리터럴 반환 함수 (ex08)",
    "conceptTag": "백틱(`) · ${}",
    "story": "모험가 길드에 오신 것을 환영합니다! JavaScript에서 문장 안에 변수 값을 자연스럽게 끼워 넣을 때는 작은따옴표(') 대신 **백틱( ` )**으로 문자열을 감싸고, 값이 들어갈 자리에 `${변수이름}`을 적습니다.\n(참고: 백틱 ` 기호는 키보드 숫자 1 왼쪽의 ~ 키를 영문 상태에서 누르면 입력됩니다. 함수의 return은 계산한 최종 결과를 돌려주는 명령입니다.)",
    "goal": "매개변수 name(이름)과 lv(레벨)을 받아 '[LV.3] 리아님 환영합니다' 형태의 문자열을 반환하도록, 에디터 안의 빈칸(___)을 지우고 알맞은 변수 이름을 채워 넣으세요.",
    "providedData": "함수 구조: function greet(name, lv)\n• name = \"리아\"\n• lv = 3",
    "expectedOutput": "예시 1) greet(\"리아\", 3)\n     → \"[LV.3] 리아님 환영합니다\"  (기본 인사)\n예시 2) greet(\"카일\", 10)\n     → \"[LV.10] 카일님 환영합니다\"  (레벨 10)",
    "starterCode": "function greet(name, lv) {\n  // 빈칸(___)을 지우고 레벨 숫자가 들어있는 매개변수 이름을 넣으세요\n  return `[LV.${___}] ${name}님 환영합니다`;\n}\n",
    "solutionCode": "function greet(name, lv) {\n  return `[LV.${lv}] ${name}님 환영합니다`;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "greet",
      "testCases": [
        {
          "args": [
            "리아",
            3
          ],
          "expected": "[LV.3] 리아님 환영합니다",
          "description": "기본 인사"
        },
        {
          "args": [
            "카일",
            10
          ],
          "expected": "[LV.10] 카일님 환영합니다",
          "description": "레벨 10"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "백틱(`)과 ${변수} 동작 원리",
        "body": "백틱(`)으로 감싼 문자열을 '템플릿 리터럴'이라고 합니다. 그 안에 ${...}를 적으면 중괄호 안의 변수 값이 자동으로 글자로 바뀝니다. 지금 함수는 name과 lv 두 값을 받고 있으며, ${name}은 이미 채워져 있으니 레벨이 들어갈 자리만 채우면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "다른 값으로 보는 템플릿 리터럴",
        "body": "아래 예시처럼 함수가 받은 매개변수 이름을 ${ } 안에 그대로 넣으면 문자열이 완성됩니다.",
        "codeExample": "function intro(hero, hp) {\n  return `${hero}의 체력은 ${hp}입니다`;\n}\n// intro('카일', 100) → \"카일의 체력은 100입니다\""
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "빈칸(___) 자리에 들어갈 변수",
        "body": "함수 첫 줄 function greet(name, lv)를 보면 두 번째 매개변수 이름이 lv입니다. `[LV.${___}]`에서 ___ 세 글자를 지우고 lv만 적어 넣으세요. (${} 기호는 이미 있으므로 중복해서 쓰지 마세요!)"
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "greet('리아', 3)이 호출되면 ${lv} 자리에 3이, ${name} 자리에 '리아'가 들어가 '[LV.3] 리아님 환영합니다'가 return됩니다.",
        "codeExample": "function greet(name, lv) {\n  return `[LV.${lv}] ${name}님 환영합니다`;\n}"
      }
    ],
    "sourceRef": "JavaScript/ex08함수.html — 매개변수와 return 템플릿 문자열",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 가격표 문자열",
      "story": "[변형 실습] 본 문제에서 익힌 '백틱(`) · ${}' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "상품명 item과 가격 price를 받아 '포션: 50G'를 반환하는 priceTag(item, price)를 작성하세요.",
      "providedData": "함수 구조: function priceTag(item, price)\n• item = \"포션\"\n• price = 50",
      "expectedOutput": "예시 1) priceTag(\"포션\", 50)\n     → \"포션: 50G\"  (가격표)",
      "starterCode": "function priceTag(item, price) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function priceTag(item, price) { return `${item}: ${price}G`; }",
      "grading": {
        "mode": "js_code",
        "functionName": "priceTag",
        "testCases": [
          {
            "args": [
              "포션",
              50
            ],
            "expected": "포션: 50G",
            "description": "가격표"
          }
        ]
      }
    }
  },
  {
    "id": "J1-23",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-fn",
    "sectionTitle": "ex08: 함수 선언 · return · 화살표 함수 · 콜백 · 계산기",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "화살표 함수와 암묵적 return (ex08 함수)",
    "conceptTag": "화살표 함수 · 중괄호 생략 반환",
    "story": "수업 `ex08` 화살표 함수 핵심입니다! 화살표 함수는 코드가 **한 줄짜리 반환(`return`)**뿐이라면 중괄호 `{}`와 `return` 키워드를 **둘 다 생략**할 수 있습니다.\n매개변수도 1개뿐이면 소괄호 `()`마저 생략해 `const f = name => 결과표현식;`처럼 아주 간결하게 쓸 수 있습니다!",
    "goal": "매개변수 name을 받아 '안녕하세요 저는 홍길동 입니다' 문자열을 곧바로 반환(암묵적 return)하도록 빈칸(___)에 백틱 템플릿 문자열을 작성하세요.",
    "providedData": "함수 구조: const introMsg = (name) => ...\n• name = \"서홍민\"",
    "expectedOutput": "예시 1) introMsg(\"서홍민\")\n     → \"안녕하세요 저는 서홍민 입니다\"  (ex08 화살표 인사말)\n예시 2) introMsg(\"리아\")\n     → \"안녕하세요 저는 리아 입니다\"  (다른 이름)",
    "starterCode": "// 중괄호와 return 없이, 백틱(`) 템플릿 문자열 표현식만 바로 적으세요\nconst introMsg = name => ___;\n",
    "solutionCode": "const introMsg = name => `안녕하세요 저는 ${name} 입니다`;",
    "grading": {
      "mode": "js_code",
      "functionName": "introMsg",
      "testCases": [
        {
          "args": [
            "서홍민"
          ],
          "expected": "안녕하세요 저는 서홍민 입니다",
          "description": "ex08 화살표 인사말"
        },
        {
          "args": [
            "리아"
          ],
          "expected": "안녕하세요 저는 리아 입니다",
          "description": "다른 이름"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "화살표 함수의 암묵적 return",
        "body": "`const f = x => 식;` 형태로 중괄호 `{}`를 쓰지 않으면 화살표 오른쪽의 식 결과가 자동으로 `return`됩니다. 이때 `return`이라는 단어를 적으면 오히려 문법 오류가 납니다!"
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "중괄호 생략 화살표 함수 예시",
        "body": "문자열을 바로 돌려주는 한 줄 화살표 함수 예시입니다.",
        "codeExample": "const welcome = user => `환영합니다, ${user}님!`;\n// welcome('리아') → \"환영합니다, 리아님!\""
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "띄어쓰기와 백틱(`) 확인",
        "body": "기대 출력이 `\"안녕하세요 저는 홍길동 입니다\"`이므로 `'저는 '` 뒤와 `' 입니다'` 앞의 공백을 정확히 맞추어 `` `안녕하세요 저는 ${name} 입니다` ``를 넣으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "``const introMsg = name => `안녕하세요 저는 ${name} 입니다`;``는 중괄호 없이 템플릿 리터럴 결과를 즉시 반환합니다.",
        "codeExample": "const introMsg = name => `안녕하세요 저는 ${name} 입니다`;"
      }
    ],
    "sourceRef": "JavaScript J1F — 화살표 함수 · 중괄호 생략 반환",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 수업 안내 화살표 함수",
      "story": "[변형 실습] 본 문제에서 익힌 '화살표 함수 · 중괄호 생략 반환' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "과목명 sub를 받아 `오늘의 수업 내용은 ${sub} 입니다`를 반환하는 lessonMsg(sub)를 작성하세요.",
      "providedData": "함수 구조: const lessonMsg = (sub) => ...\n• sub = \"함수\"",
      "expectedOutput": "예시 1) lessonMsg(\"함수\")\n     → \"오늘의 수업 내용은 함수 입니다\"  (ex08 수업 안내)",
      "starterCode": "function lessonMsg() {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "const lessonMsg = sub => `오늘의 수업 내용은 ${sub} 입니다`;",
      "grading": {
        "mode": "js_code",
        "functionName": "lessonMsg",
        "testCases": [
          {
            "args": [
              "함수"
            ],
            "expected": "오늘의 수업 내용은 함수 입니다",
            "description": "ex08 수업 안내"
          }
        ]
      }
    }
  },
  {
    "id": "J1-24",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-fn",
    "sectionTitle": "ex08: 함수 선언 · return · 화살표 함수 · 콜백 · 계산기",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "일급 객체: 함수를 인자로 전달해 콜백 실행하기 (ex08)",
    "conceptTag": "일급 객체 · 콜백 함수 전달",
    "story": "수업 `ex08`의 중요한 개념인 **일급 객체(First-Class Citizen)**입니다! JavaScript에서는 숫자나 문자열처럼 **함수 자체도 변수에 담고, 다른 함수의 인자로 넘길 수 있습니다**.\n이렇게 다른 함수에 인자로 전달되어 안에서 대신 호출되는 함수를 **콜백 함수(Callback)**라고 부릅니다.",
    "goal": "runWithCallback(x, fn) 안에서 전달받은 콜백 함수 fn에 숫자 x를 넣어 호출하도록 빈칸(___)을 채우세요.",
    "providedData": "함수 구조: function demoFirstClass(num)\n• num = 15",
    "expectedOutput": "예시 1) demoFirstClass(15)\n     → \"결과:30\"  (함수 doubleFn을 인자로 전달 -> 결과:30)\n예시 2) demoFirstClass(7)\n     → \"결과:14\"  (7 -> 결과:14)",
    "starterCode": "function demoFirstClass(num) {\n  // 매개변수로 전달받은 함수 이름(fn)을 빈칸(___)에 넣어 fn(x)로 호출하세요\n  const runWithCallback = (x, fn) => `결과:${___(x)}`;\n  const doubleFn = n => n * 2;\n  return runWithCallback(num, doubleFn);\n}\n",
    "solutionCode": "function demoFirstClass(num) {\n  const runWithCallback = (x, fn) => `결과:${fn(x)}`;\n  const doubleFn = n => n * 2;\n  return runWithCallback(num, doubleFn);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "demoFirstClass",
      "testCases": [
        {
          "args": [
            15
          ],
          "expected": "결과:30",
          "description": "함수 doubleFn을 인자로 전달 -> 결과:30"
        },
        {
          "args": [
            7
          ],
          "expected": "결과:14",
          "description": "7 -> 결과:14"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "함수를 인자로 받아 호출하는 흐름",
        "body": "아래 줄에서 `runWithCallback(num, doubleFn)`을 부르면, `x`에는 `num`이, `fn`에는 `doubleFn` 함수가 들어갑니다. 따라서 `runWithCallback` 안에서 `fn`을 일반 함수처럼 괄호 `()`를 붙여 호출하면 `doubleFn(x)`가 실행됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "콜백 함수 전달 및 호출 예시",
        "body": "숫자와 변환 함수를 받아 결과를 돌려주는 예시입니다.",
        "codeExample": "const apply = (val, callback) => callback(val);\nconst triple = n => n * 3;\napply(4, triple); // 12"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "호출할 콜백 매개변수 이름",
        "body": "`(x, fn) => `결과:${___(x)}``에서 이미 `(x)` 괄호가 있으므로 빈칸에는 매개변수 이름 `fn`만 적으면 됩니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`fn(x)`가 `doubleFn(7)`을 실행해 14를 만들고, 템플릿 리터럴과 합쳐져 `'결과:14'`를 반환합니다.",
        "codeExample": "function demoFirstClass(num) {\n  const runWithCallback = (x, fn) => `결과:${fn(x)}`;\n  const doubleFn = n => n * 2;\n  return runWithCallback(num, doubleFn);\n}"
      }
    ],
    "sourceRef": "JavaScript J1F — 일급 객체 · 콜백 함수 전달",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 함수를 반환하는 팩토리 함수",
      "story": "[변형 실습] 본 문제에서 익힌 '일급 객체 · 콜백 함수 전달' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "배수 k를 받아 (x => x * k) 함수를 반환하고 num에 적용한 값을 돌려주는 applyFactor(k, num)을 작성하세요.",
      "providedData": "함수 구조: function applyFactor(k, num)\n• k = 3\n• num = 8",
      "expectedOutput": "예시 1) applyFactor(3, 8)\n     → 24  (3배수 함수 반환 후 적용)",
      "starterCode": "function applyFactor(k, num) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function applyFactor(k, num) { const makeMul = (m) => (x) => x * m; const mul = makeMul(k); return mul(num); }",
      "grading": {
        "mode": "js_code",
        "functionName": "applyFactor",
        "testCases": [
          {
            "args": [
              3,
              8
            ],
            "expected": 24,
            "description": "3배수 함수 반환 후 적용"
          }
        ]
      }
    }
  },
  {
    "id": "J1-25",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-fn",
    "sectionTitle": "ex08: 함수 선언 · return · 화살표 함수 · 콜백 · 계산기",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "section",
    "title": "J1E 보스: 화살표 함수 사칙연산 계산기 calculator (ex08)",
    "conceptTag": "화살표 함수 · 다중 조건 분기",
    "story": "수업 `ex08` 사칙연산 계산기 실습입니다! `+`, `-`, `*`, `/`, `%` 5가지 연산 기호를 `if / else if`로 차례로 처리한 뒤, 약속되지 않은 기호가 들어왔을 때 예외 안내 문구를 돌려주는 방어 로직을 완성합니다.",
    "goal": "sign이 +, -, *, /, % 중 어디에도 해당하지 않을 때 문자열 '잘못된 기호입니다'를 반환하도록 마지막 else의 빈칸(___)을 채우세요.",
    "providedData": "함수 구조: const calculator = (num1, num2, sign) => ...\n• num1 = 10\n• num2 = 3\n• sign = \"+\"",
    "expectedOutput": "예시 1) calculator(10, 3, \"+\")\n     → 13  (덧셈)\n예시 2) calculator(10, 3, \"%\")\n     → 1  (나머지)\n예시 3) calculator(10, 3, \"^\")\n     → \"잘못된 기호입니다\"  (미지원 기호)",
    "starterCode": "const calculator = (num1, num2, sign) => {\n  if (sign === '+') return num1 + num2;\n  else if (sign === '-') return num1 - num2;\n  else if (sign === '*') return num1 * num2;\n  else if (sign === '/') return num1 / num2;\n  else if (sign === '%') return num1 % num2;\n  // 지원하지 않는 기호일 때 반환할 안내 문자열을 따옴표와 함께 적으세요\n  else return ___;\n};\n",
    "solutionCode": "const calculator = (num1, num2, sign) => {\n  if (sign === '+') return num1 + num2;\n  else if (sign === '-') return num1 - num2;\n  else if (sign === '*') return num1 * num2;\n  else if (sign === '/') return num1 / num2;\n  else if (sign === '%') return num1 % num2;\n  else return '잘못된 기호입니다';\n};",
    "grading": {
      "mode": "js_code",
      "functionName": "calculator",
      "testCases": [
        {
          "args": [
            10,
            3,
            "+"
          ],
          "expected": 13,
          "description": "덧셈"
        },
        {
          "args": [
            10,
            3,
            "%"
          ],
          "expected": 1,
          "description": "나머지"
        },
        {
          "args": [
            10,
            3,
            "^"
          ],
          "expected": "잘못된 기호입니다",
          "description": "미지원 기호"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "else 기본 예외 처리 분기",
        "body": "앞의 5개 `if / else if` 조건이 모두 거짓일 때 마지막 `else`가 실행됩니다. 잘못된 기호('^' 등)가 들어오면 약속된 오류 안내 문자열을 그대로 반환하면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "else 분기 기본 문자열 반환 예시",
        "body": "문자열은 작은따옴표(')나 큰따옴표(\")로 감싸서 반환합니다.",
        "codeExample": "const checkCmd = (cmd) => {\n  if (cmd === 'start') return '시작';\n  else return '알 수 없는 명령입니다';\n};"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "정확한 안내 문자열 확인",
        "body": "띄어쓰기와 오타 없이 `'잘못된 기호입니다'`를 빈칸에 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "5가지 연산자는 알맞은 사칙·나머지 연산 결과를, 그 외 기호('^' 등)는 `'잘못된 기호입니다'`를 반환합니다.",
        "codeExample": "const calculator = (num1, num2, sign) => {\n  if (sign === '+') return num1 + num2;\n  else if (sign === '-') return num1 - num2;\n  else if (sign === '*') return num1 * num2;\n  else if (sign === '/') return num1 / num2;\n  else if (sign === '%') return num1 % num2;\n  else return '잘못된 기호입니다';\n};"
      }
    ],
    "sourceRef": "JavaScript J1F — 화살표 함수 · 다중 조건 분기",
    "verified": true,
    "baseXp": 115,
    "baseCoins": 110,
    "variant": {
      "titleSuffix": "변형: 0 나눗셈 안전 방어 계산기",
      "story": "[변형 실습] 본 문제에서 익힌 '화살표 함수 · 다중 조건 분기' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "sign이 '/'이고 num2 === 0이면 '0으로 나눌 수 없습니다'를 반환하는 safeDivCalc(num1, num2, sign)을 작성하세요.",
      "providedData": "함수 구조: const safeDivCalc = (num1, num2, sign) => ...\n• num1 = 10\n• num2 = 0\n• sign = \"/\"",
      "expectedOutput": "예시 1) safeDivCalc(10, 0, \"/\")\n     → \"0으로 나눌 수 없습니다\"  (0 나눗셈 방어)\n예시 2) safeDivCalc(10, 2, \"/\")\n     → 5  (정상 나눗셈)",
      "starterCode": "function safeDivCalc(num1, num2, sign) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "const safeDivCalc = (num1, num2, sign) => { if (sign === '/') return num2 === 0 ? '0으로 나눌 수 없습니다' : num1 / num2; if (sign === '+') return num1 + num2; return '잘못된 기호입니다'; };",
      "grading": {
        "mode": "js_code",
        "functionName": "safeDivCalc",
        "testCases": [
          {
            "args": [
              10,
              0,
              "/"
            ],
            "expected": "0으로 나눌 수 없습니다",
            "description": "0 나눗셈 방어"
          },
          {
            "args": [
              10,
              2,
              "/"
            ],
            "expected": 5,
            "description": "정상 나눗셈"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "J1E 함수 계산기 보스",
      "title": "JavaScript ex08 보스",
      "maxHp": 190,
      "introLine": "화살표 함수와 조건 분기로 완벽한 사칙연산 계산기를 완성해 보아라!",
      "defeatLine": "수업 핵심 개념을 정확히 익혔구나! 다음 단원으로 나아가자!",
      "dropItemIds": []
    }
  },
  {
    "id": "J1-26",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-obj",
    "sectionTitle": "ex09: 객체 · 동적 키 · 중첩 객체 · 포켓몬 도감 & 입문 최종 보스",
    "orderInStage": 26,
    "type": "write",
    "bossTier": "none",
    "title": "객체(Object) 생성과 점(.) 속성 읽기 (ex09)",
    "conceptTag": "Object 리터럴 · 점(.) 접근",
    "story": "수업 `ex09객체.html` 시작! 여러 관련 데이터를 **이름(key)과 값(value) 쌍**으로 묶어 저장하는 것이 **객체(`{ key: value }`)**입니다.\n객체 안의 값을 꺼낼 때는 **`객체이름.속성이름`**처럼 점(`.`)으로 접근합니다!",
    "goal": "person 객체에서 name과 age 속성을 점(.)으로 꺼내 `이름: 박지성, 나이: 25`가 출력되도록 빈칸(___)을 채우세요.",
    "providedData": "let person = {\n  name: \"박지성\",\n  age: 25\n};",
    "expectedOutput": "이름: 박지성, 나이: 25",
    "starterCode": "let person = {\n  name: \"박지성\",\n  age: 25\n};\n// 빈칸(___)에 person 객체의 나이 속성을 읽는 이름을 적으세요\nconsole.log(`이름: ${person.name}, 나이: ${person.___}`);\n",
    "solutionCode": "let person = {\n  name: \"박지성\",\n  age: 25\n};\nconsole.log(`이름: ${person.name}, 나이: ${person.age}`);",
    "grading": {
      "mode": "stdout",
      "expectedLines": [
        "이름: 박지성, 나이: 25"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "객체 점(.) 접근법",
        "body": "`person.name`으로 `\"박지성\"`을 꺼냈듯이, 점 뒤에 키 이름을 적으면 해당 속성 값이 꺼내집니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "객체 속성 읽기 예시",
        "body": "상품 객체에서 이름과 가격을 읽는 예시입니다.",
        "codeExample": "let item = { title: \"포션\", price: 50 };\nconsole.log(item.title, item.price); // 포션 50"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "나이 키 이름 확인",
        "body": "객체 안에 정의된 키 이름이 `age`이므로 빈칸에 `age`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`person.name`과 `person.age`가 각각 `\"박지성\"`, `25`로 치환되어 출력됩니다.",
        "codeExample": "let person = {\n  name: \"박지성\",\n  age: 25\n};\nconsole.log(`이름: ${person.name}, 나이: ${person.age}`);"
      }
    ],
    "sourceRef": "JavaScript/ex09객체.html — 객체 리터럴과 속성 읽기",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 객체 속성 값 수정 후 출력",
      "story": "수업 ex09 객체 속성 수정 변형 실습입니다.",
      "goal": "hero 객체의 level을 5로 수정한 뒤 console.log(hero.level)을 출력하세요.",
      "providedData": "let hero = { name: \"리아\", level: 1 };",
      "expectedOutput": "5",
      "starterCode": "let hero = { name: \"리아\", level: 1 };\nhero.___ = 5;\nconsole.log(hero.level);\n",
      "solutionCode": "let hero = { name: \"리아\", level: 1 };\nhero.level = 5;\nconsole.log(hero.level);",
      "grading": {
        "mode": "stdout",
        "expectedLines": [
          "5"
        ]
      }
    }
  },
  {
    "id": "J1-27",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-obj",
    "sectionTitle": "ex09: 객체 · 동적 키 · 중첩 객체 · 포켓몬 도감 & 입문 최종 보스",
    "orderInStage": 27,
    "type": "write",
    "bossTier": "none",
    "title": "객체 대괄호([])로 동적 키 값 조회하기 (ex09)",
    "conceptTag": "Object · 대괄호 접근",
    "story": "JavaScript 객체 `{ potion: 50, sword: 200 }`에서 속성 값을 읽는 방법은 두 가지입니다.\n1) 속성 이름을 직접 알 때: `prices.potion`\n2) 속성 이름이 **변수(`item`)** 안에 들어있을 때: **`prices[item]`** (대괄호 접근법! `prices.item`이라고 쓰면 문자 그대로 'item'이라는 키를 찾아버립니다.)",
    "goal": "가격표 객체 prices에서 변수 item에 해당하는 가격을 꺼내고, 없는 상품이면 0을 반환하도록 대괄호 안의 빈칸(___)을 채우세요.",
    "providedData": "함수 구조: function getPrice(prices, item)\n• prices = {\"potion\":50,\"sword\":200}\n• item = \"potion\"",
    "expectedOutput": "예시 1) getPrice({\"potion\":50,\"sword\":200}, \"potion\")\n     → 50  (존재 품목)\n예시 2) getPrice({\"potion\":50}, \"ring\")\n     → 0  (미존재->0)",
    "starterCode": "function getPrice(prices, item) {\n  // 대괄호 안에 상품 이름이 담긴 매개변수 이름을 넣으세요\n  return prices[___] ?? 0;\n}\n",
    "solutionCode": "function getPrice(prices, item) {\n  return prices[item] ?? 0;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "getPrice",
      "testCases": [
        {
          "args": [
            {
              "potion": 50,
              "sword": 200
            },
            "potion"
          ],
          "expected": 50,
          "description": "존재 품목"
        },
        {
          "args": [
            {
              "potion": 50
            },
            "ring"
          ],
          "expected": 0,
          "description": "미존재->0"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "점(.) 접근 vs 대괄호([]) 접근",
        "body": "item에 'potion'이 들어있다면 `prices[item]`은 `prices['potion']`과 똑같이 동작해 50을 꺼냅니다. 키가 객체에 없으면 `undefined`가 나오고, 뒤의 `?? 0` 덕분에 0으로 바뀝니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "동적 키로 객체 값 읽기",
        "body": "과목명을 변수로 받아 점수를 조회하는 예시입니다.",
        "codeExample": "const scores = { math: 95, eng: 88 };\nconst subject = 'math';\nscores[subject]; // 95 (scores.subject는 undefined!)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대괄호 안의 변수명",
        "body": "매개변수로 받은 상품명 변수는 `item`입니다. `prices[item] ?? 0`이 되도록 빈칸에 `item`을 적으세요. (따옴표 없이 변수명만!)"
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`prices[item]`으로 동적 키를 조회하고, 등록되지 않은 키(undefined)는 널 병합 연산자 `?? 0`으로 안전하게 0을 반환합니다.",
        "codeExample": "function getPrice(prices, item) {\n  return prices[item] ?? 0;\n}"
      }
    ],
    "sourceRef": "JavaScript/ex09객체.html — 객체 대괄호 동적 키 접근",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 객체 키 개수",
      "story": "[변형 실습] 본 문제에서 익힌 'Object · 대괄호 접근' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "객체의 키 개수를 반환하는 keyCount(obj)를 작성하세요.",
      "providedData": "함수 구조: function keyCount(obj)\n• obj = {\"a\":1,\"b\":2,\"c\":3}",
      "expectedOutput": "예시 1) keyCount({\"a\":1,\"b\":2,\"c\":3})\n     → 3  (키 3개)",
      "starterCode": "function keyCount(obj) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function keyCount(obj) { return Object.keys(obj).length; }",
      "grading": {
        "mode": "js_code",
        "functionName": "keyCount",
        "testCases": [
          {
            "args": [
              {
                "a": 1,
                "b": 2,
                "c": 3
              }
            ],
            "expected": 3,
            "description": "키 3개"
          }
        ]
      }
    }
  },
  {
    "id": "J1-28",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-obj",
    "sectionTitle": "ex09: 객체 · 동적 키 · 중첩 객체 · 포켓몬 도감 & 입문 최종 보스",
    "orderInStage": 28,
    "type": "write",
    "bossTier": "none",
    "title": "중첩 객체 · 내부 배열 속성 읽기 (ex09 객체)",
    "conceptTag": "중첩 Object · Array 속성 접근",
    "story": "수업 `ex09` 객체 실습입니다! 객체의 속성 값으로는 숫자·문자열뿐만 아니라 **또 다른 객체**(`favorite: { food: '치킨' }`)나 **배열**(`sub: ['JS', 'Python']`)도 넣을 수 있습니다.\n중첩된 객체 안의 값을 꺼낼 때는 점(`.`)을 두 번 연달아 `person.favorite.food`처럼 이어서 접근합니다.",
    "goal": "person 객체 안의 중첩 객체 favorite에서 food 속성을 꺼내 반환 객체의 food 값으로 채우도록 빈칸(___)을 완성하세요.",
    "providedData": "함수 구조: function readProfile(person)\n• person = {\"name\":\"서홍민\",\"age\":20,\"favorite\":{\"food\":\"pizza\",\"drink\":\"coffee\"},\"sub\":[\"DB\",\"PY\",\"JV\"]}",
    "expectedOutput": "예시 1) readProfile({\"name\":\"서홍민\",\"age\":20,\"favorite\":{\"food\":\"pizza\",\"drink\":\"coffee\"},\"sub\":[\"DB\",\"PY\",\"J...)\n     → {\"food\":\"pizza\",\"firstSub\":\"DB\",\"subCount\":3}  (ex09 person 중첩 속성)",
    "starterCode": "function readProfile(person) {\n  return {\n    // person.favorite 객체 안에 있는 음식 속성 이름을 빈칸(___)에 적으세요\n    food: person.favorite.___,\n    firstSub: person.sub[0],\n    subCount: person.sub.length,\n  };\n}\n",
    "solutionCode": "function readProfile(person) {\n  return {\n    food: person.favorite.food,\n    firstSub: person.sub[0],\n    subCount: person.sub.length,\n  };\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "readProfile",
      "testCases": [
        {
          "args": [
            {
              "name": "서홍민",
              "age": 20,
              "favorite": {
                "food": "pizza",
                "drink": "coffee"
              },
              "sub": [
                "DB",
                "PY",
                "JV"
              ]
            }
          ],
          "expected": {
            "food": "pizza",
            "firstSub": "DB",
            "subCount": 3
          },
          "description": "ex09 person 중첩 속성"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "점(.)을 이어 중첩 객체 탐색하기",
        "body": "`person` 안에 `favorite` 객체가 있고, 그 안에 `food` 속성이 들어 있습니다. 껍질을 하나씩 벗기듯 `person.favorite.속성명`으로 접근합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "중첩 객체와 배열 속성 읽기 예시",
        "body": "학생 프로필 객체에서 취미와 첫 과목을 읽는 예시입니다.",
        "codeExample": "const student = {\n  info: { city: '서울' },\n  tags: ['코딩', '독서']\n};\nstudent.info.city; // '서울'\nstudent.tags[0];   // '코딩'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "속성 이름 확인",
        "body": "`person.favorite.___`에서 빈칸에 `food`를 넣으면 `'치킨'` 등의 음식 이름이 읽힙니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`person.favorite.food`, `person.sub[0]`, `person.sub.length` 세 값이 각각 food·firstSub·subCount로 깔끔하게 묶여 반환됩니다.",
        "codeExample": "function readProfile(person) {\n  return {\n    food: person.favorite.food,\n    firstSub: person.sub[0],\n    subCount: person.sub.length,\n  };\n}"
      }
    ],
    "sourceRef": "JavaScript J1F — 중첩 Object · Array 속성 접근",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 객체 메서드 정의 및 호출",
      "story": "[변형 실습] 본 문제에서 익힌 '중첩 Object · Array 속성 접근' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "객체 안에 greet() 메서드를 정의하고 호출 결과 `${name}(${age})`를 반환하는 callMethod(name, age)를 작성하세요.",
      "providedData": "함수 구조: function callMethod(name, age)\n• name = \"서홍민\"\n• age = 20",
      "expectedOutput": "예시 1) callMethod(\"서홍민\", 20)\n     → \"서홍민(20)\"  (객체 메서드 호출)",
      "starterCode": "function callMethod(name, age) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function callMethod(name, age) { const p = { name, age, greet() { return `${this.name}(${this.age})`; } }; return p.greet(); }",
      "grading": {
        "mode": "js_code",
        "functionName": "callMethod",
        "testCases": [
          {
            "args": [
              "서홍민",
              20
            ],
            "expected": "서홍민(20)",
            "description": "객체 메서드 호출"
          }
        ]
      }
    }
  },
  {
    "id": "J1-29",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-obj",
    "sectionTitle": "ex09: 객체 · 동적 키 · 중첩 객체 · 포켓몬 도감 & 입문 최종 보스",
    "orderInStage": 29,
    "type": "write",
    "bossTier": "none",
    "title": "객체로 투표 빈도수 집계하기 (ex07+ex09)",
    "conceptTag": "객체 카운터 패턴",
    "story": "배열에 각 항목이 몇 번 나왔는지 세는 **객체 카운터 패턴**은 코딩 테스트와 실무 모두에서 단골로 쓰입니다.\n처음 등장한 후보 `v`는 아직 `counts[v]`가 `undefined`이므로 바로 `+ 1`을 하면 `NaN`(숫자가 아님)이 됩니다! 그래서 `(counts[v] || 0) + 1`처럼 기본값 0을 먼저 깔아 줍니다.",
    "goal": "투표 배열 votes에서 각 후보가 몇 표를 얻었는지 객체로 집계하도록, 처음 등장할 때의 기본값 빈칸(___)을 채우세요.",
    "providedData": "함수 구조: function tallyVotes(votes)\n• votes = [\"A\",\"B\",\"A\",\"C\",\"A\"]",
    "expectedOutput": "예시 1) tallyVotes([\"A\",\"B\",\"A\",\"C\",\"A\"])\n     → {\"A\":3,\"B\":1,\"C\":1}  (투표 집계)",
    "starterCode": "function tallyVotes(votes) {\n  const counts = {};\n  for (const v of votes) {\n    // 아직 표가 기록되지 않은 후보(undefined)의 기본 시작 숫자를 적으세요\n    counts[v] = (counts[v] || ___) + 1;\n  }\n  return counts;\n}\n",
    "solutionCode": "function tallyVotes(votes) {\n  const counts = {};\n  for (const v of votes) {\n    counts[v] = (counts[v] || 0) + 1;\n  }\n  return counts;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "tallyVotes",
      "testCases": [
        {
          "args": [
            [
              "A",
              "B",
              "A",
              "C",
              "A"
            ]
          ],
          "expected": {
            "A": 3,
            "B": 1,
            "C": 1
          },
          "description": "투표 집계"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "왜 (counts[v] || 기본값) + 1을 쓸까?",
        "body": "'A'가 처음 나왔을 때 `counts['A']`는 `undefined`입니다. `undefined || 기본값`은 앞이 비어있으므로 뒤의 기본값을 선택합니다. 여기에 `+ 1`을 했을 때 결과는 1표가 되어야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "과일 개수 세기 예시",
        "body": "처음 본 과일은 0 + 1 = 1, 두 번째 본 과일은 1 + 1 = 2가 됩니다.",
        "codeExample": "const fruits = ['사과', '배', '사과'];\nconst cnt = {};\nfor (const f of fruits) {\n  cnt[f] = (cnt[f] || 0) + 1;\n}\n// cnt → { 사과: 2, 배: 1 }"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "초기 카운트 값",
        "body": "처음 등장했을 때 `기본값 + 1 = 1`이 되어야 하므로 빈칸에 숫자 `0`을 넣으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "첫 등장 시 `(undefined || 0) + 1 = 1`, 재등장 시 `(1 || 0) + 1 = 2`로 누적되어 `{ A: 3, B: 1, C: 1 }`이 정확히 만들어집니다.",
        "codeExample": "function tallyVotes(votes) {\n  const counts = {};\n  for (const v of votes) {\n    counts[v] = (counts[v] || 0) + 1;\n  }\n  return counts;\n}"
      }
    ],
    "sourceRef": "JavaScript/ex09객체.html — 객체 카운터 집계 응용",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 최다 득표 후보",
      "story": "[변형 실습] 본 문제에서 익힌 '객체 카운터 패턴' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "가장 많은 표를 받은 후보 이름을 반환하는 topCandidate(votes)를 작성하세요.",
      "providedData": "함수 구조: function topCandidate(votes)\n• votes = [\"B\",\"A\",\"B\"]",
      "expectedOutput": "예시 1) topCandidate([\"B\",\"A\",\"B\"])\n     → \"B\"  (최다 득표 B)",
      "starterCode": "function topCandidate(votes) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function topCandidate(votes) { const c = {}; let best = '', max = 0; for (const v of votes) { c[v] = (c[v] || 0) + 1; if (c[v] > max) { max = c[v]; best = v; } } return best; }",
      "grading": {
        "mode": "js_code",
        "functionName": "topCandidate",
        "testCases": [
          {
            "args": [
              [
                "B",
                "A",
                "B"
              ]
            ],
            "expected": "B",
            "description": "최다 득표 B"
          }
        ]
      }
    }
  },
  {
    "id": "J1-30",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 1,
    "sectionId": "js-1-obj",
    "sectionTitle": "ex09: 객체 · 동적 키 · 중첩 객체 · 포켓몬 도감 & 입문 최종 보스",
    "orderInStage": 30,
    "type": "boss",
    "bossTier": "stage",
    "title": "JavaScript 입문 최종 보스: 포켓몬 도감 객체 배열 소환기 (ex09 실습)",
    "conceptTag": "객체 배열 · 인덱스 범위 검증 · HTML 생성",
    "story": "JavaScript 입문 최종 보스전(수업 `ex09` 포켓몬 도감 실습)입니다! 객체 여러 개가 들어있는 배열 `pokemon`에서 `idx`번 포켓몬 정보를 꺼내 HTML 문자열을 만듭니다.\n배열에 없는 번호(음수이거나 배열 길이 이상)를 꺼내면 오류가 나므로, 먼저 **`idx >= 0 && idx < 배열길이`** 조건으로 유효한 인덱스인지 검사해야 합니다!",
    "goal": "인덱스 idx가 유효한 범위(0 이상, pokemon 배열 길이 미만)인지 검사하도록 조건식의 빈칸(___)을 채우세요.",
    "providedData": "함수 구조: function summonPokemon(pokemon, idx)\n• pokemon = [{\"name\":\"파이리\",\"type\":\"불꽃\",\"img\":\"0004.png\"},{\"name\":\"꼬부기\",\"type\":\"물\",\"img\":\"0007.png\"},{\"name\":\"이상해씨\",\"type\":\"풀\",\"img\":\"0001.png\"}]\n• idx = 0",
    "expectedOutput": "예시 1) summonPokemon([{\"name\":\"파이리\",\"type\":\"불꽃\",\"img\":\"0004.png\"},{\"name\":\"꼬부기\",\"type\":\"물\",\"img\":\"0007.png\"}..., 0)\n     → \"파이리 (타입 : 불꽃)<br><img src=\\\"0004.png\\\">\"  (0번 파이리 소환)\n예시 2) summonPokemon([{\"name\":\"파이리\",\"type\":\"불꽃\",\"img\":\"0004.png\"}], 3)\n     → \"잘못입력\"  (범위 밖 방어)",
    "starterCode": "function summonPokemon(pokemon, idx) {\n  // 유효한 배열 인덱스의 상한(배열 길이)을 빈칸(___)에 작성하세요\n  if (idx >= 0 && idx < ___) {\n    const p = pokemon[idx];\n    return `${p.name} (타입 : ${p.type})<br><img src=\"${p.img}\">`;\n  }\n  return '잘못입력';\n}\n",
    "solutionCode": "function summonPokemon(pokemon, idx) {\n  if (idx >= 0 && idx < pokemon.length) {\n    const p = pokemon[idx];\n    return `${p.name} (타입 : ${p.type})<br><img src=\"${p.img}\">`;\n  }\n  return '잘못입력';\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "summonPokemon",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "파이리",
                "type": "불꽃",
                "img": "0004.png"
              },
              {
                "name": "꼬부기",
                "type": "물",
                "img": "0007.png"
              },
              {
                "name": "이상해씨",
                "type": "풀",
                "img": "0001.png"
              }
            ],
            0
          ],
          "expected": "파이리 (타입 : 불꽃)<br><img src=\"0004.png\">",
          "description": "0번 파이리 소환"
        },
        {
          "args": [
            [
              {
                "name": "파이리",
                "type": "불꽃",
                "img": "0004.png"
              }
            ],
            3
          ],
          "expected": "잘못입력",
          "description": "범위 밖 방어"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "배열 유효 인덱스 범위 공식",
        "body": "원소가 3개인 배열의 유효 인덱스는 `0, 1, 2`입니다. 즉 `0 <= idx < 3`이며, 여기서 상한 `3`은 배열의 길이 속성으로 구할 수 있습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "배열 범위 검증 예시",
        "body": "안전하게 인덱스를 확인한 뒤 배열 요소를 꺼내는 패턴입니다.",
        "codeExample": "function getItem(list, i) {\n  if (i >= 0 && i < list.length) {\n    return list[i];\n  }\n  return '범위 초과';\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "배열 길이 속성",
        "body": "매개변수 배열 이름이 `pokemon`이므로 `idx < pokemon.length`가 되도록 빈칸에 `pokemon.length`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "idx가 0 이상 `pokemon.length` 미만일 때만 `pokemon[idx]`로 안전하게 이름·타입·이미지 HTML을 조립하고, 범위를 벗어나면 `'잘못입력'`을 반환합니다.",
        "codeExample": "function summonPokemon(pokemon, idx) {\n  if (idx >= 0 && idx < pokemon.length) {\n    const p = pokemon[idx];\n    return `${p.name} (타입 : ${p.type})<br><img src=\"${p.img}\">`;\n  }\n  return '잘못입력';\n}"
      }
    ],
    "sourceRef": "JavaScript J1F — 객체 배열 · 인덱스 범위 검증 · HTML 생성",
    "verified": true,
    "baseXp": 230,
    "baseCoins": 230,
    "variant": {
      "titleSuffix": "변형: 1~N 번호(1-based) 입력 보정 소환기",
      "story": "[변형 실습] 본 문제에서 익힌 '객체 배열 · 인덱스 범위 검증 · HTML 생성' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "1~pokemon.length 번호 num을 받아 num - 1 인덱스의 이름(범위 밖이면 '잘못입력')을 반환하는 summonByNo(pokemon, num)을 작성하세요.",
      "providedData": "함수 구조: function summonByNo(pokemon, num)\n• pokemon = [{\"name\":\"파이리\"},{\"name\":\"꼬부기\"},{\"name\":\"이상해씨\"}]\n• num = 2",
      "expectedOutput": "예시 1) summonByNo([{\"name\":\"파이리\"},{\"name\":\"꼬부기\"},{\"name\":\"이상해씨\"}], 2)\n     → \"꼬부기\"  (2번 -> 꼬부기)\n예시 2) summonByNo([{\"name\":\"파이리\"}], 0)\n     → \"잘못입력\"  (0번 불가)",
      "starterCode": "function summonByNo(pokemon, num) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function summonByNo(pokemon, num) { const i = num - 1; return i >= 0 && i < pokemon.length ? pokemon[i].name : '잘못입력'; }",
      "grading": {
        "mode": "js_code",
        "functionName": "summonByNo",
        "testCases": [
          {
            "args": [
              [
                {
                  "name": "파이리"
                },
                {
                  "name": "꼬부기"
                },
                {
                  "name": "이상해씨"
                }
              ],
              2
            ],
            "expected": "꼬부기",
            "description": "2번 -> 꼬부기"
          },
          {
            "args": [
              [
                {
                  "name": "파이리"
                }
              ],
              0
            ],
            "expected": "잘못입력",
            "description": "0번 불가"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "JavaScript 1스테이지 최종 보스",
      "title": "JavaScript 1스테이지 최종 보스",
      "maxHp": 330,
      "introLine": "객체 배열 · 인덱스 범위 검증 · HTML 생성 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J2-1",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-dom",
    "sectionTitle": "ex10~11: DOM 조회(getElementById · querySelector) · innerText/HTML · 스타일",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "DOM 요소 조회: getElementById · getElementsByTagName (ex10)",
    "conceptTag": "DOM getElementById · getElementsByTagName",
    "story": "수업 `ex10` DOM 기초입니다! 웹 페이지의 HTML 태그들을 JavaScript로 가져와 다루는 통로가 **`document`(이 문제에서는 매개변수 `doc`)**입니다.\n- ID로 1개 찾기: `doc.getElementById('아이디')` (단수 Element!)\n- 태그 이름으로 여러 개 찾기: **`doc.getElementsByTagName('태그명')`** (복수 Elements — 배열처럼 `[0]`, `[1]`로 꺼냅니다!)",
    "goal": "가상 document(doc)에서 id='span_id' 요소의 innerText와 <li> 태그 중 2번째(인덱스 1) 항목의 innerText를 { spanText, secondMenu }로 반환하는 readDomBasic(doc)을 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function readDomBasic(doc)\n• doc = 가상 HTML 문서 (document 객체)\n    <li>김밥</li>\n    <li>라면</li>\n    <li>떡볶이</li>\n    <span id=\"span_id\">본문내용 확인</span>",
    "expectedOutput": "예시 1) readDomBasic(doc)\n     → {\"spanText\":\"본문내용 확인\",\"secondMenu\":\"라면\"}  (ex10 span_id + 2번째 li(라면))",
    "starterCode": "function readDomBasic(doc) {\n  const spanEl = doc.getElementById('span_id');\n  // 'li' 태그 요소들을 모두 목록으로 가져오는 DOM 메서드 이름을 적으세요\n  const liList = doc.___('li');\n  return { spanText: spanEl.innerText, secondMenu: liList[1].innerText };\n}\n",
    "solutionCode": "function readDomBasic(doc) {\n  const spanEl = doc.getElementById('span_id');\n  const liList = doc.getElementsByTagName('li');\n  return { spanText: spanEl.innerText, secondMenu: liList[1].innerText };\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "readDomBasic",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "li",
                    "innerText": "김밥"
                  },
                  {
                    "tag": "li",
                    "innerText": "라면"
                  },
                  {
                    "tag": "li",
                    "innerText": "떡볶이"
                  },
                  {
                    "tag": "span",
                    "id": "span_id",
                    "innerText": "본문내용 확인"
                  }
                ]
              }
            }
          ],
          "expected": {
            "spanText": "본문내용 확인",
            "secondMenu": "라면"
          },
          "description": "ex10 span_id + 2번째 li(라면)"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "단수(Element) vs 복수(Elements) 철자 구분",
        "body": "ID는 문서에 하나뿐이라 `getElementById`지만, `<li>` 같은 태그는 여러 개일 수 있어서 반드시 `Elements`에 복수형 `s`가 붙습니다!"
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "태그 이름으로 요소 목록 조회하기",
        "body": "모든 `<p>` 태그를 가져와 첫 번째 글자를 읽는 예시입니다.",
        "codeExample": "const pList = doc.getElementsByTagName('p');\nconst firstText = pList[0].innerText;"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "정확한 카멜케이스 메서드 이름",
        "body": "`doc.___('li')`의 빈칸에 `getElementsByTagName`을 적으세요. (`Elements`의 s와 대문자 B, T, N을 꼭 확인하세요!)"
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`doc.getElementsByTagName('li')`가 모든 `<li>` 목록을 가져오므로 `liList[1].innerText`로 두 번째 메뉴를 정확히 읽습니다.",
        "codeExample": "function readDomBasic(doc) {\n  const spanEl = doc.getElementById('span_id');\n  const liList = doc.getElementsByTagName('li');\n  return { spanText: spanEl.innerText, secondMenu: liList[1].innerText };\n}"
      }
    ],
    "sourceRef": "JavaScript J2F — DOM getElementById · getElementsByTagName",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: getElementsByClassName으로 모든 텍스트 추출",
      "story": "[변형 실습] 본 문제에서 익힌 'DOM getElementById · getElementsByTagName' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "doc.getElementsByClassName('dom_p') 요소들의 innerText 배열을 반환하는 readDomClass(doc)을 작성하세요.",
      "providedData": "함수 구조: function readDomClass(doc)\n• doc = 가상 HTML 문서 (document 객체)\n    <p class=\"dom_p\">DOM 구조</p>\n    <p class=\"dom_p\">DOM 메소드</p>",
      "expectedOutput": "예시 1) readDomClass(doc)\n     → [\"DOM 구조\",\"DOM 메소드\"]  (dom_p 2개 추출)",
      "starterCode": "function readDomClass(doc) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function readDomClass(doc) { return Array.from(doc.getElementsByClassName('dom_p')).map(el => el.innerText); }",
      "grading": {
        "mode": "js_code",
        "functionName": "readDomClass",
        "testCases": [
          {
            "args": [
              {
                "__miniDom": {
                  "elements": [
                    {
                      "tag": "p",
                      "className": "dom_p",
                      "innerText": "DOM 구조"
                    },
                    {
                      "tag": "p",
                      "className": "dom_p",
                      "innerText": "DOM 메소드"
                    }
                  ]
                }
              }
            ],
            "expected": [
              "DOM 구조",
              "DOM 메소드"
            ],
            "description": "dom_p 2개 추출"
          }
        ]
      }
    }
  },
  {
    "id": "J2-2",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-dom",
    "sectionTitle": "ex10~11: DOM 조회(getElementById · querySelector) · innerText/HTML · 스타일",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "CSS 선택자 DOM 조회: querySelector · querySelectorAll (ex10)",
    "conceptTag": "querySelector · querySelectorAll",
    "story": "수업 `ex10`의 모던 DOM 조회 방식입니다! CSS 선택자(`#id`, `.class`, `li`) 문법을 그대로 쓸 수 있는 메서드 2가지입니다.\n- **`doc.querySelector(선택자)`**: 조건에 맞는 **첫 번째 요소 1개**\n- **`doc.querySelectorAll(선택자)`**: 조건에 맞는 **모든 요소 목록(NodeList)**",
    "goal": "가상 document(doc)에서 querySelector('#tit')의 innerText와 querySelectorAll('li')의 모든 innerText 배열을 { title, items }로 반환하는 readBySelector(doc)을 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function readBySelector(doc)\n• doc = 가상 HTML 문서 (document 객체)\n    <h1 id=\"tit\">오늘은 날씨가 흐리다</h1>\n    <li>김밥</li>\n    <li>라면</li>\n    <li>떡볶이</li>",
    "expectedOutput": "예시 1) readBySelector(doc)\n     → {\"title\":\"오늘은 날씨가 흐리다\",\"items\":[\"김밥\",\"라면\",\"떡볶이\"]}  (ex10 querySelectorAll 순회)",
    "starterCode": "function readBySelector(doc) {\n  const title = doc.querySelector('#tit').innerText;\n  // CSS 선택자 'li'에 일치하는 '모든' 요소를 가져오는 메서드를 적으세요\n  const nodes = doc.___('li');\n  const items = [];\n  for (let i = 0; i < nodes.length; i++) items.push(nodes[i].innerText);\n  return { title, items };\n}\n",
    "solutionCode": "function readBySelector(doc) {\n  const title = doc.querySelector('#tit').innerText;\n  const nodes = doc.querySelectorAll('li');\n  const items = [];\n  for (let i = 0; i < nodes.length; i++) items.push(nodes[i].innerText);\n  return { title, items };\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "readBySelector",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "h1",
                    "id": "tit",
                    "innerText": "오늘은 날씨가 흐리다"
                  },
                  {
                    "tag": "li",
                    "innerText": "김밥"
                  },
                  {
                    "tag": "li",
                    "innerText": "라면"
                  },
                  {
                    "tag": "li",
                    "innerText": "떡볶이"
                  }
                ]
              }
            }
          ],
          "expected": {
            "title": "오늘은 날씨가 흐리다",
            "items": [
              "김밥",
              "라면",
              "떡볶이"
            ]
          },
          "description": "ex10 querySelectorAll 순회"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "querySelector vs querySelectorAll",
        "body": "바로 윗줄에서는 `#tit` 하나만 가져오려고 `querySelector`를 썼습니다. 아래 반복문(`nodes.length`)은 여러 개의 `<li>`를 전부 순회해야 하므로 전체를 가져오는 메서드가 필요합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "querySelectorAll 사용 예시",
        "body": "`.card` 클래스를 가진 모든 요소를 가져오는 예시입니다.",
        "codeExample": "const cards = doc.querySelectorAll('.card');\nfor (let i = 0; i < cards.length; i++) {\n  console.log(cards[i].innerText);\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "메서드 이름 입력",
        "body": "`querySelector` 뒤에 `All`을 붙인 `querySelectorAll`을 빈칸에 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`doc.querySelectorAll('li')`로 모든 `<li>`를 가져와 `innerText`를 차례로 배열에 담아 반환합니다.",
        "codeExample": "function readBySelector(doc) {\n  const title = doc.querySelector('#tit').innerText;\n  const nodes = doc.querySelectorAll('li');\n  const items = [];\n  for (let i = 0; i < nodes.length; i++) items.push(nodes[i].innerText);\n  return { title, items };\n}"
      }
    ],
    "sourceRef": "JavaScript J2F — querySelector · querySelectorAll",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 클래스 선택자 개수와 첫 항목",
      "story": "[변형 실습] 본 문제에서 익힌 'querySelector · querySelectorAll' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "doc.querySelectorAll('.dom_p')의 { count, first }를 반환하는 readClassSummary(doc)을 작성하세요.",
      "providedData": "함수 구조: function readClassSummary(doc)\n• doc = 가상 HTML 문서 (document 객체)\n    <p class=\"dom_p\">DOM 구조</p>\n    <p class=\"dom_p\">DOM 메소드</p>",
      "expectedOutput": "예시 1) readClassSummary(doc)\n     → {\"count\":2,\"first\":\"DOM 구조\"}  (2개 문단 요약)",
      "starterCode": "function readClassSummary(doc) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function readClassSummary(doc) { const list = doc.querySelectorAll('.dom_p'); return { count: list.length, first: list[0]?.innerText ?? '' }; }",
      "grading": {
        "mode": "js_code",
        "functionName": "readClassSummary",
        "testCases": [
          {
            "args": [
              {
                "__miniDom": {
                  "elements": [
                    {
                      "tag": "p",
                      "className": "dom_p",
                      "innerText": "DOM 구조"
                    },
                    {
                      "tag": "p",
                      "className": "dom_p",
                      "innerText": "DOM 메소드"
                    }
                  ]
                }
              }
            ],
            "expected": {
              "count": 2,
              "first": "DOM 구조"
            },
            "description": "2개 문단 요약"
          }
        ]
      }
    }
  },
  {
    "id": "J2-3",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-dom",
    "sectionTitle": "ex10~11: DOM 조회(getElementById · querySelector) · innerText/HTML · 스타일",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "innerText vs innerHTML 차이 이해와 링크 삽입 (ex10)",
    "conceptTag": "innerText · innerHTML",
    "story": "수업 `ex10` 핵심 비교! DOM 요소의 내용을 바꿀 때 두 속성의 차이를 꼭 구분해야 합니다.\n- **`el.innerText`**: 순수 글자만 넣음 (`<a>`를 넣어도 태그가 그대로 글자로 화면에 찍힘)\n- **`el.innerHTML`**: HTML 태그를 실제 링크·제목·목록 태그로 해석해서 삽입함!",
    "goal": "가상 document(doc)에서 #tit의 innerHTML에 `<a href=\"${url}\">${label}</a>`를 설정하고, #notice의 innerText에 `${label} 준비 완료`를 설정한 뒤 { html, text }를 반환하는 setLinkAndText(doc, url, label)을 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function setLinkAndText(doc, url, label)\n• doc = 가상 HTML 문서 (document 객체)\n    <h1 id=\"tit\"></h1>\n    <p id=\"notice\"></p>\n• url = \"https://www.naver.com\"\n• label = \"네이버 이동\"",
    "expectedOutput": "예시 1) setLinkAndText(doc, \"https://www.naver.com\", \"네이버 이동\")\n     → {\"html\":\"<a href=\\\"https://www.naver.com\\\">네이버 이동</a>\",\"text\":\"네이버 이동 준비 완료\"}  (ex10 네이버 링크 innerHTML)",
    "starterCode": "function setLinkAndText(doc, url, label) {\n  const h1 = doc.getElementById('tit');\n  const p = doc.getElementById('notice');\n  // '<a href=...>' 같은 HTML 태그가 실제 태그로 적용되도록 하는 속성을 적으세요\n  h1.___ = `<a href=\"${url}\">${label}</a>`;\n  p.innerText = `${label} 준비 완료`;\n  return { html: h1.innerHTML, text: p.innerText };\n}\n",
    "solutionCode": "function setLinkAndText(doc, url, label) {\n  const h1 = doc.getElementById('tit');\n  const p = doc.getElementById('notice');\n  h1.innerHTML = `<a href=\"${url}\">${label}</a>`;\n  p.innerText = `${label} 준비 완료`;\n  return { html: h1.innerHTML, text: p.innerText };\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "setLinkAndText",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "h1",
                    "id": "tit"
                  },
                  {
                    "tag": "p",
                    "id": "notice"
                  }
                ]
              }
            },
            "https://www.naver.com",
            "네이버 이동"
          ],
          "expected": {
            "html": "<a href=\"https://www.naver.com\">네이버 이동</a>",
            "text": "네이버 이동 준비 완료"
          },
          "description": "ex10 네이버 링크 innerHTML"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "innerText와 innerHTML의 결정적 차이",
        "body": "아래 줄 `p.innerText`는 순수 안내 글자만 넣지만, 윗줄 `h1`에는 `<a href=\"...\">` 링크 태그를 실제로 렌더링해야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "innerHTML로 HTML 태그 삽입 예시",
        "body": "요소 안에 강조 태그를 삽입하는 예시입니다.",
        "codeExample": "const box = doc.getElementById('msg');\nbox.innerHTML = '<strong>공지사항</strong>';"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대문자 HTML 철자 확인",
        "body": "`h1.___`의 빈칸에 `innerHTML`을 적으세요. (HTML 4글자는 모두 대문자입니다!)"
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`h1.innerHTML`에 `<a>` 태그를 넣고 `p.innerText`에 안내 텍스트를 설정해 두 값을 모두 반환합니다.",
        "codeExample": "function setLinkAndText(doc, url, label) {\n  const h1 = doc.getElementById('tit');\n  const p = doc.getElementById('notice');\n  h1.innerHTML = `<a href=\"${url}\">${label}</a>`;\n  p.innerText = `${label} 준비 완료`;\n  return { html: h1.innerHTML, text: p.innerText };\n}"
      }
    ],
    "sourceRef": "JavaScript J2F — innerText · innerHTML",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: strong 강조 HTML 삽입",
      "story": "[변형 실습] 본 문제에서 익힌 'innerText · innerHTML' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "#msg의 innerHTML에 `<strong>${word}</strong>`를 대입해 반환하는 setBoldHtml(doc, word)를 작성하세요.",
      "providedData": "함수 구조: function setBoldHtml(doc, word)\n• doc = 가상 HTML 문서 (document 객체)\n    <div id=\"msg\"></div>\n• word = \"강조\"",
      "expectedOutput": "예시 1) setBoldHtml(doc, \"강조\")\n     → \"<strong>강조</strong>\"  (strong 태그 삽입)",
      "starterCode": "function setBoldHtml(doc, word) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function setBoldHtml(doc, word) { const el = doc.getElementById('msg'); el.innerHTML = `<strong>${word}</strong>`; return el.innerHTML; }",
      "grading": {
        "mode": "js_code",
        "functionName": "setBoldHtml",
        "testCases": [
          {
            "args": [
              {
                "__miniDom": {
                  "elements": [
                    {
                      "tag": "div",
                      "id": "msg"
                    }
                  ]
                }
              },
              "강조"
            ],
            "expected": "<strong>강조</strong>",
            "description": "strong 태그 삽입"
          }
        ]
      }
    }
  },
  {
    "id": "J2-4",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-dom",
    "sectionTitle": "ex10~11: DOM 조회(getElementById · querySelector) · innerText/HTML · 스타일",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "카운터 증가·감소 DOM 상태 갱신 (parseInt · 0 방어) (ex11)",
    "conceptTag": "DOM parseInt · 0 미만 방지",
    "story": "수업 `ex11` 카운터 실습입니다! DOM 요소의 `innerText`는 화면에 `'0'`처럼 보여도 **항상 문자열(String)**입니다.\n따라서 숫자로 1을 더하거나 빼려면 반드시 `parseInt(p.innerText, 10)`으로 정수로 바꾼 뒤 계산하고, 감소(`dec`)할 때는 **0보다 작아지지 않도록(음수 방어)** 조건을 걸어 줍니다!",
    "goal": "가상 document(doc)의 #num 요소에 actions(['inc', 'dec', ...])를 순서대로 적용('inc': +1, 'dec': 현재값 > 0일 때만 -1)한 최종 숫자 문자열을 반환하는 runCounterDom(doc, actions)를 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runCounterDom(doc, actions)\n• doc = 가상 HTML 문서 (document 객체)\n    <p id=\"num\">0</p>\n• actions = [\"dec\",\"inc\",\"inc\",\"dec\"]",
    "expectedOutput": "예시 1) runCounterDom(doc, [\"dec\",\"inc\",\"inc\",\"dec\"])\n     → \"1\"  (0 미만 방어 후 +2 -1 = 1)\n예시 2) runCounterDom(doc, [\"dec\",\"dec\",\"dec\"])\n     → \"0\"  (0에서 정지)",
    "starterCode": "function runCounterDom(doc, actions) {\n  const p = doc.getElementById('num');\n  for (const act of actions) {\n    const cur = parseInt(p.innerText, 10);\n    if (act === 'inc') p.innerText = String(cur + 1);\n    // 현재 숫자 cur이 0보다 클 때만 감소하도록 음수 방어 조건식을 적으세요\n    else if (act === 'dec' && ___) p.innerText = String(cur - 1);\n  }\n  return p.innerText;\n}\n",
    "solutionCode": "function runCounterDom(doc, actions) {\n  const p = doc.getElementById('num');\n  for (const act of actions) {\n    const cur = parseInt(p.innerText, 10);\n    if (act === 'inc') p.innerText = String(cur + 1);\n    else if (act === 'dec' && cur > 0) p.innerText = String(cur - 1);\n  }\n  return p.innerText;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runCounterDom",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "p",
                    "id": "num",
                    "innerText": "0"
                  }
                ]
              }
            },
            [
              "dec",
              "inc",
              "inc",
              "dec"
            ]
          ],
          "expected": "1",
          "description": "0 미만 방어 후 +2 -1 = 1"
        },
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "p",
                    "id": "num",
                    "innerText": "2"
                  }
                ]
              }
            },
            [
              "dec",
              "dec",
              "dec"
            ]
          ],
          "expected": "0",
          "description": "0에서 정지"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "0 미만으로 내려가지 않게 막는 조건",
        "body": "현재 값이 `cur`에 정수로 담겨 있습니다. `cur`이 0일 때 `'dec'` 명령이 와도 빼지 않으려면, `cur`이 몇보다 커야 감소할 수 있을지 생각해 보세요."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "하한 0 방어 감소 예시",
        "body": "재고 수량이 0 밑으로 떨어지지 않게 지키는 예시입니다.",
        "codeExample": "let stock = 0;\nif (action === 'minus' && stock > 0) {\n  stock = stock - 1;\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "조건식 작성",
        "body": "`else if (act === 'dec' && ___)`의 빈칸에 `cur > 0`을 넣으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`cur > 0`일 때만 `cur - 1`을 대입하므로, 0에서 `'dec'`를 눌러도 음수가 되지 않고 `'0'`을 안전하게 지킵니다.",
        "codeExample": "function runCounterDom(doc, actions) {\n  const p = doc.getElementById('num');\n  for (const act of actions) {\n    const cur = parseInt(p.innerText, 10);\n    if (act === 'inc') p.innerText = String(cur + 1);\n    else if (act === 'dec' && cur > 0) p.innerText = String(cur - 1);\n  }\n  return p.innerText;\n}"
      }
    ],
    "sourceRef": "JavaScript J2F — DOM parseInt · 0 미만 방지",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 상한(maxVal) 포함 카운터",
      "story": "[변형 실습] 본 문제에서 익힌 'DOM parseInt · 0 미만 방지' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "상한 maxVal을 넘지 않게 증가시키는 runBoundedCounter(doc, actions, maxVal)을 작성하세요.",
      "providedData": "함수 구조: function runBoundedCounter(doc, actions, maxVal)\n• doc = 가상 HTML 문서 (document 객체)\n    <p id=\"num\">1</p>\n• actions = [\"inc\",\"inc\",\"inc\"]\n• maxVal = 2",
      "expectedOutput": "예시 1) runBoundedCounter(doc, [\"inc\",\"inc\",\"inc\"], 2)\n     → \"2\"  (상한 2 유지)",
      "starterCode": "function runBoundedCounter(doc, actions, maxVal) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function runBoundedCounter(doc, actions, maxVal) { const p = doc.getElementById('num'); for (const a of actions) { const c = parseInt(p.innerText, 10); if (a === 'inc' && c < maxVal) p.innerText = String(c + 1); else if (a === 'dec' && c > 0) p.innerText = String(c - 1); } return p.innerText; }",
      "grading": {
        "mode": "js_code",
        "functionName": "runBoundedCounter",
        "testCases": [
          {
            "args": [
              {
                "__miniDom": {
                  "elements": [
                    {
                      "tag": "p",
                      "id": "num",
                      "innerText": "1"
                    }
                  ]
                }
              },
              [
                "inc",
                "inc",
                "inc"
              ],
              2
            ],
            "expected": "2",
            "description": "상한 2 유지"
          }
        ]
      }
    }
  },
  {
    "id": "J2-5",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-dom",
    "sectionTitle": "ex10~11: DOM 조회(getElementById · querySelector) · innerText/HTML · 스타일",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "J2A 보스: 동적 HTML 누적(innerHTML +=) & 스타일 제어 (ex11)",
    "conceptTag": "innerHTML += · el.style 종합",
    "story": "JavaScript 초급 최종 보스전(수업 `ex11` DOM 활용 실습)입니다!\nDOM 요소의 CSS 스타일을 JS로 바꿀 때 `el.style.속성 = '값'`을 쓰는데, CSS의 하이픈(`-`) 이름은 JavaScript에서 뺄셈으로 오해되므로 **하이픈을 없애고 다음 글자를 대문자로 바꾸는 카멜케이스**로 적습니다! (예: `font-size` → `fontSize`, `background-color` → `?`)",
    "goal": "가상 document(doc)에서: 1) #divTag에 '<h1>DOM 활용하기!</h1>'와 과목 배열 subjects의 `<ul><li>...</li></ul>`를 innerHTML +=로 누적하고 2) 첫 번째 <span>의 style.backgroundColor='green', color='white', fontSize='30px'를 설정해 { html, bg, color, fontSize }를 반환하는 buildDomPanel(doc, subjects)를 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function buildDomPanel(doc, subjects)\n• doc = 가상 HTML 문서 (document 객체)\n    <div id=\"divTag\"></div>\n    <span>DOM</span>\n• subjects = [\"PY\",\"JV\",\"DB\"]",
    "expectedOutput": "예시 1) buildDomPanel(doc, [\"PY\",\"JV\",\"DB\"])\n     → {\"html\":\"<h1>DOM 활용하기!</h1><ul><li>PY</li><li>JV</li><li>DB</li></ul>\",\"bg\":\"green\",\"color\":\"white\",\"fontSize\":\"30px\"}  (ex11 동적 태그+스타일)",
    "starterCode": "function buildDomPanel(doc, subjects) {\n  const div = doc.getElementById('divTag');\n  div.innerHTML += '<h1>DOM 활용하기!</h1>';\n  div.innerHTML += `<ul>${subjects.map(s => `<li>${s}</li>`).join('')}</ul>`;\n  const spans = doc.getElementsByTagName('span');\n  // CSS 'background-color'를 JS style 카멜케이스 속성 이름으로 빈칸(___)에 적으세요\n  spans[0].style.___ = 'green';\n  spans[0].style.color = 'white';\n  spans[0].style.fontSize = '30px';\n  return { html: div.innerHTML, bg: spans[0].style.backgroundColor, color: spans[0].style.color, fontSize: spans[0].style.fontSize };\n}\n",
    "solutionCode": "function buildDomPanel(doc, subjects) {\n  const div = doc.getElementById('divTag');\n  div.innerHTML += '<h1>DOM 활용하기!</h1>';\n  div.innerHTML += `<ul>${subjects.map(s => `<li>${s}</li>`).join('')}</ul>`;\n  const spans = doc.getElementsByTagName('span');\n  spans[0].style.backgroundColor = 'green';\n  spans[0].style.color = 'white';\n  spans[0].style.fontSize = '30px';\n  return { html: div.innerHTML, bg: spans[0].style.backgroundColor, color: spans[0].style.color, fontSize: spans[0].style.fontSize };\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "buildDomPanel",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "div",
                    "id": "divTag",
                    "innerHTML": ""
                  },
                  {
                    "tag": "span",
                    "innerText": "DOM"
                  }
                ]
              }
            },
            [
              "PY",
              "JV",
              "DB"
            ]
          ],
          "expected": {
            "html": "<h1>DOM 활용하기!</h1><ul><li>PY</li><li>JV</li><li>DB</li></ul>",
            "bg": "green",
            "color": "white",
            "fontSize": "30px"
          },
          "description": "ex11 동적 태그+스타일"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "CSS 하이픈(-) → JS 카멜케이스 변환 규칙",
        "body": "바로 아래 줄을 보세요! CSS의 `font-size`가 JS에서는 `fontSize`로 바뀌어 있습니다. 같은 규칙을 `background-color`에 적용하면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "JS style 카멜케이스 예시",
        "body": "자주 쓰는 CSS → JS style 속성 변환표입니다.",
        "codeExample": "el.style.fontSize = '24px';        // font-size\nel.style.marginLeft = '100px';     // margin-left\nel.style.borderRadius = '8px';     // border-radius"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "배경색 style 속성 이름",
        "body": "`spans[0].style.___ = 'green';`의 빈칸에 `backgroundColor`를 적으세요. (C만 대문자!)"
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`innerHTML +=`로 제목과 `<ul>` 목록을 누적 추가하고 `style.backgroundColor = 'green'`으로 배경색까지 제어해 반환합니다.",
        "codeExample": "function buildDomPanel(doc, subjects) {\n  const div = doc.getElementById('divTag');\n  div.innerHTML += '<h1>DOM 활용하기!</h1>';\n  div.innerHTML += `<ul>${subjects.map(s => `<li>${s}</li>`).join('')}</ul>`;\n  const spans = doc.getElementsByTagName('span');\n  spans[0].style.backgroundColor = 'green';\n  spans[0].style.color = 'white';\n  spans[0].style.fontSize = '30px';\n  return { html: div.innerHTML, bg: spans[0].style.backgroundColor, color: spans[0].style.color, fontSize: spans[0].style.fontSize };\n}"
      }
    ],
    "sourceRef": "JavaScript J2F — innerHTML += · el.style 종합",
    "verified": true,
    "baseXp": 130,
    "baseCoins": 125,
    "variant": {
      "titleSuffix": "변형: 여러 span 교차 배경색 적용",
      "story": "[변형 실습] 본 문제에서 익힌 'innerHTML += · el.style 종합' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "모든 span에 짝수 인덱스는 'green', 홀수 인덱스는 'blue' 배경색을 지정해 배열로 반환하는 stripeSpans(doc)을 작성하세요.",
      "providedData": "함수 구조: function stripeSpans(doc)\n• doc = 가상 HTML 문서 (document 객체)\n    <span></span>\n    <span></span>\n    <span></span>",
      "expectedOutput": "예시 1) stripeSpans(doc)\n     → [\"green\",\"blue\",\"green\"]  (교차 배경색)",
      "starterCode": "function stripeSpans(doc) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function stripeSpans(doc) { const sp = doc.getElementsByTagName('span'); const out = []; for (let i = 0; i < sp.length; i++) { sp[i].style.backgroundColor = i % 2 === 0 ? 'green' : 'blue'; out.push(sp[i].style.backgroundColor); } return out; }",
      "grading": {
        "mode": "js_code",
        "functionName": "stripeSpans",
        "testCases": [
          {
            "args": [
              {
                "__miniDom": {
                  "elements": [
                    {
                      "tag": "span"
                    },
                    {
                      "tag": "span"
                    },
                    {
                      "tag": "span"
                    }
                  ]
                }
              }
            ],
            "expected": [
              "green",
              "blue",
              "green"
            ],
            "description": "교차 배경색"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "J2A DOM 스타일 수호자",
      "title": "JavaScript ex10~11 보스",
      "maxHp": 190,
      "introLine": "innerHTML += · el.style 종합 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J2-6",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-event",
    "sectionTitle": "ex12~15: DOM 이벤트(addEventListener · 이미지 토글 · input · div 스타일)",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "onclick 덮어쓰기 vs addEventListener 다중 핸들러 (ex12)",
    "conceptTag": "addEventListener · 다중 이벤트 리스너",
    "story": "수업 `ex12` 이벤트 핵심 비교! `btn.onclick = fn1; btn.onclick = fn2;`처럼 `onclick`에 대입하면 **나중 함수가 앞 함수를 덮어써 버립니다**.\n반면 **`btn.addEventListener('click', fn)`**을 사용하면 하나의 버튼에 **여러 개의 클릭 핸들러를 모두 누적 등록**해 순서대로 실행할 수 있습니다!",
    "goal": "가상 document(doc)에서 #btn에 addEventListener('click', ...)를 2개 등록(1번: #spanTag의 style.color='green', fontSize='30px' 변경 + logs.push('style'); 2번: logs.push('audit'))한 뒤 btn.click()을 실행해 { logs, color, fontSize }를 반환하는 bindMultiListeners(doc)을 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function bindMultiListeners(doc)\n• doc = 가상 HTML 문서 (document 객체)\n    <button id=\"btn\"></button>\n    <span id=\"spanTag\"></span>",
    "expectedOutput": "예시 1) bindMultiListeners(doc)\n     → {\"logs\":[\"style\",\"audit\"],\"color\":\"green\",\"fontSize\":\"30px\"}  (ex12 다중 리스너 모두 실행)",
    "starterCode": "function bindMultiListeners(doc) {\n  const btn = doc.getElementById('btn');\n  const span = doc.getElementById('spanTag');\n  const logs = [];\n  // 기존 핸들러를 덮어쓰지 않고 'click' 이벤트 리스너를 추가 등록하는 메서드를 적으세요\n  btn.___('click', () => {\n    span.style.color = 'green';\n    span.style.fontSize = '30px';\n    logs.push('style');\n  });\n  btn.addEventListener('click', () => {\n    logs.push('audit');\n  });\n  btn.click();\n  return { logs, color: span.style.color, fontSize: span.style.fontSize };\n}\n",
    "solutionCode": "function bindMultiListeners(doc) {\n  const btn = doc.getElementById('btn');\n  const span = doc.getElementById('spanTag');\n  const logs = [];\n  btn.addEventListener('click', () => {\n    span.style.color = 'green';\n    span.style.fontSize = '30px';\n    logs.push('style');\n  });\n  btn.addEventListener('click', () => {\n    logs.push('audit');\n  });\n  btn.click();\n  return { logs, color: span.style.color, fontSize: span.style.fontSize };\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "bindMultiListeners",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "button",
                    "id": "btn"
                  },
                  {
                    "tag": "span",
                    "id": "spanTag"
                  }
                ]
              }
            }
          ],
          "expected": {
            "logs": [
              "style",
              "audit"
            ],
            "color": "green",
            "fontSize": "30px"
          },
          "description": "ex12 다중 리스너 모두 실행"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "다중 이벤트 리스너 등록 표준 메서드",
        "body": "바로 아래 두 번째 클릭 리스너 등록 코드를 참고해 보세요! 두 핸들러가 모두 실행되어야 `logs`에 `['style', 'audit']` 둘 다 기록됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "addEventListener 다중 등록 예시",
        "body": "클릭 시 두 가지 작업을 모두 실행하는 예시입니다.",
        "codeExample": "btn.addEventListener('click', () => console.log('첫 번째'));\nbtn.addEventListener('click', () => console.log('두 번째'));"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "카멜케이스 철자 확인",
        "body": "`btn.___('click', ...)`의 빈칸에 `addEventListener`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "두 번의 `addEventListener('click', ...)`이 덮어쓰기 없이 차례로 실행되어 스타일 변경과 감사 로그가 모두 반영됩니다.",
        "codeExample": "function bindMultiListeners(doc) {\n  const btn = doc.getElementById('btn');\n  const span = doc.getElementById('spanTag');\n  const logs = [];\n  btn.addEventListener('click', () => {\n    span.style.color = 'green';\n    span.style.fontSize = '30px';\n    logs.push('style');\n  });\n  btn.addEventListener('click', () => {\n    logs.push('audit');\n  });\n  btn.click();\n  return { logs, color: span.style.color, fontSize: span.style.fontSize };\n}"
      }
    ],
    "sourceRef": "JavaScript J3F — addEventListener · 다중 이벤트 리스너",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: onclick 덮어쓰기 vs addEventListener 호출 횟수 비교",
      "story": "[변형 실습] 본 문제에서 익힌 'addEventListener · 다중 이벤트 리스너' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "onclick을 2번 대입한 p1과 addEventListener를 2번 등록한 p2를 각각 1회 클릭했을 때 실행 횟수 { propCalls, listenerCalls }를 반환하는 compareEventBinding(doc)을 작성하세요.",
      "providedData": "함수 구조: function compareEventBinding(doc)\n• doc = 가상 HTML 문서 (document 객체)\n    <p id=\"p1\"></p>\n    <p id=\"p2\"></p>",
      "expectedOutput": "예시 1) compareEventBinding(doc)\n     → {\"propCalls\":1,\"listenerCalls\":2}  (onclick 1회 vs addEventListener 2회)",
      "starterCode": "function compareEventBinding(doc) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function compareEventBinding(doc) { let a = 0, b = 0; const p1 = doc.getElementById('p1'), p2 = doc.getElementById('p2'); p1.onclick = () => { a++; }; p1.onclick = () => { a++; }; p2.addEventListener('click', () => { b++; }); p2.addEventListener('click', () => { b++; }); p1.click(); p2.click(); return { propCalls: a, listenerCalls: b }; }",
      "grading": {
        "mode": "js_code",
        "functionName": "compareEventBinding",
        "testCases": [
          {
            "args": [
              {
                "__miniDom": {
                  "elements": [
                    {
                      "tag": "p",
                      "id": "p1"
                    },
                    {
                      "tag": "p",
                      "id": "p2"
                    }
                  ]
                }
              }
            ],
            "expected": {
              "propCalls": 1,
              "listenerCalls": 2
            },
            "description": "onclick 1회 vs addEventListener 2회"
          }
        ]
      }
    }
  },
  {
    "id": "J2-7",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-event",
    "sectionTitle": "ex12~15: DOM 이벤트(addEventListener · 이미지 토글 · input · div 스타일)",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "클릭 이벤트로 이미지 src 토글하기 (ex13 실습)",
    "conceptTag": "addEventListener · img.src 토글",
    "story": "수업 `ex13` 이미지 토글 실습입니다! 버튼을 클릭할 때마다 `<img>` 요소의 `src` 속성을 두 이미지 주소(`src1`, `src2`) 사이에서 번갈아 바꿉니다.\n현재 `img.src`가 `src1`과 같으면 다른 이미지로, 그렇지 않으면 다시 `src1`로 바꾸는 삼항 연산자 토글 패턴입니다.",
    "goal": "가상 document(doc)의 #btn에 클릭 이벤트를 등록해 #imgid.src가 src1이면 src2로, 아니면 src1로 전환하고, clicks회 클릭한 뒤 최종 img.src를 반환하는 setupImageToggle(doc, src1, src2, clicks)를 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function setupImageToggle(doc, src1, src2, clicks)\n• doc = 가상 HTML 문서 (document 객체)\n    <img id=\"imgid\" src=\"a.png\">\n    <button id=\"btn\"></button>\n• src1 = \"a.png\"\n• src2 = \"b.png\"\n• clicks = 1",
    "expectedOutput": "예시 1) setupImageToggle(doc, \"a.png\", \"b.png\", 1)\n     → \"b.png\"  (1회 클릭 -> b.png)\n예시 2) setupImageToggle(doc, \"a.png\", \"b.png\", 2)\n     → \"a.png\"  (2회 클릭 -> a.png 복귀)",
    "starterCode": "function setupImageToggle(doc, src1, src2, clicks) {\n  const img = doc.getElementById('imgid');\n  const btn = doc.getElementById('btn');\n  btn.addEventListener('click', () => {\n    // 현재 이미지가 src1일 때 바꿔 띄울 두 번째 이미지 주소 변수를 적으세요\n    img.src = img.src === src1 ? ___ : src1;\n  });\n  for (let i = 0; i < clicks; i++) btn.click();\n  return img.src;\n}\n",
    "solutionCode": "function setupImageToggle(doc, src1, src2, clicks) {\n  const img = doc.getElementById('imgid');\n  const btn = doc.getElementById('btn');\n  btn.addEventListener('click', () => {\n    img.src = img.src === src1 ? src2 : src1;\n  });\n  for (let i = 0; i < clicks; i++) btn.click();\n  return img.src;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "setupImageToggle",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "img",
                    "id": "imgid",
                    "src": "a.png"
                  },
                  {
                    "tag": "button",
                    "id": "btn"
                  }
                ]
              }
            },
            "a.png",
            "b.png",
            1
          ],
          "expected": "b.png",
          "description": "1회 클릭 -> b.png"
        },
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "img",
                    "id": "imgid",
                    "src": "a.png"
                  },
                  {
                    "tag": "button",
                    "id": "btn"
                  }
                ]
              }
            },
            "a.png",
            "b.png",
            2
          ],
          "expected": "a.png",
          "description": "2회 클릭 -> a.png 복귀"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "두 값 사이 토글(Toggle) 삼항 패턴",
        "body": "`현재값 === A ? B : A`는 A이면 B로, B이면 A로 클릭마다 정확히 번갈아 바뀝니다. 지금 `img.src === src1`이 참일 때 넣을 값이 빈칸입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "테마 토글 클릭 이벤트 예시",
        "body": "light와 dark를 클릭마다 번갈아 바꾸는 예시입니다.",
        "codeExample": "btn.addEventListener('click', () => {\n  mode = mode === 'light' ? 'dark' : 'light';\n});"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "두 번째 이미지 매개변수명",
        "body": "매개변수 목록 `(doc, src1, src2, clicks)`에서 두 번째 이미지는 `src2`입니다. 빈칸에 `src2`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "홀수 번 클릭하면 `src2`, 짝수 번 클릭하면 `src1`로 정확히 토글되어 반환됩니다.",
        "codeExample": "function setupImageToggle(doc, src1, src2, clicks) {\n  const img = doc.getElementById('imgid');\n  const btn = doc.getElementById('btn');\n  btn.addEventListener('click', () => {\n    img.src = img.src === src1 ? src2 : src1;\n  });\n  for (let i = 0; i < clicks; i++) btn.click();\n  return img.src;\n}"
      }
    ],
    "sourceRef": "JavaScript J3F — addEventListener · img.src 토글",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: N장 이미지 갤러리 순환 토글",
      "story": "[변형 실습] 본 문제에서 익힌 'addEventListener · img.src 토글' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "이미지 배열 urls를 클릭할 때마다 순환((idx + 1) % urls.length)해 clicks회 클릭 후 img.src를 반환하는 cycleGallery(doc, urls, clicks)를 작성하세요.",
      "providedData": "함수 구조: function cycleGallery(doc, urls, clicks)\n• doc = 가상 HTML 문서 (document 객체)\n    <img id=\"imgid\">\n    <button id=\"btn\"></button>\n• urls = [\"1.png\",\"2.png\",\"3.png\"]\n• clicks = 4",
      "expectedOutput": "예시 1) cycleGallery(doc, [\"1.png\",\"2.png\",\"3.png\"], 4)\n     → \"2.png\"  (3장 순환 4회 -> 2.png)",
      "starterCode": "function cycleGallery(doc, urls, clicks) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function cycleGallery(doc, urls, clicks) { const img = doc.getElementById('imgid'), btn = doc.getElementById('btn'); let idx = 0; img.src = urls[0]; btn.addEventListener('click', () => { idx = (idx + 1) % urls.length; img.src = urls[idx]; }); for (let i = 0; i < clicks; i++) btn.click(); return img.src; }",
      "grading": {
        "mode": "js_code",
        "functionName": "cycleGallery",
        "testCases": [
          {
            "args": [
              {
                "__miniDom": {
                  "elements": [
                    {
                      "tag": "img",
                      "id": "imgid"
                    },
                    {
                      "tag": "button",
                      "id": "btn"
                    }
                  ]
                }
              },
              [
                "1.png",
                "2.png",
                "3.png"
              ],
              4
            ],
            "expected": "2.png",
            "description": "3장 순환 4회 -> 2.png"
          }
        ]
      }
    }
  },
  {
    "id": "J2-8",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-event",
    "sectionTitle": "ex12~15: DOM 이벤트(addEventListener · 이미지 토글 · input · div 스타일)",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "getElementsByName + input.value 덧셈 이벤트 (ex14 실습)",
    "conceptTag": "getElementsByName · input.value · parseInt",
    "story": "수업 `ex14` `<input>` 입력 덧셈 실습입니다! HTML `<input name=\"num\">`처럼 같은 `name` 속성을 가진 입력창 여러 개를 한 번에 가져올 때는 **`doc.getElementsByName('num')`**을 사용합니다.\n가져온 입력창의 사용자 입력 텍스트는 `.innerText`가 아니라 **`.value`** 속성으로 읽는다는 점도 꼭 기억하세요!",
    "goal": "가상 document(doc)에서 getElementsByName('num') 두 입력값(value)을 parseInt로 읽어 #btn 클릭 시 합계 문자열(NaN이면 '입력 오류')을 #result.innerText에 기록하고 반환하는 runInputAdder(doc)을 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runInputAdder(doc)\n• doc = 가상 HTML 문서 (document 객체)\n    <input name=\"num\" value=\"15\">\n    <input name=\"num\" value=\"27\">\n    <button id=\"btn\"></button>\n    <span id=\"result\">0</span>",
    "expectedOutput": "예시 1) runInputAdder(doc)\n     → \"42\"  (ex14 15 + 27 = 42)\n예시 2) runInputAdder(doc)\n     → \"입력 오류\"  (NaN 입력 방어)",
    "starterCode": "function runInputAdder(doc) {\n  // HTML name='num' 속성을 가진 모든 input 요소를 찾는 DOM 메서드를 적으세요\n  const nums = doc.___('num');\n  const btn = doc.getElementById('btn');\n  const result = doc.getElementById('result');\n  btn.addEventListener('click', () => {\n    const a = parseInt(nums[0].value, 10);\n    const b = parseInt(nums[1].value, 10);\n    result.innerText = Number.isNaN(a) || Number.isNaN(b) ? '입력 오류' : String(a + b);\n  });\n  btn.click();\n  return result.innerText;\n}\n",
    "solutionCode": "function runInputAdder(doc) {\n  const nums = doc.getElementsByName('num');\n  const btn = doc.getElementById('btn');\n  const result = doc.getElementById('result');\n  btn.addEventListener('click', () => {\n    const a = parseInt(nums[0].value, 10);\n    const b = parseInt(nums[1].value, 10);\n    result.innerText = Number.isNaN(a) || Number.isNaN(b) ? '입력 오류' : String(a + b);\n  });\n  btn.click();\n  return result.innerText;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runInputAdder",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "input",
                    "name": "num",
                    "value": "15"
                  },
                  {
                    "tag": "input",
                    "name": "num",
                    "value": "27"
                  },
                  {
                    "tag": "button",
                    "id": "btn"
                  },
                  {
                    "tag": "span",
                    "id": "result",
                    "innerText": "0"
                  }
                ]
              }
            }
          ],
          "expected": "42",
          "description": "ex14 15 + 27 = 42"
        },
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "input",
                    "name": "num",
                    "value": "abc"
                  },
                  {
                    "tag": "input",
                    "name": "num",
                    "value": "10"
                  },
                  {
                    "tag": "button",
                    "id": "btn"
                  },
                  {
                    "tag": "span",
                    "id": "result",
                    "innerText": "0"
                  }
                ]
              }
            }
          ],
          "expected": "입력 오류",
          "description": "NaN 입력 방어"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "name 속성으로 여러 input 가져오기",
        "body": "`getElementsByTagName`, `getElementsByClassName`과 같은 형제 메서드입니다. 이번에는 `name` 속성 기준이므로 끝에 어떤 단어가 올지 떠올려 보세요."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "getElementsByName + .value 읽기 예시",
        "body": "같은 name의 input 두 개 값을 읽는 예시입니다.",
        "codeExample": "const fields = doc.getElementsByName('score');\nconst s1 = parseInt(fields[0].value, 10);\nconst s2 = parseInt(fields[1].value, 10);"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "복수형 Elements 철자 주의",
        "body": "`doc.___('num')`의 빈칸에 `getElementsByName`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`getElementsByName('num')`으로 두 input을 가져와 `parseInt(..., 10)`으로 숫자로 바꾸고, 숫자가 아니면 `'입력 오류'`로 방어합니다.",
        "codeExample": "function runInputAdder(doc) {\n  const nums = doc.getElementsByName('num');\n  const btn = doc.getElementById('btn');\n  const result = doc.getElementById('result');\n  btn.addEventListener('click', () => {\n    const a = parseInt(nums[0].value, 10);\n    const b = parseInt(nums[1].value, 10);\n    result.innerText = Number.isNaN(a) || Number.isNaN(b) ? '입력 오류' : String(a + b);\n  });\n  btn.click();\n  return result.innerText;\n}"
      }
    ],
    "sourceRef": "JavaScript J3F — getElementsByName · input.value · parseInt",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 다중 input 합계 + 평균 계산",
      "story": "[변형 실습] 본 문제에서 익힌 'getElementsByName · input.value · parseInt' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "name='num'인 모든 input 값들의 { sum, avg }를 #btn 클릭 이벤트로 계산해 반환하는 runMultiInputStats(doc)을 작성하세요.",
      "providedData": "함수 구조: function runMultiInputStats(doc)\n• doc = 가상 HTML 문서 (document 객체)\n    <input name=\"num\" value=\"10\">\n    <input name=\"num\" value=\"20\">\n    <input name=\"num\" value=\"30\">\n    <button id=\"btn\"></button>",
      "expectedOutput": "예시 1) runMultiInputStats(doc)\n     → {\"sum\":60,\"avg\":20}  (3개 입력 합계 60, 평균 20)",
      "starterCode": "function runMultiInputStats(doc) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function runMultiInputStats(doc) { const inputs = doc.getElementsByName('num'); const btn = doc.getElementById('btn'); let out = null; btn.addEventListener('click', () => { const vals = inputs.map(el => Number(el.value)); const sum = vals.reduce((a, b) => a + b, 0); out = { sum, avg: sum / vals.length }; }); btn.click(); return out; }",
      "grading": {
        "mode": "js_code",
        "functionName": "runMultiInputStats",
        "testCases": [
          {
            "args": [
              {
                "__miniDom": {
                  "elements": [
                    {
                      "tag": "input",
                      "name": "num",
                      "value": "10"
                    },
                    {
                      "tag": "input",
                      "name": "num",
                      "value": "20"
                    },
                    {
                      "tag": "input",
                      "name": "num",
                      "value": "30"
                    },
                    {
                      "tag": "button",
                      "id": "btn"
                    }
                  ]
                }
              }
            ],
            "expected": {
              "sum": 60,
              "avg": 20
            },
            "description": "3개 입력 합계 60, 평균 20"
          }
        ]
      }
    }
  },
  {
    "id": "J2-9",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-event",
    "sectionTitle": "ex12~15: DOM 이벤트(addEventListener · 이미지 토글 · input · div 스타일)",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "4개 div 박스 계단 이동 & 둥글게 스타일 이벤트 (ex15 실습)",
    "conceptTag": "querySelector · style.marginLeft · borderRadius",
    "story": "수업 `ex15` 4개 박스 이동 & 모서리 둥글게 실습입니다! JavaScript에서 CSS 속성을 제어할 때는 하이픈(`-`)을 카멜케이스로 바꿉니다.\n위쪽 리스너에서 `margin-left`를 `b.style.marginLeft`로 적은 것처럼, 아래 리스너에서도 **`border-radius`**를 카멜케이스로 작성하면 됩니다!",
    "goal": "가상 document(doc)에서 #redbox/#bluebox/#greenbox/#graybox와 .move/.radius 버튼에 클릭 리스너를 등록하고, runMove/runRadius 불리언에 따라 클릭한 뒤 { margins, radii } 배열을 반환하는 setupBoxEvents(doc, runMove, runRadius)를 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function setupBoxEvents(doc, runMove, runRadius)\n• doc = 가상 HTML 문서 (document 객체)\n    <div id=\"redbox\"></div>\n    <div id=\"bluebox\"></div>\n    <div id=\"greenbox\"></div>\n    <div id=\"graybox\"></div>\n    <button class=\"move\"></button>\n    <button class=\"radius\"></button>\n• runMove = true\n• runRadius = true",
    "expectedOutput": "예시 1) setupBoxEvents(doc, true, true)\n     → {\"margins\":[\"0px\",\"100px\",\"200px\",\"300px\"],\"radii\":[\"0px 50px 0px 50px\",\"0px 50px 0px 50px\",\"0px 50px 0px 50px\",\"0px 50px 0px 50px\"]}  (ex15 이동 + 둥글게 모두 실행)",
    "starterCode": "function setupBoxEvents(doc, runMove, runRadius) {\n  const boxes = ['redbox', 'bluebox', 'greenbox', 'graybox'].map(id => doc.getElementById(id));\n  const moveBtn = doc.querySelector('.move');\n  const radBtn = doc.querySelector('.radius');\n  moveBtn.addEventListener('click', () => {\n    boxes.forEach((b, i) => { b.style.marginLeft = `${i * 100}px`; });\n  });\n  radBtn.addEventListener('click', () => {\n    // CSS 'border-radius'에 해당하는 JS style 카멜케이스 속성 이름을 적으세요\n    boxes.forEach(b => { b.style.___ = '0px 50px 0px 50px'; });\n  });\n  if (runMove) moveBtn.click();\n  if (runRadius) radBtn.click();\n  return { margins: boxes.map(b => b.style.marginLeft || ''), radii: boxes.map(b => b.style.borderRadius || '') };\n}\n",
    "solutionCode": "function setupBoxEvents(doc, runMove, runRadius) {\n  const boxes = ['redbox', 'bluebox', 'greenbox', 'graybox'].map(id => doc.getElementById(id));\n  const moveBtn = doc.querySelector('.move');\n  const radBtn = doc.querySelector('.radius');\n  moveBtn.addEventListener('click', () => {\n    boxes.forEach((b, i) => { b.style.marginLeft = `${i * 100}px`; });\n  });\n  radBtn.addEventListener('click', () => {\n    boxes.forEach(b => { b.style.borderRadius = '0px 50px 0px 50px'; });\n  });\n  if (runMove) moveBtn.click();\n  if (runRadius) radBtn.click();\n  return { margins: boxes.map(b => b.style.marginLeft || ''), radii: boxes.map(b => b.style.borderRadius || '') };\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "setupBoxEvents",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "div",
                    "id": "redbox"
                  },
                  {
                    "tag": "div",
                    "id": "bluebox"
                  },
                  {
                    "tag": "div",
                    "id": "greenbox"
                  },
                  {
                    "tag": "div",
                    "id": "graybox"
                  },
                  {
                    "tag": "button",
                    "className": "move"
                  },
                  {
                    "tag": "button",
                    "className": "radius"
                  }
                ]
              }
            },
            true,
            true
          ],
          "expected": {
            "margins": [
              "0px",
              "100px",
              "200px",
              "300px"
            ],
            "radii": [
              "0px 50px 0px 50px",
              "0px 50px 0px 50px",
              "0px 50px 0px 50px",
              "0px 50px 0px 50px"
            ]
          },
          "description": "ex15 이동 + 둥글게 모두 실행"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "border-radius → JS style 속성 변환",
        "body": "바로 아래 return 줄에도 힌트가 숨어 있습니다! `b.style.borderRadius`를 읽어서 반환하고 있으니, 위쪽 대입에서도 정확히 같은 속성 이름을 써야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "박스 모서리 둥글게 설정 예시",
        "body": "여러 박스에 일괄로 style 속성을 지정하는 예시입니다.",
        "codeExample": "cards.forEach(card => {\n  card.style.borderRadius = '12px';\n});"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대문자 R 카멜케이스 확인",
        "body": "`b.style.___`의 빈칸에 `borderRadius`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`.move` 클릭 시 계단식 `marginLeft`, `.radius` 클릭 시 모든 박스에 `borderRadius = '0px 50px 0px 50px'`가 정확히 적용됩니다.",
        "codeExample": "function setupBoxEvents(doc, runMove, runRadius) {\n  const boxes = ['redbox', 'bluebox', 'greenbox', 'graybox'].map(id => doc.getElementById(id));\n  const moveBtn = doc.querySelector('.move');\n  const radBtn = doc.querySelector('.radius');\n  moveBtn.addEventListener('click', () => {\n    boxes.forEach((b, i) => { b.style.marginLeft = `${i * 100}px`; });\n  });\n  radBtn.addEventListener('click', () => {\n    boxes.forEach(b => { b.style.borderRadius = '0px 50px 0px 50px'; });\n  });\n  if (runMove) moveBtn.click();\n  if (runRadius) radBtn.click();\n  return { margins: boxes.map(b => b.style.marginLeft || ''), radii: boxes.map(b => b.style.borderRadius || '') };\n}"
      }
    ],
    "sourceRef": "JavaScript J3F — querySelector · style.marginLeft · borderRadius",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 둥글게 토글 버튼",
      "story": "[변형 실습] 본 문제에서 익힌 'querySelector · style.marginLeft · borderRadius' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "클릭할 때마다 모든 박스의 borderRadius를 '0px 50px 0px 50px' <-> '0px'로 토글하는 toggleBoxRadius(doc, clicks)를 작성하세요.",
      "providedData": "함수 구조: function toggleBoxRadius(doc, clicks)\n• doc = 가상 HTML 문서 (document 객체)\n    <div class=\"box\"></div>\n    <div class=\"box\"></div>\n    <button class=\"radius\"></button>\n• clicks = 2",
      "expectedOutput": "예시 1) toggleBoxRadius(doc, 2)\n     → [\"0px\",\"0px\"]  (2회 클릭 시 0px 원복)",
      "starterCode": "function toggleBoxRadius(doc, clicks) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function toggleBoxRadius(doc, clicks) { const boxes = doc.querySelectorAll('.box'); const btn = doc.querySelector('.radius'); let round = false; btn.addEventListener('click', () => { round = !round; boxes.forEach(b => { b.style.borderRadius = round ? '0px 50px 0px 50px' : '0px'; }); }); for (let i = 0; i < clicks; i++) btn.click(); return boxes.map(b => b.style.borderRadius); }",
      "grading": {
        "mode": "js_code",
        "functionName": "toggleBoxRadius",
        "testCases": [
          {
            "args": [
              {
                "__miniDom": {
                  "elements": [
                    {
                      "tag": "div",
                      "className": "box"
                    },
                    {
                      "tag": "div",
                      "className": "box"
                    },
                    {
                      "tag": "button",
                      "className": "radius"
                    }
                  ]
                }
              },
              2
            ],
            "expected": [
              "0px",
              "0px"
            ],
            "description": "2회 클릭 시 0px 원복"
          }
        ]
      }
    }
  },
  {
    "id": "J2-10",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-event",
    "sectionTitle": "ex12~15: DOM 이벤트(addEventListener · 이미지 토글 · input · div 스타일)",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "J2B 보스: 입력·검증·렌더링·카운터 종합 DOM 컨트롤러 (ex12~15)",
    "conceptTag": "DOM 이벤트 · 상태 · 스타일 종합",
    "story": "JavaScript 중급 최종 보스전(수업 `ex12~15` 이벤트 종합)입니다!\n실제 할 일(Todo) 추가 앱처럼: ① 공백 제거·빈 입력 무시 → ② `<li>` 누적 추가 → ③ 카운터 `+1` 및 초록색 강조 → ④ **다음 입력을 편하게 하기 위해 입력창(`inp.value`) 비우기**까지 완벽한 한 사이클을 완성합니다.",
    "goal": "가상 document(doc)에서 #addBtn 클릭 시 #todoInput.value.trim()이 비어 있지 않으면 #list.innerHTML += `<li>${text}</li>`, #count.innerText를 +1 갱신, #todoInput.value='', #count.style.color='green'으로 설정합니다. inputs 배열을 순서대로 입력·클릭한 최종 { html, count, color }를 반환하는 runTodoController(doc, inputs)를 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runTodoController(doc, inputs)\n• doc = 가상 HTML 문서 (document 객체)\n    <input id=\"todoInput\" value=\"\">\n    <button id=\"addBtn\"></button>\n    <ul id=\"list\"></ul>\n    <span id=\"count\">0</span>\n• inputs = [\"  JS 복습 \",\"   \",\"DOM 실습\"]",
    "expectedOutput": "예시 1) runTodoController(doc, [\"  JS 복습 \",\"   \",\"DOM 실습\"])\n     → {\"html\":\"<li>JS 복습</li><li>DOM 실습</li>\",\"count\":\"2\",\"color\":\"green\"}  (공백 무시 + 2개 등록)",
    "starterCode": "function runTodoController(doc, inputs) {\n  const inp = doc.getElementById('todoInput');\n  const btn = doc.getElementById('addBtn');\n  const list = doc.getElementById('list');\n  const cnt = doc.getElementById('count');\n  btn.addEventListener('click', () => {\n    const text = inp.value.trim();\n    if (!text) return;\n    list.innerHTML += `<li>${text}</li>`;\n    cnt.innerText = String(parseInt(cnt.innerText, 10) + 1);\n    cnt.style.color = 'green';\n    // 항목 등록 후 입력창(inp.value)을 깨끗이 비우기 위해 빈 문자열을 대입하세요\n    inp.value = ___;\n  });\n  for (const val of inputs) { inp.value = val; btn.click(); }\n  return { html: list.innerHTML, count: cnt.innerText, color: cnt.style.color || '' };\n}\n",
    "solutionCode": "function runTodoController(doc, inputs) {\n  const inp = doc.getElementById('todoInput');\n  const btn = doc.getElementById('addBtn');\n  const list = doc.getElementById('list');\n  const cnt = doc.getElementById('count');\n  btn.addEventListener('click', () => {\n    const text = inp.value.trim();\n    if (!text) return;\n    list.innerHTML += `<li>${text}</li>`;\n    cnt.innerText = String(parseInt(cnt.innerText, 10) + 1);\n    cnt.style.color = 'green';\n    inp.value = '';\n  });\n  for (const val of inputs) { inp.value = val; btn.click(); }\n  return { html: list.innerHTML, count: cnt.innerText, color: cnt.style.color || '' };\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runTodoController",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "input",
                    "id": "todoInput",
                    "value": ""
                  },
                  {
                    "tag": "button",
                    "id": "addBtn"
                  },
                  {
                    "tag": "ul",
                    "id": "list",
                    "innerHTML": ""
                  },
                  {
                    "tag": "span",
                    "id": "count",
                    "innerText": "0"
                  }
                ]
              }
            },
            [
              "  JS 복습 ",
              "   ",
              "DOM 실습"
            ]
          ],
          "expected": {
            "html": "<li>JS 복습</li><li>DOM 실습</li>",
            "count": "2",
            "color": "green"
          },
          "description": "공백 무시 + 2개 등록"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "등록 후 input 입력창 초기화하기",
        "body": "할 일을 목록에 추가한 뒤 입력창에 이전 글자가 남아 있으면 사용자가 직접 지워야 해서 불편합니다. 입력창의 `value`를 글자가 하나도 없는 빈 문자열로 비워 줍니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "입력창 초기화 예시",
        "body": "댓글 전송 후 input을 비우는 표준 패턴입니다.",
        "codeExample": "const input = doc.getElementById('chatInput');\n// 전송 처리 후\ninput.value = '';"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "빈 문자열 리터럴",
        "body": "`inp.value = ___;`의 빈칸에 `''` (또는 `\"\"`)을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "공백만 있는 항목은 `if (!text) return;`으로 거르고, 유효 항목만 `<li>` 추가·카운터 증가·스타일 적용 후 `inp.value = ''`로 깔끔하게 초기화합니다.",
        "codeExample": "function runTodoController(doc, inputs) {\n  const inp = doc.getElementById('todoInput');\n  const btn = doc.getElementById('addBtn');\n  const list = doc.getElementById('list');\n  const cnt = doc.getElementById('count');\n  btn.addEventListener('click', () => {\n    const text = inp.value.trim();\n    if (!text) return;\n    list.innerHTML += `<li>${text}</li>`;\n    cnt.innerText = String(parseInt(cnt.innerText, 10) + 1);\n    cnt.style.color = 'green';\n    inp.value = '';\n  });\n  for (const val of inputs) { inp.value = val; btn.click(); }\n  return { html: list.innerHTML, count: cnt.innerText, color: cnt.style.color || '' };\n}"
      }
    ],
    "sourceRef": "JavaScript J3F — DOM 이벤트 · 상태 · 스타일 종합",
    "verified": true,
    "baseXp": 130,
    "baseCoins": 125,
    "variant": {
      "titleSuffix": "변형: 중복 항목 방지 Todo 컨트롤러",
      "story": "[변형 실습] 본 문제에서 익힌 'DOM 이벤트 · 상태 · 스타일 종합' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "이미 추가된 텍스트는 무시하고 신규 항목만 <li>로 추가하는 runUniqueTodo(doc, inputs)를 작성하세요.",
      "providedData": "함수 구조: function runUniqueTodo(doc, inputs)\n• doc = 가상 HTML 문서 (document 객체)\n    <input id=\"todoInput\">\n    <button id=\"addBtn\"></button>\n    <ul id=\"list\"></ul>\n• inputs = [\"A\",\"B\",\"A\"]",
      "expectedOutput": "예시 1) runUniqueTodo(doc, [\"A\",\"B\",\"A\"])\n     → \"<li>A</li><li>B</li>\"  (중복 A 차단)",
      "starterCode": "function runUniqueTodo(doc, inputs) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function runUniqueTodo(doc, inputs) { const inp = doc.getElementById('todoInput'), btn = doc.getElementById('addBtn'), list = doc.getElementById('list'); const seen = new Set(); btn.addEventListener('click', () => { const t = inp.value.trim(); if (!t || seen.has(t)) return; seen.add(t); list.innerHTML += `<li>${t}</li>`; }); for (const v of inputs) { inp.value = v; btn.click(); } return list.innerHTML; }",
      "grading": {
        "mode": "js_code",
        "functionName": "runUniqueTodo",
        "testCases": [
          {
            "args": [
              {
                "__miniDom": {
                  "elements": [
                    {
                      "tag": "input",
                      "id": "todoInput"
                    },
                    {
                      "tag": "button",
                      "id": "addBtn"
                    },
                    {
                      "tag": "ul",
                      "id": "list",
                      "innerHTML": ""
                    }
                  ]
                }
              },
              [
                "A",
                "B",
                "A"
              ]
            ],
            "expected": "<li>A</li><li>B</li>",
            "description": "중복 A 차단"
          }
        ]
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "J2B 이벤트 컨트롤러 보스",
      "title": "JavaScript ex12~15 보스",
      "maxHp": 190,
      "introLine": "DOM 이벤트 · 상태 · 스타일 종합 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J2-11",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-str",
    "sectionTitle": "문자열 실전 메서드 (trim · startsWith · replaceAll · padStart · 마스킹)",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "공백 제거와 소문자 정규화 (trim · toLowerCase)",
    "conceptTag": "trim · toLowerCase",
    "story": "사용자가 회원가입 칸에 `'  Ria@PyRPG.dev '`처럼 앞뒤 공백이나 대문자를 섞어 입력하는 일이 흔합니다.\nJavaScript 문자열은 **`.trim()`**(양쪽 공백 제거)과 **`.toLowerCase()`**(모두 소문자 변환)를 점(`.`)으로 이어 붙이는 메서드 체이닝으로 깔끔하게 정리할 수 있습니다.",
    "goal": "이메일 문자열 email의 양쪽 공백을 없애고 모두 소문자로 바꾼 문자열을 반환하도록 빈칸(___)에 메서드를 채우세요.",
    "providedData": "함수 구조: function cleanEmail(email)\n• email = \"  Ria@PyRPG.dev \"",
    "expectedOutput": "예시 1) cleanEmail(\"  Ria@PyRPG.dev \")\n     → \"ria@pyrpg.dev\"  (이메일 정규화)",
    "starterCode": "function cleanEmail(email) {\n  // 문자열을 모두 소문자로 변환하는 메서드 이름을 빈칸(___)에 적으세요\n  return email.trim().___();\n}\n",
    "solutionCode": "function cleanEmail(email) {\n  return email.trim().toLowerCase();\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "cleanEmail",
      "testCases": [
        {
          "args": [
            "  Ria@PyRPG.dev "
          ],
          "expected": "ria@pyrpg.dev",
          "description": "이메일 정규화"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "메서드 체이닝(점 연결) 이해하기",
        "body": "`email.trim()`이 먼저 앞뒤 공백을 제거한 새 문자열을 돌려주면, 그 결과 뒤에 `.메서드()`를 바로 붙여 소문자 변환까지 한 번에 처리할 수 있습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "대소문자 변환 메서드 예시",
        "body": "JavaScript는 단어 경계를 대문자로 쓰는 카멜케이스(camelCase)를 사용합니다.",
        "codeExample": "const raw = '  Hello JS  ';\nraw.trim().toLowerCase(); // 'hello js'\nraw.trim().toUpperCase(); // 'HELLO JS'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대소문자 철자 주의",
        "body": "파이썬의 `lower()`와 달리 JavaScript에서는 `toLowerCase`입니다. L과 C가 대문자인지 꼭 확인하세요!"
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`email.trim().toLowerCase()`가 공백을 지우고 모든 알파벳을 소문자로 정규화해 `'ria@pyrpg.dev'`를 반환합니다.",
        "codeExample": "function cleanEmail(email) {\n  return email.trim().toLowerCase();\n}"
      }
    ],
    "sourceRef": "JavaScript J1C — trim · toLowerCase",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 대문자 코드 변환",
      "story": "[변형 실습] 본 문제에서 익힌 'trim · toLowerCase' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "앞뒤 공백 제거 후 대문자로 반환하는 cleanCode(s)를 작성하세요.",
      "providedData": "함수 구조: function cleanCode(s)\n• s = \" pr-01 \"",
      "expectedOutput": "예시 1) cleanCode(\" pr-01 \")\n     → \"PR-01\"  (대문자 정규화)",
      "starterCode": "function cleanCode(s) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function cleanCode(s) { return s.trim().toUpperCase(); }",
      "grading": {
        "mode": "js_code",
        "functionName": "cleanCode",
        "testCases": [
          {
            "args": [
              " pr-01 "
            ],
            "expected": "PR-01",
            "description": "대문자 정규화"
          }
        ]
      }
    }
  },
  {
    "id": "J2-12",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-str",
    "sectionTitle": "문자열 실전 메서드 (trim · startsWith · replaceAll · padStart · 마스킹)",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "접두사·접미사 검사 (startsWith · endsWith)",
    "conceptTag": "startsWith · endsWith",
    "story": "문자열이 특정 글자로 시작하는지 확인할 때는 **`.startsWith(접두사)`**, 끝나는지 확인할 때는 **`.endsWith(접미사)`**를 사용합니다.\n결과는 항상 참(`true`) 또는 거짓(`false`) 불리언 값으로 돌아옵니다.",
    "goal": "문자열 url이 'https://'로 시작하면 true, 아니면 false를 반환하도록 빈칸(___)을 채우세요.",
    "providedData": "함수 구조: function isSecure(url)\n• url = \"https://pyrpg.dev\"",
    "expectedOutput": "예시 1) isSecure(\"https://pyrpg.dev\")\n     → true  (HTTPS)\n예시 2) isSecure(\"http://test.com\")\n     → false  (HTTP)",
    "starterCode": "function isSecure(url) {\n  // 문자열이 'https://'로 시작하는지 검사하는 메서드 이름을 넣으세요\n  return url.___('https://');\n}\n",
    "solutionCode": "function isSecure(url) {\n  return url.startsWith('https://');\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "isSecure",
      "testCases": [
        {
          "args": [
            "https://pyrpg.dev"
          ],
          "expected": true,
          "description": "HTTPS"
        },
        {
          "args": [
            "http://test.com"
          ],
          "expected": false,
          "description": "HTTP"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "접두사 검사 메서드",
        "body": "문자열 앞부분을 잘라서 `===`로 비교할 필요 없이, JavaScript 문자열에 내장된 접두사 검사 메서드를 호출하면 한 줄로 `true`/`false`를 얻을 수 있습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "startsWith / endsWith 비교 예시",
        "body": "파일 이름의 앞뒤를 확인하는 예시입니다.",
        "codeExample": "const file = 'report_2026.pdf';\nfile.startsWith('report'); // true\nfile.endsWith('.pdf');     // true"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "카멜케이스 철자 확인",
        "body": "starts 뒤에 대문자 W가 오는 `startsWith`를 빈칸에 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`url.startsWith('https://')`는 HTTPS 주소면 true, HTTP 주소면 false를 직관적으로 반환합니다.",
        "codeExample": "function isSecure(url) {\n  return url.startsWith('https://');\n}"
      }
    ],
    "sourceRef": "JavaScript J1C — startsWith · endsWith",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 파일 확장자 검사",
      "story": "[변형 실습] 본 문제에서 익힌 'startsWith · endsWith' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "filename이 '.js'로 끝나는지 반환하는 isJsFile(filename)을 작성하세요.",
      "providedData": "함수 구조: function isJsFile(filename)\n• filename = \"app.js\"",
      "expectedOutput": "예시 1) isJsFile(\"app.js\")\n     → true  (.js)\n예시 2) isJsFile(\"app.py\")\n     → false  (.py)",
      "starterCode": "function isJsFile(filename) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function isJsFile(filename) { return filename.endsWith('.js'); }",
      "grading": {
        "mode": "js_code",
        "functionName": "isJsFile",
        "testCases": [
          {
            "args": [
              "app.js"
            ],
            "expected": true,
            "description": ".js"
          },
          {
            "args": [
              "app.py"
            ],
            "expected": false,
            "description": ".py"
          }
        ]
      }
    }
  },
  {
    "id": "J2-13",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-str",
    "sectionTitle": "문자열 실전 메서드 (trim · startsWith · replaceAll · padStart · 마스킹)",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "모든 일치 문자열 치환 (replaceAll)",
    "conceptTag": "String.replaceAll()",
    "story": "JavaScript에서 문자열 일부를 바꿀 때 `.replace(' ', '-')`를 쓰면 **맨 처음 만난 공백 딱 하나만** 바뀌고 나머지는 그대로 남습니다!\n문장 안의 **모든** 일치 문자열을 한 번에 바꾸려면 ES2021 표준 메서드인 **`.replaceAll(찾을값, 바꿀값)`**을 사용해야 합니다.",
    "goal": "제목 title의 앞뒤 공백 제거 + 소문자 변환 후, 모든 공백(' ')을 하이픈('-')으로 치환해 반환하도록 빈칸(___)을 채우세요.",
    "providedData": "함수 구조: function toSlug(title)\n• title = \"Hello PyRPG World\"",
    "expectedOutput": "예시 1) toSlug(\"Hello PyRPG World\")\n     → \"hello-pyrpg-world\"  (슬러그 변환)",
    "starterCode": "function toSlug(title) {\n  // 첫 번째만 바꾸는 replace가 아니라, 모든 공백을 다 바꾸는 메서드를 넣으세요\n  return title.trim().toLowerCase().___(' ', '-');\n}\n",
    "solutionCode": "function toSlug(title) {\n  return title.trim().toLowerCase().replaceAll(' ', '-');\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "toSlug",
      "testCases": [
        {
          "args": [
            "Hello PyRPG World"
          ],
          "expected": "hello-pyrpg-world",
          "description": "슬러그 변환"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "replace()와 replaceAll()의 차이",
        "body": "'a b c'.replace(' ', '-')는 'a-b c'가 되어 뒤쪽 공백이 남습니다. 모든 공백을 전부 바꾸려면 All이 붙은 메서드가 필요합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "replaceAll() 사용 예시",
        "body": "날짜 구분자 슬래시(/)를 모두 점(.)으로 바꾸는 예시입니다.",
        "codeExample": "const d = '2026/12/04';\nd.replaceAll('/', '.'); // '2026.12.04'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "빈칸(___) 메서드 이름",
        "body": "대문자 A에 유의해 `replaceAll`을 빈칸에 넣으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`trim()` → `toLowerCase()` → `replaceAll(' ', '-')` 순서로 이어져 `'Hello PyRPG World'`가 `'hello-pyrpg-world'`로 깔끔하게 변환됩니다.",
        "codeExample": "function toSlug(title) {\n  return title.trim().toLowerCase().replaceAll(' ', '-');\n}"
      }
    ],
    "sourceRef": "JavaScript J1C — String.replaceAll()",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 문자열 반복 (repeat)",
      "story": "[변형 실습] 본 문제에서 익힌 'String.replaceAll()' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "문자 ch를 n번 반복한 문자열을 반환하는 makeBar(ch, n)을 작성하세요.",
      "providedData": "함수 구조: function makeBar(ch, n)\n• ch = \"=\"\n• n = 5",
      "expectedOutput": "예시 1) makeBar(\"=\", 5)\n     → \"=====\"  (5번 반복)",
      "starterCode": "function makeBar(ch, n) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function makeBar(ch, n) { return ch.repeat(n); }",
      "grading": {
        "mode": "js_code",
        "functionName": "makeBar",
        "testCases": [
          {
            "args": [
              "=",
              5
            ],
            "expected": "=====",
            "description": "5번 반복"
          }
        ]
      }
    }
  },
  {
    "id": "J2-14",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-str",
    "sectionTitle": "문자열 실전 메서드 (trim · startsWith · replaceAll · padStart · 마스킹)",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "앞자리 0 채우기 (padStart)",
    "conceptTag": "String.padStart()",
    "story": "시계의 `'09:05'`나 번호표 `'007'`처럼 문자열 길이가 목표 자리수보다 짧을 때 앞쪽을 특정 문자로 채워주는 메서드가 **`.padStart(목표길이, 채울문자)`**입니다.\n숫자(`7`)는 문자열 메서드를 바로 쓸 수 없으므로 먼저 `String(num)`으로 글자로 바꾼 뒤 호출합니다.",
    "goal": "정수 num을 3자리 문자열(부족한 앞자리는 '0'으로 채움)로 변환해 반환하도록 빈칸(___)에 메서드를 채우세요.",
    "providedData": "함수 구조: function padQuestNo(num)\n• num = 7",
    "expectedOutput": "예시 1) padQuestNo(7)\n     → \"007\"  (7 -> 007)\n예시 2) padQuestNo(42)\n     → \"042\"  (42 -> 042)\n예시 3) padQuestNo(120)\n     → \"120\"  (3자리 유지)",
    "starterCode": "function padQuestNo(num) {\n  // 문자열 앞쪽을 '0'으로 채워 3자리로 맞추는 메서드 이름을 넣으세요\n  return String(num).___(3, '0');\n}\n",
    "solutionCode": "function padQuestNo(num) {\n  return String(num).padStart(3, '0');\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "padQuestNo",
      "testCases": [
        {
          "args": [
            7
          ],
          "expected": "007",
          "description": "7 -> 007"
        },
        {
          "args": [
            42
          ],
          "expected": "042",
          "description": "42 -> 042"
        },
        {
          "args": [
            120
          ],
          "expected": "120",
          "description": "3자리 유지"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "padStart(길이, 채울문자) 원리",
        "body": "이미 `String(num)`으로 숫자가 문자열이 되었고, 괄호 안에 `(3, '0')`도 준비되어 있습니다. 문자열의 '시작(앞쪽)'을 채우는(pad) 메서드 이름을 적으면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "padStart 활용 예시",
        "body": "월(month) 숫자를 2자리 문자열로 맞추는 예시입니다.",
        "codeExample": "String(5).padStart(2, '0');  // '05'\nString(12).padStart(2, '0'); // '12' (이미 2자리라 그대로 유지)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "메서드 이름 확인",
        "body": "앞쪽을 채우는 메서드는 `padStart`입니다. (반대로 뒤쪽을 채우는 것은 `padEnd`)"
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`String(num).padStart(3, '0')`은 7을 '007', 42를 '042'로 채워 주고, 이미 3자리인 120은 그대로 '120'을 유지합니다.",
        "codeExample": "function padQuestNo(num) {\n  return String(num).padStart(3, '0');\n}"
      }
    ],
    "sourceRef": "JavaScript J1C — String.padStart()",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 전화번호 뒤 4자리 추출",
      "story": "[변형 실습] 본 문제에서 익힌 'String.padStart()' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "문자열 끝 4글자를 반환하는 lastFour(str)를 작성하세요.",
      "providedData": "함수 구조: function lastFour(str)\n• str = \"010-1234-5678\"",
      "expectedOutput": "예시 1) lastFour(\"010-1234-5678\")\n     → \"5678\"  (끝 4자리)",
      "starterCode": "function lastFour(str) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function lastFour(str) { return str.slice(-4); }",
      "grading": {
        "mode": "js_code",
        "functionName": "lastFour",
        "testCases": [
          {
            "args": [
              "010-1234-5678"
            ],
            "expected": "5678",
            "description": "끝 4자리"
          }
        ]
      }
    }
  },
  {
    "id": "J2-15",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-str",
    "sectionTitle": "문자열 실전 메서드 (trim · startsWith · replaceAll · padStart · 마스킹)",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "J2C 보스: 이름 마스킹 처리기",
    "conceptTag": "slice · repeat 조합",
    "story": "J1C 문자열 보스전입니다! JavaScript 문자열의 인덱스는 **0부터 시작**합니다.\n따라서 길이가 3인 `'홍길동'`의 글자 번호는 `0:'홍', 1:'길', 2:'동'`이 되어, **마지막 글자의 인덱스는 항상 `문자열.length - 1`**입니다!",
    "goal": "이름 name의 첫 글자 + 가운데 별표('*' 반복) + 마지막 글자를 합쳐 반환하도록, 마지막 글자 인덱스 자리의 빈칸(___)을 채우세요.",
    "providedData": "함수 구조: function maskName(name)\n• name = \"홍길동\"",
    "expectedOutput": "예시 1) maskName(\"홍길동\")\n     → \"홍*동\"  (3글자)\n예시 2) maskName(\"아리아나\")\n     → \"아**나\"  (4글자)\n예시 3) maskName(\"리아\")\n     → \"리*\"  (2글자)",
    "starterCode": "function maskName(name) {\n  if (name.length <= 2) return name[0] + '*';\n  // 문자열 name의 '마지막 글자' 인덱스 식을 빈칸(___)에 적으세요\n  return name[0] + '*'.repeat(name.length - 2) + name[___];\n}\n",
    "solutionCode": "function maskName(name) {\n  if (name.length <= 2) return name[0] + '*';\n  return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1];\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "maskName",
      "testCases": [
        {
          "args": [
            "홍길동"
          ],
          "expected": "홍*동",
          "description": "3글자"
        },
        {
          "args": [
            "아리아나"
          ],
          "expected": "아**나",
          "description": "4글자"
        },
        {
          "args": [
            "리아"
          ],
          "expected": "리*",
          "description": "2글자"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "0부터 시작하는 인덱스 규칙",
        "body": "글자가 4개('아리아나')라면 인덱스는 0, 1, 2, 3입니다. 마지막 번호 3은 길이(4)에서 1을 뺀 값입니다. (참고: JS 대괄호 `name[-1]`은 파이썬과 달리 작동하지 않고 `undefined`가 됩니다!)"
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "문자열 첫 글자와 끝 글자 꺼내기",
        "body": "length - 1로 마지막 문자를 꺼내는 예시입니다.",
        "codeExample": "const word = 'CODE';\nword[0];               // 'C' (첫 글자)\nword[word.length - 1]; // 'E' (마지막 글자, 인덱스 3)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대괄호 안의 인덱스 식",
        "body": "`name[___]`의 빈칸에 `name.length - 1`을 적으면 3글자·4글자 등 어떤 길이의 이름에서도 마지막 글자를 정확히 꺼냅니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "'홍길동'이면 `name[0]`('홍') + `'*'.repeat(1)`('*') + `name[2]`('동') = `'홍*동'`이 완성됩니다.",
        "codeExample": "function maskName(name) {\n  if (name.length <= 2) return name[0] + '*';\n  return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1];\n}"
      }
    ],
    "sourceRef": "JavaScript J1C — slice · repeat 조합",
    "verified": true,
    "baseXp": 130,
    "baseCoins": 125,
    "variant": {
      "titleSuffix": "변형: 이메일 앞 2글자만 노출",
      "story": "[변형 실습] 본 문제에서 익힌 'slice · repeat 조합' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "앞 2글자 + '***'를 반환하는 maskHead(s)를 작성하세요.",
      "providedData": "함수 구조: function maskHead(s)\n• s = \"hello\"",
      "expectedOutput": "예시 1) maskHead(\"hello\")\n     → \"he***\"  (앞 2글자 노출)",
      "starterCode": "function maskHead(s) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function maskHead(s) { return s.slice(0, 2) + '***'; }",
      "grading": {
        "mode": "js_code",
        "functionName": "maskHead",
        "testCases": [
          {
            "args": [
              "hello"
            ],
            "expected": "he***",
            "description": "앞 2글자 노출"
          }
        ]
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "J2C 문자열 마스킹 수호자",
      "title": "JavaScript J2C 보스",
      "maxHp": 190,
      "introLine": "slice · repeat 조합 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J2-16",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-hof",
    "sectionTitle": "배열 고차 메서드 입문 (map · filter · reduce · every · 파이프라인)",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "Array.map으로 데이터 변환",
    "conceptTag": "Array.prototype.map",
    "story": "**`배열.map(요소 => 바뀐값)`**은 배열의 모든 원소를 하나씩 변환해 **같은 길이의 새 배열**을 만들어 주는 핵심 메서드입니다.\n원본 배열은 그대로 유지되며, 객체 배열에서 특정 속성(예: 이름)만 쏙 뽑아낼 때 실무에서 가장 많이 씁니다.",
    "goal": "객체 배열 users([{'name':..., 'lv':...}])에서 이름 문자열만 추출한 배열을 반환하는 extractNames(users)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function extractNames(users)\n• users = [{\"name\":\"리아\",\"lv\":3},{\"name\":\"카일\",\"lv\":5}]",
    "expectedOutput": "예시 1) extractNames([{\"name\":\"리아\",\"lv\":3},{\"name\":\"카일\",\"lv\":5}])\n     → [\"리아\",\"카일\"]  (이름 추출)",
    "starterCode": "function extractNames(users) {\n  // 각 사용자 객체 u에서 이름 속성만 꺼내 반환하도록 빈칸(___)을 채우세요\n  return users.map(u => ___);\n}\n",
    "solutionCode": "function extractNames(users) {\n  return users.map(u => u.name);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "extractNames",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "리아",
                "lv": 3
              },
              {
                "name": "카일",
                "lv": 5
              }
            ]
          ],
          "expected": [
            "리아",
            "카일"
          ],
          "description": "이름 추출"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "Array.map() 동작 원리",
        "body": "`users.map(u => ...)`는 users 배열의 각 객체가 차례로 `u`에 들어올 때, 화살표 오른쪽에서 반환한 값들로 새 배열을 채웁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "객체 배열에서 특정 속성 뽑기 예시",
        "body": "상품 배열에서 가격만 뽑아 새 배열을 만드는 예시입니다.",
        "codeExample": "const products = [{ title: '검', price: 100 }, { title: '방패', price: 80 }];\nproducts.map(p => p.price); // [100, 80]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "u에서 꺼낼 속성 이름",
        "body": "각 객체에 `{ name: '리아', ... }` 형태로 이름이 들어 있으므로 빈칸에 `u.name`을 넣으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`users.map(u => u.name)`이 각 사용자 객체에서 `name` 값만 추출해 문자열 배열로 돌려줍니다.",
        "codeExample": "function extractNames(users) {\n  return users.map(u => u.name);\n}"
      }
    ],
    "sourceRef": "JavaScript J2A — Array.prototype.map",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 제곱 배열",
      "story": "[변형 실습] 본 문제에서 익힌 'Array.prototype.map' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "각 숫자를 제곱한 새 배열을 반환하는 squareAll(nums)를 작성하세요.",
      "providedData": "함수 구조: function squareAll(nums)\n• nums = [2,3,4]",
      "expectedOutput": "예시 1) squareAll([2,3,4])\n     → [4,9,16]  (제곱)",
      "starterCode": "function squareAll(nums) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function squareAll(nums) { return nums.map(n => n * n); }",
      "grading": {
        "mode": "js_code",
        "functionName": "squareAll",
        "testCases": [
          {
            "args": [
              [
                2,
                3,
                4
              ]
            ],
            "expected": [
              4,
              9,
              16
            ],
            "description": "제곱"
          }
        ]
      }
    }
  },
  {
    "id": "J2-17",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-hof",
    "sectionTitle": "배열 고차 메서드 입문 (map · filter · reduce · every · 파이프라인)",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "Array.filter로 조건 필터링",
    "conceptTag": "Array.prototype.filter",
    "story": "**`배열.filter(요소 => 조건식)`**은 조건식이 **참(`true`)인 원소만 남겨 새 배열**을 만듭니다.\n여기에 `.map(...)`을 바로 이어 붙이면 '조건에 맞는 항목만 거른 뒤 → 이름만 추출하기'를 한 줄 파이프라인으로 처리할 수 있습니다.",
    "goal": "상품 배열 items([{'name':..., 'price':...}])에서 price <= budget인 상품 이름 배열을 반환하는 affordable(items, budget)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function affordable(items, budget)\n• items = [{\"name\":\"포션\",\"price\":50},{\"name\":\"검\",\"price\":200},{\"name\":\"반지\",\"price\":100}]\n• budget = 100",
    "expectedOutput": "예시 1) affordable([{\"name\":\"포션\",\"price\":50},{\"name\":\"검\",\"price\":200},{\"name\":\"반지\",\"price\":100}], 100)\n     → [\"포션\",\"반지\"]  (100G 이하)",
    "starterCode": "function affordable(items, budget) {\n  // 항목 가격(it.price)이 예산(budget) 이하인지 비교하는 조건식을 적으세요\n  return items.filter(it => ___).map(it => it.name);\n}\n",
    "solutionCode": "function affordable(items, budget) {\n  return items.filter(it => it.price <= budget).map(it => it.name);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "affordable",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "포션",
                "price": 50
              },
              {
                "name": "검",
                "price": 200
              },
              {
                "name": "반지",
                "price": 100
              }
            ],
            100
          ],
          "expected": [
            "포션",
            "반지"
          ],
          "description": "100G 이하"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "filter의 조건식 작성법",
        "body": "filter의 콜백 함수는 반드시 참/거짓(`true`/`false`)이 되는 비교식을 반환해야 합니다. '예산 이하'이므로 작거나 같다(`<=`) 연산자를 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "filter + map 체이닝 예시",
        "body": "레벨 10 이상인 캐릭터의 이름만 골라내는 예시입니다.",
        "codeExample": "const heroes = [{ name: '리아', lv: 12 }, { name: '초보', lv: 3 }];\nheroes.filter(h => h.lv >= 10).map(h => h.name); // ['리아']"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "가격과 예산 비교식",
        "body": "현재 항목이 `it`, 예산이 `budget`이므로 빈칸에 `it.price <= budget`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "예산 이하인 상품만 `.filter(it => it.price <= budget)`로 남긴 뒤 `.map(it => it.name)`으로 상품명 배열을 반환합니다.",
        "codeExample": "function affordable(items, budget) {\n  return items.filter(it => it.price <= budget).map(it => it.name);\n}"
      }
    ],
    "sourceRef": "JavaScript J2A — Array.prototype.filter",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 양수만 필터링",
      "story": "[변형 실습] 본 문제에서 익힌 'Array.prototype.filter' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "0보다 큰 숫자만 남기는 onlyPositive(nums)를 작성하세요.",
      "providedData": "함수 구조: function onlyPositive(nums)\n• nums = [-2,0,5,-1,8]",
      "expectedOutput": "예시 1) onlyPositive([-2,0,5,-1,8])\n     → [5,8]  (양수만)",
      "starterCode": "function onlyPositive(nums) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function onlyPositive(nums) { return nums.filter(n => n > 0); }",
      "grading": {
        "mode": "js_code",
        "functionName": "onlyPositive",
        "testCases": [
          {
            "args": [
              [
                -2,
                0,
                5,
                -1,
                8
              ]
            ],
            "expected": [
              5,
              8
            ],
            "description": "양수만"
          }
        ]
      }
    }
  },
  {
    "id": "J2-18",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-hof",
    "sectionTitle": "배열 고차 메서드 입문 (map · filter · reduce · every · 파이프라인)",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "Array.reduce로 장바구니 총액 합산",
    "conceptTag": "Array.prototype.reduce",
    "story": "**`배열.reduce((누적값, 현재항목) => 다음누적값, 초기값)`**은 배열 전체를 **하나의 값(합계·객체 등)**으로 압축할 때 씁니다.\n장바구니 총액은 각 상품의 `단가 × 수량`을 초기값 `0`부터 차례대로 `acc`에 더해 나가면 됩니다.",
    "goal": "장바구니 cart([{'price':..., 'qty':...}])의 총 결제 금액을 .reduce()로 반환하는 cartTotal(cart)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function cartTotal(cart)\n• cart = [{\"price\":100,\"qty\":2},{\"price\":50,\"qty\":3}]",
    "expectedOutput": "예시 1) cartTotal([{\"price\":100,\"qty\":2},{\"price\":50,\"qty\":3}])\n     → 350  (200+150=350)\n예시 2) cartTotal([])\n     → 0  (빈 장바구니)",
    "starterCode": "function cartTotal(cart) {\n  // 현재 상품(item)의 '가격 × 수량' 금액을 빈칸(___)에 작성하세요\n  return cart.reduce((acc, item) => acc + ___, 0);\n}\n",
    "solutionCode": "function cartTotal(cart) {\n  return cart.reduce((acc, item) => acc + item.price * item.qty, 0);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "cartTotal",
      "testCases": [
        {
          "args": [
            [
              {
                "price": 100,
                "qty": 2
              },
              {
                "price": 50,
                "qty": 3
              }
            ]
          ],
          "expected": 350,
          "description": "200+150=350"
        },
        {
          "args": [
            []
          ],
          "expected": 0,
          "description": "빈 장바구니"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "reduce의 acc(누적값)와 item(현재 항목)",
        "body": "초기값 `0`으로 시작하는 `acc`에 매 상품의 소계(단가 × 수량)를 더해 반환하면 다음 반복의 `acc`로 넘어갑니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "reduce 합산 예시",
        "body": "주문 배열에서 각 주문의 점수 합계를 구하는 예시입니다.",
        "codeExample": "const orders = [{ unit: 50, cnt: 2 }, { unit: 30, cnt: 3 }];\norders.reduce((sum, o) => sum + o.unit * o.cnt, 0); // 190"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "소계 곱셈 표현식",
        "body": "상품 객체 속성이 `price`와 `qty`이므로 빈칸에 `item.price * item.qty`를 넣으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "각 항목의 `item.price * item.qty`가 `acc`에 누적되어 장바구니 최종 결제 금액이 계산됩니다.",
        "codeExample": "function cartTotal(cart) {\n  return cart.reduce((acc, item) => acc + item.price * item.qty, 0);\n}"
      }
    ],
    "sourceRef": "JavaScript J2A — Array.prototype.reduce",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 배열 곱셈 reduce",
      "story": "[변형 실습] 본 문제에서 익힌 'Array.prototype.reduce' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "숫자 배열 모든 원소의 곱을 반환하는 prodAll(nums)를 작성하세요.",
      "providedData": "함수 구조: function prodAll(nums)\n• nums = [2,3,4]",
      "expectedOutput": "예시 1) prodAll([2,3,4])\n     → 24  (2*3*4=24)",
      "starterCode": "function prodAll(nums) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function prodAll(nums) { return nums.reduce((a, b) => a * b, 1); }",
      "grading": {
        "mode": "js_code",
        "functionName": "prodAll",
        "testCases": [
          {
            "args": [
              [
                2,
                3,
                4
              ]
            ],
            "expected": 24,
            "description": "2*3*4=24"
          }
        ]
      }
    }
  },
  {
    "id": "J2-19",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-hof",
    "sectionTitle": "배열 고차 메서드 입문 (map · filter · reduce · every · 파이프라인)",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "find · some · every로 조건 탐색",
    "conceptTag": "find · every",
    "story": "배열 조건 검사 3총사를 구분해 두면 실무가 편해집니다.\n- **`.every(조건)`**: 배열의 **모든** 원소가 조건을 만족할 때만 `true`\n- **`.some(조건)`**: 원소 중 **하나라도** 만족하면 `true`\n- **`.find(조건)`**: 조건을 만족하는 **첫 번째 원소 자체**를 반환",
    "goal": "quests([{'id':..., 'cleared':...}])에서 모든 퀘스트가 cleared === true인지 불리언으로 반환하는 allCleared(quests)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function allCleared(quests)\n• quests = [{\"id\":1,\"cleared\":true},{\"id\":2,\"cleared\":true}]",
    "expectedOutput": "예시 1) allCleared([{\"id\":1,\"cleared\":true},{\"id\":2,\"cleared\":true}])\n     → true  (모두 클리어)\n예시 2) allCleared([{\"id\":1,\"cleared\":true},{\"id\":2,\"cleared\":false}])\n     → false  (미완료 있음)",
    "starterCode": "function allCleared(quests) {\n  // 배열의 '모든' 퀘스트가 조건을 만족하는지 검사하는 메서드 이름을 넣으세요\n  return quests.___(q => q.cleared === true);\n}\n",
    "solutionCode": "function allCleared(quests) {\n  return quests.every(q => q.cleared === true);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "allCleared",
      "testCases": [
        {
          "args": [
            [
              {
                "id": 1,
                "cleared": true
              },
              {
                "id": 2,
                "cleared": true
              }
            ]
          ],
          "expected": true,
          "description": "모두 클리어"
        },
        {
          "args": [
            [
              {
                "id": 1,
                "cleared": true
              },
              {
                "id": 2,
                "cleared": false
              }
            ]
          ],
          "expected": false,
          "description": "미완료 있음"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "전체 통과 여부 확인",
        "body": "단 하나의 퀘스트라도 `cleared`가 `false`이면 전체 결과는 `false`가 되어야 합니다. '모든(all)' 원소가 통과해야 참인 메서드를 고르세요."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "every vs some 비교 예시",
        "body": "전원 합격 여부와 1명 이상 합격 여부를 비교하는 예시입니다.",
        "codeExample": "const scores = [80, 90, 60];\nscores.every(s => s >= 60); // true (모두 60 이상)\nscores.every(s => s >= 70); // false (60 때문에 탈락)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "메서드 이름 입력",
        "body": "`quests.___(q => q.cleared === true)`에서 빈칸에 `every`를 넣으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`quests.every(q => q.cleared === true)`는 모든 퀘스트가 클리어되었을 때만 `true`를 반환합니다.",
        "codeExample": "function allCleared(quests) {\n  return quests.every(q => q.cleared === true);\n}"
      }
    ],
    "sourceRef": "JavaScript J2A — find · every",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: ID로 퀘스트 찾기(find)",
      "story": "[변형 실습] 본 문제에서 익힌 'find · every' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "id가 targetId인 퀘스트의 title(없으면 null)을 반환하는 findTitle(quests, targetId)를 작성하세요.",
      "providedData": "함수 구조: function findTitle(quests, targetId)\n• quests = [{\"id\":1,\"title\":\"입문\"},{\"id\":2,\"title\":\"초급\"}]\n• targetId = 2",
      "expectedOutput": "예시 1) findTitle([{\"id\":1,\"title\":\"입문\"},{\"id\":2,\"title\":\"초급\"}], 2)\n     → \"초급\"  (ID 2 탐색)",
      "starterCode": "function findTitle(quests, targetId) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function findTitle(quests, targetId) { return quests.find(q => q.id === targetId)?.title ?? null; }",
      "grading": {
        "mode": "js_code",
        "functionName": "findTitle",
        "testCases": [
          {
            "args": [
              [
                {
                  "id": 1,
                  "title": "입문"
                },
                {
                  "id": 2,
                  "title": "초급"
                }
              ],
              2
            ],
            "expected": "초급",
            "description": "ID 2 탐색"
          }
        ]
      }
    }
  },
  {
    "id": "J2-20",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-hof",
    "sectionTitle": "배열 고차 메서드 입문 (map · filter · reduce · every · 파이프라인)",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "J2D 보스: filter + map + reduce 체이닝",
    "conceptTag": "고차 메서드 파이프라인",
    "story": "J2A 고차 함수 보스전입니다! 실무 데이터 가공의 정석인 **`filter → map → reduce` 3단 파이프라인**입니다.\n1) `'DONE'` 주문만 거르고(`filter`) → 2) 10% 할인가(`amount * 0.9`)로 바꾸고(`map`) → 3) 모두 더해(`reduce`) 반올림합니다.",
    "goal": "orders([{'status':..., 'amount':...}])에서 status === 'DONE'인 주문에 10% 할인(amount * 0.9)을 적용한 총합(정수 반올림)을 반환하는 doneDiscountTotal(orders)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function doneDiscountTotal(orders)\n• orders = [{\"status\":\"DONE\",\"amount\":1000},{\"status\":\"CANCEL\",\"amount\":500},{\"status\":\"DONE\",\"amount\":2000}]",
    "expectedOutput": "예시 1) doneDiscountTotal([{\"status\":\"DONE\",\"amount\":1000},{\"status\":\"CANCEL\",\"amount\":500},{\"status\":\"DONE\",\"amo...)\n     → 2700  (3000*0.9=2700)",
    "starterCode": "function doneDiscountTotal(orders) {\n  return Math.round(\n    orders\n      .filter(o => o.status === 'DONE')\n      .map(o => o.amount * 0.9)\n      // reduce에서 이전 누적합 a와 현재 금액 b를 더하는 식을 적으세요\n      .reduce((a, b) => ___, 0)\n  );\n}\n",
    "solutionCode": "function doneDiscountTotal(orders) {\n  return Math.round(\n    orders\n      .filter(o => o.status === 'DONE')\n      .map(o => o.amount * 0.9)\n      .reduce((a, b) => a + b, 0)\n  );\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "doneDiscountTotal",
      "testCases": [
        {
          "args": [
            [
              {
                "status": "DONE",
                "amount": 1000
              },
              {
                "status": "CANCEL",
                "amount": 500
              },
              {
                "status": "DONE",
                "amount": 2000
              }
            ]
          ],
          "expected": 2700,
          "description": "3000*0.9=2700"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "3단 체이닝의 마지막 합산 단계",
        "body": "앞의 `.filter()`와 `.map()`을 거쳐 이제 숫자들만 남은 배열이 `.reduce((a, b) => ___, 0)`로 들어왔습니다. 누적합 `a`와 현재 숫자 `b`를 합치기만 하면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "숫자 배열 reduce 합계 예시",
        "body": "단순 숫자 배열의 합을 구하는 가장 기본적인 reduce 패턴입니다.",
        "codeExample": "const prices = [90, 180, 45];\nprices.reduce((acc, cur) => acc + cur, 0); // 315"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "덧셈 표현식",
        "body": "콜백 매개변수가 `(a, b)`이므로 빈칸에 `a + b`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "완료된 주문의 90% 금액을 `.reduce((a, b) => a + b, 0)`로 모두 합산한 뒤 `Math.round()`로 정수 반올림합니다.",
        "codeExample": "function doneDiscountTotal(orders) {\n  return Math.round(\n    orders\n      .filter(o => o.status === 'DONE')\n      .map(o => o.amount * 0.9)\n      .reduce((a, b) => a + b, 0)\n  );\n}"
      }
    ],
    "sourceRef": "JavaScript J2A — 고차 메서드 파이프라인",
    "verified": true,
    "baseXp": 130,
    "baseCoins": 125,
    "variant": {
      "titleSuffix": "변형: 통과 점수 평균",
      "story": "[변형 실습] 본 문제에서 익힌 '고차 메서드 파이프라인' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "60점 이상 점수들의 평균(정수 반올림)을 반환하는 passAvg(scores)를 작성하세요.",
      "providedData": "함수 구조: function passAvg(scores)\n• scores = [40,80,100]",
      "expectedOutput": "예시 1) passAvg([40,80,100])\n     → 90  ((80+100)/2=90)",
      "starterCode": "function passAvg(scores) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function passAvg(scores) { const p = scores.filter(s => s >= 60); return p.length ? Math.round(p.reduce((a, b) => a + b, 0) / p.length) : 0; }",
      "grading": {
        "mode": "js_code",
        "functionName": "passAvg",
        "testCases": [
          {
            "args": [
              [
                40,
                80,
                100
              ]
            ],
            "expected": 90,
            "description": "(80+100)/2=90"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "J2D 고차 파이프라인 보스",
      "title": "JavaScript J2D 보스",
      "maxHp": 190,
      "introLine": "고차 메서드 파이프라인 함수로 테스트 케이스를 모두 통과해 보아라!",
      "defeatLine": "깔끔한 ES6 코드로구나! 합격이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "J2-21",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-es6",
    "sectionTitle": "ES6 핵심 문법 (?? · 기본 매개변수 · 전개 ... · Set · 다중 정렬)",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "널 병합 연산자(??)로 기본 닉네임 처리",
    "conceptTag": "Nullish Coalescing (??)",
    "story": "웹 개발에서는 아직 값이 비어 있는 상태(`null` 또는 `undefined`)일 때만 기본값을 대신 보여주고 싶을 때가 많습니다.\n이때 사용하는 연산자가 **널 병합 연산자 `??`**입니다. (`||`와 달리 숫자 `0`이나 빈 문자열 `\"\"`은 유효한 값으로 유지해 줍니다!)",
    "goal": "nickname이 null 또는 undefined일 때만 기본값 '모험가'를 반환하고, 그 외(빈 문자열 포함)에는 nickname을 그대로 반환하도록 빈칸(___)에 알맞은 연산자를 넣으세요.",
    "providedData": "함수 구조: function safeName(nickname)\n• nickname = null",
    "expectedOutput": "예시 1) safeName(null)\n     → \"모험가\"  (null 대체)\n예시 2) safeName()\n     → \"모험가\"  (undefined 대체)\n예시 3) safeName(\"아리아\")\n     → \"아리아\"  (기존값 유지)",
    "starterCode": "function safeName(nickname) {\n  // nickname이 null/undefined일 때만 오른쪽 기본값을 쓰는 연산자를 넣으세요\n  return nickname ___ '모험가';\n}\n",
    "solutionCode": "function safeName(nickname) {\n  return nickname ?? '모험가';\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "safeName",
      "testCases": [
        {
          "args": [
            null
          ],
          "expected": "모험가",
          "description": "null 대체"
        },
        {
          "args": [],
          "expected": "모험가",
          "description": "undefined 대체"
        },
        {
          "args": [
            "아리아"
          ],
          "expected": "아리아",
          "description": "기존값 유지"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "|| 와 ?? 의 차이점",
        "body": "`a || b`는 a가 0이나 ''(빈 문자열)이어도 거짓으로 취급해 b를 써버립니다. 반면 `a ?? b`는 오직 a가 null이거나 undefined일 때만 b를 선택합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "널 병합 연산자 예시",
        "body": "제목이 없으면 '제목 없음'을 쓰고, 빈 문자열이나 0은 그대로 유지하는 예시입니다.",
        "codeExample": "const title1 = null ?? '제목 없음';      // '제목 없음'\nconst title2 = '' ?? '제목 없음';        // '' (빈 문자열 보존)\nconst count  = 0 ?? 10;                  // 0 (숫자 0 보존)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "빈칸(___) 자리에 들어갈 연산자",
        "body": "`return nickname ___ '모험가';`에서 ___을 지우고 물음표 두 개(`??`)를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`nickname ?? '모험가'`는 null·undefined에는 '모험가'를, ''나 '리아'처럼 값이 존재할 때는 원래 값을 그대로 반환합니다.",
        "codeExample": "function safeName(nickname) {\n  return nickname ?? '모험가';\n}"
      }
    ],
    "sourceRef": "JavaScript J1A — Nullish Coalescing (??)",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 점수 기본값 0",
      "story": "[변형 실습] 본 문제에서 익힌 'Nullish Coalescing (??)' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "score가 null/undefined이면 0, 0이면 그대로 0을 반환하는 safeScore(score)를 작성하세요.",
      "providedData": "함수 구조: function safeScore(score)\n• score = 0",
      "expectedOutput": "예시 1) safeScore(0)\n     → 0  (0 유지)\n예시 2) safeScore(null)\n     → 0  (null->0)",
      "starterCode": "function safeScore(score) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function safeScore(score) { return score ?? 0; }",
      "grading": {
        "mode": "js_code",
        "functionName": "safeScore",
        "testCases": [
          {
            "args": [
              0
            ],
            "expected": 0,
            "description": "0 유지"
          },
          {
            "args": [
              null
            ],
            "expected": 0,
            "description": "null->0"
          }
        ]
      }
    }
  },
  {
    "id": "J2-22",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-es6",
    "sectionTitle": "ES6 핵심 문법 (?? · 기본 매개변수 · 전개 ... · Set · 다중 정렬)",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "화살표 함수와 기본 매개변수",
    "conceptTag": "Arrow Function · Default Param",
    "story": "JavaScript에서는 `function` 키워드 대신 **`const 함수명 = (매개변수) => { ... }`** 형태의 **화살표 함수**를 매우 자주 사용합니다.\n매개변수에 `rate = 0.1`처럼 `=`으로 기본값을 적어두면, 호출할 때 두 번째 인자를 생략해도 자동으로 `0.1`(10%)이 적용됩니다.",
    "goal": "원가 price에 세율 rate를 더한 최종 금액(원가 × (1 + 세율))을 반올림(Math.round)해 반환하도록 빈칸(___)을 채우세요.",
    "providedData": "함수 구조: const withTax = (price, rate = 0.1) => ...\n• price = 1000",
    "expectedOutput": "예시 1) withTax(1000)\n     → 1100  (기본 세율 10%)\n예시 2) withTax(1000, 0.2)\n     → 1200  (세율 20%)",
    "starterCode": "const withTax = (price, rate = 0.1) => {\n  // 세율이 반영된 배수(1 + 세율)를 빈칸(___)에 작성하세요\n  return Math.round(price * (___));\n};\n",
    "solutionCode": "const withTax = (price, rate = 0.1) => {\n  return Math.round(price * (1 + rate));\n};",
    "grading": {
      "mode": "js_code",
      "functionName": "withTax",
      "testCases": [
        {
          "args": [
            1000
          ],
          "expected": 1100,
          "description": "기본 세율 10%"
        },
        {
          "args": [
            1000,
            0.2
          ],
          "expected": 1200,
          "description": "세율 20%"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "세금 포함 금액 공식 이해하기",
        "body": "가격이 1000원이고 세율이 10%(0.1)라면 세금은 100원, 총액은 1000 + 100 = 1100원입니다. 이를 곱셈으로 묶으면 `price * (1 + rate)`가 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "화살표 함수 + 기본 매개변수 예시",
        "body": "팁 비율(tip = 0.15)을 더해 결제 금액을 계산하는 비슷한 함수입니다.",
        "codeExample": "const withTip = (meal, tip = 0.15) => {\n  return Math.round(meal * (1 + tip));\n};\n// withTip(2000) → 2300 (기본값 0.15 적용)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "괄호 안에 들어갈 식",
        "body": "이미 `price * (___)`처럼 괄호가 준비되어 있습니다. ___ 자리에 `1 + rate`를 넣으면 rate가 0.1일 때 1.1배, 0.2일 때 1.2배가 계산됩니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "withTax(1000)은 기본값 rate=0.1이 적용되어 Math.round(1000 * 1.1) = 1100을, withTax(1000, 0.2)는 1200을 정확히 반환합니다.",
        "codeExample": "const withTax = (price, rate = 0.1) => {\n  return Math.round(price * (1 + rate));\n};"
      }
    ],
    "sourceRef": "JavaScript J1A — Arrow Function · Default Param",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 할인 계산",
      "story": "[변형 실습] 본 문제에서 익힌 'Arrow Function · Default Param' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "price와 discount(기본값 0.2)로 할인가를 반환하는 applyDiscount(price, discount = 0.2)를 작성하세요.",
      "providedData": "함수 구조: const applyDiscount = (price, discount = 0.2) => ...\n• price = 1000",
      "expectedOutput": "예시 1) applyDiscount(1000)\n     → 800  (20% 할인)",
      "starterCode": "function applyDiscount(price, discount = 0.2) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "const applyDiscount = (price, discount = 0.2) => Math.round(price * (1 - discount));",
      "grading": {
        "mode": "js_code",
        "functionName": "applyDiscount",
        "testCases": [
          {
            "args": [
              1000
            ],
            "expected": 800,
            "description": "20% 할인"
          }
        ]
      }
    }
  },
  {
    "id": "J2-23",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-es6",
    "sectionTitle": "ES6 핵심 문법 (?? · 기본 매개변수 · 전개 ... · Set · 다중 정렬)",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "객체 구조분해 할당과 전개 연산자(...)",
    "conceptTag": "Destructuring · Spread",
    "story": "React나 최신 JS에서는 기존 객체를 직접 수정하지 않고, **전개 연산자 `{ ...user, 바꿀속성: 새값 }`**으로 **새 객체를 복사하며 일부 속성만 덮어쓰는 불변 업데이트**를 표준으로 사용합니다.\n뒤에 적은 속성이 앞에 펼쳐진 같은 이름의 속성을 깔끔하게 덮어씁니다.",
    "goal": "객체 user의 name은 유지하고 level만 1 올린 새 객체를 반환하는 levelUp(user)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function levelUp(user)\n• user = {\"name\":\"리아\",\"level\":4}",
    "expectedOutput": "예시 1) levelUp({\"name\":\"리아\",\"level\":4})\n     → {\"name\":\"리아\",\"level\":5}  (레벨 4->5)",
    "starterCode": "function levelUp(user) {\n  // 기존 user.level보다 1 증가한 새 레벨 값을 빈칸(___)에 작성하세요\n  return { ...user, level: ___ };\n}\n",
    "solutionCode": "function levelUp(user) {\n  return { ...user, level: user.level + 1 };\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "levelUp",
      "testCases": [
        {
          "args": [
            {
              "name": "리아",
              "level": 4
            }
          ],
          "expected": {
            "name": "리아",
            "level": 5
          },
          "description": "레벨 4->5"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "객체 전개(...) 후 특정 속성 덮어쓰기",
        "body": "`{ ...user, level: 새값 }`은 user의 모든 기존 속성(name 등)을 복사한 뒤 `level` 속성만 새 값으로 교체한 새 객체를 만듭니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "불변 객체 업데이트 예시",
        "body": "포인트만 10점 올린 새 회원 객체를 만드는 예시입니다.",
        "codeExample": "const member = { name: '리아', pt: 50 };\nconst updated = { ...member, pt: member.pt + 10 };\n// updated → { name: '리아', pt: 60 }, 원본 member.pt는 50 유지"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "1 오른 레벨 계산식",
        "body": "원래 레벨은 `user.level`이므로 1 올린 값인 `user.level + 1`을 빈칸에 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`{ ...user, level: user.level + 1 }`은 원본 `user`를 손상시키지 않고 레벨만 1 오른 새 객체를 반환합니다.",
        "codeExample": "function levelUp(user) {\n  return { ...user, level: user.level + 1 };\n}"
      }
    ],
    "sourceRef": "JavaScript J2B — Destructuring · Spread",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 두 배열 합치기",
      "story": "[변형 실습] 본 문제에서 익힌 'Destructuring · Spread' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "전개 연산자로 두 배열 a, b를 합친 새 배열을 반환하는 mergeArr(a, b)를 작성하세요.",
      "providedData": "함수 구조: function mergeArr(a, b)\n• a = [1,2]\n• b = [3,4]",
      "expectedOutput": "예시 1) mergeArr([1,2], [3,4])\n     → [1,2,3,4]  (배열 병합)",
      "starterCode": "function mergeArr(a, b) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function mergeArr(a, b) { return [...a, ...b]; }",
      "grading": {
        "mode": "js_code",
        "functionName": "mergeArr",
        "testCases": [
          {
            "args": [
              [
                1,
                2
              ],
              [
                3,
                4
              ]
            ],
            "expected": [
              1,
              2,
              3,
              4
            ],
            "description": "배열 병합"
          }
        ]
      }
    }
  },
  {
    "id": "J2-24",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-es6",
    "sectionTitle": "ES6 핵심 문법 (?? · 기본 매개변수 · 전개 ... · Set · 다중 정렬)",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "Set으로 중복 제거하기",
    "conceptTag": "new Set() · [...set]",
    "story": "**`new Set(배열)`**은 중복된 값을 자동으로 제거해 주는 ES6 자료구조입니다.\n단, `Set`은 배열이 아니므로 다시 일반 배열로 돌려주려면 대괄호 안에서 전개 연산자로 펼쳐 **`[...new Set(배열)]`**처럼 감싸 줍니다!",
    "goal": "배열 items에서 중복을 제거하고 원래 등장 순서를 유지한 새 배열을 반환하는 uniqueItems(items)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function uniqueItems(items)\n• items = [\"a\",\"b\",\"a\",\"c\",\"b\"]",
    "expectedOutput": "예시 1) uniqueItems([\"a\",\"b\",\"a\",\"c\",\"b\"])\n     → [\"a\",\"b\",\"c\"]  (문자열 중복 제거)\n예시 2) uniqueItems([1,1,2,3,2])\n     → [1,2,3]  (숫자 중복 제거)",
    "starterCode": "function uniqueItems(items) {\n  // new Set(items)로 중복을 없앤 뒤 전개 연산자(...)로 배열 안에 펼치세요\n  return [___];\n}\n",
    "solutionCode": "function uniqueItems(items) {\n  return [...new Set(items)];\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "uniqueItems",
      "testCases": [
        {
          "args": [
            [
              "a",
              "b",
              "a",
              "c",
              "b"
            ]
          ],
          "expected": [
            "a",
            "b",
            "c"
          ],
          "description": "문자열 중복 제거"
        },
        {
          "args": [
            [
              1,
              1,
              2,
              3,
              2
            ]
          ],
          "expected": [
            1,
            2,
            3
          ],
          "description": "숫자 중복 제거"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "Set 생성 → 배열로 되돌리기 2단계",
        "body": "1) `new Set(items)`로 중복이 제거된 집합을 만들고, 2) 이미 코드에 준비된 `[___]` 대괄호 안에 점 세 개(`...`)를 붙여 펼치면 중복 없는 배열이 완성됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "배열 중복 제거 1줄 공식",
        "body": "태그 목록에서 중복을 제거해 배열로 만드는 예시입니다.",
        "codeExample": "const tags = ['js', 'sql', 'js', 'py'];\nconst unique = [...new Set(tags)]; // ['js', 'sql', 'py']"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대괄호 안의 전체 표현식",
        "body": "`return [___];`에서 빈칸에 `...new Set(items)`를 넣으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`[...new Set(items)]`는 등장 순서를 유지하면서 중복 원소만 깔끔하게 제거한 새 배열을 반환합니다.",
        "codeExample": "function uniqueItems(items) {\n  return [...new Set(items)];\n}"
      }
    ],
    "sourceRef": "JavaScript J2B — new Set() · [...set]",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 두 배열 교집합",
      "story": "[변형 실습] 본 문제에서 익힌 'new Set() · [...set]' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "두 배열 a, b에 공통으로 들어있는 고유 원소 배열을 반환하는 intersect(a, b)를 작성하세요.",
      "providedData": "함수 구조: function intersect(a, b)\n• a = [1,2,3,2]\n• b = [2,3,4]",
      "expectedOutput": "예시 1) intersect([1,2,3,2], [2,3,4])\n     → [2,3]  (교집합)",
      "starterCode": "function intersect(a, b) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function intersect(a, b) { const s = new Set(b); return [...new Set(a)].filter(x => s.has(x)); }",
      "grading": {
        "mode": "js_code",
        "functionName": "intersect",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                3,
                2
              ],
              [
                2,
                3,
                4
              ]
            ],
            "expected": [
              2,
              3
            ],
            "description": "교집합"
          }
        ]
      }
    }
  },
  {
    "id": "J2-25",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-es6",
    "sectionTitle": "ES6 핵심 문법 (?? · 기본 매개변수 · 전개 ... · Set · 다중 정렬)",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "section",
    "title": "J2E 보스: 다중 기준 랭킹 정렬",
    "conceptTag": "객체 정렬 · ES6 종합",
    "story": "J2B 보스전입니다! 실무 랭킹판처럼 **1순위: 점수 내림차순, 2순위(동점일 때): 이름 가나다/알파벳 오름차순**으로 정렬하는 다중 기준 정렬 패턴입니다.\n`||` 연산자는 앞의 점수 차이(`b.score - a.score`)가 **0(동점)**일 때만 뒤의 문자열 비교식을 실행합니다!",
    "goal": "players([{'name':..., 'score':...}])를 score 내림차순, 같으면 name 오름차순 정렬한 이름 배열을 반환하는 rankPlayers(players)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function rankPlayers(players)\n• players = [{\"name\":\"Kim\",\"score\":90},{\"name\":\"Ahn\",\"score\":90},{\"name\":\"Park\",\"score\":95}]",
    "expectedOutput": "예시 1) rankPlayers([{\"name\":\"Kim\",\"score\":90},{\"name\":\"Ahn\",\"score\":90},{\"name\":\"Park\",\"score\":95}])\n     → [\"Park\",\"Ahn\",\"Kim\"]  (동점 시 이름순)",
    "starterCode": "function rankPlayers(players) {\n  return [...players]\n    // 점수가 같을 때 이름(a.name, b.name)을 사전순으로 비교하는 식을 적으세요\n    .sort((a, b) => (b.score - a.score) || ___)\n    .map(p => p.name);\n}\n",
    "solutionCode": "function rankPlayers(players) {\n  return [...players]\n    .sort((a, b) => (b.score - a.score) || a.name.localeCompare(b.name))\n    .map(p => p.name);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "rankPlayers",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "Kim",
                "score": 90
              },
              {
                "name": "Ahn",
                "score": 90
              },
              {
                "name": "Park",
                "score": 95
              }
            ]
          ],
          "expected": [
            "Park",
            "Ahn",
            "Kim"
          ],
          "description": "동점 시 이름순"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "단락 평가(||)와 문자열 사전순 비교",
        "body": "`b.score - a.score`가 0이 아니면 점수 차로 정렬이 결정되고, 0(동점)이면 `||` 오른쪽이 실행됩니다. 문자열 두 개를 사전순 비교할 때는 `.localeCompare()`를 씁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "점수 내림차순 + 이름 오름차순 예시",
        "body": "문자열 오름차순은 `a.문자열.localeCompare(b.문자열)`입니다.",
        "codeExample": "const list = [{ name: 'b', pt: 10 }, { name: 'a', pt: 10 }];\nlist.sort((a, b) => (b.pt - a.pt) || a.name.localeCompare(b.name));\n// [{ name: 'a', pt: 10 }, { name: 'b', pt: 10 }]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "이름 비교 메서드 호출",
        "body": "`(b.score - a.score) || ___`의 빈칸에 `a.name.localeCompare(b.name)`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "점수가 다르면 높은 점수가 먼저, 동점이면 `localeCompare`로 사전순 앞선 이름이 먼저 오도록 정렬한 뒤 이름만 추출합니다.",
        "codeExample": "function rankPlayers(players) {\n  return [...players]\n    .sort((a, b) => (b.score - a.score) || a.name.localeCompare(b.name))\n    .map(p => p.name);\n}"
      }
    ],
    "sourceRef": "JavaScript J2B — 객체 정렬 · ES6 종합",
    "verified": true,
    "baseXp": 130,
    "baseCoins": 125,
    "variant": {
      "titleSuffix": "변형: 상위 2명 이름",
      "story": "[변형 실습] 본 문제에서 익힌 '객체 정렬 · ES6 종합' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "score 내림차순 상위 2명의 이름을 반환하는 top2(players)를 작성하세요.",
      "providedData": "함수 구조: function top2(players)\n• players = [{\"name\":\"A\",\"score\":10},{\"name\":\"B\",\"score\":50},{\"name\":\"C\",\"score\":30}]",
      "expectedOutput": "예시 1) top2([{\"name\":\"A\",\"score\":10},{\"name\":\"B\",\"score\":50},{\"name\":\"C\",\"score\":30}])\n     → [\"B\",\"C\"]  (상위 2명)",
      "starterCode": "function top2(players) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function top2(players) { return [...players].sort((a, b) => b.score - a.score).slice(0, 2).map(p => p.name); }",
      "grading": {
        "mode": "js_code",
        "functionName": "top2",
        "testCases": [
          {
            "args": [
              [
                {
                  "name": "A",
                  "score": 10
                },
                {
                  "name": "B",
                  "score": 50
                },
                {
                  "name": "C",
                  "score": 30
                }
              ]
            ],
            "expected": [
              "B",
              "C"
            ],
            "description": "상위 2명"
          }
        ]
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "J2E 랭킹 정렬 수호자",
      "title": "JavaScript J2E 보스",
      "maxHp": 190,
      "introLine": "객체 정렬 · ES6 종합 함수로 테스트 케이스를 모두 통과해 보아라!",
      "defeatLine": "깔끔한 ES6 코드로구나! 합격이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "J2-26",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-std",
    "sectionTitle": "ES6 실무 도구 (숫자 sort · 옵셔널 체이닝 ?. · 구조분해 · 정규식 · 로그 집계)",
    "orderInStage": 26,
    "type": "write",
    "bossTier": "none",
    "title": "숫자 배열 올바르게 정렬하기 (sort 비교함수)",
    "conceptTag": "Array.sort((a,b) => a - b)",
    "story": "JavaScript 초보자가 가장 자주 밟는 함정! `[10, 2, 1].sort()`처럼 비교 함수 없이 `.sort()`를 호출하면 숫자를 글자로 취급해 **`[1, 10, 2]`**로 잘못 정렬합니다!\n숫자를 올바르게 정렬하려면 반드시 비교 함수를 넣어야 합니다: 오름차순 `(a, b) => a - b`, 내림차순 `(a, b) => b - a`.",
    "goal": "숫자 배열 nums를 원본 수정 없이 오름차순 정렬한 새 배열을 반환하는 sortAsc(nums)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function sortAsc(nums)\n• nums = [10,2,30,5]",
    "expectedOutput": "예시 1) sortAsc([10,2,30,5])\n     → [2,5,10,30]  (숫자 오름차순)\n예시 2) sortAsc([3,-1,0])\n     → [-1,0,3]  (음수 포함)",
    "starterCode": "function sortAsc(nums) {\n  // 숫자를 작은 것부터 큰 것(오름차순)으로 정렬하는 비교 식을 적으세요\n  return [...nums].sort((a, b) => ___);\n}\n",
    "solutionCode": "function sortAsc(nums) {\n  return [...nums].sort((a, b) => a - b);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "sortAsc",
      "testCases": [
        {
          "args": [
            [
              10,
              2,
              30,
              5
            ]
          ],
          "expected": [
            2,
            5,
            10,
            30
          ],
          "description": "숫자 오름차순"
        },
        {
          "args": [
            [
              3,
              -1,
              0
            ]
          ],
          "expected": [
            -1,
            0,
            3
          ],
          "description": "음수 포함"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "sort((a, b) => ...) 반환값의 의미",
        "body": "비교 함수가 음수를 반환하면 `a`가 앞, 양수를 반환하면 `b`가 앞으로 갑니다. 작은 수가 앞에 오려면 `a < b`일 때 음수가 나오는 뺄셈 식이 필요합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "오름차순 vs 내림차순 숫자 정렬",
        "body": "원본 배열 보호를 위해 `[...arr]`로 복사한 뒤 정렬합니다.",
        "codeExample": "const arr = [20, 3, 100];\n[...arr].sort((a, b) => a - b); // [3, 20, 100] 오름차순\n[...arr].sort((a, b) => b - a); // [100, 20, 3] 내림차순"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "오름차순 비교 식",
        "body": "`(a, b) => ___`의 빈칸에 `a - b`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`[...nums].sort((a, b) => a - b)`는 원본을 건드리지 않고 숫자 크기 기준 오름차순으로 정확히 정렬합니다.",
        "codeExample": "function sortAsc(nums) {\n  return [...nums].sort((a, b) => a - b);\n}"
      }
    ],
    "sourceRef": "JavaScript J2B — Array.sort((a,b) => a - b)",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 내림차순 정렬",
      "story": "[변형 실습] 본 문제에서 익힌 'Array.sort((a,b) => a - b)' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "내림차순으로 정렬된 새 배열을 반환하는 sortDesc(nums)를 작성하세요.",
      "providedData": "함수 구조: function sortDesc(nums)\n• nums = [4,10,2]",
      "expectedOutput": "예시 1) sortDesc([4,10,2])\n     → [10,4,2]  (내림차순)",
      "starterCode": "function sortDesc(nums) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function sortDesc(nums) { return [...nums].sort((a, b) => b - a); }",
      "grading": {
        "mode": "js_code",
        "functionName": "sortDesc",
        "testCases": [
          {
            "args": [
              [
                4,
                10,
                2
              ]
            ],
            "expected": [
              10,
              4,
              2
            ],
            "description": "내림차순"
          }
        ]
      }
    }
  },
  {
    "id": "J2-27",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-std",
    "sectionTitle": "ES6 실무 도구 (숫자 sort · 옵셔널 체이닝 ?. · 구조분해 · 정규식 · 로그 집계)",
    "orderInStage": 27,
    "type": "write",
    "bossTier": "none",
    "title": "옵셔널 체이닝 (?.)으로 안전한 중첩 접근",
    "conceptTag": "Optional Chaining (?.)",
    "story": "중첩된 객체에서 `user.profile.guild.name`을 읽을 때 중간에 `profile`이나 `guild`가 없으면 프로그램이 **TypeError로 즉시 멈춰버립니다**.\n이때 점(`.`) 대신 **옵셔널 체이닝 `?.`**을 쓰면, 중간 값이 `null`/`undefined`일 때 에러 대신 안전하게 `undefined`를 돌려줍니다!",
    "goal": "user?.profile?.guild?.name 값을 반환하되 없으면 '무소속'을 반환하는 getGuildName(user)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function getGuildName(user)\n• user = {\"profile\":{\"guild\":{\"name\":\"PyRPG\"}}}",
    "expectedOutput": "예시 1) getGuildName({\"profile\":{\"guild\":{\"name\":\"PyRPG\"}}})\n     → \"PyRPG\"  (정상 조회)\n예시 2) getGuildName({})\n     → \"무소속\"  (중간 누락 방어)\n예시 3) getGuildName(null)\n     → \"무소속\"  (null 방어)",
    "starterCode": "function getGuildName(user) {\n  // profile이 없을 때도 에러 없이 안전하게 guild로 내려가는 연산자를 적으세요\n  return user?.profile___guild?.name ?? '무소속';\n}\n",
    "solutionCode": "function getGuildName(user) {\n  return user?.profile?.guild?.name ?? '무소속';\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "getGuildName",
      "testCases": [
        {
          "args": [
            {
              "profile": {
                "guild": {
                  "name": "PyRPG"
                }
              }
            }
          ],
          "expected": "PyRPG",
          "description": "정상 조회"
        },
        {
          "args": [
            {}
          ],
          "expected": "무소속",
          "description": "중간 누락 방어"
        },
        {
          "args": [
            null
          ],
          "expected": "무소속",
          "description": "null 방어"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "옵셔널 체이닝(?.) + 널 병합(??) 조합",
        "body": "`a?.b?.c ?? '기본값'`은 어느 단계에서든 값이 비어 있으면 에러를 내지 않고 즉시 `undefined`가 되어 뒤의 `'기본값'`으로 안전하게 빠져나옵니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "안전한 중첩 객체 조회 예시",
        "body": "주소가 없는 회원에서도 에러 없이 기본값을 반환하는 예시입니다.",
        "codeExample": "const member = {};\nconst city = member?.address?.city ?? '미등록'; // '미등록'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "중간 연결 연산자",
        "body": "`user?.profile___guild?.name`에서 빈칸에 `?.`을 넣으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "모든 연결에 `?.`을 적용했기 때문에 `user`가 `{}`이거나 `null`이어도 에러 없이 `'무소속'`이 반환됩니다.",
        "codeExample": "function getGuildName(user) {\n  return user?.profile?.guild?.name ?? '무소속';\n}"
      }
    ],
    "sourceRef": "JavaScript J2D — Optional Chaining (?.)",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 안전 배열 첫 항목 조회",
      "story": "[변형 실습] 본 문제에서 익힌 'Optional Chaining (?.)' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "data?.items?.[0] ?? null을 반환하는 firstItem(data)을 작성하세요.",
      "providedData": "함수 구조: function firstItem(data)\n• data = {\"items\":[\"검\"]}",
      "expectedOutput": "예시 1) firstItem({\"items\":[\"검\"]})\n     → \"검\"  (첫 항목)\n예시 2) firstItem({})\n     → null  (없음)",
      "starterCode": "function firstItem(data) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function firstItem(data) { return data?.items?.[0] ?? null; }",
      "grading": {
        "mode": "js_code",
        "functionName": "firstItem",
        "testCases": [
          {
            "args": [
              {
                "items": [
                  "검"
                ]
              }
            ],
            "expected": "검",
            "description": "첫 항목"
          },
          {
            "args": [
              {}
            ],
            "expected": null,
            "description": "없음"
          }
        ]
      }
    }
  },
  {
    "id": "J2-28",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-std",
    "sectionTitle": "ES6 실무 도구 (숫자 sort · 옵셔널 체이닝 ?. · 구조분해 · 정규식 · 로그 집계)",
    "orderInStage": 28,
    "type": "write",
    "bossTier": "none",
    "title": "중첩 구조분해 할당과 기본값",
    "conceptTag": "Destructuring with Defaults",
    "story": "함수에 설정 객체를 넘길 때 **`function f({ page = 1, limit = 20 } = {})`**처럼 매개변수 자리에서 바로 속성을 꺼내고(구조분해) 기본값까지 지정할 수 있습니다.\n맨 끝의 `= {}` 덕분에 함수를 아예 인자 없이 `calcOffset()`으로 불러도 에러가 나지 않습니다!",
    "goal": "옵션 객체({ page = 1, limit = 20 } = {})에서 건너뛸 개수 (page - 1) * limit을 반환하는 calcOffset(opts)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function calcOffset({ page = 1, limit = 20 } = {})\n• { page = {\"page\":3,\"limit\":10}",
    "expectedOutput": "예시 1) calcOffset({\"page\":3,\"limit\":10})\n     → 20  (3페이지 offset=20)\n예시 2) calcOffset({})\n     → 0  (기본값)\n예시 3) calcOffset()\n     → 0  (인자 생략)",
    "starterCode": "// limit 속성이 생략되었을 때 사용할 기본값 숫자를 빈칸(___)에 적으세요\nfunction calcOffset({ page = 1, limit = ___ } = {}) {\n  return (page - 1) * limit;\n}\n",
    "solutionCode": "function calcOffset({ page = 1, limit = 20 } = {}) {\n  return (page - 1) * limit;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "calcOffset",
      "testCases": [
        {
          "args": [
            {
              "page": 3,
              "limit": 10
            }
          ],
          "expected": 20,
          "description": "3페이지 offset=20"
        },
        {
          "args": [
            {}
          ],
          "expected": 0,
          "description": "기본값"
        },
        {
          "args": [],
          "expected": 0,
          "description": "인자 생략"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "구조분해 기본값 문법",
        "body": "`{ page = 1, limit = 기본값 }`에서 호출자가 `limit`를 넘기지 않으면 `=` 오른쪽의 기본값이 자동으로 들어갑니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "옵션 객체 기본값 예시",
        "body": "설정 객체의 속성에 기본값을 주는 예시입니다.",
        "codeExample": "function createBox({ width = 100, height = 50 } = {}) {\n  return width * height;\n}\ncreateBox(); // 5000"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "문제에서 요구한 limit 기본값",
        "body": "목표 설명에 `limit = 20`이라고 명시되어 있으므로 빈칸에 숫자 `20`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`limit = 20` 기본값과 `= {}` 덕분에 `{ page: 3, limit: 10 }`은 20을, `{}`나 인자 생략 시에는 `(1 - 1) * 20 = 0`을 반환합니다.",
        "codeExample": "function calcOffset({ page = 1, limit = 20 } = {}) {\n  return (page - 1) * limit;\n}"
      }
    ],
    "sourceRef": "JavaScript J2D — Destructuring with Defaults",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 객체 속성 제외 복사 (Rest)",
      "story": "[변형 실습] 본 문제에서 익힌 'Destructuring with Defaults' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "user 객체에서 password만 제외한 새 객체를 반환하는 omitPassword(user)를 작성하세요.",
      "providedData": "함수 구조: function omitPassword({ password, ...safe })\n• { password, ...safe } = {\"id\":1,\"name\":\"Ria\",\"password\":\"secret\"}",
      "expectedOutput": "예시 1) omitPassword({\"id\":1,\"name\":\"Ria\",\"password\":\"secret\"})\n     → {\"id\":1,\"name\":\"Ria\"}  (password 제외)",
      "starterCode": "function omitPassword({ password, ...safe }) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function omitPassword({ password, ...safe }) { return safe; }",
      "grading": {
        "mode": "js_code",
        "functionName": "omitPassword",
        "testCases": [
          {
            "args": [
              {
                "id": 1,
                "name": "Ria",
                "password": "secret"
              }
            ],
            "expected": {
              "id": 1,
              "name": "Ria"
            },
            "description": "password 제외"
          }
        ]
      }
    }
  },
  {
    "id": "J2-29",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-std",
    "sectionTitle": "ES6 실무 도구 (숫자 sort · 옵셔널 체이닝 ?. · 구조분해 · 정규식 · 로그 집계)",
    "orderInStage": 29,
    "type": "write",
    "bossTier": "none",
    "title": "정규표현식 패턴 검사 (RegExp.test)",
    "conceptTag": "RegExp.test()",
    "story": "회원가입 아이디·이메일·전화번호 형식을 검사할 때는 **정규표현식(`/패턴/`)**을 사용합니다.\n정규표현식 뒤에 **`.test(문자열)`**을 호출하면 패턴에 맞으면 `true`, 틀리면 `false`를 바로 알려줍니다.",
    "goal": "문자열 id가 /^[a-z0-9]{4,12}$/ 패턴에 맞으면 true를 반환하는 isValidId(id)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function isValidId(id)\n• id = \"pyrpg01\"",
    "expectedOutput": "예시 1) isValidId(\"pyrpg01\")\n     → true  (유효 아이디)\n예시 2) isValidId(\"Ab!\")\n     → false  (대문자/특수문자 불가)",
    "starterCode": "function isValidId(id) {\n  // 문자열 id가 정규표현식 패턴과 일치하는지 불리언으로 검사하는 메서드를 적으세요\n  return /^[a-z0-9]{4,12}$/.___(id);\n}\n",
    "solutionCode": "function isValidId(id) {\n  return /^[a-z0-9]{4,12}$/.test(id);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "isValidId",
      "testCases": [
        {
          "args": [
            "pyrpg01"
          ],
          "expected": true,
          "description": "유효 아이디"
        },
        {
          "args": [
            "Ab!"
          ],
          "expected": false,
          "description": "대문자/특수문자 불가"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "정규표현식 패턴 읽기와 test()",
        "body": "`/^[a-z0-9]{4,12}$/`는 '처음(^)부터 끝($)까지 영문 소문자(a-z)와 숫자(0-9)가 4~12글자'라는 뜻입니다. 이 정규식에 문자열을 시험(test)해 보는 메서드를 호출하면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "RegExp.test() 사용 예시",
        "body": "숫자 4자리 PIN 번호인지 검사하는 예시입니다.",
        "codeExample": "/^\\d{4}$/.test('1234'); // true\n/^\\d{4}$/.test('12a4'); // false"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "메서드 이름 확인",
        "body": "빈칸에 `test`를 넣으면 패턴 일치 여부가 true/false로 반환됩니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`/^[a-z0-9]{4,12}$/.test(id)`는 `'pyrpg01'`에 true, 대문자·특수문자가 섞인 `'Ab!'`에 false를 반환합니다.",
        "codeExample": "function isValidId(id) {\n  return /^[a-z0-9]{4,12}$/.test(id);\n}"
      }
    ],
    "sourceRef": "JavaScript J2E — RegExp.test()",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 문자열 속 숫자 모두 추출",
      "story": "[변형 실습] 본 문제에서 익힌 'RegExp.test()' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "문자열에서 연속 숫자들을 정수 배열로 추출하는 extractNums(str)를 작성하세요.",
      "providedData": "함수 구조: function extractNums(str)\n• str = \"LV.12 HP 350\"",
      "expectedOutput": "예시 1) extractNums(\"LV.12 HP 350\")\n     → [12,350]  (숫자 추출)",
      "starterCode": "function extractNums(str) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function extractNums(str) { return (str.match(/\\d+/g) || []).map(Number); }",
      "grading": {
        "mode": "js_code",
        "functionName": "extractNums",
        "testCases": [
          {
            "args": [
              "LV.12 HP 350"
            ],
            "expected": [
              12,
              350
            ],
            "description": "숫자 추출"
          }
        ]
      }
    }
  },
  {
    "id": "J2-30",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 2,
    "sectionId": "js-2-std",
    "sectionTitle": "ES6 실무 도구 (숫자 sort · 옵셔널 체이닝 ?. · 구조분해 · 정규식 · 로그 집계)",
    "orderInStage": 30,
    "type": "boss",
    "bossTier": "stage",
    "title": "JavaScript 초급 최종 보스: 로그 정규화·중복제거·집계 파이프라인",
    "conceptTag": "ES6 초급 집계 종합",
    "story": "J2E 보스전입니다! 실무 로그 분석 파이프라인처럼 ① `Set`으로 이미 처리한 ID 중복 제거 → ② 태그 공백/대소문자 정규화 → ③ 카테고리별 XP 합산까지 한 번에 처리합니다.\n`seen.has(id)`로 확인한 뒤, 처음 보는 ID라면 반드시 `seen`에 기록해 두어야 다음 중복을 막을 수 있습니다!",
    "goal": "logs([{'id':..., 'tag':..., 'xp':...}])에서 id 기준 첫 등장만 남기고, tag를 trim().toLowerCase()로 정규화해 { [tag]: 총xp } 객체를 반환하는 summarizeLogs(logs)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function summarizeLogs(logs)\n• logs = [{\"id\":1,\"tag\":\" Python \",\"xp\":30},{\"id\":1,\"tag\":\"python\",\"xp\":30},{\"id\":2,\"tag\":\"PYTHON\",\"xp\":50}]",
    "expectedOutput": "예시 1) summarizeLogs([{\"id\":1,\"tag\":\" Python \",\"xp\":30},{\"id\":1,\"tag\":\"python\",\"xp\":30},{\"id\":2,\"tag\":\"PYTHO...)\n     → {\"python\":80}  (중복 제거 후 80)",
    "starterCode": "function summarizeLogs(logs) {\n  const seen = new Set();\n  const out = {};\n  for (const row of logs) {\n    if (seen.has(row.id)) continue;\n    // 처음 본 row.id를 seen Set에 추가(기록)하는 메서드를 빈칸(___)에 적으세요\n    seen.___(row.id);\n    const t = row.tag.trim().toLowerCase();\n    out[t] = (out[t] || 0) + row.xp;\n  }\n  return out;\n}\n",
    "solutionCode": "function summarizeLogs(logs) {\n  const seen = new Set();\n  const out = {};\n  for (const row of logs) {\n    if (seen.has(row.id)) continue;\n    seen.add(row.id);\n    const t = row.tag.trim().toLowerCase();\n    out[t] = (out[t] || 0) + row.xp;\n  }\n  return out;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "summarizeLogs",
      "testCases": [
        {
          "args": [
            [
              {
                "id": 1,
                "tag": " Python ",
                "xp": 30
              },
              {
                "id": 1,
                "tag": "python",
                "xp": 30
              },
              {
                "id": 2,
                "tag": "PYTHON",
                "xp": 50
              }
            ]
          ],
          "expected": {
            "python": 80
          },
          "description": "중복 제거 후 80"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "Set에 원소 추가하는 메서드",
        "body": "배열에 값을 넣을 때는 `.push()`를 쓰지만, `Set`에 새 값을 넣을 때는 다른 3글자 메서드를 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "Set으로 중복 ID 건너뛰기 패턴",
        "body": "이미 본 ID는 `continue`로 넘기고, 새 ID는 Set에 등록하는 패턴입니다.",
        "codeExample": "const visited = new Set();\nfor (const id of [1, 1, 2]) {\n  if (visited.has(id)) continue;\n  visited.add(id);\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "Set 추가 메서드 이름",
        "body": "`seen.___(row.id);`의 빈칸에 `add`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`seen.add(row.id)`로 처리 완료된 id를 기록하므로 중복 로그(id=1)는 두 번째에 건너뛰고 `30 + 50 = 80`만 정확히 집계됩니다.",
        "codeExample": "function summarizeLogs(logs) {\n  const seen = new Set();\n  const out = {};\n  for (const row of logs) {\n    if (seen.has(row.id)) continue;\n    seen.add(row.id);\n    const t = row.tag.trim().toLowerCase();\n    out[t] = (out[t] || 0) + row.xp;\n  }\n  return out;\n}"
      }
    ],
    "sourceRef": "JavaScript J2E — ES6 초급 집계 종합",
    "verified": true,
    "baseXp": 230,
    "baseCoins": 230,
    "variant": {
      "titleSuffix": "변형: 유효 이메일만 추출",
      "story": "[변형 실습] 본 문제에서 익힌 'ES6 초급 집계 종합' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "배열에서 '@' 포함 문자열만 소문자 중복제거 정렬해 반환하는 cleanEmails(list)를 작성하세요.",
      "providedData": "함수 구조: function cleanEmails(list)\n• list = [\" B@a.com \",\"bad\",\"a@a.com\",\"b@a.com\"]",
      "expectedOutput": "예시 1) cleanEmails([\" B@a.com \",\"bad\",\"a@a.com\",\"b@a.com\"])\n     → [\"a@a.com\",\"b@a.com\"]  (정제 이메일)",
      "starterCode": "function cleanEmails(list) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function cleanEmails(list) { return [...new Set(list.map(s => s.trim().toLowerCase()).filter(s => s.includes('@')))].sort(); }",
      "grading": {
        "mode": "js_code",
        "functionName": "cleanEmails",
        "testCases": [
          {
            "args": [
              [
                " B@a.com ",
                "bad",
                "a@a.com",
                "b@a.com"
              ]
            ],
            "expected": [
              "a@a.com",
              "b@a.com"
            ],
            "description": "정제 이메일"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "JavaScript 2스테이지 최종 보스",
      "title": "JavaScript 2스테이지 최종 보스",
      "maxHp": 330,
      "introLine": "ES6 초급 집계 종합 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J3-1",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-algo",
    "sectionTitle": "클로저 · 불변 업데이트 · 문자열/객체 집계",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "클로저(Closure) 카운터 팩토리",
    "conceptTag": "Closure · 렉시컬 스코프",
    "story": "**클로저(Closure)**란 안쪽 함수(`inc`)가 자기가 만들어진 바깥쪽 함수의 변수(`count`)를 **기억하고 계속 접근·수정할 수 있는 성질**입니다.\n`inc()`를 호출할 때마다 바깥의 `let count`가 1씩 증가하며 상태를 기억하게 됩니다.",
    "goal": "시작값 start와 증가 횟수 steps를 받아 내부 클로저 inc()를 steps번 호출한 최종 값을 반환하는 runCounter(start, steps)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runCounter(start, steps)\n• start = 10\n• steps = 3",
    "expectedOutput": "예시 1) runCounter(10, 3)\n     → 13  (10에서 3회 증가)\n예시 2) runCounter(0, 5)\n     → 5  (0에서 5회 증가)",
    "starterCode": "function runCounter(start, steps) {\n  let count = start;\n  // 바깥 변수 count를 1 증가시키는 코드를 빈칸(___)에 작성하세요\n  const inc = () => { ___ ; return count; };\n  let res = count;\n  for (let i = 0; i < steps; i++) res = inc();\n  return res;\n}\n",
    "solutionCode": "function runCounter(start, steps) {\n  let count = start;\n  const inc = () => { count += 1; return count; };\n  let res = count;\n  for (let i = 0; i < steps; i++) res = inc();\n  return res;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runCounter",
      "testCases": [
        {
          "args": [
            10,
            3
          ],
          "expected": 13,
          "description": "10에서 3회 증가"
        },
        {
          "args": [
            0,
            5
          ],
          "expected": 5,
          "description": "0에서 5회 증가"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "클로저 내부에서 외부 변수 갱신하기",
        "body": "화살표 함수 `inc`는 바깥에 선언된 `let count`에 직접 접근할 수 있습니다. `return count;` 실행 전에 `count`를 1 올려주기만 하면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "클로저 카운터 예시",
        "body": "호출할 때마다 step만큼 누적하는 클로저 예시입니다.",
        "codeExample": "function makeAdder(init) {\n  let val = init;\n  return () => { val += 10; return val; };\n}\nconst next = makeAdder(0); next(); // 10, next(); // 20"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "count 1 증가 표현식",
        "body": "빈칸에 `count += 1` (또는 `count++`)을 적으면 호출마다 1씩 증가한 값이 반환됩니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`inc` 클로저가 `count`를 1씩 증가시키므로 `start`에서 `steps`번 호출한 최종 값 `start + steps`가 반환됩니다.",
        "codeExample": "function runCounter(start, steps) {\n  let count = start;\n  const inc = () => { count += 1; return count; };\n  let res = count;\n  for (let i = 0; i < steps; i++) res = inc();\n  return res;\n}"
      }
    ],
    "sourceRef": "JavaScript J3A — Closure · 렉시컬 스코프",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 곱셈기 클로저",
      "story": "[변형 실습] 본 문제에서 익힌 'Closure · 렉시컬 스코프' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "factor를 기억해 val과 곱한 값을 반환하는 runMul(factor, val)을 작성하세요.",
      "providedData": "함수 구조: function runMul(factor, val)\n• factor = 3\n• val = 7",
      "expectedOutput": "예시 1) runMul(3, 7)\n     → 21  (3*7=21)",
      "starterCode": "function runMul(factor, val) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function runMul(factor, val) { const fn = (x) => x * factor; return fn(val); }",
      "grading": {
        "mode": "js_code",
        "functionName": "runMul",
        "testCases": [
          {
            "args": [
              3,
              7
            ],
            "expected": 21,
            "description": "3*7=21"
          }
        ]
      }
    }
  },
  {
    "id": "J3-2",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-algo",
    "sectionTitle": "클로저 · 불변 업데이트 · 문자열/객체 집계",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "배열을 키별로 그룹화하기 (groupBy)",
    "conceptTag": "reduce 그룹화",
    "story": "실무 데이터 가공에서 자주 쓰이는 **`groupBy` 패턴**입니다. 항목들을 카테고리(`it.cat`)별로 묶어 `{ 무기: ['검', '창'], 포션: ['물약'] }` 형태로 분류합니다.\n해당 카테고리 배열이 처음 나오면 빈 배열 `[]`을 만든 뒤, 그 배열 끝에 현재 항목 이름을 추가합니다.",
    "goal": "items([{'cat':..., 'name':...}])를 cat별로 name 배열로 묶은 객체를 반환하는 groupNames(items)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function groupNames(items)\n• items = [{\"cat\":\"weapon\",\"name\":\"검\"},{\"cat\":\"potion\",\"name\":\"물약\"},{\"cat\":\"weapon\",\"name\":\"활\"}]",
    "expectedOutput": "예시 1) groupNames([{\"cat\":\"weapon\",\"name\":\"검\"},{\"cat\":\"potion\",\"name\":\"물약\"},{\"cat\":\"weapon\",\"name\":\"활\"}])\n     → {\"weapon\":[\"검\",\"활\"],\"potion\":[\"물약\"]}  (카테고리별 그룹화)",
    "starterCode": "function groupNames(items) {\n  return items.reduce((acc, it) => {\n    if (!acc[it.cat]) acc[it.cat] = [];\n    // 카테고리 배열 acc[it.cat]의 맨 뒤에 it.name을 추가하는 배열 메서드를 적으세요\n    acc[it.cat].___(it.name);\n    return acc;\n  }, {});\n}\n",
    "solutionCode": "function groupNames(items) {\n  return items.reduce((acc, it) => {\n    if (!acc[it.cat]) acc[it.cat] = [];\n    acc[it.cat].push(it.name);\n    return acc;\n  }, {});\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "groupNames",
      "testCases": [
        {
          "args": [
            [
              {
                "cat": "weapon",
                "name": "검"
              },
              {
                "cat": "potion",
                "name": "물약"
              },
              {
                "cat": "weapon",
                "name": "활"
              }
            ]
          ],
          "expected": {
            "weapon": [
              "검",
              "활"
            ],
            "potion": [
              "물약"
            ]
          },
          "description": "카테고리별 그룹화"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "그룹 배열 초기화 후 원소 추가",
        "body": "`if (!acc[it.cat]) acc[it.cat] = [];`가 이미 배열을 준비해 두었습니다. 이제 그 배열에 새 원소 `it.name`을 밀어 넣는 기본 배열 메서드를 호출하면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "reduce로 그룹화하는 예시",
        "body": "학년별로 학생 이름을 모으는 예시입니다.",
        "codeExample": "const groups = {};\nif (!groups['1반']) groups['1반'] = [];\ngroups['1반'].push('리아');"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "배열 추가 메서드",
        "body": "`acc[it.cat].___(it.name);`의 빈칸에 `push`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "각 카테고리에 대응하는 배열에 `.push(it.name)`으로 이름을 모아 `{ [카테고리]: [이름목록] }` 객체를 완성합니다.",
        "codeExample": "function groupNames(items) {\n  return items.reduce((acc, it) => {\n    if (!acc[it.cat]) acc[it.cat] = [];\n    acc[it.cat].push(it.name);\n    return acc;\n  }, {});\n}"
      }
    ],
    "sourceRef": "JavaScript J3A — reduce 그룹화",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 카테고리별 개수",
      "story": "[변형 실습] 본 문제에서 익힌 'reduce 그룹화' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "cat별 개수를 객체로 반환하는 countByCat(items)를 작성하세요.",
      "providedData": "함수 구조: function countByCat(items)\n• items = [{\"cat\":\"A\"},{\"cat\":\"B\"},{\"cat\":\"A\"}]",
      "expectedOutput": "예시 1) countByCat([{\"cat\":\"A\"},{\"cat\":\"B\"},{\"cat\":\"A\"}])\n     → {\"A\":2,\"B\":1}  (카테고리별 개수)",
      "starterCode": "function countByCat(items) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function countByCat(items) { return items.reduce((a, x) => { a[x.cat] = (a[x.cat] || 0) + 1; return a; }, {}); }",
      "grading": {
        "mode": "js_code",
        "functionName": "countByCat",
        "testCases": [
          {
            "args": [
              [
                {
                  "cat": "A"
                },
                {
                  "cat": "B"
                },
                {
                  "cat": "A"
                }
              ]
            ],
            "expected": {
              "A": 2,
              "B": 1
            },
            "description": "카테고리별 개수"
          }
        ]
      }
    }
  },
  {
    "id": "J3-3",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-algo",
    "sectionTitle": "클로저 · 불변 업데이트 · 문자열/객체 집계",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "중첩 주문 flatMap + filter + reduce 태그별 매출 집계",
    "conceptTag": "flatMap · filter · reduce 파이프라인",
    "story": "주문 1건에 태그가 여러 개(`tags: ['sql', 'js']`) 들어있는 **1:N 중첩 데이터**를 다룰 때는 **`.flatMap()`**이 핵심입니다!\n`.map()`은 배열 안에 배열(`[[...], [...]]`)을 만들지만, `.flatMap()`은 **매핑과 동시에 1단계 평탄화**를 한 번에 처리해 바로 `reduce`로 넘길 수 있게 해 줍니다.",
    "goal": "주문 배열 orders([{ price, tags: [...] }])에서 price >= minPrice인 주문만 필터링해 flatMap으로 태그별 { tag, price }로 펼치고 reduce로 { [tag]: 총매출 } 객체를 반환하는 salesByTag(orders, minPrice)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function salesByTag(orders, minPrice)\n• orders = [{\"price\":100,\"tags\":[\"py\",\"sql\"]},{\"price\":40,\"tags\":[\"py\"]},{\"price\":200,\"tags\":[\"sql\",\"js\"]}]\n• minPrice = 50",
    "expectedOutput": "예시 1) salesByTag([{\"price\":100,\"tags\":[\"py\",\"sql\"]},{\"price\":40,\"tags\":[\"py\"]},{\"price\":200,\"tags\":[\"sql..., 50)\n     → {\"py\":100,\"sql\":300,\"js\":200}  (50 이상 주문 태그별 매출)\n예시 2) salesByTag([{\"price\":30,\"tags\":[\"a\"]}], 50)\n     → {}  (조건 미달 시 빈 객체)",
    "starterCode": "function salesByTag(orders, minPrice) {\n  return orders\n    .filter(o => o.price >= minPrice)\n    // 각 주문을 여러 { tag, price } 객체로 펼치며 1차원 배열로 평탄화하는 메서드를 적으세요\n    .___(o => o.tags.map(tag => ({ tag, price: o.price })))\n    .reduce((acc, { tag, price }) => {\n      acc[tag] = (acc[tag] || 0) + price;\n      return acc;\n    }, {});\n}\n",
    "solutionCode": "function salesByTag(orders, minPrice) {\n  return orders\n    .filter(o => o.price >= minPrice)\n    .flatMap(o => o.tags.map(tag => ({ tag, price: o.price })))\n    .reduce((acc, { tag, price }) => {\n      acc[tag] = (acc[tag] || 0) + price;\n      return acc;\n    }, {});\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "salesByTag",
      "testCases": [
        {
          "args": [
            [
              {
                "price": 100,
                "tags": [
                  "py",
                  "sql"
                ]
              },
              {
                "price": 40,
                "tags": [
                  "py"
                ]
              },
              {
                "price": 200,
                "tags": [
                  "sql",
                  "js"
                ]
              }
            ],
            50
          ],
          "expected": {
            "py": 100,
            "sql": 300,
            "js": 200
          },
          "description": "50 이상 주문 태그별 매출"
        },
        {
          "args": [
            [
              {
                "price": 30,
                "tags": [
                  "a"
                ]
              }
            ],
            50
          ],
          "expected": {},
          "description": "조건 미달 시 빈 객체"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "map() + flat()을 한 번에 처리하는 메서드",
        "body": "콜백 `o => o.tags.map(...)`이 주문 1건당 배열을 돌려줍니다. 만약 일반 `.map()`을 쓰면 2차원 배열이 되어 뒤의 `.reduce((acc, { tag, price }) => ...)`가 깨집니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "flatMap으로 중첩 배열 펼치기",
        "body": "각 게시글의 태그를 하나의 평탄한 목록으로 펼치는 예시입니다.",
        "codeExample": "const posts = [{ tags: ['a', 'b'] }, { tags: ['c'] }];\nposts.flatMap(p => p.tags); // ['a', 'b', 'c']"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대문자 M 주의",
        "body": "`.___(o => ...)`의 빈칸에 `flatMap`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "기준 금액 이상 주문만 `filter`한 뒤 `flatMap`으로 `{ tag, price }` 1차원 스트림으로 펼치고, `reduce`로 태그별 매출을 누적합니다.",
        "codeExample": "function salesByTag(orders, minPrice) {\n  return orders\n    .filter(o => o.price >= minPrice)\n    .flatMap(o => o.tags.map(tag => ({ tag, price: o.price })))\n    .reduce((acc, { tag, price }) => {\n      acc[tag] = (acc[tag] || 0) + price;\n      return acc;\n    }, {});\n}"
      }
    ],
    "sourceRef": "JavaScript J3A — flatMap",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 결제 완료 주문 고유 태그 정렬 추출",
      "story": "[변형 실습] 본 문제에서 익힌 'flatMap · filter · reduce 파이프라인' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "orders([{ paid, tags }])에서 paid === true인 주문의 고유 태그를 오름차순 배열로 반환하는 uniquePaidTags(orders)를 작성하세요.",
      "providedData": "함수 구조: function uniquePaidTags(orders)\n• orders = [{\"paid\":true,\"tags\":[\"sql\",\"py\"]},{\"paid\":false,\"tags\":[\"java\"]},{\"paid\":true,\"tags\":[\"py\",\"js\"]}]",
      "expectedOutput": "예시 1) uniquePaidTags([{\"paid\":true,\"tags\":[\"sql\",\"py\"]},{\"paid\":false,\"tags\":[\"java\"]},{\"paid\":true,\"tags\":[...)\n     → [\"js\",\"py\",\"sql\"]  (결제 완료 고유 태그 정렬)",
      "starterCode": "function uniquePaidTags(orders) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function uniquePaidTags(orders) { return [...new Set(orders.filter(o => o.paid).flatMap(o => o.tags))].sort(); }",
      "grading": {
        "mode": "js_code",
        "functionName": "uniquePaidTags",
        "testCases": [
          {
            "args": [
              [
                {
                  "paid": true,
                  "tags": [
                    "sql",
                    "py"
                  ]
                },
                {
                  "paid": false,
                  "tags": [
                    "java"
                  ]
                },
                {
                  "paid": true,
                  "tags": [
                    "py",
                    "js"
                  ]
                }
              ]
            ],
            "expected": [
              "js",
              "py",
              "sql"
            ],
            "description": "결제 완료 고유 태그 정렬"
          }
        ]
      }
    }
  },
  {
    "id": "J3-4",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-algo",
    "sectionTitle": "클로저 · 불변 업데이트 · 문자열/객체 집계",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "불변 배열 항목 업데이트 (React 패턴)",
    "conceptTag": "Immutable State Update",
    "story": "React 상태 관리의 절대 원칙! 체크박스를 토글할 때 배열 원소를 직접 `t.done = !t.done`으로 바꾸면 화면이 갱신되지 않을 수 있습니다.\n대신 **`todos.map(t => t.id === targetId ? { ...t, done: 반전값 } : t)`**처럼 해당 항목만 새 객체로 교체한 새 배열을 반환합니다.",
    "goal": "todos([{'id':..., 'done':...}])에서 targetId 항목의 done만 반전(!t.done)시킨 새 배열을 반환하는 toggleTodo(todos, targetId)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function toggleTodo(todos, targetId)\n• todos = [{\"id\":1,\"done\":false},{\"id\":2,\"done\":true}]\n• targetId = 1",
    "expectedOutput": "예시 1) toggleTodo([{\"id\":1,\"done\":false},{\"id\":2,\"done\":true}], 1)\n     → [{\"id\":1,\"done\":true},{\"id\":2,\"done\":true}]  (ID 1 토글)",
    "starterCode": "function toggleTodo(todos, targetId) {\n  // 현재 완료 여부(t.done)의 참/거짓을 반대로 뒤집는 표현식을 적으세요\n  return todos.map(t => t.id === targetId ? { ...t, done: ___ } : t);\n}\n",
    "solutionCode": "function toggleTodo(todos, targetId) {\n  return todos.map(t => t.id === targetId ? { ...t, done: !t.done } : t);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "toggleTodo",
      "testCases": [
        {
          "args": [
            [
              {
                "id": 1,
                "done": false
              },
              {
                "id": 2,
                "done": true
              }
            ],
            1
          ],
          "expected": [
            {
              "id": 1,
              "done": true
            },
            {
              "id": 2,
              "done": true
            }
          ],
          "description": "ID 1 토글"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "논리 부정 연산자(!)로 토글하기",
        "body": "`true`를 `false`로, `false`를 `true`로 뒤집을 때는 변수 앞에 느낌표(`!`)를 붙입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "불리언 토글 예시",
        "body": "다크모드 스위치를 반전시키는 예시입니다.",
        "codeExample": "const cfg = { dark: false };\nconst next = { ...cfg, dark: !cfg.dark }; // { dark: true }"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "t.done 반전 식",
        "body": "`done: ___`의 빈칸에 `!t.done`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`t.id === targetId`인 항목만 `{ ...t, done: !t.done }` 새 객체로 치환하고 나머지는 그대로 유지해 불변 업데이트를 완성합니다.",
        "codeExample": "function toggleTodo(todos, targetId) {\n  return todos.map(t => t.id === targetId ? { ...t, done: !t.done } : t);\n}"
      }
    ],
    "sourceRef": "JavaScript J3A — Immutable State Update",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 특정 ID 삭제",
      "story": "[변형 실습] 본 문제에서 익힌 'Immutable State Update' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "targetId를 제외한 새 배열을 반환하는 removeTodo(todos, targetId)를 작성하세요.",
      "providedData": "함수 구조: function removeTodo(todos, targetId)\n• todos = [{\"id\":1},{\"id\":2},{\"id\":3}]\n• targetId = 2",
      "expectedOutput": "예시 1) removeTodo([{\"id\":1},{\"id\":2},{\"id\":3}], 2)\n     → [{\"id\":1},{\"id\":3}]  (ID 2 삭제)",
      "starterCode": "function removeTodo(todos, targetId) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function removeTodo(todos, targetId) { return todos.filter(t => t.id !== targetId); }",
      "grading": {
        "mode": "js_code",
        "functionName": "removeTodo",
        "testCases": [
          {
            "args": [
              [
                {
                  "id": 1
                },
                {
                  "id": 2
                },
                {
                  "id": 3
                }
              ],
              2
            ],
            "expected": [
              {
                "id": 1
              },
              {
                "id": 3
              }
            ],
            "description": "ID 2 삭제"
          }
        ]
      }
    }
  },
  {
    "id": "J3-5",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-algo",
    "sectionTitle": "클로저 · 불변 업데이트 · 문자열/객체 집계",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "J3A 보스: 쿼리 스트링 파서 구현",
    "conceptTag": "URL 쿼리 파싱 · 문자열",
    "story": "J3A 보스전입니다! 웹 주소 뒤의 `'page=2&sort=asc&tag=js'` 같은 **쿼리 스트링**을 객체로 변환하는 파서입니다.\n먼저 `'&'`로 쪼개면 `['page=2', 'sort=asc', ...]` 쌍들이 나오고, 각 쌍을 다시 **키와 값 사이의 구분 기호**로 쪼개 객체에 담습니다.",
    "goal": "'k1=v1&k2=v2' 형태 문자열 qs를 객체로 변환하는 parseQuery(qs)를 작성하세요. (빈 문자열이면 {})\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function parseQuery(qs)\n• qs = \"subject=js&stage=3\"",
    "expectedOutput": "예시 1) parseQuery(\"subject=js&stage=3\")\n     → {\"subject\":\"js\",\"stage\":\"3\"}  (쿼리 파싱)\n예시 2) parseQuery(\"\")\n     → {}  (빈 쿼리)",
    "starterCode": "function parseQuery(qs) {\n  if (!qs) return {};\n  const out = {};\n  for (const pair of qs.split('&')) {\n    // 'key=value' 문자열에서 키와 값을 나누는 구분 문자('=')를 빈칸(___)에 적으세요\n    const [k, v] = pair.split(___);\n    out[k] = v;\n  }\n  return out;\n}\n",
    "solutionCode": "function parseQuery(qs) {\n  if (!qs) return {};\n  const out = {};\n  for (const pair of qs.split('&')) {\n    const [k, v] = pair.split('=');\n    out[k] = v;\n  }\n  return out;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "parseQuery",
      "testCases": [
        {
          "args": [
            "subject=js&stage=3"
          ],
          "expected": {
            "subject": "js",
            "stage": "3"
          },
          "description": "쿼리 파싱"
        },
        {
          "args": [
            ""
          ],
          "expected": {},
          "description": "빈 쿼리"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "이중 split('&') → split('구분자')",
        "body": "1단계로 `qs.split('&')`를 해 `'page=2'`가 `pair`에 들어왔습니다. 이제 `pair`에서 `'page'`와 `'2'`를 가르는 기호로 `split`하면 `[k, v]`로 구조분해됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "키=값 문자열 분리 예시",
        "body": "등호(`=`)를 기준으로 좌우를 분리하는 예시입니다.",
        "codeExample": "const [key, val] = 'theme=dark'.split('=');\n// key === 'theme', val === 'dark'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "따옴표로 감싼 등호 문자",
        "body": "`pair.split(___)`의 빈칸에 `'='`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`pair.split('=')`으로 분리된 키 `k`와 값 `v`를 `out[k] = v`로 담아 `{ page: '2', sort: 'asc' }` 객체를 반환합니다.",
        "codeExample": "function parseQuery(qs) {\n  if (!qs) return {};\n  const out = {};\n  for (const pair of qs.split('&')) {\n    const [k, v] = pair.split('=');\n    out[k] = v;\n  }\n  return out;\n}"
      }
    ],
    "sourceRef": "JavaScript J3A — URL 쿼리 파싱 · 문자열",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 객체를 쿼리 문자열로",
      "story": "[변형 실습] 본 문제에서 익힌 'URL 쿼리 파싱 · 문자열' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "객체를 'k1=v1&k2=v2' 문자열로 변환하는 toQuery(obj)를 작성하세요.",
      "providedData": "함수 구조: function toQuery(obj)\n• obj = {\"a\":1,\"b\":\"hi\"}",
      "expectedOutput": "예시 1) toQuery({\"a\":1,\"b\":\"hi\"})\n     → \"a=1&b=hi\"  (직렬화)",
      "starterCode": "function toQuery(obj) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function toQuery(obj) { return Object.entries(obj).map(([k, v]) => `${k}=${v}`).join('&'); }",
      "grading": {
        "mode": "js_code",
        "functionName": "toQuery",
        "testCases": [
          {
            "args": [
              {
                "a": 1,
                "b": "hi"
              }
            ],
            "expected": "a=1&b=hi",
            "description": "직렬화"
          }
        ]
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "J3A 스크립트 수호자",
      "title": "JavaScript J3A 보스",
      "maxHp": 175,
      "introLine": "URL 쿼리 파싱 · 문자열 함수로 테스트 케이스를 모두 통과해 보아라!",
      "defeatLine": "깔끔한 ES6 코드로구나! 합격이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "J3-6",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-proj",
    "sectionTitle": "JSON 파이프라인 · 실전 알고리즘 & JS 보스",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "JSON 안전 파싱 (try-catch + JSON.parse)",
    "conceptTag": "JSON.parse · 예외 처리",
    "story": "서버나 `localStorage`에서 읽어 온 JSON 문자열이 깨져 있으면 `JSON.parse()`가 **SyntaxError를 던지며 앱 전체가 멈춥니다**.\n그래서 실무에서는 반드시 **`try { JSON.parse(...) } catch { return fallback; }`**으로 감싸 안전하게 기본값으로 복구합니다.",
    "goal": "JSON 문자열 raw를 파싱해 반환하되, 오류 시 fallback 값을 반환하는 safeJsonParse(raw, fallback)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function safeJsonParse(raw, fallback)\n• raw = \"{\\\"hp\\\":100}\"\n• fallback = {}",
    "expectedOutput": "예시 1) safeJsonParse(\"{\\\"hp\\\":100}\", {})\n     → {\"hp\":100}  (정상 JSON)\n예시 2) safeJsonParse(\"{broken\", {\"hp\":0})\n     → {\"hp\":0}  (깨진 JSON 폴백)",
    "starterCode": "function safeJsonParse(raw, fallback) {\n  try {\n    // JSON 문자열 raw를 JavaScript 객체/값으로 변환하는 JSON 메서드를 적으세요\n    return JSON.___(raw);\n  } catch {\n    return fallback;\n  }\n}\n",
    "solutionCode": "function safeJsonParse(raw, fallback) {\n  try {\n    return JSON.parse(raw);\n  } catch {\n    return fallback;\n  }\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "safeJsonParse",
      "testCases": [
        {
          "args": [
            "{\"hp\":100}",
            {}
          ],
          "expected": {
            "hp": 100
          },
          "description": "정상 JSON"
        },
        {
          "args": [
            "{broken",
            {
              "hp": 0
            }
          ],
          "expected": {
            "hp": 0
          },
          "description": "깨진 JSON 폴백"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "JSON.stringify vs JSON.parse",
        "body": "`JSON.stringify(객체)`는 객체를 문자열로, 반대로 문자열을 JS 객체로 해석(파싱)하는 메서드는 다른 이름입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "안전한 JSON 파싱 예시",
        "body": "정상 JSON이면 객체로, 깨진 문자열이면 catch로 빠지는 예시입니다.",
        "codeExample": "JSON.parse('{\"hp\":100}'); // { hp: 100 }\n// JSON.parse('{깨짐') → SyntaxError 발생 → catch 실행"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "JSON 파싱 메서드 이름",
        "body": "`JSON.___(raw)`의 빈칸에 `parse`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "유효한 JSON이면 `JSON.parse(raw)` 결과를 반환하고, 문법이 잘못된 문자열이면 `catch` 블록이 `fallback`을 안전하게 돌려줍니다.",
        "codeExample": "function safeJsonParse(raw, fallback) {\n  try {\n    return JSON.parse(raw);\n  } catch {\n    return fallback;\n  }\n}"
      }
    ],
    "sourceRef": "JavaScript J3B — JSON.parse · 예외 처리",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 깊은 복사(Deep Clone)",
      "story": "[변형 실습] 본 문제에서 익힌 'JSON.parse · 예외 처리' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "JSON 직렬화/역직렬화로 객체를 깊은 복사하는 deepClone(obj)를 작성하세요.",
      "providedData": "함수 구조: function deepClone(obj)\n• obj = {\"a\":{\"b\":1}}",
      "expectedOutput": "예시 1) deepClone({\"a\":{\"b\":1}})\n     → {\"a\":{\"b\":1}}  (깊은 복사)",
      "starterCode": "function deepClone(obj) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }",
      "grading": {
        "mode": "js_code",
        "functionName": "deepClone",
        "testCases": [
          {
            "args": [
              {
                "a": {
                  "b": 1
                }
              }
            ],
            "expected": {
              "a": {
                "b": 1
              }
            },
            "description": "깊은 복사"
          }
        ]
      }
    }
  },
  {
    "id": "J3-7",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-proj",
    "sectionTitle": "JSON 파이프라인 · 실전 알고리즘 & JS 보스",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "배열 청크 분할 (chunk)",
    "conceptTag": "slice · 페이지네이션",
    "story": "긴 목록을 페이지당 `size`개씩 묶음(청크) 배열로 나누는 **페이지네이션 유틸 `chunkArray`**입니다.\n`for (let i = 0; i < arr.length; i += size)`로 시작 인덱스 `i`를 `size`씩 건너뛰며 `arr.slice(시작, 끝)`으로 잘라 담습니다.",
    "goal": "배열 arr을 크기 size의 하위 배열들로 나눈 2차원 배열을 반환하는 chunkArray(arr, size)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function chunkArray(arr, size)\n• arr = [1,2,3,4,5]\n• size = 2",
    "expectedOutput": "예시 1) chunkArray([1,2,3,4,5], 2)\n     → [[1,2],[3,4],[5]]  (2개씩 분할)\n예시 2) chunkArray([1,2,3], 3)\n     → [[1,2,3]]  (딱 떨어짐)",
    "starterCode": "function chunkArray(arr, size) {\n  const res = [];\n  for (let i = 0; i < arr.length; i += size) {\n    // 시작 인덱스 i부터 size개 원소를 자르기 위한 slice의 '끝 인덱스'를 적으세요\n    res.push(arr.slice(i, ___));\n  }\n  return res;\n}\n",
    "solutionCode": "function chunkArray(arr, size) {\n  const res = [];\n  for (let i = 0; i < arr.length; i += size) {\n    res.push(arr.slice(i, i + size));\n  }\n  return res;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "chunkArray",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3,
              4,
              5
            ],
            2
          ],
          "expected": [
            [
              1,
              2
            ],
            [
              3,
              4
            ],
            [
              5
            ]
          ],
          "description": "2개씩 분할"
        },
        {
          "args": [
            [
              1,
              2,
              3
            ],
            3
          ],
          "expected": [
            [
              1,
              2,
              3
            ]
          ],
          "description": "딱 떨어짐"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "arr.slice(start, end)의 범위 규칙",
        "body": "`slice(start, end)`는 `start`부터 `end - 1`까지 총 `end - start`개를 잘라냅니다. `size`개씩 자르려면 끝 인덱스가 `i`보다 얼마나 커야 할까요?"
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "slice로 2개씩 묶어 자르기",
        "body": "끝 인덱스가 배열 길이를 넘어도 `slice`는 안전하게 끝까지만 잘라 줍니다.",
        "codeExample": "const a = [1, 2, 3, 4, 5];\na.slice(0, 0 + 2); // [1, 2]\na.slice(2, 2 + 2); // [3, 4]\na.slice(4, 4 + 2); // [5]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "끝 인덱스 계산식",
        "body": "`arr.slice(i, ___)`의 빈칸에 `i + size`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`arr.slice(i, i + size)`가 `i`를 `size`씩 늘려가며 정확히 `size`개 단위 청크 배열들을 생성합니다.",
        "codeExample": "function chunkArray(arr, size) {\n  const res = [];\n  for (let i = 0; i < arr.length; i += size) {\n    res.push(arr.slice(i, i + size));\n  }\n  return res;\n}"
      }
    ],
    "sourceRef": "JavaScript J3B — slice · 페이지네이션",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 페이지 슬라이스",
      "story": "[변형 실습] 본 문제에서 익힌 'slice · 페이지네이션' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "1-based page와 pageSize로 해당 페이지 항목을 반환하는 paginate(arr, page, size)를 작성하세요.",
      "providedData": "함수 구조: function paginate(arr, page, size)\n• arr = [10,20,30,40,50]\n• page = 2\n• size = 2",
      "expectedOutput": "예시 1) paginate([10,20,30,40,50], 2, 2)\n     → [30,40]  (2페이지)",
      "starterCode": "function paginate(arr, page, size) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function paginate(arr, page, size) { const s = (page - 1) * size; return arr.slice(s, s + size); }",
      "grading": {
        "mode": "js_code",
        "functionName": "paginate",
        "testCases": [
          {
            "args": [
              [
                10,
                20,
                30,
                40,
                50
              ],
              2,
              2
            ],
            "expected": [
              30,
              40
            ],
            "description": "2페이지"
          }
        ]
      }
    }
  },
  {
    "id": "J3-8",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-proj",
    "sectionTitle": "JSON 파이프라인 · 실전 알고리즘 & JS 보스",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "Map 빈도 집계 + 동률 사전순 상위 K개 빈출 문자",
    "conceptTag": "Map 빈도 · 다중 기준 정렬 Top-K",
    "story": "텍스트 분석의 핵심인 **빈도 집계 + 동률 사전순 Top-K 추출** 문제입니다.\n`[...freq.entries()]`의 각 원소는 `[문자, 빈도]` 쌍입니다. `b[1] - a[1]`로 빈도가 높은 문자를 먼저 세우고, 빈도가 같을 때(`0`)는 **`||` 뒤에서 문자(`a[0]`, `b[0]`)를 사전순 비교**합니다.",
    "goal": "문자열 str(공백 무시)에서 가장 자주 등장한 상위 k개 문자 배열(빈도 내림차순, 동률 시 사전 오름차순)을 반환하는 topKChars(str, k)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function topKChars(str, k)\n• str = \"b a c a b a\"\n• k = 2",
    "expectedOutput": "예시 1) topKChars(\"b a c a b a\", 2)\n     → [\"a\",\"b\"]  (a(3), b(2) 상위 2개)\n예시 2) topKChars(\"cbabca\", 2)\n     → [\"a\",\"b\"]  (a,b,c 모두 2회 동률 -> 사전순 a, b)",
    "starterCode": "function topKChars(str, k) {\n  const freq = new Map();\n  for (const ch of str) {\n    if (ch === ' ') continue;\n    freq.set(ch, (freq.get(ch) || 0) + 1);\n  }\n  return [...freq.entries()]\n    // 빈도가 동률일 때 문자(a[0], b[0])를 알파벳 사전순으로 비교하는 식을 적으세요\n    .sort((a, b) => (b[1] - a[1]) || ___)\n    .slice(0, k)\n    .map(([ch]) => ch);\n}\n",
    "solutionCode": "function topKChars(str, k) {\n  const freq = new Map();\n  for (const ch of str) {\n    if (ch === ' ') continue;\n    freq.set(ch, (freq.get(ch) || 0) + 1);\n  }\n  return [...freq.entries()]\n    .sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0]))\n    .slice(0, k)\n    .map(([ch]) => ch);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "topKChars",
      "testCases": [
        {
          "args": [
            "b a c a b a",
            2
          ],
          "expected": [
            "a",
            "b"
          ],
          "description": "a(3), b(2) 상위 2개"
        },
        {
          "args": [
            "cbabca",
            2
          ],
          "expected": [
            "a",
            "b"
          ],
          "description": "a,b,c 모두 2회 동률 -> 사전순 a, b"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "2차원 쌍 [문자, 빈도]의 인덱스",
        "body": "배열 `a`는 `[문자, 빈도]`이므로 빈도는 `a[1]`, 문자는 `a[0]`입니다. 빈도가 같아 `b[1] - a[1]`이 0이면, `a[0]`과 `b[0]`을 문자열 오름차순으로 비교해야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "값 내림차순 + 키 오름차순 정렬 예시",
        "body": "엔트리 `[key, count]` 배열 정렬 패턴입니다.",
        "codeExample": "const entries = [['c', 2], ['a', 2], ['b', 3]];\nentries.sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0]));\n// [['b', 3], ['a', 2], ['c', 2]]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "키 사전순 비교식",
        "body": "빈칸에 `a[0].localeCompare(b[0])`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "빈도 내림차순 우선, 동률 시 `a[0].localeCompare(b[0])`으로 사전순 정렬한 뒤 상위 `k`개 문자만 추출합니다.",
        "codeExample": "function topKChars(str, k) {\n  const freq = new Map();\n  for (const ch of str) {\n    if (ch === ' ') continue;\n    freq.set(ch, (freq.get(ch) || 0) + 1);\n  }\n  return [...freq.entries()]\n    .sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0]))\n    .slice(0, k)\n    .map(([ch]) => ch);\n}"
      }
    ],
    "sourceRef": "JavaScript J3B — new Map()",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 최다 빈출 소문자 단어 추출",
      "story": "[변형 실습] 본 문제에서 익힌 'Map 빈도 · 다중 기준 정렬 Top-K' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "공백 구분 문자열 text에서 가장 빈도가 높은 소문자 단어(동률 시 사전순 앞선 단어)를 반환하는 mostFrequentWord(text)를 작성하세요.",
      "providedData": "함수 구조: function mostFrequentWord(text)\n• text = \"SQL py sql Py JS\"",
      "expectedOutput": "예시 1) mostFrequentWord(\"SQL py sql Py JS\")\n     → \"py\"  (py·sql 동률 2회 -> 사전순 py)",
      "starterCode": "function mostFrequentWord(text) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function mostFrequentWord(text) { const m = new Map(); for (const w of text.toLowerCase().trim().split(/\\s+/)) m.set(w, (m.get(w) || 0) + 1); return [...m.entries()].sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0]))[0][0]; }",
      "grading": {
        "mode": "js_code",
        "functionName": "mostFrequentWord",
        "testCases": [
          {
            "args": [
              "SQL py sql Py JS"
            ],
            "expected": "py",
            "description": "py·sql 동률 2회 -> 사전순 py"
          }
        ]
      }
    }
  },
  {
    "id": "J3-9",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-proj",
    "sectionTitle": "JSON 파이프라인 · 실전 알고리즘 & JS 보스",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "괄호 유효성 검사기 (스택)",
    "conceptTag": "Stack · 괄호 매칭",
    "story": "코딩 테스트 대표 문제인 **스택(Stack) 괄호 짝 검사기**입니다!\n여는 괄호 `(`, `{`, `[`는 스택 `st`에 쌓고(`push`), 닫는 괄호 `ch`를 만나면 스택 맨 위에서 꺼낸(`st.pop()`) 여는 괄호가 `pairs`에 정의된 **짝 여는 괄호**와 일치하는지 비교합니다.",
    "goal": "'()', '{}', '[]'로 이루어진 문자열 s가 올바른 괄호열이면 true, 아니면 false를 반환하는 isValidBrackets(s)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function isValidBrackets(s)\n• s = \"({[]})\"",
    "expectedOutput": "예시 1) isValidBrackets(\"({[]})\")\n     → true  (올바른 중첩)\n예시 2) isValidBrackets(\"([)]\")\n     → false  (교차 오류)\n예시 3) isValidBrackets(\"(\")\n     → false  (미닫힘)",
    "starterCode": "function isValidBrackets(s) {\n  const st = [];\n  const pairs = { ')': '(', '}': '{', ']': '[' };\n  for (const ch of s) {\n    if (ch in pairs) {\n      // 닫는 괄호 ch와 짝이 되어야 할 여는 괄호를 pairs 객체에서 꺼내는 식을 적으세요\n      if (st.pop() !== ___) return false;\n    } else st.push(ch);\n  }\n  return st.length === 0;\n}\n",
    "solutionCode": "function isValidBrackets(s) {\n  const st = [];\n  const pairs = { ')': '(', '}': '{', ']': '[' };\n  for (const ch of s) {\n    if (ch in pairs) {\n      if (st.pop() !== pairs[ch]) return false;\n    } else st.push(ch);\n  }\n  return st.length === 0;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "isValidBrackets",
      "testCases": [
        {
          "args": [
            "({[]})"
          ],
          "expected": true,
          "description": "올바른 중첩"
        },
        {
          "args": [
            "([)]"
          ],
          "expected": false,
          "description": "교차 오류"
        },
        {
          "args": [
            "("
          ],
          "expected": false,
          "description": "미닫힘"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "pairs 객체의 키와 값 구조",
        "body": "`const pairs = { ')': '(', '}': '{', ']': '[' };`에서 닫는 괄호 `ch`를 키로 조회하면 짝이 되는 여는 괄호가 나옵니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "짝 테이블 조회 예시",
        "body": "스택에서 꺼낸 문자가 짝과 다르면 즉시 실패를 반환합니다.",
        "codeExample": "const pairs = { ')': '(', ']': '[' };\nconst ch = ')';\npairs[ch]; // '(' (기대하는 여는 괄호)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대괄호 동적 키 조회",
        "body": "`if (st.pop() !== ___) return false;`의 빈칸에 `pairs[ch]`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "닫는 괄호마다 직전 여는 괄호가 `pairs[ch]`와 같은지 확인하고, 끝났을 때 스택이 비어 있으면(`st.length === 0`) 올바른 괄호입니다.",
        "codeExample": "function isValidBrackets(s) {\n  const st = [];\n  const pairs = { ')': '(', '}': '{', ']': '[' };\n  for (const ch of s) {\n    if (ch in pairs) {\n      if (st.pop() !== pairs[ch]) return false;\n    } else st.push(ch);\n  }\n  return st.length === 0;\n}"
      }
    ],
    "sourceRef": "JavaScript J3B — Stack · 괄호 매칭",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 중복 인접 문자 제거",
      "story": "[변형 실습] 본 문제에서 익힌 'Stack · 괄호 매칭' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "같은 인접 문자를 제거한 결과를 반환하는 removeDupAdj(s)를 작성하세요.",
      "providedData": "함수 구조: function removeDupAdj(s)\n• s = \"abbaca\"",
      "expectedOutput": "예시 1) removeDupAdj(\"abbaca\")\n     → \"ca\"  (인접 중복 제거)",
      "starterCode": "function removeDupAdj(s) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function removeDupAdj(s) { const st = []; for (const c of s) { if (st.at(-1) === c) st.pop(); else st.push(c); } return st.join(''); }",
      "grading": {
        "mode": "js_code",
        "functionName": "removeDupAdj",
        "testCases": [
          {
            "args": [
              "abbaca"
            ],
            "expected": "ca",
            "description": "인접 중복 제거"
          }
        ]
      }
    }
  },
  {
    "id": "J3-10",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-proj",
    "sectionTitle": "JSON 파이프라인 · 실전 알고리즘 & JS 보스",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "J3B 보스: 상점 검색·필터·정렬·집계 엔진",
    "conceptTag": "ES6 실전 엔진 종합",
    "story": "J3B 보스전입니다! 실제 쇼핑몰 검색창처럼 ① 대소문자 무시 검색 + 최대 가격 필터링 → ② **가격 오름차순(싼 것부터) 정렬** → ③ 총액·개수·이름 목록 요약까지 한 번에 처리하는 검색 엔진입니다.",
    "goal": "items([{'name':..., 'rarity':..., 'price':...}]), query(부분일치, 대소문자 무시), maxPrice를 받아 조건 일치 항목을 price 오름차순 정렬 후 { count, totalPrice, names }를 반환하는 searchShop(items, query, maxPrice)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function searchShop(items, query, maxPrice)\n• items = [{\"name\":\"Fire Sword\",\"rarity\":\"epic\",\"price\":300},{\"name\":\"Ice Sword\",\"rarity\":\"rare\",\"price\":150},{\"name\":\"Potion\",\"rarity\":\"common\",\"price\":50}]\n• query = \"sword\"\n• maxPrice = 350",
    "expectedOutput": "예시 1) searchShop([{\"name\":\"Fire Sword\",\"rarity\":\"epic\",\"price\":300},{\"name\":\"Ice Sword\",\"rarity\":\"rare\",..., \"sword\", 350)\n     → {\"count\":2,\"totalPrice\":450,\"names\":[\"Ice Sword\",\"Fire Sword\"]}  (Sword 검색 + 가격 오름차순)",
    "starterCode": "function searchShop(items, query, maxPrice) {\n  const q = query.toLowerCase();\n  const matched = items\n    .filter(it => it.name.toLowerCase().includes(q) && it.price <= maxPrice)\n    // 상품 객체 a, b를 가격(price)이 낮은 순(오름차순)으로 정렬하는 비교식을 적으세요\n    .sort((a, b) => ___);\n  const totalPrice = matched.reduce((s, it) => s + it.price, 0);\n  return { count: matched.length, totalPrice, names: matched.map(it => it.name) };\n}\n",
    "solutionCode": "function searchShop(items, query, maxPrice) {\n  const q = query.toLowerCase();\n  const matched = items\n    .filter(it => it.name.toLowerCase().includes(q) && it.price <= maxPrice)\n    .sort((a, b) => a.price - b.price);\n  const totalPrice = matched.reduce((s, it) => s + it.price, 0);\n  return { count: matched.length, totalPrice, names: matched.map(it => it.name) };\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "searchShop",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "Fire Sword",
                "rarity": "epic",
                "price": 300
              },
              {
                "name": "Ice Sword",
                "rarity": "rare",
                "price": 150
              },
              {
                "name": "Potion",
                "rarity": "common",
                "price": 50
              }
            ],
            "sword",
            350
          ],
          "expected": {
            "count": 2,
            "totalPrice": 450,
            "names": [
              "Ice Sword",
              "Fire Sword"
            ]
          },
          "description": "Sword 검색 + 가격 오름차순"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "객체 배열의 숫자 속성 오름차순 정렬",
        "body": "단순 숫자 정렬이 `a - b`였다면, 객체 `{ name, price }`의 가격 기준 오름차순은 각 객체의 `.price` 속성을 빼면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "객체 숫자 속성 정렬 예시",
        "body": "레벨이 낮은 순서대로 정렬하는 예시입니다.",
        "codeExample": "const units = [{ lv: 10 }, { lv: 3 }, { lv: 7 }];\nunits.sort((a, b) => a.lv - b.lv); // lv 3 → 7 → 10"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "가격 오름차순 비교식",
        "body": "`.sort((a, b) => ___)`의 빈칸에 `a.price - b.price`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "필터링된 상품들을 `a.price - b.price`로 저렴한 순으로 정렬한 뒤 개수, 가격 합계, 이름 배열을 묶어 반환합니다.",
        "codeExample": "function searchShop(items, query, maxPrice) {\n  const q = query.toLowerCase();\n  const matched = items\n    .filter(it => it.name.toLowerCase().includes(q) && it.price <= maxPrice)\n    .sort((a, b) => a.price - b.price);\n  const totalPrice = matched.reduce((s, it) => s + it.price, 0);\n  return { count: matched.length, totalPrice, names: matched.map(it => it.name) };\n}"
      }
    ],
    "sourceRef": "JavaScript J3B — ES6 실전 엔진 종합",
    "verified": true,
    "baseXp": 175,
    "baseCoins": 175,
    "variant": {
      "titleSuffix": "변형: 등급별 평균 가격",
      "story": "[변형 실습] 본 문제에서 익힌 'ES6 실전 엔진 종합' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "특정 rarity의 평균 가격(정수 반올림)을 반환하는 avgByRarity(items, r)를 작성하세요.",
      "providedData": "함수 구조: function avgByRarity(items, r)\n• items = [{\"rarity\":\"rare\",\"price\":100},{\"rarity\":\"rare\",\"price\":200},{\"rarity\":\"epic\",\"price\":500}]\n• r = \"rare\"",
      "expectedOutput": "예시 1) avgByRarity([{\"rarity\":\"rare\",\"price\":100},{\"rarity\":\"rare\",\"price\":200},{\"rarity\":\"epic\",\"price\":5..., \"rare\")\n     → 150  (rare 평균 150)",
      "starterCode": "function avgByRarity(items, r) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function avgByRarity(items, r) { const f = items.filter(i => i.rarity === r); return f.length ? Math.round(f.reduce((s, i) => s + i.price, 0) / f.length) : 0; }",
      "grading": {
        "mode": "js_code",
        "functionName": "avgByRarity",
        "testCases": [
          {
            "args": [
              [
                {
                  "rarity": "rare",
                  "price": 100
                },
                {
                  "rarity": "rare",
                  "price": 200
                },
                {
                  "rarity": "epic",
                  "price": 500
                }
              ],
              "rare"
            ],
            "expected": 150,
            "description": "rare 평균 150"
          }
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "비동기 크라켄 V8",
      "title": "JavaScript J3B 보스",
      "maxHp": 290,
      "introLine": "ES6 실전 엔진 종합 함수로 테스트 케이스를 모두 통과해 보아라!",
      "defeatLine": "깔끔한 ES6 코드로구나! 합격이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "J3-11",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-cls",
    "sectionTitle": "ES6 클래스 (class · extends · get/set · static · #private)",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "ES6 클래스와 메서드 (class · constructor)",
    "conceptTag": "class · this",
    "story": "ES6 **`class`** 문법으로 캐릭터 상태(`this.hp`)와 행동(`takeDamage(d)`)을 하나의 설계도로 묶어 봅시다.\n`Math.max(0, 새체력)` 패턴을 쓰면 데미지가 현재 체력보다 커도 체력이 음수로 내려가지 않고 깔끔하게 `0`에서 멈춥니다.",
    "goal": "Hero(hp) 클래스를 만들어 takeDamage(d)(0 미만 방지) 후 남은 hp를 반환하는 simHero(hp, dmg)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function simHero(hp, dmg)\n• hp = 100\n• dmg = 35",
    "expectedOutput": "예시 1) simHero(100, 35)\n     → 65  (100-35=65)\n예시 2) simHero(20, 50)\n     → 0  (0 하한)",
    "starterCode": "function simHero(hp, dmg) {\n  class Hero {\n    constructor(hp) { this.hp = hp; }\n    // 현재 체력(this.hp)에서 뺄 피해량 매개변수 이름을 빈칸(___)에 적으세요\n    takeDamage(d) { this.hp = Math.max(0, this.hp - ___); }\n  }\n  const h = new Hero(hp);\n  h.takeDamage(dmg);\n  return h.hp;\n}\n",
    "solutionCode": "function simHero(hp, dmg) {\n  class Hero {\n    constructor(hp) { this.hp = hp; }\n    takeDamage(d) { this.hp = Math.max(0, this.hp - d); }\n  }\n  const h = new Hero(hp);\n  h.takeDamage(dmg);\n  return h.hp;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "simHero",
      "testCases": [
        {
          "args": [
            100,
            35
          ],
          "expected": 65,
          "description": "100-35=65"
        },
        {
          "args": [
            20,
            50
          ],
          "expected": 0,
          "description": "0 하한"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "메서드 매개변수와 this.hp",
        "body": "`takeDamage(d)` 메서드는 피해량을 `d`라는 매개변수로 전달받습니다. `this.hp`에서 이 피해량을 뺀 값과 `0` 중 큰 값을 선택하면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "클래스 상태 감소 + 0 하한 방어",
        "body": "마나를 소비할 때 0 아래로 떨어지지 않게 막는 예시입니다.",
        "codeExample": "class Mage {\n  constructor(mp) { this.mp = mp; }\n  spend(cost) { this.mp = Math.max(0, this.mp - cost); }\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "매개변수 이름 확인",
        "body": "`takeDamage(d)`의 매개변수 이름이 `d`이므로 빈칸에 `d`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`Math.max(0, this.hp - d)` 덕분에 100-35=65, 20-50은 음수 대신 0으로 안전하게 클램핑됩니다.",
        "codeExample": "function simHero(hp, dmg) {\n  class Hero {\n    constructor(hp) { this.hp = hp; }\n    takeDamage(d) { this.hp = Math.max(0, this.hp - d); }\n  }\n  const h = new Hero(hp);\n  h.takeDamage(dmg);\n  return h.hp;\n}"
      }
    ],
    "sourceRef": "JavaScript J3C — class · this",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 회복 메서드(maxHp 상한)",
      "story": "[변형 실습] 본 문제에서 익힌 'class · this' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "heal(amt)로 maxHp를 넘지 않게 회복한 hp를 반환하는 simHeal(hp, maxHp, amt)을 작성하세요.",
      "providedData": "함수 구조: function simHeal(hp, maxHp, amt)\n• hp = 80\n• maxHp = 100\n• amt = 40",
      "expectedOutput": "예시 1) simHeal(80, 100, 40)\n     → 100  (100 상한)",
      "starterCode": "function simHeal(hp, maxHp, amt) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function simHeal(hp, maxHp, amt) { class H { constructor(h,m){this.h=h;this.m=m;} heal(a){this.h=Math.min(this.m,this.h+a);} } const x=new H(hp,maxHp); x.heal(amt); return x.h; }",
      "grading": {
        "mode": "js_code",
        "functionName": "simHeal",
        "testCases": [
          {
            "args": [
              80,
              100,
              40
            ],
            "expected": 100,
            "description": "100 상한"
          }
        ]
      }
    }
  },
  {
    "id": "J3-12",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-cls",
    "sectionTitle": "ES6 클래스 (class · extends · get/set · static · #private)",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "클래스 상속 (extends · super)",
    "conceptTag": "extends · super()",
    "story": "객체지향의 핵심인 **클래스 상속**입니다! 부모 클래스(`Unit`)의 속성과 메서드를 자식 클래스(`Mage`)가 물려받을 때는 **`class 자식 extends 부모`** 키워드를 사용하고, 자식 생성자에서 `super(...)`로 부모 생성자를 호출합니다.",
    "goal": "Unit(atk)을 상속(extends)한 Mage(atk, bonus)가 super(atk) 호출 후 power()=atk+bonus를 반환하도록 runMage(atk, bonus)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runMage(atk, bonus)\n• atk = 30\n• bonus = 15",
    "expectedOutput": "예시 1) runMage(30, 15)\n     → 45  (30+15=45)",
    "starterCode": "function runMage(atk, bonus) {\n  class Unit { constructor(atk) { this.atk = atk; } power() { return this.atk; } }\n  // Mage 클래스가 Unit 클래스를 상속받도록 하는 키워드를 빈칸(___)에 적으세요\n  class Mage ___ Unit {\n    constructor(atk, bonus) { super(atk); this.bonus = bonus; }\n    power() { return super.power() + this.bonus; }\n  }\n  return new Mage(atk, bonus).power();\n}\n",
    "solutionCode": "function runMage(atk, bonus) {\n  class Unit { constructor(atk) { this.atk = atk; } power() { return this.atk; } }\n  class Mage extends Unit {\n    constructor(atk, bonus) { super(atk); this.bonus = bonus; }\n    power() { return super.power() + this.bonus; }\n  }\n  return new Mage(atk, bonus).power();\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runMage",
      "testCases": [
        {
          "args": [
            30,
            15
          ],
          "expected": 45,
          "description": "30+15=45"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "JavaScript 클래스 상속 문법",
        "body": "자식 클래스 안에서 이미 `super(atk)`와 `super.power()`를 사용하고 있습니다. 부모 `Unit`을 확장(상속)한다는 영어 예약어가 `Mage`와 `Unit` 사이에 들어가야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "extends와 super() 사용 예시",
        "body": "Animal 클래스를 상속받는 Dog 클래스 예시입니다.",
        "codeExample": "class Animal { constructor(name) { this.name = name; } }\nclass Dog extends Animal {\n  constructor(name) { super(name); }\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "상속 예약어 철자",
        "body": "끝에 `s`가 붙는 `extends`를 빈칸에 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`class Mage extends Unit`으로 상속 관계가 맺어져 `super(atk)`와 `super.power() + this.bonus`가 정상 동작합니다.",
        "codeExample": "function runMage(atk, bonus) {\n  class Unit { constructor(atk) { this.atk = atk; } power() { return this.atk; } }\n  class Mage extends Unit {\n    constructor(atk, bonus) { super(atk); this.bonus = bonus; }\n    power() { return super.power() + this.bonus; }\n  }\n  return new Mage(atk, bonus).power();\n}"
      }
    ],
    "sourceRef": "JavaScript J3C — extends · super()",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 정적 팩토리 메서드 (static)",
      "story": "[변형 실습] 본 문제에서 익힌 'extends · super()' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "static create(x)로 인스턴스를 생성해 반환하는 runStatic(x)를 작성하세요.",
      "providedData": "함수 구조: function runStatic(x)\n• x = 7",
      "expectedOutput": "예시 1) runStatic(7)\n     → 14  (static 팩토리)",
      "starterCode": "function runStatic(x) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function runStatic(x) { class Box { constructor(v){this.v=v;} static create(v){return new Box(v*2);} } return Box.create(x).v; }",
      "grading": {
        "mode": "js_code",
        "functionName": "runStatic",
        "testCases": [
          {
            "args": [
              7
            ],
            "expected": 14,
            "description": "static 팩토리"
          }
        ]
      }
    }
  },
  {
    "id": "J3-13",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-cls",
    "sectionTitle": "ES6 클래스 (class · extends · get/set · static · #private)",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "getter 접근자 (get)와 프라이빗 필드 (#balance)",
    "conceptTag": "Private Field (#) · get",
    "story": "ES2022부터 JavaScript 클래스는 필드 이름 앞에 `#`을 붙여 외부에서 함부로 건드릴 수 없는 **프라이빗 필드(`#coins`)**를 지원합니다.\n그리고 메서드 앞에 **`get`** 키워드를 붙이면 `w.balance()`처럼 괄호를 쓰지 않고 `w.balance`처럼 **일반 속성처럼 읽기 전용으로 조회**할 수 있습니다!",
    "goal": "#coins 프라이빗 필드를 가진 Wallet에서 입금(양수만 허용) 후 balance getter를 반환하는 simWallet(init, add)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function simWallet(init, add)\n• init = 100\n• add = 50",
    "expectedOutput": "예시 1) simWallet(100, 50)\n     → 150  (+50 입금)\n예시 2) simWallet(100, -20)\n     → 100  (음수 무시)",
    "starterCode": "function simWallet(init, add) {\n  class Wallet {\n    #coins;\n    constructor(c) { this.#coins = c; }\n    deposit(a) { if (a > 0) this.#coins += a; }\n    // w.balance처럼 괄호 없이 속성으로 읽을 수 있게 하는 getter 키워드를 적으세요\n    ___ balance() { return this.#coins; }\n  }\n  const w = new Wallet(init); w.deposit(add); return w.balance;\n}\n",
    "solutionCode": "function simWallet(init, add) {\n  class Wallet {\n    #coins;\n    constructor(c) { this.#coins = c; }\n    deposit(a) { if (a > 0) this.#coins += a; }\n    get balance() { return this.#coins; }\n  }\n  const w = new Wallet(init); w.deposit(add); return w.balance;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "simWallet",
      "testCases": [
        {
          "args": [
            100,
            50
          ],
          "expected": 150,
          "description": "+50 입금"
        },
        {
          "args": [
            100,
            -20
          ],
          "expected": 100,
          "description": "음수 무시"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "getter 접근자의 특징",
        "body": "마지막 줄에서 `return w.balance;`처럼 괄호 `()` 없이 읽고 있습니다. 메서드를 읽기 전용 속성으로 노출하는 3글자 키워드를 앞에 붙여야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "프라이빗 필드 + getter 예시",
        "body": "원의 반지름으로 넓이를 계산하는 getter 예시입니다.",
        "codeExample": "class Circle {\n  #r;\n  constructor(r) { this.#r = r; }\n  get diameter() { return this.#r * 2; }\n}\nnew Circle(5).diameter; // 10"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "getter 키워드",
        "body": "`___ balance()`의 빈칸에 `get`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`get balance()` 덕분에 외부에서는 `w.#coins`에 직접 접근할 수 없지만 `w.balance`로 안전하게 잔액을 읽을 수 있습니다.",
        "codeExample": "function simWallet(init, add) {\n  class Wallet {\n    #coins;\n    constructor(c) { this.#coins = c; }\n    deposit(a) { if (a > 0) this.#coins += a; }\n    get balance() { return this.#coins; }\n  }\n  const w = new Wallet(init); w.deposit(add); return w.balance;\n}"
      }
    ],
    "sourceRef": "JavaScript J3C — Private Field (#) · get",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: setter 음수 방어",
      "story": "[변형 실습] 본 문제에서 익힌 'Private Field (#) · get' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "set hp(v)로 0 미만이면 0으로 저장하는 simSetter(v)를 작성하세요.",
      "providedData": "함수 구조: function simSetter(v)\n• v = -5",
      "expectedOutput": "예시 1) simSetter(-5)\n     → 0  (0 방어)\n예시 2) simSetter(42)\n     → 42  (42 저장)",
      "starterCode": "function simSetter(v) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function simSetter(v) { class C { #h=0; set hp(x){this.#h=Math.max(0,x);} get hp(){return this.#h;} } const c=new C(); c.hp=v; return c.hp; }",
      "grading": {
        "mode": "js_code",
        "functionName": "simSetter",
        "testCases": [
          {
            "args": [
              -5
            ],
            "expected": 0,
            "description": "0 방어"
          },
          {
            "args": [
              42
            ],
            "expected": 42,
            "description": "42 저장"
          }
        ]
      }
    }
  },
  {
    "id": "J3-14",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-cls",
    "sectionTitle": "ES6 클래스 (class · extends · get/set · static · #private)",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "배열 커스텀 스택 클래스 구현",
    "conceptTag": "Stack Class (push/pop/peek)",
    "story": "**스택(Stack)**은 접시를 쌓는 것처럼 **가장 나중에 넣은 데이터가 가장 먼저 나오는(LIFO)** 자료구조입니다.\nJavaScript 배열에서는 맨 뒤에 넣기가 `.push(x)`, 맨 뒤에서 꺼내기가 **`.pop()`**으로 스택을 그대로 구현할 수 있습니다.",
    "goal": "명령 배열 ops(['push:3', 'push:5', 'pop'])를 실행한 뒤 최종 스택 배열을 반환하는 runStackOps(ops)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runStackOps(ops)\n• ops = [\"push:1\",\"push:2\",\"pop\",\"push:3\"]",
    "expectedOutput": "예시 1) runStackOps([\"push:1\",\"push:2\",\"pop\",\"push:3\"])\n     → [1,3]  (스택 시뮬레이션)",
    "starterCode": "function runStackOps(ops) {\n  const st = [];\n  for (const op of ops) {\n    if (op.startsWith('push:')) st.push(Number(op.split(':')[1]));\n    // 스택 배열 st의 맨 위(마지막) 원소를 꺼내 제거하는 배열 메서드를 적으세요\n    else if (op === 'pop') st.___();\n  }\n  return st;\n}\n",
    "solutionCode": "function runStackOps(ops) {\n  const st = [];\n  for (const op of ops) {\n    if (op.startsWith('push:')) st.push(Number(op.split(':')[1]));\n    else if (op === 'pop') st.pop();\n  }\n  return st;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runStackOps",
      "testCases": [
        {
          "args": [
            [
              "push:1",
              "push:2",
              "pop",
              "push:3"
            ]
          ],
          "expected": [
            1,
            3
          ],
          "description": "스택 시뮬레이션"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "배열 끝에서 꺼내기(pop) vs 앞에서 꺼내기(shift)",
        "body": "`push`로 배열 끝에 넣었으므로, 스택(LIFO) 규칙대로 가장 최근에 넣은 끝 원소를 빼내야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "배열 스택 push / pop 예시",
        "body": "넣고 꺼낸 뒤 남는 스택 상태 예시입니다.",
        "codeExample": "const stack = [];\nstack.push(10); // [10]\nstack.push(20); // [10, 20]\nstack.pop();    // [10] (마지막 20 제거)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "스택 제거 메서드",
        "body": "`st.___()`의 빈칸에 `pop`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`push:1`, `push:2` 뒤 `st.pop()`으로 2가 빠져나가고 `push:3`이 들어가 최종 `[1, 3]`이 반환됩니다.",
        "codeExample": "function runStackOps(ops) {\n  const st = [];\n  for (const op of ops) {\n    if (op.startsWith('push:')) st.push(Number(op.split(':')[1]));\n    else if (op === 'pop') st.pop();\n  }\n  return st;\n}"
      }
    ],
    "sourceRef": "JavaScript J3C — Stack Class (push/pop/peek)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 큐(FIFO) 시뮬레이션",
      "story": "[변형 실습] 본 문제에서 익힌 'Stack Class (push/pop/peek)' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "'enq:X', 'deq'(shift)를 처리한 결과를 반환하는 runQueueOps(ops)를 작성하세요.",
      "providedData": "함수 구조: function runQueueOps(ops)\n• ops = [\"enq:1\",\"enq:2\",\"deq\",\"enq:3\"]",
      "expectedOutput": "예시 1) runQueueOps([\"enq:1\",\"enq:2\",\"deq\",\"enq:3\"])\n     → [2,3]  (FIFO 큐)",
      "starterCode": "function runQueueOps(ops) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function runQueueOps(ops) { const q = []; for (const op of ops) { if (op.startsWith('enq:')) q.push(Number(op.split(':')[1])); else if (op === 'deq') q.shift(); } return q; }",
      "grading": {
        "mode": "js_code",
        "functionName": "runQueueOps",
        "testCases": [
          {
            "args": [
              [
                "enq:1",
                "enq:2",
                "deq",
                "enq:3"
              ]
            ],
            "expected": [
              2,
              3
            ],
            "description": "FIFO 큐"
          }
        ]
      }
    }
  },
  {
    "id": "J3-15",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-cls",
    "sectionTitle": "ES6 클래스 (class · extends · get/set · static · #private)",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "J3C 보스: 체이닝 빌더(Fluent Builder) 클래스",
    "conceptTag": "Method Chaining (return this)",
    "story": "J3C 보스전입니다! `new Calc(3).add(7).mul(2).value()`처럼 메서드를 점(`.`)으로 계속 이어 부르는 기법을 **메서드 체이닝(Fluent Builder)**이라고 합니다.\n`.add(7)` 호출 직후에 바로 `.mul(2)`를 부를 수 있으려면 `add()`가 계산을 끝낸 뒤 **인스턴스 자기 자신(`this`)을 돌려주어야** 합니다!",
    "goal": "Calc(init) 클래스의 add(n), mul(n)이 return this를 반환하도록 해 init에서 addVal을 더하고 mulVal을 곱한 결과를 반환하는 runCalc(init, addVal, mulVal)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runCalc(init, addVal, mulVal)\n• init = 3\n• addVal = 7\n• mulVal = 2",
    "expectedOutput": "예시 1) runCalc(3, 7, 2)\n     → 20  ((3+7)*2=20)",
    "starterCode": "function runCalc(init, addVal, mulVal) {\n  class Calc {\n    constructor(v) { this.v = v; }\n    // .add().mul() 체이닝이 이어지도록 인스턴스 자기 자신을 반환하세요\n    add(n) { this.v += n; return ___; }\n    mul(n) { this.v *= n; return this; }\n    value() { return this.v; }\n  }\n  return new Calc(init).add(addVal).mul(mulVal).value();\n}\n",
    "solutionCode": "function runCalc(init, addVal, mulVal) {\n  class Calc {\n    constructor(v) { this.v = v; }\n    add(n) { this.v += n; return this; }\n    mul(n) { this.v *= n; return this; }\n    value() { return this.v; }\n  }\n  return new Calc(init).add(addVal).mul(mulVal).value();\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runCalc",
      "testCases": [
        {
          "args": [
            3,
            7,
            2
          ],
          "expected": 20,
          "description": "(3+7)*2=20"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "체이닝이 동작하는 비밀",
        "body": "바로 아래 `mul(n)` 메서드를 보세요! `this.v *= n; return this;`로 끝나기 때문에 그 뒤에 `.value()`를 바로 붙일 수 있습니다. `add(n)`도 똑같이 자기 자신을 반환해야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "return this 체이닝 빌더 예시",
        "body": "문자열을 연달아 이어 붙이는 체이닝 클래스 예시입니다.",
        "codeExample": "class Builder {\n  constructor() { this.text = ''; }\n  add(s) { this.text += s; return this; }\n}\nnew Builder().add('Py').add('RPG').text; // 'PyRPG'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "자기 자신 참조 키워드",
        "body": "`return ___;`의 빈칸에 `this`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`add`가 `this`를 반환하므로 `new Calc(3).add(7)`이 Calc 인스턴스 자체가 되어 곧바로 `.mul(2).value()`로 이어져 20을 계산합니다.",
        "codeExample": "function runCalc(init, addVal, mulVal) {\n  class Calc {\n    constructor(v) { this.v = v; }\n    add(n) { this.v += n; return this; }\n    mul(n) { this.v *= n; return this; }\n    value() { return this.v; }\n  }\n  return new Calc(init).add(addVal).mul(mulVal).value();\n}"
      }
    ],
    "sourceRef": "JavaScript J3C — Method Chaining (return this)",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 문자열 빌더 체이닝",
      "story": "[변형 실습] 본 문제에서 익힌 'Method Chaining (return this)' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "append(s) 체이닝으로 두 문자열을 이어 반환하는 runStrBuild(a, b)를 작성하세요.",
      "providedData": "함수 구조: function runStrBuild(a, b)\n• a = \"Py\"\n• b = \"RPG\"",
      "expectedOutput": "예시 1) runStrBuild(\"Py\", \"RPG\")\n     → \"PyRPG\"  (체이닝 결합)",
      "starterCode": "function runStrBuild(a, b) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function runStrBuild(a, b) { class SB { constructor(){this.s='';} append(x){this.s+=x;return this;} out(){return this.s;} } return new SB().append(a).append(b).out(); }",
      "grading": {
        "mode": "js_code",
        "functionName": "runStrBuild",
        "testCases": [
          {
            "args": [
              "Py",
              "RPG"
            ],
            "expected": "PyRPG",
            "description": "체이닝 결합"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "J3C 스크립트 수호자",
      "title": "JavaScript J3C 보스",
      "maxHp": 190,
      "introLine": "Method Chaining (return this) 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J3-16",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-fp",
    "sectionTitle": "함수형 프로그래밍 (커링 · 파이프 · 메모이제이션 · 최신 병합)",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "함수 커링 (Currying)",
    "conceptTag": "a => b => a + b",
    "story": "**커링(Currying)**은 `add(a, b)`처럼 인자 2개를 한 번에 받는 함수를 **`add(a)(b)`**처럼 **인자 1개씩 나눠 받는 중첩 함수**로 변환하는 함수형 프로그래밍 기법입니다.\n화살표 함수를 연달아 `x => y => x + y`처럼 쓰면 `add(3)`을 호출했을 때 `y => 3 + y`라는 새 함수가 돌아옵니다!",
    "goal": "커링 함수 add = a => b => a + b를 사용해 a와 b를 더한 값을 반환하는 curriedAdd(a, b)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function curriedAdd(a, b)\n• a = 10\n• b = 25",
    "expectedOutput": "예시 1) curriedAdd(10, 25)\n     → 35  (10+25=35)",
    "starterCode": "function curriedAdd(a, b) {\n  // 두 번째 호출 add(a)(b)의 인자를 받아 x + y를 계산할 안쪽 매개변수 이름을 적으세요\n  const add = x => ___ => x + y;\n  return add(a)(b);\n}\n",
    "solutionCode": "function curriedAdd(a, b) {\n  const add = x => y => x + y;\n  return add(a)(b);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "curriedAdd",
      "testCases": [
        {
          "args": [
            10,
            25
          ],
          "expected": 35,
          "description": "10+25=35"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "화살표 함수의 연속 반환 읽기",
        "body": "`const add = x => (매개변수 => x + y);`에서 바깥쪽은 `x`를 받고, 안쪽 식이 `x + y`를 계산하고 있습니다. 안쪽 화살표가 받아야 할 매개변수 이름이 무엇인지 식을 확인하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "커링 곱셈 함수 예시",
        "body": "고정 배율 함수를 쉽게 찍어낼 수 있습니다.",
        "codeExample": "const mul = a => b => a * b;\nconst double = mul(2);\ndouble(5);  // 10\nmul(3)(4);  // 12"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "안쪽 매개변수 이름",
        "body": "뒤쪽 계산식이 `x + y`이므로 빈칸에 `y`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`x => y => x + y`에서 `add(a)`가 `x=a`를 기억한 클로저를 반환하고, 이어서 `(b)`를 호출하면 `a + b`가 계산됩니다.",
        "codeExample": "function curriedAdd(a, b) {\n  const add = x => y => x + y;\n  return add(a)(b);\n}"
      }
    ],
    "sourceRef": "JavaScript J3D — a => b => a + b",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 세율 커링 적용",
      "story": "[변형 실습] 본 문제에서 익힌 'a => b => a + b' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "makeTax(rate)(price)로 반올림 세후 가격을 반환하는 curriedTax(rate, price)를 작성하세요.",
      "providedData": "함수 구조: function curriedTax(rate, price)\n• rate = 0.1\n• price = 200",
      "expectedOutput": "예시 1) curriedTax(0.1, 200)\n     → 220  (10% 세금)",
      "starterCode": "function curriedTax(rate, price) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function curriedTax(rate, price) { const f = r => p => Math.round(p * (1 + r)); return f(rate)(price); }",
      "grading": {
        "mode": "js_code",
        "functionName": "curriedTax",
        "testCases": [
          {
            "args": [
              0.1,
              200
            ],
            "expected": 220,
            "description": "10% 세금"
          }
        ]
      }
    }
  },
  {
    "id": "J3-17",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-fp",
    "sectionTitle": "함수형 프로그래밍 (커링 · 파이프 · 메모이제이션 · 최신 병합)",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "함수 파이프라인 (pipe)",
    "conceptTag": "reduce 함수 합성",
    "story": "**함수 파이프라인(`pipe`)**은 데이터 `x`를 함수 배열 `[f1, f2, f3]`에 순서대로 통과시켜 `f3(f2(f1(x)))` 결과를 얻는 패턴입니다.\n`fns.reduce((val, fn) => ..., x)`에서 `val`은 이전 함수의 결과값이고, `fn`은 지금 실행할 다음 함수입니다!",
    "goal": "초기값 x에 [+1, *2, -3] 파이프를 순서대로 통과시킨 값을 반환하는 runPipe(x)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runPipe(x)\n• x = 5",
    "expectedOutput": "예시 1) runPipe(5)\n     → 9  ((5+1)*2-3=9)\n예시 2) runPipe(0)\n     → -1  ((0+1)*2-3=-1)",
    "starterCode": "function runPipe(x) {\n  const fns = [n => n + 1, n => n * 2, n => n - 3];\n  // 현재 값 val을 다음 함수 fn에 넣어 실행한 결과를 반환하세요\n  return fns.reduce((val, fn) => ___, x);\n}\n",
    "solutionCode": "function runPipe(x) {\n  const fns = [n => n + 1, n => n * 2, n => n - 3];\n  return fns.reduce((val, fn) => fn(val), x);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runPipe",
      "testCases": [
        {
          "args": [
            5
          ],
          "expected": 9,
          "description": "(5+1)*2-3=9"
        },
        {
          "args": [
            0
          ],
          "expected": -1,
          "description": "(0+1)*2-3=-1"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "reduce로 함수 배열 순차 실행하기",
        "body": "초기값 `x`가 첫 번째 `val`로 들어오고, 배열의 첫 함수 `n => n + 1`이 `fn`으로 들어옵니다. `fn`에 `val`을 넣어 호출한 결과가 다음 단계의 `val`이 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "문자열 변환 파이프라인 예시",
        "body": "trim → toLowerCase 함수를 차례로 통과시키는 예시입니다.",
        "codeExample": "const steps = [s => s.trim(), s => s.toUpperCase()];\nsteps.reduce((cur, f) => f(cur), '  hi  '); // 'HI'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "함수 호출 표현식",
        "body": "매개변수가 `(val, fn)`이므로 빈칸에 `fn(val)`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "x=5일 때 `5+1=6` → `6*2=12` → `12-3=9` 순서로 `fn(val)`이 연쇄 실행되어 9가 반환됩니다.",
        "codeExample": "function runPipe(x) {\n  const fns = [n => n + 1, n => n * 2, n => n - 3];\n  return fns.reduce((val, fn) => fn(val), x);\n}"
      }
    ],
    "sourceRef": "JavaScript J3D — reduce 함수 합성",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 문자열 정제 파이프",
      "story": "[변형 실습] 본 문제에서 익힌 'reduce 함수 합성' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "trim -> toLowerCase -> replaceAll(' ', '_') 결과를 반환하는 cleanPipe(s)를 작성하세요.",
      "providedData": "함수 구조: function cleanPipe(s)\n• s = \"  Py RPG \"",
      "expectedOutput": "예시 1) cleanPipe(\"  Py RPG \")\n     → \"py_rpg\"  (문자열 파이프)",
      "starterCode": "function cleanPipe(s) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function cleanPipe(s) { return [t => t.trim(), t => t.toLowerCase(), t => t.replaceAll(' ', '_')].reduce((v, f) => f(v), s); }",
      "grading": {
        "mode": "js_code",
        "functionName": "cleanPipe",
        "testCases": [
          {
            "args": [
              "  Py RPG "
            ],
            "expected": "py_rpg",
            "description": "문자열 파이프"
          }
        ]
      }
    }
  },
  {
    "id": "J3-18",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-fp",
    "sectionTitle": "함수형 프로그래밍 (커링 · 파이프 · 메모이제이션 · 최신 병합)",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "메모이제이션 (Memoization) 캐시",
    "conceptTag": "Closure + Map 캐시",
    "story": "**메모이제이션(Memoization)**은 한 번 계산한 입력과 결과를 `Map` 캐시에 저장해 두었다가, 같은 입력이 다시 들어오면 **다시 계산하지 않고 캐시에서 바로 꺼내 주는 최적화 기법**입니다.\n계산 전에 먼저 `cache`에 `n`의 결과가 이미 저장되어 있는지 확인해야 합니다.",
    "goal": "입력 배열 inputs를 메모이제이션된 제곱 함수로 호출할 때 실제 계산이 일어난 횟수(고유 입력 수)를 반환하는 countMemoCalls(inputs)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function countMemoCalls(inputs)\n• inputs = [2,3,2,4,3,2]",
    "expectedOutput": "예시 1) countMemoCalls([2,3,2,4,3,2])\n     → 3  (고유 3회만 계산)",
    "starterCode": "function countMemoCalls(inputs) {\n  let calls = 0;\n  const cache = new Map();\n  const sq = (n) => {\n    // Map 캐시에 키 n이 이미 저장되어 있는지 확인하는 Map 메서드를 적으세요\n    if (cache.___(n)) return cache.get(n);\n    calls++;\n    const res = n * n;\n    cache.set(n, res);\n    return res;\n  };\n  for (const x of inputs) sq(x);\n  return calls;\n}\n",
    "solutionCode": "function countMemoCalls(inputs) {\n  let calls = 0;\n  const cache = new Map();\n  const sq = (n) => {\n    if (cache.has(n)) return cache.get(n);\n    calls++;\n    const res = n * n;\n    cache.set(n, res);\n    return res;\n  };\n  for (const x of inputs) sq(x);\n  return calls;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "countMemoCalls",
      "testCases": [
        {
          "args": [
            [
              2,
              3,
              2,
              4,
              3,
              2
            ]
          ],
          "expected": 3,
          "description": "고유 3회만 계산"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "캐시 적중(Cache Hit) 먼저 검사하기",
        "body": "`if (cache.메서드(n)) return cache.get(n);`가 참이면 아래의 `calls++`와 곱셈을 건너뛰고 저장된 값을 즉시 돌려줍니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "Map 캐시 확인 패턴",
        "body": "Map에서 키 존재 여부를 확인하는 메서드 예시입니다.",
        "codeExample": "const memo = new Map();\nmemo.set(4, 16);\nif (memo.has(4)) console.log(memo.get(4)); // 16"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "Map 존재 확인 메서드",
        "body": "`cache.___(n)`의 빈칸에 `has`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`cache.has(n)`으로 중복 입력을 걸러내므로 `[2, 3, 2, 3, 4]`에서 실제 계산 횟수 `calls`는 고유 값 개수인 3번만 실행됩니다.",
        "codeExample": "function countMemoCalls(inputs) {\n  let calls = 0;\n  const cache = new Map();\n  const sq = (n) => {\n    if (cache.has(n)) return cache.get(n);\n    calls++;\n    const res = n * n;\n    cache.set(n, res);\n    return res;\n  };\n  for (const x of inputs) sq(x);\n  return calls;\n}"
      }
    ],
    "sourceRef": "JavaScript J3D — Closure + Map 캐시",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 1회 실행 래퍼 (once)",
      "story": "[변형 실습] 본 문제에서 익힌 'Closure + Map 캐시' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "함수를 몇 번 호출해도 최초 1회 결과만 돌려주는 testOnce(vals)를 작성하세요.",
      "providedData": "함수 구조: function testOnce(vals)\n• vals = [3,5,7]",
      "expectedOutput": "예시 1) testOnce([3,5,7])\n     → [30,30,30]  (최초값 30 고정)",
      "starterCode": "function testOnce(vals) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function testOnce(vals) { let done = false, res; const f = (x) => { if (!done) { done = true; res = x * 10; } return res; }; return vals.map(f); }",
      "grading": {
        "mode": "js_code",
        "functionName": "testOnce",
        "testCases": [
          {
            "args": [
              [
                3,
                5,
                7
              ]
            ],
            "expected": [
              30,
              30,
              30
            ],
            "description": "최초값 30 고정"
          }
        ]
      }
    }
  },
  {
    "id": "J3-19",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-fp",
    "sectionTitle": "함수형 프로그래밍 (커링 · 파이프 · 메모이제이션 · 최신 병합)",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "키 기준 최신 타임스탬프 우선 병합 (mergeLatestBy)",
    "conceptTag": "Map · 충돌 해결 병합",
    "story": "실시간 동기화(오프라인 캐시·클라우드 병합 등)에서 같은 키의 레코드가 여러 개 들어왔을 때 **더 최신 `updatedAt` 타임스탬프를 가진 레코드만 남기는 충돌 해결(LWW: Last-Write-Wins) 패턴**입니다.",
    "goal": "객체 배열 list([{ [key], updatedAt, ... }])에서 같은 key 중 updatedAt이 가장 큰 최신 레코드만 남기고 key 오름차순으로 정렬한 배열을 반환하는 mergeLatestBy(list, key)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function mergeLatestBy(list, key)\n• list = [{\"id\":\"B\",\"updatedAt\":100,\"v\":1},{\"id\":\"A\",\"updatedAt\":300,\"v\":2},{\"id\":\"B\",\"updatedAt\":250,\"v\":9},{\"id\":\"A\",\"updatedAt\":150,\"v\":0}]\n• key = \"id\"",
    "expectedOutput": "예시 1) mergeLatestBy([{\"id\":\"B\",\"updatedAt\":100,\"v\":1},{\"id\":\"A\",\"updatedAt\":300,\"v\":2},{\"id\":\"B\",\"updatedAt..., \"id\")\n     → [{\"id\":\"A\",\"updatedAt\":300,\"v\":2},{\"id\":\"B\",\"updatedAt\":250,\"v\":9}]  (최신 updatedAt 우선 병합)",
    "starterCode": "function mergeLatestBy(list, key) {\n  const best = new Map();\n  for (const item of list) {\n    const k = item[key];\n    const prev = best.get(k);\n    // 새 항목의 updatedAt과 비교할 기존 저장 항목(prev)의 타임스탬프 속성을 적으세요\n    if (!prev || item.updatedAt > ___) best.set(k, item);\n  }\n  return [...best.values()].sort((a, b) => String(a[key]).localeCompare(String(b[key])));\n}\n",
    "solutionCode": "function mergeLatestBy(list, key) {\n  const best = new Map();\n  for (const item of list) {\n    const k = item[key];\n    const prev = best.get(k);\n    if (!prev || item.updatedAt > prev.updatedAt) best.set(k, item);\n  }\n  return [...best.values()].sort((a, b) => String(a[key]).localeCompare(String(b[key])));\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "mergeLatestBy",
      "testCases": [
        {
          "args": [
            [
              {
                "id": "B",
                "updatedAt": 100,
                "v": 1
              },
              {
                "id": "A",
                "updatedAt": 300,
                "v": 2
              },
              {
                "id": "B",
                "updatedAt": 250,
                "v": 9
              },
              {
                "id": "A",
                "updatedAt": 150,
                "v": 0
              }
            ],
            "id"
          ],
          "expected": [
            {
              "id": "A",
              "updatedAt": 300,
              "v": 2
            },
            {
              "id": "B",
              "updatedAt": 250,
              "v": 9
            }
          ],
          "description": "최신 updatedAt 우선 병합"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "최초 저장 또는 최신 갱신 조건",
        "body": "`!prev`(아직 저장된 게 없음)이거나, 새 레코드의 `item.updatedAt`이 기존에 저장된 `prev`의 타임스탬프보다 크면 `best.set(k, item)`으로 덮어씁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "최신 버전 선택 비교 예시",
        "body": "버전 숫자가 더 높은 객체로 교체하는 예시입니다.",
        "codeExample": "const prev = map.get(id);\nif (!prev || next.version > prev.version) {\n  map.set(id, next);\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "기존 항목의 타임스탬프 속성",
        "body": "기존 레코드 변수명이 `prev`이므로 빈칸에 `prev.updatedAt`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`item.updatedAt > prev.updatedAt` 비교 덕분에 같은 키라도 항상 가장 최신 수정 시각의 레코드만 유지됩니다.",
        "codeExample": "function mergeLatestBy(list, key) {\n  const best = new Map();\n  for (const item of list) {\n    const k = item[key];\n    const prev = best.get(k);\n    if (!prev || item.updatedAt > prev.updatedAt) best.set(k, item);\n  }\n  return [...best.values()].sort((a, b) => String(a[key]).localeCompare(String(b[key])));\n}"
      }
    ],
    "sourceRef": "JavaScript J3D — Map · 충돌 해결 병합",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 키-값 뒤집기 + 중복 그룹화",
      "story": "[변형 실습] 본 문제에서 익힌 'Map · 충돌 해결 병합' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "객체의 값별로 해당 키들을 오름차순 배열로 묶은 객체를 반환하는 invertGroup(obj)를 작성하세요.",
      "providedData": "함수 구조: function invertGroup(obj)\n• obj = {\"b\":1,\"a\":1,\"c\":2}",
      "expectedOutput": "예시 1) invertGroup({\"b\":1,\"a\":1,\"c\":2})\n     → {\"1\":[\"a\",\"b\"],\"2\":[\"c\"]}  (값 기준 키 그룹화)",
      "starterCode": "function invertGroup(obj) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function invertGroup(obj) { const out = {}; for (const [k, v] of Object.entries(obj)) { const vk = String(v); (out[vk] = out[vk] || []).push(k); } for (const arr of Object.values(out)) arr.sort(); return out; }",
      "grading": {
        "mode": "js_code",
        "functionName": "invertGroup",
        "testCases": [
          {
            "args": [
              {
                "b": 1,
                "a": 1,
                "c": 2
              }
            ],
            "expected": {
              "1": [
                "a",
                "b"
              ],
              "2": [
                "c"
              ]
            },
            "description": "값 기준 키 그룹화"
          }
        ]
      }
    }
  },
  {
    "id": "J3-20",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-fp",
    "sectionTitle": "함수형 프로그래밍 (커링 · 파이프 · 메모이제이션 · 최신 병합)",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "J3D 보스: 키 경로로 중첩 객체 값 조회 (getByPath)",
    "conceptTag": "reduce · 경로 탐색",
    "story": "J3D 보스전입니다! `'a.b.c'` 같은 문자열 경로로 깊게 중첩된 객체의 값을 안전하게 꺼내는 Lodash의 `_.get` 스타일 유틸 `getByPath`입니다.\n`path.split('.')`으로 `['a', 'b', 'c']`를 만든 뒤, `reduce`로 매 단계 현재 객체 `cur`에서 다음 키로 한 층씩 내려갑니다.",
    "goal": "객체 obj에서 점(.)으로 구분된 path('a.b.c') 값을 찾아 반환하고 없으면 fallback을 돌려주는 getByPath(obj, path, fallback)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function getByPath(obj, path, fallback)\n• obj = {\"user\":{\"profile\":{\"lv\":7}}}\n• path = \"user.profile.lv\"\n• fallback = 0",
    "expectedOutput": "예시 1) getByPath({\"user\":{\"profile\":{\"lv\":7}}}, \"user.profile.lv\", 0)\n     → 7  (경로 조회 7)\n예시 2) getByPath({}, \"user.profile.lv\", 0)\n     → 0  (폴백 0)",
    "starterCode": "function getByPath(obj, path, fallback) {\n  // 현재 객체 cur에서 이번 단계 키(key)의 속성을 꺼내도록 대괄호 안을 채우세요\n  const val = path.split('.').reduce((cur, key) => (cur == null ? undefined : cur[___]), obj);\n  return val === undefined ? fallback : val;\n}\n",
    "solutionCode": "function getByPath(obj, path, fallback) {\n  const val = path.split('.').reduce((cur, key) => (cur == null ? undefined : cur[key]), obj);\n  return val === undefined ? fallback : val;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "getByPath",
      "testCases": [
        {
          "args": [
            {
              "user": {
                "profile": {
                  "lv": 7
                }
              }
            },
            "user.profile.lv",
            0
          ],
          "expected": 7,
          "description": "경로 조회 7"
        },
        {
          "args": [
            {},
            "user.profile.lv",
            0
          ],
          "expected": 0,
          "description": "폴백 0"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "reduce로 중첩 객체 한 단계씩 내려가기",
        "body": "초기값 `obj`에서 시작해 `key`가 `'a'` → `'b'` → `'c'`로 차례로 들어옵니다. `cur`이 null/undefined가 아니면 `cur`에서 `key` 속성을 꺼내 다음 `cur`로 넘겨주면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "경로 배열 따라 내려가기 예시",
        "body": "객체에서 `['user', 'name']` 경로를 따라 내려가는 예시입니다.",
        "codeExample": "const data = { user: { name: '리아' } };\n['user', 'name'].reduce((cur, k) => cur?.[k], data); // '리아'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대괄호 안의 변수명",
        "body": "reduce 콜백 매개변수가 `(cur, key)`이므로 `cur[___]`의 빈칸에 `key`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "경로 중간이 끊기면 `undefined`로 안전하게 전파되고, 최종 값이 `undefined`일 때만 `fallback`을 반환합니다.",
        "codeExample": "function getByPath(obj, path, fallback) {\n  const val = path.split('.').reduce((cur, key) => (cur == null ? undefined : cur[key]), obj);\n  return val === undefined ? fallback : val;\n}"
      }
    ],
    "sourceRef": "JavaScript J3D — reduce · 경로 탐색",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 선택 키만 추출 (pick)",
      "story": "[변형 실습] 본 문제에서 익힌 'reduce · 경로 탐색' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "obj에서 keys 배열에 있는 속성만 담은 새 객체를 반환하는 pickKeys(obj, keys)를 작성하세요.",
      "providedData": "함수 구조: function pickKeys(obj, keys)\n• obj = {\"a\":1,\"b\":2,\"c\":3}\n• keys = [\"a\",\"c\"]",
      "expectedOutput": "예시 1) pickKeys({\"a\":1,\"b\":2,\"c\":3}, [\"a\",\"c\"])\n     → {\"a\":1,\"c\":3}  (a, c만 추출)",
      "starterCode": "function pickKeys(obj, keys) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function pickKeys(obj, keys) { const out = {}; for (const k of keys) if (k in obj) out[k] = obj[k]; return out; }",
      "grading": {
        "mode": "js_code",
        "functionName": "pickKeys",
        "testCases": [
          {
            "args": [
              {
                "a": 1,
                "b": 2,
                "c": 3
              },
              [
                "a",
                "c"
              ]
            ],
            "expected": {
              "a": 1,
              "c": 3
            },
            "description": "a, c만 추출"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "J3D 스크립트 수호자",
      "title": "JavaScript J3D 보스",
      "maxHp": 190,
      "introLine": "reduce · 경로 탐색 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J3-21",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-ds",
    "sectionTitle": "알고리즘 핵심 (투 포인터 · 슬라이딩 윈도우 · 이진 탐색)",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "투 포인터(Two Pointers) 회문 판별",
    "conceptTag": "Two Pointers O(n)",
    "story": "**투 포인터(Two Pointers)**는 배열이나 문자열의 **양 끝(`l = 0`, `r = length - 1`)**에서 출발해 안쪽으로 좁혀 오며 O(n) 시간에 검사하는 핵심 알고리즘 패턴입니다.\n앞뒤가 똑같은 회문(Palindrome)이라면 매 단계마다 왼쪽 글자 `clean[l]`과 오른쪽 글자 `clean[r]`이 같아야 합니다!",
    "goal": "문자열 s에서 영문자·숫자만 소문자로 남겼을 때 회문이면 true를 반환하는 isPalindrome(s)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function isPalindrome(s)\n• s = \"A man, a plan, a canal: Panama\"",
    "expectedOutput": "예시 1) isPalindrome(\"A man, a plan, a canal: Panama\")\n     → true  (회문)\n예시 2) isPalindrome(\"PyRPG\")\n     → false  (비회문)",
    "starterCode": "function isPalindrome(s) {\n  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');\n  let l = 0, r = clean.length - 1;\n  while (l < r) {\n    // 왼쪽 포인터 l과 대칭되는 오른쪽 포인터 변수 이름을 빈칸(___)에 적으세요\n    if (clean[l] !== clean[___]) return false;\n    l++; r--;\n  }\n  return true;\n}\n",
    "solutionCode": "function isPalindrome(s) {\n  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');\n  let l = 0, r = clean.length - 1;\n  while (l < r) {\n    if (clean[l] !== clean[r]) return false;\n    l++; r--;\n  }\n  return true;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "isPalindrome",
      "testCases": [
        {
          "args": [
            "A man, a plan, a canal: Panama"
          ],
          "expected": true,
          "description": "회문"
        },
        {
          "args": [
            "PyRPG"
          ],
          "expected": false,
          "description": "비회문"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "양 끝에서 가운데로 좁혀오는 포인터",
        "body": "반복문 밖에서 왼쪽 인덱스 `l = 0`과 오른쪽 인덱스 `r = clean.length - 1`을 선언했습니다. 매 반복마다 `clean[l]`과 대칭 위치 문자를 비교한 뒤 `l++`, `r--`로 이동합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "투 포인터 대칭 비교 예시",
        "body": "배열이 좌우 대칭인지 확인하는 예시입니다.",
        "codeExample": "let left = 0, right = arr.length - 1;\nwhile (left < right) {\n  if (arr[left] !== arr[right]) return false;\n  left++; right--;\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "오른쪽 인덱스 변수명",
        "body": "`clean[___]`의 빈칸에 오른쪽 포인터 변수 `r`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "영숫자만 소문자로 정제한 뒤 양 끝 `clean[l]`과 `clean[r]`을 비교해 회문 여부를 추가 배열 없이 O(n)에 판별합니다.",
        "codeExample": "function isPalindrome(s) {\n  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');\n  let l = 0, r = clean.length - 1;\n  while (l < r) {\n    if (clean[l] !== clean[r]) return false;\n    l++; r--;\n  }\n  return true;\n}"
      }
    ],
    "sourceRef": "JavaScript J3E — Two Pointers O(n)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 정렬 배열 두 수의 합",
      "story": "[변형 실습] 본 문제에서 익힌 'Two Pointers O(n)' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "오름차순 배열에서 합이 target인 [값1, 값2](없으면 null)를 투 포인터로 반환하는 twoSumSorted(nums, target)를 작성하세요.",
      "providedData": "함수 구조: function twoSumSorted(nums, target)\n• nums = [1,2,4,7,11]\n• target = 9",
      "expectedOutput": "예시 1) twoSumSorted([1,2,4,7,11], 9)\n     → [2,7]  (2+7=9)",
      "starterCode": "function twoSumSorted(nums, target) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function twoSumSorted(nums, target) { let l = 0, r = nums.length - 1; while (l < r) { const s = nums[l] + nums[r]; if (s === target) return [nums[l], nums[r]]; if (s < target) l++; else r--; } return null; }",
      "grading": {
        "mode": "js_code",
        "functionName": "twoSumSorted",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                4,
                7,
                11
              ],
              9
            ],
            "expected": [
              2,
              7
            ],
            "description": "2+7=9"
          }
        ]
      }
    }
  },
  {
    "id": "J3-22",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-ds",
    "sectionTitle": "알고리즘 핵심 (투 포인터 · 슬라이딩 윈도우 · 이진 탐색)",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "고정 크기 슬라이딩 윈도우 최대 합",
    "conceptTag": "Sliding Window O(n)",
    "story": "**슬라이딩 윈도우(Sliding Window)**는 크기 `k`짜리 창문을 오른쪽으로 한 칸씩 밀면서 연속 부분합을 O(n)에 구하는 기법입니다.\n매번 `k`개를 처음부터 다시 더하지 않고, **새로 들어온 `nums[i]`는 더하고, 창문 왼쪽 끝에서 방금 빠져나간 원소는 빼기**만 하면 O(1)에 갱신됩니다!",
    "goal": "정수 배열 nums에서 길이 k 연속 부분배열의 최대 합을 반환하는 maxWindowSum(nums, k)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function maxWindowSum(nums, k)\n• nums = [2,1,5,1,3,2]\n• k = 3",
    "expectedOutput": "예시 1) maxWindowSum([2,1,5,1,3,2], 3)\n     → 9  (5+1+3=9)",
    "starterCode": "function maxWindowSum(nums, k) {\n  let win = 0;\n  for (let i = 0; i < k; i++) win += nums[i];\n  let best = win;\n  for (let i = k; i < nums.length; i++) {\n    // 창문이 오른쪽으로 한 칸 밀릴 때 왼쪽에서 빠져나가는 원소의 인덱스를 적으세요\n    win += nums[i] - nums[___];\n    if (win > best) best = win;\n  }\n  return best;\n}\n",
    "solutionCode": "function maxWindowSum(nums, k) {\n  let win = 0;\n  for (let i = 0; i < k; i++) win += nums[i];\n  let best = win;\n  for (let i = k; i < nums.length; i++) {\n    win += nums[i] - nums[i - k];\n    if (win > best) best = win;\n  }\n  return best;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "maxWindowSum",
      "testCases": [
        {
          "args": [
            [
              2,
              1,
              5,
              1,
              3,
              2
            ],
            3
          ],
          "expected": 9,
          "description": "5+1+3=9"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "창문 크기 k일 때 빠져나가는 위치 계산",
        "body": "예를 들어 `k = 3`이고 처음 창문이 `[0, 1, 2]`였다면, `i = 3`이 새로 들어올 때 창문은 `[1, 2, 3]`이 됩니다. 방금 빠진 인덱스는 `0`, 즉 `3 - 3`입니다!"
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "크기 3 슬라이딩 윈도우 갱신 추적",
        "body": "i가 1 증가할 때마다 `i - k` 위치 원소가 창 밖으로 나갑니다.",
        "codeExample": "// k = 3일 때\n// i = 3 → nums[3] 추가, nums[3 - 3] (= nums[0]) 제거\n// i = 4 → nums[4] 추가, nums[4 - 3] (= nums[1]) 제거"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "빠져나가는 인덱스 식",
        "body": "`nums[i] - nums[___]`의 빈칸에 `i - k`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`win += nums[i] - nums[i - k]`로 매 칸 상수 시간에 합을 갱신하며 최댓값 `best`를 구합니다.",
        "codeExample": "function maxWindowSum(nums, k) {\n  let win = 0;\n  for (let i = 0; i < k; i++) win += nums[i];\n  let best = win;\n  for (let i = k; i < nums.length; i++) {\n    win += nums[i] - nums[i - k];\n    if (win > best) best = win;\n  }\n  return best;\n}"
      }
    ],
    "sourceRef": "JavaScript J3E — Sliding Window O(n)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 최대 연속 부분합 (Kadane)",
      "story": "[변형 실습] 본 문제에서 익힌 'Sliding Window O(n)' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "연속 부분배열의 최대 합을 반환하는 kadane(nums)를 작성하세요.",
      "providedData": "함수 구조: function kadane(nums)\n• nums = [-2,1,-3,4,-1,2,1,-5,4]",
      "expectedOutput": "예시 1) kadane([-2,1,-3,4,-1,2,1,-5,4])\n     → 6  (4-1+2+1=6)",
      "starterCode": "function kadane(nums) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function kadane(nums) { let cur = nums[0], best = nums[0]; for (let i = 1; i < nums.length; i++) { cur = Math.max(nums[i], cur + nums[i]); best = Math.max(best, cur); } return best; }",
      "grading": {
        "mode": "js_code",
        "functionName": "kadane",
        "testCases": [
          {
            "args": [
              [
                -2,
                1,
                -3,
                4,
                -1,
                2,
                1,
                -5,
                4
              ]
            ],
            "expected": 6,
            "description": "4-1+2+1=6"
          }
        ]
      }
    }
  },
  {
    "id": "J3-23",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-ds",
    "sectionTitle": "알고리즘 핵심 (투 포인터 · 슬라이딩 윈도우 · 이진 탐색)",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "이진 탐색 (Binary Search)",
    "conceptTag": "Binary Search O(log n)",
    "story": "**이진 탐색(Binary Search)**은 **정렬된 배열**에서 가운데(`mid`)를 확인해 매번 탐색 범위를 **절반씩 버리는 O(log n)** 알고리즘입니다.\n가운데 값 `nums[mid]`가 찾는 값 `target`보다 **작다면**, `mid`와 그 왼쪽은 볼 필요가 없으므로 시작점 `lo`를 `mid` 바로 오른쪽으로 옮깁니다!",
    "goal": "오름차순 정수 배열 nums에서 target의 인덱스(없으면 -1)를 반환하는 binarySearch(nums, target)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function binarySearch(nums, target)\n• nums = [1,3,5,7,9]\n• target = 7",
    "expectedOutput": "예시 1) binarySearch([1,3,5,7,9], 7)\n     → 3  (7은 3번)\n예시 2) binarySearch([1,3,5], 4)\n     → -1  (없음)",
    "starterCode": "function binarySearch(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] === target) return mid;\n    // nums[mid] < target일 때 오른쪽 절반을 탐색하도록 lo의 새 시작 인덱스를 적으세요\n    if (nums[mid] < target) lo = ___; else hi = mid - 1;\n  }\n  return -1;\n}\n",
    "solutionCode": "function binarySearch(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "binarySearch",
      "testCases": [
        {
          "args": [
            [
              1,
              3,
              5,
              7,
              9
            ],
            7
          ],
          "expected": 3,
          "description": "7은 3번"
        },
        {
          "args": [
            [
              1,
              3,
              5
            ],
            4
          ],
          "expected": -1,
          "description": "없음"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "절반 버리기: lo와 hi 갱신 규칙",
        "body": "바로 옆의 `else hi = mid - 1;`을 보세요! `mid` 자체는 이미 정답이 아니므로 `mid`를 포함하지 않고 한 칸 건너뛰어야 무한 루프가 나지 않습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "이진 탐색 범위 축소 예시",
        "body": "가운데가 목표보다 작으면 오른쪽, 크면 왼쪽으로 좁힙니다.",
        "codeExample": "if (arr[mid] < x) left = mid + 1;  // 오른쪽 절반\nelse right = mid - 1;              // 왼쪽 절반"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "오른쪽 절반 시작 인덱스",
        "body": "`lo = ___`의 빈칸에 `mid + 1`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "매 단계 `lo = mid + 1` 또는 `hi = mid - 1`로 탐색 구간이 절반씩 줄어들어 정렬 배열에서 O(log n)으로 인덱스를 찾습니다.",
        "codeExample": "function binarySearch(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}"
      }
    ],
    "sourceRef": "JavaScript J3E — Binary Search O(log n)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 삽입 위치 (Lower Bound)",
      "story": "[변형 실습] 본 문제에서 익힌 'Binary Search O(log n)' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "target이 들어갈 첫 인덱스를 반환하는 lowerBound(nums, target)를 작성하세요.",
      "providedData": "함수 구조: function lowerBound(nums, target)\n• nums = [1,3,5,6]\n• target = 4",
      "expectedOutput": "예시 1) lowerBound([1,3,5,6], 4)\n     → 2  (인덱스 2)",
      "starterCode": "function lowerBound(nums, target) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function lowerBound(nums, target) { let l = 0, r = nums.length; while (l < r) { const m = (l + r) >> 1; if (nums[m] < target) l = m + 1; else r = m; } return l; }",
      "grading": {
        "mode": "js_code",
        "functionName": "lowerBound",
        "testCases": [
          {
            "args": [
              [
                1,
                3,
                5,
                6
              ],
              4
            ],
            "expected": 2,
            "description": "인덱스 2"
          }
        ]
      }
    }
  },
  {
    "id": "J3-24",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-ds",
    "sectionTitle": "알고리즘 핵심 (투 포인터 · 슬라이딩 윈도우 · 이진 탐색)",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "해시맵 Two Sum (O(n))",
    "conceptTag": "Map Two Sum",
    "story": "알고리즘 면접 1번 문제로 유명한 **해시맵 Two Sum (O(n))**입니다!\n이중 반복문 O(n²) 대신, 현재 숫자 `nums[i]`를 볼 때 **'합이 target이 되려면 필요한 짝 숫자 `need = target - nums[i]`'**가 이전에 나온 적 있는지 `seen` Map에서 즉시 조회합니다.",
    "goal": "정수 배열 nums에서 합이 target인 두 원소의 인덱스 쌍 [i, j]를 반환하는 twoSum(nums, target)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function twoSum(nums, target)\n• nums = [2,7,11,15]\n• target = 9",
    "expectedOutput": "예시 1) twoSum([2,7,11,15], 9)\n     → [0,1]  (2+7=9)",
    "starterCode": "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    // 이전에 지나온 짝 숫자(need)의 저장된 인덱스를 Map에서 꺼내도록 키를 적으세요\n    if (seen.has(need)) return [seen.get(___), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\n",
    "solutionCode": "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "twoSum",
      "testCases": [
        {
          "args": [
            [
              2,
              7,
              11,
              15
            ],
            9
          ],
          "expected": [
            0,
            1
          ],
          "description": "2+7=9"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "Map에 { 숫자: 인덱스 } 저장하고 짝 찾기",
        "body": "`if (seen.has(need))`가 참이라면, 이미 `seen` Map 안에 `need`가 몇 번 인덱스에 있었는지 저장되어 있습니다. `seen.get(...)`으로 그 인덱스를 꺼내 `[이전인덱스, i]`로 돌려주면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "보수(complement) 조회 예시",
        "body": "target=10, 현재 값이 7이면 필요한 값 diff=3의 인덱스를 조회합니다.",
        "codeExample": "const diff = 10 - 7; // 3\nif (indexMap.has(diff)) return [indexMap.get(diff), i];"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "Map.get()에 넣을 키 변수",
        "body": "바로 윗줄에 계산해 둔 변수 이름이 `need`이므로 `seen.get(need)`가 되도록 빈칸에 `need`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "배열을 딱 한 번 순회하면서 `seen.get(need)`로 짝 인덱스를 O(1)에 찾아 `[이전인덱스, 현재인덱스]`를 반환합니다.",
        "codeExample": "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}"
      }
    ],
    "sourceRef": "JavaScript J3E — Map Two Sum",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 첫 비반복 문자 인덱스",
      "story": "[변형 실습] 본 문제에서 익힌 'Map Two Sum' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "문자열에서 딱 1번만 등장하는 첫 문자의 인덱스(없으면 -1)를 반환하는 firstUniqueIdx(s)를 작성하세요.",
      "providedData": "함수 구조: function firstUniqueIdx(s)\n• s = \"leetcode\"",
      "expectedOutput": "예시 1) firstUniqueIdx(\"leetcode\")\n     → 0  (l은 0번)\n예시 2) firstUniqueIdx(\"aabb\")\n     → -1  (없음)",
      "starterCode": "function firstUniqueIdx(s) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function firstUniqueIdx(s) { const m = new Map(); for (const c of s) m.set(c, (m.get(c) || 0) + 1); for (let i = 0; i < s.length; i++) if (m.get(s[i]) === 1) return i; return -1; }",
      "grading": {
        "mode": "js_code",
        "functionName": "firstUniqueIdx",
        "testCases": [
          {
            "args": [
              "leetcode"
            ],
            "expected": 0,
            "description": "l은 0번"
          },
          {
            "args": [
              "aabb"
            ],
            "expected": -1,
            "description": "없음"
          }
        ]
      }
    }
  },
  {
    "id": "J3-25",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-ds",
    "sectionTitle": "알고리즘 핵심 (투 포인터 · 슬라이딩 윈도우 · 이진 탐색)",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "section",
    "title": "J3E 보스: 트리 메뉴 평탄화 및 깊이 계산",
    "conceptTag": "재귀 DFS · 트리 순회",
    "story": "J3E 보스전입니다! 폴더나 사이드바 메뉴처럼 자식 안에 또 자식이 몇 단계나 있을지 모르는 **트리(Tree) 구조**를 순회할 때는 **재귀 함수(자기 자신을 다시 호출)**가 가장 깔끔합니다.\n현재 `node.name`을 담고, `node.children`이 있으면 자기 자신을 호출해 자식들의 이름까지 펼칩니다!",
    "goal": "각 노드가 { name, children?: [...] } 형태인 트리 배열 nodes를 재귀 순회해 모든 name을 1차원 배열로 반환하는 flattenTree(nodes)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function flattenTree(nodes)\n• nodes = [{\"name\":\"Home\",\"children\":[{\"name\":\"Map\"},{\"name\":\"Shop\",\"children\":[{\"name\":\"Chest\"}]}]}]",
    "expectedOutput": "예시 1) flattenTree([{\"name\":\"Home\",\"children\":[{\"name\":\"Map\"},{\"name\":\"Shop\",\"children\":[{\"name\":\"Chest\"}]...)\n     → [\"Home\",\"Map\",\"Shop\",\"Chest\"]  (트리 전위 순회)",
    "starterCode": "function flattenTree(nodes) {\n  const res = [];\n  for (const node of nodes) {\n    res.push(node.name);\n    // 자식 배열 node.children을 똑같이 평탄화하도록 자기 자신 함수 이름을 적으세요\n    if (node.children?.length) res.push(...___(node.children));\n  }\n  return res;\n}\n",
    "solutionCode": "function flattenTree(nodes) {\n  const res = [];\n  for (const node of nodes) {\n    res.push(node.name);\n    if (node.children?.length) res.push(...flattenTree(node.children));\n  }\n  return res;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "flattenTree",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "Home",
                "children": [
                  {
                    "name": "Map"
                  },
                  {
                    "name": "Shop",
                    "children": [
                      {
                        "name": "Chest"
                      }
                    ]
                  }
                ]
              }
            ]
          ],
          "expected": [
            "Home",
            "Map",
            "Shop",
            "Chest"
          ],
          "description": "트리 전위 순회"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "재귀 DFS 트리 평탄화 구조",
        "body": "`node.children`도 똑같은 트리 노드 배열입니다. 따라서 지금 작성 중인 함수 자체에 `node.children`을 넘겨 호출하면 하위 메뉴 이름 배열이 돌아오고, `...`으로 펼쳐 `res.push`에 합칠 수 있습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "재귀로 중첩 폴더 이름 모으기",
        "body": "함수가 자기 자신의 이름으로 자식 목록을 재귀 호출하는 패턴입니다.",
        "codeExample": "function collectNames(items) {\n  const out = [];\n  for (const it of items) {\n    out.push(it.title);\n    if (it.sub?.length) out.push(...collectNames(it.sub));\n  }\n  return out;\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "재귀 호출할 함수 이름",
        "body": "현재 함수 이름이 `flattenTree`이므로 빈칸에 `flattenTree`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`res.push(...flattenTree(node.children))`이 깊이 제한 없이 모든 하위 노드를 깊이 우선(DFS) 순서로 평탄화합니다.",
        "codeExample": "function flattenTree(nodes) {\n  const res = [];\n  for (const node of nodes) {\n    res.push(node.name);\n    if (node.children?.length) res.push(...flattenTree(node.children));\n  }\n  return res;\n}"
      }
    ],
    "sourceRef": "JavaScript J3E — 재귀 DFS · 트리 순회",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 트리 총 노드 개수",
      "story": "[변형 실습] 본 문제에서 익힌 '재귀 DFS · 트리 순회' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "트리의 전체 노드 수를 반환하는 countTreeNodes(nodes)를 작성하세요.",
      "providedData": "함수 구조: function countTreeNodes(nodes)\n• nodes = [{\"name\":\"A\",\"children\":[{\"name\":\"B\"},{\"name\":\"C\"}]}]",
      "expectedOutput": "예시 1) countTreeNodes([{\"name\":\"A\",\"children\":[{\"name\":\"B\"},{\"name\":\"C\"}]}])\n     → 3  (노드 3개)",
      "starterCode": "function countTreeNodes(nodes) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function countTreeNodes(nodes) { return nodes.reduce((s, n) => s + 1 + (n.children ? countTreeNodes(n.children) : 0), 0); }",
      "grading": {
        "mode": "js_code",
        "functionName": "countTreeNodes",
        "testCases": [
          {
            "args": [
              [
                {
                  "name": "A",
                  "children": [
                    {
                      "name": "B"
                    },
                    {
                      "name": "C"
                    }
                  ]
                }
              ]
            ],
            "expected": 3,
            "description": "노드 3개"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "J3E 스크립트 수호자",
      "title": "JavaScript J3E 보스",
      "maxHp": 190,
      "introLine": "재귀 DFS · 트리 순회 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J3-26",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-col",
    "sectionTitle": "중급 ES6 컬렉션 · 데이터 가공 (flat · Lookup · partition · Set 차집합 · Map 정렬)",
    "orderInStage": 26,
    "type": "write",
    "bossTier": "none",
    "title": "깊은 중첩 배열 평탄화 (flat(Infinity))",
    "conceptTag": "Array.prototype.flat(Infinity)",
    "story": "`[1, [2, [3, [4]]]]`처럼 배열 안에 배열이 여러 겹 중첩되어 있을 때 **`.flat(깊이)`**를 쓰면 1차원으로 펼칠 수 있습니다.\n기본값은 1단계만 펼치지만, 몇 겹인지 모를 만큼 깊을 때는 깊이 인자로 **무한대를 뜻하는 `Infinity`**를 넘기면 끝까지 완전히 평탄화됩니다.",
    "goal": "중첩 숫자 배열 nested를 완전히 평탄화한 1차원 배열을 반환하는 deepFlat(nested)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function deepFlat(nested)\n• nested = [1,[2,[3,[4]]]]",
    "expectedOutput": "예시 1) deepFlat([1,[2,[3,[4]]]])\n     → [1,2,3,4]  (무한 깊이 평탄화)",
    "starterCode": "function deepFlat(nested) {\n  // 중첩 깊이에 상관없이 끝까지 평탄화하도록 무한대 상수를 빈칸(___)에 적으세요\n  return nested.flat(___);\n}\n",
    "solutionCode": "function deepFlat(nested) {\n  return nested.flat(Infinity);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "deepFlat",
      "testCases": [
        {
          "args": [
            [
              1,
              [
                2,
                [
                  3,
                  [
                    4
                  ]
                ]
              ]
            ]
          ],
          "expected": [
            1,
            2,
            3,
            4
          ],
          "description": "무한 깊이 평탄화"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "flat()의 깊이 인자",
        "body": "`flat(1)`은 1겹만, `flat(2)`는 2겹만 풉니다. 아무리 깊은 배열도 한 번에 1차원으로 만들려면 JavaScript의 무한대 키워드를 인자로 전달합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "flat 깊이별 결과 비교",
        "body": "깊이 인자에 따른 평탄화 결과 차이입니다.",
        "codeExample": "[1, [2, [3]]].flat(1);        // [1, 2, [3]]\n[1, [2, [3]]].flat(Infinity); // [1, 2, 3]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대문자 I 주의",
        "body": "첫 글자가 대문자인 `Infinity`를 빈칸에 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`nested.flat(Infinity)`는 몇 겹으로 중첩되어 있든 모든 숫자를 꺼내 1차원 배열 `[1, 2, 3, 4]`로 반환합니다.",
        "codeExample": "function deepFlat(nested) {\n  return nested.flat(Infinity);\n}"
      }
    ],
    "sourceRef": "JavaScript J2C — Array.prototype.flat(Infinity)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 평탄화 후 최댓값",
      "story": "[변형 실습] 본 문제에서 익힌 'Array.prototype.flat(Infinity)' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "중첩 배열의 최댓값을 반환하는 flatMax(nested)를 작성하세요.",
      "providedData": "함수 구조: function flatMax(nested)\n• nested = [1,[9,[3]]]",
      "expectedOutput": "예시 1) flatMax([1,[9,[3]]])\n     → 9  (최댓값 9)",
      "starterCode": "function flatMax(nested) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function flatMax(nested) { return Math.max(...nested.flat(Infinity)); }",
      "grading": {
        "mode": "js_code",
        "functionName": "flatMax",
        "testCases": [
          {
            "args": [
              [
                1,
                [
                  9,
                  [
                    3
                  ]
                ]
              ]
            ],
            "expected": 9,
            "description": "최댓값 9"
          }
        ]
      }
    }
  },
  {
    "id": "J3-27",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-col",
    "sectionTitle": "중급 ES6 컬렉션 · 데이터 가공 (flat · Lookup · partition · Set 차집합 · Map 정렬)",
    "orderInStage": 27,
    "type": "write",
    "bossTier": "none",
    "title": "reduce로 ID 기반 인덱스 맵(Lookup Table) 구축",
    "conceptTag": "reduce → Record<id, obj>",
    "story": "배열에서 ID로 사용자를 찾을 때 매번 `.find()`를 돌리면 데이터가 많을수록 느려집니다.\n실무에서는 **`reduce`**로 배열을 `{ U1: 'Ria', U2: 'Kyle' }` 같은 **조회용 인덱스 맵(Lookup Table) 객체**로 한 번 변환해 두고 O(1) 속도로 바로 꺼내 씁니다!",
    "goal": "users([{'id':..., 'name':...}])를 { [id]: name } 객체로 변환하는 indexById(users)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function indexById(users)\n• users = [{\"id\":\"U1\",\"name\":\"Ria\"},{\"id\":\"U2\",\"name\":\"Kyle\"}]",
    "expectedOutput": "예시 1) indexById([{\"id\":\"U1\",\"name\":\"Ria\"},{\"id\":\"U2\",\"name\":\"Kyle\"}])\n     → {\"U1\":\"Ria\",\"U2\":\"Kyle\"}  (ID 맵 생성)",
    "starterCode": "function indexById(users) {\n  // 객체 acc의 키로 사용할 사용자 ID 속성을 빈칸(___)에 적으세요\n  return users.reduce((acc, u) => { acc[___] = u.name; return acc; }, {});\n}\n",
    "solutionCode": "function indexById(users) {\n  return users.reduce((acc, u) => { acc[u.id] = u.name; return acc; }, {});\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "indexById",
      "testCases": [
        {
          "args": [
            [
              {
                "id": "U1",
                "name": "Ria"
              },
              {
                "id": "U2",
                "name": "Kyle"
              }
            ]
          ],
          "expected": {
            "U1": "Ria",
            "U2": "Kyle"
          },
          "description": "ID 맵 생성"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "배열 → { [id]: name } 객체 변환",
        "body": "빈 객체 `{}`에서 시작하는 `acc`에 `acc[키] = 값` 형태로 한 명씩 등록합니다. 값 자리에는 이미 `u.name`이 있으니, 키 자리에 사용자의 ID를 넣으면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "reduce로 코드→가격 맵 만들기",
        "body": "상품 배열을 `{ code: price }` 객체로 바꾸는 예시입니다.",
        "codeExample": "const list = [{ code: 'P1', price: 100 }];\nlist.reduce((map, item) => { map[item.code] = item.price; return map; }, {});\n// { P1: 100 }"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대괄호 안의 키 표현",
        "body": "현재 사용자 객체가 `u`이고 ID 속성이 `id`이므로 빈칸에 `u.id`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`acc[u.id] = u.name`이 각 사용자를 ID 키에 매핑해 `{ U1: 'Ria', U2: 'Kyle' }` 조회 테이블을 완성합니다.",
        "codeExample": "function indexById(users) {\n  return users.reduce((acc, u) => { acc[u.id] = u.name; return acc; }, {});\n}"
      }
    ],
    "sourceRef": "JavaScript J2C — reduce → Record<id, obj>",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 카테고리별 합계 reduce",
      "story": "[변형 실습] 본 문제에서 익힌 'reduce → Record<id, obj>' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "items([{'cat':..., 'amt':...}])의 카테고리별 합계 객체를 반환하는 sumByCatJs(items)를 작성하세요.",
      "providedData": "함수 구조: function sumByCatJs(items)\n• items = [{\"cat\":\"A\",\"amt\":10},{\"cat\":\"A\",\"amt\":25},{\"cat\":\"B\",\"amt\":5}]",
      "expectedOutput": "예시 1) sumByCatJs([{\"cat\":\"A\",\"amt\":10},{\"cat\":\"A\",\"amt\":25},{\"cat\":\"B\",\"amt\":5}])\n     → {\"A\":35,\"B\":5}  (카테고리 합계)",
      "starterCode": "function sumByCatJs(items) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function sumByCatJs(items) { return items.reduce((a, x) => { a[x.cat] = (a[x.cat] || 0) + x.amt; return a; }, {}); }",
      "grading": {
        "mode": "js_code",
        "functionName": "sumByCatJs",
        "testCases": [
          {
            "args": [
              [
                {
                  "cat": "A",
                  "amt": 10
                },
                {
                  "cat": "A",
                  "amt": 25
                },
                {
                  "cat": "B",
                  "amt": 5
                }
              ]
            ],
            "expected": {
              "A": 35,
              "B": 5
            },
            "description": "카테고리 합계"
          }
        ]
      }
    }
  },
  {
    "id": "J3-28",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-col",
    "sectionTitle": "중급 ES6 컬렉션 · 데이터 가공 (flat · Lookup · partition · Set 차집합 · Map 정렬)",
    "orderInStage": 28,
    "type": "write",
    "bossTier": "none",
    "title": "배열 분할(partition) 함수 구현",
    "conceptTag": "고차 함수 · 조건 분할",
    "story": "J2C 보스전입니다! 배열을 한 번만 순회하면서 조건에 따라 **합격(`pass`) 배열과 불합격(`fail`) 배열 두 그룹으로 동시에 나누는 `partition` 패턴**입니다.\n삼항 연산자 `(조건 ? 배열A : 배열B).push(값)`을 쓰면 코드가 아주 간결해집니다.",
    "goal": "점수 배열 scores를 cut 이상(pass)과 미만(fail)으로 나눠 { pass, fail } 객체를 반환하는 partitionScores(scores, cut)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function partitionScores(scores, cut)\n• scores = [50,80,65,90]\n• cut = 70",
    "expectedOutput": "예시 1) partitionScores([50,80,65,90], 70)\n     → {\"pass\":[80,90],\"fail\":[50,65]}  (70점 기준 분할)",
    "starterCode": "function partitionScores(scores, cut) {\n  return scores.reduce((acc, s) => {\n    // 기준(cut) 미만인 점수가 들어갈 acc의 배열 속성 이름을 적으세요\n    (s >= cut ? acc.pass : acc.___).push(s);\n    return acc;\n  }, { pass: [], fail: [] });\n}\n",
    "solutionCode": "function partitionScores(scores, cut) {\n  return scores.reduce((acc, s) => {\n    (s >= cut ? acc.pass : acc.fail).push(s);\n    return acc;\n  }, { pass: [], fail: [] });\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "partitionScores",
      "testCases": [
        {
          "args": [
            [
              50,
              80,
              65,
              90
            ],
            70
          ],
          "expected": {
            "pass": [
              80,
              90
            ],
            "fail": [
              50,
              65
            ]
          },
          "description": "70점 기준 분할"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "초기 객체 { pass: [], fail: [] } 확인",
        "body": "reduce의 초기값이 `{ pass: [], fail: [] }`입니다. `s >= cut`이 참이면 `acc.pass`에, 거짓이면 불합격 바구니에 `.push(s)`로 넣습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "삼항 연산자로 두 배열에 분류하기",
        "body": "양수와 음수를 한 번의 순회로 나누는 예시입니다.",
        "codeExample": "const out = { pos: [], neg: [] };\nfor (const n of [3, -2, 5]) {\n  (n >= 0 ? out.pos : out.neg).push(n);\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "불합격 배열 속성 이름",
        "body": "`acc.___`의 빈칸에 `fail`을 적으면 `acc.fail.push(s)`가 실행됩니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "70점 이상은 `acc.pass`, 미만은 `acc.fail`에 담겨 `{ pass: [80, 90], fail: [50, 65] }`가 반환됩니다.",
        "codeExample": "function partitionScores(scores, cut) {\n  return scores.reduce((acc, s) => {\n    (s >= cut ? acc.pass : acc.fail).push(s);\n    return acc;\n  }, { pass: [], fail: [] });\n}"
      }
    ],
    "sourceRef": "JavaScript J2C — 고차 함수 · 조건 분할",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 짝수/홀수 분할",
      "story": "[변형 실습] 본 문제에서 익힌 '고차 함수 · 조건 분할' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "{ even, odd } 객체를 반환하는 splitParity(nums)를 작성하세요.",
      "providedData": "함수 구조: function splitParity(nums)\n• nums = [1,2,3,4]",
      "expectedOutput": "예시 1) splitParity([1,2,3,4])\n     → {\"even\":[2,4],\"odd\":[1,3]}  (짝홀 분할)",
      "starterCode": "function splitParity(nums) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function splitParity(nums) { return { even: nums.filter(n => n % 2 === 0), odd: nums.filter(n => n % 2 !== 0) }; }",
      "grading": {
        "mode": "js_code",
        "functionName": "splitParity",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                3,
                4
              ]
            ],
            "expected": {
              "even": [
                2,
                4
              ],
              "odd": [
                1,
                3
              ]
            },
            "description": "짝홀 분할"
          }
        ]
      }
    }
  },
  {
    "id": "J3-29",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-col",
    "sectionTitle": "중급 ES6 컬렉션 · 데이터 가공 (flat · Lookup · partition · Set 차집합 · Map 정렬)",
    "orderInStage": 29,
    "type": "write",
    "bossTier": "none",
    "title": "두 배열의 차집합·신규 항목 추출 (Set)",
    "conceptTag": "Set 집합 연산",
    "story": "J2D 보스전입니다! 두 배열을 비교해 '새로 추가된 항목만 찾기(차집합)'를 구현합니다.\n기존 목록을 `oldSet = new Set(prev)`로 만들어 두면, 어떤 원소가 기존에 있었는지 **`oldSet.has(x)`**로 O(1) 속도로 즉시 확인할 수 있습니다!",
    "goal": "prev와 next 배열이 주어질 때 next에는 있지만 prev에는 없는 고유 원소 배열을 반환하는 diffNew(prev, next)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function diffNew(prev, next)\n• prev = [\"a\",\"b\"]\n• next = [\"b\",\"c\",\"d\",\"c\"]",
    "expectedOutput": "예시 1) diffNew([\"a\",\"b\"], [\"b\",\"c\",\"d\",\"c\"])\n     → [\"c\",\"d\"]  (신규 c, d)",
    "starterCode": "function diffNew(prev, next) {\n  const oldSet = new Set(prev);\n  // oldSet에 원소 x가 이미 들어 있는지 확인하는 Set 메서드를 적으세요\n  return [...new Set(next)].filter(x => !oldSet.___(x));\n}\n",
    "solutionCode": "function diffNew(prev, next) {\n  const oldSet = new Set(prev);\n  return [...new Set(next)].filter(x => !oldSet.has(x));\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "diffNew",
      "testCases": [
        {
          "args": [
            [
              "a",
              "b"
            ],
            [
              "b",
              "c",
              "d",
              "c"
            ]
          ],
          "expected": [
            "c",
            "d"
          ],
          "description": "신규 c, d"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "배열의 includes vs Set의 has",
        "body": "배열에서는 포함 여부를 `.includes(x)`로 확인하지만, `Set`에서는 더 빠른 `.has(x)` 메서드를 사용합니다. 앞에 느낌표 `!`가 붙어 있으므로 '기존 Set에 없는 것만 남긴다'는 뜻입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "Set.has()로 차집합 구하기",
        "body": "차단 목록에 없는 사용자만 남기는 예시입니다.",
        "codeExample": "const banned = new Set(['bad1', 'bad2']);\n['ok', 'bad1', 'good'].filter(u => !banned.has(u)); // ['ok', 'good']"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "Set 존재 확인 메서드",
        "body": "`!oldSet.___(x)`의 빈칸에 `has`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`[...new Set(next)]`로 중복을 먼저 제거하고 `!oldSet.has(x)`로 기존 항목을 걸러내 신규 항목 `['c', 'd']`만 반환합니다.",
        "codeExample": "function diffNew(prev, next) {\n  const oldSet = new Set(prev);\n  return [...new Set(next)].filter(x => !oldSet.has(x));\n}"
      }
    ],
    "sourceRef": "JavaScript J2D — Set 집합 연산",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 합집합 고유 배열",
      "story": "[변형 실습] 본 문제에서 익힌 'Set 집합 연산' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "두 배열의 합집합(중복 제거)을 반환하는 unionArr(a, b)을 작성하세요.",
      "providedData": "함수 구조: function unionArr(a, b)\n• a = [1,2]\n• b = [2,3]",
      "expectedOutput": "예시 1) unionArr([1,2], [2,3])\n     → [1,2,3]  (합집합)",
      "starterCode": "function unionArr(a, b) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function unionArr(a, b) { return [...new Set([...a, ...b])]; }",
      "grading": {
        "mode": "js_code",
        "functionName": "unionArr",
        "testCases": [
          {
            "args": [
              [
                1,
                2
              ],
              [
                2,
                3
              ]
            ],
            "expected": [
              1,
              2,
              3
            ],
            "description": "합집합"
          }
        ]
      }
    }
  },
  {
    "id": "J3-30",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 3,
    "sectionId": "js-3-col",
    "sectionTitle": "중급 ES6 컬렉션 · 데이터 가공 (flat · Lookup · partition · Set 차집합 · Map 정렬)",
    "orderInStage": 30,
    "type": "boss",
    "bossTier": "stage",
    "title": "JavaScript 중급 최종 보스: Map 부서별 합계 집계 및 내림차순 랭킹",
    "conceptTag": "new Map() · Array.from",
    "story": "**`new Map()`**은 키-값 쌍을 저장·집계하는 전용 자료구조이며, `[...m.entries()]`로 꺼내면 `[['A', 90], ['B', 120]]`처럼 **`[부서명, 합계]` 2칸 배열들의 목록**이 됩니다.\n각 항목에서 인덱스 `0`은 부서명, 인덱스 **`1`은 합계 금액**이므로 합계 내림차순 정렬은 `b[1] - a[1]`으로 작성합니다.",
    "goal": "rows([{'dept':..., 'amt':...}])의 부서별 amt 합계를 내림차순 [[dept, total], ...]로 반환하는 rankDepts(rows)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function rankDepts(rows)\n• rows = [{\"dept\":\"A\",\"amt\":50},{\"dept\":\"B\",\"amt\":120},{\"dept\":\"A\",\"amt\":40}]",
    "expectedOutput": "예시 1) rankDepts([{\"dept\":\"A\",\"amt\":50},{\"dept\":\"B\",\"amt\":120},{\"dept\":\"A\",\"amt\":40}])\n     → [[\"B\",120],[\"A\",90]]  (B 120 > A 90)",
    "starterCode": "function rankDepts(rows) {\n  const m = new Map();\n  for (const r of rows) m.set(r.dept, (m.get(r.dept) || 0) + r.amt);\n  // [부서, 합계] 쌍에서 합계(인덱스 1) 기준 내림차순 정렬 비교식을 적으세요\n  return [...m.entries()].sort((a, b) => ___);\n}\n",
    "solutionCode": "function rankDepts(rows) {\n  const m = new Map();\n  for (const r of rows) m.set(r.dept, (m.get(r.dept) || 0) + r.amt);\n  return [...m.entries()].sort((a, b) => b[1] - a[1]);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "rankDepts",
      "testCases": [
        {
          "args": [
            [
              {
                "dept": "A",
                "amt": 50
              },
              {
                "dept": "B",
                "amt": 120
              },
              {
                "dept": "A",
                "amt": 40
              }
            ]
          ],
          "expected": [
            [
              "B",
              120
            ],
            [
              "A",
              90
            ]
          ],
          "description": "B 120 > A 90"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "Map.entries() 배열 구조와 내림차순",
        "body": "`a`와 `b`는 각각 `[부서명, 합계]` 형태의 배열입니다. 합계는 `a[1]`과 `b[1]`에 들어 있으며, 큰 값이 먼저 오는 내림차순은 `b쪽 - a쪽`입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "[키, 값] 쌍 값 기준 내림차순 정렬 예시",
        "body": "점수가 높은 과목부터 정렬하는 예시입니다.",
        "codeExample": "const pairs = [['국어', 80], ['수학', 95]];\npairs.sort((a, b) => b[1] - a[1]);\n// [['수학', 95], ['국어', 80]]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "내림차순 비교식",
        "body": "`.sort((a, b) => ___)`의 빈칸에 `b[1] - a[1]`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`b[1] - a[1]`으로 합계가 큰 부서 `'B'(120)`가 `'A'(90)`보다 앞에 오도록 정렬됩니다.",
        "codeExample": "function rankDepts(rows) {\n  const m = new Map();\n  for (const r of rows) m.set(r.dept, (m.get(r.dept) || 0) + r.amt);\n  return [...m.entries()].sort((a, b) => b[1] - a[1]);\n}"
      }
    ],
    "sourceRef": "JavaScript J2E — new Map() · Array.from",
    "verified": true,
    "baseXp": 230,
    "baseCoins": 230,
    "variant": {
      "titleSuffix": "변형: Map 키 목록",
      "story": "[변형 실습] 본 문제에서 익힌 'new Map() · Array.from' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "배열의 중복 제거 키 개수를 Map으로 반환하는 uniqueMapSize(arr)을 작성하세요.",
      "providedData": "함수 구조: function uniqueMapSize(arr)\n• arr = [\"x\",\"y\",\"x\"]",
      "expectedOutput": "예시 1) uniqueMapSize([\"x\",\"y\",\"x\"])\n     → 2  (크기 2)",
      "starterCode": "function uniqueMapSize(arr) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function uniqueMapSize(arr) { const m = new Map(); for (const x of arr) m.set(x, true); return m.size; }",
      "grading": {
        "mode": "js_code",
        "functionName": "uniqueMapSize",
        "testCases": [
          {
            "args": [
              [
                "x",
                "y",
                "x"
              ]
            ],
            "expected": 2,
            "description": "크기 2"
          }
        ]
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "JavaScript 3스테이지 최종 보스",
      "title": "JavaScript 3스테이지 최종 보스",
      "maxHp": 330,
      "introLine": "new Map() · Array.from 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J4-1",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-deep",
    "sectionTitle": "재귀 깊은 객체 조작 (deepMerge · deepEqual · flatten · setIn)",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "재귀 깊은 객체 병합 (deepMerge)",
    "conceptTag": "재귀 객체 병합",
    "story": "`{ ...target, ...source }` 전개 연산자는 1단계(얕은 복사)만 병합하므로 중첩 객체 속성이 통째로 덮어쓰여 버립니다.\n중첩된 하위 속성까지 살리려면 **양쪽 값 모두 일반 객체(`isObj`)일 때 자기 자신을 재귀 호출해 깊게 병합**해야 합니다!",
    "goal": "두 평범한 객체 target과 source를 재귀적으로 깊은 병합한 새 객체를 반환하는 deepMerge(target, source)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function deepMerge(target, source)\n• target = {\"ui\":{\"theme\":\"dark\",\"font\":\"md\"},\"xp\":10}\n• source = {\"ui\":{\"font\":\"lg\"}}",
    "expectedOutput": "예시 1) deepMerge({\"ui\":{\"theme\":\"dark\",\"font\":\"md\"},\"xp\":10}, {\"ui\":{\"font\":\"lg\"}})\n     → {\"ui\":{\"theme\":\"dark\",\"font\":\"lg\"},\"xp\":10}  (중첩 속성 보존)",
    "starterCode": "function deepMerge(target, source) {\n  const out = { ...target };\n  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);\n  for (const [k, v] of Object.entries(source)) {\n    // 양쪽 모두 중첩 객체일 때 재귀 병합을 수행할 자기 자신 함수 이름을 적으세요\n    out[k] = isObj(v) && isObj(out[k]) ? ___(out[k], v) : v;\n  }\n  return out;\n}\n",
    "solutionCode": "function deepMerge(target, source) {\n  const out = { ...target };\n  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);\n  for (const [k, v] of Object.entries(source)) {\n    out[k] = isObj(v) && isObj(out[k]) ? deepMerge(out[k], v) : v;\n  }\n  return out;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "deepMerge",
      "testCases": [
        {
          "args": [
            {
              "ui": {
                "theme": "dark",
                "font": "md"
              },
              "xp": 10
            },
            {
              "ui": {
                "font": "lg"
              }
            }
          ],
          "expected": {
            "ui": {
              "theme": "dark",
              "font": "lg"
            },
            "xp": 10
          },
          "description": "중첩 속성 보존"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "얕은 병합 vs 재귀 깊은 병합",
        "body": "`isObj(v) && isObj(out[k])`가 참이면 두 하위 객체 `out[k]`와 `v`를 다시 똑같은 규칙으로 병합해야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "재귀 병합 흐름 예시",
        "body": "중첩 설정 `{ ui: { theme: 'dark', font: 14 } }`에 `{ ui: { font: 16 } }`을 깊게 병합하는 패턴입니다.",
        "codeExample": "const merge = (a, b) => {\n  const out = { ...a };\n  for (const [k, v] of Object.entries(b)) {\n    out[k] = isObj(v) && isObj(out[k]) ? merge(out[k], v) : v;\n  }\n  return out;\n};"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "재귀 호출할 함수 이름",
        "body": "현재 함수 이름이 `deepMerge`이므로 빈칸에 `deepMerge`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "양쪽 다 일반 객체일 때 `deepMerge(out[k], v)`로 재귀 진입해 기존 하위 키를 보존하면서 새 키만 덮어씁니다.",
        "codeExample": "function deepMerge(target, source) {\n  const out = { ...target };\n  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);\n  for (const [k, v] of Object.entries(source)) {\n    out[k] = isObj(v) && isObj(out[k]) ? deepMerge(out[k], v) : v;\n  }\n  return out;\n}"
      }
    ],
    "sourceRef": "JavaScript J4A — 재귀 객체 병합",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 깊은 객체 키 평탄화",
      "story": "[변형 실습] 본 문제에서 익힌 '재귀 객체 병합' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "{ a: { b: 1 } }을 { 'a.b': 1 }로 펼치는 flattenObj(obj)를 작성하세요.",
      "providedData": "함수 구조: function flattenObj(obj, pre = '')\n• obj = {\"a\":{\"b\":1,\"c\":2},\"d\":3}",
      "expectedOutput": "예시 1) flattenObj({\"a\":{\"b\":1,\"c\":2},\"d\":3})\n     → {\"a.b\":1,\"a.c\":2,\"d\":3}  (점 표기 평탄화)",
      "starterCode": "function flattenObj(obj, pre = '') {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function flattenObj(obj, pre = '') { const out = {}; for (const [k, v] of Object.entries(obj)) { const nk = pre ? `${pre}.${k}` : k; if (v && typeof v === 'object' && !Array.isArray(v)) Object.assign(out, flattenObj(v, nk)); else out[nk] = v; } return out; }",
      "grading": {
        "mode": "js_code",
        "functionName": "flattenObj",
        "testCases": [
          {
            "args": [
              {
                "a": {
                  "b": 1,
                  "c": 2
                },
                "d": 3
              }
            ],
            "expected": {
              "a.b": 1,
              "a.c": 2,
              "d": 3
            },
            "description": "점 표기 평탄화"
          }
        ]
      }
    }
  },
  {
    "id": "J4-2",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-deep",
    "sectionTitle": "재귀 깊은 객체 조작 (deepMerge · deepEqual · flatten · setIn)",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "깊은 동등성 비교 (deepEqual)",
    "conceptTag": "재귀 구조 비교",
    "story": "JavaScript에서 `{ a: 1 } === { a: 1 }`은 메모리 주소가 달라 `false`가 됩니다.\n두 객체/배열의 **내부 값까지 완전히 똑같은지(Deep Equality)** 비교하려면 키 개수가 같은지 확인한 뒤, 모든 키에 대해 **자기 자신을 재귀 호출**해 끝까지 비교해야 합니다.",
    "goal": "두 값 a, b가 중첩 배열/객체 포함 내용이 완전히 같으면 true를 반환하는 deepEqual(a, b)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function deepEqual(a, b)\n• a = {\"a\":[1,{\"b\":2}]}\n• b = {\"a\":[1,{\"b\":2}]}",
    "expectedOutput": "예시 1) deepEqual({\"a\":[1,{\"b\":2}]}, {\"a\":[1,{\"b\":2}]})\n     → true  (깊은 일치)\n예시 2) deepEqual({\"a\":1}, {\"a\":2})\n     → false  (불일치)",
    "starterCode": "function deepEqual(a, b) {\n  if (a === b) return true;\n  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;\n  if (Array.isArray(a) !== Array.isArray(b)) return false;\n  const ka = Object.keys(a), kb = Object.keys(b);\n  if (ka.length !== kb.length) return false;\n  // 각 키 k의 하위 값 a[k]와 b[k]를 재귀 비교할 함수 이름을 적으세요\n  return ka.every(k => Object.prototype.hasOwnProperty.call(b, k) && ___(a[k], b[k]));\n}\n",
    "solutionCode": "function deepEqual(a, b) {\n  if (a === b) return true;\n  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;\n  if (Array.isArray(a) !== Array.isArray(b)) return false;\n  const ka = Object.keys(a), kb = Object.keys(b);\n  if (ka.length !== kb.length) return false;\n  return ka.every(k => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "deepEqual",
      "testCases": [
        {
          "args": [
            {
              "a": [
                1,
                {
                  "b": 2
                }
              ]
            },
            {
              "a": [
                1,
                {
                  "b": 2
                }
              ]
            }
          ],
          "expected": true,
          "description": "깊은 일치"
        },
        {
          "args": [
            {
              "a": 1
            },
            {
              "a": 2
            }
          ],
          "expected": false,
          "description": "불일치"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "재귀적 구조 동등성 검사",
        "body": "1단계에서 `a === b`가 아닌 두 객체/배열이 들어오면 키 목록이 같은지 본 뒤, 모든 키 `k`에 대해 하위 값 `a[k]`와 `b[k]`도 같은지 재귀로 확인합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "객체 재귀 비교 예시",
        "body": "배열/객체가 중첩되어 있어도 같은 함수를 다시 불러 비교합니다.",
        "codeExample": "function same(x, y) {\n  if (x === y) return true;\n  // ...키 개수 확인 후\n  return Object.keys(x).every(k => same(x[k], y[k]));\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "재귀 함수 이름",
        "body": "빈칸에 `deepEqual`을 적으면 중첩 깊이 제한 없이 값을 비교합니다."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`deepEqual(a[k], b[k])`가 중첩된 객체와 배열의 모든 말단 값까지 재귀적으로 검증해 동등성을 판정합니다.",
        "codeExample": "function deepEqual(a, b) {\n  if (a === b) return true;\n  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;\n  if (Array.isArray(a) !== Array.isArray(b)) return false;\n  const ka = Object.keys(a), kb = Object.keys(b);\n  if (ka.length !== kb.length) return false;\n  return ka.every(k => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));\n}"
      }
    ],
    "sourceRef": "JavaScript J4A — 재귀 구조 비교",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 중첩 객체 값 합계",
      "story": "[변형 실습] 본 문제에서 익힌 '재귀 구조 비교' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "깊이 무관하게 객체 내 모든 숫자의 합을 반환하는 sumDeepNums(v)를 작성하세요.",
      "providedData": "함수 구조: function sumDeepNums(v)\n• v = {\"a\":1,\"b\":{\"c\":[2,3]}}",
      "expectedOutput": "예시 1) sumDeepNums({\"a\":1,\"b\":{\"c\":[2,3]}})\n     → 6  (1+2+3=6)",
      "starterCode": "function sumDeepNums(v) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function sumDeepNums(v) { if (typeof v === 'number') return v; if (!v || typeof v !== 'object') return 0; return Object.values(v).reduce((s, x) => s + sumDeepNums(x), 0); }",
      "grading": {
        "mode": "js_code",
        "functionName": "sumDeepNums",
        "testCases": [
          {
            "args": [
              {
                "a": 1,
                "b": {
                  "c": [
                    2,
                    3
                  ]
                }
              }
            ],
            "expected": 6,
            "description": "1+2+3=6"
          }
        ]
      }
    }
  },
  {
    "id": "J4-3",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-deep",
    "sectionTitle": "재귀 깊은 객체 조작 (deepMerge · deepEqual · flatten · setIn)",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "불변 중첩 경로 업데이트 (setIn)",
    "conceptTag": "Immutable Nested Update",
    "story": "불변 상태를 다루는 프런트엔드에서 `['user', 'profile', 'hp']` 같은 깊은 경로의 값만 바꾸면서 **원본 객체는 한 글자도 건드리지 않는 `setIn` 유틸**입니다.\n경로의 첫 키 `head`를 떼어내고, 나머지 경로 `rest`에 대해 재귀적으로 새 객체를 복사·조립합니다.",
    "goal": "객체 obj, 경로 배열 path, 새 값 val에 대해 불변 업데이트된 새 객체를 반환하는 setIn(obj, path, val)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function setIn(obj, path, val)\n• obj = {\"a\":{\"b\":1,\"c\":2}}\n• path = [\"a\",\"b\"]\n• val = 99",
    "expectedOutput": "예시 1) setIn({\"a\":{\"b\":1,\"c\":2}}, [\"a\",\"b\"], 99)\n     → {\"a\":{\"b\":99,\"c\":2}}  (불변 중첩 갱신)",
    "starterCode": "function setIn(obj, path, val) {\n  if (path.length === 0) return val;\n  const [head, ...rest] = path;\n  // 나머지 경로 rest로 한 단계 더 내려가 새 하위 객체를 만들 재귀 함수 이름을 적으세요\n  return { ...obj, [head]: ___(obj?.[head] ?? {}, rest, val) };\n}\n",
    "solutionCode": "function setIn(obj, path, val) {\n  if (path.length === 0) return val;\n  const [head, ...rest] = path;\n  return { ...obj, [head]: setIn(obj?.[head] ?? {}, rest, val) };\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "setIn",
      "testCases": [
        {
          "args": [
            {
              "a": {
                "b": 1,
                "c": 2
              }
            },
            [
              "a",
              "b"
            ],
            99
          ],
          "expected": {
            "a": {
              "b": 99,
              "c": 2
            }
          },
          "description": "불변 중첩 갱신"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "경로 앞부분(head) 분리 + 나머지(rest) 재귀",
        "body": "`path`가 비어 있으면(`path.length === 0`) 최종 값 `val`을 반환하고(기저 조건), 그렇지 않으면 현재 층 `[head]`의 값을 나머지 경로 `rest`로 재귀 갱신합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "경로 따라 불변 객체 생성 예시",
        "body": "단계별로 `{ ...cur, [head]: 재귀(...) }`가 쌓여 올라옵니다.",
        "codeExample": "// path = ['a', 'b'], val = 9\n// 1층: { ...obj, a: setIn(obj.a ?? {}, ['b'], 9) }\n// 2층: { ...obj.a, b: setIn(..., [], 9) } → { ...obj.a, b: 9 }"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "재귀 호출 함수명",
        "body": "빈칸에 `setIn`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`setIn(obj?.[head] ?? {}, rest, val)`이 경로를 따라 내려가며 각 층을 새 객체로 복사해 원본을 완벽히 보존합니다.",
        "codeExample": "function setIn(obj, path, val) {\n  if (path.length === 0) return val;\n  const [head, ...rest] = path;\n  return { ...obj, [head]: setIn(obj?.[head] ?? {}, rest, val) };\n}"
      }
    ],
    "sourceRef": "JavaScript J4A — Immutable Nested Update",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 평탄 키를 중첩 객체로 복원",
      "story": "[변형 실습] 본 문제에서 익힌 'Immutable Nested Update' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "{'a.b': 1}을 {a: {b: 1}}로 복원하는 unflatten(flat)을 작성하세요.",
      "providedData": "함수 구조: function unflatten(flat)\n• flat = {\"a.b\":10,\"a.c\":20}",
      "expectedOutput": "예시 1) unflatten({\"a.b\":10,\"a.c\":20})\n     → {\"a\":{\"b\":10,\"c\":20}}  (중첩 복원)",
      "starterCode": "function unflatten(flat) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function unflatten(flat) { const out = {}; for (const [k, v] of Object.entries(flat)) { const ps = k.split('.'); let cur = out; for (let i = 0; i < ps.length - 1; i++) { cur[ps[i]] = cur[ps[i]] || {}; cur = cur[ps[i]]; } cur[ps[ps.length - 1]] = v; } return out; }",
      "grading": {
        "mode": "js_code",
        "functionName": "unflatten",
        "testCases": [
          {
            "args": [
              {
                "a.b": 10,
                "a.c": 20
              }
            ],
            "expected": {
              "a": {
                "b": 10,
                "c": 20
              }
            },
            "description": "중첩 복원"
          }
        ]
      }
    }
  },
  {
    "id": "J4-4",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-deep",
    "sectionTitle": "재귀 깊은 객체 조작 (deepMerge · deepEqual · flatten · setIn)",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "두 객체 간 변경점 추출 (diffKeys)",
    "conceptTag": "Shallow/Deep Diff",
    "story": "두 상태 객체 `prev`와 `next` 사이에 **값이 달라지거나 추가·삭제된 키만 찾아내는 Diff 유틸**입니다.\n먼저 양쪽 키를 `Set`으로 모두 합친 뒤, 각 키 `k`에 대해 이전 값 `prev[k]`와 새 값 `next[k]`가 다른 것만 걸러냅니다.",
    "goal": "prev와 next 객체에서 값이 달라지거나 추가/삭제된 키들을 오름차순 배열로 반환하는 diffKeys(prev, next)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function diffKeys(prev, next)\n• prev = {\"a\":1,\"b\":2}\n• next = {\"a\":1,\"b\":3,\"c\":4}",
    "expectedOutput": "예시 1) diffKeys({\"a\":1,\"b\":2}, {\"a\":1,\"b\":3,\"c\":4})\n     → [\"b\",\"c\"]  (변경 키 b, c)",
    "starterCode": "function diffKeys(prev, next) {\n  const keys = new Set([...Object.keys(prev), ...Object.keys(next)]);\n  // prev[k]와 비교할 새 상태 객체(next)의 k 속성 값을 빈칸(___)에 적으세요\n  return [...keys].filter(k => prev[k] !== ___).sort();\n}\n",
    "solutionCode": "function diffKeys(prev, next) {\n  const keys = new Set([...Object.keys(prev), ...Object.keys(next)]);\n  return [...keys].filter(k => prev[k] !== next[k]).sort();\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "diffKeys",
      "testCases": [
        {
          "args": [
            {
              "a": 1,
              "b": 2
            },
            {
              "a": 1,
              "b": 3,
              "c": 4
            }
          ],
          "expected": [
            "b",
            "c"
          ],
          "description": "변경 키 b, c"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "양쪽 키 합집합에서 값이 다른 키 필터링",
        "body": "`prev`에만 있던 키는 `next[k]`가 `undefined`이므로 `prev[k] !== next[k]`가 참이 되어 삭제된 키까지 자동으로 잡힙니다!"
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "두 객체 차이 키 찾기 예시",
        "body": "값이 변경된 속성 이름만 골라내는 예시입니다.",
        "codeExample": "const a = { x: 1, y: 2 }, b = { x: 1, y: 9 };\n['x', 'y'].filter(k => a[k] !== b[k]); // ['y']"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "새 객체 속성 접근식",
        "body": "`prev[k] !== ___`의 빈칸에 `next[k]`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "합집합 키 중 `prev[k] !== next[k]`인 키만 추려 오름차순 정렬해 변경점 목록을 반환합니다.",
        "codeExample": "function diffKeys(prev, next) {\n  const keys = new Set([...Object.keys(prev), ...Object.keys(next)]);\n  return [...keys].filter(k => prev[k] !== next[k]).sort();\n}"
      }
    ],
    "sourceRef": "JavaScript J4A — Shallow/Deep Diff",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: null/undefined 속성 정리",
      "story": "[변형 실습] 본 문제에서 익힌 'Shallow/Deep Diff' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "값이 null 또는 undefined인 키를 제거한 새 객체를 반환하는 compactObj(obj)를 작성하세요.",
      "providedData": "함수 구조: function compactObj(obj)\n• obj = {\"a\":1,\"b\":null,\"c\":0}",
      "expectedOutput": "예시 1) compactObj({\"a\":1,\"b\":null,\"c\":0})\n     → {\"a\":1,\"c\":0}  (0 유지, null 제거)",
      "starterCode": "function compactObj(obj) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function compactObj(obj) { return Object.fromEntries(Object.entries(obj).filter(([, v]) => v != null)); }",
      "grading": {
        "mode": "js_code",
        "functionName": "compactObj",
        "testCases": [
          {
            "args": [
              {
                "a": 1,
                "b": null,
                "c": 0
              }
            ],
            "expected": {
              "a": 1,
              "c": 0
            },
            "description": "0 유지, null 제거"
          }
        ]
      }
    }
  },
  {
    "id": "J4-5",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-deep",
    "sectionTitle": "재귀 깊은 객체 조작 (deepMerge · deepEqual · flatten · setIn)",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "J4A 보스: JSON 경로 필터 쿼리 엔진",
    "conceptTag": "재귀 탐색 · 조건 필터",
    "story": "J4A 보스전입니다! 배열과 객체가 복잡하게 뒤섞인 임의의 JSON 트리 전체를 돌아다니며 `type === targetType`인 노드의 `id`를 모두 수집하는 재귀 쿼리 엔진입니다.\n배열일 때 `node.forEach(walk)`로 원소를 탐색한 것처럼, 일반 객체일 때도 **모든 속성 값(`Object.values(node)`)에 대해 `walk`를 재귀 실행**하면 됩니다!",
    "goal": "임의의 중첩 객체/배열 data에서 type === targetType인 모든 객체의 id 배열을 반환하는 findIdsByType(data, targetType)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function findIdsByType(data, targetType)\n• data = {\"id\":1,\"type\":\"box\",\"items\":[{\"id\":2,\"type\":\"btn\"},{\"id\":3,\"type\":\"box\",\"child\":{\"id\":4,\"type\":\"btn\"}}]}\n• targetType = \"btn\"",
    "expectedOutput": "예시 1) findIdsByType({\"id\":1,\"type\":\"box\",\"items\":[{\"id\":2,\"type\":\"btn\"},{\"id\":3,\"type\":\"box\",\"child\":{\"id\":..., \"btn\")\n     → [2,4]  (중첩 btn id 수집)",
    "starterCode": "function findIdsByType(data, targetType) {\n  const res = [];\n  const walk = (node) => {\n    if (!node || typeof node !== 'object') return;\n    if (Array.isArray(node)) { node.forEach(walk); return; }\n    if (node.type === targetType && 'id' in node) res.push(node.id);\n    // 객체의 모든 하위 값들을 재귀 탐색할 내부 함수 이름을 빈칸(___)에 적으세요\n    Object.values(node).forEach(___);\n  };\n  walk(data);\n  return res;\n}\n",
    "solutionCode": "function findIdsByType(data, targetType) {\n  const res = [];\n  const walk = (node) => {\n    if (!node || typeof node !== 'object') return;\n    if (Array.isArray(node)) { node.forEach(walk); return; }\n    if (node.type === targetType && 'id' in node) res.push(node.id);\n    Object.values(node).forEach(walk);\n  };\n  walk(data);\n  return res;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "findIdsByType",
      "testCases": [
        {
          "args": [
            {
              "id": 1,
              "type": "box",
              "items": [
                {
                  "id": 2,
                  "type": "btn"
                },
                {
                  "id": 3,
                  "type": "box",
                  "child": {
                    "id": 4,
                    "type": "btn"
                  }
                }
              ]
            },
            "btn"
          ],
          "expected": [
            2,
            4
          ],
          "description": "중첩 btn id 수집"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "배열 탐색과 객체 하위 값 탐색의 대칭",
        "body": "바로 윗줄에서 배열은 `node.forEach(walk)`로 탐색했습니다. 일반 객체는 `Object.values(node)`로 하위 값 배열을 꺼낸 뒤 똑같은 탐색 함수를 `forEach`에 넘겨주면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "재귀 트리 순회 콜백 전달 예시",
        "body": "함수 자체를 `forEach(함수명)`에 그대로 넘길 수 있습니다.",
        "codeExample": "const visit = (x) => {\n  if (x && typeof x === 'object') Object.values(x).forEach(visit);\n};"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "내부 재귀 함수 이름",
        "body": "`Object.values(node).forEach(___)`의 빈칸에 `walk`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`Object.values(node).forEach(walk)`로 중첩 객체의 모든 속성을 빠짐없이 내려가며 조건에 맞는 `id`를 수집합니다.",
        "codeExample": "function findIdsByType(data, targetType) {\n  const res = [];\n  const walk = (node) => {\n    if (!node || typeof node !== 'object') return;\n    if (Array.isArray(node)) { node.forEach(walk); return; }\n    if (node.type === targetType && 'id' in node) res.push(node.id);\n    Object.values(node).forEach(walk);\n  };\n  walk(data);\n  return res;\n}"
      }
    ],
    "sourceRef": "JavaScript J4A — 재귀 탐색 · 조건 필터",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 객체 키 개수 재귀 합계",
      "story": "[변형 실습] 본 문제에서 익힌 '재귀 탐색 · 조건 필터' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "중첩 객체의 모든 키 총 개수를 반환하는 countAllKeys(obj)를 작성하세요.",
      "providedData": "함수 구조: function countAllKeys(obj)\n• obj = {\"a\":1,\"b\":{\"c\":2,\"d\":3}}",
      "expectedOutput": "예시 1) countAllKeys({\"a\":1,\"b\":{\"c\":2,\"d\":3}})\n     → 4  (a,b,c,d = 4개)",
      "starterCode": "function countAllKeys(obj) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function countAllKeys(obj) { if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return 0; let c = Object.keys(obj).length; for (const v of Object.values(obj)) c += countAllKeys(v); return c; }",
      "grading": {
        "mode": "js_code",
        "functionName": "countAllKeys",
        "testCases": [
          {
            "args": [
              {
                "a": 1,
                "b": {
                  "c": 2,
                  "d": 3
                }
              }
            ],
            "expected": 4,
            "description": "a,b,c,d = 4개"
          }
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "J4A 스크립트 수호자",
      "title": "JavaScript J4A 보스",
      "maxHp": 190,
      "introLine": "재귀 탐색 · 조건 필터 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J4-6",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-pat",
    "sectionTitle": "프런트엔드 디자인 패턴 (EventEmitter · LRU 캐시 · FSM · Store)",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "Pub/Sub 이벤트 버스 (EventEmitter)",
    "conceptTag": "Observer / Pub-Sub 패턴",
    "story": "프런트엔드와 Node.js의 핵심 아키텍처인 **Pub/Sub 이벤트 버스(`EventEmitter`)**입니다.\n`on(이벤트명, 핸들러)`로 리스너 함수들을 배열에 등록해 두고, `emit(이벤트명, data)`가 불리면 등록된 **모든 핸들러 함수 `fn`을 `data`와 함께 호출**해 이벤트를 전파합니다!",
    "goal": "EventEmitter로 'xp' 이벤트에 리스너 2개(+v, +v*2)를 등록하고 emit('xp', n) 호출 후 누적 합을 반환하는 runBus(n)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runBus(n)\n• n = 10",
    "expectedOutput": "예시 1) runBus(10)\n     → 30  (10+20=30)",
    "starterCode": "function runBus(n) {\n  const map = new Map();\n  const on = (ev, fn) => { if (!map.has(ev)) map.set(ev, []); map.get(ev).push(fn); };\n  // 등록된 리스너 함수 fn을 전달받은 data 인자와 함께 호출하세요\n  const emit = (ev, data) => { (map.get(ev) || []).forEach(fn => ___(data)); };\n  let sum = 0;\n  on('xp', v => { sum += v; });\n  on('xp', v => { sum += v * 2; });\n  emit('xp', n);\n  return sum;\n}\n",
    "solutionCode": "function runBus(n) {\n  const map = new Map();\n  const on = (ev, fn) => { if (!map.has(ev)) map.set(ev, []); map.get(ev).push(fn); };\n  const emit = (ev, data) => { (map.get(ev) || []).forEach(fn => fn(data)); };\n  let sum = 0;\n  on('xp', v => { sum += v; });\n  on('xp', v => { sum += v * 2; });\n  emit('xp', n);\n  return sum;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runBus",
      "testCases": [
        {
          "args": [
            10
          ],
          "expected": 30,
          "description": "10+20=30"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "on(구독)과 emit(발행)의 연결",
        "body": "`emit`에서 `(map.get(ev) || []).forEach(fn => ___(data))`는 `'xp'` 이벤트에 등록된 두 함수 `v => { sum += v; }`와 `v => { sum += v * 2; }`를 차례로 꺼내 실행합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "리스너 배열 일괄 호출 예시",
        "body": "등록된 콜백들을 `forEach`로 모두 실행합니다.",
        "codeExample": "const listeners = [x => console.log(x), x => console.log(x * 2)];\nlisteners.forEach(cb => cb(10)); // 10, 20"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "호출할 콜백 변수명",
        "body": "`fn => ___(data)`에서 이미 `(data)`가 있으므로 빈칸에 `fn`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`emit('xp', n)`이 두 구독자에게 `fn(data)`로 값을 전달해 `n + n * 2 = 3n`이 누적됩니다.",
        "codeExample": "function runBus(n) {\n  const map = new Map();\n  const on = (ev, fn) => { if (!map.has(ev)) map.set(ev, []); map.get(ev).push(fn); };\n  const emit = (ev, data) => { (map.get(ev) || []).forEach(fn => fn(data)); };\n  let sum = 0;\n  on('xp', v => { sum += v; });\n  on('xp', v => { sum += v * 2; });\n  emit('xp', n);\n  return sum;\n}"
      }
    ],
    "sourceRef": "JavaScript J4B — Observer / Pub-Sub 패턴",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 구독 해제(off) 테스트",
      "story": "[변형 실습] 본 문제에서 익힌 'Observer / Pub-Sub 패턴' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "구독 해제 후 emit 시 합산되지 않는지 검증하는 runOff(n)을 작성하세요.",
      "providedData": "함수 구조: function runOff(n)\n• n = 15",
      "expectedOutput": "예시 1) runOff(15)\n     → 15  (해제 후 1회만 반영)",
      "starterCode": "function runOff(n) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function runOff(n) { const s = new Set(); let tot = 0; const h = v => { tot += v; }; s.add(h); s.forEach(f => f(n)); s.delete(h); s.forEach(f => f(n)); return tot; }",
      "grading": {
        "mode": "js_code",
        "functionName": "runOff",
        "testCases": [
          {
            "args": [
              15
            ],
            "expected": 15,
            "description": "해제 후 1회만 반영"
          }
        ]
      }
    }
  },
  {
    "id": "J4-7",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-pat",
    "sectionTitle": "프런트엔드 디자인 패턴 (EventEmitter · LRU 캐시 · FSM · Store)",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "O(1) LRU 캐시 구현 (Map 삽입 순서 활용)",
    "conceptTag": "LRU Cache · Map",
    "story": "JS의 **`Map`은 키를 삽입한 순서를 그대로 기억**합니다! 이 성질을 이용하면 **O(1) LRU(가장 오래 안 쓴 항목 삭제) 캐시**를 놀랍도록 간결하게 구현할 수 있습니다.\n용량(`cap`)을 초과했을 때 가장 오래된 첫 번째 키는 `m.keys()` 이터레이터에서 **첫 번째 값을 꺼내는 `.next().value`**로 O(1)에 구할 수 있습니다!",
    "goal": "용량 cap과 연산 ops([['put',k,v], ['get',k]])을 처리해 get 결과 배열(미스=-1)을 반환하는 runLRU(cap, ops)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runLRU(cap, ops)\n• cap = 2\n• ops = [[\"put\",1,10],[\"put\",2,20],[\"get\",1],[\"put\",3,30],[\"get\",2],[\"get\",3]]",
    "expectedOutput": "예시 1) runLRU(2, [[\"put\",1,10],[\"put\",2,20],[\"get\",1],[\"put\",3,30],[\"get\",2],[\"get\",3]])\n     → [10,-1,30]  (키 2 퇴출 확인)",
    "starterCode": "function runLRU(cap, ops) {\n  const m = new Map();\n  const out = [];\n  for (const [cmd, k, v] of ops) {\n    if (cmd === 'get') {\n      if (!m.has(k)) { out.push(-1); continue; }\n      const val = m.get(k); m.delete(k); m.set(k, val); out.push(val);\n    } else {\n      if (m.has(k)) m.delete(k);\n      m.set(k, v);\n      // Map.keys() 이터레이터에서 가장 오래된 첫 번째 항목을 꺼내는 메서드를 적으세요\n      if (m.size > cap) m.delete(m.keys().___().value);\n    }\n  }\n  return out;\n}\n",
    "solutionCode": "function runLRU(cap, ops) {\n  const m = new Map();\n  const out = [];\n  for (const [cmd, k, v] of ops) {\n    if (cmd === 'get') {\n      if (!m.has(k)) { out.push(-1); continue; }\n      const val = m.get(k); m.delete(k); m.set(k, val); out.push(val);\n    } else {\n      if (m.has(k)) m.delete(k);\n      m.set(k, v);\n      if (m.size > cap) m.delete(m.keys().next().value);\n    }\n  }\n  return out;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runLRU",
      "testCases": [
        {
          "args": [
            2,
            [
              [
                "put",
                1,
                10
              ],
              [
                "put",
                2,
                20
              ],
              [
                "get",
                1
              ],
              [
                "put",
                3,
                30
              ],
              [
                "get",
                2
              ],
              [
                "get",
                3
              ]
            ]
          ],
          "expected": [
            10,
            -1,
            30
          ],
          "description": "키 2 퇴출 확인"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "JavaScript 이터레이터의 첫 값 꺼내기",
        "body": "`m.keys()`는 삽입 순서대로 키를 돌려주는 이터레이터(Iterator)입니다. 이터레이터를 한 칸 전진시켜 `{ value, done }` 객체를 얻는 표준 메서드가 있습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "Map에서 가장 먼저 넣은 키 삭제하기",
        "body": "이터레이터의 `.next().value`는 첫 번째 키를 즉시 반환합니다.",
        "codeExample": "const m = new Map([['old', 1], ['new', 2]]);\nconst oldestKey = m.keys().next().value; // 'old'\nm.delete(oldestKey);"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "이터레이터 메서드 이름",
        "body": "`m.keys().___().value`의 빈칸에 `next`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`get`할 때마다 지우고 다시 `set`해 최신으로 보내므로, `m.keys().next().value`가 항상 가장 오래 사용되지 않은 키(LRU)를 가리킵니다.",
        "codeExample": "function runLRU(cap, ops) {\n  const m = new Map();\n  const out = [];\n  for (const [cmd, k, v] of ops) {\n    if (cmd === 'get') {\n      if (!m.has(k)) { out.push(-1); continue; }\n      const val = m.get(k); m.delete(k); m.set(k, val); out.push(val);\n    } else {\n      if (m.has(k)) m.delete(k);\n      m.set(k, v);\n      if (m.size > cap) m.delete(m.keys().next().value);\n    }\n  }\n  return out;\n}"
      }
    ],
    "sourceRef": "JavaScript J4B — LRU Cache · Map",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 최종 남은 캐시 키 목록",
      "story": "[변형 실습] 본 문제에서 익힌 'LRU Cache · Map' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "LRU 연산 후 남은 키 배열을 반환하는 lruKeys(cap, ops)를 작성하세요.",
      "providedData": "함수 구조: function lruKeys(cap, ops)\n• cap = 2\n• ops = [[\"a\",1],[\"b\",2],[\"a\",3],[\"c\",4]]",
      "expectedOutput": "예시 1) lruKeys(2, [[\"a\",1],[\"b\",2],[\"a\",3],[\"c\",4]])\n     → [\"a\",\"c\"]  (b 퇴출 후 [a, c])",
      "starterCode": "function lruKeys(cap, ops) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function lruKeys(cap, ops) { const m = new Map(); for (const [k, v] of ops) { if (m.has(k)) m.delete(k); m.set(k, v); if (m.size > cap) m.delete(m.keys().next().value); } return [...m.keys()]; }",
      "grading": {
        "mode": "js_code",
        "functionName": "lruKeys",
        "testCases": [
          {
            "args": [
              2,
              [
                [
                  "a",
                  1
                ],
                [
                  "b",
                  2
                ],
                [
                  "a",
                  3
                ],
                [
                  "c",
                  4
                ]
              ]
            ],
            "expected": [
              "a",
              "c"
            ],
            "description": "b 퇴출 후 [a, c]"
          }
        ]
      }
    }
  },
  {
    "id": "J4-8",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-pat",
    "sectionTitle": "프런트엔드 디자인 패턴 (EventEmitter · LRU 캐시 · FSM · Store)",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "유한 상태 머신 (FSM) 전이 엔진",
    "conceptTag": "State Machine",
    "story": "**유한 상태 머신(FSM: Finite State Machine)**은 `if/else` 스파게티 대신 **상태 전이표 `table[현재상태][이벤트] = 다음상태`**로 UI·게임 상태를 명확하게 제어하는 패턴입니다.\n정의되지 않은 이벤트가 들어오면 `?.`과 `?? state` 덕분에 현재 상태를 안전하게 유지합니다.",
    "goal": "초기 상태 init, 전이표 table({ 상태: { 이벤트: 다음상태 } }), 이벤트 배열 events를 순차 적용한 최종 상태를 반환하는 runFSM(init, table, events)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runFSM(init, table, events)\n• init = \"IDLE\"\n• table = {\"IDLE\":{\"START\":\"RUN\"},\"RUN\":{\"PASS\":\"DONE\",\"FAIL\":\"IDLE\"}}\n• events = [\"START\",\"PASS\"]",
    "expectedOutput": "예시 1) runFSM(\"IDLE\", {\"IDLE\":{\"START\":\"RUN\"},\"RUN\":{\"PASS\":\"DONE\",\"FAIL\":\"IDLE\"}}, [\"START\",\"PASS\"])\n     → \"DONE\"  (IDLE->RUN->DONE)",
    "starterCode": "function runFSM(init, table, events) {\n  let state = init;\n  for (const ev of events) {\n    // 현재 상태 table[state]에서 발생한 이벤트 변수(ev)에 해당하는 다음 상태를 조회하세요\n    state = table[state]?.[___] ?? state;\n  }\n  return state;\n}\n",
    "solutionCode": "function runFSM(init, table, events) {\n  let state = init;\n  for (const ev of events) {\n    state = table[state]?.[ev] ?? state;\n  }\n  return state;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runFSM",
      "testCases": [
        {
          "args": [
            "IDLE",
            {
              "IDLE": {
                "START": "RUN"
              },
              "RUN": {
                "PASS": "DONE",
                "FAIL": "IDLE"
              }
            },
            [
              "START",
              "PASS"
            ]
          ],
          "expected": "DONE",
          "description": "IDLE->RUN->DONE"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "2차원 전이 테이블 조회",
        "body": "예를 들어 `table['IDLE']['START']`가 `'RUNNING'`입니다. 반복문이 이벤트를 `ev`로 하나씩 꺼내고 있으므로 `table[state]`에서 `ev` 키를 조회하면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "FSM 테이블 전이 예시",
        "body": "옵셔널 대괄호 `?.[key]`로 없는 전이를 안전하게 무시합니다.",
        "codeExample": "const fsm = { OFF: { CLICK: 'ON' }, ON: { CLICK: 'OFF' } };\nlet cur = 'OFF';\ncur = fsm[cur]?.['CLICK'] ?? cur; // 'ON'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대괄호 안의 이벤트 변수명",
        "body": "`for (const ev of events)`의 변수명이 `ev`이므로 빈칸에 `ev`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`table[state]?.[ev] ?? state`가 유효한 이벤트면 다음 상태로 전이하고, 정의되지 않은 이벤트면 현 상태를 그대로 유지합니다.",
        "codeExample": "function runFSM(init, table, events) {\n  let state = init;\n  for (const ev of events) {\n    state = table[state]?.[ev] ?? state;\n  }\n  return state;\n}"
      }
    ],
    "sourceRef": "JavaScript J4B — State Machine",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 상태 이력 기록 FSM",
      "story": "[변형 실습] 본 문제에서 익힌 'State Machine' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "거쳐간 모든 상태 배열을 반환하는 traceFSM(init, table, events)을 작성하세요.",
      "providedData": "함수 구조: function traceFSM(init, table, events)\n• init = \"A\"\n• table = {\"A\":{\"go\":\"B\"}}\n• events = [\"go\",\"noop\"]",
      "expectedOutput": "예시 1) traceFSM(\"A\", {\"A\":{\"go\":\"B\"}}, [\"go\",\"noop\"])\n     → [\"A\",\"B\",\"B\"]  (상태 이력)",
      "starterCode": "function traceFSM(init, table, events) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function traceFSM(init, table, events) { const log = [init]; let s = init; for (const e of events) { s = table[s]?.[e] ?? s; log.push(s); } return log; }",
      "grading": {
        "mode": "js_code",
        "functionName": "traceFSM",
        "testCases": [
          {
            "args": [
              "A",
              {
                "A": {
                  "go": "B"
                }
              },
              [
                "go",
                "noop"
              ]
            ],
            "expected": [
              "A",
              "B",
              "B"
            ],
            "description": "상태 이력"
          }
        ]
      }
    }
  },
  {
    "id": "J4-9",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-pat",
    "sectionTitle": "프런트엔드 디자인 패턴 (EventEmitter · LRU 캐시 · FSM · Store)",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "미니 Redux 스토어 (createStore · dispatch)",
    "conceptTag": "Reducer · Unidirectional Flow",
    "story": "Redux / React `useReducer`의 핵심 원리인 **단방향 상태 흐름**입니다.\n현재 상태 `state`와 행동 객체 `act`를 순수 함수 **`reducer(state, act)`**에 통과시켜 항상 예측 가능한 다음 상태를 만들어 냅니다!",
    "goal": "actions([{'type':'INC','by':5}, {'type':'DEC','by':2}])를 순수 리듀서로 처리한 최종 count를 반환하는 runStore(init, actions)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runStore(init, actions)\n• init = 10\n• actions = [{\"type\":\"INC\",\"by\":5},{\"type\":\"DEC\",\"by\":3}]",
    "expectedOutput": "예시 1) runStore(10, [{\"type\":\"INC\",\"by\":5},{\"type\":\"DEC\",\"by\":3}])\n     → 12  (10+5-3=12)",
    "starterCode": "function runStore(init, actions) {\n  const reducer = (s, a) => {\n    if (a.type === 'INC') return s + (a.by ?? 1);\n    if (a.type === 'DEC') return s - (a.by ?? 1);\n    return s;\n  };\n  let state = init;\n  // 현재 state와 액션 act를 받아 다음 상태를 계산하는 함수 이름을 적으세요\n  for (const act of actions) state = ___(state, act);\n  return state;\n}\n",
    "solutionCode": "function runStore(init, actions) {\n  const reducer = (s, a) => {\n    if (a.type === 'INC') return s + (a.by ?? 1);\n    if (a.type === 'DEC') return s - (a.by ?? 1);\n    return s;\n  };\n  let state = init;\n  for (const act of actions) state = reducer(state, act);\n  return state;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runStore",
      "testCases": [
        {
          "args": [
            10,
            [
              {
                "type": "INC",
                "by": 5
              },
              {
                "type": "DEC",
                "by": 3
              }
            ]
          ],
          "expected": 12,
          "description": "10+5-3=12"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "(state, action) => nextState 순수 함수",
        "body": "바로 위에 `const reducer = (s, a) => { ... };`가 이미 정의되어 있습니다. 각 액션 `act`마다 이 함수를 호출해 `state`를 갱신하면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "액션 배열을 리듀서에 순차 적용하기",
        "body": "상태와 액션을 넘겨 새 상태를 받아오는 루프 패턴입니다.",
        "codeExample": "let s = 0;\nfor (const action of actions) {\n  s = reducer(s, action);\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "호출할 함수 이름",
        "body": "`state = ___(state, act);`의 빈칸에 `reducer`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "모든 액션이 `reducer(state, act)`를 거치며 INC/DEC를 순차 적용해 최종 상태를 결정론적으로 계산합니다.",
        "codeExample": "function runStore(init, actions) {\n  const reducer = (s, a) => {\n    if (a.type === 'INC') return s + (a.by ?? 1);\n    if (a.type === 'DEC') return s - (a.by ?? 1);\n    return s;\n  };\n  let state = init;\n  for (const act of actions) state = reducer(state, act);\n  return state;\n}"
      }
    ],
    "sourceRef": "JavaScript J4B — Reducer · Unidirectional Flow",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 미들웨어 로깅 카운트",
      "story": "[변형 실습] 본 문제에서 익힌 'Reducer · Unidirectional Flow' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "dispatch된 액션 개수를 반환하는 countActions(actions)를 작성하세요.",
      "providedData": "함수 구조: function countActions(actions)\n• actions = [{\"type\":\"A\"},{\"type\":\"B\"}]",
      "expectedOutput": "예시 1) countActions([{\"type\":\"A\"},{\"type\":\"B\"}])\n     → 2  (2개 액션)",
      "starterCode": "function countActions(actions) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function countActions(actions) { return actions.filter(a => a && typeof a.type === 'string').length; }",
      "grading": {
        "mode": "js_code",
        "functionName": "countActions",
        "testCases": [
          {
            "args": [
              [
                {
                  "type": "A"
                },
                {
                  "type": "B"
                }
              ]
            ],
            "expected": 2,
            "description": "2개 액션"
          }
        ]
      }
    }
  },
  {
    "id": "J4-10",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-pat",
    "sectionTitle": "프런트엔드 디자인 패턴 (EventEmitter · LRU 캐시 · FSM · Store)",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "J4B 보스: 타임스탬프 기반 스로틀(Throttle) 시뮬레이터",
    "conceptTag": "Rate Limiting · Sliding Timestamp",
    "story": "J4B 디자인 패턴 보스전입니다! 스크롤·클릭 폭주를 제어하는 **스로틀(Throttle)**은 '마지막 실행 시각 `last`로부터 최소 대기 시간(`waitMs`) 이상 지났을 때만' 새 이벤트를 통과시키는 기법입니다.",
    "goal": "클릭 시각 배열 timestamps(오름차순 ms)와 쿨타임 waitMs에 대해 실제로 실행이 허용된 시각 배열을 반환하는 simulateThrottle(timestamps, waitMs)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function simulateThrottle(timestamps, waitMs)\n• timestamps = [0,100,250,300,600]\n• waitMs = 300",
    "expectedOutput": "예시 1) simulateThrottle([0,100,250,300,600], 300)\n     → [0,300,600]  (300ms 간격만 실행)",
    "starterCode": "function simulateThrottle(timestamps, waitMs) {\n  const fired = [];\n  let last = -Infinity;\n  for (const t of timestamps) {\n    // 마지막 실행 이후 경과 시간(t - last)과 비교할 대기 시간 매개변수를 적으세요\n    if (t - last >= ___) {\n      fired.push(t);\n      last = t;\n    }\n  }\n  return fired;\n}\n",
    "solutionCode": "function simulateThrottle(timestamps, waitMs) {\n  const fired = [];\n  let last = -Infinity;\n  for (const t of timestamps) {\n    if (t - last >= waitMs) {\n      fired.push(t);\n      last = t;\n    }\n  }\n  return fired;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "simulateThrottle",
      "testCases": [
        {
          "args": [
            [
              0,
              100,
              250,
              300,
              600
            ],
            300
          ],
          "expected": [
            0,
            300,
            600
          ],
          "description": "300ms 간격만 실행"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "스로틀 경과 시간 조건",
        "body": "현재 시각 `t`에서 직전 실행 시각 `last`를 뺀 값(`t - last`)이 대기 시간 이상(`>=`)이면 실행 목록 `fired`에 기록하고 `last = t`로 갱신합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "100ms 간격 스로틀 추적 예시",
        "body": "0ms 실행 → 50ms(차이 50 < 100 무시) → 120ms(차이 120 >= 100 실행!).",
        "codeExample": "if (now - lastFired >= cooldown) {\n  lastFired = now;\n  run();\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대기 시간 매개변수 이름",
        "body": "함수 매개변수가 `(timestamps, waitMs)`이므로 빈칸에 `waitMs`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`last = -Infinity` 덕분에 첫 이벤트는 무조건 실행되고, 이후 `t - last >= waitMs`를 만족하는 시점만 정확히 통과합니다.",
        "codeExample": "function simulateThrottle(timestamps, waitMs) {\n  const fired = [];\n  let last = -Infinity;\n  for (const t of timestamps) {\n    if (t - last >= waitMs) {\n      fired.push(t);\n      last = t;\n    }\n  }\n  return fired;\n}"
      }
    ],
    "sourceRef": "JavaScript J4B — Rate Limiting · Sliding Timestamp",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 디바운스 시뮬레이터",
      "story": "[변형 실습] 본 문제에서 익힌 'Rate Limiting · Sliding Timestamp' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "다음 입력까지 waitMs 이상 조용할 때만 마지막 시각을 기록하는 simDebounce(ts, waitMs)를 작성하세요.",
      "providedData": "함수 구조: function simDebounce(ts, waitMs)\n• ts = [0,100,500,550]\n• waitMs = 200",
      "expectedOutput": "예시 1) simDebounce([0,100,500,550], 200)\n     → [100,550]  (200ms 디바운스)",
      "starterCode": "function simDebounce(ts, waitMs) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function simDebounce(ts, waitMs) { const out = []; for (let i = 0; i < ts.length; i++) if (i === ts.length - 1 || ts[i + 1] - ts[i] >= waitMs) out.push(ts[i]); return out; }",
      "grading": {
        "mode": "js_code",
        "functionName": "simDebounce",
        "testCases": [
          {
            "args": [
              [
                0,
                100,
                500,
                550
              ],
              200
            ],
            "expected": [
              100,
              550
            ],
            "description": "200ms 디바운스"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "J4B 스크립트 수호자",
      "title": "JavaScript J4B 보스",
      "maxHp": 190,
      "introLine": "Rate Limiting · Sliding Timestamp 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J4-11",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-algo",
    "sectionTitle": "고급 알고리즘 (병합 정렬 · 구간 병합 · 2D BFS · 동전 DP)",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "분할 정복 병합 정렬 (Merge Sort)",
    "conceptTag": "Merge Sort O(n log n)",
    "story": "**병합 정렬(Merge Sort)**은 배열을 반으로 계속 쪼개 정렬한 뒤, 이미 정렬된 두 배열 `L`과 `R`의 맨 앞 원소를 비교하며 하나로 합치는 **안정 O(n log n) 분할 정복 정렬**입니다.\n왼쪽 `L[i]`가 작거나 같으면 `L[i++]`를 꺼내고, 오른쪽 `R[j]`가 더 작으면 `R`에서 꺼내며 오른쪽 포인터도 1 전진시켜야 합니다!",
    "goal": "숫자 배열 arr을 병합 정렬로 오름차순 정렬해 반환하는 mergeSort(arr)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function mergeSort(arr)\n• arr = [5,2,9,1,5,6]",
    "expectedOutput": "예시 1) mergeSort([5,2,9,1,5,6])\n     → [1,2,5,5,6,9]  (병합 정렬)",
    "starterCode": "function mergeSort(arr) {\n  if (arr.length <= 1) return arr;\n  const mid = Math.floor(arr.length / 2);\n  const L = mergeSort(arr.slice(0, mid)), R = mergeSort(arr.slice(mid));\n  const res = []; let i = 0, j = 0;\n  // R[j]를 꺼낸 뒤 다음 원소로 이동하도록 후위 증가 표현(j++)을 적으세요\n  while (i < L.length && j < R.length) res.push(L[i] <= R[j] ? L[i++] : R[___]);\n  return [...res, ...L.slice(i), ...R.slice(j)];\n}\n",
    "solutionCode": "function mergeSort(arr) {\n  if (arr.length <= 1) return arr;\n  const mid = Math.floor(arr.length / 2);\n  const L = mergeSort(arr.slice(0, mid)), R = mergeSort(arr.slice(mid));\n  const res = []; let i = 0, j = 0;\n  while (i < L.length && j < R.length) res.push(L[i] <= R[j] ? L[i++] : R[j++]);\n  return [...res, ...L.slice(i), ...R.slice(j)];\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "mergeSort",
      "testCases": [
        {
          "args": [
            [
              5,
              2,
              9,
              1,
              5,
              6
            ]
          ],
          "expected": [
            1,
            2,
            5,
            5,
            6,
            9
          ],
          "description": "병합 정렬"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "L[i++]와 대칭되는 오른쪽 포인터 이동",
        "body": "바로 왼쪽 분기를 보세요! `L[i <= R[j] ? L[i++] : R[___]]`에서 왼쪽을 선택하면 `L[i++]`로 값을 꺼냄과 동시에 `i`를 1 늘립니다. 오른쪽도 `j`로 똑같이 처리해야 무한 루프가 안 납니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "두 정렬 배열 투 포인터 병합 예시",
        "body": "작은 쪽 배열에서 값을 꺼내고 해당 인덱스를 1 증가시킵니다.",
        "codeExample": "while (i < A.length && j < B.length) {\n  merged.push(A[i] <= B[j] ? A[i++] : B[j++]);\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "후위 증가 인덱스",
        "body": "`R[___]`의 빈칸에 `j++`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`R[j++]`로 작은 원소를 차례로 담고 남은 조각 `[...L.slice(i), ...R.slice(j)]`을 이어 붙여 O(n log n) 병합 정렬을 완성합니다.",
        "codeExample": "function mergeSort(arr) {\n  if (arr.length <= 1) return arr;\n  const mid = Math.floor(arr.length / 2);\n  const L = mergeSort(arr.slice(0, mid)), R = mergeSort(arr.slice(mid));\n  const res = []; let i = 0, j = 0;\n  while (i < L.length && j < R.length) res.push(L[i] <= R[j] ? L[i++] : R[j++]);\n  return [...res, ...L.slice(i), ...R.slice(j)];\n}"
      }
    ],
    "sourceRef": "JavaScript J4C — Merge Sort O(n log n)",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 정렬된 두 배열 병합",
      "story": "[변형 실습] 본 문제에서 익힌 'Merge Sort O(n log n)' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "두 정렬 배열 a, b를 합쳐 정렬 배열을 반환하는 mergeTwo(a, b)를 작성하세요.",
      "providedData": "함수 구조: function mergeTwo(a, b)\n• a = [1,4]\n• b = [2,3,5]",
      "expectedOutput": "예시 1) mergeTwo([1,4], [2,3,5])\n     → [1,2,3,4,5]  (두 정렬 배열 병합)",
      "starterCode": "function mergeTwo(a, b) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function mergeTwo(a, b) { const r = []; let i = 0, j = 0; while (i < a.length && j < b.length) r.push(a[i] <= b[j] ? a[i++] : b[j++]); return [...r, ...a.slice(i), ...b.slice(j)]; }",
      "grading": {
        "mode": "js_code",
        "functionName": "mergeTwo",
        "testCases": [
          {
            "args": [
              [
                1,
                4
              ],
              [
                2,
                3,
                5
              ]
            ],
            "expected": [
              1,
              2,
              3,
              4,
              5
            ],
            "description": "두 정렬 배열 병합"
          }
        ]
      }
    }
  },
  {
    "id": "J4-12",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-algo",
    "sectionTitle": "고급 알고리즘 (병합 정렬 · 구간 병합 · 2D BFS · 동전 DP)",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "겹치는 시간 구간 병합 (Merge Intervals)",
    "conceptTag": "구간 정렬 · 병합",
    "story": "캘린더 회의 일정이나 예약 시간을 합치는 **구간 병합(Merge Intervals)** 알고리즘입니다.\n시작 시간으로 먼저 정렬한 뒤, 새 구간 `[s, e]`의 시작 `s`가 직전 구간 끝 `last[1]` 이하이면 두 구간이 겹치므로 **끝 시간을 둘 중 더 큰 값으로 확장**합니다!",
    "goal": "구간 배열 intervals([[s, e], ...])에서 겹치거나 맞닿은 구간을 병합해 반환하는 mergeIntervals(intervals)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function mergeIntervals(intervals)\n• intervals = [[1,3],[2,6],[8,10],[15,18]]",
    "expectedOutput": "예시 1) mergeIntervals([[1,3],[2,6],[8,10],[15,18]])\n     → [[1,6],[8,10],[15,18]]  (구간 병합)",
    "starterCode": "function mergeIntervals(intervals) {\n  if (!intervals.length) return [];\n  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);\n  const res = [[...sorted[0]]];\n  for (let i = 1; i < sorted.length; i++) {\n    const last = res[res.length - 1], [s, e] = sorted[i];\n    // 직전 끝(last[1])과 비교해 더 큰 끝 시간을 고를 새 구간의 끝 변수를 적으세요\n    if (s <= last[1]) last[1] = Math.max(last[1], ___);\n    else res.push([s, e]);\n  }\n  return res;\n}\n",
    "solutionCode": "function mergeIntervals(intervals) {\n  if (!intervals.length) return [];\n  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);\n  const res = [[...sorted[0]]];\n  for (let i = 1; i < sorted.length; i++) {\n    const last = res[res.length - 1], [s, e] = sorted[i];\n    if (s <= last[1]) last[1] = Math.max(last[1], e);\n    else res.push([s, e]);\n  }\n  return res;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "mergeIntervals",
      "testCases": [
        {
          "args": [
            [
              [
                1,
                3
              ],
              [
                2,
                6
              ],
              [
                8,
                10
              ],
              [
                15,
                18
              ]
            ]
          ],
          "expected": [
            [
              1,
              6
            ],
            [
              8,
              10
            ],
            [
              15,
              18
            ]
          ],
          "description": "구간 병합"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "왜 Math.max(last[1], 새끝)이 필요할까?",
        "body": "`[1, 10]` 뒤에 `[2, 5]`가 올 수도 있습니다! 무조건 `last[1] = e`로 덮어쓰면 `[1, 5]`로 줄어드는 버그가 생기므로, 기존 끝 `last[1]`과 새 끝 `e` 중 더 큰 값을 취해야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "겹치는 구간 끝 시간 확장 예시",
        "body": "`[1, 4]`와 `[2, 6]`이 겹치면 끝 시간은 `Math.max(4, 6) = 6`이 됩니다.",
        "codeExample": "const [start, end] = nextRange;\nif (start <= prev[1]) prev[1] = Math.max(prev[1], end);"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "구조분해된 끝 시간 변수명",
        "body": "바로 윗줄에서 `const [s, e] = sorted[i];`로 선언했으므로 빈칸에 `e`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`Math.max(last[1], e)`로 포함 관계(`[[1,10],[2,5]]`)와 부분 겹침(`[[1,3],[2,6]]`)을 모두 완벽하게 병합합니다.",
        "codeExample": "function mergeIntervals(intervals) {\n  if (!intervals.length) return [];\n  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);\n  const res = [[...sorted[0]]];\n  for (let i = 1; i < sorted.length; i++) {\n    const last = res[res.length - 1], [s, e] = sorted[i];\n    if (s <= last[1]) last[1] = Math.max(last[1], e);\n    else res.push([s, e]);\n  }\n  return res;\n}"
      }
    ],
    "sourceRef": "JavaScript J4C — 구간 정렬 · 병합",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 최대 겹침 없이 회의 최대 개수",
      "story": "[변형 실습] 본 문제에서 익힌 '구간 정렬 · 병합' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "겹치지 않게 선택할 수 있는 최대 구간 수를 반환하는 maxMeetings(ivs)를 작성하세요.",
      "providedData": "함수 구조: function maxMeetings(ivs)\n• ivs = [[1,3],[2,4],[3,5]]",
      "expectedOutput": "예시 1) maxMeetings([[1,3],[2,4],[3,5]])\n     → 2  (최대 2개)",
      "starterCode": "function maxMeetings(ivs) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function maxMeetings(ivs) { const s = [...ivs].sort((a, b) => a[1] - b[1]); let cnt = 0, end = -Infinity; for (const [a, b] of s) if (a >= end) { cnt++; end = b; } return cnt; }",
      "grading": {
        "mode": "js_code",
        "functionName": "maxMeetings",
        "testCases": [
          {
            "args": [
              [
                [
                  1,
                  3
                ],
                [
                  2,
                  4
                ],
                [
                  3,
                  5
                ]
              ]
            ],
            "expected": 2,
            "description": "최대 2개"
          }
        ]
      }
    }
  },
  {
    "id": "J4-13",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-algo",
    "sectionTitle": "고급 알고리즘 (병합 정렬 · 구간 병합 · 2D BFS · 동전 DP)",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "최대 K종 문자 허용 최장 부분문자열 (가변 윈도우 + Map)",
    "conceptTag": "Sliding Window At-Most-K · Map",
    "story": "중급의 고정 슬라이딩 윈도우에서 한 단계 진화한 **가변 크기 슬라이딩 윈도우 + Map 빈도 관리** 패턴입니다.\n오른쪽 포인터 `r`을 늘리며 문자를 `cnt` Map에 추가하다가, **창 안의 서로 다른 문자 종류 수(`cnt.size`)가 허용치 `k`를 초과하는 순간** 왼쪽 포인터 `l`을 당겨 조건을 다시 맞춥니다!",
    "goal": "문자열 s와 정수 k가 주어질 때 서로 다른 문자가 최대 k개 이하인 가장 긴 연속 부분문자열의 길이를 반환하는 longestAtMostK(s, k)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function longestAtMostK(s, k)\n• s = \"eceba\"\n• k = 2",
    "expectedOutput": "예시 1) longestAtMostK(\"eceba\", 2)\n     → 3  (ece -> 길이 3)\n예시 2) longestAtMostK(\"aaabbbcc\", 2)\n     → 6  (aaabbb -> 길이 6)\n예시 3) longestAtMostK(\"abc\", 0)\n     → 0  (k=0 -> 0)",
    "starterCode": "function longestAtMostK(s, k) {\n  if (k <= 0) return 0;\n  const cnt = new Map();\n  let l = 0, best = 0;\n  for (let r = 0; r < s.length; r++) {\n    cnt.set(s[r], (cnt.get(s[r]) || 0) + 1);\n    // 창 안의 고유 문자 수(cnt.size)가 넘지 말아야 할 최대 허용 종류 변수를 적으세요\n    while (cnt.size > ___) {\n      const lc = s[l++];\n      const nv = cnt.get(lc) - 1;\n      if (nv === 0) cnt.delete(lc); else cnt.set(lc, nv);\n    }\n    best = Math.max(best, r - l + 1);\n  }\n  return best;\n}\n",
    "solutionCode": "function longestAtMostK(s, k) {\n  if (k <= 0) return 0;\n  const cnt = new Map();\n  let l = 0, best = 0;\n  for (let r = 0; r < s.length; r++) {\n    cnt.set(s[r], (cnt.get(s[r]) || 0) + 1);\n    while (cnt.size > k) {\n      const lc = s[l++];\n      const nv = cnt.get(lc) - 1;\n      if (nv === 0) cnt.delete(lc); else cnt.set(lc, nv);\n    }\n    best = Math.max(best, r - l + 1);\n  }\n  return best;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "longestAtMostK",
      "testCases": [
        {
          "args": [
            "eceba",
            2
          ],
          "expected": 3,
          "description": "ece -> 길이 3"
        },
        {
          "args": [
            "aaabbbcc",
            2
          ],
          "expected": 6,
          "description": "aaabbb -> 길이 6"
        },
        {
          "args": [
            "abc",
            0
          ],
          "expected": 0,
          "description": "k=0 -> 0"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "가변 윈도우 축소(while) 조건",
        "body": "`cnt` Map의 `cnt.size`는 현재 창 `[l..r]` 안에 들어있는 고유 문자의 종류 수입니다. 이 값이 허용 한도를 넘어서면 `while` 루프로 왼쪽 문자를 빼며 창을 줄여야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "최대 limit종 허용 윈도우 축소 패턴",
        "body": "고유 키 개수가 limit 이하가 될 때까지 왼쪽 포인터를 전진시킵니다.",
        "codeExample": "while (charCount.size > limit) {\n  // s[left++] 빈도 1 감소, 0이면 delete\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "허용 문자 종류 매개변수",
        "body": "함수 매개변수가 `(s, k)`이므로 `while (cnt.size > k)`가 되도록 빈칸에 `k`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`cnt.size > k`일 때만 왼쪽을 줄이므로 항상 '최대 k종 문자' 조건을 유지하며 최장 길이 `r - l + 1`을 O(n)에 찾습니다.",
        "codeExample": "function longestAtMostK(s, k) {\n  if (k <= 0) return 0;\n  const cnt = new Map();\n  let l = 0, best = 0;\n  for (let r = 0; r < s.length; r++) {\n    cnt.set(s[r], (cnt.get(s[r]) || 0) + 1);\n    while (cnt.size > k) {\n      const lc = s[l++];\n      const nv = cnt.get(lc) - 1;\n      if (nv === 0) cnt.delete(lc); else cnt.set(lc, nv);\n    }\n    best = Math.max(best, r - l + 1);\n  }\n  return best;\n}"
      }
    ],
    "sourceRef": "JavaScript J4C — Sliding Window At-Most-K · Map",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 정확히 모든 문자 고유 최장 길이",
      "story": "[변형 실습] 본 문제에서 익힌 'Sliding Window At-Most-K · Map' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "중복 문자가 없는 최장 부분문자열 길이를 반환하는 longestUniqueSubstr(s)를 작성하세요.",
      "providedData": "함수 구조: function longestUniqueSubstr(s)\n• s = \"abcabcbb\"",
      "expectedOutput": "예시 1) longestUniqueSubstr(\"abcabcbb\")\n     → 3  (abc -> 3)\n예시 2) longestUniqueSubstr(\"pwwkew\")\n     → 3  (wke -> 3)",
      "starterCode": "function longestUniqueSubstr(s) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function longestUniqueSubstr(s) { const last = new Map(); let l = 0, best = 0; for (let r = 0; r < s.length; r++) { if (last.has(s[r]) && last.get(s[r]) >= l) l = last.get(s[r]) + 1; last.set(s[r], r); best = Math.max(best, r - l + 1); } return best; }",
      "grading": {
        "mode": "js_code",
        "functionName": "longestUniqueSubstr",
        "testCases": [
          {
            "args": [
              "abcabcbb"
            ],
            "expected": 3,
            "description": "abc -> 3"
          },
          {
            "args": [
              "pwwkew"
            ],
            "expected": 3,
            "description": "wke -> 3"
          }
        ]
      }
    }
  },
  {
    "id": "J4-14",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-algo",
    "sectionTitle": "고급 알고리즘 (병합 정렬 · 구간 병합 · 2D BFS · 동전 DP)",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "2D 미로 최단 거리 (BFS)",
    "conceptTag": "2D Grid BFS",
    "story": "2차원 격자 미로에서 출발지 `(0, 0)`부터 도착지 `(R-1, C-1)`까지의 **최단 거리**를 구할 때는 **너비 우선 탐색(BFS)**을 사용합니다.\n문제 규칙상 `0`은 지나갈 수 있는 길이고 `1`은 벽입니다. 상하좌우 4방향으로 이동할 때 범위 안 + **길(0)** + 미방문 칸만 큐에 넣습니다!",
    "goal": "2차원 격자 grid에서 (0,0)→(R-1,C-1) 최단 거리(이동 횟수, 도달 불가 시 -1)를 반환하는 shortestMaze(grid)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function shortestMaze(grid)\n• grid = [[0,0,0],[1,1,0],[0,0,0]]",
    "expectedOutput": "예시 1) shortestMaze([[0,0,0],[1,1,0],[0,0,0]])\n     → 4  (최단 4칸)",
    "starterCode": "function shortestMaze(grid) {\n  const R = grid.length, C = grid[0].length;\n  if (grid[0][0] === 1) return -1;\n  const q = [[0, 0, 0]], vis = new Set(['0,0']);\n  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];\n  for (let h = 0; h < q.length; h++) {\n    const [r, c, d] = q[h];\n    if (r === R - 1 && c === C - 1) return d;\n    for (const [dr, dc] of dirs) {\n      const nr = r + dr, nc = c + dc, key = `${nr},${nc}`;\n      // 격자에서 벽(1)이 아니라 '이동 가능한 길'을 뜻하는 숫자 값을 적으세요\n      if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === ___ && !vis.has(key)) {\n        vis.add(key); q.push([nr, nc, d + 1]);\n      }\n    }\n  }\n  return -1;\n}\n",
    "solutionCode": "function shortestMaze(grid) {\n  const R = grid.length, C = grid[0].length;\n  if (grid[0][0] === 1) return -1;\n  const q = [[0, 0, 0]], vis = new Set(['0,0']);\n  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];\n  for (let h = 0; h < q.length; h++) {\n    const [r, c, d] = q[h];\n    if (r === R - 1 && c === C - 1) return d;\n    for (const [dr, dc] of dirs) {\n      const nr = r + dr, nc = c + dc, key = `${nr},${nc}`;\n      if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 0 && !vis.has(key)) {\n        vis.add(key); q.push([nr, nc, d + 1]);\n      }\n    }\n  }\n  return -1;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "shortestMaze",
      "testCases": [
        {
          "args": [
            [
              [
                0,
                0,
                0
              ],
              [
                1,
                1,
                0
              ],
              [
                0,
                0,
                0
              ]
            ]
          ],
          "expected": 4,
          "description": "최단 4칸"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "2D BFS 이동 가능 조건 3가지",
        "body": "1) 격자 경계 안쪽 (`0 <= nr < R`, `0 <= nc < C`), 2) 벽이 아닌 통로 칸 (`grid[nr][nc] === 길값`), 3) 아직 방문하지 않은 칸 (`!vis.has(key)`)."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "미로 통로 검사 예시",
        "body": "코드 3번째 줄 `if (grid[0][0] === 1) return -1;`에서 벽이 1임을 확인할 수 있습니다.",
        "codeExample": "const isWalkable = grid[nr][nc] === 0;\nif (isWalkable && !visited.has(key)) {\n  visited.add(key);\n  queue.push([nr, nc, dist + 1]);\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "통로를 나타내는 숫자",
        "body": "`grid[nr][nc] === ___`의 빈칸에 `0`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "BFS가 거리 `d`가 가까운 칸부터 차례로 `grid[nr][nc] === 0`인 길을 확장하므로, 목표 칸에 처음 닿는 순간이 곧 최단 거리입니다.",
        "codeExample": "function shortestMaze(grid) {\n  const R = grid.length, C = grid[0].length;\n  if (grid[0][0] === 1) return -1;\n  const q = [[0, 0, 0]], vis = new Set(['0,0']);\n  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];\n  for (let h = 0; h < q.length; h++) {\n    const [r, c, d] = q[h];\n    if (r === R - 1 && c === C - 1) return d;\n    for (const [dr, dc] of dirs) {\n      const nr = r + dr, nc = c + dc, key = `${nr},${nc}`;\n      if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 0 && !vis.has(key)) {\n        vis.add(key); q.push([nr, nc, d + 1]);\n      }\n    }\n  }\n  return -1;\n}"
      }
    ],
    "sourceRef": "JavaScript J4C — 2D Grid BFS",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 섬(1 연결요소) 개수 세기",
      "story": "[변형 실습] 본 문제에서 익힌 '2D Grid BFS' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "1로 이루어진 상하좌우 연결 섬 개수를 반환하는 countIslands(grid)를 작성하세요.",
      "providedData": "함수 구조: function countIslands(grid)\n• grid = [[1,1,0],[0,1,0],[0,0,1]]",
      "expectedOutput": "예시 1) countIslands([[1,1,0],[0,1,0],[0,0,1]])\n     → 2  (섬 2개)",
      "starterCode": "function countIslands(grid) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function countIslands(grid) { const g = grid.map(r => [...r]); let cnt = 0; const dfs = (r,c) => { if(r<0||c<0||r>=g.length||c>=g[0].length||g[r][c]!==1) return; g[r][c]=0; dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1); }; for(let r=0;r<g.length;r++) for(let c=0;c<g[0].length;c++) if(g[r][c]===1){cnt++;dfs(r,c);} return cnt; }",
      "grading": {
        "mode": "js_code",
        "functionName": "countIslands",
        "testCases": [
          {
            "args": [
              [
                [
                  1,
                  1,
                  0
                ],
                [
                  0,
                  1,
                  0
                ],
                [
                  0,
                  0,
                  1
                ]
              ]
            ],
            "expected": 2,
            "description": "섬 2개"
          }
        ]
      }
    }
  },
  {
    "id": "J4-15",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-algo",
    "sectionTitle": "고급 알고리즘 (병합 정렬 · 구간 병합 · 2D BFS · 동전 DP)",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "J4C 보스: 최소 동전 거스름돈 (DP)",
    "conceptTag": "Dynamic Programming · Coin Change",
    "story": "J4C 알고리즘 보스전 — **동적 계획법(DP) 최소 동전 거스름돈**입니다!\n`dp[a]`는 '금액 `a`를 만드는 최소 동전 개수'를 뜻합니다. 지금 동전 `c` 하나를 마지막으로 쓴다고 생각하면, **그 직전에 만들어야 했던 나머지 금액은 `a - c`**이므로 `dp[a - c] + 1`과 비교해 더 작은 값을 고릅니다!",
    "goal": "동전 배열 coins로 금액 amount를 만드는 최소 동전 개수(불가능하면 -1)를 반환하는 minCoins(coins, amount)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function minCoins(coins, amount)\n• coins = [1,3,4]\n• amount = 6",
    "expectedOutput": "예시 1) minCoins([1,3,4], 6)\n     → 2  (3+3=6 -> 2개)\n예시 2) minCoins([2], 3)\n     → -1  (불가능)",
    "starterCode": "function minCoins(coins, amount) {\n  const dp = Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let a = 1; a <= amount; a++) {\n    for (const c of coins) {\n      // 동전 c를 1개 사용하기 직전의 남은 금액 인덱스를 빈칸(___)에 적으세요\n      if (a >= c) dp[a] = Math.min(dp[a], dp[___] + 1);\n    }\n  }\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}\n",
    "solutionCode": "function minCoins(coins, amount) {\n  const dp = Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let a = 1; a <= amount; a++) {\n    for (const c of coins) {\n      if (a >= c) dp[a] = Math.min(dp[a], dp[a - c] + 1);\n    }\n  }\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "minCoins",
      "testCases": [
        {
          "args": [
            [
              1,
              3,
              4
            ],
            6
          ],
          "expected": 2,
          "description": "3+3=6 -> 2개"
        },
        {
          "args": [
            [
              2
            ],
            3
          ],
          "expected": -1,
          "description": "불가능"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "점화식 dp[a] = min(dp[a], dp[이전금액] + 1)",
        "body": "예를 들어 목표 금액이 `a = 11`이고 `c = 5`원 동전을 1개 쓴다면, 나머지 `6`원(`11 - 5`)을 만드는 최소 개수에 지금 동전 `+ 1`을 더하면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "동전 DP 점화식 추적",
        "body": "금액 0원은 0개(`dp[0] = 0`)에서 출발해 1원부터 차례로 채워 올라갑니다.",
        "codeExample": "// coins = [1, 3, 4], amount = 6\n// dp[6] = min(dp[6-1]+1, dp[6-3]+1, dp[6-4]+1)\n//       = min(dp[5]+1, dp[3]+1, dp[2]+1) = 2 (3원+3원)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "직전 금액 인덱스 식",
        "body": "`dp[___] + 1`의 빈칸에 `a - c`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "모든 금액 `1..amount`에 대해 `dp[a - c] + 1`의 최솟값을 누적해 최적 동전 개수를 구하고, 불가능하면 `-1`을 반환합니다.",
        "codeExample": "function minCoins(coins, amount) {\n  const dp = Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let a = 1; a <= amount; a++) {\n    for (const c of coins) {\n      if (a >= c) dp[a] = Math.min(dp[a], dp[a - c] + 1);\n    }\n  }\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}"
      }
    ],
    "sourceRef": "JavaScript J4C — Dynamic Programming · Coin Change",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 계단 오르기 경우의 수",
      "story": "[변형 실습] 본 문제에서 익힌 'Dynamic Programming · Coin Change' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "1칸 또는 2칸씩 n계단을 오르는 방법 수를 반환하는 climbStairs(n)을 작성하세요.",
      "providedData": "함수 구조: function climbStairs(n)\n• n = 5",
      "expectedOutput": "예시 1) climbStairs(5)\n     → 8  (5계단 -> 8가지)",
      "starterCode": "function climbStairs(n) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function climbStairs(n) { let a = 1, b = 1; for (let i = 2; i <= n; i++) [a, b] = [b, a + b]; return b; }",
      "grading": {
        "mode": "js_code",
        "functionName": "climbStairs",
        "testCases": [
          {
            "args": [
              5
            ],
            "expected": 8,
            "description": "5계단 -> 8가지"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "J4C 스크립트 수호자",
      "title": "JavaScript J4C 보스",
      "maxHp": 190,
      "introLine": "Dynamic Programming · Coin Change 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J4-16",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-graph",
    "sectionTitle": "그래프·트라이·파서 (위상 정렬 · Trie · 중위 수식 파서 · 다익스트라 · 배낭 DP)",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "위상 정렬로 선수과목 순서 결정 (Kahn)",
    "conceptTag": "Topological Sort · DAG",
    "story": "대학교 선수과목이나 빌드 의존성 순서를 판별하는 **Kahn 위상 정렬(Topological Sort)** 알고리즘입니다.\n`indeg[v]`는 '과목 `v`를 듣기 전에 먼저 끝내야 하는 남은 선수과목 수(진입차수)'입니다. 선수과목 하나를 완료할 때마다 `--indeg[nxt]`로 1 줄이고, **남은 선수과목이 `0`개가 된 순간** 수강 가능 큐 `q`에 넣습니다!",
    "goal": "노드 수 n(0..n-1)과 선행 간선 edges가 주어질 때 모든 과목을 이수할 수 있으면 true, 사이클이 있으면 false를 반환하는 canFinishCourses(n, edges)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function canFinishCourses(n, edges)\n• n = 3\n• edges = [[0,1],[1,2]]",
    "expectedOutput": "예시 1) canFinishCourses(3, [[0,1],[1,2]])\n     → true  (DAG 이수 가능)\n예시 2) canFinishCourses(2, [[0,1],[1,0]])\n     → false  (순환 사이클)",
    "starterCode": "function canFinishCourses(n, edges) {\n  const adj = Array.from({ length: n }, () => []), indeg = Array(n).fill(0);\n  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }\n  const q = [];\n  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);\n  let done = 0;\n  for (let h = 0; h < q.length; h++) {\n    done++;\n    // 남은 선수과목 수(--indeg[nxt])가 몇 개가 되었을 때 큐에 넣을지 숫자를 적으세요\n    for (const nxt of adj[q[h]]) if (--indeg[nxt] === ___) q.push(nxt);\n  }\n  return done === n;\n}\n",
    "solutionCode": "function canFinishCourses(n, edges) {\n  const adj = Array.from({ length: n }, () => []), indeg = Array(n).fill(0);\n  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }\n  const q = [];\n  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);\n  let done = 0;\n  for (let h = 0; h < q.length; h++) {\n    done++;\n    for (const nxt of adj[q[h]]) if (--indeg[nxt] === 0) q.push(nxt);\n  }\n  return done === n;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "canFinishCourses",
      "testCases": [
        {
          "args": [
            3,
            [
              [
                0,
                1
              ],
              [
                1,
                2
              ]
            ]
          ],
          "expected": true,
          "description": "DAG 이수 가능"
        },
        {
          "args": [
            2,
            [
              [
                0,
                1
              ],
              [
                1,
                0
              ]
            ]
          ],
          "expected": false,
          "description": "순환 사이클"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "진입차수(in-degree)가 0일 때 수강 가능",
        "body": "위쪽 초기화 `if (indeg[i] === 0) q.push(i);`를 보세요! 선수과목이 하나도 안 남은 과목부터 큐에 들어갑니다. 순환(사이클)이 있으면 끝까지 진입차수가 0이 안 되어 `done < n`이 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "Kahn 위상 정렬 차수 감소 패턴",
        "body": "선행 작업이 끝날 때마다 후행 작업의 남은 의존성 수를 1 줄입니다.",
        "codeExample": "for (const next of graph[cur]) {\n  inDegree[next]--;\n  if (inDegree[next] === 0) queue.push(next);\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "수강 가능 진입차수 값",
        "body": "`if (--indeg[nxt] === ___) q.push(nxt);`의 빈칸에 `0`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "진입차수가 `0`이 된 과목만 큐에 넣어 처리한 총 개수 `done`이 전체 과목 수 `n`과 같으면 사이클 없이 모두 이수 가능합니다.",
        "codeExample": "function canFinishCourses(n, edges) {\n  const adj = Array.from({ length: n }, () => []), indeg = Array(n).fill(0);\n  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }\n  const q = [];\n  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);\n  let done = 0;\n  for (let h = 0; h < q.length; h++) {\n    done++;\n    for (const nxt of adj[q[h]]) if (--indeg[nxt] === 0) q.push(nxt);\n  }\n  return done === n;\n}"
      }
    ],
    "sourceRef": "JavaScript J4D — Topological Sort · DAG",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 방향 그래프 도달 가능 여부",
      "story": "[변형 실습] 본 문제에서 익힌 'Topological Sort · DAG' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "start에서 target까지 도달 가능하면 true를 반환하는 canReach(edges, start, target)를 작성하세요.",
      "providedData": "함수 구조: function canReach(edges, start, target)\n• edges = [[0,1],[1,2]]\n• start = 0\n• target = 2",
      "expectedOutput": "예시 1) canReach([[0,1],[1,2]], 0, 2)\n     → true  (도달 가능)",
      "starterCode": "function canReach(edges, start, target) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function canReach(edges, start, target) { const adj = new Map(); for (const [u, v] of edges) { if (!adj.has(u)) adj.set(u, []); adj.get(u).push(v); } const vis = new Set([start]), q = [start]; while (q.length) { const x = q.shift(); if (x === target) return true; for (const n of adj.get(x) || []) if (!vis.has(n)) { vis.add(n); q.push(n); } } return false; }",
      "grading": {
        "mode": "js_code",
        "functionName": "canReach",
        "testCases": [
          {
            "args": [
              [
                [
                  0,
                  1
                ],
                [
                  1,
                  2
                ]
              ],
              0,
              2
            ],
            "expected": true,
            "description": "도달 가능"
          }
        ]
      }
    }
  },
  {
    "id": "J4-17",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-graph",
    "sectionTitle": "그래프·트라이·파서 (위상 정렬 · Trie · 중위 수식 파서 · 다익스트라 · 배낭 DP)",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "트라이(Trie) 자동완성 접두사 검색",
    "conceptTag": "Trie · Prefix Tree",
    "story": "검색창 자동완성에 쓰이는 **트라이(Trie / 접두사 트리)** 자료구조입니다.\n각 단어를 글자 하나씩 중첩 객체 키(`root['a']['p']['p']`)로 저장해 두면, 접두사 `prefix`를 한 글자(`ch`)씩 따라 내려가다 **해당 글자 노드가 없으면 즉시 `false`**를 반환해 O(접두사 길이) 만에 검색할 수 있습니다!",
    "goal": "단어 목록 words로 Trie를 구축한 뒤 prefix로 시작하는 단어가 존재하면 true를 반환하는 trieHasPrefix(words, prefix)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function trieHasPrefix(words, prefix)\n• words = [\"python\",\"pyrpg\",\"sql\"]\n• prefix = \"pyr\"",
    "expectedOutput": "예시 1) trieHasPrefix([\"python\",\"pyrpg\",\"sql\"], \"pyr\")\n     → true  (pyr 접두사 존재)\n예시 2) trieHasPrefix([\"python\",\"sql\"], \"java\")\n     → false  (없음)",
    "starterCode": "function trieHasPrefix(words, prefix) {\n  const root = {};\n  for (const w of words) {\n    let cur = root;\n    for (const ch of w) cur = cur[ch] = cur[ch] || {};\n    cur.$ = true;\n  }\n  let cur = root;\n  for (const ch of prefix) {\n    // 현재 트라이 노드 cur에 다음 글자 ch 경로가 있는지 확인할 키 변수를 적으세요\n    if (!cur[___]) return false;\n    cur = cur[ch];\n  }\n  return true;\n}\n",
    "solutionCode": "function trieHasPrefix(words, prefix) {\n  const root = {};\n  for (const w of words) {\n    let cur = root;\n    for (const ch of w) cur = cur[ch] = cur[ch] || {};\n    cur.$ = true;\n  }\n  let cur = root;\n  for (const ch of prefix) {\n    if (!cur[ch]) return false;\n    cur = cur[ch];\n  }\n  return true;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "trieHasPrefix",
      "testCases": [
        {
          "args": [
            [
              "python",
              "pyrpg",
              "sql"
            ],
            "pyr"
          ],
          "expected": true,
          "description": "pyr 접두사 존재"
        },
        {
          "args": [
            [
              "python",
              "sql"
            ],
            "java"
          ],
          "expected": false,
          "description": "없음"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "Trie 노드 글자별 하강 탐색",
        "body": "반복문 `for (const ch of prefix)`에서 바로 다음 줄 `cur = cur[ch];`로 내려가기 직전에, `cur` 안에 그 글자 자식이 존재하는지 먼저 검사합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "트라이 접두사 탐색 예시",
        "body": "'cat'이 들어있는 트라이에서 'ca'를 따라 내려가는 흐름입니다.",
        "codeExample": "let node = root;\nfor (const c of 'ca') {\n  if (!node[c]) return false;\n  node = node[c];\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대괄호 안의 현재 문자 변수",
        "body": "`if (!cur[___]) return false;`의 빈칸에 `ch`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`cur[ch]`가 존재하지 않으면 접두사가 사전에 없으므로 `false`, 끝까지 내려가면 `true`를 반환합니다.",
        "codeExample": "function trieHasPrefix(words, prefix) {\n  const root = {};\n  for (const w of words) {\n    let cur = root;\n    for (const ch of w) cur = cur[ch] = cur[ch] || {};\n    cur.$ = true;\n  }\n  let cur = root;\n  for (const ch of prefix) {\n    if (!cur[ch]) return false;\n    cur = cur[ch];\n  }\n  return true;\n}"
      }
    ],
    "sourceRef": "JavaScript J4D — Trie · Prefix Tree",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 공통 최장 접두사(LCP)",
      "story": "[변형 실습] 본 문제에서 익힌 'Trie · Prefix Tree' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "문자열 배열의 가장 긴 공통 접두사를 반환하는 longestCommonPrefix(strs)를 작성하세요.",
      "providedData": "함수 구조: function longestCommonPrefix(strs)\n• strs = [\"pyrpg\",\"python\",\"pylib\"]",
      "expectedOutput": "예시 1) longestCommonPrefix([\"pyrpg\",\"python\",\"pylib\"])\n     → \"py\"  (공통 접두사 py)",
      "starterCode": "function longestCommonPrefix(strs) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function longestCommonPrefix(strs) { if (!strs.length) return ''; let p = strs[0]; for (const s of strs) while (!s.startsWith(p)) p = p.slice(0, -1); return p; }",
      "grading": {
        "mode": "js_code",
        "functionName": "longestCommonPrefix",
        "testCases": [
          {
            "args": [
              [
                "pyrpg",
                "python",
                "pylib"
              ]
            ],
            "expected": "py",
            "description": "공통 접두사 py"
          }
        ]
      }
    }
  },
  {
    "id": "J4-18",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-graph",
    "sectionTitle": "그래프·트라이·파서 (위상 정렬 · Trie · 중위 수식 파서 · 다익스트라 · 배낭 DP)",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "중위 수식 연산자 우선순위·괄호 파서 계산기 (2-Stack)",
    "conceptTag": "Shunting-yard · 2-Stack Parser",
    "story": "`( 2 + 3 ) * 4`처럼 괄호와 `*` 우선순위가 섞인 수식을 계산하는 **2-스택 중위 수식 파서(Shunting-yard 원리)**입니다.\n새 연산자 `t`를 스택 `ops`에 넣기 전에, **스택 맨 위 연산자의 우선순위가 새 연산자 `t`의 우선순위보다 높거나 같으면** 먼저 꺼내서 `apply()`로 계산해 줍니다!",
    "goal": "공백 구분 중위 수식 expr(정수, +, -, *, (, ) 포함, 예: '( 2 + 3 ) * 4 - 5')를 연산자 우선순위에 맞게 계산한 정수를 반환하는 evalInfix(expr)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function evalInfix(expr)\n• expr = \"( 2 + 3 ) * 4 - 5\"",
    "expectedOutput": "예시 1) evalInfix(\"( 2 + 3 ) * 4 - 5\")\n     → 15  ((2+3)*4-5 = 15)\n예시 2) evalInfix(\"2 + 3 * 4\")\n     → 14  (곱셈 우선 2+12 = 14)\n예시 3) evalInfix(\"10 - 3 - 2\")\n     → 5  (좌결합 10-3-2 = 5)",
    "starterCode": "function evalInfix(expr) {\n  const prec = { '+': 1, '-': 1, '*': 2 };\n  const vals = [], ops = [];\n  const apply = () => {\n    const op = ops.pop(), b = vals.pop(), a = vals.pop();\n    vals.push(op === '+' ? a + b : op === '-' ? a - b : a * b);\n  };\n  for (const t of expr.trim().split(/\\s+/)) {\n    if (t === '(') ops.push(t);\n    else if (t === ')') { while (ops[ops.length - 1] !== '(') apply(); ops.pop(); }\n    else if (t in prec) {\n      // 스택 맨 위 연산자와 비교할 '현재 연산자 t의 우선순위' 표현식을 적으세요\n      while (ops.length && ops[ops.length - 1] !== '(' && prec[ops[ops.length - 1]] >= ___) apply();\n      ops.push(t);\n    } else vals.push(Number(t));\n  }\n  while (ops.length) apply();\n  return vals[0];\n}\n",
    "solutionCode": "function evalInfix(expr) {\n  const prec = { '+': 1, '-': 1, '*': 2 };\n  const vals = [], ops = [];\n  const apply = () => {\n    const op = ops.pop(), b = vals.pop(), a = vals.pop();\n    vals.push(op === '+' ? a + b : op === '-' ? a - b : a * b);\n  };\n  for (const t of expr.trim().split(/\\s+/)) {\n    if (t === '(') ops.push(t);\n    else if (t === ')') { while (ops[ops.length - 1] !== '(') apply(); ops.pop(); }\n    else if (t in prec) {\n      while (ops.length && ops[ops.length - 1] !== '(' && prec[ops[ops.length - 1]] >= prec[t]) apply();\n      ops.push(t);\n    } else vals.push(Number(t));\n  }\n  while (ops.length) apply();\n  return vals[0];\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "evalInfix",
      "testCases": [
        {
          "args": [
            "( 2 + 3 ) * 4 - 5"
          ],
          "expected": 15,
          "description": "(2+3)*4-5 = 15"
        },
        {
          "args": [
            "2 + 3 * 4"
          ],
          "expected": 14,
          "description": "곱셈 우선 2+12 = 14"
        },
        {
          "args": [
            "10 - 3 - 2"
          ],
          "expected": 5,
          "description": "좌결합 10-3-2 = 5"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "연산자 우선순위 테이블 prec 조회",
        "body": "첫 줄에 `const prec = { '+': 1, '-': 1, '*': 2 };`가 있습니다. 왼쪽 식 `prec[ops[ops.length - 1]]`이 스택 맨 위 연산자의 우선순위이므로, 오른쪽은 현재 토큰 `t`의 우선순위가 되어야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "2 * 3 + 4 처리 순서 예시",
        "body": "`*`(우선순위 2)가 스택에 있을 때 `+`(우선순위 1)가 오면 `2 >= 1`이므로 `2 * 3`을 먼저 계산합니다.",
        "codeExample": "const prec = { '+': 1, '*': 2 };\n// 스택 top이 '*', 새 토큰 t가 '+'일 때\nprec['*'] >= prec[t]; // 2 >= 1 → true (먼저 계산!)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "현재 연산자 우선순위 조회식",
        "body": "빈칸에 `prec[t]`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`prec[top] >= prec[t]` 조건 덕분에 곱셈과 왼쪽 결합 덧셈·뺄셈이 괄호 규칙과 함께 정확히 계산됩니다.",
        "codeExample": "function evalInfix(expr) {\n  const prec = { '+': 1, '-': 1, '*': 2 };\n  const vals = [], ops = [];\n  const apply = () => {\n    const op = ops.pop(), b = vals.pop(), a = vals.pop();\n    vals.push(op === '+' ? a + b : op === '-' ? a - b : a * b);\n  };\n  for (const t of expr.trim().split(/\\s+/)) {\n    if (t === '(') ops.push(t);\n    else if (t === ')') { while (ops[ops.length - 1] !== '(') apply(); ops.pop(); }\n    else if (t in prec) {\n      while (ops.length && ops[ops.length - 1] !== '(' && prec[ops[ops.length - 1]] >= prec[t]) apply();\n      ops.push(t);\n    } else vals.push(Number(t));\n  }\n  while (ops.length) apply();\n  return vals[0];\n}"
      }
    ],
    "sourceRef": "JavaScript J4D — Shunting-yard · 2-Stack Parser",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 중위 토큰을 후위(RPN) 토큰으로 변환 (Shunting-yard)",
      "story": "[변형 실습] 본 문제에서 익힌 'Shunting-yard · 2-Stack Parser' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "중위 토큰 배열 tokens를 후위 표기(RPN) 배열로 변환하는 infixToRPN(tokens)을 작성하세요.",
      "providedData": "함수 구조: function infixToRPN(tokens)\n• tokens = [\"(\",\"2\",\"+\",\"3\",\")\",\"*\",\"4\"]",
      "expectedOutput": "예시 1) infixToRPN([\"(\",\"2\",\"+\",\"3\",\")\",\"*\",\"4\"])\n     → [\"2\",\"3\",\"+\",\"4\",\"*\"]  (Shunting-yard RPN 변환)",
      "starterCode": "function infixToRPN(tokens) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function infixToRPN(tokens) { const p = {'+':1,'-':1,'*':2}, out = [], ops = []; for (const t of tokens) { if (t==='(') ops.push(t); else if (t===')') { while (ops.at(-1)!=='(') out.push(ops.pop()); ops.pop(); } else if (t in p) { while (ops.length && ops.at(-1)!=='(' && p[ops.at(-1)]>=p[t]) out.push(ops.pop()); ops.push(t); } else out.push(t); } while (ops.length) out.push(ops.pop()); return out; }",
      "grading": {
        "mode": "js_code",
        "functionName": "infixToRPN",
        "testCases": [
          {
            "args": [
              [
                "(",
                "2",
                "+",
                "3",
                ")",
                "*",
                "4"
              ]
            ],
            "expected": [
              "2",
              "3",
              "+",
              "4",
              "*"
            ],
            "description": "Shunting-yard RPN 변환"
          }
        ]
      }
    }
  },
  {
    "id": "J4-19",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-graph",
    "sectionTitle": "그래프·트라이·파서 (위상 정렬 · Trie · 중위 수식 파서 · 다익스트라 · 배낭 DP)",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "가중치 그래프 최단 경로 (다익스트라)",
    "conceptTag": "Dijkstra Shortest Path",
    "story": "내비게이션 최단 경로의 핵심인 **다익스트라(Dijkstra) 알고리즘**입니다.\n현재 가장 가까운 미방문 정점 `u`를 확정하고, `u`에서 나가는 간선 `(u → v, 비용 w)`마다 **`u`를 거쳐 가는 거리 `dist[u] + w`가 기존 `dist[v]`보다 짧으면 갱신(간선 완화, Relaxation)**합니다!",
    "goal": "노드 수 n, 간선 edges([[u,v,w],...]), 목표 dst에 대해 0→dst 최단 거리(불가 시 -1)를 반환하는 dijkstraDist(n, edges, dst)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function dijkstraDist(n, edges, dst)\n• n = 4\n• edges = [[0,1,2],[1,3,2],[0,2,10],[2,3,1]]\n• dst = 3",
    "expectedOutput": "예시 1) dijkstraDist(4, [[0,1,2],[1,3,2],[0,2,10],[2,3,1]], 3)\n     → 4  (0->1->3 비용 4)",
    "starterCode": "function dijkstraDist(n, edges, dst) {\n  const adj = Array.from({ length: n }, () => []);\n  for (const [u, v, w] of edges) adj[u].push([v, w]);\n  const dist = Array(n).fill(Infinity), vis = Array(n).fill(false);\n  dist[0] = 0;\n  for (let k = 0; k < n; k++) {\n    let u = -1;\n    for (let i = 0; i < n; i++) if (!vis[i] && (u === -1 || dist[i] < dist[u])) u = i;\n    if (u === -1 || dist[u] === Infinity) break;\n    vis[u] = true;\n    // 정점 u를 거쳐 v로 가는 더 짧은 새 거리 식(dist[u] + w)을 빈칸(___)에 적으세요\n    for (const [v, w] of adj[u]) if (dist[u] + w < dist[v]) dist[v] = ___;\n  }\n  return dist[dst] === Infinity ? -1 : dist[dst];\n}\n",
    "solutionCode": "function dijkstraDist(n, edges, dst) {\n  const adj = Array.from({ length: n }, () => []);\n  for (const [u, v, w] of edges) adj[u].push([v, w]);\n  const dist = Array(n).fill(Infinity), vis = Array(n).fill(false);\n  dist[0] = 0;\n  for (let k = 0; k < n; k++) {\n    let u = -1;\n    for (let i = 0; i < n; i++) if (!vis[i] && (u === -1 || dist[i] < dist[u])) u = i;\n    if (u === -1 || dist[u] === Infinity) break;\n    vis[u] = true;\n    for (const [v, w] of adj[u]) if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;\n  }\n  return dist[dst] === Infinity ? -1 : dist[dst];\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "dijkstraDist",
      "testCases": [
        {
          "args": [
            4,
            [
              [
                0,
                1,
                2
              ],
              [
                1,
                3,
                2
              ],
              [
                0,
                2,
                10
              ],
              [
                2,
                3,
                1
              ]
            ],
            3
          ],
          "expected": 4,
          "description": "0->1->3 비용 4"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "간선 완화(Relaxation) 공식",
        "body": "바로 앞의 `if (dist[u] + w < dist[v])` 조건을 보세요! `dist[u] + w`가 더 짧다는 것을 방금 확인했으므로, `dist[v]`를 바로 그 값으로 덮어쓰면 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "최단 거리 테이블 갱신 예시",
        "body": "0 → 1(비용 2), 1 → 2(비용 3)이면 `dist[2]`가 `Infinity`에서 `2 + 3 = 5`로 갱신됩니다.",
        "codeExample": "if (dist[u] + weight < dist[v]) {\n  dist[v] = dist[u] + weight;\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "갱신할 거리 표현식",
        "body": "`dist[v] = ___;`의 빈칸에 `dist[u] + w`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`dist[v] = dist[u] + w` 완화가 모든 간선에 반복 적용되어 0번 출발점에서 `dst`까지의 최단 가중치 거리를 구합니다.",
        "codeExample": "function dijkstraDist(n, edges, dst) {\n  const adj = Array.from({ length: n }, () => []);\n  for (const [u, v, w] of edges) adj[u].push([v, w]);\n  const dist = Array(n).fill(Infinity), vis = Array(n).fill(false);\n  dist[0] = 0;\n  for (let k = 0; k < n; k++) {\n    let u = -1;\n    for (let i = 0; i < n; i++) if (!vis[i] && (u === -1 || dist[i] < dist[u])) u = i;\n    if (u === -1 || dist[u] === Infinity) break;\n    vis[u] = true;\n    for (const [v, w] of adj[u]) if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;\n  }\n  return dist[dst] === Infinity ? -1 : dist[dst];\n}"
      }
    ],
    "sourceRef": "JavaScript J4D — Dijkstra Shortest Path",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 유니온 파인드 연결 요소 수",
      "story": "[변형 실습] 본 문제에서 익힌 'Dijkstra Shortest Path' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "n개 노드와 무방향 edges의 연결 요소 개수를 반환하는 countComponents(n, edges)를 작성하세요.",
      "providedData": "함수 구조: function countComponents(n, edges)\n• n = 5\n• edges = [[0,1],[1,2],[3,4]]",
      "expectedOutput": "예시 1) countComponents(5, [[0,1],[1,2],[3,4]])\n     → 2  (연결 요소 2개)",
      "starterCode": "function countComponents(n, edges) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function countComponents(n, edges) { const p = Array.from({length:n},(_,i)=>i); const f = x => p[x]===x?x:(p[x]=f(p[x])); for (const [a,b] of edges) p[f(a)] = f(b); return new Set(p.map((_,i)=>f(i))).size; }",
      "grading": {
        "mode": "js_code",
        "functionName": "countComponents",
        "testCases": [
          {
            "args": [
              5,
              [
                [
                  0,
                  1
                ],
                [
                  1,
                  2
                ],
                [
                  3,
                  4
                ]
              ]
            ],
            "expected": 2,
            "description": "연결 요소 2개"
          }
        ]
      }
    }
  },
  {
    "id": "J4-20",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-graph",
    "sectionTitle": "그래프·트라이·파서 (위상 정렬 · Trie · 중위 수식 파서 · 다익스트라 · 배낭 DP)",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "J4D 보스: 0/1 배낭 문제 (Knapsack DP)",
    "conceptTag": "0/1 Knapsack DP",
    "story": "J4D 그래프·DP 보스전 — **0/1 배낭 문제(Knapsack DP)**입니다!\n각 물건 `[무게 w, 가치 v]`는 최대 1번만 담을 수 있으므로 용량 `c`를 큰 쪽에서 거꾸로 내려오며, ① 안 담을 때(`dp[c]`)와 ② **담을 때(`dp[c - w] + 현재 물건 가치`)** 중 더 큰 가치를 선택합니다!",
    "goal": "items([[무게, 가치], ...])와 한도 cap에 대해 얻을 수 있는 최대 가치를 반환하는 knapsack01(items, cap)을 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function knapsack01(items, cap)\n• items = [[2,3],[3,4],[4,5],[5,6]]\n• cap = 5",
    "expectedOutput": "예시 1) knapsack01([[2,3],[3,4],[4,5],[5,6]], 5)\n     → 7  (무게2+3 -> 가치 3+4=7)",
    "starterCode": "function knapsack01(items, cap) {\n  const dp = Array(cap + 1).fill(0);\n  for (const [w, v] of items) {\n    for (let c = cap; c >= w; c--) {\n      // 현재 물건을 담았을 때 더해지는 '물건의 가치' 변수를 빈칸(___)에 적으세요\n      dp[c] = Math.max(dp[c], dp[c - w] + ___);\n    }\n  }\n  return dp[cap];\n}\n",
    "solutionCode": "function knapsack01(items, cap) {\n  const dp = Array(cap + 1).fill(0);\n  for (const [w, v] of items) {\n    for (let c = cap; c >= w; c--) {\n      dp[c] = Math.max(dp[c], dp[c - w] + v);\n    }\n  }\n  return dp[cap];\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "knapsack01",
      "testCases": [
        {
          "args": [
            [
              [
                2,
                3
              ],
              [
                3,
                4
              ],
              [
                4,
                5
              ],
              [
                5,
                6
              ]
            ],
            5
          ],
          "expected": 7,
          "description": "무게2+3 -> 가치 3+4=7"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "배낭 점화식: 안 담기 vs 담기",
        "body": "반복문에서 각 물건을 `const [w, v]`로 구조분해했습니다(`w`는 무게, `v`는 가치). 용량 `c`에서 무게 `w`를 쓰고 남는 용량 `c - w`의 최대 가치에 지금 물건의 가치를 더합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "1차원 0/1 배낭 DP 점화식",
        "body": "거꾸로 순회(`cap` → `w`)해야 같은 물건을 중복으로 담지 않습니다.",
        "codeExample": "for (const [weight, value] of items) {\n  for (let c = maxW; c >= weight; c--) {\n    dp[c] = Math.max(dp[c], dp[c - weight] + value);\n  }\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "물건 가치 변수명",
        "body": "`dp[c - w] + ___`의 빈칸에 `v`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`Math.max(dp[c], dp[c - w] + v)`로 각 물건의 포함/미포함 최적해를 갱신해 배낭 용량 `cap` 내 최대 가치를 반환합니다.",
        "codeExample": "function knapsack01(items, cap) {\n  const dp = Array(cap + 1).fill(0);\n  for (const [w, v] of items) {\n    for (let c = cap; c >= w; c--) {\n      dp[c] = Math.max(dp[c], dp[c - w] + v);\n    }\n  }\n  return dp[cap];\n}"
      }
    ],
    "sourceRef": "JavaScript J4D — 0/1 Knapsack DP",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 최장 증가 부분수열(LIS) 길이",
      "story": "[변형 실습] 본 문제에서 익힌 '0/1 Knapsack DP' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "엄격히 증가하는 최장 부분수열 길이를 반환하는 lisLen(nums)을 작성하세요.",
      "providedData": "함수 구조: function lisLen(nums)\n• nums = [10,9,2,5,3,7,101,18]",
      "expectedOutput": "예시 1) lisLen([10,9,2,5,3,7,101,18])\n     → 4  (2,3,7,18 -> 길이 4)",
      "starterCode": "function lisLen(nums) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function lisLen(nums) { const dp = Array(nums.length).fill(1); for (let i = 0; i < nums.length; i++) for (let j = 0; j < i; j++) if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1); return nums.length ? Math.max(...dp) : 0; }",
      "grading": {
        "mode": "js_code",
        "functionName": "lisLen",
        "testCases": [
          {
            "args": [
              [
                10,
                9,
                2,
                5,
                3,
                7,
                101,
                18
              ]
            ],
            "expected": 4,
            "description": "2,3,7,18 -> 길이 4"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "J4D 스크립트 수호자",
      "title": "JavaScript J4D 보스",
      "maxHp": 190,
      "introLine": "0/1 Knapsack DP 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J4-21",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-boss",
    "sectionTitle": "실전 엔진 설계 (XSS 안전 템플릿 · 밸리데이터 · RBAC · SemVer 범위)",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "XSS 안전 템플릿 엔진 (중첩 경로 + 기본값 | + 자동 이스케이프)",
    "conceptTag": "Template Engine · XSS Escape",
    "story": "실무 웹 보안 필수 패턴인 **XSS 안전 템플릿 엔진**입니다! `{{ user.name | Guest }}` 문법에서 ① 중첩 경로로 값 `v`를 찾고, ② 값이 비어 있으면 파이프(`|`) 뒤 기본값 **`defVal`**을 대신 쓰며, ③ `<script>` 같은 악성 HTML 태그는 `esc()`로 이스케이프합니다!",
    "goal": "템플릿 tpl에서 {{path}} 또는 {{path|fallback}}을 data 중첩 조회 후(없으면 fallback ?? '') &, <, >를 HTML 엔티티로 이스케이프해 치환하는 renderSafeTemplate(tpl, data)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function renderSafeTemplate(tpl, data)\n• tpl = \"안녕 {{user.name|Guest}} ({{role|Member}})\"\n• data = {\"user\":{\"name\":\"<b>리아</b>\"}}",
    "expectedOutput": "예시 1) renderSafeTemplate(\"안녕 {{user.name|Guest}} ({{role|Member}})\", {\"user\":{\"name\":\"<b>리아</b>\"}})\n     → \"안녕 &lt;b&gt;리아&lt;/b&gt; (Member)\"  (중첩 경로 + XSS 이스케이프 + 기본값)",
    "starterCode": "function renderSafeTemplate(tpl, data) {\n  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\n  return tpl.replace(/\\{\\{\\s*([\\w.]+)(?:\\|([^}]*))?\\s*\\}\\}/g, (_, path, defVal) => {\n    const v = path.split('.').reduce((o, k) => o?.[k], data);\n    // 조회값 v가 없을 때 대신 사용할 파이프(|) 뒤 기본값 매개변수 이름을 적으세요\n    return esc(v ?? ___ ?? '');\n  });\n}\n",
    "solutionCode": "function renderSafeTemplate(tpl, data) {\n  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\n  return tpl.replace(/\\{\\{\\s*([\\w.]+)(?:\\|([^}]*))?\\s*\\}\\}/g, (_, path, defVal) => {\n    const v = path.split('.').reduce((o, k) => o?.[k], data);\n    return esc(v ?? defVal ?? '');\n  });\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "renderSafeTemplate",
      "testCases": [
        {
          "args": [
            "안녕 {{user.name|Guest}} ({{role|Member}})",
            {
              "user": {
                "name": "<b>리아</b>"
              }
            }
          ],
          "expected": "안녕 &lt;b&gt;리아&lt;/b&gt; (Member)",
          "description": "중첩 경로 + XSS 이스케이프 + 기본값"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "3단계 폴백 체인: v ?? 기본값 ?? ''",
        "body": "정규표현식 콜백 `(_, path, defVal) =>`에서 첫 번째 캡처가 `path`, 두 번째 캡처가 파이프 뒤 기본값 `defVal`입니다. `v`가 null/undefined일 때 `defVal`로, 그것마저 없으면 `''`로 대체됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "널 병합 체인 예시",
        "body": "우선순위대로 처음 존재하는 값을 고릅니다.",
        "codeExample": "const v = undefined, fallback = 'Guest';\nv ?? fallback ?? ''; // 'Guest'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "기본값 매개변수 이름",
        "body": "`esc(v ?? ___ ?? '')`의 빈칸에 `defVal`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`v ?? defVal ?? ''`로 경로 값 → 기본값 → 빈 문자열 순으로 안전하게 폴백한 뒤 `esc()`가 `<`, `>`, `&`를 이스케이프해 XSS를 원천 차단합니다.",
        "codeExample": "function renderSafeTemplate(tpl, data) {\n  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\n  return tpl.replace(/\\{\\{\\s*([\\w.]+)(?:\\|([^}]*))?\\s*\\}\\}/g, (_, path, defVal) => {\n    const v = path.split('.').reduce((o, k) => o?.[k], data);\n    return esc(v ?? defVal ?? '');\n  });\n}"
      }
    ],
    "sourceRef": "JavaScript J4E — Template Engine · XSS Escape",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 템플릿 변수 경로 추출기",
      "story": "[변형 실습] 본 문제에서 익힌 'Template Engine · XSS Escape' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "템플릿에서 모든 고유 변수 경로(기본값 제외)를 오름차순 배열로 추출하는 extractTemplateVars(tpl)를 작성하세요.",
      "providedData": "함수 구조: function extractTemplateVars(tpl)\n• tpl = \"{{b.x}} and {{a|1}} and {{b.x|2}}\"",
      "expectedOutput": "예시 1) extractTemplateVars(\"{{b.x}} and {{a|1}} and {{b.x|2}}\")\n     → [\"a\",\"b.x\"]  (고유 변수 경로 정렬)",
      "starterCode": "function extractTemplateVars(tpl) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function extractTemplateVars(tpl) { const set = new Set(); tpl.replace(/\\{\\{\\s*([\\w.]+)(?:\\|[^}]*)?\\s*\\}\\}/g, (_, p) => set.add(p)); return [...set].sort(); }",
      "grading": {
        "mode": "js_code",
        "functionName": "extractTemplateVars",
        "testCases": [
          {
            "args": [
              "{{b.x}} and {{a|1}} and {{b.x|2}}"
            ],
            "expected": [
              "a",
              "b.x"
            ],
            "description": "고유 변수 경로 정렬"
          }
        ]
      }
    }
  },
  {
    "id": "J4-22",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-boss",
    "sectionTitle": "실전 엔진 설계 (XSS 안전 템플릿 · 밸리데이터 · RBAC · SemVer 범위)",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "선언적 폼 밸리데이터 엔진",
    "conceptTag": "Schema Validation",
    "story": "Zod / Yup 같은 실무 **선언적 스키마 폼 밸리데이터**를 직접 구현합니다.\n각 필드 규칙 객체 `rule`에는 `required`(필수 여부), `minLen`(최소 글자수), **`min`(최소 숫자값)** 조건이 들어있으며, 위반한 필드 이름들을 모아 반환합니다.",
    "goal": "data 객체와 schema({ 필드: { required?, minLen?, min? } })를 검사해 실패한 필드명 오름차순 배열을 반환하는 validateForm(data, schema)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function validateForm(data, schema)\n• data = {\"name\":\"ab\",\"age\":15,\"email\":\"\"}\n• schema = {\"name\":{\"minLen\":3},\"age\":{\"min\":18},\"email\":{\"required\":true}}",
    "expectedOutput": "예시 1) validateForm({\"name\":\"ab\",\"age\":15,\"email\":\"\"}, {\"name\":{\"minLen\":3},\"age\":{\"min\":18},\"email\":{\"required\":true}})\n     → [\"age\",\"email\",\"name\"]  (3개 필드 오류)",
    "starterCode": "function validateForm(data, schema) {\n  const errs = [];\n  for (const [k, rule] of Object.entries(schema)) {\n    const v = data[k];\n    if (rule.required && (v === undefined || v === null || v === '')) { errs.push(k); continue; }\n    if (rule.minLen && String(v ?? '').length < rule.minLen) { errs.push(k); continue; }\n    // 숫자의 최솟값 검증 규칙이 들어있는 rule 객체의 속성 이름을 적으세요\n    if (rule.min !== undefined && Number(v) < rule.___) { errs.push(k); continue; }\n  }\n  return errs.sort();\n}\n",
    "solutionCode": "function validateForm(data, schema) {\n  const errs = [];\n  for (const [k, rule] of Object.entries(schema)) {\n    const v = data[k];\n    if (rule.required && (v === undefined || v === null || v === '')) { errs.push(k); continue; }\n    if (rule.minLen && String(v ?? '').length < rule.minLen) { errs.push(k); continue; }\n    if (rule.min !== undefined && Number(v) < rule.min) { errs.push(k); continue; }\n  }\n  return errs.sort();\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "validateForm",
      "testCases": [
        {
          "args": [
            {
              "name": "ab",
              "age": 15,
              "email": ""
            },
            {
              "name": {
                "minLen": 3
              },
              "age": {
                "min": 18
              },
              "email": {
                "required": true
              }
            }
          ],
          "expected": [
            "age",
            "email",
            "name"
          ],
          "description": "3개 필드 오류"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "규칙 속성 존재 확인 + 값 비교",
        "body": "같은 줄 앞부분을 보세요! `if (rule.min !== undefined && Number(v) < rule.___)`에서 이미 `rule.min` 규칙이 설정되어 있는지 확인하고 있습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "스키마 규칙 검사 예시",
        "body": "최댓값 `max` 규칙을 검사하는 비슷한 패턴입니다.",
        "codeExample": "if (rule.max !== undefined && Number(val) > rule.max) {\n  errors.push(field);\n}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "rule 객체의 최솟값 속성명",
        "body": "`rule.___`의 빈칸에 `min`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "필수(`required`), 최소 길이(`minLen`), 최솟값(`rule.min`) 세 규칙을 모두 검증해 위반한 필드명을 알파벳순으로 반환합니다.",
        "codeExample": "function validateForm(data, schema) {\n  const errs = [];\n  for (const [k, rule] of Object.entries(schema)) {\n    const v = data[k];\n    if (rule.required && (v === undefined || v === null || v === '')) { errs.push(k); continue; }\n    if (rule.minLen && String(v ?? '').length < rule.minLen) { errs.push(k); continue; }\n    if (rule.min !== undefined && Number(v) < rule.min) { errs.push(k); continue; }\n  }\n  return errs.sort();\n}"
      }
    ],
    "sourceRef": "JavaScript J4E — Schema Validation",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 모든 필드 통과 여부",
      "story": "[변형 실습] 본 문제에서 익힌 'Schema Validation' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "오류가 0건인지 불리언으로 반환하는 isAllValid(errors)를 작성하세요.",
      "providedData": "함수 구조: function isAllValid(errors)\n• errors = {\"a\":\"\",\"b\":null}",
      "expectedOutput": "예시 1) isAllValid({\"a\":\"\",\"b\":null})\n     → true  (모두 통과)",
      "starterCode": "function isAllValid(errors) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function isAllValid(errors) { return Object.values(errors).every(msg => !msg); }",
      "grading": {
        "mode": "js_code",
        "functionName": "isAllValid",
        "testCases": [
          {
            "args": [
              {
                "a": "",
                "b": null
              }
            ],
            "expected": true,
            "description": "모두 통과"
          }
        ]
      }
    }
  },
  {
    "id": "J4-23",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-boss",
    "sectionTitle": "실전 엔진 설계 (XSS 안전 템플릿 · 밸리데이터 · RBAC · SemVer 범위)",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "RBAC 역할 기반 권한 검사 엔진",
    "conceptTag": "RBAC · 와일드카드 권한",
    "story": "백엔드·관리자 페이지에서 쓰이는 **RBAC(역할 기반 접근 제어) 와일드카드 권한 검사기**입니다.\n요청 동작이 `'posts:delete'`라면 ① 전체 관리자 `'*'`, ② 정확히 일치 `'posts:delete'`, ③ **해당 리소스 전체 권한 `'posts:*'`** 중 하나라도 보유하면 허용(`true`)합니다!",
    "goal": "보유 권한 배열 perms와 요청 action('quest:write')이 주어질 때 '*', 'quest:*', 또는 정확 일치 시 true를 반환하는 canAccess(perms, action)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function canAccess(perms, action)\n• perms = [\"quest:*\"]\n• action = \"quest:write\"",
    "expectedOutput": "예시 1) canAccess([\"quest:*\"], \"quest:write\")\n     → true  (스코프 와일드카드)\n예시 2) canAccess([\"shop:read\"], \"quest:read\")\n     → false  (권한 없음)\n예시 3) canAccess([\"*\"], \"admin:delete\")\n     → true  (슈퍼 관리자)",
    "starterCode": "function canAccess(perms, action) {\n  const [scope] = action.split(':');\n  // 리소스 범위 와일드카드(`${scope}:*`)를 만들기 위해 추출해 둔 변수를 넣으세요\n  return perms.some(p => p === '*' || p === action || p === `${___}:*`);\n}\n",
    "solutionCode": "function canAccess(perms, action) {\n  const [scope] = action.split(':');\n  return perms.some(p => p === '*' || p === action || p === `${scope}:*`);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "canAccess",
      "testCases": [
        {
          "args": [
            [
              "quest:*"
            ],
            "quest:write"
          ],
          "expected": true,
          "description": "스코프 와일드카드"
        },
        {
          "args": [
            [
              "shop:read"
            ],
            "quest:read"
          ],
          "expected": false,
          "description": "권한 없음"
        },
        {
          "args": [
            [
              "*"
            ],
            "admin:delete"
          ],
          "expected": true,
          "description": "슈퍼 관리자"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "action.split(':')으로 리소스 범위(scope) 분리",
        "body": "첫 줄 `const [scope] = action.split(':');`이 `'posts:delete'`에서 앞부분 `'posts'`를 `scope` 변수에 꺼내 두었습니다. 이 뒤에 `':*'`를 붙이면 해당 범위 전체 권한 문자열이 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "와일드카드 권한 비교 예시",
        "body": "도메인별 전체 권한 매칭 예시입니다.",
        "codeExample": "const [resource] = 'users:edit'.split(':'); // 'users'\n`${resource}:*`; // 'users:*'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "템플릿 리터럴 안의 변수명",
        "body": "`` `${___}:*` ``의 빈칸에 `scope`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`perms.some(p => p === '*' || p === action || p === `${scope}:*`)`가 전역·정확·스코프 와일드카드 권한을 모두 처리합니다.",
        "codeExample": "function canAccess(perms, action) {\n  const [scope] = action.split(':');\n  return perms.some(p => p === '*' || p === action || p === `${scope}:*`);\n}"
      }
    ],
    "sourceRef": "JavaScript J4E — RBAC · 와일드카드 권한",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 역할별 권한 합집합",
      "story": "[변형 실습] 본 문제에서 익힌 'RBAC · 와일드카드 권한' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "userRoles 배열과 roleMap에서 고유 권한 정렬 배열을 반환하는 resolvePerms(userRoles, roleMap)를 작성하세요.",
      "providedData": "함수 구조: function resolvePerms(userRoles, roleMap)\n• userRoles = [\"editor\",\"viewer\"]\n• roleMap = {\"editor\":[\"write\",\"read\"],\"viewer\":[\"read\"]}",
      "expectedOutput": "예시 1) resolvePerms([\"editor\",\"viewer\"], {\"editor\":[\"write\",\"read\"],\"viewer\":[\"read\"]})\n     → [\"read\",\"write\"]  (권한 합집합)",
      "starterCode": "function resolvePerms(userRoles, roleMap) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function resolvePerms(userRoles, roleMap) { return [...new Set(userRoles.flatMap(r => roleMap[r] || []))].sort(); }",
      "grading": {
        "mode": "js_code",
        "functionName": "resolvePerms",
        "testCases": [
          {
            "args": [
              [
                "editor",
                "viewer"
              ],
              {
                "editor": [
                  "write",
                  "read"
                ],
                "viewer": [
                  "read"
                ]
              }
            ],
            "expected": [
              "read",
              "write"
            ],
            "description": "권한 합집합"
          }
        ]
      }
    }
  },
  {
    "id": "J4-24",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-boss",
    "sectionTitle": "실전 엔진 설계 (XSS 안전 템플릿 · 밸리데이터 · RBAC · SemVer 범위)",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "SemVer 버전 범위 제약 매칭 엔진 (^, >=, <)",
    "conceptTag": "SemVer Range Matcher",
    "story": "`package.json`에서 매일 보는 **`^1.2.3`(캐럿 범위)** SemVer 버전 매처 엔진입니다!\n`^1.2.3`은 `>= 1.2.3`이면서 다음 메이저 버전 **`< 2.0.0`(상한 `upper`)** 미만인 버전만 호환으로 인정합니다. (0.x 버전은 마이너 증가가 상한!)",
    "goal": "버전 ver와 공백 구분 제약 조건 문자열 rangeStr('^x.y.z', '>=x.y.z', '<x.y.z', 'x.y.z' 지원; ^는 major>0일 때 다음 major 미만)을 모두 만족하면 true를 반환하는 satisfiesSemVer(ver, rangeStr)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function satisfiesSemVer(ver, rangeStr)\n• ver = \"1.10.2\"\n• rangeStr = \"^1.2.3\"",
    "expectedOutput": "예시 1) satisfiesSemVer(\"1.10.2\", \"^1.2.3\")\n     → true  (^1.2.3 만족)\n예시 2) satisfiesSemVer(\"2.0.0\", \"^1.2.3\")\n     → false  (상한 2.0.0 초과)\n예시 3) satisfiesSemVer(\"1.5.0\", \">=1.2.0 <2.0.0\")\n     → true  (복합 범위 만족)",
    "starterCode": "function satisfiesSemVer(ver, rangeStr) {\n  const parse = (s) => s.split('.').map(Number);\n  const cmp = (a, b) => { for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };\n  const v = parse(ver);\n  return rangeStr.trim().split(/\\s+/).every(tok => {\n    if (tok.startsWith('^')) {\n      const base = parse(tok.slice(1));\n      const upper = base[0] > 0 ? [base[0] + 1, 0, 0] : [0, base[1] + 1, 0];\n      // 현재 버전 v가 미만(< 0)이어야 할 캐럿(^) 범위의 상한 버전 배열 변수를 적으세요\n      return cmp(v, base) >= 0 && cmp(v, ___) < 0;\n    }\n    if (tok.startsWith('>=')) return cmp(v, parse(tok.slice(2))) >= 0;\n    if (tok.startsWith('<')) return cmp(v, parse(tok.slice(1))) < 0;\n    return cmp(v, parse(tok)) === 0;\n  });\n}\n",
    "solutionCode": "function satisfiesSemVer(ver, rangeStr) {\n  const parse = (s) => s.split('.').map(Number);\n  const cmp = (a, b) => { for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };\n  const v = parse(ver);\n  return rangeStr.trim().split(/\\s+/).every(tok => {\n    if (tok.startsWith('^')) {\n      const base = parse(tok.slice(1));\n      const upper = base[0] > 0 ? [base[0] + 1, 0, 0] : [0, base[1] + 1, 0];\n      return cmp(v, base) >= 0 && cmp(v, upper) < 0;\n    }\n    if (tok.startsWith('>=')) return cmp(v, parse(tok.slice(2))) >= 0;\n    if (tok.startsWith('<')) return cmp(v, parse(tok.slice(1))) < 0;\n    return cmp(v, parse(tok)) === 0;\n  });\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "satisfiesSemVer",
      "testCases": [
        {
          "args": [
            "1.10.2",
            "^1.2.3"
          ],
          "expected": true,
          "description": "^1.2.3 만족"
        },
        {
          "args": [
            "2.0.0",
            "^1.2.3"
          ],
          "expected": false,
          "description": "상한 2.0.0 초과"
        },
        {
          "args": [
            "1.5.0",
            ">=1.2.0 <2.0.0"
          ],
          "expected": true,
          "description": "복합 범위 만족"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "하한(base) 이상 && 상한(upper) 미만",
        "body": "바로 윗줄에 `const upper = ...`으로 상한 버전을 이미 계산해 두었습니다. `cmp(v, base) >= 0`이 하한 검사이고, 뒤쪽 `cmp(v, ___) < 0`이 상한 검사입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "버전 범위 비교 예시",
        "body": "`cmp(a, b) < 0`은 버전 `a`가 버전 `b`보다 작다는 뜻입니다.",
        "codeExample": "// ^1.2.0 → base = [1, 2, 0], upper = [2, 0, 0]\n// v = [1, 9, 0] → cmp(v, base) >= 0 && cmp(v, upper) < 0 (true)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "상한 버전 변수명",
        "body": "빈칸에 `upper`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`cmp(v, base) >= 0 && cmp(v, upper) < 0` 덕분에 `^1.2.3`은 `1.9.0`을 허용하고 호환성이 깨지는 `2.0.0`은 정확히 거부합니다.",
        "codeExample": "function satisfiesSemVer(ver, rangeStr) {\n  const parse = (s) => s.split('.').map(Number);\n  const cmp = (a, b) => { for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };\n  const v = parse(ver);\n  return rangeStr.trim().split(/\\s+/).every(tok => {\n    if (tok.startsWith('^')) {\n      const base = parse(tok.slice(1));\n      const upper = base[0] > 0 ? [base[0] + 1, 0, 0] : [0, base[1] + 1, 0];\n      return cmp(v, base) >= 0 && cmp(v, upper) < 0;\n    }\n    if (tok.startsWith('>=')) return cmp(v, parse(tok.slice(2))) >= 0;\n    if (tok.startsWith('<')) return cmp(v, parse(tok.slice(1))) < 0;\n    return cmp(v, parse(tok)) === 0;\n  });\n}"
      }
    ],
    "sourceRef": "JavaScript J4E — SemVer Range Matcher",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 조건 만족 최신 버전 선택 (maxSatisfying)",
      "story": "[변형 실습] 본 문제에서 익힌 'SemVer Range Matcher' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "버전 배열 중 rangeStr을 만족하는 가장 최신 버전(없으면 null)을 반환하는 maxSatisfying(list, rangeStr)을 작성하세요.",
      "providedData": "함수 구조: function maxSatisfying(list, rangeStr)\n• list = [\"1.2.0\",\"1.10.1\",\"2.0.0\",\"1.9.9\"]\n• rangeStr = \"^1.2.0\"",
      "expectedOutput": "예시 1) maxSatisfying([\"1.2.0\",\"1.10.1\",\"2.0.0\",\"1.9.9\"], \"^1.2.0\")\n     → \"1.10.1\"  (^1.2.0 중 최신 1.10.1)",
      "starterCode": "function maxSatisfying(list, rangeStr) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function maxSatisfying(list, rangeStr) { const p = s => s.split('.').map(Number); const c = (a,b) => { for(let i=0;i<3;i++) if(a[i]!==b[i]) return a[i]-b[i]; return 0; }; const ok = list.filter(v => rangeStr.trim().split(/\\s+/).every(t => t.startsWith('^') ? (c(p(v),p(t.slice(1)))>=0 && c(p(v),[p(t.slice(1))[0]+1,0,0])<0) : t.startsWith('>=') ? c(p(v),p(t.slice(2)))>=0 : t.startsWith('<') ? c(p(v),p(t.slice(1)))<0 : c(p(v),p(t))===0)); if(!ok.length) return null; return ok.sort((a,b) => c(p(b),p(a)))[0]; }",
      "grading": {
        "mode": "js_code",
        "functionName": "maxSatisfying",
        "testCases": [
          {
            "args": [
              [
                "1.2.0",
                "1.10.1",
                "2.0.0",
                "1.9.9"
              ],
              "^1.2.0"
            ],
            "expected": "1.10.1",
            "description": "^1.2.0 중 최신 1.10.1"
          }
        ]
      }
    }
  },
  {
    "id": "J4-25",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-boss",
    "sectionTitle": "실전 엔진 설계 (XSS 안전 템플릿 · 밸리데이터 · RBAC · SemVer 범위)",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "section",
    "title": "J4E 보스: 미니 인메모리 SQL-유사 쿼리 엔진",
    "conceptTag": "Filter · GroupBy · Sort · Limit 종합 엔진",
    "story": "J4E 엔진 보스전입니다! SQL의 `WHERE (minAmt) → GROUP BY → ORDER BY total DESC → LIMIT` 4단계를 순수 JavaScript로 구현한 **인메모리 미니 쿼리 엔진**입니다.\n마지막 단계에서 정렬된 상위 결과 중 요청된 최대 건수만큼만 잘라 반환합니다.",
    "goal": "rows와 query({ minAmt, groupBy, limit })가 주어질 때: 1) amt >= minAmt 행만 남기고 2) groupBy 컬럼별 amt 합계({ key, total })로 묶어 3) total 내림차순, 동률 시 key 오름차순 정렬 후 4) 상위 limit개 배열을 반환하는 runMiniQuery(rows, query)를 작성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function runMiniQuery(rows, { minAmt = 0, groupBy, limit = 10 })\n• rows = [{\"cat\":\"A\",\"amt\":50},{\"cat\":\"B\",\"amt\":200},{\"cat\":\"A\",\"amt\":150},{\"cat\":\"C\",\"amt\":30}]\n• { minAmt = {\"minAmt\":40,\"groupBy\":\"cat\",\"limit\":2}",
    "expectedOutput": "예시 1) runMiniQuery([{\"cat\":\"A\",\"amt\":50},{\"cat\":\"B\",\"amt\":200},{\"cat\":\"A\",\"amt\":150},{\"cat\":\"C\",\"amt\":30}], {\"minAmt\":40,\"groupBy\":\"cat\",\"limit\":2})\n     → [{\"key\":\"A\",\"total\":200},{\"key\":\"B\",\"total\":200}]  (C(30) 제외, A/B 동률 200 이름순)",
    "starterCode": "function runMiniQuery(rows, { minAmt = 0, groupBy, limit = 10 }) {\n  const agg = new Map();\n  for (const r of rows) {\n    if (r.amt < minAmt) continue;\n    const k = r[groupBy];\n    agg.set(k, (agg.get(k) || 0) + r.amt);\n  }\n  return [...agg.entries()]\n    .map(([key, total]) => ({ key, total }))\n    .sort((a, b) => (b.total - a.total) || a.key.localeCompare(b.key))\n    // 상위 몇 건만 남길지 결정하는 구조분해 옵션 매개변수를 slice 두 번째 인자에 적으세요\n    .slice(0, ___);\n}\n",
    "solutionCode": "function runMiniQuery(rows, { minAmt = 0, groupBy, limit = 10 }) {\n  const agg = new Map();\n  for (const r of rows) {\n    if (r.amt < minAmt) continue;\n    const k = r[groupBy];\n    agg.set(k, (agg.get(k) || 0) + r.amt);\n  }\n  return [...agg.entries()]\n    .map(([key, total]) => ({ key, total }))\n    .sort((a, b) => (b.total - a.total) || a.key.localeCompare(b.key))\n    .slice(0, limit);\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runMiniQuery",
      "testCases": [
        {
          "args": [
            [
              {
                "cat": "A",
                "amt": 50
              },
              {
                "cat": "B",
                "amt": 200
              },
              {
                "cat": "A",
                "amt": 150
              },
              {
                "cat": "C",
                "amt": 30
              }
            ],
            {
              "minAmt": 40,
              "groupBy": "cat",
              "limit": 2
            }
          ],
          "expected": [
            {
              "key": "A",
              "total": 200
            },
            {
              "key": "B",
              "total": 200
            }
          ],
          "description": "C(30) 제외, A/B 동률 200 이름순"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "SQL LIMIT에 해당하는 배열 .slice(0, 개수)",
        "body": "함수 선언부 `runMiniQuery(rows, { minAmt = 0, groupBy, limit = 10 })`에서 최대 반환 개수가 어떤 변수 이름으로 들어오는지 확인하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "정렬 후 상위 N개 자르기",
        "body": "`.slice(0, N)`은 배열 앞에서부터 최대 N개 원소만 돌려줍니다.",
        "codeExample": "const top2 = sortedRows.slice(0, 2);"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "LIMIT 옵션 변수명",
        "body": "`.slice(0, ___)`의 빈칸에 `limit`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "필터링 → Map 그룹 집계 → 내림차순·사전순 정렬 후 `.slice(0, limit)`으로 요청 건수만큼 정확히 반환합니다.",
        "codeExample": "function runMiniQuery(rows, { minAmt = 0, groupBy, limit = 10 }) {\n  const agg = new Map();\n  for (const r of rows) {\n    if (r.amt < minAmt) continue;\n    const k = r[groupBy];\n    agg.set(k, (agg.get(k) || 0) + r.amt);\n  }\n  return [...agg.entries()]\n    .map(([key, total]) => ({ key, total }))\n    .sort((a, b) => (b.total - a.total) || a.key.localeCompare(b.key))\n    .slice(0, limit);\n}"
      }
    ],
    "sourceRef": "JavaScript J4E — Filter · GroupBy · Sort · Limit 종합 엔진",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 다중 조건 필터 + 페이지네이션",
      "story": "[변형 실습] 본 문제에서 익힌 'Filter · GroupBy · Sort · Limit 종합 엔진' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "rows에서 active===true인 항목의 page(1-based), size 페이지를 반환하는 pageActive(rows, page, size)를 작성하세요.",
      "providedData": "함수 구조: function pageActive(rows, page, size)\n• rows = [{\"id\":1,\"active\":true},{\"id\":2,\"active\":false},{\"id\":3,\"active\":true},{\"id\":4,\"active\":true}]\n• page = 2\n• size = 1",
      "expectedOutput": "예시 1) pageActive([{\"id\":1,\"active\":true},{\"id\":2,\"active\":false},{\"id\":3,\"active\":true},{\"id\":4,\"active\"..., 2, 1)\n     → [{\"id\":3,\"active\":true}]  (활성 2페이지)",
      "starterCode": "function pageActive(rows, page, size) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function pageActive(rows, page, size) { const a = rows.filter(r => r.active); return a.slice((page - 1) * size, page * size); }",
      "grading": {
        "mode": "js_code",
        "functionName": "pageActive",
        "testCases": [
          {
            "args": [
              [
                {
                  "id": 1,
                  "active": true
                },
                {
                  "id": 2,
                  "active": false
                },
                {
                  "id": 3,
                  "active": true
                },
                {
                  "id": 4,
                  "active": true
                }
              ],
              2,
              1
            ],
            "expected": [
              {
                "id": 3,
                "active": true
              }
            ],
            "description": "활성 2페이지"
          }
        ]
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "J4E 스크립트 수호자",
      "title": "JavaScript J4E 보스",
      "maxHp": 190,
      "introLine": "Filter · GroupBy · Sort · Limit 종합 엔진 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "J4-26",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-async",
    "sectionTitle": "수업 ex16: 비동기 통신(fetch · Promise · async/await · KOBIS 영화 API 렌더링) & JS 고급 최종 보스",
    "orderInStage": 26,
    "type": "write",
    "bossTier": "none",
    "title": "KOBIS 영화 API URL 조립 & fetch().then() 비동기 체이닝 (ex16)",
    "conceptTag": "fetch() · Promise .then() · res.json()",
    "story": "수업 `ex16` 비동기 통신 첫걸음! 서버에 HTTP 요청을 보내는 **`fetch(url)`**은 즉시 데이터가 아니라 **Promise(미래의 응답 약속)**를 반환합니다.\n첫 번째 `.then(res => ...)`에서 응답 본문을 실제 JavaScript 객체로 파싱하는 비동기 메서드 **`res.json()`**을 호출해야, 두 번째 `.then(data => ...)`에서 영화 목록을 꺼낼 수 있습니다!",
    "goal": "날짜 문자열 date와 비동기 fetchFn을 받아 `https://kobis.or.kr/api?targetDt=${date}`를 호출하고, res.json() 후 boxOfficeResult.dailyBoxOfficeList의 movieNm 배열을 반환하는 fetchMovieNames(date, fetchFn)를 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function fetchMovieNames(date, fetchFn)\n• date = \"20261201\"\n• fetchFn = 가상 비동기 API 함수 (fetch 대체)\n    URL 포함 \"targetDt=20261201\" → HTTP 200, JSON: {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"rank\":\"1\",\"movieNm\":\"파묘\",\"openDt\":\"2024-02-22\"},{\"rank\":\"2\",\"movieNm\":\"듄2...",
    "expectedOutput": "예시 1) fetchMovieNames(\"20261201\", fetchFn)\n     → [\"파묘\",\"듄2\"]  (ex16 fetch().then(res => res.json()) 영화명 추출)",
    "starterCode": "function fetchMovieNames(date, fetchFn) {\n  const url = `https://kobis.or.kr/api?targetDt=${date}`;\n  return fetchFn(url)\n    // HTTP 응답 객체(res)의 본문을 JSON 객체로 비동기 파싱하는 메서드를 적으세요\n    .then(res => res.___())\n    .then(data => data.boxOfficeResult.dailyBoxOfficeList.map(m => m.movieNm));\n}\n",
    "solutionCode": "function fetchMovieNames(date, fetchFn) {\n  const url = `https://kobis.or.kr/api?targetDt=${date}`;\n  return fetchFn(url)\n    .then(res => res.json())\n    .then(data => data.boxOfficeResult.dailyBoxOfficeList.map(m => m.movieNm));\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "fetchMovieNames",
      "testCases": [
        {
          "args": [
            "20261201",
            {
              "__mockFetch": {
                "routes": {
                  "targetDt=20261201": {
                    "ok": true,
                    "status": 200,
                    "body": {
                      "boxOfficeResult": {
                        "dailyBoxOfficeList": [
                          {
                            "rank": "1",
                            "movieNm": "파묘",
                            "openDt": "2024-02-22"
                          },
                          {
                            "rank": "2",
                            "movieNm": "듄2",
                            "openDt": "2024-02-28"
                          }
                        ]
                      }
                    }
                  }
                }
              }
            }
          ],
          "expected": [
            "파묘",
            "듄2"
          ],
          "description": "ex16 fetch().then(res => res.json()) 영화명 추출"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "fetch 2단 .then() 파이프라인",
        "body": "`fetch(url)`의 첫 응답 `res`는 아직 상태코드와 헤더가 담긴 Response 껍데기입니다. 안쪽 JSON 데이터를 꺼내려면 `res`의 파싱 메서드를 호출해 다음 `.then(data => ...)`으로 넘겨야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "표준 fetch().then() JSON 조회 예시",
        "body": "API에서 사용자 이름을 가져오는 기본 패턴입니다.",
        "codeExample": "fetch('https://api.example.com/user')\n  .then(res => res.json())\n  .then(data => data.name);"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "소문자 json 메서드",
        "body": "`res.___()`의 빈칸에 소문자 `json`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`res.json()`이 응답 본문을 객체로 파싱해 반환하고, 다음 `.then`이 `dailyBoxOfficeList`에서 `movieNm` 배열을 추출합니다.",
        "codeExample": "function fetchMovieNames(date, fetchFn) {\n  const url = `https://kobis.or.kr/api?targetDt=${date}`;\n  return fetchFn(url)\n    .then(res => res.json())\n    .then(data => data.boxOfficeResult.dailyBoxOfficeList.map(m => m.movieNm));\n}"
      }
    ],
    "sourceRef": "JavaScript J4F — fetch() · Promise .then() · res.json()",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 순위. 영화명 포맷 비동기 반환",
      "story": "[변형 실습] 본 문제에서 익힌 'fetch() · Promise .then() · res.json()' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "`${m.rank}. ${m.movieNm}` 문자열 배열을 Promise 체이닝으로 반환하는 fetchRankedMovies(date, fetchFn)를 작성하세요.",
      "providedData": "함수 구조: function fetchRankedMovies(date, fetchFn)\n• date = \"20261201\"\n• fetchFn = 가상 비동기 API 함수 (fetch 대체)\n    URL 포함 \"targetDt=20261201\" → HTTP 200, JSON: {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"rank\":\"1\",\"movieNm\":\"파묘\"}]}}",
      "expectedOutput": "예시 1) fetchRankedMovies(\"20261201\", fetchFn)\n     → [\"1. 파묘\"]  (순위. 영화명 포맷)",
      "starterCode": "function fetchRankedMovies(date, fetchFn) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function fetchRankedMovies(date, fetchFn) { return fetchFn(`https://kobis.or.kr/api?targetDt=${date}`).then(r => r.json()).then(d => d.boxOfficeResult.dailyBoxOfficeList.map(m => `${m.rank}. ${m.movieNm}`)); }",
      "grading": {
        "mode": "js_code",
        "functionName": "fetchRankedMovies",
        "testCases": [
          {
            "args": [
              "20261201",
              {
                "__mockFetch": {
                  "routes": {
                    "targetDt=20261201": {
                      "ok": true,
                      "status": 200,
                      "body": {
                        "boxOfficeResult": {
                          "dailyBoxOfficeList": [
                            {
                              "rank": "1",
                              "movieNm": "파묘"
                            }
                          ]
                        }
                      }
                    }
                  }
                }
              }
            ],
            "expected": [
              "1. 파묘"
            ],
            "description": "순위. 영화명 포맷"
          }
        ]
      }
    }
  },
  {
    "id": "J4-27",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-async",
    "sectionTitle": "수업 ex16: 비동기 통신(fetch · Promise · async/await · KOBIS 영화 API 렌더링) & JS 고급 최종 보스",
    "orderInStage": 27,
    "type": "write",
    "bossTier": "none",
    "title": "async/await + try-catch + res.ok HTTP 오류 안전 처리 (ex16 심화)",
    "conceptTag": "async/await · try-catch · res.ok",
    "story": "수업 `ex16` 실무 심화! 많은 개발자가 놓치는 사실: **`fetch()`는 서버가 404나 500 에러를 보내도 `catch`로 가지 않습니다!** (오직 인터넷 단절 같은 네트워크 오류만 `catch`로 감)\n따라서 반드시 응답 객체의 **`res.ok`**(HTTP 200~299 성공 여부 불리언)를 직접 확인해 HTTP 오류를 분기 처리해야 합니다!",
    "goal": "async 함수 safeFetchBoxOffice(date, fetchFn)에서 await fetchFn(`https://kobis.or.kr/api?targetDt=${date}`) 호출 후: !res.ok면 { ok: false, status: res.status, list: [] }, 네트워크 예외 시 { ok: false, status: 0, list: [] }, 정상 시 { ok: true, status: res.status, list: dailyBoxOfficeList }를 반환하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: async function safeFetchBoxOffice(date, fetchFn)\n• date = \"20261201\"\n• fetchFn = 가상 비동기 API 함수 (fetch 대체)\n    URL 포함 \"20261201\" → HTTP 200, JSON: {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"rank\":\"1\",\"movieNm\":\"파묘\"}]}}",
    "expectedOutput": "예시 1) safeFetchBoxOffice(\"20261201\", fetchFn)\n     → {\"ok\":true,\"status\":200,\"list\":[{\"rank\":\"1\",\"movieNm\":\"파묘\"}]}  (200 정상 응답)\n예시 2) safeFetchBoxOffice(\"99999999\", fetchFn)\n     → {\"ok\":false,\"status\":404,\"list\":[]}  (404 res.ok 실패 분기)\n예시 3) safeFetchBoxOffice(\"down\", fetchFn)\n     → {\"ok\":false,\"status\":0,\"list\":[]}  (네트워크 예외 catch)",
    "starterCode": "async function safeFetchBoxOffice(date, fetchFn) {\n  try {\n    const res = await fetchFn(`https://kobis.or.kr/api?targetDt=${date}`);\n    // HTTP 상태 코드가 2xx 성공인지 알려주는 Response 불리언 속성 이름을 적으세요\n    if (!res.___) return { ok: false, status: res.status, list: [] };\n    const data = await res.json();\n    return { ok: true, status: res.status, list: data.boxOfficeResult.dailyBoxOfficeList };\n  } catch (err) {\n    return { ok: false, status: 0, list: [] };\n  }\n}\n",
    "solutionCode": "async function safeFetchBoxOffice(date, fetchFn) {\n  try {\n    const res = await fetchFn(`https://kobis.or.kr/api?targetDt=${date}`);\n    if (!res.ok) return { ok: false, status: res.status, list: [] };\n    const data = await res.json();\n    return { ok: true, status: res.status, list: data.boxOfficeResult.dailyBoxOfficeList };\n  } catch (err) {\n    return { ok: false, status: 0, list: [] };\n  }\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "safeFetchBoxOffice",
      "testCases": [
        {
          "args": [
            "20261201",
            {
              "__mockFetch": {
                "routes": {
                  "20261201": {
                    "ok": true,
                    "status": 200,
                    "body": {
                      "boxOfficeResult": {
                        "dailyBoxOfficeList": [
                          {
                            "rank": "1",
                            "movieNm": "파묘"
                          }
                        ]
                      }
                    }
                  }
                }
              }
            }
          ],
          "expected": {
            "ok": true,
            "status": 200,
            "list": [
              {
                "rank": "1",
                "movieNm": "파묘"
              }
            ]
          },
          "description": "200 정상 응답"
        },
        {
          "args": [
            "99999999",
            {
              "__mockFetch": {
                "routes": {
                  "99999999": {
                    "ok": false,
                    "status": 404,
                    "body": {}
                  }
                }
              }
            }
          ],
          "expected": {
            "ok": false,
            "status": 404,
            "list": []
          },
          "description": "404 res.ok 실패 분기"
        },
        {
          "args": [
            "down",
            {
              "__mockFetch": {
                "routes": {
                  "down": {
                    "reject": true,
                    "error": "timeout"
                  }
                }
              }
            }
          ],
          "expected": {
            "ok": false,
            "status": 0,
            "list": []
          },
          "description": "네트워크 예외 catch"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "res.ok로 404/500 HTTP 오류 방어하기",
        "body": "`if (!res.속성)`이 참일 때 `{ ok: false, status: res.status, list: [] }`를 반환합니다. 응답이 정상(200~299)인지 나타내는 가장 짧은 2글자 불리언 속성입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "async/await + res.ok 안전 처리 예시",
        "body": "2xx 응답이 아니면 조기 반환으로 JSON 파싱 오류를 막습니다.",
        "codeExample": "const res = await fetch(url);\nif (!res.ok) {\n  return { error: `HTTP ${res.status}` };\n}\nconst data = await res.json();"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "2글자 불리언 속성명",
        "body": "`if (!res.___)`의 빈칸에 `ok`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`!res.ok`가 404/500 응답을 안전하게 걸러내고, 네트워크 단절은 `catch` 블록이 잡아 status 0으로 깔끔하게 반환합니다.",
        "codeExample": "async function safeFetchBoxOffice(date, fetchFn) {\n  try {\n    const res = await fetchFn(`https://kobis.or.kr/api?targetDt=${date}`);\n    if (!res.ok) return { ok: false, status: res.status, list: [] };\n    const data = await res.json();\n    return { ok: true, status: res.status, list: data.boxOfficeResult.dailyBoxOfficeList };\n  } catch (err) {\n    return { ok: false, status: 0, list: [] };\n  }\n}"
      }
    ],
    "sourceRef": "JavaScript J4F — async/await · try-catch · res.ok",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 실패 시 기본 메시지 반환 래퍼",
      "story": "[변형 실습] 본 문제에서 익힌 'async/await · try-catch · res.ok' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "정상 시 영화 개수, 오류(HTTP/네트워크) 시 -1을 반환하는 safeMovieCount(date, fetchFn)을 작성하세요.",
      "providedData": "함수 구조: async function safeMovieCount(date, fetchFn)\n• date = \"bad\"\n• fetchFn = 가상 비동기 API 함수 (fetch 대체)\n    URL 포함 \"bad\" → 네트워크 오류(reject)",
      "expectedOutput": "예시 1) safeMovieCount(\"bad\", fetchFn)\n     → -1  (예외 시 -1)",
      "starterCode": "async function safeMovieCount(date, fetchFn) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "async function safeMovieCount(date, fetchFn) { try { const r = await fetchFn(`https://kobis.or.kr/api?targetDt=${date}`); if (!r.ok) return -1; const d = await r.json(); return d.boxOfficeResult.dailyBoxOfficeList.length; } catch { return -1; } }",
      "grading": {
        "mode": "js_code",
        "functionName": "safeMovieCount",
        "testCases": [
          {
            "args": [
              "bad",
              {
                "__mockFetch": {
                  "routes": {
                    "bad": {
                      "reject": true
                    }
                  }
                }
              }
            ],
            "expected": -1,
            "description": "예외 시 -1"
          }
        ]
      }
    }
  },
  {
    "id": "J4-28",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-async",
    "sectionTitle": "수업 ex16: 비동기 통신(fetch · Promise · async/await · KOBIS 영화 API 렌더링) & JS 고급 최종 보스",
    "orderInStage": 28,
    "type": "write",
    "bossTier": "none",
    "title": "영화 박스오피스 JSON → 동적 HTML <table> DOM 렌더링 (ex16 핵심)",
    "conceptTag": "JSON 파싱 · 동적 HTML Table 렌더링",
    "story": "수업 `ex16`의 핵심 실습! 영화진흥위원회(KOBIS) 박스오피스 API 응답 객체 안의 각 영화 `m`에는 `m.rank`(순위), **`m.movieNm`(영화명)**, `m.openDt`(개봉일) 속성이 들어 있습니다.\n반복문으로 `<tr><td>...</td></tr>` 행 문자열을 누적해 `<table border=\"1\">`을 완성하고 `div.innerHTML`에 렌더링합니다!",
    "goal": "가상 document(doc)와 KOBIS 응답 객체 apiRes를 받아 `<table border=\"1\"><tr><th>순위</th><th>영화명</th><th>개봉일</th></tr>...</table>` HTML을 조립해 첫 번째 <div>의 innerHTML에 대입하고 반환하는 renderMovieTable(doc, apiRes)를 완성하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: function renderMovieTable(doc, apiRes)\n• doc = 가상 HTML 문서 (document 객체)\n    <div></div>\n• apiRes = {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"rank\":\"1\",\"movieNm\":\"파묘\",\"openDt\":\"2024-02-22\"},{\"rank\":\"2\",\"movieNm\":\"듄2\",\"openDt\":\"2024-02-28\"}]}}",
    "expectedOutput": "예시 1) renderMovieTable(doc, {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"rank\":\"1\",\"movieNm\":\"파묘\",\"openDt\":\"2024-02-...)\n     → \"<table border=\\\"1\\\"><tr><th>순위</th><th>영화명</th><th>개봉일</th></tr><tr><td>1</td><td>파묘</td><td>2024-02-22</td></tr><tr><td>2</td><td>듄2</td><td>2024-02-28</td></tr></table>\"  (ex16 영화 박스오피스 테이블 렌더링)",
    "starterCode": "function renderMovieTable(doc, apiRes) {\n  const movies = apiRes.boxOfficeResult.dailyBoxOfficeList;\n  let table = '<table border=\"1\"><tr><th>순위</th><th>영화명</th><th>개봉일</th></tr>';\n  for (const m of movies) {\n    // KOBIS 영화 객체 m에서 '영화명'이 들어있는 속성 이름을 빈칸(___)에 적으세요\n    table += `<tr><td>${m.rank}</td><td>${m.___}</td><td>${m.openDt}</td></tr>`;\n  }\n  table += '</table>';\n  const box = doc.getElementsByTagName('div')[0];\n  box.innerHTML = table;\n  return box.innerHTML;\n}\n",
    "solutionCode": "function renderMovieTable(doc, apiRes) {\n  const movies = apiRes.boxOfficeResult.dailyBoxOfficeList;\n  let table = '<table border=\"1\"><tr><th>순위</th><th>영화명</th><th>개봉일</th></tr>';\n  for (const m of movies) {\n    table += `<tr><td>${m.rank}</td><td>${m.movieNm}</td><td>${m.openDt}</td></tr>`;\n  }\n  table += '</table>';\n  const box = doc.getElementsByTagName('div')[0];\n  box.innerHTML = table;\n  return box.innerHTML;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "renderMovieTable",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "div",
                    "innerHTML": ""
                  }
                ]
              }
            },
            {
              "boxOfficeResult": {
                "dailyBoxOfficeList": [
                  {
                    "rank": "1",
                    "movieNm": "파묘",
                    "openDt": "2024-02-22"
                  },
                  {
                    "rank": "2",
                    "movieNm": "듄2",
                    "openDt": "2024-02-28"
                  }
                ]
              }
            }
          ],
          "expected": "<table border=\"1\"><tr><th>순위</th><th>영화명</th><th>개봉일</th></tr><tr><td>1</td><td>파묘</td><td>2024-02-22</td></tr><tr><td>2</td><td>듄2</td><td>2024-02-28</td></tr></table>",
          "description": "ex16 영화 박스오피스 테이블 렌더링"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "테이블 헤더(순위 · 영화명 · 개봉일)와 데이터 필드 대응",
        "body": "첫 칸은 `${m.rank}`(순위), 세 번째 칸은 `${m.openDt}`(개봉일)입니다. 가운데 두 번째 칸에는 KOBIS JSON의 영화명 필드 이름이 들어가야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "KOBIS API 영화 객체 구조 예시",
        "body": "제공 데이터의 예시 JSON을 보면 정확한 키 철자를 확인할 수 있습니다.",
        "codeExample": "// KOBIS 응답 객체 1건 구조:\n// { rank: '1', movieNm: '파묘', openDt: '2024-02-22' }\n`<tr><td>${m.rank}</td><td>${m.movieNm}</td></tr>`"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "대문자 N 철자 확인",
        "body": "`${m.___}`의 빈칸에 `movieNm`을 적으세요. (Name이 아니라 약어 `Nm`입니다!)"
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "모든 영화의 `rank`, `movieNm`, `openDt`로 `<tr>` 행을 조립해 `div.innerHTML`에 삽입하고 완성된 HTML 테이블을 반환합니다.",
        "codeExample": "function renderMovieTable(doc, apiRes) {\n  const movies = apiRes.boxOfficeResult.dailyBoxOfficeList;\n  let table = '<table border=\"1\"><tr><th>순위</th><th>영화명</th><th>개봉일</th></tr>';\n  for (const m of movies) {\n    table += `<tr><td>${m.rank}</td><td>${m.movieNm}</td><td>${m.openDt}</td></tr>`;\n  }\n  table += '</table>';\n  const box = doc.getElementsByTagName('div')[0];\n  box.innerHTML = table;\n  return box.innerHTML;\n}"
      }
    ],
    "sourceRef": "JavaScript J4F — JSON 파싱 · 동적 HTML Table 렌더링",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 상위 topN개 영화만 테이블 렌더링",
      "story": "[변형 실습] 본 문제에서 익힌 'JSON 파싱 · 동적 HTML Table 렌더링' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "상위 topN개 영화만 <tr>로 렌더링해 반환하는 renderTopMovies(doc, apiRes, topN)를 작성하세요.",
      "providedData": "함수 구조: function renderTopMovies(doc, apiRes, topN)\n• doc = 가상 HTML 문서 (document 객체)\n    <div></div>\n• apiRes = {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"rank\":\"1\",\"movieNm\":\"A\"},{\"rank\":\"2\",\"movieNm\":\"B\"}]}}\n• topN = 1",
      "expectedOutput": "예시 1) renderTopMovies(doc, {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"rank\":\"1\",\"movieNm\":\"A\"},{\"rank\":\"2\",\"movie..., 1)\n     → \"<table><tr><td>1</td><td>A</td></tr></table>\"  (상위 1건만 렌더링)",
      "starterCode": "function renderTopMovies(doc, apiRes, topN) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "function renderTopMovies(doc, apiRes, topN) { const list = apiRes.boxOfficeResult.dailyBoxOfficeList.slice(0, topN); const rows = list.map(m => `<tr><td>${m.rank}</td><td>${m.movieNm}</td></tr>`).join(''); const html = `<table>${rows}</table>`; doc.getElementsByTagName('div')[0].innerHTML = html; return html; }",
      "grading": {
        "mode": "js_code",
        "functionName": "renderTopMovies",
        "testCases": [
          {
            "args": [
              {
                "__miniDom": {
                  "elements": [
                    {
                      "tag": "div"
                    }
                  ]
                }
              },
              {
                "boxOfficeResult": {
                  "dailyBoxOfficeList": [
                    {
                      "rank": "1",
                      "movieNm": "A"
                    },
                    {
                      "rank": "2",
                      "movieNm": "B"
                    }
                  ]
                }
              },
              1
            ],
            "expected": "<table><tr><td>1</td><td>A</td></tr></table>",
            "description": "상위 1건만 렌더링"
          }
        ]
      }
    }
  },
  {
    "id": "J4-29",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-async",
    "sectionTitle": "수업 ex16: 비동기 통신(fetch · Promise · async/await · KOBIS 영화 API 렌더링) & JS 고급 최종 보스",
    "orderInStage": 29,
    "type": "write",
    "bossTier": "none",
    "title": "Promise.all 병렬 다중 일자 박스오피스 조회 & 누적 관객수 집계 (ex16 심화)",
    "conceptTag": "Promise.all · 병렬 fetch · Map 집계",
    "story": "여러 날짜의 박스오피스 API를 `for` 문 안에서 `await`로 하나씩 기다리면 날짜가 10개일 때 대기 시간이 10배로 늘어납니다.\n대신 **`Promise.all(프로미스배열)`**을 쓰면 모든 날짜 요청을 **동시에(병렬로) 출발**시키고, 전부 도착한 결과 배열을 한 번에 받아 관객수를 합산할 수 있습니다!",
    "goal": "async 함수 aggregateMultiDayMovies(dates, fetchFn)에서 Promise.all로 각 날짜의 API를 병렬 fetch해 영화명(movieNm)별 Number(audiCnt) 합계를 구하고, 누적 관객수 내림차순(동률 시 이름순) [{ movieNm, totalAudi }, ...]로 반환하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: async function aggregateMultiDayMovies(dates, fetchFn)\n• dates = [\"20261201\",\"20261202\"]\n• fetchFn = 가상 비동기 API 함수 (fetch 대체)\n    URL 포함 \"20261201\" → HTTP 200, JSON: {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"movieNm\":\"파묘\",\"audiCnt\":\"1000\"},{\"movieNm\":\"듄2\",\"audiCnt\":\"800\"}]}}\n    URL 포함 \"20261202\" → HTTP 200, JSON: {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"movieNm\":\"파묘\",\"audiCnt\":\"500\"},{\"movieNm\":\"듄2\",\"audiCnt\":\"900\"}]}}",
    "expectedOutput": "예시 1) aggregateMultiDayMovies([\"20261201\",\"20261202\"], fetchFn)\n     → [{\"movieNm\":\"듄2\",\"totalAudi\":1700},{\"movieNm\":\"파묘\",\"totalAudi\":1500}]  (2일 병렬 집계: 듄2(1700) > 파묘(1500))",
    "starterCode": "async function aggregateMultiDayMovies(dates, fetchFn) {\n  // 여러 비동기 fetch Promise를 병렬로 모두 기다리는 Promise 정적 메서드를 적으세요\n  const pages = await Promise.___(dates.map(async (d) => {\n    const res = await fetchFn(`https://kobis.or.kr/api?targetDt=${d}`);\n    const data = await res.json();\n    return data.boxOfficeResult.dailyBoxOfficeList;\n  }));\n  const totals = new Map();\n  for (const list of pages) {\n    for (const m of list) totals.set(m.movieNm, (totals.get(m.movieNm) || 0) + Number(m.audiCnt));\n  }\n  return [...totals.entries()]\n    .map(([movieNm, totalAudi]) => ({ movieNm, totalAudi }))\n    .sort((a, b) => (b.totalAudi - a.totalAudi) || a.movieNm.localeCompare(b.movieNm));\n}\n",
    "solutionCode": "async function aggregateMultiDayMovies(dates, fetchFn) {\n  const pages = await Promise.all(dates.map(async (d) => {\n    const res = await fetchFn(`https://kobis.or.kr/api?targetDt=${d}`);\n    const data = await res.json();\n    return data.boxOfficeResult.dailyBoxOfficeList;\n  }));\n  const totals = new Map();\n  for (const list of pages) {\n    for (const m of list) totals.set(m.movieNm, (totals.get(m.movieNm) || 0) + Number(m.audiCnt));\n  }\n  return [...totals.entries()]\n    .map(([movieNm, totalAudi]) => ({ movieNm, totalAudi }))\n    .sort((a, b) => (b.totalAudi - a.totalAudi) || a.movieNm.localeCompare(b.movieNm));\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "aggregateMultiDayMovies",
      "testCases": [
        {
          "args": [
            [
              "20261201",
              "20261202"
            ],
            {
              "__mockFetch": {
                "routes": {
                  "20261201": {
                    "ok": true,
                    "status": 200,
                    "body": {
                      "boxOfficeResult": {
                        "dailyBoxOfficeList": [
                          {
                            "movieNm": "파묘",
                            "audiCnt": "1000"
                          },
                          {
                            "movieNm": "듄2",
                            "audiCnt": "800"
                          }
                        ]
                      }
                    }
                  },
                  "20261202": {
                    "ok": true,
                    "status": 200,
                    "body": {
                      "boxOfficeResult": {
                        "dailyBoxOfficeList": [
                          {
                            "movieNm": "파묘",
                            "audiCnt": "500"
                          },
                          {
                            "movieNm": "듄2",
                            "audiCnt": "900"
                          }
                        ]
                      }
                    }
                  }
                }
              }
            }
          ],
          "expected": [
            {
              "movieNm": "듄2",
              "totalAudi": 1700
            },
            {
              "movieNm": "파묘",
              "totalAudi": 1500
            }
          ],
          "description": "2일 병렬 집계: 듄2(1700) > 파묘(1500)"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "병렬 비동기 처리: Promise.all()",
        "body": "`dates.map(async (d) => ...)`는 각 날짜별 Promise가 담긴 배열을 만듭니다. 이 배열의 모든 Promise가 완료될 때까지 병렬로 기다려 결과 배열을 돌려주는 메서드가 필요합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "Promise.all 병렬 요청 예시",
        "body": "여러 URL을 동시에 fetch해 모든 JSON 결과를 배열로 받는 예시입니다.",
        "codeExample": "const results = await Promise.all(\n  urls.map(url => fetch(url).then(r => r.json()))\n);"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "3글자 정적 메서드 이름",
        "body": "`Promise.___(...)`의 빈칸에 `all`을 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "`await Promise.all(...)`로 여러 날짜 데이터를 병렬 수집한 뒤 Map으로 영화별 `audiCnt`를 합산해 순위표를 반환합니다.",
        "codeExample": "async function aggregateMultiDayMovies(dates, fetchFn) {\n  const pages = await Promise.all(dates.map(async (d) => {\n    const res = await fetchFn(`https://kobis.or.kr/api?targetDt=${d}`);\n    const data = await res.json();\n    return data.boxOfficeResult.dailyBoxOfficeList;\n  }));\n  const totals = new Map();\n  for (const list of pages) {\n    for (const m of list) totals.set(m.movieNm, (totals.get(m.movieNm) || 0) + Number(m.audiCnt));\n  }\n  return [...totals.entries()]\n    .map(([movieNm, totalAudi]) => ({ movieNm, totalAudi }))\n    .sort((a, b) => (b.totalAudi - a.totalAudi) || a.movieNm.localeCompare(b.movieNm));\n}"
      }
    ],
    "sourceRef": "JavaScript J4F — Promise.all · 병렬 fetch · Map 집계",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 다중 일자 최다 관객 영화 1위",
      "story": "[변형 실습] 본 문제에서 익힌 'Promise.all · 병렬 fetch · Map 집계' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "여러 날짜 API를 병렬 조회해 누적 관객수 1위 영화명을 반환하는 topMultiDayMovie(dates, fetchFn)를 작성하세요.",
      "providedData": "함수 구조: async function topMultiDayMovie(dates, fetchFn)\n• dates = [\"20261201\",\"20261202\"]\n• fetchFn = 가상 비동기 API 함수 (fetch 대체)\n    URL 포함 \"20261201\" → HTTP 200, JSON: {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"movieNm\":\"A\",\"audiCnt\":\"100\"},{\"movieNm\":\"B\",\"audiCnt\":\"400\"}]}}\n    URL 포함 \"20261202\" → HTTP 200, JSON: {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"movieNm\":\"A\",\"audiCnt\":\"500\"}]}}",
      "expectedOutput": "예시 1) topMultiDayMovie([\"20261201\",\"20261202\"], fetchFn)\n     → \"A\"  (누적 600명 A 1위)",
      "starterCode": "async function topMultiDayMovie(dates, fetchFn) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "async function topMultiDayMovie(dates, fetchFn) { const pages = await Promise.all(dates.map(d => fetchFn(`https://kobis.or.kr/api?targetDt=${d}`).then(r => r.json()))); const m = new Map(); for (const p of pages) for (const x of p.boxOfficeResult.dailyBoxOfficeList) m.set(x.movieNm, (m.get(x.movieNm) || 0) + Number(x.audiCnt)); return [...m.entries()].sort((a, b) => b[1] - a[1])[0][0]; }",
      "grading": {
        "mode": "js_code",
        "functionName": "topMultiDayMovie",
        "testCases": [
          {
            "args": [
              [
                "20261201",
                "20261202"
              ],
              {
                "__mockFetch": {
                  "routes": {
                    "20261201": {
                      "ok": true,
                      "status": 200,
                      "body": {
                        "boxOfficeResult": {
                          "dailyBoxOfficeList": [
                            {
                              "movieNm": "A",
                              "audiCnt": "100"
                            },
                            {
                              "movieNm": "B",
                              "audiCnt": "400"
                            }
                          ]
                        }
                      }
                    },
                    "20261202": {
                      "ok": true,
                      "status": 200,
                      "body": {
                        "boxOfficeResult": {
                          "dailyBoxOfficeList": [
                            {
                              "movieNm": "A",
                              "audiCnt": "500"
                            }
                          ]
                        }
                      }
                    }
                  }
                }
              }
            ],
            "expected": "A",
            "description": "누적 600명 A 1위"
          }
        ]
      }
    }
  },
  {
    "id": "J4-30",
    "version": "5.4.0",
    "subject": "javascript",
    "stage": 4,
    "sectionId": "js-4-async",
    "sectionTitle": "수업 ex16: 비동기 통신(fetch · Promise · async/await · KOBIS 영화 API 렌더링) & JS 고급 최종 보스",
    "orderInStage": 30,
    "type": "boss",
    "bossTier": "stage",
    "title": "JavaScript 고급 최종 보스: 이벤트→fetch 영화 API→필터·렌더링 통합 앱 (ex16 총결산)",
    "conceptTag": "addEventListener · async fetch · 필터 · DOM Table 총결산",
    "story": "축하합니다! **JavaScript 120문제 최종 보스전(수업 `ex16` 실전 웹 앱 총결산)**입니다!\n버튼 클릭 이벤트(`addEventListener`) → 날짜 정규식 검증 → `async/await fetch` & `res.ok` 오류 방어 → **최소 관객수(`minAudi`) 이상 영화 필터링** → 순위 정렬 → 동적 `<table>` DOM 렌더링까지 실전 프런트엔드의 모든 요소를 한 번에 완성합니다!",
    "goal": "async 함수 runMovieApp(doc, fetchFn, minAudi)에서 #searchBtn에 async 클릭 리스너를 등록해: 1) #dateInput.value.trim()이 8자리 숫자(/^\\d{8}$/)가 아니면 #board.innerText='날짜 오류' 2) 정상이면 fetchFn 호출(오류 시 #board.innerText='통신 오류') 3) Number(m.audiCnt) >= minAudi인 영화만 순위(Number(rank)) 오름차순 정렬해 `<table border=\"1\"><tr><th>순위</th><th>영화명</th></tr>...</table>`를 #board.innerHTML에 렌더링합니다. await btn.click() 후 #board.innerHTML || #board.innerText를 반환하세요.\n(에디터의 빈칸 ___ 부분을 지우고 알맞은 JavaScript 코드로 완성하세요.)",
    "providedData": "함수 구조: async function runMovieApp(doc, fetchFn, minAudi)\n• doc = 가상 HTML 문서 (document 객체)\n    <input id=\"dateInput\" value=\"20261201\">\n    <button id=\"searchBtn\"></button>\n    <div id=\"board\"></div>\n• fetchFn = 가상 비동기 API 함수 (fetch 대체)\n    URL 포함 \"targetDt=20261201\" → HTTP 200, JSON: {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"rank\":\"2\",\"movieNm\":\"듄2\",\"audiCnt\":\"900\"},{\"rank\":\"1\",\"movieNm\":\"파묘\",\"aud...\n• minAudi = 500",
    "expectedOutput": "예시 1) runMovieApp(doc, fetchFn, 500)\n     → \"<table border=\\\"1\\\"><tr><th>순위</th><th>영화명</th></tr><tr><td>1</td><td>파묘</td></tr><tr><td>2</td><td>듄2</td></tr></table>\"  (관객수 500↑ 필터 + 순위순 테이블)\n예시 2) runMovieApp(doc, fetchFn, 500)\n     → \"날짜 오류\"  (기존 HTML이 있어도 잘못된 날짜 시 날짜 오류 덮어쓰기)\n예시 3) runMovieApp(doc, fetchFn, 500)\n     → \"통신 오류\"  (HTTP 500 응답 시 통신 오류 표시)",
    "starterCode": "async function runMovieApp(doc, fetchFn, minAudi) {\n  const btn = doc.getElementById('searchBtn');\n  const inp = doc.getElementById('dateInput');\n  const board = doc.getElementById('board');\n  btn.addEventListener('click', async () => {\n    const dt = inp.value.trim();\n    if (!/^\\d{8}$/.test(dt)) { board.innerText = '날짜 오류'; return; }\n    try {\n      const res = await fetchFn(`https://kobis.or.kr/api?targetDt=${dt}`);\n      if (!res.ok) { board.innerText = '통신 오류'; return; }\n      const data = await res.json();\n      const rows = data.boxOfficeResult.dailyBoxOfficeList\n        // 관객수(Number(m.audiCnt)) 필터링의 하한 기준 매개변수 이름을 적으세요\n        .filter(m => Number(m.audiCnt) >= ___)\n        .sort((a, b) => Number(a.rank) - Number(b.rank))\n        .map(m => `<tr><td>${m.rank}</td><td>${m.movieNm}</td></tr>`)\n        .join('');\n      board.innerHTML = `<table border=\"1\"><tr><th>순위</th><th>영화명</th></tr>${rows}</table>`;\n    } catch {\n      board.innerText = '통신 오류';\n    }\n  });\n  await btn.click();\n  return board.innerHTML || board.innerText;\n}\n",
    "solutionCode": "async function runMovieApp(doc, fetchFn, minAudi) {\n  const btn = doc.getElementById('searchBtn');\n  const inp = doc.getElementById('dateInput');\n  const board = doc.getElementById('board');\n  btn.addEventListener('click', async () => {\n    const dt = inp.value.trim();\n    if (!/^\\d{8}$/.test(dt)) { board.innerText = '날짜 오류'; return; }\n    try {\n      const res = await fetchFn(`https://kobis.or.kr/api?targetDt=${dt}`);\n      if (!res.ok) { board.innerText = '통신 오류'; return; }\n      const data = await res.json();\n      const rows = data.boxOfficeResult.dailyBoxOfficeList\n        .filter(m => Number(m.audiCnt) >= minAudi)\n        .sort((a, b) => Number(a.rank) - Number(b.rank))\n        .map(m => `<tr><td>${m.rank}</td><td>${m.movieNm}</td></tr>`)\n        .join('');\n      board.innerHTML = `<table border=\"1\"><tr><th>순위</th><th>영화명</th></tr>${rows}</table>`;\n    } catch {\n      board.innerText = '통신 오류';\n    }\n  });\n  await btn.click();\n  return board.innerHTML || board.innerText;\n}",
    "grading": {
      "mode": "js_code",
      "functionName": "runMovieApp",
      "testCases": [
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "input",
                    "id": "dateInput",
                    "value": "20261201"
                  },
                  {
                    "tag": "button",
                    "id": "searchBtn"
                  },
                  {
                    "tag": "div",
                    "id": "board"
                  }
                ]
              }
            },
            {
              "__mockFetch": {
                "routes": {
                  "targetDt=20261201": {
                    "ok": true,
                    "status": 200,
                    "body": {
                      "boxOfficeResult": {
                        "dailyBoxOfficeList": [
                          {
                            "rank": "2",
                            "movieNm": "듄2",
                            "audiCnt": "900"
                          },
                          {
                            "rank": "1",
                            "movieNm": "파묘",
                            "audiCnt": "1500"
                          },
                          {
                            "rank": "3",
                            "movieNm": "단편",
                            "audiCnt": "100"
                          }
                        ]
                      }
                    }
                  }
                }
              }
            },
            500
          ],
          "expected": "<table border=\"1\"><tr><th>순위</th><th>영화명</th></tr><tr><td>1</td><td>파묘</td></tr><tr><td>2</td><td>듄2</td></tr></table>",
          "description": "관객수 500↑ 필터 + 순위순 테이블"
        },
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "input",
                    "id": "dateInput",
                    "value": "2026-12"
                  },
                  {
                    "tag": "button",
                    "id": "searchBtn"
                  },
                  {
                    "tag": "div",
                    "id": "board",
                    "innerHTML": "<table>이전결과</table>"
                  }
                ]
              }
            },
            {
              "__mockFetch": {
                "routes": {}
              }
            },
            500
          ],
          "expected": "날짜 오류",
          "description": "기존 HTML이 있어도 잘못된 날짜 시 날짜 오류 덮어쓰기"
        },
        {
          "args": [
            {
              "__miniDom": {
                "elements": [
                  {
                    "tag": "input",
                    "id": "dateInput",
                    "value": "20261201"
                  },
                  {
                    "tag": "button",
                    "id": "searchBtn"
                  },
                  {
                    "tag": "div",
                    "id": "board"
                  }
                ]
              }
            },
            {
              "__mockFetch": {
                "routes": {
                  "20261201": {
                    "status": 500,
                    "body": {}
                  }
                }
              }
            },
            500
          ],
          "expected": "통신 오류",
          "description": "HTTP 500 응답 시 통신 오류 표시"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 개념 이해",
        "title": "관객수 필터 조건 확인",
        "body": "목표 설명을 보면 `Number(m.audiCnt) >= 최소관객수`인 영화만 남겨 테이블로 그려야 합니다. 함수 선언부 `async function runMovieApp(doc, fetchFn, minAudi)`의 세 번째 매개변수를 확인하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 문법 예시",
        "title": "문자열 숫자 변환 후 기준 필터링 예시",
        "body": "API의 `audiCnt`는 문자열 `'1500'`이므로 `Number()`로 바꾼 뒤 기준 변수와 비교합니다.",
        "codeExample": "const hit = movies.filter(m => Number(m.audiCnt) >= threshold);"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 핵심",
        "title": "하한 기준 매개변수명",
        "body": "`.filter(m => Number(m.audiCnt) >= ___)`의 빈칸에 `minAudi`를 적으세요."
      },
      {
        "level": 4,
        "label": "4단계 · 정답과 해설",
        "title": "완성 코드 및 원리 해설",
        "body": "날짜 형식·HTTP 상태 오류를 모두 방어하면서 `Number(m.audiCnt) >= minAudi` 조건에 맞는 영화만 순위순 HTML 테이블로 렌더링합니다.",
        "codeExample": "async function runMovieApp(doc, fetchFn, minAudi) {\n  const btn = doc.getElementById('searchBtn');\n  const inp = doc.getElementById('dateInput');\n  const board = doc.getElementById('board');\n  btn.addEventListener('click', async () => {\n    const dt = inp.value.trim();\n    if (!/^\\d{8}$/.test(dt)) { board.innerText = '날짜 오류'; return; }\n    try {\n      const res = await fetchFn(`https://kobis.or.kr/api?targetDt=${dt}`);\n      if (!res.ok) { board.innerText = '통신 오류'; return; }\n      const data = await res.json();\n      const rows = data.boxOfficeResult.dailyBoxOfficeList\n        .filter(m => Number(m.audiCnt) >= minAudi)\n        .sort((a, b) => Number(a.rank) - Number(b.rank))\n        .map(m => `<tr><td>${m.rank}</td><td>${m.movieNm}</td></tr>`)\n        .join('');\n      board.innerHTML = `<table border=\"1\"><tr><th>순위</th><th>영화명</th></tr>${rows}</table>`;\n    } catch {\n      board.innerText = '통신 오류';\n    }\n  });\n  await btn.click();\n  return board.innerHTML || board.innerText;\n}"
      }
    ],
    "sourceRef": "JavaScript J4F — addEventListener · async fetch · 필터 · DOM Table 총결산",
    "verified": true,
    "baseXp": 230,
    "baseCoins": 230,
    "variant": {
      "titleSuffix": "변형: 검색 결과 없음 안내 처리",
      "story": "[변형 실습] 본 문제에서 익힌 'addEventListener · async fetch · 필터 · DOM Table 총결산' 개념을 새로운 상황으로 복습합니다.\n아래 목표와 입출력 예시를 보고 함수 안의 빈칸(___)을 직접 구현해 보세요.",
      "goal": "필터링 결과가 0건이면 '결과 없음', 있으면 영화명 쉼표 결합 문자열을 반환하는 searchMoviesText(date, fetchFn, keyword)를 작성하세요.",
      "providedData": "함수 구조: async function searchMoviesText(date, fetchFn, keyword)\n• date = \"20261201\"\n• fetchFn = 가상 비동기 API 함수 (fetch 대체)\n    URL 포함 \"20261201\" → HTTP 200, JSON: {\"boxOfficeResult\":{\"dailyBoxOfficeList\":[{\"movieNm\":\"파묘\"},{\"movieNm\":\"듄2\"}]}}\n• keyword = \"없는영화\"",
      "expectedOutput": "예시 1) searchMoviesText(\"20261201\", fetchFn, \"없는영화\")\n     → \"결과 없음\"  (0건 폴백)",
      "starterCode": "async function searchMoviesText(date, fetchFn, keyword) {\n  // 변형 문제: 위의 목표와 입출력 예시를 참고해 빈칸(___)을 지우고 완성하세요\n  return ___;\n}\n",
      "solutionCode": "async function searchMoviesText(date, fetchFn, keyword) { const r = await fetchFn(`https://kobis.or.kr/api?targetDt=${date}`); const d = await r.json(); const hit = d.boxOfficeResult.dailyBoxOfficeList.filter(m => m.movieNm.includes(keyword)).map(m => m.movieNm); return hit.length ? hit.join(', ') : '결과 없음'; }",
      "grading": {
        "mode": "js_code",
        "functionName": "searchMoviesText",
        "testCases": [
          {
            "args": [
              "20261201",
              {
                "__mockFetch": {
                  "routes": {
                    "20261201": {
                      "ok": true,
                      "status": 200,
                      "body": {
                        "boxOfficeResult": {
                          "dailyBoxOfficeList": [
                            {
                              "movieNm": "파묘"
                            },
                            {
                              "movieNm": "듄2"
                            }
                          ]
                        }
                      }
                    }
                  }
                }
              },
              "없는영화"
            ],
            "expected": "결과 없음",
            "description": "0건 폴백"
          }
        ]
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "JavaScript 4스테이지 최종 보스",
      "title": "JavaScript 4스테이지 최종 보스",
      "maxHp": 330,
      "introLine": "addEventListener · async fetch · 필터 · DOM Table 총결산 실력으로 모든 테스트를 돌파해 보아라!",
      "defeatLine": "탁월한 JavaScript 웹·알고리즘 설계로구나!",
      "dropItemIds": []
    }
  }
];
