import { QuestDefinition } from '../types/rpg';

export const JAVA_QUESTS: QuestDefinition[] = [
  {
    "id": "JV1-1",
    "version": "5.0.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-base",
    "sectionTitle": "Java 기초 (main · 기본형 · 연산 · 형변환)",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "Java 시작점 main 메서드와 출력",
    "conceptTag": "public static void main · println",
    "story": "모든 Java 프로그램은 public static void main(String[] args)에서 시작합니다.",
    "goal": "main 메서드 안에서 System.out.println(\"Hello PyRPG\");를 출력하도록 완성하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "System.out.println 호출 · 출력 문자열 포함",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.___(\"Hello PyRPG\");\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello PyRPG\");\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "public static void main",
          "label": "main 메서드 시그니처"
        }
      ],
      "javaChecks": [
        {
          "pattern": "System.out.println",
          "description": "System.out.println 호출"
        },
        {
          "pattern": "Hello PyRPG",
          "description": "출력 문자열 포함"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "public static void main · println 접근 순서",
        "body": "줄바꿈 포함 표준 출력은 System.out.println입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `println` 입니다.",
        "codeExample": "println"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `println` 를 적용해 보세요.",
        "codeExample": "println"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello PyRPG\");\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1A — public static void main · println",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 길드 환영 인사 출력",
      "story": "Java 시작점 main 메서드와 출력의 변형 실습입니다.",
      "goal": "System.out.println(\"Welcome\");을 작성하세요.",
      "providedData": "Java 검증 2개",
      "expectedOutput": "println 출력 · Welcome 문자열",
      "starterCode": "public class Main { public static void main(String[] args) { System.out.___(\"Welcome\"); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { System.out.println(\"Welcome\"); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "System.out.println",
            "description": "println 출력"
          },
          {
            "pattern": "Welcome",
            "description": "Welcome 문자열"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-2",
    "version": "5.0.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-base",
    "sectionTitle": "Java 기초 (main · 기본형 · 연산 · 형변환)",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "Java 4대 기본 자료형 선언",
    "conceptTag": "int · double · boolean · String",
    "story": "Java는 정적 타입 언어이므로 변수 선언 시 자료형을 반드시 명시해야 합니다.",
    "goal": "int level = 5, double rate = 1.5, boolean ready = true, String name = \"Ria\"를 선언하고 출력하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (3개 항목)",
    "expectedOutput": "int 변수 선언 · double 변수 선언 · boolean 변수 선언",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int level = 5;\n        ___ rate = 1.5;\n        boolean ready = true;\n        String name = \"Ria\";\n        System.out.println(name + \" \" + level);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int level = 5;\n        double rate = 1.5;\n        boolean ready = true;\n        String name = \"Ria\";\n        System.out.println(name + \" \" + level);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "double",
          "label": "실수형 double"
        }
      ],
      "javaChecks": [
        {
          "pattern": "int level",
          "description": "int 변수 선언"
        },
        {
          "pattern": "double rate",
          "description": "double 변수 선언"
        },
        {
          "pattern": "boolean ready",
          "description": "boolean 변수 선언"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "int · double · boolean · String 접근 순서",
        "body": "실수(소수) 자료형은 double을 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `double` 입니다.",
        "codeExample": "double"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `double` 를 적용해 보세요.",
        "codeExample": "double"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int level = 5;\n        double rate = 1.5;\n        boolean ready = true;\n        String name = \"Ria\";\n        System.out.println(name + \" \" + level);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1A — int · double · boolean · String",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 상수 final 선언",
      "story": "Java 4대 기본 자료형 선언의 변형 실습입니다.",
      "goal": "final int MAX_HP = 100; 상수를 선언하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "final 상수 선언",
      "starterCode": "public class Main { public static void main(String[] args) { ___ int MAX_HP = 100; System.out.println(MAX_HP); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { final int MAX_HP = 100; System.out.println(MAX_HP); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "final int MAX_HP",
            "description": "final 상수 선언"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-3",
    "version": "5.0.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-base",
    "sectionTitle": "Java 기초 (main · 기본형 · 연산 · 형변환)",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "정수 나눗셈과 명시적 형변환 (double)",
    "conceptTag": "강제 형변환 (Casting)",
    "story": "Java에서 int / int는 소수점이 버려지므로 (double) 캐스팅이 필요합니다.",
    "goal": "int total = 7, count = 2일 때 (double) total / count로 실수 평균 3.5를 계산하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "(double) 캐스팅 적용 · double avg 저장",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int total = 7;\n        int count = 2;\n        double avg = ___ total / count;\n        System.out.println(avg);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int total = 7;\n        int count = 2;\n        double avg = (double) total / count;\n        System.out.println(avg);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "(double)",
          "label": "(double) 형변환"
        }
      ],
      "javaChecks": [
        {
          "pattern": "(double)",
          "description": "(double) 캐스팅 적용"
        },
        {
          "pattern": "double avg",
          "description": "double avg 저장"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "강제 형변환 (Casting) 접근 순서",
        "body": "정수 앞에 (double)을 붙여 실수 나눗셈을 수행합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `(double)` 입니다.",
        "codeExample": "(double)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `(double)` 를 적용해 보세요.",
        "codeExample": "(double)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int total = 7;\n        int count = 2;\n        double avg = (double) total / count;\n        System.out.println(avg);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1A — 강제 형변환 (Casting)",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 실수를 정수로 캐스팅",
      "story": "정수 나눗셈과 명시적 형변환 (double)의 변형 실습입니다.",
      "goal": "double pi = 3.14;를 (int)로 형변환해 출력하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "(int) 캐스팅",
      "starterCode": "public class Main { public static void main(String[] args) { double pi = 3.14; int n = ___ pi; System.out.println(n); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { double pi = 3.14; int n = (int) pi; System.out.println(n); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "(int)",
            "description": "(int) 캐스팅"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-4",
    "version": "5.0.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-base",
    "sectionTitle": "Java 기초 (main · 기본형 · 연산 · 형변환)",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "나머지(%)와 증감 연산자",
    "conceptTag": "산술 · 대입 연산자",
    "story": "남은 코인을 상자 가격으로 나눈 몫(/)과 나머지(%)를 구해 출력합니다.",
    "goal": "coins = 250, price = 110일 때 구매 가능 수량(/)과 잔액(%)을 각각 계산하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "몫 계산 · 나머지 계산",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int coins = 250;\n        int price = 110;\n        int count = coins / price;\n        int remain = coins ___ price;\n        System.out.println(count + \",\" + remain);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int coins = 250;\n        int price = 110;\n        int count = coins / price;\n        int remain = coins % price;\n        System.out.println(count + \",\" + remain);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "%",
          "label": "나머지 연산자(%)"
        }
      ],
      "javaChecks": [
        {
          "pattern": "coins / price",
          "description": "몫 계산"
        },
        {
          "pattern": "coins % price",
          "description": "나머지 계산"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "산술 · 대입 연산자 접근 순서",
        "body": "나머지 연산자는 % 기호입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `%` 입니다.",
        "codeExample": "%"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `%` 를 적용해 보세요.",
        "codeExample": "%"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int coins = 250;\n        int price = 110;\n        int count = coins / price;\n        int remain = coins % price;\n        System.out.println(count + \",\" + remain);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1A — 산술 · 대입 연산자",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 복합 대입 연산자(+=)",
      "story": "나머지(%)와 증감 연산자의 변형 실습입니다.",
      "goal": "hp += 30;으로 체력을 회복하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "+= 누적 대입",
      "starterCode": "public class Main { public static void main(String[] args) { int hp = 70; hp ___ 30; System.out.println(hp); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int hp = 70; hp += 30; System.out.println(hp); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "hp += 30",
            "description": "+= 누적 대입"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-5",
    "version": "5.0.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-base",
    "sectionTitle": "Java 기초 (main · 기본형 · 연산 · 형변환)",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "JV1A 보스: 삼항 연산자와 서식 출력(printf)",
    "conceptTag": "삼항 연산자 · printf",
    "story": "Java 기초 구간의 보스! 합격 여부를 삼항 연산자로 판별하고 System.out.printf로 출력하세요.",
    "goal": "score = 85일 때 60점 이상이면 \"PASS\" 아니면 \"FAIL\"을 result에 담고 System.out.printf(\"%s:%d\", result, score);로 출력하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "삼항 연산자 판별 · printf 서식 출력",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int score = 85;\n        String result = score >= 60 ? \"PASS\" : \"FAIL\";\n        System.out.___(\"%s:%d\", result, score);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int score = 85;\n        String result = score >= 60 ? \"PASS\" : \"FAIL\";\n        System.out.printf(\"%s:%d\", result, score);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "printf",
          "label": "System.out.printf"
        }
      ],
      "javaChecks": [
        {
          "pattern": "score >= 60 ? \"PASS\" : \"FAIL\"",
          "description": "삼항 연산자 판별"
        },
        {
          "pattern": "System.out.printf",
          "description": "printf 서식 출력"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "삼항 연산자 · printf 접근 순서",
        "body": "서식 지정 출력 메서드는 System.out.printf입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `printf` 입니다.",
        "codeExample": "printf"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `printf` 를 적용해 보세요.",
        "codeExample": "printf"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int score = 85;\n        String result = score >= 60 ? \"PASS\" : \"FAIL\";\n        System.out.printf(\"%s:%d\", result, score);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1A — 삼항 연산자 · printf",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 소수 2자리 printf",
      "story": "JV1A 보스: 삼항 연산자와 서식 출력(printf)의 변형 실습입니다.",
      "goal": "System.out.printf(\"%.2f\", 3.1415);를 작성하세요.",
      "providedData": "Java 검증 2개",
      "expectedOutput": "printf 출력 · 소수 2자리 포맷",
      "starterCode": "public class Main { public static void main(String[] args) { System.out.___(\"%.2f\", 3.1415); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { System.out.printf(\"%.2f\", 3.1415); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "System.out.printf",
            "description": "printf 출력"
          },
          {
            "pattern": "%.2f",
            "description": "소수 2자리 포맷"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "JV1A 클래스 수호자",
      "title": "Java JV1A 보스",
      "maxHp": 175,
      "introLine": "삼항 연산자 · printf 설계로 컴파일과 검증을 모두 돌파해 보아라!",
      "defeatLine": "견고한 객체지향 설계로구나! JVM의 축복이 함께하리라!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV1-6",
    "version": "5.0.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-ctrl",
    "sectionTitle": "조건문(if/switch) · 반복문(for/while) · 배열",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "if-else if 조건 분기문",
    "conceptTag": "if · else if · else",
    "story": "점수 구간에 따라 A/B/C 등급을 분기하는 기본 제어문입니다.",
    "goal": "score >= 90이면 'A', >= 80이면 'B', 그 외 'C'를 grade에 저장하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "90점 이상 분기 · 80점 이상 else if",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int score = 84;\n        char grade;\n        if (score >= 90) {\n            grade = 'A';\n        } ___ (score >= 80) {\n            grade = 'B';\n        } else {\n            grade = 'C';\n        }\n        System.out.println(grade);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int score = 84;\n        char grade;\n        if (score >= 90) {\n            grade = 'A';\n        } else if (score >= 80) {\n            grade = 'B';\n        } else {\n            grade = 'C';\n        }\n        System.out.println(grade);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "else if",
          "label": "else if 분기"
        }
      ],
      "javaChecks": [
        {
          "pattern": "if (score >= 90)",
          "description": "90점 이상 분기"
        },
        {
          "pattern": "else if (score >= 80)",
          "description": "80점 이상 else if"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "if · else if · else 접근 순서",
        "body": "Java의 추가 조건 분기는 else if 입니다(elif 아님!)."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `else if` 입니다.",
        "codeExample": "else if"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `else if` 를 적용해 보세요.",
        "codeExample": "else if"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int score = 84;\n        char grade;\n        if (score >= 90) {\n            grade = 'A';\n        } else if (score >= 80) {\n            grade = 'B';\n        } else {\n            grade = 'C';\n        }\n        System.out.println(grade);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1B — if · else if · else",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 논리 연산자 &&",
      "story": "if-else if 조건 분기문의 변형 실습입니다.",
      "goal": "age >= 20 && hasTicket 조건을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "AND 연산자 &&",
      "starterCode": "public class Main { public static void main(String[] args) { int age = 22; boolean hasTicket = true; if (age >= 20 ___ hasTicket) System.out.println(\"OK\"); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int age = 22; boolean hasTicket = true; if (age >= 20 && hasTicket) System.out.println(\"OK\"); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "&&",
            "description": "AND 연산자 &&"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-7",
    "version": "5.0.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-ctrl",
    "sectionTitle": "조건문(if/switch) · 반복문(for/while) · 배열",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "switch 문으로 직업별 무기 배정",
    "conceptTag": "switch · case · break",
    "story": "값이 명확히 나뉘는 분기에는 switch-case 문과 break를 사용합니다.",
    "goal": "job이 \"MAGE\"일 때 \"Staff\"를 출력하고 break로 빠져나오도록 완성하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "MAGE case 분기 · default 기본 분기",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String job = \"MAGE\";\n        switch (job) {\n            case \"WARRIOR\":\n                System.out.println(\"Sword\");\n                break;\n            ___ \"MAGE\":\n                System.out.println(\"Staff\");\n                break;\n            default:\n                System.out.println(\"Dagger\");\n        }\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        String job = \"MAGE\";\n        switch (job) {\n            case \"WARRIOR\":\n                System.out.println(\"Sword\");\n                break;\n            case \"MAGE\":\n                System.out.println(\"Staff\");\n                break;\n            default:\n                System.out.println(\"Dagger\");\n        }\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "switch",
          "label": "switch 문"
        },
        {
          "keyword": "break",
          "label": "break 제어"
        }
      ],
      "javaChecks": [
        {
          "pattern": "case \"MAGE\":",
          "description": "MAGE case 분기"
        },
        {
          "pattern": "default:",
          "description": "default 기본 분기"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "switch · case · break 접근 순서",
        "body": "분기 라벨 키워드는 case 입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `case` 입니다.",
        "codeExample": "case"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `case` 를 적용해 보세요.",
        "codeExample": "case"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        String job = \"MAGE\";\n        switch (job) {\n            case \"WARRIOR\":\n                System.out.println(\"Sword\");\n                break;\n            case \"MAGE\":\n                System.out.println(\"Staff\");\n                break;\n            default:\n                System.out.println(\"Dagger\");\n        }\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1B — switch · case · break",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: switch default",
      "story": "switch 문으로 직업별 무기 배정의 변형 실습입니다.",
      "goal": "default: 분기를 완성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "default 분기",
      "starterCode": "public class Main { public static void main(String[] args) { int n = 9; switch(n) { case 1: break; ___: System.out.println(\"ETC\"); } } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int n = 9; switch(n) { case 1: break; default: System.out.println(\"ETC\"); } } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "default:",
            "description": "default 분기"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-8",
    "version": "5.0.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-ctrl",
    "sectionTitle": "조건문(if/switch) · 반복문(for/while) · 배열",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "for 반복문으로 1~10 합계 누적",
    "conceptTag": "for 루프",
    "story": "정해진 횟수만큼 반복할 때는 for (초기식; 조건식; 증감식)을 사용합니다.",
    "goal": "1부터 10까지 합을 sum에 누적해 출력하는 for 루프를 완성하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "10 이하 반복 조건 · 증감식 i++",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 1; i <= 10; ___) {\n            sum += i;\n        }\n        System.out.println(sum);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 1; i <= 10; i++) {\n            sum += i;\n        }\n        System.out.println(sum);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "for (",
          "label": "for 반복문"
        }
      ],
      "javaChecks": [
        {
          "pattern": "i <= 10",
          "description": "10 이하 반복 조건"
        },
        {
          "pattern": "i++",
          "description": "증감식 i++"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "for 루프 접근 순서",
        "body": "i를 1씩 증가시키는 증감식은 i++ 입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `i++` 입니다.",
        "codeExample": "i++"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `i++` 를 적용해 보세요.",
        "codeExample": "i++"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 1; i <= 10; i++) {\n            sum += i;\n        }\n        System.out.println(sum);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1B — for 루프",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: while 반복문",
      "story": "for 반복문으로 1~10 합계 누적의 변형 실습입니다.",
      "goal": "while (n > 0) 루프를 완성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "while 조건 루프",
      "starterCode": "public class Main { public static void main(String[] args) { int n = 3; ___ (n > 0) { System.out.println(n); n--; } } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int n = 3; while (n > 0) { System.out.println(n); n--; } } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "while (n > 0)",
            "description": "while 조건 루프"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-9",
    "version": "5.0.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-ctrl",
    "sectionTitle": "조건문(if/switch) · 반복문(for/while) · 배열",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "1차원 배열과 향상된 for문(for-each)",
    "conceptTag": "int[] · for-each",
    "story": "Java 배열을 순회할 때 인덱스가 필요 없다면 for (int x : arr) 향상된 for문이 편리합니다.",
    "goal": "int[] scores 배열의 모든 원소를 향상된 for문으로 합산해 출력하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "향상된 for-each 문 · 배열 원소 합산",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] scores = {80, 90, 100};\n        int total = 0;\n        for (int s ___ scores) {\n            total += s;\n        }\n        System.out.println(total);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int[] scores = {80, 90, 100};\n        int total = 0;\n        for (int s : scores) {\n            total += s;\n        }\n        System.out.println(total);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "int[]",
          "label": "배열 타입 int[]"
        }
      ],
      "javaChecks": [
        {
          "pattern": "for (int s : scores)",
          "description": "향상된 for-each 문"
        },
        {
          "pattern": "total += s",
          "description": "배열 원소 합산"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "int[] · for-each 접근 순서",
        "body": "향상된 for문의 구분 기호는 콜론(:)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `:` 입니다.",
        "codeExample": ":"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `:` 를 적용해 보세요.",
        "codeExample": ":"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int[] scores = {80, 90, 100};\n        int total = 0;\n        for (int s : scores) {\n            total += s;\n        }\n        System.out.println(total);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1B — int[] · for-each",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 배열 길이(.length)",
      "story": "1차원 배열과 향상된 for문(for-each)의 변형 실습입니다.",
      "goal": "scores.length로 배열 길이를 출력하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "배열 length 속성",
      "starterCode": "public class Main { public static void main(String[] args) { int[] a = {1,2,3}; System.out.println(a.___); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int[] a = {1,2,3}; System.out.println(a.length); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "a.length",
            "description": "배열 length 속성"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-10",
    "version": "5.0.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-ctrl",
    "sectionTitle": "조건문(if/switch) · 반복문(for/while) · 배열",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "JV1B 보스: 배열 최댓값 탐색기",
    "conceptTag": "배열 · 조건 · 반복 종합",
    "story": "Java 입문 최종 보스! 배열을 순회하며 최댓값(max)을 찾아 출력하세요.",
    "goal": "int[] dmg = {12, 45, 33, 60, 28}에서 for 루프와 if로 최댓값을 구해 출력하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "최댓값 비교 조건 · 최댓값 갱신",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] dmg = {12, 45, 33, 60, 28};\n        int max = dmg[0];\n        for (int d : dmg) {\n            if (d > ___) {\n                max = d;\n            }\n        }\n        System.out.println(max);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int[] dmg = {12, 45, 33, 60, 28};\n        int max = dmg[0];\n        for (int d : dmg) {\n            if (d > max) {\n                max = d;\n            }\n        }\n        System.out.println(max);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "int[]",
          "label": "배열 선언"
        }
      ],
      "javaChecks": [
        {
          "pattern": "if (d > max)",
          "description": "최댓값 비교 조건"
        },
        {
          "pattern": "max = d",
          "description": "최댓값 갱신"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "배열 · 조건 · 반복 종합 접근 순서",
        "body": "현재 원소 d가 기존 max보다 크면 max를 갱신합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `max` 입니다.",
        "codeExample": "max"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `max` 를 적용해 보세요.",
        "codeExample": "max"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int[] dmg = {12, 45, 33, 60, 28};\n        int max = dmg[0];\n        for (int d : dmg) {\n            if (d > max) {\n                max = d;\n            }\n        }\n        System.out.println(max);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1B — 배열 · 조건 · 반복 종합",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 짝수만 continue 건너뛰기",
      "story": "JV1B 보스: 배열 최댓값 탐색기의 변형 실습입니다.",
      "goal": "홀수일 때 continue로 건너뛰고 짝수만 합산하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "continue 제어문",
      "starterCode": "public class Main { public static void main(String[] args) { int s = 0; for (int i = 1; i <= 6; i++) { if (i % 2 != 0) ___; s += i; } System.out.println(s); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int s = 0; for (int i = 1; i <= 6; i++) { if (i % 2 != 0) continue; s += i; } System.out.println(s); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "continue;",
            "description": "continue 제어문"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "JV1B 클래스 수호자",
      "title": "Java JV1B 보스",
      "maxHp": 175,
      "introLine": "배열 · 조건 · 반복 종합 설계로 컴파일과 검증을 모두 돌파해 보아라!",
      "defeatLine": "견고한 객체지향 설계로구나! JVM의 축복이 함께하리라!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV1-11",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-type",
    "sectionTitle": "기본형 심화 (char · long · final · String · Math)",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "문자형 char와 작은따옴표",
    "conceptTag": "char · 작은따옴표",
    "story": "Java에서 문자열(String)은 큰따옴표(\"\"), 단일 문자(char)는 작은따옴표('')를 씁니다.",
    "goal": "char grade = 'A';를 선언하고 출력하도록 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "char 변수 선언",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        ___ grade = 'A';\n        System.out.println(grade);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        char grade = 'A';\n        System.out.println(grade);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "char",
          "label": "char 자료형"
        }
      ],
      "javaChecks": [
        {
          "pattern": "char grade = 'A';",
          "description": "char 변수 선언"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "char · 작은따옴표 접근 순서",
        "body": "단일 문자 자료형은 char입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `char` 입니다.",
        "codeExample": "char"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `char` 를 적용해 보세요.",
        "codeExample": "char"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        char grade = 'A';\n        System.out.println(grade);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1C — char · 작은따옴표",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 큰 정수 long 리터럴",
      "story": "문자형 char와 작은따옴표의 변형 실습입니다.",
      "goal": "long gold = 3000000000L;를 선언하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "long L 리터럴",
      "starterCode": "public class Main { public static void main(String[] args) { ___ gold = 3000000000L; System.out.println(gold); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { long gold = 3000000000L; System.out.println(gold); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "long gold = 3000000000L;",
            "description": "long L 리터럴"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-12",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-type",
    "sectionTitle": "기본형 심화 (char · long · final · String · Math)",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "상수 선언 (final 키워드)",
    "conceptTag": "final 상수",
    "story": "한 번 설정한 뒤 절대 바뀌면 안 되는 최대 레벨 같은 값은 final로 상수 선언합니다.",
    "goal": "final int MAX_LEVEL = 40;을 선언하고 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "final 상수 선언",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        ___ int MAX_LEVEL = 40;\n        System.out.println(MAX_LEVEL);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        final int MAX_LEVEL = 40;\n        System.out.println(MAX_LEVEL);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "final",
          "label": "final 상수"
        }
      ],
      "javaChecks": [
        {
          "pattern": "final int MAX_LEVEL = 40;",
          "description": "final 상수 선언"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "final 상수 접근 순서",
        "body": "재할당 금지 상수 키워드는 final입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `final` 입니다.",
        "codeExample": "final"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `final` 를 적용해 보세요.",
        "codeExample": "final"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        final int MAX_LEVEL = 40;\n        System.out.println(MAX_LEVEL);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1C — final 상수",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 실수 상수 PI",
      "story": "상수 선언 (final 키워드)의 변형 실습입니다.",
      "goal": "final double PI = 3.14159;를 선언하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "final double 상수",
      "starterCode": "public class Main { public static void main(String[] args) { ___ double PI = 3.14159; System.out.println(PI); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { final double PI = 3.14159; System.out.println(PI); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "final double PI",
            "description": "final double 상수"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-13",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-type",
    "sectionTitle": "기본형 심화 (char · long · final · String · Math)",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "문자열 길이(length())와 한 글자 꺼내기(charAt)",
    "conceptTag": "length() · charAt(0)",
    "story": "Java 배열 길이는 .length지만 String 길이는 메서드 .length()를 호출합니다.",
    "goal": "String word = \"PyRPG\"의 길이와 첫 글자 word.charAt(0)을 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "0번 문자 추출",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String word = \"PyRPG\";\n        System.out.println(word.length());\n        System.out.println(word.___(0));\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        String word = \"PyRPG\";\n        System.out.println(word.length());\n        System.out.println(word.charAt(0));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": ".length()",
          "label": "String.length()"
        },
        {
          "keyword": ".charAt(",
          "label": "charAt()"
        }
      ],
      "javaChecks": [
        {
          "pattern": "word.charAt(0)",
          "description": "0번 문자 추출"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "length() · charAt(0) 접근 순서",
        "body": "문자열에서 특정 위치 문자를 꺼내는 메서드는 .charAt(0)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `charAt` 입니다.",
        "codeExample": "charAt"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `charAt` 를 적용해 보세요.",
        "codeExample": "charAt"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        String word = \"PyRPG\";\n        System.out.println(word.length());\n        System.out.println(word.charAt(0));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1C — length() · charAt(0)",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 대문자 변환(toUpperCase)",
      "story": "문자열 길이(length())와 한 글자 꺼내기(charAt)의 변형 실습입니다.",
      "goal": "word.toUpperCase()를 출력하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "toUpperCase()",
      "starterCode": "public class Main { public static void main(String[] args) { String w = \"java\"; System.out.println(w.___()); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { String w = \"java\"; System.out.println(w.toUpperCase()); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "w.toUpperCase()",
            "description": "toUpperCase()"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-14",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-type",
    "sectionTitle": "기본형 심화 (char · long · final · String · Math)",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "논리 연산자 (&& · || · !)",
    "conceptTag": "논리 연산자",
    "story": "조건 두 개가 모두 참이면 &&, 하나라도 참이면 ||, 반대는 ! 연산자를 씁니다.",
    "goal": "level >= 10 && hasKey 조건으로 보스방 입장을 판별하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "복합 AND 조건",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int level = 12;\n        boolean hasKey = true;\n        if (level >= 10 ___ hasKey) {\n            System.out.println(\"ENTER\");\n        }\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int level = 12;\n        boolean hasKey = true;\n        if (level >= 10 && hasKey) {\n            System.out.println(\"ENTER\");\n        }\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "&&",
          "label": "AND(&&)"
        }
      ],
      "javaChecks": [
        {
          "pattern": "level >= 10 && hasKey",
          "description": "복합 AND 조건"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "논리 연산자 접근 순서",
        "body": "둘 다 참이어야 하는 AND 연산자는 &&입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `&&` 입니다.",
        "codeExample": "&&"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `&&` 를 적용해 보세요.",
        "codeExample": "&&"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int level = 12;\n        boolean hasKey = true;\n        if (level >= 10 && hasKey) {\n            System.out.println(\"ENTER\");\n        }\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1C — 논리 연산자",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: OR 연산자(||)",
      "story": "논리 연산자 (&& · || · !)의 변형 실습입니다.",
      "goal": "isAdmin || isOwner 조건을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "OR(||) 조건",
      "starterCode": "public class Main { public static void main(String[] args) { boolean isAdmin = false, isOwner = true; if (isAdmin ___ isOwner) System.out.println(\"OK\"); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { boolean isAdmin = false, isOwner = true; if (isAdmin || isOwner) System.out.println(\"OK\"); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "isAdmin || isOwner",
            "description": "OR(||) 조건"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-15",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-type",
    "sectionTitle": "기본형 심화 (char · long · final · String · Math)",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "JV1C 보스: Math 클래스로 최대·최소·절댓값 계산",
    "conceptTag": "Math.max · Math.abs",
    "story": "기본형 구간의 보스! Math.max와 Math.abs를 조합해 두 공격력 중 큰 값과 차이를 구하세요.",
    "goal": "int a = 35, b = 50에 대해 Math.max(a, b)와 Math.abs(a - b)를 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "절댓값 차이 계산",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int a = 35, b = 50;\n        System.out.println(Math.max(a, b));\n        System.out.println(Math.___(a - b));\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int a = 35, b = 50;\n        System.out.println(Math.max(a, b));\n        System.out.println(Math.abs(a - b));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Math.max",
          "label": "Math.max"
        },
        {
          "keyword": "Math.abs",
          "label": "Math.abs"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Math.abs(a - b)",
          "description": "절댓값 차이 계산"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Math.max · Math.abs 접근 순서",
        "body": "절댓값 정적 메서드는 Math.abs()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `abs` 입니다.",
        "codeExample": "abs"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `abs` 를 적용해 보세요.",
        "codeExample": "abs"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int a = 35, b = 50;\n        System.out.println(Math.max(a, b));\n        System.out.println(Math.abs(a - b));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1C — Math.max · Math.abs",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: Math.min 최솟값",
      "story": "JV1C 보스: Math 클래스로 최대·최소·절댓값 계산의 변형 실습입니다.",
      "goal": "Math.min(a, b)를 출력하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Math.min",
      "starterCode": "public class Main { public static void main(String[] args) { System.out.println(Math.___(12, 7)); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { System.out.println(Math.min(12, 7)); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Math.min(12, 7)",
            "description": "Math.min"
          }
        ]
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "JV1C 클래스 수호자",
      "title": "Java JV1C 보스",
      "maxHp": 190,
      "introLine": "Math.max · Math.abs 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV1-16",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-loop2",
    "sectionTitle": "반복 제어 (do-while · 이중 for · break · continue)",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "do-while 최소 1회 실행 반복문",
    "conceptTag": "do { ... } while (...);",
    "story": "조건이 거짓이어도 본문을 최소 한 번은 실행해야 할 때 do-while 문을 사용합니다.",
    "goal": "count를 1부터 3까지 출력하는 do-while 문을 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "do-while 종료 세미콜론",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int count = 1;\n        ___ {\n            System.out.println(count);\n            count++;\n        } while (count <= 3);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int count = 1;\n        do {\n            System.out.println(count);\n            count++;\n        } while (count <= 3);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "do {",
          "label": "do-while 문"
        }
      ],
      "javaChecks": [
        {
          "pattern": "while (count <= 3);",
          "description": "do-while 종료 세미콜론"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "do { ... } while (...); 접근 순서",
        "body": "본문을 먼저 실행하는 키워드는 do 입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `do` 입니다.",
        "codeExample": "do"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `do` 를 적용해 보세요.",
        "codeExample": "do"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int count = 1;\n        do {\n            System.out.println(count);\n            count++;\n        } while (count <= 3);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1D — do { ... } while (...);",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 카운트다운 while",
      "story": "do-while 최소 1회 실행 반복문의 변형 실습입니다.",
      "goal": "n >= 1 동안 n--하며 출력하는 while 문을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "n-- 감소",
      "starterCode": "public class Main { public static void main(String[] args) { int n = 3; while (n >= 1) { System.out.println(n); ___; } } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int n = 3; while (n >= 1) { System.out.println(n); n--; } } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "n--;",
            "description": "n-- 감소"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-17",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-loop2",
    "sectionTitle": "반복 제어 (do-while · 이중 for · break · continue)",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "이중 for문으로 구구단 출력",
    "conceptTag": "중첩 for 루프",
    "story": "바깥 for문이 단(2~3), 안쪽 for문이 곱하는 수(1~9)를 순회하는 구구단 패턴입니다.",
    "goal": "i=2..3, j=1..9 이중 for문으로 i * j를 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "j 증가식 · 구구단 곱셈",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 2; i <= 3; i++) {\n            for (int j = 1; j <= 9; ___) {\n                System.out.println(i + \"x\" + j + \"=\" + (i * j));\n            }\n        }\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 2; i <= 3; i++) {\n            for (int j = 1; j <= 9; j++) {\n                System.out.println(i + \"x\" + j + \"=\" + (i * j));\n            }\n        }\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "for (int j = 1",
          "label": "안쪽 for문"
        }
      ],
      "javaChecks": [
        {
          "pattern": "j <= 9; j++",
          "description": "j 증가식"
        },
        {
          "pattern": "i * j",
          "description": "구구단 곱셈"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "중첩 for 루프 접근 순서",
        "body": "안쪽 반복 변수 j를 1씩 늘리는 증감식은 j++입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `j++` 입니다.",
        "codeExample": "j++"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `j++` 를 적용해 보세요.",
        "codeExample": "j++"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 2; i <= 3; i++) {\n            for (int j = 1; j <= 9; j++) {\n                System.out.println(i + \"x\" + j + \"=\" + (i * j));\n            }\n        }\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1D — 중첩 for 루프",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 별 찍기 삼각형",
      "story": "이중 for문으로 구구단 출력의 변형 실습입니다.",
      "goal": "i=1..4, j=1..i로 '*'을 출력하는 이중 for문을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "삼각형 조건 j<=i",
      "starterCode": "public class Main { public static void main(String[] args) { for (int i=1; i<=4; i++) { for (int j=1; j<=___; j++) System.out.print(\"*\"); System.out.println(); } } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { for (int i=1; i<=4; i++) { for (int j=1; j<=i; j++) System.out.print(\"*\"); System.out.println(); } } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "j<=i",
            "description": "삼각형 조건 j<=i"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-18",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-loop2",
    "sectionTitle": "반복 제어 (do-while · 이중 for · break · continue)",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "break로 첫 일치 값 찾고 즉시 종료",
    "conceptTag": "break 조기 종료",
    "story": "배열에서 목표값 target을 찾으면 남은 원소를 더 보지 않고 break로 빠져나옵니다.",
    "goal": "arr[i] == target일 때 found = i; 후 break;로 종료하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "인덱스 기록 후 break",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = {4, 8, 15, 16, 23};\n        int found = -1;\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] == 15) { found = i; ___; }\n        }\n        System.out.println(found);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = {4, 8, 15, 16, 23};\n        int found = -1;\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] == 15) { found = i; break; }\n        }\n        System.out.println(found);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "break;",
          "label": "break 탈출"
        }
      ],
      "javaChecks": [
        {
          "pattern": "found = i; break;",
          "description": "인덱스 기록 후 break"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "break 조기 종료 접근 순서",
        "body": "반복문을 즉시 중단하는 키워드는 break입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `break` 입니다.",
        "codeExample": "break"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `break` 를 적용해 보세요.",
        "codeExample": "break"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = {4, 8, 15, 16, 23};\n        int found = -1;\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] == 15) { found = i; break; }\n        }\n        System.out.println(found);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1D — break 조기 종료",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 3의 배수만 합산",
      "story": "break로 첫 일치 값 찾고 즉시 종료의 변형 실습입니다.",
      "goal": "i % 3 != 0이면 continue로 건너뛰어 합산하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "continue 건너뛰기",
      "starterCode": "public class Main { public static void main(String[] args) { int s=0; for(int i=1;i<=10;i++){ if(i%3!=0) ___; s+=i; } System.out.println(s); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int s=0; for(int i=1;i<=10;i++){ if(i%3!=0) continue; s+=i; } System.out.println(s); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "continue;",
            "description": "continue 건너뛰기"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-19",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-loop2",
    "sectionTitle": "반복 제어 (do-while · 이중 for · break · continue)",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "자릿수 합계 구하기 (while + % 10 + / 10)",
    "conceptTag": "while · % 10 · / 10",
    "story": "정수 n의 각 자릿수를 떼어내 더하는 고전 반복 알고리즘입니다.",
    "goal": "n > 0 동안 sum += n % 10; n /= 10;으로 자릿수 합을 구해 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "10으로 나누기",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int n = 1234, sum = 0;\n        while (n > 0) {\n            sum += n % 10;\n            n ___ 10;\n        }\n        System.out.println(sum);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int n = 1234, sum = 0;\n        while (n > 0) {\n            sum += n % 10;\n            n /= 10;\n        }\n        System.out.println(sum);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "% 10",
          "label": "일의 자리(% 10)"
        },
        {
          "keyword": "/= 10",
          "label": "자리 이동(/= 10)"
        }
      ],
      "javaChecks": [
        {
          "pattern": "n /= 10;",
          "description": "10으로 나누기"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "while · % 10 · / 10 접근 순서",
        "body": "끝자리를 제거하려면 n /= 10으로 몫만 남깁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `/=` 입니다.",
        "codeExample": "/="
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `/=` 를 적용해 보세요.",
        "codeExample": "/="
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int n = 1234, sum = 0;\n        while (n > 0) {\n            sum += n % 10;\n            n /= 10;\n        }\n        System.out.println(sum);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1D — while · % 10 · / 10",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 짝수 개수 카운터",
      "story": "자릿수 합계 구하기 (while + % 10 + / 10)의 변형 실습입니다.",
      "goal": "1~20 중 짝수 개수를 세어 출력하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "카운터 증가",
      "starterCode": "public class Main { public static void main(String[] args) { int c=0; for(int i=1;i<=20;i++) if(i%2==0) ___; System.out.println(c); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int c=0; for(int i=1;i<=20;i++) if(i%2==0) c++; System.out.println(c); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "c++;",
            "description": "카운터 증가"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-20",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-loop2",
    "sectionTitle": "반복 제어 (do-while · 이중 for · break · continue)",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "JV1D 보스: FizzBuzz 1~15 출력기",
    "conceptTag": "for · if-else if · 나머지 종합",
    "story": "반복문 보스! 1부터 15까지 15의 배수는 FizzBuzz, 3의 배수는 Fizz, 5의 배수는 Buzz를 출력하세요.",
    "goal": "i % 15 == 0 조건을 맨 먼저 검사하도록 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "15 배수 최우선 분기 · FizzBuzz 출력",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 15; i++) {\n            if (i % ___ == 0) System.out.println(\"FizzBuzz\");\n            else if (i % 3 == 0) System.out.println(\"Fizz\");\n            else if (i % 5 == 0) System.out.println(\"Buzz\");\n            else System.out.println(i);\n        }\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 15; i++) {\n            if (i % 15 == 0) System.out.println(\"FizzBuzz\");\n            else if (i % 3 == 0) System.out.println(\"Fizz\");\n            else if (i % 5 == 0) System.out.println(\"Buzz\");\n            else System.out.println(i);\n        }\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "else if",
          "label": "else if 분기"
        }
      ],
      "javaChecks": [
        {
          "pattern": "i % 15 == 0",
          "description": "15 배수 최우선 분기"
        },
        {
          "pattern": "FizzBuzz",
          "description": "FizzBuzz 출력"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "for · if-else if · 나머지 종합 접근 순서",
        "body": "3과 5의 공배수인 15를 가장 먼저 검사해야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `15` 입니다.",
        "codeExample": "15"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `15` 를 적용해 보세요.",
        "codeExample": "15"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 15; i++) {\n            if (i % 15 == 0) System.out.println(\"FizzBuzz\");\n            else if (i % 3 == 0) System.out.println(\"Fizz\");\n            else if (i % 5 == 0) System.out.println(\"Buzz\");\n            else System.out.println(i);\n        }\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1D — for · if-else if · 나머지 종합",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 1~n 홀수 합계",
      "story": "JV1D 보스: FizzBuzz 1~15 출력기의 변형 실습입니다.",
      "goal": "1~9 홀수 합을 구해 출력하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "2씩 증가",
      "starterCode": "public class Main { public static void main(String[] args) { int s=0; for(int i=1;i<=9;i+=___) s+=i; System.out.println(s); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int s=0; for(int i=1;i<=9;i+=2) s+=i; System.out.println(s); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "i+=2",
            "description": "2씩 증가"
          }
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "JV1D 클래스 수호자",
      "title": "Java JV1D 보스",
      "maxHp": 190,
      "introLine": "for · if-else if · 나머지 종합 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV1-21",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-arr2",
    "sectionTitle": "배열 생성(new) · Arrays 유틸 · 역순 순회 & 입문 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "new 키워드로 빈 배열 생성 및 채우기",
    "conceptTag": "new int[n]",
    "story": "초기값을 나중에 계산해 채울 때는 new int[5]로 크기 5짜리 정수 배열을 먼저 할당합니다.",
    "goal": "크기 5인 int[] nums를 생성하고 nums[i] = (i + 1) * 10;으로 채우세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "배열 인덱스 채우기",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] nums = ___ int[5];\n        for (int i = 0; i < nums.length; i++) nums[i] = (i + 1) * 10;\n        System.out.println(nums[4]);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int[] nums = new int[5];\n        for (int i = 0; i < nums.length; i++) nums[i] = (i + 1) * 10;\n        System.out.println(nums[4]);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "new int[5]",
          "label": "new int[5] 할당"
        }
      ],
      "javaChecks": [
        {
          "pattern": "nums[i] = (i + 1) * 10;",
          "description": "배열 인덱스 채우기"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "new int[n] 접근 순서",
        "body": "배열 메모리 할당 키워드는 new입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `new` 입니다.",
        "codeExample": "new"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `new` 를 적용해 보세요.",
        "codeExample": "new"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int[] nums = new int[5];\n        for (int i = 0; i < nums.length; i++) nums[i] = (i + 1) * 10;\n        System.out.println(nums[4]);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1E — new int[n]",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: String 배열 생성",
      "story": "new 키워드로 빈 배열 생성 및 채우기의 변형 실습입니다.",
      "goal": "new String[3]을 생성하고 0번에 \"PyRPG\"를 저장하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "String 배열 생성",
      "starterCode": "public class Main { public static void main(String[] args) { String[] a = ___ String[3]; a[0] = \"PyRPG\"; System.out.println(a[0]); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { String[] a = new String[3]; a[0] = \"PyRPG\"; System.out.println(a[0]); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "new String[3]",
            "description": "String 배열 생성"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-22",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-arr2",
    "sectionTitle": "배열 생성(new) · Arrays 유틸 · 역순 순회 & 입문 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "Arrays.sort와 Arrays.toString 출력",
    "conceptTag": "java.util.Arrays",
    "story": "Java 배열은 그냥 println하면 주소값이 나오므로 Arrays.toString(arr)로 내용물을 출력합니다.",
    "goal": "Arrays.sort(nums)로 정렬한 뒤 Arrays.toString(nums)로 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "오름차순 정렬",
    "starterCode": "import java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {30, 10, 20};\n        Arrays.___(nums);\n        System.out.println(Arrays.toString(nums));\n    }\n}\n",
    "solutionCode": "import java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {30, 10, 20};\n        Arrays.sort(nums);\n        System.out.println(Arrays.toString(nums));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Arrays.sort",
          "label": "Arrays.sort"
        },
        {
          "keyword": "Arrays.toString",
          "label": "Arrays.toString"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Arrays.sort(nums);",
          "description": "오름차순 정렬"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "java.util.Arrays 접근 순서",
        "body": "배열 정렬 유틸 메서드는 Arrays.sort(nums)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `sort` 입니다.",
        "codeExample": "sort"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `sort` 를 적용해 보세요.",
        "codeExample": "sort"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {30, 10, 20};\n        Arrays.sort(nums);\n        System.out.println(Arrays.toString(nums));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1E — java.util.Arrays",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 배열 복사 (Arrays.copyOf)",
      "story": "Arrays.sort와 Arrays.toString 출력의 변형 실습입니다.",
      "goal": "Arrays.copyOf(a, a.length)로 복사본을 만드세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Arrays.copyOf",
      "starterCode": "import java.util.Arrays; class M { void f(int[] a) { int[] b = Arrays.___(a, a.length); } }\n",
      "solutionCode": "import java.util.Arrays; class M { void f(int[] a) { int[] b = Arrays.copyOf(a, a.length); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Arrays.copyOf(",
            "description": "Arrays.copyOf"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-23",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-arr2",
    "sectionTitle": "배열 생성(new) · Arrays 유틸 · 역순 순회 & 입문 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "배열 역순 순회하기",
    "conceptTag": "for (i = length - 1; i >= 0; i--)",
    "story": "마지막 인덱스(arr.length - 1)부터 0까지 거꾸로 순회하며 원소를 출력합니다.",
    "goal": "i = arr.length - 1부터 i >= 0까지 감소하며 arr[i]를 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "0까지 감소 순회",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = {10, 20, 30};\n        for (int i = arr.length - 1; i >= ___; i--) {\n            System.out.println(arr[i]);\n        }\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = {10, 20, 30};\n        for (int i = arr.length - 1; i >= 0; i--) {\n            System.out.println(arr[i]);\n        }\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "arr.length - 1",
          "label": "마지막 인덱스"
        }
      ],
      "javaChecks": [
        {
          "pattern": "i >= 0; i--",
          "description": "0까지 감소 순회"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "for (i = length - 1; i >= 0; i--) 접근 순서",
        "body": "첫 번째 요소의 인덱스인 0까지 포함(i >= 0)해야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `0` 입니다.",
        "codeExample": "0"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `0` 를 적용해 보세요.",
        "codeExample": "0"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int[] arr = {10, 20, 30};\n        for (int i = arr.length - 1; i >= 0; i--) {\n            System.out.println(arr[i]);\n        }\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1E — for (i = length - 1; i >= 0; i--)",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 배열 최솟값 구하기",
      "story": "배열 역순 순회하기의 변형 실습입니다.",
      "goal": "int min = arr[0]; 후 최솟값을 구하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "최솟값 갱신",
      "starterCode": "public class Main { public static void main(String[] args) { int[] a={5,2,9}; int min=a[0]; for(int x:a) if(x < ___) min=x; System.out.println(min); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int[] a={5,2,9}; int min=a[0]; for(int x:a) if(x < min) min=x; System.out.println(min); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "if(x < min)",
            "description": "최솟값 갱신"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-24",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-arr2",
    "sectionTitle": "배열 생성(new) · Arrays 유틸 · 역순 순회 & 입문 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "배열 평균 이상 원소 개수 세기",
    "conceptTag": "배열 2패스 집계",
    "story": "첫 순회에서 평균(double)을 구하고, 두 번째 순회에서 평균 이상 원소가 몇 개인지 셉니다.",
    "goal": "scores의 평균 avg = (double) sum / scores.length를 구한 뒤 s >= avg인 개수를 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "평균 이상 카운트",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[] scores = {60, 80, 90, 70};\n        int sum = 0;\n        for (int s : scores) sum += s;\n        double avg = (double) sum / scores.length;\n        int cnt = 0;\n        for (int s : scores) if (s >= ___) cnt++;\n        System.out.println(cnt);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int[] scores = {60, 80, 90, 70};\n        int sum = 0;\n        for (int s : scores) sum += s;\n        double avg = (double) sum / scores.length;\n        int cnt = 0;\n        for (int s : scores) if (s >= avg) cnt++;\n        System.out.println(cnt);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "(double)",
          "label": "실수 평균 캐스팅"
        }
      ],
      "javaChecks": [
        {
          "pattern": "if (s >= avg) cnt++;",
          "description": "평균 이상 카운트"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "배열 2패스 집계 접근 순서",
        "body": "각 점수 s를 평균 avg와 비교합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `avg` 입니다.",
        "codeExample": "avg"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `avg` 를 적용해 보세요.",
        "codeExample": "avg"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int[] scores = {60, 80, 90, 70};\n        int sum = 0;\n        for (int s : scores) sum += s;\n        double avg = (double) sum / scores.length;\n        int cnt = 0;\n        for (int s : scores) if (s >= avg) cnt++;\n        System.out.println(cnt);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1E — 배열 2패스 집계",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 배열 값 일괄 채우기(Arrays.fill)",
      "story": "배열 평균 이상 원소 개수 세기의 변형 실습입니다.",
      "goal": "Arrays.fill(arr, 1)로 배열을 1로 채우세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Arrays.fill",
      "starterCode": "import java.util.Arrays; class M { void f() { int[] a = new int[4]; Arrays.___(a, 1); } }\n",
      "solutionCode": "import java.util.Arrays; class M { void f() { int[] a = new int[4]; Arrays.fill(a, 1); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Arrays.fill(a, 1)",
            "description": "Arrays.fill"
          }
        ]
      }
    }
  },
  {
    "id": "JV1-25",
    "version": "5.1.0",
    "subject": "java",
    "stage": 1,
    "sectionId": "java-1-arr2",
    "sectionTitle": "배열 생성(new) · Arrays 유틸 · 역순 순회 & 입문 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "Java 입문 최종 보스: 점수 배열 정렬·최고점·평균 종합 리포트",
    "conceptTag": "Java 입문 총정리",
    "story": "Java 입문 최종 보스! 배열 정렬, 합계, 실수 평균, 합격자 수(>=70)까지 main에서 완벽히 출력하세요.",
    "goal": "Arrays.sort(scores)로 정렬하고 합계·실수 평균·70점 이상 인원 수를 계산해 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "배열 길이 나눗셈 · printf 출력",
    "starterCode": "import java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        int[] scores = {55, 85, 95, 70, 60};\n        Arrays.sort(scores);\n        int sum = 0, pass = 0;\n        for (int s : scores) {\n            sum += s;\n            if (s >= 70) pass++;\n        }\n        double avg = (double) sum / ___;\n        System.out.printf(\"MAX:%d AVG:%.1f PASS:%d\", scores[scores.length - 1], avg, pass);\n    }\n}\n",
    "solutionCode": "import java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        int[] scores = {55, 85, 95, 70, 60};\n        Arrays.sort(scores);\n        int sum = 0, pass = 0;\n        for (int s : scores) {\n            sum += s;\n            if (s >= 70) pass++;\n        }\n        double avg = (double) sum / scores.length;\n        System.out.printf(\"MAX:%d AVG:%.1f PASS:%d\", scores[scores.length - 1], avg, pass);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Arrays.sort",
          "label": "Arrays.sort"
        },
        {
          "keyword": "(double)",
          "label": "(double) 형변환"
        }
      ],
      "javaChecks": [
        {
          "pattern": "scores.length",
          "description": "배열 길이 나눗셈"
        },
        {
          "pattern": "System.out.printf",
          "description": "printf 출력"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Java 입문 총정리 접근 순서",
        "body": "원소 개수는 scores.length입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `scores.length` 입니다.",
        "codeExample": "scores.length"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `scores.length` 를 적용해 보세요.",
        "codeExample": "scores.length"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        int[] scores = {55, 85, 95, 70, 60};\n        Arrays.sort(scores);\n        int sum = 0, pass = 0;\n        for (int s : scores) {\n            sum += s;\n            if (s >= 70) pass++;\n        }\n        double avg = (double) sum / scores.length;\n        System.out.printf(\"MAX:%d AVG:%.1f PASS:%d\", scores[scores.length - 1], avg, pass);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV1E — Java 입문 총정리",
    "verified": true,
    "baseXp": 220,
    "baseCoins": 220,
    "variant": {
      "titleSuffix": "변형: 짝수 배열 필터 카운트",
      "story": "Java 입문 최종 보스: 점수 배열 정렬·최고점·평균 종합 리포트의 변형 실습입니다.",
      "goal": "int[] a에서 짝수 합과 개수를 함께 출력하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "짝수 합 누적",
      "starterCode": "public class Main { public static void main(String[] args) { int[] a={2,5,8,3}; int sum=0; for(int x:a) if(x%2==0) ___+=x; System.out.println(sum); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { int[] a={2,5,8,3}; int sum=0; for(int x:a) if(x%2==0) sum+=x; System.out.println(sum); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "sum+=x;",
            "description": "짝수 합 누적"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "Java 1스테이지 최종 보스",
      "title": "Java 1스테이지 최종 보스",
      "maxHp": 320,
      "introLine": "Java 입문 총정리 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV2-1",
    "version": "5.0.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-mtd",
    "sectionTitle": "static 메서드 · String API · 2차원 배열",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "static 메서드 정의와 반환(return)",
    "conceptTag": "static 메서드 · return",
    "story": "반복되는 계산 로직은 반환 타입을 명시한 static 메서드로 분리합니다.",
    "goal": "두 정수 a, b의 합을 반환하는 public static int add(int a, int b) 메서드를 완성하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "int 반환 static 메서드 · 합계 반환",
    "starterCode": "public class Main {\n    public static ___ add(int a, int b) {\n        return a + b;\n    }\n    public static void main(String[] args) {\n        System.out.println(add(10, 20));\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static int add(int a, int b) {\n        return a + b;\n    }\n    public static void main(String[] args) {\n        System.out.println(add(10, 20));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "return",
          "label": "return 문"
        }
      ],
      "javaChecks": [
        {
          "pattern": "public static int add",
          "description": "int 반환 static 메서드"
        },
        {
          "pattern": "return a + b",
          "description": "합계 반환"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "static 메서드 · return 접근 순서",
        "body": "정수를 반환하므로 반환 타입은 int입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `int` 입니다.",
        "codeExample": "int"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `int` 를 적용해 보세요.",
        "codeExample": "int"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static int add(int a, int b) {\n        return a + b;\n    }\n    public static void main(String[] args) {\n        System.out.println(add(10, 20));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2A — static 메서드 · return",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 짝수 판별 boolean 메서드",
      "story": "static 메서드 정의와 반환(return)의 변형 실습입니다.",
      "goal": "public static boolean isEven(int n)을 완성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "boolean 메서드",
      "starterCode": "public class Main { public static ___ isEven(int n) { return n % 2 == 0; } }\n",
      "solutionCode": "public class Main { public static boolean isEven(int n) { return n % 2 == 0; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "public static boolean isEven",
            "description": "boolean 메서드"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-2",
    "version": "5.0.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-mtd",
    "sectionTitle": "static 메서드 · String API · 2차원 배열",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "문자열 내용 비교 (.equals)",
    "conceptTag": "String.equals()",
    "story": "Java에서 문자열 내용을 비교할 때 ==는 주소를 비교하므로 반드시 .equals()를 써야 합니다!",
    "goal": "input.equals(\"ADMIN\")으로 문자열을 안전하게 비교하도록 완성하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (1개 항목)",
    "expectedOutput": "equals() 내용 비교",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String input = new String(\"ADMIN\");\n        if (input.___(\"ADMIN\")) {\n            System.out.println(\"GRANTED\");\n        }\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        String input = new String(\"ADMIN\");\n        if (input.equals(\"ADMIN\")) {\n            System.out.println(\"GRANTED\");\n        }\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": ".equals(",
          "label": "String.equals()"
        }
      ],
      "javaChecks": [
        {
          "pattern": "input.equals(\"ADMIN\")",
          "description": "equals() 내용 비교"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "String.equals() 접근 순서",
        "body": "문자열 내용 비교 메서드는 .equals()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `equals` 입니다.",
        "codeExample": "equals"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `equals` 를 적용해 보세요.",
        "codeExample": "equals"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        String input = new String(\"ADMIN\");\n        if (input.equals(\"ADMIN\")) {\n            System.out.println(\"GRANTED\");\n        }\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2A — String.equals()",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 대소문자 무시 비교",
      "story": "문자열 내용 비교 (.equals)의 변형 실습입니다.",
      "goal": "equalsIgnoreCase()로 \"admin\"과 비교하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "equalsIgnoreCase 사용",
      "starterCode": "public class Main { public static void main(String[] args) { String s = \"ADMIN\"; System.out.println(s.___(\"admin\")); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { String s = \"ADMIN\"; System.out.println(s.equalsIgnoreCase(\"admin\")); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "equalsIgnoreCase",
            "description": "equalsIgnoreCase 사용"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-3",
    "version": "5.0.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-mtd",
    "sectionTitle": "static 메서드 · String API · 2차원 배열",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "문자열 자르기(substring)와 분할(split)",
    "conceptTag": "substring · split",
    "story": "코드 문자열 \"PR-2026-01\"에서 연도와 조각을 추출합니다.",
    "goal": "code.split(\"-\")으로 문자열 배열을 만들고 parts[1]을 출력하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (1개 항목)",
    "expectedOutput": "split 결과 String[] 저장",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String code = \"PR-2026-01\";\n        String[] parts = code.___(\"-\");\n        System.out.println(parts[1]);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        String code = \"PR-2026-01\";\n        String[] parts = code.split(\"-\");\n        System.out.println(parts[1]);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": ".split(",
          "label": "String.split()"
        }
      ],
      "javaChecks": [
        {
          "pattern": "String[] parts = code.split(\"-\")",
          "description": "split 결과 String[] 저장"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "substring · split 접근 순서",
        "body": "구분자로 문자열을 나누는 메서드는 .split(\"-\")입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `split` 입니다.",
        "codeExample": "split"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `split` 를 적용해 보세요.",
        "codeExample": "split"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        String code = \"PR-2026-01\";\n        String[] parts = code.split(\"-\");\n        System.out.println(parts[1]);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2A — substring · split",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: StringBuilder 문자열 뒤집기",
      "story": "문자열 자르기(substring)와 분할(split)의 변형 실습입니다.",
      "goal": "new StringBuilder(s).reverse().toString()을 작성하세요.",
      "providedData": "Java 검증 2개",
      "expectedOutput": "StringBuilder 사용 · reverse() 호출",
      "starterCode": "public class Main { public static void main(String[] args) { String s = \"JAVA\"; System.out.println(new StringBuilder(s).___().toString()); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { String s = \"JAVA\"; System.out.println(new StringBuilder(s).reverse().toString()); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "StringBuilder",
            "description": "StringBuilder 사용"
          },
          {
            "pattern": ".reverse()",
            "description": "reverse() 호출"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-4",
    "version": "5.0.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-mtd",
    "sectionTitle": "static 메서드 · String API · 2차원 배열",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "2차원 배열 순회 (int[][])",
    "conceptTag": "int[][] · 이중 for",
    "story": "행과 열로 이루어진 2차원 점수표의 전체 합을 이중 for문으로 계산합니다.",
    "goal": "int[][] grid의 모든 원소를 이중 for문으로 합산해 출력하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (1개 항목)",
    "expectedOutput": "2차원 인덱싱 grid[i][j]",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int[][] grid = {{1, 2}, {3, 4}};\n        int sum = 0;\n        for (int i = 0; i < grid.length; i++) {\n            for (int j = 0; j < grid[i].length; j++) {\n                sum += ___;\n            }\n        }\n        System.out.println(sum);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int[][] grid = {{1, 2}, {3, 4}};\n        int sum = 0;\n        for (int i = 0; i < grid.length; i++) {\n            for (int j = 0; j < grid[i].length; j++) {\n                sum += grid[i][j];\n            }\n        }\n        System.out.println(sum);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "int[][]",
          "label": "2차원 배열 int[][]"
        }
      ],
      "javaChecks": [
        {
          "pattern": "grid[i][j]",
          "description": "2차원 인덱싱 grid[i][j]"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "int[][] · 이중 for 접근 순서",
        "body": "i행 j열 원소는 grid[i][j]로 접근합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `grid[i][j]` 입니다.",
        "codeExample": "grid[i][j]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `grid[i][j]` 를 적용해 보세요.",
        "codeExample": "grid[i][j]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int[][] grid = {{1, 2}, {3, 4}};\n        int sum = 0;\n        for (int i = 0; i < grid.length; i++) {\n            for (int j = 0; j < grid[i].length; j++) {\n                sum += grid[i][j];\n            }\n        }\n        System.out.println(sum);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2A — int[][] · 이중 for",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 메서드 오버로딩",
      "story": "2차원 배열 순회 (int[][])의 변형 실습입니다.",
      "goal": "int 2개와 double 2개 add 메서드를 오버로딩하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "오버로딩 메서드",
      "starterCode": "public class Main { static int add(int a, int b) { return a+b; } static ___ add(double a, double b) { return a+b; } }\n",
      "solutionCode": "public class Main { static int add(int a, int b) { return a+b; } static double add(double a, double b) { return a+b; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "static double add(double a, double b)",
            "description": "오버로딩 메서드"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-5",
    "version": "5.0.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-mtd",
    "sectionTitle": "static 메서드 · String API · 2차원 배열",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "JV2A 보스: 재귀 팩토리얼 메서드 구현",
    "conceptTag": "재귀 호출(Recursion)",
    "story": "메서드 구간의 보스! 기저 조건(n <= 1)과 재귀 호출을 갖춘 factorial 메서드를 완성하세요.",
    "goal": "n <= 1이면 1, 아니면 n * factorial(n - 1)을 반환하는 static int factorial(int n)을 작성하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "재귀 기저 조건 · 재귀 점화식",
    "starterCode": "public class Main {\n    public static int factorial(int n) {\n        if (n <= 1) return 1;\n        return n * ___;\n    }\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static int factorial(int n) {\n        if (n <= 1) return 1;\n        return n * factorial(n - 1);\n    }\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "factorial(n - 1)",
          "label": "재귀 호출"
        }
      ],
      "javaChecks": [
        {
          "pattern": "if (n <= 1) return 1",
          "description": "재귀 기저 조건"
        },
        {
          "pattern": "n * factorial(n - 1)",
          "description": "재귀 점화식"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "재귀 호출(Recursion) 접근 순서",
        "body": "자기 자신을 n - 1로 호출합니다: factorial(n - 1)."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `factorial(n - 1)` 입니다.",
        "codeExample": "factorial(n - 1)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `factorial(n - 1)` 를 적용해 보세요.",
        "codeExample": "factorial(n - 1)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static int factorial(int n) {\n        if (n <= 1) return 1;\n        return n * factorial(n - 1);\n    }\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2A — 재귀 호출(Recursion)",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 가변 인자 합계",
      "story": "JV2A 보스: 재귀 팩토리얼 메서드 구현의 변형 실습입니다.",
      "goal": "int... nums 가변 인자 합계 메서드를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "가변 인자(...)",
      "starterCode": "public class Main { static int sum(int___ nums) { int s=0; for(int x:nums) s+=x; return s; } }\n",
      "solutionCode": "public class Main { static int sum(int... nums) { int s=0; for(int x:nums) s+=x; return s; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "int... nums",
            "description": "가변 인자(...)"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "JV2A 클래스 수호자",
      "title": "Java JV2A 보스",
      "maxHp": 175,
      "introLine": "재귀 호출(Recursion) 설계로 컴파일과 검증을 모두 돌파해 보아라!",
      "defeatLine": "견고한 객체지향 설계로구나! JVM의 축복이 함께하리라!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV2-6",
    "version": "5.0.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-oop",
    "sectionTitle": "클래스 · 생성자(this) · 캡슐화 · ArrayList",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "클래스와 생성자 (class · this)",
    "conceptTag": "class · 생성자 · this",
    "story": "객체지향의 핵심! 필드와 생성자(this.name = name)를 갖춘 Hero 클래스를 정의합니다.",
    "goal": "Hero 클래스의 생성자에서 this.name = name; this.hp = hp;를 초기화하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "this.name 초기화 · this.hp 초기화",
    "starterCode": "class Hero {\n    String name;\n    int hp;\n    Hero(String name, int hp) {\n        ___.name = name;\n        this.hp = hp;\n    }\n}\n",
    "solutionCode": "class Hero {\n    String name;\n    int hp;\n    Hero(String name, int hp) {\n        this.name = name;\n        this.hp = hp;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "class Hero",
          "label": "Hero 클래스"
        },
        {
          "keyword": "this.",
          "label": "this 키워드"
        }
      ],
      "javaChecks": [
        {
          "pattern": "this.name = name",
          "description": "this.name 초기화"
        },
        {
          "pattern": "this.hp = hp",
          "description": "this.hp 초기화"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "class · 생성자 · this 접근 순서",
        "body": "현재 인스턴스의 필드를 가리킬 때 this.name을 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `this` 입니다.",
        "codeExample": "this"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `this` 를 적용해 보세요.",
        "codeExample": "this"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Hero {\n    String name;\n    int hp;\n    Hero(String name, int hp) {\n        this.name = name;\n        this.hp = hp;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2B — class · 생성자 · this",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: new로 인스턴스 생성",
      "story": "클래스와 생성자 (class · this)의 변형 실습입니다.",
      "goal": "Hero h = new Hero(\"Ria\", 100);을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "new 객체 생성",
      "starterCode": "public class Main { public static void main(String[] args) { Hero h = ___ Hero(\"Ria\", 100); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { Hero h = new Hero(\"Ria\", 100); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "new Hero(",
            "description": "new 객체 생성"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-7",
    "version": "5.0.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-oop",
    "sectionTitle": "클래스 · 생성자(this) · 캡슐화 · ArrayList",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "캡슐화 (private 필드와 getter)",
    "conceptTag": "private · 캡슐화",
    "story": "외부에서 데이터를 함부로 덮어쓰지 못하도록 필드를 private으로 숨기고 getter 메서드로 읽습니다.",
    "goal": "private int coins; 필드와 public int getCoins() 메서드를 완성하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "private 필드 은닉 · getter 메서드",
    "starterCode": "class Wallet {\n    ___ int coins;\n    Wallet(int coins) { this.coins = coins; }\n    public int getCoins() { return coins; }\n}\n",
    "solutionCode": "class Wallet {\n    private int coins;\n    Wallet(int coins) { this.coins = coins; }\n    public int getCoins() { return coins; }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "private",
          "label": "private 접근 제어자"
        }
      ],
      "javaChecks": [
        {
          "pattern": "private int coins",
          "description": "private 필드 은닉"
        },
        {
          "pattern": "public int getCoins()",
          "description": "getter 메서드"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "private · 캡슐화 접근 순서",
        "body": "외부 직접 접근을 막는 접근 제어자는 private입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `private` 입니다.",
        "codeExample": "private"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `private` 를 적용해 보세요.",
        "codeExample": "private"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Wallet {\n    private int coins;\n    Wallet(int coins) { this.coins = coins; }\n    public int getCoins() { return coins; }\n}"
      }
    ],
    "sourceRef": "Java JV2B — private · 캡슐화",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: setter 검증 로직",
      "story": "캡슐화 (private 필드와 getter)의 변형 실습입니다.",
      "goal": "amount > 0일 때만 coins += amount를 수행하는 addCoins 메서드를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "안전한 setter 증가",
      "starterCode": "class Wallet { private int coins; public void addCoins(int a) { if (a > 0) ___ += a; } }\n",
      "solutionCode": "class Wallet { private int coins; public void addCoins(int a) { if (a > 0) coins += a; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "coins += a",
            "description": "안전한 setter 증가"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-8",
    "version": "5.0.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-oop",
    "sectionTitle": "클래스 · 생성자(this) · 캡슐화 · ArrayList",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "제네릭 ArrayList 추가와 조회",
    "conceptTag": "ArrayList<String>",
    "story": "크기가 고정된 배열과 달리 ArrayList는 동적으로 원소를 추가(.add)하고 꺼낼(.get) 수 있습니다.",
    "goal": "ArrayList<String> bag에 \"Sword\"를 추가(.add)하고 크기(.size())를 출력하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "add() 원소 추가 · size() 크기 확인",
    "starterCode": "import java.util.ArrayList;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> bag = new ArrayList<>();\n        bag.___(\"Sword\");\n        System.out.println(bag.size());\n    }\n}\n",
    "solutionCode": "import java.util.ArrayList;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> bag = new ArrayList<>();\n        bag.add(\"Sword\");\n        System.out.println(bag.size());\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "ArrayList<String>",
          "label": "ArrayList 제네릭"
        }
      ],
      "javaChecks": [
        {
          "pattern": "bag.add(\"Sword\")",
          "description": "add() 원소 추가"
        },
        {
          "pattern": "bag.size()",
          "description": "size() 크기 확인"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "ArrayList<String> 접근 순서",
        "body": "ArrayList 원소 추가 메서드는 .add()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `add` 입니다.",
        "codeExample": "add"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `add` 를 적용해 보세요.",
        "codeExample": "add"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.ArrayList;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> bag = new ArrayList<>();\n        bag.add(\"Sword\");\n        System.out.println(bag.size());\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2B — ArrayList<String>",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 원소 조회(.get)",
      "story": "제네릭 ArrayList 추가와 조회의 변형 실습입니다.",
      "goal": "bag.get(0)으로 첫 번째 원소를 출력하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "get(0) 조회",
      "starterCode": "import java.util.*; class M { void f(ArrayList<String> bag) { System.out.println(bag.___(0)); } }\n",
      "solutionCode": "import java.util.*; class M { void f(ArrayList<String> bag) { System.out.println(bag.get(0)); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "bag.get(0)",
            "description": "get(0) 조회"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-9",
    "version": "5.0.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-oop",
    "sectionTitle": "클래스 · 생성자(this) · 캡슐화 · ArrayList",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "toString() 오버라이딩",
    "conceptTag": "@Override · toString()",
    "story": "객체를 println으로 출력할 때 보기 좋은 문자열이 나오도록 toString()을 재정의합니다.",
    "goal": "Item 클래스에 @Override public String toString()을 구현해 name + \":\" + price를 반환하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (1개 항목)",
    "expectedOutput": "toString() 오버라이드",
    "starterCode": "class Item {\n    String name;\n    int price;\n    ___\n    public String toString() {\n        return name + \":\" + price;\n    }\n}\n",
    "solutionCode": "class Item {\n    String name;\n    int price;\n    @Override\n    public String toString() {\n        return name + \":\" + price;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "@Override",
          "label": "@Override 애너테이션"
        }
      ],
      "javaChecks": [
        {
          "pattern": "public String toString()",
          "description": "toString() 오버라이드"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "@Override · toString() 접근 순서",
        "body": "부모 메서드를 재정의할 때는 @Override를 붙입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `@Override` 입니다.",
        "codeExample": "@Override"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `@Override` 를 적용해 보세요.",
        "codeExample": "@Override"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Item {\n    String name;\n    int price;\n    @Override\n    public String toString() {\n        return name + \":\" + price;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2B — @Override · toString()",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: static 카운터 필드",
      "story": "toString() 오버라이딩의 변형 실습입니다.",
      "goal": "모든 객체가 공유하는 static int count = 0; 필드를 선언하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "static 공유 필드",
      "starterCode": "class Guild { ___ int count = 0; }\n",
      "solutionCode": "class Guild { static int count = 0; }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "static int count",
            "description": "static 공유 필드"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-10",
    "version": "5.0.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-oop",
    "sectionTitle": "클래스 · 생성자(this) · 캡슐화 · ArrayList",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "JV2B 보스: 인벤토리 클래스 종합 구현",
    "conceptTag": "OOP + ArrayList 종합",
    "story": "Java 초급 최종 보스! private ArrayList를 품고 아이템을 추가·집계하는 Inventory 클래스를 완성하세요.",
    "goal": "Inventory 클래스에 private ArrayList<String> items, addItem(String name), count() 메서드를 모두 구현하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "addItem 구현 · count() 구현",
    "starterCode": "import java.util.ArrayList;\nclass Inventory {\n    private ArrayList<String> items = new ArrayList<>();\n    public void addItem(String name) {\n        items.___(name);\n    }\n    public int count() {\n        return items.size();\n    }\n}\n",
    "solutionCode": "import java.util.ArrayList;\nclass Inventory {\n    private ArrayList<String> items = new ArrayList<>();\n    public void addItem(String name) {\n        items.add(name);\n    }\n    public int count() {\n        return items.size();\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "private ArrayList<String>",
          "label": "캡슐화된 ArrayList"
        }
      ],
      "javaChecks": [
        {
          "pattern": "items.add(name)",
          "description": "addItem 구현"
        },
        {
          "pattern": "return items.size()",
          "description": "count() 구현"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "OOP + ArrayList 종합 접근 순서",
        "body": "내부 리스트 items에 .add(name)으로 추가합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `add` 입니다.",
        "codeExample": "add"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `add` 를 적용해 보세요.",
        "codeExample": "add"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.ArrayList;\nclass Inventory {\n    private ArrayList<String> items = new ArrayList<>();\n    public void addItem(String name) {\n        items.add(name);\n    }\n    public int count() {\n        return items.size();\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2B — OOP + ArrayList 종합",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 보유 여부 contains",
      "story": "JV2B 보스: 인벤토리 클래스 종합 구현의 변형 실습입니다.",
      "goal": "items.contains(name)을 반환하는 hasItem 메서드를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "contains() 확인",
      "starterCode": "import java.util.*; class Inv { ArrayList<String> items = new ArrayList<>(); boolean hasItem(String n) { return items.___(n); } }\n",
      "solutionCode": "import java.util.*; class Inv { ArrayList<String> items = new ArrayList<>(); boolean hasItem(String n) { return items.contains(n); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "items.contains(n)",
            "description": "contains() 확인"
          }
        ]
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "JV2B 클래스 수호자",
      "title": "Java JV2B 보스",
      "maxHp": 175,
      "introLine": "OOP + ArrayList 종합 설계로 컴파일과 검증을 모두 돌파해 보아라!",
      "defeatLine": "견고한 객체지향 설계로구나! JVM의 축복이 함께하리라!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV2-11",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-str2",
    "sectionTitle": "String API 심화 · StringBuilder · 파싱(parseInt)",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "부분 문자열 추출 (substring)",
    "conceptTag": "String.substring(start, end)",
    "story": "날짜 문자열 \"2026-12-03\"에서 연도 \"2026\"만 substring(0, 4)으로 추출합니다.",
    "goal": "date.substring(0, 4)를 year에 저장하고 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "0~3 인덱스 추출",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String date = \"2026-12-03\";\n        String year = date.___(0, 4);\n        System.out.println(year);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        String date = \"2026-12-03\";\n        String year = date.substring(0, 4);\n        System.out.println(year);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": ".substring(",
          "label": "String.substring()"
        }
      ],
      "javaChecks": [
        {
          "pattern": "date.substring(0, 4)",
          "description": "0~3 인덱스 추출"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "String.substring(start, end) 접근 순서",
        "body": "문자열 부분 추출 메서드는 .substring(0, 4)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `substring` 입니다.",
        "codeExample": "substring"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `substring` 를 적용해 보세요.",
        "codeExample": "substring"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        String date = \"2026-12-03\";\n        String year = date.substring(0, 4);\n        System.out.println(year);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2C — String.substring(start, end)",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 포함 여부 contains",
      "story": "부분 문자열 추출 (substring)의 변형 실습입니다.",
      "goal": "msg.contains(\"BOSS\") 결과를 출력하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "contains() 검사",
      "starterCode": "public class Main { public static void main(String[] args) { String msg = \"FINAL BOSS\"; System.out.println(msg.___(\"BOSS\")); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { String msg = \"FINAL BOSS\"; System.out.println(msg.contains(\"BOSS\")); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "msg.contains(\"BOSS\")",
            "description": "contains() 검사"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-12",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-str2",
    "sectionTitle": "String API 심화 · StringBuilder · 파싱(parseInt)",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "공백 제거(trim)와 문자 치환(replace)",
    "conceptTag": "trim · replace",
    "story": "입력 문자열의 양쪽 공백을 제거하고 언더바('_')를 공백으로 치환합니다.",
    "goal": "raw.trim().replace(\"_\", \" \") 결과를 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "문자열 치환",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        String raw = \"  PyRPG_Guild  \";\n        String clean = raw.trim().___(\"_\", \" \");\n        System.out.println(clean);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        String raw = \"  PyRPG_Guild  \";\n        String clean = raw.trim().replace(\"_\", \" \");\n        System.out.println(clean);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": ".trim()",
          "label": "trim()"
        },
        {
          "keyword": ".replace(",
          "label": "replace()"
        }
      ],
      "javaChecks": [
        {
          "pattern": ".replace(\"_\", \" \")",
          "description": "문자열 치환"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "trim · replace 접근 순서",
        "body": "문자열 치환 메서드는 .replace(대상, 바꿀문자)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `replace` 입니다.",
        "codeExample": "replace"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `replace` 를 적용해 보세요.",
        "codeExample": "replace"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        String raw = \"  PyRPG_Guild  \";\n        String clean = raw.trim().replace(\"_\", \" \");\n        System.out.println(clean);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2C — trim · replace",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 특정 문자 위치 (indexOf)",
      "story": "공백 제거(trim)와 문자 치환(replace)의 변형 실습입니다.",
      "goal": "email.indexOf(\"@\") 위치를 출력하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "indexOf()",
      "starterCode": "public class Main { public static void main(String[] args) { String e = \"a@b.com\"; System.out.println(e.___(\"@\")); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { String e = \"a@b.com\"; System.out.println(e.indexOf(\"@\")); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "e.indexOf(\"@\")",
            "description": "indexOf()"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-13",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-str2",
    "sectionTitle": "String API 심화 · StringBuilder · 파싱(parseInt)",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "StringBuilder로 반복 문자열 효율 결합",
    "conceptTag": "StringBuilder.append()",
    "story": "루프 안에서 String += 는 매번 새 객체를 만들어 느립니다. StringBuilder.append()로 O(n) 결합합니다.",
    "goal": "StringBuilder에 1~5를 append한 뒤 sb.toString()을 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "append() 결합 · toString() 변환",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder();\n        for (int i = 1; i <= 5; i++) sb.___(i);\n        System.out.println(sb.toString());\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder();\n        for (int i = 1; i <= 5; i++) sb.append(i);\n        System.out.println(sb.toString());\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "StringBuilder",
          "label": "StringBuilder"
        }
      ],
      "javaChecks": [
        {
          "pattern": "sb.append(i)",
          "description": "append() 결합"
        },
        {
          "pattern": "sb.toString()",
          "description": "toString() 변환"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "StringBuilder.append() 접근 순서",
        "body": "StringBuilder에 이어 붙이는 메서드는 .append()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `append` 입니다.",
        "codeExample": "append"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `append` 를 적용해 보세요.",
        "codeExample": "append"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder();\n        for (int i = 1; i <= 5; i++) sb.append(i);\n        System.out.println(sb.toString());\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2C — StringBuilder.append()",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: String.join 결합",
      "story": "StringBuilder로 반복 문자열 효율 결합의 변형 실습입니다.",
      "goal": "String.join(\", \", arr)으로 배열을 합쳐 출력하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "String.join",
      "starterCode": "public class Main { public static void main(String[] args) { String[] a = {\"Py\", \"SQL\"}; System.out.println(String.___(\", \", a)); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { String[] a = {\"Py\", \"SQL\"}; System.out.println(String.join(\", \", a)); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "String.join(\", \", a)",
            "description": "String.join"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-14",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-str2",
    "sectionTitle": "String API 심화 · StringBuilder · 파싱(parseInt)",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "문자열 ↔ 숫자 변환 (Integer.parseInt · String.valueOf)",
    "conceptTag": "Integer.parseInt · valueOf",
    "story": "외부 입력 문자열 \"150\"을 정수로 파싱해 계산한 뒤 다시 문자열로 바꿉니다.",
    "goal": "Integer.parseInt(\"150\") + 50을 계산하고 String.valueOf(total)로 변환하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "문자열->int 파싱",
    "starterCode": "public class Main {\n    public static void main(String[] args) {\n        int n = Integer.___(\"150\");\n        String out = String.valueOf(n + 50);\n        System.out.println(out);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static void main(String[] args) {\n        int n = Integer.parseInt(\"150\");\n        String out = String.valueOf(n + 50);\n        System.out.println(out);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Integer.parseInt",
          "label": "Integer.parseInt"
        },
        {
          "keyword": "String.valueOf",
          "label": "String.valueOf"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Integer.parseInt(\"150\")",
          "description": "문자열->int 파싱"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Integer.parseInt · valueOf 접근 순서",
        "body": "문자열을 int로 파싱하는 정적 메서드는 Integer.parseInt입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `parseInt` 입니다.",
        "codeExample": "parseInt"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `parseInt` 를 적용해 보세요.",
        "codeExample": "parseInt"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static void main(String[] args) {\n        int n = Integer.parseInt(\"150\");\n        String out = String.valueOf(n + 50);\n        System.out.println(out);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2C — Integer.parseInt · valueOf",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 실수 파싱 Double.parseDouble",
      "story": "문자열 ↔ 숫자 변환 (Integer.parseInt · String.valueOf)의 변형 실습입니다.",
      "goal": "Double.parseDouble(\"3.5\")를 파싱하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Double.parseDouble",
      "starterCode": "public class Main { public static void main(String[] args) { double d = Double.___(\"3.5\"); System.out.println(d * 2); } }\n",
      "solutionCode": "public class Main { public static void main(String[] args) { double d = Double.parseDouble(\"3.5\"); System.out.println(d * 2); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Double.parseDouble(\"3.5\")",
            "description": "Double.parseDouble"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-15",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-str2",
    "sectionTitle": "String API 심화 · StringBuilder · 파싱(parseInt)",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "JV2C 보스: 문자열 회문 판별 static 메서드",
    "conceptTag": "메서드 + StringBuilder 종합",
    "story": "String API 보스! StringBuilder.reverse()와 equals()를 조합해 회문 판별 메서드를 완성하세요.",
    "goal": "문자열 s가 뒤집은 문자열과 같으면 true를 반환하는 static boolean isPal(String s)을 작성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "문자열 뒤집기 · 내용 일치 반환",
    "starterCode": "public class Main {\n    public static boolean isPal(String s) {\n        String rev = new StringBuilder(s).reverse().toString();\n        return s.___(rev);\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static boolean isPal(String s) {\n        String rev = new StringBuilder(s).reverse().toString();\n        return s.equals(rev);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "StringBuilder",
          "label": "StringBuilder"
        },
        {
          "keyword": ".equals(",
          "label": "equals()"
        }
      ],
      "javaChecks": [
        {
          "pattern": ".reverse().toString()",
          "description": "문자열 뒤집기"
        },
        {
          "pattern": "return s.equals(rev);",
          "description": "내용 일치 반환"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "메서드 + StringBuilder 종합 접근 순서",
        "body": "문자열 내용 비교는 ==가 아닌 .equals(rev)를 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `equals` 입니다.",
        "codeExample": "equals"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `equals` 를 적용해 보세요.",
        "codeExample": "equals"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static boolean isPal(String s) {\n        String rev = new StringBuilder(s).reverse().toString();\n        return s.equals(rev);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2C — 메서드 + StringBuilder 종합",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 대소문자 무시 회문",
      "story": "JV2C 보스: 문자열 회문 판별 static 메서드의 변형 실습입니다.",
      "goal": "equalsIgnoreCase(rev)로 비교하는 isPalIgnoreCase를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "equalsIgnoreCase",
      "starterCode": "class M { static boolean isPalIgnoreCase(String s) { String r = new StringBuilder(s).reverse().toString(); return s.___(r); } }\n",
      "solutionCode": "class M { static boolean isPalIgnoreCase(String s) { String r = new StringBuilder(s).reverse().toString(); return s.equalsIgnoreCase(r); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "s.equalsIgnoreCase(r)",
            "description": "equalsIgnoreCase"
          }
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "JV2C 클래스 수호자",
      "title": "Java JV2C 보스",
      "maxHp": 190,
      "introLine": "메서드 + StringBuilder 종합 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV2-16",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-oop2",
    "sectionTitle": "생성자 오버로딩(this) · static · 불변 필드 · equals",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "생성자 오버로딩과 this() 위임 호출",
    "conceptTag": "생성자 오버로딩 · this()",
    "story": "기본 레벨 1로 생성할 때 중복 코드를 없애기 위해 this(name, 1)로 다른 생성자를 호출합니다.",
    "goal": "Hero(String name) 생성자에서 this(name, 1);을 호출해 2인자 생성자에 위임하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "오버로딩 생성자",
    "starterCode": "class Hero {\n    String name;\n    int level;\n    Hero(String name) {\n        ___(name, 1);\n    }\n    Hero(String name, int level) {\n        this.name = name;\n        this.level = level;\n    }\n}\n",
    "solutionCode": "class Hero {\n    String name;\n    int level;\n    Hero(String name) {\n        this(name, 1);\n    }\n    Hero(String name, int level) {\n        this.name = name;\n        this.level = level;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "this(name, 1);",
          "label": "this() 생성자 위임"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Hero(String name, int level)",
          "description": "오버로딩 생성자"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "생성자 오버로딩 · this() 접근 순서",
        "body": "같은 클래스의 다른 생성자를 호출할 때는 this(...)를 첫 줄에 씁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `this` 입니다.",
        "codeExample": "this"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `this` 를 적용해 보세요.",
        "codeExample": "this"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Hero {\n    String name;\n    int level;\n    Hero(String name) {\n        this(name, 1);\n    }\n    Hero(String name, int level) {\n        this.name = name;\n        this.level = level;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2D — 생성자 오버로딩 · this()",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 기본 생성자 위임",
      "story": "생성자 오버로딩과 this() 위임 호출의 변형 실습입니다.",
      "goal": "Hero()에서 this(\"Unknown\", 1);을 호출하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "기본 생성자 위임",
      "starterCode": "class Hero { String n; int l; Hero() { ___; } Hero(String n, int l) { this.n=n; this.l=l; } }\n",
      "solutionCode": "class Hero { String n; int l; Hero() { this(\"Unknown\", 1); } Hero(String n, int l) { this.n=n; this.l=l; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "this(\"Unknown\", 1);",
            "description": "기본 생성자 위임"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-17",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-oop2",
    "sectionTitle": "생성자 오버로딩(this) · static · 불변 필드 · equals",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "불변 객체 설계 (private final 필드)",
    "conceptTag": "Immutable Class · private final",
    "story": "생성 시점에만 값이 정해지고 이후 수정 불가능한 안전한 불변 클래스(Point)를 만듭니다.",
    "goal": "private final int x, y; 필드와 getter 메서드만 가진 Point 클래스를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "getter 제공",
    "starterCode": "class Point {\n    private ___ int x;\n    private final int y;\n    public Point(int x, int y) { this.x = x; this.y = y; }\n    public int getX() { return x; }\n    public int getY() { return y; }\n}\n",
    "solutionCode": "class Point {\n    private final int x;\n    private final int y;\n    public Point(int x, int y) { this.x = x; this.y = y; }\n    public int getX() { return x; }\n    public int getY() { return y; }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "private final",
          "label": "private final 불변 필드"
        }
      ],
      "javaChecks": [
        {
          "pattern": "public int getX()",
          "description": "getter 제공"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Immutable Class · private final 접근 순서",
        "body": "생성자 이후 변경을 금지하는 키워드는 final입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `final` 입니다.",
        "codeExample": "final"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `final` 를 적용해 보세요.",
        "codeExample": "final"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Point {\n    private final int x;\n    private final int y;\n    public Point(int x, int y) { this.x = x; this.y = y; }\n    public int getX() { return x; }\n    public int getY() { return y; }\n}"
      }
    ],
    "sourceRef": "Java JV2D — Immutable Class · private final",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 불변 이동 새 객체 반환",
      "story": "불변 객체 설계 (private final 필드)의 변형 실습입니다.",
      "goal": "move(dx, dy)가 새 new Point(x+dx, y+dy)를 반환하도록 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "새 불변 인스턴스 반환",
      "starterCode": "class Point { final int x,y; Point(int x,int y){this.x=x;this.y=y;} Point move(int dx,int dy){ return ___ Point(x+dx, y+dy); } }\n",
      "solutionCode": "class Point { final int x,y; Point(int x,int y){this.x=x;this.y=y;} Point move(int dx,int dy){ return new Point(x+dx, y+dy); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "new Point(x+dx, y+dy)",
            "description": "새 불변 인스턴스 반환"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-18",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-oop2",
    "sectionTitle": "생성자 오버로딩(this) · static · 불변 필드 · equals",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "정적 유틸리티 메서드와 static 상수",
    "conceptTag": "static final · static method",
    "story": "인스턴스를 만들지 않고 MathUtil.clamp(...)처럼 클래스 이름으로 바로 호출하는 static 메서드를 만듭니다.",
    "goal": "public static final int MAX_HP = 100;과 static int clampHp(int hp)를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "static 메서드",
    "starterCode": "class Rules {\n    public ___ final int MAX_HP = 100;\n    public static int clampHp(int hp) {\n        return Math.min(MAX_HP, Math.max(0, hp));\n    }\n}\n",
    "solutionCode": "class Rules {\n    public static final int MAX_HP = 100;\n    public static int clampHp(int hp) {\n        return Math.min(MAX_HP, Math.max(0, hp));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "public static final",
          "label": "static final 상수"
        }
      ],
      "javaChecks": [
        {
          "pattern": "public static int clampHp",
          "description": "static 메서드"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "static final · static method 접근 순서",
        "body": "클래스 수준 공유 상수 키워드는 static입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `static` 입니다.",
        "codeExample": "static"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `static` 를 적용해 보세요.",
        "codeExample": "static"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Rules {\n    public static final int MAX_HP = 100;\n    public static int clampHp(int hp) {\n        return Math.min(MAX_HP, Math.max(0, hp));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2D — static final · static method",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 인스턴스 생성 카운터",
      "story": "정적 유틸리티 메서드와 static 상수의 변형 실습입니다.",
      "goal": "생성자에서 static int created가 1 증가하도록 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "static 카운터 증가",
      "starterCode": "class User { static int created = 0; User() { ___++; } }\n",
      "solutionCode": "class User { static int created = 0; User() { created++; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "created++;",
            "description": "static 카운터 증가"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-19",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-oop2",
    "sectionTitle": "생성자 오버로딩(this) · static · 불변 필드 · equals",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "객체 상태 변경 메서드와 음수 방어",
    "conceptTag": "캡슐화 메서드 · 상태 검증",
    "story": "객체 내부 상태(hp)는 외부에서 직접 수정하지 않고 takeDamage(int dmg) 메서드로 안전하게 0 이상으로 유지합니다.",
    "goal": "Hero 클래스에 private int hp;와 0 미만으로 내려가지 않는 takeDamage(int dmg) 메서드를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "0 하한 방어",
    "starterCode": "class Hero {\n    private int hp;\n    Hero(int hp) { this.hp = hp; }\n    public void takeDamage(int dmg) {\n        this.hp = Math.max(0, this.hp - ___);\n    }\n    public int getHp() { return hp; }\n}\n",
    "solutionCode": "class Hero {\n    private int hp;\n    Hero(int hp) { this.hp = hp; }\n    public void takeDamage(int dmg) {\n        this.hp = Math.max(0, this.hp - dmg);\n    }\n    public int getHp() { return hp; }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "private int hp;",
          "label": "private hp 필드"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Math.max(0, this.hp - dmg)",
          "description": "0 하한 방어"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "캡슐화 메서드 · 상태 검증 접근 순서",
        "body": "매개변수 dmg만큼 체력을 차감하되 0 아래로 내려가지 않게 Math.max(0, this.hp - dmg)로 처리합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `dmg` 입니다.",
        "codeExample": "dmg"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `dmg` 를 적용해 보세요.",
        "codeExample": "dmg"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Hero {\n    private int hp;\n    Hero(int hp) { this.hp = hp; }\n    public void takeDamage(int dmg) {\n        this.hp = Math.max(0, this.hp - dmg);\n    }\n    public int getHp() { return hp; }\n}"
      }
    ],
    "sourceRef": "Java JV2D — 캡슐화 메서드 · 상태 검증",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 체력 회복 메서드 (상한 100)",
      "story": "객체 상태 변경 메서드와 음수 방어의 변형 실습입니다.",
      "goal": "heal(int amt)가 최대 100을 넘지 않게 Math.min(100, hp + amt)로 구현하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "최대 체력 상한 방어",
      "starterCode": "class Hero { private int hp; void heal(int amt) { this.hp = Math.___(100, this.hp + amt); } }\n",
      "solutionCode": "class Hero { private int hp; void heal(int amt) { this.hp = Math.min(100, this.hp + amt); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Math.min(100, this.hp + amt)",
            "description": "최대 체력 상한 방어"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-20",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-oop2",
    "sectionTitle": "생성자 오버로딩(this) · static · 불변 필드 · equals",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "JV2D 보스: 객체 컴포지션 (Player has-a Weapon)",
    "conceptTag": "Composition(포함 관계)",
    "story": "상속보다 유연한 객체지향 설계 원칙인 컴포지션(Player가 Weapon 객체를 필드로 보유)을 구현합니다!",
    "goal": "Player가 Weapon을 필드로 갖고 totalAtk()에서 baseAtk + weapon.atk를 반환하도록 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "위임된 공격력 합산",
    "starterCode": "class Weapon {\n    int atk;\n    Weapon(int atk) { this.atk = atk; }\n}\nclass Player {\n    int baseAtk;\n    Weapon weapon;\n    Player(int baseAtk, Weapon weapon) { this.baseAtk = baseAtk; this.weapon = weapon; }\n    int totalAtk() { return baseAtk + (weapon != null ? weapon.___ : 0); }\n}\n",
    "solutionCode": "class Weapon {\n    int atk;\n    Weapon(int atk) { this.atk = atk; }\n}\nclass Player {\n    int baseAtk;\n    Weapon weapon;\n    Player(int baseAtk, Weapon weapon) { this.baseAtk = baseAtk; this.weapon = weapon; }\n    int totalAtk() { return baseAtk + (weapon != null ? weapon.atk : 0); }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Weapon weapon;",
          "label": "Weapon 컴포지션 필드"
        }
      ],
      "javaChecks": [
        {
          "pattern": "weapon.atk",
          "description": "위임된 공격력 합산"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Composition(포함 관계) 접근 순서",
        "body": "장착 무기의 공격력 필드 weapon.atk를 더합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `atk` 입니다.",
        "codeExample": "atk"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `atk` 를 적용해 보세요.",
        "codeExample": "atk"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Weapon {\n    int atk;\n    Weapon(int atk) { this.atk = atk; }\n}\nclass Player {\n    int baseAtk;\n    Weapon weapon;\n    Player(int baseAtk, Weapon weapon) { this.baseAtk = baseAtk; this.weapon = weapon; }\n    int totalAtk() { return baseAtk + (weapon != null ? weapon.atk : 0); }\n}"
      }
    ],
    "sourceRef": "Java JV2D — Composition(포함 관계)",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 무기 교체 메서드",
      "story": "JV2D 보스: 객체 컴포지션 (Player has-a Weapon)의 변형 실습입니다.",
      "goal": "equip(Weapon w)로 무기를 교체하는 메서드를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "equip 메서드",
      "starterCode": "class Player { Weapon w; void equip(Weapon next) { this.w = ___; } }\n",
      "solutionCode": "class Player { Weapon w; void equip(Weapon next) { this.w = next; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "this.w = next;",
            "description": "equip 메서드"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "JV2D 클래스 수호자",
      "title": "Java JV2D 보스",
      "maxHp": 190,
      "introLine": "Composition(포함 관계) 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV2-21",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-col",
    "sectionTitle": "컬렉션 기초 (ArrayList · HashSet · Queue · Deque) & 초급 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "ArrayList 정렬 (Collections.sort)",
    "conceptTag": "Collections.sort",
    "story": "ArrayList<Integer>의 원소들을 오름차순으로 정렬할 때 Collections.sort(list)를 사용합니다.",
    "goal": "Collections.sort(scores)로 정렬하고 첫 번째 최솟값을 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "리스트 정렬",
    "starterCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> scores = new ArrayList<>(List.of(90, 70, 80));\n        Collections.___(scores);\n        System.out.println(scores.get(0));\n    }\n}\n",
    "solutionCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> scores = new ArrayList<>(List.of(90, 70, 80));\n        Collections.sort(scores);\n        System.out.println(scores.get(0));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Collections.sort",
          "label": "Collections.sort"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Collections.sort(scores);",
          "description": "리스트 정렬"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Collections.sort 접근 순서",
        "body": "컬렉션 정렬 정적 메서드는 Collections.sort()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `sort` 입니다.",
        "codeExample": "sort"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `sort` 를 적용해 보세요.",
        "codeExample": "sort"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> scores = new ArrayList<>(List.of(90, 70, 80));\n        Collections.sort(scores);\n        System.out.println(scores.get(0));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2E — Collections.sort",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: ArrayList 조건 삭제 (removeIf)",
      "story": "ArrayList 정렬 (Collections.sort)의 변형 실습입니다.",
      "goal": "list.removeIf(n -> n < 0)으로 음수를 제거하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "removeIf",
      "starterCode": "import java.util.*; class M { void f(List<Integer> list) { list.___(n -> n < 0); } }\n",
      "solutionCode": "import java.util.*; class M { void f(List<Integer> list) { list.removeIf(n -> n < 0); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "list.removeIf(n -> n < 0)",
            "description": "removeIf"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-22",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-col",
    "sectionTitle": "컬렉션 기초 (ArrayList · HashSet · Queue · Deque) & 초급 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "HashSet으로 중복 제거와 O(1) 검색",
    "conceptTag": "Set · HashSet",
    "story": "중복을 자동으로 제거하고 contains()를 O(1)로 검사하려면 HashSet<String>을 사용합니다.",
    "goal": "Set<String> owned = new HashSet<>()에 \"Sword\"를 추가하고 contains(\"Sword\")를 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "O(1) contains 검사",
    "starterCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> owned = new ___<>();\n        owned.add(\"Sword\");\n        owned.add(\"Sword\");\n        System.out.println(owned.contains(\"Sword\"));\n    }\n}\n",
    "solutionCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> owned = new HashSet<>();\n        owned.add(\"Sword\");\n        owned.add(\"Sword\");\n        System.out.println(owned.contains(\"Sword\"));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "HashSet",
          "label": "HashSet"
        }
      ],
      "javaChecks": [
        {
          "pattern": "owned.contains(\"Sword\")",
          "description": "O(1) contains 검사"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Set · HashSet 접근 순서",
        "body": "표준 해시 집합 구현 클래스는 HashSet입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `HashSet` 입니다.",
        "codeExample": "HashSet"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `HashSet` 를 적용해 보세요.",
        "codeExample": "HashSet"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> owned = new HashSet<>();\n        owned.add(\"Sword\");\n        owned.add(\"Sword\");\n        System.out.println(owned.contains(\"Sword\"));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2E — Set · HashSet",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 리스트에서 고유 개수 구하기",
      "story": "HashSet으로 중복 제거와 O(1) 검색의 변형 실습입니다.",
      "goal": "new HashSet<>(list).size()를 반환하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "HashSet 중복 제거",
      "starterCode": "import java.util.*; class M { int uniq(List<String> l) { return new ___<>(l).size(); } }\n",
      "solutionCode": "import java.util.*; class M { int uniq(List<String> l) { return new HashSet<>(l).size(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "new HashSet<>(l).size()",
            "description": "HashSet 중복 제거"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-23",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-col",
    "sectionTitle": "컬렉션 기초 (ArrayList · HashSet · Queue · Deque) & 초급 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "Queue 인터페이스와 offer · poll (FIFO)",
    "conceptTag": "Queue · LinkedList · poll",
    "story": "선입선출(FIFO) 대기열은 Queue<String> = new LinkedList<>()와 offer/poll 메서드로 구현합니다.",
    "goal": "Queue에 \"Q1\", \"Q2\"를 offer하고 첫 항목을 poll()로 꺼내 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "offer 삽입 · poll 꺼내기",
    "starterCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Queue<String> q = new LinkedList<>();\n        q.offer(\"Q1\");\n        q.offer(\"Q2\");\n        System.out.println(q.___());\n    }\n}\n",
    "solutionCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Queue<String> q = new LinkedList<>();\n        q.offer(\"Q1\");\n        q.offer(\"Q2\");\n        System.out.println(q.poll());\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Queue<String>",
          "label": "Queue 인터페이스"
        }
      ],
      "javaChecks": [
        {
          "pattern": "q.offer(",
          "description": "offer 삽입"
        },
        {
          "pattern": "q.poll()",
          "description": "poll 꺼내기"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Queue · LinkedList · poll 접근 순서",
        "body": "큐의 맨 앞 원소를 꺼내 제거하는 메서드는 .poll()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `poll` 입니다.",
        "codeExample": "poll"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `poll` 를 적용해 보세요.",
        "codeExample": "poll"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Queue<String> q = new LinkedList<>();\n        q.offer(\"Q1\");\n        q.offer(\"Q2\");\n        System.out.println(q.poll());\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2E — Queue · LinkedList · poll",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 맨 앞 엿보기 (peek)",
      "story": "Queue 인터페이스와 offer · poll (FIFO)의 변형 실습입니다.",
      "goal": "제거하지 않고 맨 앞 원소를 보는 q.peek()을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "peek() 조회",
      "starterCode": "import java.util.*; class M { String head(Queue<String> q) { return q.___(); } }\n",
      "solutionCode": "import java.util.*; class M { String head(Queue<String> q) { return q.peek(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "q.peek()",
            "description": "peek() 조회"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-24",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-col",
    "sectionTitle": "컬렉션 기초 (ArrayList · HashSet · Queue · Deque) & 초급 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "ArrayDeque로 현대식 스택(push · pop) 구현",
    "conceptTag": "Deque · ArrayDeque",
    "story": "Java 공식 문서에서는 구식 Stack 클래스 대신 빠르고 가벼운 Deque<Integer> = new ArrayDeque<>()를 권장합니다.",
    "goal": "ArrayDeque에 10, 20을 push하고 pop()으로 20을 꺼내 출력하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "push 삽입 · pop 꺼내기",
    "starterCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Deque<Integer> st = new ___<>();\n        st.push(10);\n        st.push(20);\n        System.out.println(st.pop());\n    }\n}\n",
    "solutionCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Deque<Integer> st = new ArrayDeque<>();\n        st.push(10);\n        st.push(20);\n        System.out.println(st.pop());\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Deque<Integer>",
          "label": "Deque 인터페이스"
        },
        {
          "keyword": "ArrayDeque",
          "label": "ArrayDeque"
        }
      ],
      "javaChecks": [
        {
          "pattern": "st.push(",
          "description": "push 삽입"
        },
        {
          "pattern": "st.pop()",
          "description": "pop 꺼내기"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Deque · ArrayDeque 접근 순서",
        "body": "배열 기반 양방향 큐/스택 구현체는 ArrayDeque입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `ArrayDeque` 입니다.",
        "codeExample": "ArrayDeque"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `ArrayDeque` 를 적용해 보세요.",
        "codeExample": "ArrayDeque"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Deque<Integer> st = new ArrayDeque<>();\n        st.push(10);\n        st.push(20);\n        System.out.println(st.pop());\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2E — Deque · ArrayDeque",
    "verified": true,
    "baseXp": 65,
    "baseCoins": 60,
    "variant": {
      "titleSuffix": "변형: 비어 있는지 확인(isEmpty)",
      "story": "ArrayDeque로 현대식 스택(push · pop) 구현의 변형 실습입니다.",
      "goal": "!st.isEmpty() 조건을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "isEmpty() 검사",
      "starterCode": "import java.util.*; class M { void drain(Deque<Integer> st) { while (!st.___()) st.pop(); } }\n",
      "solutionCode": "import java.util.*; class M { void drain(Deque<Integer> st) { while (!st.isEmpty()) st.pop(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "!st.isEmpty()",
            "description": "isEmpty() 검사"
          }
        ]
      }
    }
  },
  {
    "id": "JV2-25",
    "version": "5.1.0",
    "subject": "java",
    "stage": 2,
    "sectionId": "java-2-col",
    "sectionTitle": "컬렉션 기초 (ArrayList · HashSet · Queue · Deque) & 초급 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "Java 초급 최종 보스: 중복 방지 상점 장바구니 클래스",
    "conceptTag": "OOP + Set + List 종합",
    "story": "Java 초급 최종 보스! private final 리스트와 중복 체크(Set)로 상품 총액을 계산하는 Cart 클래스를 완성하세요.",
    "goal": "Cart 클래스에 private final List<Integer> prices, addPrice(int p)(양수만 추가), total() 메서드를 구현하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "양수 가격 추가 · 총액 반환",
    "starterCode": "import java.util.*;\nclass Cart {\n    private final List<Integer> prices = new ArrayList<>();\n    public void addPrice(int p) {\n        if (p > 0) prices.___(p);\n    }\n    public int total() {\n        int s = 0;\n        for (int p : prices) s += p;\n        return s;\n    }\n}\n",
    "solutionCode": "import java.util.*;\nclass Cart {\n    private final List<Integer> prices = new ArrayList<>();\n    public void addPrice(int p) {\n        if (p > 0) prices.add(p);\n    }\n    public int total() {\n        int s = 0;\n        for (int p : prices) s += p;\n        return s;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "private final List<Integer>",
          "label": "캡슐화된 List"
        }
      ],
      "javaChecks": [
        {
          "pattern": "prices.add(p);",
          "description": "양수 가격 추가"
        },
        {
          "pattern": "return s;",
          "description": "총액 반환"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "OOP + Set + List 종합 접근 순서",
        "body": "리스트 원소 추가 메서드는 prices.add(p)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `add` 입니다.",
        "codeExample": "add"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `add` 를 적용해 보세요.",
        "codeExample": "add"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\nclass Cart {\n    private final List<Integer> prices = new ArrayList<>();\n    public void addPrice(int p) {\n        if (p > 0) prices.add(p);\n    }\n    public int total() {\n        int s = 0;\n        for (int p : prices) s += p;\n        return s;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV2E — OOP + Set + List 종합",
    "verified": true,
    "baseXp": 220,
    "baseCoins": 220,
    "variant": {
      "titleSuffix": "변형: 장바구니 비우기 (clear)",
      "story": "Java 초급 최종 보스: 중복 방지 상점 장바구니 클래스의 변형 실습입니다.",
      "goal": "prices.clear() 메서드를 추가하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "clear()",
      "starterCode": "import java.util.*; class Cart { List<Integer> prices = new ArrayList<>(); void reset() { prices.___(); } }\n",
      "solutionCode": "import java.util.*; class Cart { List<Integer> prices = new ArrayList<>(); void reset() { prices.clear(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "prices.clear();",
            "description": "clear()"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "Java 2스테이지 최종 보스",
      "title": "Java 2스테이지 최종 보스",
      "maxHp": 320,
      "introLine": "OOP + Set + List 종합 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV3-1",
    "version": "5.0.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-adv",
    "sectionTitle": "상속(extends) · 인터페이스(implements) · HashMap",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "클래스 상속 (extends · super)",
    "conceptTag": "extends · super",
    "story": "공통 속성을 부모 클래스(Unit)에 두고 자식 클래스(Mage)가 extends로 물려받습니다.",
    "goal": "Mage가 Unit을 상속(extends)하고 생성자 첫 줄에서 super(name);을 호출하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "Unit 상속 · 부모 생성자 호출",
    "starterCode": "class Unit {\n    String name;\n    Unit(String name) { this.name = name; }\n}\nclass Mage ___ Unit {\n    int mp;\n    Mage(String name, int mp) {\n        super(name);\n        this.mp = mp;\n    }\n}\n",
    "solutionCode": "class Unit {\n    String name;\n    Unit(String name) { this.name = name; }\n}\nclass Mage extends Unit {\n    int mp;\n    Mage(String name, int mp) {\n        super(name);\n        this.mp = mp;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "extends",
          "label": "extends 상속"
        },
        {
          "keyword": "super(",
          "label": "super() 호출"
        }
      ],
      "javaChecks": [
        {
          "pattern": "class Mage extends Unit",
          "description": "Unit 상속"
        },
        {
          "pattern": "super(name)",
          "description": "부모 생성자 호출"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "extends · super 접근 순서",
        "body": "클래스 상속 키워드는 extends 입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `extends` 입니다.",
        "codeExample": "extends"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `extends` 를 적용해 보세요.",
        "codeExample": "extends"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Unit {\n    String name;\n    Unit(String name) { this.name = name; }\n}\nclass Mage extends Unit {\n    int mp;\n    Mage(String name, int mp) {\n        super(name);\n        this.mp = mp;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3A — extends · super",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 부모 메서드 재정의",
      "story": "클래스 상속 (extends · super)의 변형 실습입니다.",
      "goal": "@Override void attack()을 작성하세요.",
      "providedData": "Java 검증 2개",
      "expectedOutput": "오버라이드 · 상속",
      "starterCode": "class Unit { void attack() {} } class Knight extends Unit { ___ void attack() { System.out.println(\"Slash\"); } }\n",
      "solutionCode": "class Unit { void attack() {} } class Knight extends Unit { @Override void attack() { System.out.println(\"Slash\"); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "@Override",
            "description": "오버라이드"
          },
          {
            "pattern": "extends Unit",
            "description": "상속"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-2",
    "version": "5.0.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-adv",
    "sectionTitle": "상속(extends) · 인터페이스(implements) · HashMap",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "인터페이스 정의와 구현 (interface · implements)",
    "conceptTag": "interface · implements · 다형성",
    "story": "인터페이스는 클래스가 반드시 구현해야 할 행동 규약(계약)을 정의합니다.",
    "goal": "Attackable 인터페이스를 구현(implements)하는 Warrior 클래스를 완성하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "인터페이스 구현 · damage() 구현",
    "starterCode": "interface Attackable {\n    int damage();\n}\nclass Warrior ___ Attackable {\n    @Override\n    public int damage() {\n        return 50;\n    }\n}\n",
    "solutionCode": "interface Attackable {\n    int damage();\n}\nclass Warrior implements Attackable {\n    @Override\n    public int damage() {\n        return 50;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "interface Attackable",
          "label": "interface 선언"
        },
        {
          "keyword": "implements",
          "label": "implements 구현"
        }
      ],
      "javaChecks": [
        {
          "pattern": "class Warrior implements Attackable",
          "description": "인터페이스 구현"
        },
        {
          "pattern": "public int damage()",
          "description": "damage() 구현"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "interface · implements · 다형성 접근 순서",
        "body": "인터페이스를 구현할 때는 implements 키워드를 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `implements` 입니다.",
        "codeExample": "implements"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `implements` 를 적용해 보세요.",
        "codeExample": "implements"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "interface Attackable {\n    int damage();\n}\nclass Warrior implements Attackable {\n    @Override\n    public int damage() {\n        return 50;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3A — interface · implements · 다형성",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 추상 클래스 abstract",
      "story": "인터페이스 정의와 구현 (interface · implements)의 변형 실습입니다.",
      "goal": "abstract class Shape와 abstract double area();를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "추상 클래스",
      "starterCode": "___ class Shape { abstract double area(); }\n",
      "solutionCode": "abstract class Shape { abstract double area(); }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "abstract class Shape",
            "description": "추상 클래스"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-3",
    "version": "5.0.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-adv",
    "sectionTitle": "상속(extends) · 인터페이스(implements) · HashMap",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "HashMap으로 키-값 저장과 기본값 조회",
    "conceptTag": "HashMap · put · getOrDefault",
    "story": "단어 빈도 집계나 가격표 조회에는 O(1) 해시맵인 HashMap<K, V>가 필수입니다.",
    "goal": "HashMap<String, Integer> scores에 put으로 저장하고 getOrDefault(\"Ria\", 0)으로 안전하게 조회하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "put() 저장 · getOrDefault() 안전 조회",
    "starterCode": "import java.util.HashMap;\npublic class Main {\n    public static void main(String[] args) {\n        HashMap<String, Integer> scores = new HashMap<>();\n        scores.put(\"Ria\", 95);\n        int v = scores.___(\"Kyle\", 0);\n        System.out.println(v);\n    }\n}\n",
    "solutionCode": "import java.util.HashMap;\npublic class Main {\n    public static void main(String[] args) {\n        HashMap<String, Integer> scores = new HashMap<>();\n        scores.put(\"Ria\", 95);\n        int v = scores.getOrDefault(\"Kyle\", 0);\n        System.out.println(v);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "HashMap<String, Integer>",
          "label": "HashMap 제네릭"
        }
      ],
      "javaChecks": [
        {
          "pattern": "scores.put(",
          "description": "put() 저장"
        },
        {
          "pattern": "getOrDefault",
          "description": "getOrDefault() 안전 조회"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "HashMap · put · getOrDefault 접근 순서",
        "body": "키가 없을 때 기본값을 돌려주는 메서드는 getOrDefault입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `getOrDefault` 입니다.",
        "codeExample": "getOrDefault"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `getOrDefault` 를 적용해 보세요.",
        "codeExample": "getOrDefault"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.HashMap;\npublic class Main {\n    public static void main(String[] args) {\n        HashMap<String, Integer> scores = new HashMap<>();\n        scores.put(\"Ria\", 95);\n        int v = scores.getOrDefault(\"Kyle\", 0);\n        System.out.println(v);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3A — HashMap · put · getOrDefault",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: HashSet 중복 제거",
      "story": "HashMap으로 키-값 저장과 기본값 조회의 변형 실습입니다.",
      "goal": "HashSet<String>에 원소를 추가하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "HashSet 생성",
      "starterCode": "import java.util.HashSet; class M { void f() { HashSet<String> s = new ___<>(); s.add(\"A\"); } }\n",
      "solutionCode": "import java.util.HashSet; class M { void f() { HashSet<String> s = new HashSet<>(); s.add(\"A\"); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "new HashSet<>()",
            "description": "HashSet 생성"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-4",
    "version": "5.0.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-adv",
    "sectionTitle": "상속(extends) · 인터페이스(implements) · HashMap",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "열거형(enum)으로 아이템 등급 정의",
    "conceptTag": "enum",
    "story": "정해진 상수 집합(COMMON, RARE, EPIC, UNIQUE, LEGENDARY)은 enum으로 안전하게 표현합니다.",
    "goal": "Rarity enum을 정의하고 Rarity.LEGENDARY를 변수에 대입하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (1개 항목)",
    "expectedOutput": "enum 상수 참조",
    "starterCode": "___ Rarity {\n    COMMON, RARE, EPIC, UNIQUE, LEGENDARY\n}\npublic class Main {\n    public static void main(String[] args) {\n        Rarity r = Rarity.LEGENDARY;\n        System.out.println(r);\n    }\n}\n",
    "solutionCode": "enum Rarity {\n    COMMON, RARE, EPIC, UNIQUE, LEGENDARY\n}\npublic class Main {\n    public static void main(String[] args) {\n        Rarity r = Rarity.LEGENDARY;\n        System.out.println(r);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "enum Rarity",
          "label": "enum 열거형"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Rarity.LEGENDARY",
          "description": "enum 상수 참조"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "enum 접근 순서",
        "body": "열거형 선언 키워드는 enum 입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `enum` 입니다.",
        "codeExample": "enum"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `enum` 를 적용해 보세요.",
        "codeExample": "enum"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "enum Rarity {\n    COMMON, RARE, EPIC, UNIQUE, LEGENDARY\n}\npublic class Main {\n    public static void main(String[] args) {\n        Rarity r = Rarity.LEGENDARY;\n        System.out.println(r);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3A — enum",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: List.of 불변 리스트",
      "story": "열거형(enum)으로 아이템 등급 정의의 변형 실습입니다.",
      "goal": "List.of(\"Python\", \"SQL\", \"Java\")를 생성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "List.of() 불변 리스트",
      "starterCode": "import java.util.List; class M { List<String> l = List.___(\"Python\", \"SQL\"); }\n",
      "solutionCode": "import java.util.List; class M { List<String> l = List.of(\"Python\", \"SQL\"); }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "List.of(",
            "description": "List.of() 불변 리스트"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-5",
    "version": "5.0.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-adv",
    "sectionTitle": "상속(extends) · 인터페이스(implements) · HashMap",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "JV3A 보스: 다형성 인터페이스 컬렉션 합산",
    "conceptTag": "다형성 · List<Interface>",
    "story": "OOP 심화 보스! 서로 다른 직업들을 Attackable 인터페이스 리스트로 묶어 파티 총 공격력을 합산하세요.",
    "goal": "List<Attackable> party를 순회하며 a.damage()를 total에 누적하는 partyDamage 메서드를 완성하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "다형성 순회 · 인터페이스 메서드 호출",
    "starterCode": "import java.util.List;\ninterface Attackable { int damage(); }\npublic class Main {\n    public static int partyDamage(List<Attackable> party) {\n        int total = 0;\n        for (Attackable a : party) {\n            total += ___;\n        }\n        return total;\n    }\n}\n",
    "solutionCode": "import java.util.List;\ninterface Attackable { int damage(); }\npublic class Main {\n    public static int partyDamage(List<Attackable> party) {\n        int total = 0;\n        for (Attackable a : party) {\n            total += a.damage();\n        }\n        return total;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "List<Attackable>",
          "label": "인터페이스 다형성 리스트"
        }
      ],
      "javaChecks": [
        {
          "pattern": "for (Attackable a : party)",
          "description": "다형성 순회"
        },
        {
          "pattern": "total += a.damage()",
          "description": "인터페이스 메서드 호출"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "다형성 · List<Interface> 접근 순서",
        "body": "각 파티원 a의 공격력은 a.damage()로 호출합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `a.damage()` 입니다.",
        "codeExample": "a.damage()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `a.damage()` 를 적용해 보세요.",
        "codeExample": "a.damage()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.List;\ninterface Attackable { int damage(); }\npublic class Main {\n    public static int partyDamage(List<Attackable> party) {\n        int total = 0;\n        for (Attackable a : party) {\n            total += a.damage();\n        }\n        return total;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3A — 다형성 · List<Interface>",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: instanceof 타입 체크",
      "story": "JV3A 보스: 다형성 인터페이스 컬렉션 합산의 변형 실습입니다.",
      "goal": "obj instanceof String 조건을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "instanceof 검사",
      "starterCode": "class M { boolean isStr(Object obj) { return obj ___ String; } }\n",
      "solutionCode": "class M { boolean isStr(Object obj) { return obj instanceof String; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "instanceof String",
            "description": "instanceof 검사"
          }
        ]
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "JV3A 클래스 수호자",
      "title": "Java JV3A 보스",
      "maxHp": 175,
      "introLine": "다형성 · List<Interface> 설계로 컴파일과 검증을 모두 돌파해 보아라!",
      "defeatLine": "견고한 객체지향 설계로구나! JVM의 축복이 함께하리라!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV3-6",
    "version": "5.0.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-pro",
    "sectionTitle": "예외 처리(try-catch) · Stream/람다 & Java 보스",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "예외 처리 (try-catch-finally)",
    "conceptTag": "try · catch · NumberFormatException",
    "story": "사용자 입력을 정수로 바꿀 때 숫자가 아닌 값이 들어와도 프로그램이 종료되지 않게 보호합니다.",
    "goal": "Integer.parseInt(text)를 try-catch(NumberFormatException e)로 감싸 실패 시 0을 반환하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "parseInt 변환 · NumberFormatException 처리",
    "starterCode": "public class Main {\n    public static int parseSafe(String text) {\n        try {\n            return Integer.parseInt(text);\n        } ___ (NumberFormatException e) {\n            return 0;\n        }\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static int parseSafe(String text) {\n        try {\n            return Integer.parseInt(text);\n        } catch (NumberFormatException e) {\n            return 0;\n        }\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "try",
          "label": "try 블록"
        },
        {
          "keyword": "catch",
          "label": "catch 블록"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Integer.parseInt(text)",
          "description": "parseInt 변환"
        },
        {
          "pattern": "catch (NumberFormatException e)",
          "description": "NumberFormatException 처리"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "try · catch · NumberFormatException 접근 순서",
        "body": "예외를 잡는 키워드는 catch 입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `catch` 입니다.",
        "codeExample": "catch"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `catch` 를 적용해 보세요.",
        "codeExample": "catch"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static int parseSafe(String text) {\n        try {\n            return Integer.parseInt(text);\n        } catch (NumberFormatException e) {\n            return 0;\n        }\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3B — try · catch · NumberFormatException",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: throw 직접 예외 발생",
      "story": "예외 처리 (try-catch-finally)의 변형 실습입니다.",
      "goal": "n < 0이면 IllegalArgumentException을 던지세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "throw 예외 발생",
      "starterCode": "class M { void check(int n) { if (n < 0) ___ new IllegalArgumentException(); } }\n",
      "solutionCode": "class M { void check(int n) { if (n < 0) throw new IllegalArgumentException(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "throw new IllegalArgumentException",
            "description": "throw 예외 발생"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-7",
    "version": "5.0.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-pro",
    "sectionTitle": "예외 처리(try-catch) · Stream/람다 & Java 보스",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "Java Stream API (filter · mapToInt · sum)",
    "conceptTag": "Stream · 람다(->)",
    "story": "Java 8+의 Stream과 람다 표현식으로 선언적 데이터 파이프라인을 작성합니다.",
    "goal": "List<Integer> nums에서 짝수만 filter하고 mapToInt(Integer::intValue).sum()으로 합계를 반환하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (2개 항목)",
    "expectedOutput": "짝수 filter 람다 · sum() 최종 연산",
    "starterCode": "import java.util.List;\npublic class Main {\n    public static int sumEven(List<Integer> nums) {\n        return nums.stream()\n            .___(n -> n % 2 == 0)\n            .mapToInt(Integer::intValue)\n            .sum();\n    }\n}\n",
    "solutionCode": "import java.util.List;\npublic class Main {\n    public static int sumEven(List<Integer> nums) {\n        return nums.stream()\n            .filter(n -> n % 2 == 0)\n            .mapToInt(Integer::intValue)\n            .sum();\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": ".stream()",
          "label": "Stream 생성"
        },
        {
          "keyword": "->",
          "label": "람다 표현식"
        }
      ],
      "javaChecks": [
        {
          "pattern": ".filter(n -> n % 2 == 0)",
          "description": "짝수 filter 람다"
        },
        {
          "pattern": ".sum()",
          "description": "sum() 최종 연산"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Stream · 람다(->) 접근 순서",
        "body": "조건 필터링 중간 연산은 .filter(...)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `filter` 입니다.",
        "codeExample": "filter"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `filter` 를 적용해 보세요.",
        "codeExample": "filter"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.List;\npublic class Main {\n    public static int sumEven(List<Integer> nums) {\n        return nums.stream()\n            .filter(n -> n % 2 == 0)\n            .mapToInt(Integer::intValue)\n            .sum();\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3B — Stream · 람다(->)",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: Stream 대문자 변환(map)",
      "story": "Java Stream API (filter · mapToInt · sum)의 변형 실습입니다.",
      "goal": "strings.stream().map(String::toUpperCase).toList()를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "메서드 참조 map",
      "starterCode": "import java.util.List; class M { List<String> up(List<String> s) { return s.stream().___(String::toUpperCase).toList(); } }\n",
      "solutionCode": "import java.util.List; class M { List<String> up(List<String> s) { return s.stream().map(String::toUpperCase).toList(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": ".map(String::toUpperCase)",
            "description": "메서드 참조 map"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-8",
    "version": "5.0.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-pro",
    "sectionTitle": "예외 처리(try-catch) · Stream/람다 & Java 보스",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "Optional로 NullPointerException 예방",
    "conceptTag": "Optional.ofNullable · orElse",
    "story": "null을 직접 반환하는 대신 Optional을 사용하면 NPE(NullPointerException)를 구조적으로 줄일 수 있습니다.",
    "goal": "Optional.ofNullable(name).orElse(\"Guest\")로 안전하게 기본값을 반환하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (1개 항목)",
    "expectedOutput": "orElse 기본값 반환",
    "starterCode": "import java.util.Optional;\npublic class Main {\n    public static String displayName(String name) {\n        return Optional.ofNullable(name).___(\"Guest\");\n    }\n}\n",
    "solutionCode": "import java.util.Optional;\npublic class Main {\n    public static String displayName(String name) {\n        return Optional.ofNullable(name).orElse(\"Guest\");\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Optional.ofNullable",
          "label": "Optional.ofNullable"
        }
      ],
      "javaChecks": [
        {
          "pattern": ".orElse(\"Guest\")",
          "description": "orElse 기본값 반환"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Optional.ofNullable · orElse 접근 순서",
        "body": "값이 비어 있을 때 대체값을 돌려주는 메서드는 .orElse(\"Guest\")입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `orElse` 입니다.",
        "codeExample": "orElse"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `orElse` 를 적용해 보세요.",
        "codeExample": "orElse"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.Optional;\npublic class Main {\n    public static String displayName(String name) {\n        return Optional.ofNullable(name).orElse(\"Guest\");\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3B — Optional.ofNullable · orElse",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: Optional isPresent",
      "story": "Optional로 NullPointerException 예방의 변형 실습입니다.",
      "goal": "opt.isPresent()로 값 존재 여부를 반환하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "isPresent() 확인",
      "starterCode": "import java.util.Optional; class M { boolean ok(Optional<String> o) { return o.___(); } }\n",
      "solutionCode": "import java.util.Optional; class M { boolean ok(Optional<String> o) { return o.isPresent(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "o.isPresent()",
            "description": "isPresent() 확인"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-9",
    "version": "5.0.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-pro",
    "sectionTitle": "예외 처리(try-catch) · Stream/람다 & Java 보스",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "Comparator 람다로 객체 리스트 정렬",
    "conceptTag": "Comparator · Collections.sort",
    "story": "객체 리스트를 특정 필드 기준으로 정렬할 때 Comparator.comparingInt를 활용합니다.",
    "goal": "List<Quest>를 Comparator.comparingInt(q -> q.xp).reversed()로 XP 내림차순 정렬하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (1개 항목)",
    "expectedOutput": "내림차순 reversed()",
    "starterCode": "import java.util.*;\nclass Quest { int xp; Quest(int xp) { this.xp = xp; } }\npublic class Main {\n    public static void sortByXpDesc(List<Quest> list) {\n        list.sort(Comparator.comparingInt((Quest q) -> q.xp).___());\n    }\n}\n",
    "solutionCode": "import java.util.*;\nclass Quest { int xp; Quest(int xp) { this.xp = xp; } }\npublic class Main {\n    public static void sortByXpDesc(List<Quest> list) {\n        list.sort(Comparator.comparingInt((Quest q) -> q.xp).reversed());\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Comparator.comparingInt",
          "label": "Comparator.comparingInt"
        }
      ],
      "javaChecks": [
        {
          "pattern": ".reversed()",
          "description": "내림차순 reversed()"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Comparator · Collections.sort 접근 순서",
        "body": "정렬 순서를 뒤집어 내림차순으로 만드는 메서드는 .reversed()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `reversed` 입니다.",
        "codeExample": "reversed"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `reversed` 를 적용해 보세요.",
        "codeExample": "reversed"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\nclass Quest { int xp; Quest(int xp) { this.xp = xp; } }\npublic class Main {\n    public static void sortByXpDesc(List<Quest> list) {\n        list.sort(Comparator.comparingInt((Quest q) -> q.xp).reversed());\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3B — Comparator · Collections.sort",
    "verified": true,
    "baseXp": 50,
    "baseCoins": 45,
    "variant": {
      "titleSuffix": "변형: 제네릭 Box<T> 클래스",
      "story": "Comparator 람다로 객체 리스트 정렬의 변형 실습입니다.",
      "goal": "class Box<T>에 T value 필드를 선언하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "제네릭 타입 파라미터 T",
      "starterCode": "class Box<___> { T value; Box(T v) { this.value = v; } }\n",
      "solutionCode": "class Box<T> { T value; Box(T v) { this.value = v; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "class Box<T>",
            "description": "제네릭 타입 파라미터 T"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-10",
    "version": "5.0.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-pro",
    "sectionTitle": "예외 처리(try-catch) · Stream/람다 & Java 보스",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "JV3B 보스: 길드 보상 정산 서비스 (OOP + Stream + 예외)",
    "conceptTag": "Java 백엔드 도메인 종합",
    "story": "Java 최종 보스! 도메인 클래스, Stream 필터링·합계, 음수 예외 검증까지 백엔드 실무 스타일로 완성하세요!",
    "goal": "RewardService의 totalClearedXp(List<Task> tasks)에서 null 검증 후 cleared가 true인 Task의 xp 총합을 Stream으로 반환하세요.",
    "providedData": "Java 문법·괄호·핵심 구현 자동 검증 (3개 항목)",
    "expectedOutput": "완료 퀘스트 필터링 · XP 추출 · 총합 계산",
    "starterCode": "import java.util.List;\nclass Task {\n    boolean cleared;\n    int xp;\n    Task(boolean cleared, int xp) { this.cleared = cleared; this.xp = xp; }\n}\npublic class RewardService {\n    public int totalClearedXp(List<Task> tasks) {\n        if (tasks == null) throw new IllegalArgumentException(\"tasks is null\");\n        return tasks.stream()\n            .filter(t -> ___)\n            .mapToInt(t -> t.xp)\n            .sum();\n    }\n}\n",
    "solutionCode": "import java.util.List;\nclass Task {\n    boolean cleared;\n    int xp;\n    Task(boolean cleared, int xp) { this.cleared = cleared; this.xp = xp; }\n}\npublic class RewardService {\n    public int totalClearedXp(List<Task> tasks) {\n        if (tasks == null) throw new IllegalArgumentException(\"tasks is null\");\n        return tasks.stream()\n            .filter(t -> t.cleared)\n            .mapToInt(t -> t.xp)\n            .sum();\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "throw new IllegalArgumentException",
          "label": "예외 검증"
        },
        {
          "keyword": ".stream()",
          "label": "Stream 파이프라인"
        }
      ],
      "javaChecks": [
        {
          "pattern": ".filter(t -> t.cleared)",
          "description": "완료 퀘스트 필터링"
        },
        {
          "pattern": ".mapToInt(t -> t.xp)",
          "description": "XP 추출"
        },
        {
          "pattern": ".sum()",
          "description": "총합 계산"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Java 백엔드 도메인 종합 접근 순서",
        "body": "완료된 항목만 남기도록 t.cleared 조건을 필터에 넣습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `t.cleared` 입니다.",
        "codeExample": "t.cleared"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `t.cleared` 를 적용해 보세요.",
        "codeExample": "t.cleared"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.List;\nclass Task {\n    boolean cleared;\n    int xp;\n    Task(boolean cleared, int xp) { this.cleared = cleared; this.xp = xp; }\n}\npublic class RewardService {\n    public int totalClearedXp(List<Task> tasks) {\n        if (tasks == null) throw new IllegalArgumentException(\"tasks is null\");\n        return tasks.stream()\n            .filter(t -> t.cleared)\n            .mapToInt(t -> t.xp)\n            .sum();\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3B — Java 백엔드 도메인 종합",
    "verified": true,
    "baseXp": 175,
    "baseCoins": 175,
    "variant": {
      "titleSuffix": "변형: Java record 불변 DTO",
      "story": "Java 최종 보스: 길드 보상 정산 서비스 (OOP + Stream + 예외)의 변형 실습입니다.",
      "goal": "record HeroDto(String name, int level) {}를 선언하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Java record 선언",
      "starterCode": "___ HeroDto(String name, int level) {}\n",
      "solutionCode": "record HeroDto(String name, int level) {}",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "record HeroDto(String name, int level)",
            "description": "Java record 선언"
          }
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "자바 아키텍트 골렘 JVM",
      "title": "Java JV3B 보스",
      "maxHp": 290,
      "introLine": "Java 백엔드 도메인 종합 설계로 컴파일과 검증을 모두 돌파해 보아라!",
      "defeatLine": "견고한 객체지향 설계로구나! JVM의 축복이 함께하리라!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV3-11",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-oop3",
    "sectionTitle": "추상 클래스 · 다중 인터페이스 · default · instanceof",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "추상 클래스와 추상 메서드 (abstract)",
    "conceptTag": "abstract class · abstract method",
    "story": "공통 필드는 물려주되 핵심 계산 방식은 자식 클래스가 반드시 구현하게 강제할 때 abstract class를 씁니다.",
    "goal": "abstract class Skill과 abstract int power();를 선언하고 Fireball에서 구현하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "추상 메서드 선언",
    "starterCode": "___ class Skill {\n    abstract int power();\n}\nclass Fireball extends Skill {\n    @Override int power() { return 80; }\n}\n",
    "solutionCode": "abstract class Skill {\n    abstract int power();\n}\nclass Fireball extends Skill {\n    @Override int power() { return 80; }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "abstract class Skill",
          "label": "추상 클래스"
        },
        {
          "keyword": "extends Skill",
          "label": "추상 클래스 상속"
        }
      ],
      "javaChecks": [
        {
          "pattern": "abstract int power();",
          "description": "추상 메서드 선언"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "abstract class · abstract method 접근 순서",
        "body": "추상 클래스 선언 키워드는 abstract입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `abstract` 입니다.",
        "codeExample": "abstract"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `abstract` 를 적용해 보세요.",
        "codeExample": "abstract"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "abstract class Skill {\n    abstract int power();\n}\nclass Fireball extends Skill {\n    @Override int power() { return 80; }\n}"
      }
    ],
    "sourceRef": "Java JV3C — abstract class · abstract method",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 공통 구현 + 추상 메서드",
      "story": "추상 클래스와 추상 메서드 (abstract)의 변형 실습입니다.",
      "goal": "추상 클래스에 일반 메서드 describe()와 abstract void cast();를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "추상 메서드",
      "starterCode": "abstract class Spell { void describe(){System.out.println(\"Spell\");} ___ void cast(); }\n",
      "solutionCode": "abstract class Spell { void describe(){System.out.println(\"Spell\");} abstract void cast(); }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "abstract void cast();",
            "description": "추상 메서드"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-12",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-oop3",
    "sectionTitle": "추상 클래스 · 다중 인터페이스 · default · instanceof",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "다중 인터페이스 구현 (implements A, B)",
    "conceptTag": "Multiple Interfaces",
    "story": "Java 클래스는 단일 상속만 가능하지만 인터페이스는 쉼표(,)로 여러 개를 동시에 구현할 수 있습니다.",
    "goal": "Paladin 클래스가 Attackable과 Healable 두 인터페이스를 모두 구현하도록 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "attack 구현 · heal 구현",
    "starterCode": "interface Attackable { int attack(); }\ninterface Healable { int heal(); }\nclass Paladin implements Attackable___ Healable {\n    @Override public int attack() { return 40; }\n    @Override public int heal() { return 25; }\n}\n",
    "solutionCode": "interface Attackable { int attack(); }\ninterface Healable { int heal(); }\nclass Paladin implements Attackable, Healable {\n    @Override public int attack() { return 40; }\n    @Override public int heal() { return 25; }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "implements Attackable, Healable",
          "label": "다중 인터페이스 구현"
        }
      ],
      "javaChecks": [
        {
          "pattern": "public int attack()",
          "description": "attack 구현"
        },
        {
          "pattern": "public int heal()",
          "description": "heal 구현"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Multiple Interfaces 접근 순서",
        "body": "다중 인터페이스는 쉼표(,)로 나열합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `,` 입니다.",
        "codeExample": ","
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `,` 를 적용해 보세요.",
        "codeExample": ","
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "interface Attackable { int attack(); }\ninterface Healable { int heal(); }\nclass Paladin implements Attackable, Healable {\n    @Override public int attack() { return 40; }\n    @Override public int heal() { return 25; }\n}"
      }
    ],
    "sourceRef": "Java JV3C — Multiple Interfaces",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 인터페이스 default 메서드",
      "story": "다중 인터페이스 구현 (implements A, B)의 변형 실습입니다.",
      "goal": "interface Greeter에 default String hi() { return \"Hi\"; }를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "default 메서드",
      "starterCode": "interface Greeter { ___ String hi() { return \"Hi\"; } }\n",
      "solutionCode": "interface Greeter { default String hi() { return \"Hi\"; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "default String hi()",
            "description": "default 메서드"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-13",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-oop3",
    "sectionTitle": "추상 클래스 · 다중 인터페이스 · default · instanceof",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "super.method()로 부모 동작 확장",
    "conceptTag": "super.method()",
    "story": "자식 클래스가 부모 메서드를 완전히 버리지 않고 기존 결과에 추가 보너스를 더할 때 super.메서드()를 씁니다.",
    "goal": "BossReward에서 super.coins() + 100을 반환하도록 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "상속 관계",
    "starterCode": "class Reward { int coins() { return 50; } }\nclass BossReward extends Reward {\n    @Override int coins() { return ___.coins() + 100; }\n}\n",
    "solutionCode": "class Reward { int coins() { return 50; } }\nclass BossReward extends Reward {\n    @Override int coins() { return super.coins() + 100; }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "super.coins()",
          "label": "super 메서드 호출"
        }
      ],
      "javaChecks": [
        {
          "pattern": "extends Reward",
          "description": "상속 관계"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "super.method() 접근 순서",
        "body": "부모 클래스의 메서드를 호출하는 키워드는 super입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `super` 입니다.",
        "codeExample": "super"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `super` 를 적용해 보세요.",
        "codeExample": "super"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Reward { int coins() { return 50; } }\nclass BossReward extends Reward {\n    @Override int coins() { return super.coins() + 100; }\n}"
      }
    ],
    "sourceRef": "Java JV3C — super.method()",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: protected 접근 제어자",
      "story": "super.method()로 부모 동작 확장의 변형 실습입니다.",
      "goal": "자식 클래스에 공개되는 protected int baseHp;를 선언하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "protected 필드",
      "starterCode": "class Unit { ___ int baseHp = 100; }\n",
      "solutionCode": "class Unit { protected int baseHp = 100; }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "protected int baseHp",
            "description": "protected 필드"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-14",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-oop3",
    "sectionTitle": "추상 클래스 · 다중 인터페이스 · default · instanceof",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "instanceof 패턴 매칭 (Java 16+)",
    "conceptTag": "instanceof String s",
    "story": "최신 Java에서는 instanceof 검사와 동시에 형변환 변수(String s)를 바로 바인딩할 수 있습니다.",
    "goal": "if (obj instanceof String s) 패턴 매칭으로 문자열 길이를 반환하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "바인딩 변수 s 활용",
    "starterCode": "public class Main {\n    public static int strLen(Object obj) {\n        if (obj ___ String s) {\n            return s.length();\n        }\n        return 0;\n    }\n}\n",
    "solutionCode": "public class Main {\n    public static int strLen(Object obj) {\n        if (obj instanceof String s) {\n            return s.length();\n        }\n        return 0;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "instanceof String s",
          "label": "패턴 매칭 instanceof"
        }
      ],
      "javaChecks": [
        {
          "pattern": "return s.length();",
          "description": "바인딩 변수 s 활용"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "instanceof String s 접근 순서",
        "body": "타입 검사 및 패턴 매칭 연산자는 instanceof입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `instanceof` 입니다.",
        "codeExample": "instanceof"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `instanceof` 를 적용해 보세요.",
        "codeExample": "instanceof"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class Main {\n    public static int strLen(Object obj) {\n        if (obj instanceof String s) {\n            return s.length();\n        }\n        return 0;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3C — instanceof String s",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: Integer 패턴 매칭",
      "story": "instanceof 패턴 매칭 (Java 16+)의 변형 실습입니다.",
      "goal": "if (obj instanceof Integer n) return n * 2;를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Integer 패턴 매칭",
      "starterCode": "class M { int dbl(Object o) { if (o ___ Integer n) return n * 2; return 0; } }\n",
      "solutionCode": "class M { int dbl(Object o) { if (o instanceof Integer n) return n * 2; return 0; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "instanceof Integer n",
            "description": "Integer 패턴 매칭"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-15",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-oop3",
    "sectionTitle": "추상 클래스 · 다중 인터페이스 · default · instanceof",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "JV3C 보스: 인터페이스 기반 결제 수단 다형성",
    "conceptTag": "다형성 · OCP 개방-폐쇄 원칙",
    "story": "새 결제 수단이 늘어나도 결제 서비스 코드를 고치지 않는 인터페이스 다형성 패턴을 완성하세요!",
    "goal": "Payment 인터페이스를 구현한 GoldPayment(int pay(int amt))와 PaymentProcessor를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "인터페이스 타입 주입",
    "starterCode": "interface Payment { boolean pay(int amt); }\nclass GoldPayment ___ Payment {\n    @Override public boolean pay(int amt) { return amt > 0; }\n}\nclass Processor {\n    boolean checkout(Payment p, int amt) { return p.pay(amt); }\n}\n",
    "solutionCode": "interface Payment { boolean pay(int amt); }\nclass GoldPayment implements Payment {\n    @Override public boolean pay(int amt) { return amt > 0; }\n}\nclass Processor {\n    boolean checkout(Payment p, int amt) { return p.pay(amt); }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "interface Payment",
          "label": "Payment 인터페이스"
        },
        {
          "keyword": "implements Payment",
          "label": "구현체"
        }
      ],
      "javaChecks": [
        {
          "pattern": "checkout(Payment p, int amt)",
          "description": "인터페이스 타입 주입"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "다형성 · OCP 개방-폐쇄 원칙 접근 순서",
        "body": "인터페이스 구현 키워드는 implements입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `implements` 입니다.",
        "codeExample": "implements"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `implements` 를 적용해 보세요.",
        "codeExample": "implements"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "interface Payment { boolean pay(int amt); }\nclass GoldPayment implements Payment {\n    @Override public boolean pay(int amt) { return amt > 0; }\n}\nclass Processor {\n    boolean checkout(Payment p, int amt) { return p.pay(amt); }\n}"
      }
    ],
    "sourceRef": "Java JV3C — 다형성 · OCP 개방-폐쇄 원칙",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 추상 도형 넓이 합산",
      "story": "JV3C 보스: 인터페이스 기반 결제 수단 다형성의 변형 실습입니다.",
      "goal": "Shape 배열의 area()를 합산하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "다형성 area() 호출",
      "starterCode": "abstract class Shape { abstract double area(); } class M { double tot(Shape[] ss){ double s=0; for(Shape x:ss) s+=x.___(); return s; } }\n",
      "solutionCode": "abstract class Shape { abstract double area(); } class M { double tot(Shape[] ss){ double s=0; for(Shape x:ss) s+=x.area(); return s; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "x.area()",
            "description": "다형성 area() 호출"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "JV3C 클래스 수호자",
      "title": "Java JV3C 보스",
      "maxHp": 190,
      "introLine": "다형성 · OCP 개방-폐쇄 원칙 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV3-16",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-gen",
    "sectionTitle": "제네릭(<T>) · TreeMap · PriorityQueue · 커스텀 예외",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "제네릭 클래스 (class Box<T>)",
    "conceptTag": "Generics <T>",
    "story": "어떤 자료형이든 타입 안전하게 담을 수 있는 제네릭 컨테이너 Box<T>를 설계합니다.",
    "goal": "class Box<T>에 private T value;와 public T get()을 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "타입 안전 getter",
    "starterCode": "class Box<___> {\n    private T value;\n    public Box(T value) { this.value = value; }\n    public T get() { return value; }\n}\n",
    "solutionCode": "class Box<T> {\n    private T value;\n    public Box(T value) { this.value = value; }\n    public T get() { return value; }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "class Box<T>",
          "label": "제네릭 클래스 <T>"
        }
      ],
      "javaChecks": [
        {
          "pattern": "public T get()",
          "description": "타입 안전 getter"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Generics <T> 접근 순서",
        "body": "제네릭 타입 매개변수 이름은 T입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `T` 입니다.",
        "codeExample": "T"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `T` 를 적용해 보세요.",
        "codeExample": "T"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Box<T> {\n    private T value;\n    public Box(T value) { this.value = value; }\n    public T get() { return value; }\n}"
      }
    ],
    "sourceRef": "Java JV3D — Generics <T>",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 제네릭 메서드 <T>",
      "story": "제네릭 클래스 (class Box<T>)의 변형 실습입니다.",
      "goal": "public static <T> T first(List<T> list)를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "제네릭 메서드",
      "starterCode": "import java.util.List; class U { public static <___> T first(List<T> l) { return l.get(0); } }\n",
      "solutionCode": "import java.util.List; class U { public static <T> T first(List<T> l) { return l.get(0); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "public static <T> T first",
            "description": "제네릭 메서드"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-17",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-gen",
    "sectionTitle": "제네릭(<T>) · TreeMap · PriorityQueue · 커스텀 예외",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "TreeMap으로 키 자동 정렬 저장",
    "conceptTag": "TreeMap<String, Integer>",
    "story": "삽입 시점부터 키가 사전순으로 자동 정렬된 맵이 필요할 때 TreeMap을 사용합니다.",
    "goal": "Map<String, Integer> board = new TreeMap<>()에 데이터를 넣고 firstKey()를 확인하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "정렬된 첫 키 조회",
    "starterCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        TreeMap<String, Integer> board = new ___<>();\n        board.put(\"SQL\", 150);\n        board.put(\"HTML\", 100);\n        System.out.println(board.firstKey());\n    }\n}\n",
    "solutionCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        TreeMap<String, Integer> board = new TreeMap<>();\n        board.put(\"SQL\", 150);\n        board.put(\"HTML\", 100);\n        System.out.println(board.firstKey());\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "TreeMap",
          "label": "TreeMap"
        }
      ],
      "javaChecks": [
        {
          "pattern": "board.firstKey()",
          "description": "정렬된 첫 키 조회"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "TreeMap<String, Integer> 접근 순서",
        "body": "키 오름차순 이진탐색트리 맵은 TreeMap입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `TreeMap` 입니다.",
        "codeExample": "TreeMap"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `TreeMap` 를 적용해 보세요.",
        "codeExample": "TreeMap"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        TreeMap<String, Integer> board = new TreeMap<>();\n        board.put(\"SQL\", 150);\n        board.put(\"HTML\", 100);\n        System.out.println(board.firstKey());\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3D — TreeMap<String, Integer>",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: HashMap entrySet 순회",
      "story": "TreeMap으로 키 자동 정렬 저장의 변형 실습입니다.",
      "goal": "Map.Entry<String, Integer>로 순회하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "entrySet() 순회",
      "starterCode": "import java.util.*; class M { void p(Map<String,Integer> m) { for (Map.Entry<String,Integer> e : m.___()) System.out.println(e.getKey()); } }\n",
      "solutionCode": "import java.util.*; class M { void p(Map<String,Integer> m) { for (Map.Entry<String,Integer> e : m.entrySet()) System.out.println(e.getKey()); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "m.entrySet()",
            "description": "entrySet() 순회"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-18",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-gen",
    "sectionTitle": "제네릭(<T>) · TreeMap · PriorityQueue · 커스텀 예외",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "우선순위 큐 (PriorityQueue 최소 힙)",
    "conceptTag": "PriorityQueue<Integer>",
    "story": "항상 가장 작은 값(또는 최대 힙)을 O(log n)으로 꺼내는 Java의 PriorityQueue입니다.",
    "goal": "PriorityQueue<Integer> pq에 30, 10, 20을 넣고 pq.poll()로 최솟값 10을 꺼내세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "최솟값 꺼내기",
    "starterCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> pq = new ___<>();\n        pq.offer(30); pq.offer(10); pq.offer(20);\n        System.out.println(pq.poll());\n    }\n}\n",
    "solutionCode": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        pq.offer(30); pq.offer(10); pq.offer(20);\n        System.out.println(pq.poll());\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "PriorityQueue",
          "label": "PriorityQueue"
        }
      ],
      "javaChecks": [
        {
          "pattern": "pq.poll()",
          "description": "최솟값 꺼내기"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "PriorityQueue<Integer> 접근 순서",
        "body": "힙 기반 우선순위 큐 클래스는 PriorityQueue입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `PriorityQueue` 입니다.",
        "codeExample": "PriorityQueue"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `PriorityQueue` 를 적용해 보세요.",
        "codeExample": "PriorityQueue"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        pq.offer(30); pq.offer(10); pq.offer(20);\n        System.out.println(pq.poll());\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3D — PriorityQueue<Integer>",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 최대 힙 PriorityQueue",
      "story": "우선순위 큐 (PriorityQueue 최소 힙)의 변형 실습입니다.",
      "goal": "Collections.reverseOrder()를 넘겨 최대 힙을 생성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "최대 힙 정렬 기준",
      "starterCode": "import java.util.*; class M { PriorityQueue<Integer> maxHeap() { return new PriorityQueue<>(Collections.___()); } }\n",
      "solutionCode": "import java.util.*; class M { PriorityQueue<Integer> maxHeap() { return new PriorityQueue<>(Collections.reverseOrder()); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Collections.reverseOrder()",
            "description": "최대 힙 정렬 기준"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-19",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-gen",
    "sectionTitle": "제네릭(<T>) · TreeMap · PriorityQueue · 커스텀 예외",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "커스텀 비즈니스 예외 클래스 정의",
    "conceptTag": "extends RuntimeException",
    "story": "코인 부족처럼 도메인 오류를 명확히 표현하기 위해 RuntimeException을 상속한 커스텀 예외를 만듭니다.",
    "goal": "InsufficientCoinException이 RuntimeException을 상속하고 super(msg);를 호출하도록 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "부모 예외 메시지 전달",
    "starterCode": "class InsufficientCoinException ___ RuntimeException {\n    public InsufficientCoinException(String msg) {\n        super(msg);\n    }\n}\n",
    "solutionCode": "class InsufficientCoinException extends RuntimeException {\n    public InsufficientCoinException(String msg) {\n        super(msg);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "extends RuntimeException",
          "label": "RuntimeException 상속"
        }
      ],
      "javaChecks": [
        {
          "pattern": "super(msg);",
          "description": "부모 예외 메시지 전달"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "extends RuntimeException 접근 순서",
        "body": "예외 클래스 상속도 extends 키워드를 씁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `extends` 입니다.",
        "codeExample": "extends"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `extends` 를 적용해 보세요.",
        "codeExample": "extends"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class InsufficientCoinException extends RuntimeException {\n    public InsufficientCoinException(String msg) {\n        super(msg);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3D — extends RuntimeException",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: finally 정리 블록",
      "story": "커스텀 비즈니스 예외 클래스 정의의 변형 실습입니다.",
      "goal": "try-catch 뒤에 항상 실행되는 finally 블록을 완성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "finally 블록",
      "starterCode": "class M { void run() { try { System.out.println(\"GO\"); } ___ { System.out.println(\"END\"); } } }\n",
      "solutionCode": "class M { void run() { try { System.out.println(\"GO\"); } finally { System.out.println(\"END\"); } } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "finally {",
            "description": "finally 블록"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-20",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-gen",
    "sectionTitle": "제네릭(<T>) · TreeMap · PriorityQueue · 커스텀 예외",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "JV3D 보스: HashMap 단어 빈도 카운터 (merge)",
    "conceptTag": "Map.merge(key, 1, Integer::sum)",
    "story": "컬렉션 보스! if-else 없이 Map.merge(word, 1, Integer::sum) 한 줄로 단어 빈도를 집계하세요.",
    "goal": "words 배열의 각 단어 빈도를 freq.merge(w, 1, Integer::sum)으로 집계해 반환하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "메서드 참조 Integer::sum",
    "starterCode": "import java.util.*;\npublic class Main {\n    public static Map<String, Integer> countWords(String[] words) {\n        Map<String, Integer> freq = new HashMap<>();\n        for (String w : words) {\n            freq.___(w, 1, Integer::sum);\n        }\n        return freq;\n    }\n}\n",
    "solutionCode": "import java.util.*;\npublic class Main {\n    public static Map<String, Integer> countWords(String[] words) {\n        Map<String, Integer> freq = new HashMap<>();\n        for (String w : words) {\n            freq.merge(w, 1, Integer::sum);\n        }\n        return freq;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "freq.merge(",
          "label": "Map.merge()"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Integer::sum",
          "description": "메서드 참조 Integer::sum"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Map.merge(key, 1, Integer::sum) 접근 순서",
        "body": "키가 없으면 1을 넣고 있으면 합산하는 현대 Map 메서드는 .merge()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `merge` 입니다.",
        "codeExample": "merge"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `merge` 를 적용해 보세요.",
        "codeExample": "merge"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\npublic class Main {\n    public static Map<String, Integer> countWords(String[] words) {\n        Map<String, Integer> freq = new HashMap<>();\n        for (String w : words) {\n            freq.merge(w, 1, Integer::sum);\n        }\n        return freq;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3D — Map.merge(key, 1, Integer::sum)",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: computeIfAbsent 그룹 리스트",
      "story": "JV3D 보스: HashMap 단어 빈도 카운터 (merge)의 변형 실습입니다.",
      "goal": "map.computeIfAbsent(k, x -> new ArrayList<>()).add(v)를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "computeIfAbsent",
      "starterCode": "import java.util.*; class M { void put(Map<String,List<String>> m, String k, String v){ m.___(k, x -> new ArrayList<>()).add(v); } }\n",
      "solutionCode": "import java.util.*; class M { void put(Map<String,List<String>> m, String k, String v){ m.computeIfAbsent(k, x -> new ArrayList<>()).add(v); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "computeIfAbsent",
            "description": "computeIfAbsent"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "JV3D 클래스 수호자",
      "title": "Java JV3D 보스",
      "maxHp": 190,
      "introLine": "Map.merge(key, 1, Integer::sum) 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV3-21",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-stm",
    "sectionTitle": "Stream/Collectors · Optional 심화 & 중급 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "Collectors.joining으로 문자열 결합",
    "conceptTag": "Collectors.joining(\", \")",
    "story": "Stream의 문자열 요소들을 구분자 \", \"로 깔끔하게 합칠 때 Collectors.joining을 씁니다.",
    "goal": "List<String> names를 stream().collect(Collectors.joining(\", \"))으로 결합해 반환하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "쉼표 구분 결합",
    "starterCode": "import java.util.*;\nimport java.util.stream.Collectors;\npublic class Main {\n    public static String joinNames(List<String> names) {\n        return names.stream().collect(Collectors.___(\", \"));\n    }\n}\n",
    "solutionCode": "import java.util.*;\nimport java.util.stream.Collectors;\npublic class Main {\n    public static String joinNames(List<String> names) {\n        return names.stream().collect(Collectors.joining(\", \"));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Collectors.joining",
          "label": "Collectors.joining"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Collectors.joining(\", \")",
          "description": "쉼표 구분 결합"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Collectors.joining(\", \") 접근 순서",
        "body": "스트림 문자열 결합 컬렉터는 Collectors.joining(\", \")입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `joining` 입니다.",
        "codeExample": "joining"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `joining` 를 적용해 보세요.",
        "codeExample": "joining"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\nimport java.util.stream.Collectors;\npublic class Main {\n    public static String joinNames(List<String> names) {\n        return names.stream().collect(Collectors.joining(\", \"));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3E — Collectors.joining(\", \")",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: distinct + sorted 스트림",
      "story": "Collectors.joining으로 문자열 결합의 변형 실습입니다.",
      "goal": "중복 제거 후 정렬해 리스트로 반환하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "distinct + sorted",
      "starterCode": "import java.util.*; class M { List<String> clean(List<String> l){ return l.stream().___().sorted().toList(); } }\n",
      "solutionCode": "import java.util.*; class M { List<String> clean(List<String> l){ return l.stream().distinct().sorted().toList(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": ".distinct().sorted()",
            "description": "distinct + sorted"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-22",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-stm",
    "sectionTitle": "Stream/Collectors · Optional 심화 & 중급 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "Stream 조건 판별 (anyMatch · allMatch)",
    "conceptTag": "anyMatch · allMatch",
    "story": "리스트에 조건을 만족하는 원소가 하나라도 있는지(anyMatch) 또는 전부 만족하는지(allMatch) 검사합니다.",
    "goal": "List<Integer> scores가 모두 60 이상인지 allMatch로 반환하는 allPassed 메서드를 작성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "60 이상 람다 조건",
    "starterCode": "import java.util.List;\npublic class Main {\n    public static boolean allPassed(List<Integer> scores) {\n        return scores.stream().___(s -> s >= 60);\n    }\n}\n",
    "solutionCode": "import java.util.List;\npublic class Main {\n    public static boolean allPassed(List<Integer> scores) {\n        return scores.stream().allMatch(s -> s >= 60);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": ".allMatch(",
          "label": "Stream.allMatch"
        }
      ],
      "javaChecks": [
        {
          "pattern": "s -> s >= 60",
          "description": "60 이상 람다 조건"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "anyMatch · allMatch 접근 순서",
        "body": "전체 일치 최종 연산은 .allMatch()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `allMatch` 입니다.",
        "codeExample": "allMatch"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `allMatch` 를 적용해 보세요.",
        "codeExample": "allMatch"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.List;\npublic class Main {\n    public static boolean allPassed(List<Integer> scores) {\n        return scores.stream().allMatch(s -> s >= 60);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3E — anyMatch · allMatch",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 하나라도 일치 (anyMatch)",
      "story": "Stream 조건 판별 (anyMatch · allMatch)의 변형 실습입니다.",
      "goal": "100점이 하나라도 있는지 anyMatch로 반환하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "anyMatch",
      "starterCode": "import java.util.List; class M { boolean hasPerfect(List<Integer> s){ return s.stream().___(x -> x == 100); } }\n",
      "solutionCode": "import java.util.List; class M { boolean hasPerfect(List<Integer> s){ return s.stream().anyMatch(x -> x == 100); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": ".anyMatch(",
            "description": "anyMatch"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-23",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-stm",
    "sectionTitle": "Stream/Collectors · Optional 심화 & 중급 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "Optional.map과 orElseThrow 체이닝",
    "conceptTag": "Optional.map · orElseThrow",
    "story": "값이 있을 때만 안전하게 대문자로 변환(.map)하고 없으면 예외를 던지는(.orElseThrow) 백엔드 표준 패턴입니다.",
    "goal": "Optional.ofNullable(name).map(String::toUpperCase).orElseThrow()를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "Optional map 변환",
    "starterCode": "import java.util.Optional;\npublic class Main {\n    public static String requireUpper(String name) {\n        return Optional.ofNullable(name)\n            .map(String::toUpperCase)\n            .___();\n    }\n}\n",
    "solutionCode": "import java.util.Optional;\npublic class Main {\n    public static String requireUpper(String name) {\n        return Optional.ofNullable(name)\n            .map(String::toUpperCase)\n            .orElseThrow();\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Optional.ofNullable",
          "label": "Optional.ofNullable"
        },
        {
          "keyword": ".orElseThrow(",
          "label": "orElseThrow"
        }
      ],
      "javaChecks": [
        {
          "pattern": ".map(String::toUpperCase)",
          "description": "Optional map 변환"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Optional.map · orElseThrow 접근 순서",
        "body": "값이 비어 있을 때 예외를 발생시키는 메서드는 .orElseThrow()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `orElseThrow` 입니다.",
        "codeExample": "orElseThrow"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `orElseThrow` 를 적용해 보세요.",
        "codeExample": "orElseThrow"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.Optional;\npublic class Main {\n    public static String requireUpper(String name) {\n        return Optional.ofNullable(name)\n            .map(String::toUpperCase)\n            .orElseThrow();\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3E — Optional.map · orElseThrow",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: Optional.orElseGet 지연 평가",
      "story": "Optional.map과 orElseThrow 체이닝의 변형 실습입니다.",
      "goal": "orElseGet(() -> \"DEFAULT\")를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "orElseGet 지연 생성",
      "starterCode": "import java.util.Optional; class M { String f(Optional<String> o){ return o.___(() -> \"DEFAULT\"); } }\n",
      "solutionCode": "import java.util.Optional; class M { String f(Optional<String> o){ return o.orElseGet(() -> \"DEFAULT\"); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "orElseGet(",
            "description": "orElseGet 지연 생성"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-24",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-stm",
    "sectionTitle": "Stream/Collectors · Optional 심화 & 중급 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "Stream count와 limit으로 상위 N개 추출",
    "conceptTag": "sorted · limit · toList",
    "story": "점수 리스트를 내림차순 정렬해 상위 3개만 추출하는 선언적 파이프라인입니다.",
    "goal": "scores.stream().sorted(Comparator.reverseOrder()).limit(3).toList()를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "리스트 수집",
    "starterCode": "import java.util.*;\npublic class Main {\n    public static List<Integer> top3(List<Integer> scores) {\n        return scores.stream()\n            .sorted(Comparator.reverseOrder())\n            .___(3)\n            .toList();\n    }\n}\n",
    "solutionCode": "import java.util.*;\npublic class Main {\n    public static List<Integer> top3(List<Integer> scores) {\n        return scores.stream()\n            .sorted(Comparator.reverseOrder())\n            .limit(3)\n            .toList();\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Comparator.reverseOrder()",
          "label": "역순 정렬"
        },
        {
          "keyword": ".limit(3)",
          "label": "limit(3)"
        }
      ],
      "javaChecks": [
        {
          "pattern": ".toList()",
          "description": "리스트 수집"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "sorted · limit · toList 접근 순서",
        "body": "앞에서 N개만 자르는 스트림 연산은 .limit(3)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `limit` 입니다.",
        "codeExample": "limit"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `limit` 를 적용해 보세요.",
        "codeExample": "limit"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\npublic class Main {\n    public static List<Integer> top3(List<Integer> scores) {\n        return scores.stream()\n            .sorted(Comparator.reverseOrder())\n            .limit(3)\n            .toList();\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3E — sorted · limit · toList",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 조건 만족 건수 (count)",
      "story": "Stream count와 limit으로 상위 N개 추출의 변형 실습입니다.",
      "goal": "80점 이상 개수를 .filter(...).count()로 반환하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "count() 집계",
      "starterCode": "import java.util.List; class M { long cnt(List<Integer> s){ return s.stream().filter(x -> x >= 80).___(); } }\n",
      "solutionCode": "import java.util.List; class M { long cnt(List<Integer> s){ return s.stream().filter(x -> x >= 80).count(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": ".count();",
            "description": "count() 집계"
          }
        ]
      }
    }
  },
  {
    "id": "JV3-25",
    "version": "5.1.0",
    "subject": "java",
    "stage": 3,
    "sectionId": "java-3-stm",
    "sectionTitle": "Stream/Collectors · Optional 심화 & 중급 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "Java 중급 최종 보스: Optional + Stream + 커스텀 예외 회원 조회 서비스",
    "conceptTag": "Java 중급 총정리",
    "story": "Java 중급 최종 보스! 리스트에서 ID로 회원을 찾고 없으면 커스텀 예외를 던지는 실무 Service 메서드를 완성하세요!",
    "goal": "users.stream().filter(u -> u.id.equals(id)).findFirst().orElseThrow(() -> new UserNotFoundException(id))를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "ID 일치 필터링",
    "starterCode": "import java.util.*;\nclass UserNotFoundException extends RuntimeException { UserNotFoundException(String id) { super(id); } }\nclass User { String id; User(String id) { this.id = id; } }\npublic class UserService {\n    public User findById(List<User> users, String id) {\n        return users.stream()\n            .filter(u -> u.id.equals(id))\n            .___()\n            .orElseThrow(() -> new UserNotFoundException(id));\n    }\n}\n",
    "solutionCode": "import java.util.*;\nclass UserNotFoundException extends RuntimeException { UserNotFoundException(String id) { super(id); } }\nclass User { String id; User(String id) { this.id = id; } }\npublic class UserService {\n    public User findById(List<User> users, String id) {\n        return users.stream()\n            .filter(u -> u.id.equals(id))\n            .findFirst()\n            .orElseThrow(() -> new UserNotFoundException(id));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "extends RuntimeException",
          "label": "커스텀 예외"
        },
        {
          "keyword": ".findFirst()",
          "label": "findFirst()"
        },
        {
          "keyword": ".orElseThrow(",
          "label": "orElseThrow"
        }
      ],
      "javaChecks": [
        {
          "pattern": "u.id.equals(id)",
          "description": "ID 일치 필터링"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Java 중급 총정리 접근 순서",
        "body": "첫 번째 일치 요소를 Optional로 반환하는 최종 연산은 .findFirst()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `findFirst` 입니다.",
        "codeExample": "findFirst"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `findFirst` 를 적용해 보세요.",
        "codeExample": "findFirst"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\nclass UserNotFoundException extends RuntimeException { UserNotFoundException(String id) { super(id); } }\nclass User { String id; User(String id) { this.id = id; } }\npublic class UserService {\n    public User findById(List<User> users, String id) {\n        return users.stream()\n            .filter(u -> u.id.equals(id))\n            .findFirst()\n            .orElseThrow(() -> new UserNotFoundException(id));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV3E — Java 중급 총정리",
    "verified": true,
    "baseXp": 220,
    "baseCoins": 220,
    "variant": {
      "titleSuffix": "변형: Stream 평균 (average)",
      "story": "Java 중급 최종 보스: Optional + Stream + 커스텀 예외 회원 조회 서비스의 변형 실습입니다.",
      "goal": "mapToInt().average().orElse(0.0)를 반환하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "average + orElse",
      "starterCode": "import java.util.List; class M { double avg(List<Integer> a){ return a.stream().mapToInt(Integer::intValue).___().orElse(0.0); } }\n",
      "solutionCode": "import java.util.List; class M { double avg(List<Integer> a){ return a.stream().mapToInt(Integer::intValue).average().orElse(0.0); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": ".average().orElse(0.0)",
            "description": "average + orElse"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "Java 3스테이지 최종 보스",
      "title": "Java 3스테이지 최종 보스",
      "maxHp": 320,
      "introLine": "Java 중급 총정리 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV4-1",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-func",
    "sectionTitle": "함수형 인터페이스 (Predicate · Function) · 와일드카드(? extends/super)",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "Predicate 조건 합성 (.and() · .negate())",
    "conceptTag": "java.util.function.Predicate",
    "story": "재사용 가능한 필터 조건들을 Predicate<T>로 선언하고 .and()로 조합하는 함수형 설계입니다.",
    "goal": "Predicate<Integer> isPos와 isEven을 .and()로 결합해 n을 검사(.test(n))하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "Predicate.and() 체이닝",
    "starterCode": "import java.util.function.Predicate;\npublic class Main {\n    public static boolean check(int n) {\n        Predicate<Integer> isPos = x -> x > 0;\n        Predicate<Integer> isEven = x -> x % 2 == 0;\n        return isPos.___(isEven).test(n);\n    }\n}\n",
    "solutionCode": "import java.util.function.Predicate;\npublic class Main {\n    public static boolean check(int n) {\n        Predicate<Integer> isPos = x -> x > 0;\n        Predicate<Integer> isEven = x -> x % 2 == 0;\n        return isPos.and(isEven).test(n);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Predicate<Integer>",
          "label": "Predicate 인터페이스"
        }
      ],
      "javaChecks": [
        {
          "pattern": "isPos.and(isEven).test(n)",
          "description": "Predicate.and() 체이닝"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "java.util.function.Predicate 접근 순서",
        "body": "두 Predicate를 논리곱으로 합치는 메서드는 .and()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `and` 입니다.",
        "codeExample": "and"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `and` 를 적용해 보세요.",
        "codeExample": "and"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.function.Predicate;\npublic class Main {\n    public static boolean check(int n) {\n        Predicate<Integer> isPos = x -> x > 0;\n        Predicate<Integer> isEven = x -> x % 2 == 0;\n        return isPos.and(isEven).test(n);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4A — java.util.function.Predicate",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: Predicate 부정 (.negate())",
      "story": "Predicate 조건 합성 (.and() · .negate())의 변형 실습입니다.",
      "goal": "isEmpty.negate()로 비어 있지 않은지 검사하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "negate()",
      "starterCode": "import java.util.function.Predicate; class M { boolean ok(String s){ Predicate<String> e = String::isEmpty; return e.___().test(s); } }\n",
      "solutionCode": "import java.util.function.Predicate; class M { boolean ok(String s){ Predicate<String> e = String::isEmpty; return e.negate().test(s); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": ".negate().test(s)",
            "description": "negate()"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-2",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-func",
    "sectionTitle": "함수형 인터페이스 (Predicate · Function) · 와일드카드(? extends/super)",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "Function 체이닝 (.andThen())",
    "conceptTag": "java.util.function.Function",
    "story": "입력 타입을 다른 타입으로 변환하는 Function<T, R>을 .andThen()으로 파이프라인 연결합니다.",
    "goal": "trim 함수 뒤에 length 함수를 .andThen()으로 연결해 .apply(s) 결과를 반환하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "andThen().apply()",
    "starterCode": "import java.util.function.Function;\npublic class Main {\n    public static int trimmedLen(String s) {\n        Function<String, String> trim = String::trim;\n        Function<String, Integer> len = String::length;\n        return trim.___(len).apply(s);\n    }\n}\n",
    "solutionCode": "import java.util.function.Function;\npublic class Main {\n    public static int trimmedLen(String s) {\n        Function<String, String> trim = String::trim;\n        Function<String, Integer> len = String::length;\n        return trim.andThen(len).apply(s);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Function<String",
          "label": "Function 인터페이스"
        }
      ],
      "javaChecks": [
        {
          "pattern": "trim.andThen(len).apply(s)",
          "description": "andThen().apply()"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "java.util.function.Function 접근 순서",
        "body": "앞 함수 실행 후 뒷 함수를 이어 실행하는 메서드는 .andThen()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `andThen` 입니다.",
        "codeExample": "andThen"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `andThen` 를 적용해 보세요.",
        "codeExample": "andThen"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.function.Function;\npublic class Main {\n    public static int trimmedLen(String s) {\n        Function<String, String> trim = String::trim;\n        Function<String, Integer> len = String::length;\n        return trim.andThen(len).apply(s);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4A — java.util.function.Function",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: Supplier 지연 공급자",
      "story": "Function 체이닝 (.andThen())의 변형 실습입니다.",
      "goal": "Supplier<String>을 받아 .get()으로 값을 꺼내세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Supplier.get()",
      "starterCode": "import java.util.function.Supplier; class M { String load(Supplier<String> s){ return s.___(); } }\n",
      "solutionCode": "import java.util.function.Supplier; class M { String load(Supplier<String> s){ return s.get(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "s.get();",
            "description": "Supplier.get()"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-3",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-func",
    "sectionTitle": "함수형 인터페이스 (Predicate · Function) · 와일드카드(? extends/super)",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "Predicate · Function · Consumer 제네릭 파이프라인 실행기",
    "conceptTag": "Predicate · Function · Consumer 조합",
    "story": "조건 필터(Predicate<T>), 타입 변환(Function<T,R>), 결과 소비(Consumer<R>)를 하나의 제네릭 파이프라인 메서드로 조립하는 실무 함수형 아키텍처입니다.",
    "goal": "List<T>, Predicate<T> filter, Function<T, R> mapper, Consumer<R> sink를 받아 stream().filter(filter).map(mapper).forEach(sink)를 실행하는 제네릭 process 메서드를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "함수형 파이프라인 실행",
    "starterCode": "import java.util.List;\nimport java.util.function.*;\npublic class PipelineRunner {\n    public static <T, R> void process(\n            List<T> items, Predicate<T> filter, Function<T, R> mapper, ___<R> sink) {\n        items.stream().filter(filter).map(mapper).forEach(sink);\n    }\n}\n",
    "solutionCode": "import java.util.List;\nimport java.util.function.*;\npublic class PipelineRunner {\n    public static <T, R> void process(\n            List<T> items, Predicate<T> filter, Function<T, R> mapper, Consumer<R> sink) {\n        items.stream().filter(filter).map(mapper).forEach(sink);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Predicate<T>",
          "label": "Predicate<T>"
        },
        {
          "keyword": "Function<T, R>",
          "label": "Function<T, R>"
        },
        {
          "keyword": "Consumer<R>",
          "label": "Consumer<R>"
        }
      ],
      "javaChecks": [
        {
          "pattern": "items.stream().filter(filter).map(mapper).forEach(sink);",
          "description": "함수형 파이프라인 실행"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Predicate · Function · Consumer 조합 접근 순서",
        "body": "변환된 결과 타입 R을 받아 소비(forEach)하는 표준 함수형 인터페이스는 Consumer<R>입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `Consumer` 입니다.",
        "codeExample": "Consumer"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `Consumer` 를 적용해 보세요.",
        "codeExample": "Consumer"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.List;\nimport java.util.function.*;\npublic class PipelineRunner {\n    public static <T, R> void process(\n            List<T> items, Predicate<T> filter, Function<T, R> mapper, Consumer<R> sink) {\n        items.stream().filter(filter).map(mapper).forEach(sink);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4A — Predicate · Function · Consumer 조합",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: Consumer.andThen 다중 후처리 체이닝",
      "story": "Predicate · Function · Consumer 제네릭 파이프라인 실행기의 변형 실습입니다.",
      "goal": "두 Consumer<String> c1, c2를 c1.andThen(c2)로 결합해 실행하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Consumer.andThen 체이닝",
      "starterCode": "import java.util.function.Consumer; class M { void run(String s, Consumer<String> c1, Consumer<String> c2){ c1.___(c2).accept(s); } }\n",
      "solutionCode": "import java.util.function.Consumer; class M { void run(String s, Consumer<String> c1, Consumer<String> c2){ c1.andThen(c2).accept(s); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "c1.andThen(c2).accept(s);",
            "description": "Consumer.andThen 체이닝"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-4",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-func",
    "sectionTitle": "함수형 인터페이스 (Predicate · Function) · 와일드카드(? extends/super)",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "제네릭 상한 와일드카드 (? extends Number)",
    "conceptTag": "PECS: Producer Extends",
    "story": "List<Integer>와 List<Double>을 모두 받아 합계를 읽으려면 상한 와일드카드 List<? extends Number>를 써야 합니다.",
    "goal": "List<? extends Number> nums의 모든 원소를 doubleValue()로 합산하는 sumNumbers를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "Number 읽기",
    "starterCode": "import java.util.List;\npublic class Main {\n    public static double sumNumbers(List<? ___ Number> nums) {\n        double s = 0;\n        for (Number n : nums) s += n.doubleValue();\n        return s;\n    }\n}\n",
    "solutionCode": "import java.util.List;\npublic class Main {\n    public static double sumNumbers(List<? extends Number> nums) {\n        double s = 0;\n        for (Number n : nums) s += n.doubleValue();\n        return s;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "? extends Number",
          "label": "상한 와일드카드(? extends)"
        }
      ],
      "javaChecks": [
        {
          "pattern": "n.doubleValue()",
          "description": "Number 읽기"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "PECS: Producer Extends 접근 순서",
        "body": "읽기 전용 생산자(Producer)의 상한 와일드카드는 ? extends Number입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `extends` 입니다.",
        "codeExample": "extends"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `extends` 를 적용해 보세요.",
        "codeExample": "extends"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.List;\npublic class Main {\n    public static double sumNumbers(List<? extends Number> nums) {\n        double s = 0;\n        for (Number n : nums) s += n.doubleValue();\n        return s;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4A — PECS: Producer Extends",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 하한 와일드카드 (? super Integer)",
      "story": "제네릭 상한 와일드카드 (? extends Number)의 변형 실습입니다.",
      "goal": "Integer를 안전하게 추가할 수 있는 List<? super Integer>를 선언하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "하한 와일드카드(? super)",
      "starterCode": "import java.util.List; class M { void addOne(List<? ___ Integer> dst) { dst.add(1); } }\n",
      "solutionCode": "import java.util.List; class M { void addOne(List<? super Integer> dst) { dst.add(1); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "? super Integer",
            "description": "하한 와일드카드(? super)"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-5",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-func",
    "sectionTitle": "함수형 인터페이스 (Predicate · Function) · 와일드카드(? extends/super)",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "JV4A 보스: 제네릭 경계 타입 (<T extends Comparable<T>>)",
    "conceptTag": "Bounded Type Parameter",
    "story": "어떤 타입이든 비교 가능한(Comparable) 원소 리스트에서 최댓값을 찾는 범용 제네릭 메서드를 완성하세요!",
    "goal": "<T extends Comparable<T>> T maxOf(List<T> list)에서 compareTo() > 0 비교로 최댓값을 반환하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "compareTo 비교",
    "starterCode": "import java.util.List;\npublic class Main {\n    public static <T ___ Comparable<T>> T maxOf(List<T> list) {\n        T best = list.get(0);\n        for (T item : list) {\n            if (item.compareTo(best) > 0) best = item;\n        }\n        return best;\n    }\n}\n",
    "solutionCode": "import java.util.List;\npublic class Main {\n    public static <T extends Comparable<T>> T maxOf(List<T> list) {\n        T best = list.get(0);\n        for (T item : list) {\n            if (item.compareTo(best) > 0) best = item;\n        }\n        return best;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "<T extends Comparable<T>>",
          "label": "제네릭 타입 경계"
        }
      ],
      "javaChecks": [
        {
          "pattern": "item.compareTo(best) > 0",
          "description": "compareTo 비교"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Bounded Type Parameter 접근 순서",
        "body": "제네릭 타입 파라미터 경계는 인터페이스여도 extends를 씁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `extends` 입니다.",
        "codeExample": "extends"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `extends` 를 적용해 보세요.",
        "codeExample": "extends"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.List;\npublic class Main {\n    public static <T extends Comparable<T>> T maxOf(List<T> list) {\n        T best = list.get(0);\n        for (T item : list) {\n            if (item.compareTo(best) > 0) best = item;\n        }\n        return best;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4A — Bounded Type Parameter",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 커스텀 @FunctionalInterface",
      "story": "JV4A 보스: 제네릭 경계 타입 (<T extends Comparable<T>>)의 변형 실습입니다.",
      "goal": "@FunctionalInterface를 붙여 추상 메서드 1개 인터페이스를 정의하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "@FunctionalInterface",
      "starterCode": "___ interface Calc { int apply(int a, int b); }\n",
      "solutionCode": "@FunctionalInterface interface Calc { int apply(int a, int b); }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "@FunctionalInterface",
            "description": "@FunctionalInterface"
          }
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "JV4A 클래스 수호자",
      "title": "Java JV4A 보스",
      "maxHp": 190,
      "introLine": "Bounded Type Parameter 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV4-6",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-stm2",
    "sectionTitle": "고급 Stream (groupingBy · partitioningBy · flatMap · reduce)",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "Collectors.groupingBy로 그룹별 리스트 묶기",
    "conceptTag": "Collectors.groupingBy",
    "story": "SQL GROUP BY처럼 객체 리스트를 부서명 키별 Map<String, List<Emp>>로 한 줄에 묶습니다.",
    "goal": "emps.stream().collect(Collectors.groupingBy(e -> e.dept))를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "부서 기준 그룹화",
    "starterCode": "import java.util.*;\nimport java.util.stream.Collectors;\nclass Emp { String dept; Emp(String d) { this.dept = d; } }\npublic class Main {\n    public static Map<String, List<Emp>> byDept(List<Emp> emps) {\n        return emps.stream().collect(Collectors.___(e -> e.dept));\n    }\n}\n",
    "solutionCode": "import java.util.*;\nimport java.util.stream.Collectors;\nclass Emp { String dept; Emp(String d) { this.dept = d; } }\npublic class Main {\n    public static Map<String, List<Emp>> byDept(List<Emp> emps) {\n        return emps.stream().collect(Collectors.groupingBy(e -> e.dept));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Collectors.groupingBy",
          "label": "Collectors.groupingBy"
        }
      ],
      "javaChecks": [
        {
          "pattern": "e -> e.dept",
          "description": "부서 기준 그룹화"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Collectors.groupingBy 접근 순서",
        "body": "그룹핑 컬렉터는 Collectors.groupingBy입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `groupingBy` 입니다.",
        "codeExample": "groupingBy"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `groupingBy` 를 적용해 보세요.",
        "codeExample": "groupingBy"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\nimport java.util.stream.Collectors;\nclass Emp { String dept; Emp(String d) { this.dept = d; } }\npublic class Main {\n    public static Map<String, List<Emp>> byDept(List<Emp> emps) {\n        return emps.stream().collect(Collectors.groupingBy(e -> e.dept));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4B — Collectors.groupingBy",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 그룹별 인원 수 (counting)",
      "story": "Collectors.groupingBy로 그룹별 리스트 묶기의 변형 실습입니다.",
      "goal": "groupingBy(e -> e.dept, Collectors.counting())을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "다운스트림 counting()",
      "starterCode": "import java.util.*; import java.util.stream.Collectors; class Emp{String dept;} class M { Map<String,Long> c(List<Emp> l){ return l.stream().collect(Collectors.groupingBy(e->e.dept, Collectors.___())); } }\n",
      "solutionCode": "import java.util.*; import java.util.stream.Collectors; class Emp{String dept;} class M { Map<String,Long> c(List<Emp> l){ return l.stream().collect(Collectors.groupingBy(e->e.dept, Collectors.counting())); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Collectors.counting()",
            "description": "다운스트림 counting()"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-7",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-stm2",
    "sectionTitle": "고급 Stream (groupingBy · partitioningBy · flatMap · reduce)",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "groupingBy + summingInt 그룹별 매출 합계",
    "conceptTag": "groupingBy + summingInt",
    "story": "카테고리별로 그룹화하면서 동시에 금액 합계(Map<String, Integer>)까지 한 번에 집계합니다.",
    "goal": "Collectors.groupingBy(o -> o.cat, Collectors.summingInt(o -> o.amt))를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "그룹별 정수 합계",
    "starterCode": "import java.util.*;\nimport java.util.stream.Collectors;\nclass Order { String cat; int amt; }\npublic class Main {\n    public static Map<String, Integer> sumByCat(List<Order> orders) {\n        return orders.stream().collect(\n            Collectors.groupingBy(o -> o.cat, Collectors.___(o -> o.amt))\n        );\n    }\n}\n",
    "solutionCode": "import java.util.*;\nimport java.util.stream.Collectors;\nclass Order { String cat; int amt; }\npublic class Main {\n    public static Map<String, Integer> sumByCat(List<Order> orders) {\n        return orders.stream().collect(\n            Collectors.groupingBy(o -> o.cat, Collectors.summingInt(o -> o.amt))\n        );\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Collectors.groupingBy",
          "label": "groupingBy"
        },
        {
          "keyword": "Collectors.summingInt",
          "label": "summingInt"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Collectors.summingInt(o -> o.amt)",
          "description": "그룹별 정수 합계"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "groupingBy + summingInt 접근 순서",
        "body": "정수 합계 다운스트림 컬렉터는 Collectors.summingInt입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `summingInt` 입니다.",
        "codeExample": "summingInt"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `summingInt` 를 적용해 보세요.",
        "codeExample": "summingInt"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\nimport java.util.stream.Collectors;\nclass Order { String cat; int amt; }\npublic class Main {\n    public static Map<String, Integer> sumByCat(List<Order> orders) {\n        return orders.stream().collect(\n            Collectors.groupingBy(o -> o.cat, Collectors.summingInt(o -> o.amt))\n        );\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4B — groupingBy + summingInt",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 그룹별 평균 (averagingInt)",
      "story": "groupingBy + summingInt 그룹별 매출 합계의 변형 실습입니다.",
      "goal": "Collectors.averagingInt(o -> o.amt)를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "averagingInt",
      "starterCode": "import java.util.*; import java.util.stream.Collectors; class Order{String cat;int amt;} class M { Map<String,Double> a(List<Order> l){ return l.stream().collect(Collectors.groupingBy(o->o.cat, Collectors.___(o->o.amt))); } }\n",
      "solutionCode": "import java.util.*; import java.util.stream.Collectors; class Order{String cat;int amt;} class M { Map<String,Double> a(List<Order> l){ return l.stream().collect(Collectors.groupingBy(o->o.cat, Collectors.averagingInt(o->o.amt))); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Collectors.averagingInt",
            "description": "averagingInt"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-8",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-stm2",
    "sectionTitle": "고급 Stream (groupingBy · partitioningBy · flatMap · reduce)",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "Collectors.partitioningBy 참/거짓 이분할",
    "conceptTag": "Collectors.partitioningBy",
    "story": "항상 true/false 두 키를 가진 Map<Boolean, List<T>>로 데이터를 이분할할 때 partitioningBy가 최적입니다.",
    "goal": "점수 리스트를 70점 이상(true)과 미만(false)으로 나누는 partitioningBy를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "70점 기준 분할",
    "starterCode": "import java.util.*;\nimport java.util.stream.Collectors;\npublic class Main {\n    public static Map<Boolean, List<Integer>> splitPass(List<Integer> scores) {\n        return scores.stream().collect(Collectors.___(s -> s >= 70));\n    }\n}\n",
    "solutionCode": "import java.util.*;\nimport java.util.stream.Collectors;\npublic class Main {\n    public static Map<Boolean, List<Integer>> splitPass(List<Integer> scores) {\n        return scores.stream().collect(Collectors.partitioningBy(s -> s >= 70));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Collectors.partitioningBy",
          "label": "partitioningBy"
        }
      ],
      "javaChecks": [
        {
          "pattern": "s -> s >= 70",
          "description": "70점 기준 분할"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Collectors.partitioningBy 접근 순서",
        "body": "불리언 조건 이분할 컬렉터는 Collectors.partitioningBy입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `partitioningBy` 입니다.",
        "codeExample": "partitioningBy"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `partitioningBy` 를 적용해 보세요.",
        "codeExample": "partitioningBy"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\nimport java.util.stream.Collectors;\npublic class Main {\n    public static Map<Boolean, List<Integer>> splitPass(List<Integer> scores) {\n        return scores.stream().collect(Collectors.partitioningBy(s -> s >= 70));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4B — Collectors.partitioningBy",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 리스트를 Map<id, name>으로 변환 (toMap)",
      "story": "Collectors.partitioningBy 참/거짓 이분할의 변형 실습입니다.",
      "goal": "Collectors.toMap(u -> u.id, u -> u.name)을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Collectors.toMap",
      "starterCode": "import java.util.*; import java.util.stream.Collectors; class U{int id;String name;} class M { Map<Integer,String> m(List<U> l){ return l.stream().collect(Collectors.___(u->u.id, u->u.name)); } }\n",
      "solutionCode": "import java.util.*; import java.util.stream.Collectors; class U{int id;String name;} class M { Map<Integer,String> m(List<U> l){ return l.stream().collect(Collectors.toMap(u->u.id, u->u.name)); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Collectors.toMap(",
            "description": "Collectors.toMap"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-9",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-stm2",
    "sectionTitle": "고급 Stream (groupingBy · partitioningBy · flatMap · reduce)",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "Stream.flatMap으로 중첩 리스트 평탄화",
    "conceptTag": "Stream.flatMap",
    "story": "List<List<String>>처럼 중첩된 컬렉션을 단일 Stream<String>으로 펼칠 때 flatMap(Collection::stream)을 씁니다.",
    "goal": "nested 리스트의 모든 단어를 중복 없이 정렬된 1차원 List<String>으로 반환하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "내부 스트림 평탄화",
    "starterCode": "import java.util.*;\npublic class Main {\n    public static List<String> flattenUnique(List<List<String>> nested) {\n        return nested.stream()\n            .___(Collection::stream)\n            .distinct()\n            .sorted()\n            .toList();\n    }\n}\n",
    "solutionCode": "import java.util.*;\npublic class Main {\n    public static List<String> flattenUnique(List<List<String>> nested) {\n        return nested.stream()\n            .flatMap(Collection::stream)\n            .distinct()\n            .sorted()\n            .toList();\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": ".flatMap(",
          "label": "Stream.flatMap"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Collection::stream",
          "description": "내부 스트림 평탄화"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Stream.flatMap 접근 순서",
        "body": "중첩 스트림을 하나로 펼치는 중간 연산은 .flatMap()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `flatMap` 입니다.",
        "codeExample": "flatMap"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `flatMap` 를 적용해 보세요.",
        "codeExample": "flatMap"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\npublic class Main {\n    public static List<String> flattenUnique(List<List<String>> nested) {\n        return nested.stream()\n            .flatMap(Collection::stream)\n            .distinct()\n            .sorted()\n            .toList();\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4B — Stream.flatMap",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: Stream.reduce 곱셈 누적",
      "story": "Stream.flatMap으로 중첩 리스트 평탄화의 변형 실습입니다.",
      "goal": "nums.stream().reduce(1, (a, b) -> a * b)를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "reduce 누적 곱",
      "starterCode": "import java.util.List; class M { int prod(List<Integer> n){ return n.stream().___(1, (a, b) -> a * b); } }\n",
      "solutionCode": "import java.util.List; class M { int prod(List<Integer> n){ return n.stream().reduce(1, (a, b) -> a * b); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": ".reduce(1, (a, b) -> a * b)",
            "description": "reduce 누적 곱"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-10",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-stm2",
    "sectionTitle": "고급 Stream (groupingBy · partitioningBy · flatMap · reduce)",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "JV4B 보스: 다단계 Stream 집계 + 최댓값 Optional 추출",
    "conceptTag": "groupingBy + max(Entry.comparingByValue)",
    "story": "고급 Stream 보스! 부서별 총 매출을 groupingBy로 집계한 뒤 가장 매출이 높은 부서명을 추출하세요.",
    "goal": "groupingBy+summingInt 결과의 entrySet().stream().max(Map.Entry.comparingByValue())로 1위 부서를 반환하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "최고 부서 키 추출",
    "starterCode": "import java.util.*;\nimport java.util.stream.Collectors;\nclass Sale { String dept; int amt; }\npublic class Main {\n    public static String topDept(List<Sale> sales) {\n        return sales.stream()\n            .collect(Collectors.groupingBy(s -> s.dept, Collectors.summingInt(s -> s.amt)))\n            .entrySet().stream()\n            .max(Map.Entry.___())\n            .map(Map.Entry::getKey)\n            .orElse(\"NONE\");\n    }\n}\n",
    "solutionCode": "import java.util.*;\nimport java.util.stream.Collectors;\nclass Sale { String dept; int amt; }\npublic class Main {\n    public static String topDept(List<Sale> sales) {\n        return sales.stream()\n            .collect(Collectors.groupingBy(s -> s.dept, Collectors.summingInt(s -> s.amt)))\n            .entrySet().stream()\n            .max(Map.Entry.comparingByValue())\n            .map(Map.Entry::getKey)\n            .orElse(\"NONE\");\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Collectors.groupingBy",
          "label": "groupingBy"
        },
        {
          "keyword": "comparingByValue()",
          "label": "comparingByValue"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Map.Entry::getKey",
          "description": "최고 부서 키 추출"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "groupingBy + max(Entry.comparingByValue) 접근 순서",
        "body": "Map.Entry를 값 기준으로 비교하는 표준 Comparator는 Map.Entry.comparingByValue()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `comparingByValue` 입니다.",
        "codeExample": "comparingByValue"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `comparingByValue` 를 적용해 보세요.",
        "codeExample": "comparingByValue"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\nimport java.util.stream.Collectors;\nclass Sale { String dept; int amt; }\npublic class Main {\n    public static String topDept(List<Sale> sales) {\n        return sales.stream()\n            .collect(Collectors.groupingBy(s -> s.dept, Collectors.summingInt(s -> s.amt)))\n            .entrySet().stream()\n            .max(Map.Entry.comparingByValue())\n            .map(Map.Entry::getKey)\n            .orElse(\"NONE\");\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4B — groupingBy + max(Entry.comparingByValue)",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 요약 통계 (summarizingInt)",
      "story": "JV4B 보스: 다단계 Stream 집계 + 최댓값 Optional 추출의 변형 실습입니다.",
      "goal": "IntSummaryStatistics를 얻는 Collectors.summarizingInt를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "summarizingInt",
      "starterCode": "import java.util.*; import java.util.stream.Collectors; class M { IntSummaryStatistics st(List<Integer> l){ return l.stream().collect(Collectors.___(Integer::intValue)); } }\n",
      "solutionCode": "import java.util.*; import java.util.stream.Collectors; class M { IntSummaryStatistics st(List<Integer> l){ return l.stream().collect(Collectors.summarizingInt(Integer::intValue)); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Collectors.summarizingInt",
            "description": "summarizingInt"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "JV4B 클래스 수호자",
      "title": "Java JV4B 보스",
      "maxHp": 190,
      "introLine": "groupingBy + max(Entry.comparingByValue) 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV4-11",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-pat",
    "sectionTitle": "객체지향 디자인 패턴 (Singleton · Builder · Strategy · Factory · Observer)",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "싱글톤(Singleton) 패턴 (Holder 이디엄)",
    "conceptTag": "Singleton · Lazy Holder",
    "story": "스레드 안전하고 지연 초기화되는 Java 최고의 싱글톤 패턴인 정적 내부 클래스(Holder) 방식을 구현합니다.",
    "goal": "private 생성자와 private static class Holder를 통해 getInstance()를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "Holder 지연 초기화",
    "starterCode": "public class ConfigManager {\n    ___ ConfigManager() {}\n    private static class Holder {\n        private static final ConfigManager INSTANCE = new ConfigManager();\n    }\n    public static ConfigManager getInstance() {\n        return Holder.INSTANCE;\n    }\n}\n",
    "solutionCode": "public class ConfigManager {\n    private ConfigManager() {}\n    private static class Holder {\n        private static final ConfigManager INSTANCE = new ConfigManager();\n    }\n    public static ConfigManager getInstance() {\n        return Holder.INSTANCE;\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "private ConfigManager()",
          "label": "private 생성자"
        }
      ],
      "javaChecks": [
        {
          "pattern": "Holder.INSTANCE",
          "description": "Holder 지연 초기화"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Singleton · Lazy Holder 접근 순서",
        "body": "외부 new 생성을 차단하려면 생성자를 private으로 선언해야 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `private` 입니다.",
        "codeExample": "private"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `private` 를 적용해 보세요.",
        "codeExample": "private"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "public class ConfigManager {\n    private ConfigManager() {}\n    private static class Holder {\n        private static final ConfigManager INSTANCE = new ConfigManager();\n    }\n    public static ConfigManager getInstance() {\n        return Holder.INSTANCE;\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4C — Singleton · Lazy Holder",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: Enum 싱글톤",
      "story": "싱글톤(Singleton) 패턴 (Holder 이디엄)의 변형 실습입니다.",
      "goal": "enum AppClock { INSTANCE; long now() { return System.currentTimeMillis(); } }를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Enum 싱글톤",
      "starterCode": "___ AppClock { INSTANCE; long now() { return System.currentTimeMillis(); } }\n",
      "solutionCode": "enum AppClock { INSTANCE; long now() { return System.currentTimeMillis(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "enum AppClock",
            "description": "Enum 싱글톤"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-12",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-pat",
    "sectionTitle": "객체지향 디자인 패턴 (Singleton · Builder · Strategy · Factory · Observer)",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "빌더(Builder) 패턴으로 가독성 높은 객체 생성",
    "conceptTag": "Builder Pattern",
    "story": "매개변수가 많은 객체 생성 시 순서 실수를 막고 체이닝으로 조립하는 Builder 패턴을 구현합니다.",
    "goal": "Quest.Builder에 title(String t), xp(int x), build() 메서드를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "플루언트 체이닝 · build() 인스턴스 생성",
    "starterCode": "class Quest {\n    final String title; final int xp;\n    private Quest(Builder b) { this.title = b.title; this.xp = b.xp; }\n    static class Builder {\n        private String title; private int xp;\n        public Builder title(String t) { this.title = t; return this; }\n        public Builder xp(int x) { this.xp = x; return this; }\n        public Quest build() { return ___ Quest(this); }\n    }\n}\n",
    "solutionCode": "class Quest {\n    final String title; final int xp;\n    private Quest(Builder b) { this.title = b.title; this.xp = b.xp; }\n    static class Builder {\n        private String title; private int xp;\n        public Builder title(String t) { this.title = t; return this; }\n        public Builder xp(int x) { this.xp = x; return this; }\n        public Quest build() { return new Quest(this); }\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "static class Builder",
          "label": "정적 내부 Builder"
        }
      ],
      "javaChecks": [
        {
          "pattern": "return this;",
          "description": "플루언트 체이닝"
        },
        {
          "pattern": "return new Quest(this);",
          "description": "build() 인스턴스 생성"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Builder Pattern 접근 순서",
        "body": "build() 안에서 private 생성자를 호출해 new Quest(this)를 반환합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `new` 입니다.",
        "codeExample": "new"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `new` 를 적용해 보세요.",
        "codeExample": "new"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class Quest {\n    final String title; final int xp;\n    private Quest(Builder b) { this.title = b.title; this.xp = b.xp; }\n    static class Builder {\n        private String title; private int xp;\n        public Builder title(String t) { this.title = t; return this; }\n        public Builder xp(int x) { this.xp = x; return this; }\n        public Quest build() { return new Quest(this); }\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4C — Builder Pattern",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 정적 팩토리 메서드 of()",
      "story": "빌더(Builder) 패턴으로 가독성 높은 객체 생성의 변형 실습입니다.",
      "goal": "User.of(String name) 정적 팩토리를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "정적 팩토리 of()",
      "starterCode": "class User { final String name; private User(String n){this.name=n;} public ___ User of(String n){ return new User(n); } }\n",
      "solutionCode": "class User { final String name; private User(String n){this.name=n;} public static User of(String n){ return new User(n); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "public static User of(",
            "description": "정적 팩토리 of()"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-13",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-pat",
    "sectionTitle": "객체지향 디자인 패턴 (Singleton · Builder · Strategy · Factory · Observer)",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "전략(Strategy) 패턴으로 할인 정책 교체",
    "conceptTag": "Strategy Pattern",
    "story": "할인 공식을 인터페이스(DiscountPolicy)로 분리해 런타임에 정액/정률 전략을 자유롭게 교체합니다.",
    "goal": "OrderService가 DiscountPolicy를 주입받아 price - policy.discount(price)를 계산하도록 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "전략 위임 호출",
    "starterCode": "interface DiscountPolicy { int discount(int price); }\nclass OrderService {\n    private final DiscountPolicy policy;\n    OrderService(DiscountPolicy policy) { this.policy = policy; }\n    int finalPrice(int price) { return price - policy.___(price); }\n}\n",
    "solutionCode": "interface DiscountPolicy { int discount(int price); }\nclass OrderService {\n    private final DiscountPolicy policy;\n    OrderService(DiscountPolicy policy) { this.policy = policy; }\n    int finalPrice(int price) { return price - policy.discount(price); }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "interface DiscountPolicy",
          "label": "전략 인터페이스"
        }
      ],
      "javaChecks": [
        {
          "pattern": "policy.discount(price)",
          "description": "전략 위임 호출"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Strategy Pattern 접근 순서",
        "body": "주입된 전략 인터페이스의 메서드 policy.discount(price)를 호출합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `discount` 입니다.",
        "codeExample": "discount"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `discount` 를 적용해 보세요.",
        "codeExample": "discount"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "interface DiscountPolicy { int discount(int price); }\nclass OrderService {\n    private final DiscountPolicy policy;\n    OrderService(DiscountPolicy policy) { this.policy = policy; }\n    int finalPrice(int price) { return price - policy.discount(price); }\n}"
      }
    ],
    "sourceRef": "Java JV4C — Strategy Pattern",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 람다로 전략 주입",
      "story": "전략(Strategy) 패턴으로 할인 정책 교체의 변형 실습입니다.",
      "goal": "new OrderService(p -> p / 10)으로 10% 전략을 전달하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "람다 전략",
      "starterCode": "interface DiscountPolicy { int discount(int p); } class M { DiscountPolicy p10() { return p ___ p / 10; } }\n",
      "solutionCode": "interface DiscountPolicy { int discount(int p); } class M { DiscountPolicy p10() { return p -> p / 10; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "p -> p / 10",
            "description": "람다 전략"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-14",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-pat",
    "sectionTitle": "객체지향 디자인 패턴 (Singleton · Builder · Strategy · Factory · Observer)",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "팩토리(Factory) 패턴으로 직업 객체 생성",
    "conceptTag": "Factory Method Pattern",
    "story": "문자열 타입(\"MAGE\", \"WARRIOR\")에 따라 적절한 구현 객체를 생성해 반환하는 팩토리입니다.",
    "goal": "HeroFactory.create(String type)에서 switch로 적절한 구현체를 반환하도록 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "Mage 인스턴스 반환",
    "starterCode": "interface Hero { String role(); }\nclass Mage implements Hero { public String role() { return \"MAGE\"; } }\nclass Warrior implements Hero { public String role() { return \"WARRIOR\"; } }\nclass HeroFactory {\n    static Hero create(String type) {\n        return switch (type) {\n            case \"MAGE\" -> ___ Mage();\n            default -> new Warrior();\n        };\n    }\n}\n",
    "solutionCode": "interface Hero { String role(); }\nclass Mage implements Hero { public String role() { return \"MAGE\"; } }\nclass Warrior implements Hero { public String role() { return \"WARRIOR\"; } }\nclass HeroFactory {\n    static Hero create(String type) {\n        return switch (type) {\n            case \"MAGE\" -> new Mage();\n            default -> new Warrior();\n        };\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "HeroFactory",
          "label": "Factory 클래스"
        }
      ],
      "javaChecks": [
        {
          "pattern": "new Mage()",
          "description": "Mage 인스턴스 반환"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Factory Method Pattern 접근 순서",
        "body": "새 Mage 인스턴스를 생성해 반환합니다(new Mage())."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `new` 입니다.",
        "codeExample": "new"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `new` 를 적용해 보세요.",
        "codeExample": "new"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "interface Hero { String role(); }\nclass Mage implements Hero { public String role() { return \"MAGE\"; } }\nclass Warrior implements Hero { public String role() { return \"WARRIOR\"; } }\nclass HeroFactory {\n    static Hero create(String type) {\n        return switch (type) {\n            case \"MAGE\" -> new Mage();\n            default -> new Warrior();\n        };\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4C — Factory Method Pattern",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 데코레이터 패턴 래퍼",
      "story": "팩토리(Factory) 패턴으로 직업 객체 생성의 변형 실습입니다.",
      "goal": "Coffee를 감싸 가격을 +500 추가하는 MilkDecorator를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "데코레이터 위임",
      "starterCode": "interface Coffee { int cost(); } class Milk implements Coffee { Coffee base; Milk(Coffee b){this.base=b;} public int cost(){ return base.___() + 500; } }\n",
      "solutionCode": "interface Coffee { int cost(); } class Milk implements Coffee { Coffee base; Milk(Coffee b){this.base=b;} public int cost(){ return base.cost() + 500; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "base.cost() + 500",
            "description": "데코레이터 위임"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-15",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-pat",
    "sectionTitle": "객체지향 디자인 패턴 (Singleton · Builder · Strategy · Factory · Observer)",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "JV4C 보스: 옵저버(Observer) 이벤트 발행 시스템",
    "conceptTag": "Observer Pattern",
    "story": "디자인 패턴 보스! 여러 리스너를 등록해 두고 상태 변화 시 모두에게 notify하는 EventBus를 완성하세요.",
    "goal": "EventBus에 List<Listener> 등록(subscribe)과 모든 리스너에게 전파하는 publish(String msg)를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "구독 등록 · 이벤트 일괄 발행",
    "starterCode": "import java.util.*;\ninterface Listener { void onEvent(String msg); }\nclass EventBus {\n    private final List<Listener> listeners = new ArrayList<>();\n    public void subscribe(Listener l) { listeners.add(l); }\n    public void publish(String msg) {\n        for (Listener l : listeners) l.___(msg);\n    }\n}\n",
    "solutionCode": "import java.util.*;\ninterface Listener { void onEvent(String msg); }\nclass EventBus {\n    private final List<Listener> listeners = new ArrayList<>();\n    public void subscribe(Listener l) { listeners.add(l); }\n    public void publish(String msg) {\n        for (Listener l : listeners) l.onEvent(msg);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "interface Listener",
          "label": "Observer 인터페이스"
        }
      ],
      "javaChecks": [
        {
          "pattern": "listeners.add(l);",
          "description": "구독 등록"
        },
        {
          "pattern": "l.onEvent(msg);",
          "description": "이벤트 일괄 발행"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Observer Pattern 접근 순서",
        "body": "구독된 각 리스너의 콜백 메서드 l.onEvent(msg)를 호출합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `onEvent` 입니다.",
        "codeExample": "onEvent"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `onEvent` 를 적용해 보세요.",
        "codeExample": "onEvent"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\ninterface Listener { void onEvent(String msg); }\nclass EventBus {\n    private final List<Listener> listeners = new ArrayList<>();\n    public void subscribe(Listener l) { listeners.add(l); }\n    public void publish(String msg) {\n        for (Listener l : listeners) l.onEvent(msg);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4C — Observer Pattern",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 구독 해제 unsubscribe",
      "story": "JV4C 보스: 옵저버(Observer) 이벤트 발행 시스템의 변형 실습입니다.",
      "goal": "listeners.remove(l); 메서드를 추가하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "remove 구독 해제",
      "starterCode": "import java.util.*; interface L{} class Bus { List<L> ls = new ArrayList<>(); void unsubscribe(L l){ ls.___(l); } }\n",
      "solutionCode": "import java.util.*; interface L{} class Bus { List<L> ls = new ArrayList<>(); void unsubscribe(L l){ ls.remove(l); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "ls.remove(l);",
            "description": "remove 구독 해제"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "JV4C 클래스 수호자",
      "title": "Java JV4C 보스",
      "maxHp": 190,
      "introLine": "Observer Pattern 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV4-16",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-conc",
    "sectionTitle": "리소스 관리(try-with-resources) · 동시성 (ConcurrentHashMap · Atomic · CompletableFuture)",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "자동 자원 해제 (try-with-resources · AutoCloseable)",
    "conceptTag": "try-with-resources",
    "story": "DB 커넥션·파일 스트림 누수를 막기 위해 AutoCloseable 자원은 반드시 try (자원 선언) 블록으로 감쌉니다.",
    "goal": "DbConn이 AutoCloseable을 구현하고 try (DbConn c = new DbConn())으로 자동 close되도록 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "try-with-resources 구문",
    "starterCode": "class DbConn implements ___ {\n    public void query() {}\n    @Override public void close() {}\n}\npublic class Main {\n    public static void main(String[] args) {\n        try (DbConn c = new DbConn()) { c.query(); }\n    }\n}\n",
    "solutionCode": "class DbConn implements AutoCloseable {\n    public void query() {}\n    @Override public void close() {}\n}\npublic class Main {\n    public static void main(String[] args) {\n        try (DbConn c = new DbConn()) { c.query(); }\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "AutoCloseable",
          "label": "AutoCloseable 인터페이스"
        }
      ],
      "javaChecks": [
        {
          "pattern": "try (DbConn c = new DbConn())",
          "description": "try-with-resources 구문"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "try-with-resources 접근 순서",
        "body": "try-with-resources 대상 인터페이스는 AutoCloseable입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `AutoCloseable` 입니다.",
        "codeExample": "AutoCloseable"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `AutoCloseable` 를 적용해 보세요.",
        "codeExample": "AutoCloseable"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "class DbConn implements AutoCloseable {\n    public void query() {}\n    @Override public void close() {}\n}\npublic class Main {\n    public static void main(String[] args) {\n        try (DbConn c = new DbConn()) { c.query(); }\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4D — try-with-resources",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: BufferedReader try-with-resources",
      "story": "자동 자원 해제 (try-with-resources · AutoCloseable)의 변형 실습입니다.",
      "goal": "try (var r = new java.io.StringReader(\"hi\")) 블록을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "try-with-resources",
      "starterCode": "public class Main { public static void main(String[] a) throws Exception { ___ (var r = new java.io.StringReader(\"hi\")) { r.read(); } } }\n",
      "solutionCode": "public class Main { public static void main(String[] a) throws Exception { try (var r = new java.io.StringReader(\"hi\")) { r.read(); } } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "try (var r = new java.io.StringReader",
            "description": "try-with-resources"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-17",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-conc",
    "sectionTitle": "리소스 관리(try-with-resources) · 동시성 (ConcurrentHashMap · Atomic · CompletableFuture)",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "스레드 안전 맵 (ConcurrentHashMap)",
    "conceptTag": "ConcurrentHashMap · merge",
    "story": "멀티스레드 백엔드 서버에서 일반 HashMap 대신 동시성 안전한 ConcurrentHashMap을 사용합니다.",
    "goal": "ConcurrentHashMap<String, Integer> hits에 hits.merge(path, 1, Integer::sum)으로 안전하게 조회수를 누적하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "원자적 merge 카운트",
    "starterCode": "import java.util.concurrent.ConcurrentHashMap;\npublic class HitCounter {\n    private final ConcurrentHashMap<String, Integer> hits = new ___<>();\n    public void record(String path) {\n        hits.merge(path, 1, Integer::sum);\n    }\n}\n",
    "solutionCode": "import java.util.concurrent.ConcurrentHashMap;\npublic class HitCounter {\n    private final ConcurrentHashMap<String, Integer> hits = new ConcurrentHashMap<>();\n    public void record(String path) {\n        hits.merge(path, 1, Integer::sum);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "ConcurrentHashMap",
          "label": "ConcurrentHashMap"
        }
      ],
      "javaChecks": [
        {
          "pattern": "hits.merge(path, 1, Integer::sum);",
          "description": "원자적 merge 카운트"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "ConcurrentHashMap · merge 접근 순서",
        "body": "동시성 안전 해시맵 구현체는 ConcurrentHashMap입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `ConcurrentHashMap` 입니다.",
        "codeExample": "ConcurrentHashMap"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `ConcurrentHashMap` 를 적용해 보세요.",
        "codeExample": "ConcurrentHashMap"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.concurrent.ConcurrentHashMap;\npublic class HitCounter {\n    private final ConcurrentHashMap<String, Integer> hits = new ConcurrentHashMap<>();\n    public void record(String path) {\n        hits.merge(path, 1, Integer::sum);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4D — ConcurrentHashMap · merge",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: putIfAbsent 캐시 초기화",
      "story": "스레드 안전 맵 (ConcurrentHashMap)의 변형 실습입니다.",
      "goal": "cache.putIfAbsent(k, v)를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "putIfAbsent",
      "starterCode": "import java.util.concurrent.ConcurrentHashMap; class C { ConcurrentHashMap<String,String> m = new ConcurrentHashMap<>(); void init(String k, String v){ m.___(k, v); } }\n",
      "solutionCode": "import java.util.concurrent.ConcurrentHashMap; class C { ConcurrentHashMap<String,String> m = new ConcurrentHashMap<>(); void init(String k, String v){ m.putIfAbsent(k, v); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "m.putIfAbsent(k, v);",
            "description": "putIfAbsent"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-18",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-conc",
    "sectionTitle": "리소스 관리(try-with-resources) · 동시성 (ConcurrentHashMap · Atomic · CompletableFuture)",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "원자적 카운터 (AtomicInteger)",
    "conceptTag": "AtomicInteger · incrementAndGet",
    "story": "락(synchronized) 없이 CAS 연산으로 스레드 안전하게 숫자를 증가시키는 AtomicInteger입니다.",
    "goal": "AtomicInteger seq에서 seq.incrementAndGet()으로 중복 없는 시퀀스 번호를 발급하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "원자적 증가",
    "starterCode": "import java.util.concurrent.atomic.AtomicInteger;\npublic class IdGen {\n    private final AtomicInteger seq = new AtomicInteger(0);\n    public int nextId() {\n        return seq.___();\n    }\n}\n",
    "solutionCode": "import java.util.concurrent.atomic.AtomicInteger;\npublic class IdGen {\n    private final AtomicInteger seq = new AtomicInteger(0);\n    public int nextId() {\n        return seq.incrementAndGet();\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "AtomicInteger",
          "label": "AtomicInteger"
        }
      ],
      "javaChecks": [
        {
          "pattern": "seq.incrementAndGet()",
          "description": "원자적 증가"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "AtomicInteger · incrementAndGet 접근 순서",
        "body": "1 증가시킨 뒤 새 값을 원자적으로 반환하는 메서드는 incrementAndGet()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `incrementAndGet` 입니다.",
        "codeExample": "incrementAndGet"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `incrementAndGet` 를 적용해 보세요.",
        "codeExample": "incrementAndGet"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.concurrent.atomic.AtomicInteger;\npublic class IdGen {\n    private final AtomicInteger seq = new AtomicInteger(0);\n    public int nextId() {\n        return seq.incrementAndGet();\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4D — AtomicInteger · incrementAndGet",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: synchronized 임계 구역",
      "story": "원자적 카운터 (AtomicInteger)의 변형 실습입니다.",
      "goal": "public synchronized void deposit(int amt) 메서드를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "synchronized 동기화",
      "starterCode": "class Bank { private int bal; public ___ void deposit(int amt) { bal += amt; } }\n",
      "solutionCode": "class Bank { private int bal; public synchronized void deposit(int amt) { bal += amt; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "public synchronized void deposit",
            "description": "synchronized 동기화"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-19",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-conc",
    "sectionTitle": "리소스 관리(try-with-resources) · 동시성 (ConcurrentHashMap · Atomic · CompletableFuture)",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "비동기 파이프라인 (CompletableFuture)",
    "conceptTag": "CompletableFuture · thenApply",
    "story": "외부 API나 DB 호출을 논블로킹으로 체이닝하는 Java 비동기 표준 CompletableFuture입니다.",
    "goal": "CompletableFuture.supplyAsync(() -> \"pyrpg\").thenApply(String::toUpperCase)를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "thenApply 비동기 변환",
    "starterCode": "import java.util.concurrent.CompletableFuture;\npublic class AsyncJob {\n    public static CompletableFuture<String> fetchUpper() {\n        return CompletableFuture.supplyAsync(() -> \"pyrpg\")\n            .___(String::toUpperCase);\n    }\n}\n",
    "solutionCode": "import java.util.concurrent.CompletableFuture;\npublic class AsyncJob {\n    public static CompletableFuture<String> fetchUpper() {\n        return CompletableFuture.supplyAsync(() -> \"pyrpg\")\n            .thenApply(String::toUpperCase);\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "CompletableFuture.supplyAsync",
          "label": "supplyAsync"
        }
      ],
      "javaChecks": [
        {
          "pattern": ".thenApply(String::toUpperCase)",
          "description": "thenApply 비동기 변환"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "CompletableFuture · thenApply 접근 순서",
        "body": "이전 비동기 결과를 변환해 다음 단계로 넘기는 메서드는 .thenApply()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `thenApply` 입니다.",
        "codeExample": "thenApply"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `thenApply` 를 적용해 보세요.",
        "codeExample": "thenApply"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.concurrent.CompletableFuture;\npublic class AsyncJob {\n    public static CompletableFuture<String> fetchUpper() {\n        return CompletableFuture.supplyAsync(() -> \"pyrpg\")\n            .thenApply(String::toUpperCase);\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4D — CompletableFuture · thenApply",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 비동기 예외 폴백 (.exceptionally)",
      "story": "비동기 파이프라인 (CompletableFuture)의 변형 실습입니다.",
      "goal": ".exceptionally(ex -> \"FALLBACK\")을 연결하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "exceptionally 폴백",
      "starterCode": "import java.util.concurrent.CompletableFuture; class M { CompletableFuture<String> safe(CompletableFuture<String> f){ return f.___(e -> \"FALLBACK\"); } }\n",
      "solutionCode": "import java.util.concurrent.CompletableFuture; class M { CompletableFuture<String> safe(CompletableFuture<String> f){ return f.exceptionally(e -> \"FALLBACK\"); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": ".exceptionally(",
            "description": "exceptionally 폴백"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-20",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-conc",
    "sectionTitle": "리소스 관리(try-with-resources) · 동시성 (ConcurrentHashMap · Atomic · CompletableFuture)",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "JV4D 보스: 동시성 안전 LRU/캐시 래퍼 (ReentrantReadWriteLock)",
    "conceptTag": "ReadWriteLock · try-finally unlock",
    "story": "동시성 보스! 읽기는 동시에 허용하고 쓰기만 배타적으로 잠그는 ReadWriteLock은 반드시 finally에서 unlock해야 합니다.",
    "goal": "lock.writeLock().lock() 후 try-finally 블록에서 lock.writeLock().unlock();을 보장하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "finally unlock 보장",
    "starterCode": "import java.util.concurrent.locks.*;\npublic class SafeBox {\n    private final ReadWriteLock lock = new ReentrantReadWriteLock();\n    private int val;\n    public void set(int next) {\n        lock.writeLock().lock();\n        try { val = next; } ___ { lock.writeLock().unlock(); }\n    }\n}\n",
    "solutionCode": "import java.util.concurrent.locks.*;\npublic class SafeBox {\n    private final ReadWriteLock lock = new ReentrantReadWriteLock();\n    private int val;\n    public void set(int next) {\n        lock.writeLock().lock();\n        try { val = next; } finally { lock.writeLock().unlock(); }\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "ReentrantReadWriteLock",
          "label": "ReentrantReadWriteLock"
        }
      ],
      "javaChecks": [
        {
          "pattern": "finally { lock.writeLock().unlock(); }",
          "description": "finally unlock 보장"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "ReadWriteLock · try-finally unlock 접근 순서",
        "body": "예외가 발생해도 락 해제를 보장하는 키워드는 finally입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `finally` 입니다.",
        "codeExample": "finally"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `finally` 를 적용해 보세요.",
        "codeExample": "finally"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.concurrent.locks.*;\npublic class SafeBox {\n    private final ReadWriteLock lock = new ReentrantReadWriteLock();\n    private int val;\n    public void set(int next) {\n        lock.writeLock().lock();\n        try { val = next; } finally { lock.writeLock().unlock(); }\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4D — ReadWriteLock · try-finally unlock",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: ExecutorService 작업 제출",
      "story": "JV4D 보스: 동시성 안전 LRU/캐시 래퍼 (ReentrantReadWriteLock)의 변형 실습입니다.",
      "goal": "executor.submit(() -> System.out.println(\"RUN\"))을 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "ExecutorService.submit",
      "starterCode": "import java.util.concurrent.*; class M { void run(ExecutorService ex){ ex.___(() -> System.out.println(\"RUN\")); } }\n",
      "solutionCode": "import java.util.concurrent.*; class M { void run(ExecutorService ex){ ex.submit(() -> System.out.println(\"RUN\")); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "ex.submit(",
            "description": "ExecutorService.submit"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "JV4D 클래스 수호자",
      "title": "Java JV4D 보스",
      "maxHp": 190,
      "introLine": "ReadWriteLock · try-finally unlock 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "JV4-21",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-boss",
    "sectionTitle": "모던 Java 17+ (sealed · switch 표현식 · Comparable) & 고급 최종 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "봉인 클래스 계층 (sealed interface ... permits)",
    "conceptTag": "Java 17 sealed · permits",
    "story": "허용된 하위 타입만 구현할 수 있도록 제한해 도메인 모델을 안전하게 닫아두는 Java 17 sealed 타입입니다.",
    "goal": "sealed interface Result permits Success, Failure와 두 record 구현체를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "record 구현체",
    "starterCode": "___ interface Result permits Success, Failure {}\nrecord Success(int value) implements Result {}\nrecord Failure(String error) implements Result {}\n",
    "solutionCode": "sealed interface Result permits Success, Failure {}\nrecord Success(int value) implements Result {}\nrecord Failure(String error) implements Result {}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "sealed interface Result permits",
          "label": "sealed permits 선언"
        }
      ],
      "javaChecks": [
        {
          "pattern": "record Success(int value) implements Result",
          "description": "record 구현체"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Java 17 sealed · permits 접근 순서",
        "body": "허용된 하위 클래스만 제한하는 Java 17+ 키워드는 sealed입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `sealed` 입니다.",
        "codeExample": "sealed"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `sealed` 를 적용해 보세요.",
        "codeExample": "sealed"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "sealed interface Result permits Success, Failure {}\nrecord Success(int value) implements Result {}\nrecord Failure(String error) implements Result {}"
      }
    ],
    "sourceRef": "Java JV4E — Java 17 sealed · permits",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: switch 표현식 값 반환 (Java 14+)",
      "story": "봉인 클래스 계층 (sealed interface ... permits)의 변형 실습입니다.",
      "goal": "return switch (grade) { case \"S\" -> 100; default -> 50; };를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "switch 표현식",
      "starterCode": "class M { int pts(String g) { return ___ (g) { case \"S\" -> 100; default -> 50; }; } }\n",
      "solutionCode": "class M { int pts(String g) { return switch (g) { case \"S\" -> 100; default -> 50; }; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "return switch (g)",
            "description": "switch 표현식"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-22",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-boss",
    "sectionTitle": "모던 Java 17+ (sealed · switch 표현식 · Comparable) & 고급 최종 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "불변 도메인 Aggregate (List.copyOf + Optional + 상태 전이)",
    "conceptTag": "Immutable Aggregate · Defensive Copy",
    "story": "도메인 주도 설계(DDD)의 불변 Aggregate! 생성자에서 List.copyOf로 방어적 복사하고, Optional 조회와 원본을 유지한 채 새 불변 인스턴스를 반환하는 withAdded()를 구현합니다.",
    "goal": "Inventory 클래스에서 List.copyOf(items)로 불변 필드를 초기화하고, findByPrefix(Optional)와 새 Inventory를 반환하는 withAdded(String item)을 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "불변 새 인스턴스 반환",
    "starterCode": "import java.util.*;\npublic final class Inventory {\n    private final List<String> items;\n    public Inventory(List<String> items) {\n        this.items = List.___(items);\n    }\n    public Optional<String> findByPrefix(String prefix) {\n        return items.stream().filter(s -> s.startsWith(prefix)).findFirst();\n    }\n    public Inventory withAdded(String item) {\n        List<String> next = new ArrayList<>(items);\n        next.add(item);\n        return new Inventory(next);\n    }\n    public List<String> getItems() { return items; }\n}\n",
    "solutionCode": "import java.util.*;\npublic final class Inventory {\n    private final List<String> items;\n    public Inventory(List<String> items) {\n        this.items = List.copyOf(items);\n    }\n    public Optional<String> findByPrefix(String prefix) {\n        return items.stream().filter(s -> s.startsWith(prefix)).findFirst();\n    }\n    public Inventory withAdded(String item) {\n        List<String> next = new ArrayList<>(items);\n        next.add(item);\n        return new Inventory(next);\n    }\n    public List<String> getItems() { return items; }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "List.copyOf",
          "label": "List.copyOf 방어적 복사"
        },
        {
          "keyword": "Optional<String>",
          "label": "Optional 조회"
        }
      ],
      "javaChecks": [
        {
          "pattern": "return new Inventory(next);",
          "description": "불변 새 인스턴스 반환"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Immutable Aggregate · Defensive Copy 접근 순서",
        "body": "외부 컬렉션 변조를 차단하는 불변 방어적 복사 메서드는 List.copyOf(items)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `copyOf` 입니다.",
        "codeExample": "copyOf"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `copyOf` 를 적용해 보세요.",
        "codeExample": "copyOf"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\npublic final class Inventory {\n    private final List<String> items;\n    public Inventory(List<String> items) {\n        this.items = List.copyOf(items);\n    }\n    public Optional<String> findByPrefix(String prefix) {\n        return items.stream().filter(s -> s.startsWith(prefix)).findFirst();\n    }\n    public Inventory withAdded(String item) {\n        List<String> next = new ArrayList<>(items);\n        next.add(item);\n        return new Inventory(next);\n    }\n    public List<String> getItems() { return items; }\n}"
      }
    ],
    "sourceRef": "Java JV4E — Immutable Aggregate · Defensive Copy",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: Map.copyOf 방어적 설정 객체",
      "story": "불변 도메인 Aggregate (List.copyOf + Optional + 상태 전이)의 변형 실습입니다.",
      "goal": "Map.copyOf(props)로 불변 복사하고 Optional.ofNullable(props.get(key))로 조회하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Map.copyOf 방어적 복사",
      "starterCode": "import java.util.*; class Env { private final Map<String,String> m; Env(Map<String,String> p){ this.m = Map.___(p); } Optional<String> get(String k){ return Optional.ofNullable(m.get(k)); } }\n",
      "solutionCode": "import java.util.*; class Env { private final Map<String,String> m; Env(Map<String,String> p){ this.m = Map.copyOf(p); } Optional<String> get(String k){ return Optional.ofNullable(m.get(k)); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Map.copyOf(p);",
            "description": "Map.copyOf 방어적 복사"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-23",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-boss",
    "sectionTitle": "모던 Java 17+ (sealed · switch 표현식 · Comparable) & 고급 최종 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "다중 Comparator 체이닝 + Stream 부서별 Top-N 랭킹 서비스",
    "conceptTag": "groupingBy · collectingAndThen · thenComparing",
    "story": "실무 랭킹 API! 부서별로 그룹화(groupingBy)하면서 동시에 각 부서 리스트를 점수 내림차순·이름 오름차순(thenComparing)으로 정렬해 상위 topN명만 추출합니다.",
    "goal": "Collectors.groupingBy와 Collectors.collectingAndThen 안에서 Comparator.comparingInt(Member::score).reversed().thenComparing(Member::name)으로 부서별 Top-N 맵을 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (1개 항목)",
    "expectedOutput": "그룹 내 정렬 후 Top-N 추출",
    "starterCode": "import java.util.*;\nimport java.util.stream.Collectors;\nrecord Member(String dept, String name, int score) {}\npublic class RankingService {\n    public static Map<String, List<Member>> topByDept(List<Member> members, int topN) {\n        Comparator<Member> order = Comparator.comparingInt(Member::score).reversed().___(Member::name);\n        return members.stream().collect(Collectors.groupingBy(\n            Member::dept,\n            Collectors.collectingAndThen(Collectors.toList(), list -> list.stream().sorted(order).limit(topN).toList())\n        ));\n    }\n}\n",
    "solutionCode": "import java.util.*;\nimport java.util.stream.Collectors;\nrecord Member(String dept, String name, int score) {}\npublic class RankingService {\n    public static Map<String, List<Member>> topByDept(List<Member> members, int topN) {\n        Comparator<Member> order = Comparator.comparingInt(Member::score).reversed().thenComparing(Member::name);\n        return members.stream().collect(Collectors.groupingBy(\n            Member::dept,\n            Collectors.collectingAndThen(Collectors.toList(), list -> list.stream().sorted(order).limit(topN).toList())\n        ));\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "Collectors.collectingAndThen",
          "label": "collectingAndThen"
        },
        {
          "keyword": ".thenComparing(",
          "label": "thenComparing"
        }
      ],
      "javaChecks": [
        {
          "pattern": "list.stream().sorted(order).limit(topN).toList()",
          "description": "그룹 내 정렬 후 Top-N 추출"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "groupingBy · collectingAndThen · thenComparing 접근 순서",
        "body": "동점일 때 2차 정렬 기준(Member::name)을 연결하는 Comparator 메서드는 .thenComparing()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `thenComparing` 입니다.",
        "codeExample": "thenComparing"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `thenComparing` 를 적용해 보세요.",
        "codeExample": "thenComparing"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\nimport java.util.stream.Collectors;\nrecord Member(String dept, String name, int score) {}\npublic class RankingService {\n    public static Map<String, List<Member>> topByDept(List<Member> members, int topN) {\n        Comparator<Member> order = Comparator.comparingInt(Member::score).reversed().thenComparing(Member::name);\n        return members.stream().collect(Collectors.groupingBy(\n            Member::dept,\n            Collectors.collectingAndThen(Collectors.toList(), list -> list.stream().sorted(order).limit(topN).toList())\n        ));\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4E — groupingBy · collectingAndThen · thenComparing",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: nullsLast 안전한 Comparator 체이닝",
      "story": "다중 Comparator 체이닝 + Stream 부서별 Top-N 랭킹 서비스의 변형 실습입니다.",
      "goal": "Comparator.comparing(Item::tag, Comparator.nullsLast(Comparator.naturalOrder()))를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "null 안전 정렬",
      "starterCode": "import java.util.*; record Item(String tag){} class M { void s(List<Item> l){ l.sort(Comparator.comparing(Item::tag, Comparator.___(Comparator.naturalOrder()))); } }\n",
      "solutionCode": "import java.util.*; record Item(String tag){} class M { void s(List<Item> l){ l.sort(Comparator.comparing(Item::tag, Comparator.nullsLast(Comparator.naturalOrder()))); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "Comparator.nullsLast(",
            "description": "null 안전 정렬"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-24",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-boss",
    "sectionTitle": "모던 Java 17+ (sealed · switch 표현식 · Comparable) & 고급 최종 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "Text Block(\"\"\") + Sealed 패턴 매칭 switch 구조화 JSON 응답 빌더",
    "conceptTag": "Java 21 Pattern Matching switch · Text Block",
    "story": "Java 17~21 모던 백엔드의 결정판! sealed interface 결과 타입을 패턴 매칭 switch로 분기하고 텍스트 블록(\"\"\")과 .formatted()로 구조화된 JSON API 응답을 조립합니다.",
    "goal": "sealed interface ApiResult(Ok/Err)를 switch 패턴 매칭으로 분기해 텍스트 블록 JSON에 .formatted()로 값을 주입하는 toJson(ApiResult res)을 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "레코드 패턴 매칭 switch · 텍스트 블록(\"\"\")",
    "starterCode": "sealed interface ApiResult permits Ok, Err {}\nrecord Ok(String data) implements ApiResult {}\nrecord Err(int code, String msg) implements ApiResult {}\npublic class ApiResponseBuilder {\n    public static String toJson(ApiResult res) {\n        return switch (res) {\n            case Ok(String d) -> \"\"\"\n                {\"ok\": true, \"data\": \"%s\"}\n                \"\"\".___(d);\n            case Err(int c, String m) -> \"\"\"\n                {\"ok\": false, \"code\": %d, \"error\": \"%s\"}\n                \"\"\".formatted(c, m);\n        };\n    }\n}\n",
    "solutionCode": "sealed interface ApiResult permits Ok, Err {}\nrecord Ok(String data) implements ApiResult {}\nrecord Err(int code, String msg) implements ApiResult {}\npublic class ApiResponseBuilder {\n    public static String toJson(ApiResult res) {\n        return switch (res) {\n            case Ok(String d) -> \"\"\"\n                {\"ok\": true, \"data\": \"%s\"}\n                \"\"\".formatted(d);\n            case Err(int c, String m) -> \"\"\"\n                {\"ok\": false, \"code\": %d, \"error\": \"%s\"}\n                \"\"\".formatted(c, m);\n        };\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "sealed interface ApiResult permits",
          "label": "sealed 계층"
        },
        {
          "keyword": ".formatted(",
          "label": "Text Block .formatted()"
        }
      ],
      "javaChecks": [
        {
          "pattern": "case Ok(String d) ->",
          "description": "레코드 패턴 매칭 switch"
        },
        {
          "pattern": "\"\"\"",
          "description": "텍스트 블록(\"\"\")"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Java 21 Pattern Matching switch · Text Block 접근 순서",
        "body": "Java 15+ 텍스트 블록에 서식 값을 안전하게 바인딩하는 인스턴스 메서드는 .formatted()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `formatted` 입니다.",
        "codeExample": "formatted"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `formatted` 를 적용해 보세요.",
        "codeExample": "formatted"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "sealed interface ApiResult permits Ok, Err {}\nrecord Ok(String data) implements ApiResult {}\nrecord Err(int code, String msg) implements ApiResult {}\npublic class ApiResponseBuilder {\n    public static String toJson(ApiResult res) {\n        return switch (res) {\n            case Ok(String d) -> \"\"\"\n                {\"ok\": true, \"data\": \"%s\"}\n                \"\"\".formatted(d);\n            case Err(int c, String m) -> \"\"\"\n                {\"ok\": false, \"code\": %d, \"error\": \"%s\"}\n                \"\"\".formatted(c, m);\n        };\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4E — Java 21 Pattern Matching switch · Text Block",
    "verified": true,
    "baseXp": 85,
    "baseCoins": 80,
    "variant": {
      "titleSuffix": "변형: 패턴 매칭 instanceof + Text Block",
      "story": "Text Block(\"\"\") + Sealed 패턴 매칭 switch 구조화 JSON 응답 빌더의 변형 실습입니다.",
      "goal": "if (obj instanceof String s) 패턴 변수와 텍스트 블록을 결합하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "패턴 매칭 instanceof",
      "starterCode": "class M { String wrap(Object obj) { if (obj ___ String s) { return \"\"\"\n{\"text\":\"%s\"}\n\"\"\".formatted(s); } return \"{}\"; } }\n",
      "solutionCode": "class M { String wrap(Object obj) { if (obj instanceof String s) { return \"\"\"\n{\"text\":\"%s\"}\n\"\"\".formatted(s); } return \"{}\"; } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": "obj instanceof String s",
            "description": "패턴 매칭 instanceof"
          }
        ]
      }
    }
  },
  {
    "id": "JV4-25",
    "version": "5.1.0",
    "subject": "java",
    "stage": 4,
    "sectionId": "java-4-boss",
    "sectionTitle": "모던 Java 17+ (sealed · switch 표현식 · Comparable) & 고급 최종 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "Java 고급 최종 보스: Spring 스타일 계층 아키텍처 (Repository · Service · Record DTO)",
    "conceptTag": "DIP 의존성 주입 · Stream · Optional 총결산",
    "story": "Java 100문제 최종 보스! 인터페이스로 추상화된 Repository를 생성자 주입받고, Optional·Stream·Record DTO·커스텀 예외로 클린 백엔드 서비스를 완성하세요!",
    "goal": "QuestRepo 인터페이스, QuestDto record, QuestService(생성자 주입)에서 완료 퀘스트만 XP 내림차순으로 정렬해 DTO 리스트를 반환하는 getClearedDtos()를 완성하세요.",
    "providedData": "Java 문법·괄호·주석 제거·핵심 구조 자동 검증 (2개 항목)",
    "expectedOutput": "완료 필터링 · 엔티티 -> DTO 매핑",
    "starterCode": "import java.util.*;\nrecord QuestEntity(String id, int xp, boolean cleared) {}\nrecord QuestDto(String id, int xp) {}\ninterface QuestRepo { List<QuestEntity> findAll(); }\npublic class QuestService {\n    private final QuestRepo repo;\n    public QuestService(QuestRepo repo) { this.repo = repo; }\n    public List<QuestDto> getClearedDtos() {\n        return repo.findAll().stream()\n            .filter(QuestEntity::cleared)\n            .sorted(Comparator.comparingInt(QuestEntity::xp).reversed())\n            .map(q -> new ___(q.id(), q.xp()))\n            .toList();\n    }\n}\n",
    "solutionCode": "import java.util.*;\nrecord QuestEntity(String id, int xp, boolean cleared) {}\nrecord QuestDto(String id, int xp) {}\ninterface QuestRepo { List<QuestEntity> findAll(); }\npublic class QuestService {\n    private final QuestRepo repo;\n    public QuestService(QuestRepo repo) { this.repo = repo; }\n    public List<QuestDto> getClearedDtos() {\n        return repo.findAll().stream()\n            .filter(QuestEntity::cleared)\n            .sorted(Comparator.comparingInt(QuestEntity::xp).reversed())\n            .map(q -> new QuestDto(q.id(), q.xp()))\n            .toList();\n    }\n}",
    "grading": {
      "mode": "java_code",
      "requiredKeywords": [
        {
          "keyword": "interface QuestRepo",
          "label": "Repository 추상화"
        },
        {
          "keyword": "private final QuestRepo repo;",
          "label": "생성자 의존성 주입"
        },
        {
          "keyword": "record QuestDto",
          "label": "불변 Record DTO"
        }
      ],
      "javaChecks": [
        {
          "pattern": "QuestEntity::cleared",
          "description": "완료 필터링"
        },
        {
          "pattern": "new QuestDto(q.id(), q.xp())",
          "description": "엔티티 -> DTO 매핑"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "DIP 의존성 주입 · Stream · Optional 총결산 접근 순서",
        "body": "엔티티를 불변 응답 DTO인 new QuestDto(q.id(), q.xp())로 변환합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `QuestDto` 입니다.",
        "codeExample": "QuestDto"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `QuestDto` 를 적용해 보세요.",
        "codeExample": "QuestDto"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import java.util.*;\nrecord QuestEntity(String id, int xp, boolean cleared) {}\nrecord QuestDto(String id, int xp) {}\ninterface QuestRepo { List<QuestEntity> findAll(); }\npublic class QuestService {\n    private final QuestRepo repo;\n    public QuestService(QuestRepo repo) { this.repo = repo; }\n    public List<QuestDto> getClearedDtos() {\n        return repo.findAll().stream()\n            .filter(QuestEntity::cleared)\n            .sorted(Comparator.comparingInt(QuestEntity::xp).reversed())\n            .map(q -> new QuestDto(q.id(), q.xp()))\n            .toList();\n    }\n}"
      }
    ],
    "sourceRef": "Java JV4E — DIP 의존성 주입 · Stream · Optional 총결산",
    "verified": true,
    "baseXp": 220,
    "baseCoins": 220,
    "variant": {
      "titleSuffix": "변형: Optional 단건 조회 Service",
      "story": "Java 고급 최종 보스: Spring 스타일 계층 아키텍처 (Repository · Service · Record DTO)의 변형 실습입니다.",
      "goal": "repo.findById(id).map(q -> new QuestDto(q.id(), q.xp())).orElseThrow()를 작성하세요.",
      "providedData": "Java 검증 1개",
      "expectedOutput": "Optional orElseThrow",
      "starterCode": "import java.util.Optional; record E(String id,int xp){} record D(String id,int xp){} interface R{Optional<E> findById(String id);} class S{R r; D get(String id){ return r.findById(id).map(q->new D(q.id(),q.xp())).___(); } }\n",
      "solutionCode": "import java.util.Optional; record E(String id,int xp){} record D(String id,int xp){} interface R{Optional<E> findById(String id);} class S{R r; D get(String id){ return r.findById(id).map(q->new D(q.id(),q.xp())).orElseThrow(); } }",
      "grading": {
        "mode": "java_code",
        "javaChecks": [
          {
            "pattern": ".orElseThrow();",
            "description": "Optional orElseThrow"
          }
        ]
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "Java 4스테이지 최종 보스",
      "title": "Java 4스테이지 최종 보스",
      "maxHp": 320,
      "introLine": "DIP 의존성 주입 · Stream · Optional 총결산 설계로 JVM 검증을 통과해 보아라!",
      "defeatLine": "탄탄한 객체지향 아키텍처로구나!",
      "dropItemIds": []
    }
  }
];
