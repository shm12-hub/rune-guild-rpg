import { QuestDefinition } from '../types/rpg';

export const PYTHON_LIB_QUESTS: QuestDefinition[] = [
  {
    "id": "D1-1",
    "version": "5.0.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-base",
    "sectionTitle": "NumPy 배열 생성 · 속성 · 벡터 연산",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "NumPy 배열 생성과 벡터 스칼라 곱",
    "conceptTag": "np.array · 브로드캐스팅",
    "story": "리스트와 달리 NumPy 배열은 반복문 없이 모든 원소에 한 번에 연산을 적용할 수 있습니다.",
    "goal": "숫자 리스트 values를 np.array로 변환한 뒤 factor를 곱해 파이썬 리스트로 반환하는 scale_array(values, factor)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: scale_array(...) · 입력 예시: [[1, 2, 3], 10]",
    "expectedOutput": "scale_array([1, 2, 3], 10) == [10, 20, 30]",
    "starterCode": "import numpy as np\n\ndef scale_array(values, factor):\n    arr = np.array(values)\n    return (___).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef scale_array(values, factor):\n    arr = np.array(values)\n    return (arr * factor).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "scale_array",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3
            ],
            10
          ],
          "expected": [
            10,
            20,
            30
          ],
          "description": "10배 스칼라 곱"
        },
        {
          "args": [
            [
              4,
              0,
              -2
            ],
            3
          ],
          "expected": [
            12,
            0,
            -6
          ],
          "description": "음수 포함"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.array · 브로드캐스팅 접근 순서",
        "body": "arr * factor로 전체 원소에 factor를 곱하고 .tolist()로 반환합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `arr * factor` 입니다.",
        "codeExample": "arr * factor"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `arr * factor` 를 적용해 보세요.",
        "codeExample": "arr * factor"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef scale_array(values, factor):\n    arr = np.array(values)\n    return (arr * factor).tolist()"
      }
    ],
    "sourceRef": "Python Lib D1A — np.array · 브로드캐스팅",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 배열 오프셋 더하기",
      "story": "NumPy 배열 생성과 벡터 스칼라 곱의 변형 연습 문제입니다.",
      "goal": "모든 원소에 bonus를 더해 리스트로 반환하는 add_offset(values, bonus)를 작성하세요.",
      "providedData": "함수: add_offset(...) · 입력 예시: [[10, 20, 30], 5]",
      "expectedOutput": "add_offset([10, 20, 30], 5) == [15, 25, 35]",
      "starterCode": "import numpy as np\n\ndef add_offset(values, bonus):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef add_offset(values, bonus):\n    return (np.array(values) + bonus).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "add_offset",
        "testCases": [
          {
            "args": [
              [
                10,
                20,
                30
              ],
              5
            ],
            "expected": [
              15,
              25,
              35
            ],
            "description": "+5 오프셋"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-2",
    "version": "5.0.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-base",
    "sectionTitle": "NumPy 배열 생성 · 속성 · 벡터 연산",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "연속 수열 생성 (np.arange)",
    "conceptTag": "np.arange",
    "story": "실험 구간 좌표를 빠르게 만들기 위해 np.arange로 일정 간격 수열을 생성합니다.",
    "goal": "start 이상 stop 미만, 간격 step인 NumPy 수열을 파이썬 리스트로 반환하는 make_range(start, stop, step)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: make_range(...) · 입력 예시: [0, 10, 2]",
    "expectedOutput": "make_range(0, 10, 2) == [0, 2, 4, 6, 8]",
    "starterCode": "import numpy as np\n\ndef make_range(start, stop, step):\n    return ___.tolist()\n",
    "solutionCode": "import numpy as np\n\ndef make_range(start, stop, step):\n    return np.arange(start, stop, step).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "make_range",
      "testCases": [
        {
          "args": [
            0,
            10,
            2
          ],
          "expected": [
            0,
            2,
            4,
            6,
            8
          ],
          "description": "0~8 짝수"
        },
        {
          "args": [
            5,
            15,
            5
          ],
          "expected": [
            5,
            10
          ],
          "description": "5간격"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.arange 접근 순서",
        "body": "np.arange(start, stop, step)를 호출한 뒤 .tolist()를 붙입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `np.arange(start, stop, step)` 입니다.",
        "codeExample": "np.arange(start, stop, step)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `np.arange(start, stop, step)` 를 적용해 보세요.",
        "codeExample": "np.arange(start, stop, step)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef make_range(start, stop, step):\n    return np.arange(start, stop, step).tolist()"
      }
    ],
    "sourceRef": "Python Lib D1A — np.arange",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 0 채우기 배열 길이 반환",
      "story": "연속 수열 생성 (np.arange)의 변형 연습 문제입니다.",
      "goal": "n개의 0으로 이루어진 정수 배열 리스트를 반환하는 zero_list(n)을 작성하세요.",
      "providedData": "함수: zero_list(...) · 입력 예시: [4]",
      "expectedOutput": "zero_list(4) == [0, 0, 0, 0]",
      "starterCode": "import numpy as np\n\ndef zero_list(n):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef zero_list(n):\n    return np.zeros(n, dtype=int).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "zero_list",
        "testCases": [
          {
            "args": [
              4
            ],
            "expected": [
              0,
              0,
              0,
              0
            ],
            "description": "길이 4 영벡터"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-3",
    "version": "5.0.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-base",
    "sectionTitle": "NumPy 배열 생성 · 속성 · 벡터 연산",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "배열 모양(shape)과 원소 개수(size)",
    "conceptTag": "shape · ndim · size",
    "story": "2차원 행렬 데이터의 행/열 크기와 전체 원소 개수를 확인하는 것은 모든 데이터 분석의 첫 단계입니다.",
    "goal": "2차원 리스트 matrix를 np.array로 변환해 [행, 열, 전체원소수] 리스트를 반환하는 matrix_info(matrix)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: matrix_info(...) · 입력 예시: [[[1, 2, 3], [4, 5, 6]]]",
    "expectedOutput": "matrix_info([[1, 2, 3], [4, 5, 6]]) == [2, 3, 6]",
    "starterCode": "import numpy as np\n\ndef matrix_info(matrix):\n    arr = np.array(matrix)\n    return [arr.shape[0], arr.shape[1], int(___)]\n",
    "solutionCode": "import numpy as np\n\ndef matrix_info(matrix):\n    arr = np.array(matrix)\n    return [arr.shape[0], arr.shape[1], int(arr.size)]",
    "grading": {
      "mode": "function",
      "functionName": "matrix_info",
      "testCases": [
        {
          "args": [
            [
              [
                1,
                2,
                3
              ],
              [
                4,
                5,
                6
              ]
            ]
          ],
          "expected": [
            2,
            3,
            6
          ],
          "description": "2x3 행렬"
        },
        {
          "args": [
            [
              [
                1,
                2
              ],
              [
                3,
                4
              ],
              [
                5,
                6
              ]
            ]
          ],
          "expected": [
            3,
            2,
            6
          ],
          "description": "3x2 행렬"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "shape · ndim · size 접근 순서",
        "body": "배열의 전체 원소 개수는 arr.size 속성으로 구합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `arr.size` 입니다.",
        "codeExample": "arr.size"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `arr.size` 를 적용해 보세요.",
        "codeExample": "arr.size"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef matrix_info(matrix):\n    arr = np.array(matrix)\n    return [arr.shape[0], arr.shape[1], int(arr.size)]"
      }
    ],
    "sourceRef": "Python Lib D1A — shape · ndim · size",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 차원 수(ndim) 구하기",
      "story": "배열 모양(shape)과 원소 개수(size)의 변형 연습 문제입니다.",
      "goal": "배열의 차원 수(arr.ndim)를 정수로 반환하는 get_ndim(data)를 작성하세요.",
      "providedData": "함수: get_ndim(...) · 입력 예시: [[[1, 2], [3, 4]]]",
      "expectedOutput": "get_ndim([[1, 2], [3, 4]]) == 2",
      "starterCode": "import numpy as np\n\ndef get_ndim(data):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef get_ndim(data):\n    return int(np.array(data).ndim)",
      "grading": {
        "mode": "function",
        "functionName": "get_ndim",
        "testCases": [
          {
            "args": [
              [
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
            "description": "2차원 배열"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-4",
    "version": "5.0.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-base",
    "sectionTitle": "NumPy 배열 생성 · 속성 · 벡터 연산",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "두 벡터의 원소별 합과 내적(np.dot)",
    "conceptTag": "벡터 덧셈 · np.dot",
    "story": "특성 벡터와 가중치 벡터의 내적(dot product)은 선형 회귀와 신경망 계산의 핵심입니다.",
    "goal": "두 숫자 리스트 a, b의 내적 결과를 정수로 반환하는 dot_product(a, b)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: dot_product(...) · 입력 예시: [[1, 2, 3], [4, 5, 6]]",
    "expectedOutput": "dot_product([1, 2, 3], [4, 5, 6]) == 32",
    "starterCode": "import numpy as np\n\ndef dot_product(a, b):\n    return int(___)\n",
    "solutionCode": "import numpy as np\n\ndef dot_product(a, b):\n    return int(np.dot(np.array(a), np.array(b)))",
    "grading": {
      "mode": "function",
      "functionName": "dot_product",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3
            ],
            [
              4,
              5,
              6
            ]
          ],
          "expected": 32,
          "description": "1*4+2*5+3*6=32"
        },
        {
          "args": [
            [
              2,
              0,
              -1
            ],
            [
              3,
              5,
              4
            ]
          ],
          "expected": 2,
          "description": "2*3+0-4=2"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "벡터 덧셈 · np.dot 접근 순서",
        "body": "np.dot(np.array(a), np.array(b))로 두 벡터의 내적을 구합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `np.dot(np.array(a), np.array(b))` 입니다.",
        "codeExample": "np.dot(np.array(a), np.array(b))"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `np.dot(np.array(a), np.array(b))` 를 적용해 보세요.",
        "codeExample": "np.dot(np.array(a), np.array(b))"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef dot_product(a, b):\n    return int(np.dot(np.array(a), np.array(b)))"
      }
    ],
    "sourceRef": "Python Lib D1A — 벡터 덧셈 · np.dot",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 원소별 곱셈 리스트",
      "story": "두 벡터의 원소별 합과 내적(np.dot)의 변형 연습 문제입니다.",
      "goal": "두 리스트의 같은 위치 원소끼리 곱한 리스트를 반환하는 elem_mul(a, b)를 작성하세요.",
      "providedData": "함수: elem_mul(...) · 입력 예시: [[2, 3, 4], [5, 6, 7]]",
      "expectedOutput": "elem_mul([2, 3, 4], [5, 6, 7]) == [10, 18, 28]",
      "starterCode": "import numpy as np\n\ndef elem_mul(a, b):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef elem_mul(a, b):\n    return (np.array(a) * np.array(b)).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "elem_mul",
        "testCases": [
          {
            "args": [
              [
                2,
                3,
                4
              ],
              [
                5,
                6,
                7
              ]
            ],
            "expected": [
              10,
              18,
              28
            ],
            "description": "원소별 곱"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-5",
    "version": "5.0.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-base",
    "sectionTitle": "NumPy 배열 생성 · 속성 · 벡터 연산",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "D1A 보스: NumPy 기본 통계 리포트",
    "conceptTag": "mean · std · min · max",
    "story": "NumPy 기초 구간의 수호자가 실험 측정값의 요약 통계를 요구합니다!",
    "goal": "숫자 리스트 values의 평균(소수 2자리), 최솟값, 최댓값을 딕셔너리 {'mean': ..., 'min': ..., 'max': ...}로 반환하는 basic_stats(values)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: basic_stats(...) · 입력 예시: [[10, 20, 30, 40]]",
    "expectedOutput": "basic_stats([10, 20, 30, 40]) == {\"mean\": 25.0, \"min\": 10.0, \"max\": 40.0}",
    "starterCode": "import numpy as np\n\ndef basic_stats(values):\n    arr = np.array(values, dtype=float)\n    return {\n        'mean': round(float(___), 2),\n        'min': float(arr.min()),\n        'max': float(arr.max()),\n    }\n",
    "solutionCode": "import numpy as np\n\ndef basic_stats(values):\n    arr = np.array(values, dtype=float)\n    return {\n        'mean': round(float(arr.mean()), 2),\n        'min': float(arr.min()),\n        'max': float(arr.max()),\n    }",
    "grading": {
      "mode": "function",
      "functionName": "basic_stats",
      "testCases": [
        {
          "args": [
            [
              10,
              20,
              30,
              40
            ]
          ],
          "expected": {
            "mean": 25.0,
            "min": 10.0,
            "max": 40.0
          },
          "description": "평균 25.0"
        },
        {
          "args": [
            [
              2,
              5,
              8
            ]
          ],
          "expected": {
            "mean": 5.0,
            "min": 2.0,
            "max": 8.0
          },
          "description": "평균 5.0"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "mean · std · min · max 접근 순서",
        "body": "arr.mean(), arr.min(), arr.max()로 기본 통계를 계산합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `arr.mean()` 입니다.",
        "codeExample": "arr.mean()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `arr.mean()` 를 적용해 보세요.",
        "codeExample": "arr.mean()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef basic_stats(values):\n    arr = np.array(values, dtype=float)\n    return {\n        'mean': round(float(arr.mean()), 2),\n        'min': float(arr.min()),\n        'max': float(arr.max()),\n    }"
      }
    ],
    "sourceRef": "Python Lib D1A — mean · std · min · max",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 90,
    "variant": {
      "titleSuffix": "변형: 중앙값과 합계",
      "story": "D1A 보스: NumPy 기본 통계 리포트의 변형 연습 문제입니다.",
      "goal": "{'median': ..., 'sum': ...}을 반환하는 med_sum(values)를 작성하세요.",
      "providedData": "함수: med_sum(...) · 입력 예시: [[1, 3, 9]]",
      "expectedOutput": "med_sum([1, 3, 9]) == {\"median\": 3.0, \"sum\": 13.0}",
      "starterCode": "import numpy as np\n\ndef med_sum(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef med_sum(values):\n    arr = np.array(values, dtype=float)\n    return {'median': float(np.median(arr)), 'sum': float(arr.sum())}",
      "grading": {
        "mode": "function",
        "functionName": "med_sum",
        "testCases": [
          {
            "args": [
              [
                1,
                3,
                9
              ]
            ],
            "expected": {
              "median": 3.0,
              "sum": 13.0
            },
            "description": "중앙값 3, 합 13"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "D1A 데이터 수호자",
      "title": "Python Lib D1A 보스",
      "maxHp": 180,
      "introLine": "mean · std · min · max 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D1-6",
    "version": "5.0.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-idx",
    "sectionTitle": "NumPy 마스킹 · 축(axis) 집계 · 형태 변환",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "불리언 마스킹으로 기준 이상 추출",
    "conceptTag": "Boolean Indexing",
    "story": "조건식을 배열 대괄호 안에 넣으면 조건을 만족하는 값만 초고속으로 걸러낼 수 있습니다.",
    "goal": "숫자 리스트 values에서 threshold 이상인 값만 골라 리스트로 반환하는 filter_ge(values, threshold)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: filter_ge(...) · 입력 예시: [[50, 80, 65, 95, 40], 70]",
    "expectedOutput": "filter_ge([50, 80, 65, 95, 40], 70) == [80, 95]",
    "starterCode": "import numpy as np\n\ndef filter_ge(values, threshold):\n    arr = np.array(values)\n    return arr[___].tolist()\n",
    "solutionCode": "import numpy as np\n\ndef filter_ge(values, threshold):\n    arr = np.array(values)\n    return arr[arr >= threshold].tolist()",
    "grading": {
      "mode": "function",
      "functionName": "filter_ge",
      "testCases": [
        {
          "args": [
            [
              50,
              80,
              65,
              95,
              40
            ],
            70
          ],
          "expected": [
            80,
            95
          ],
          "description": "70 이상만 추출"
        },
        {
          "args": [
            [
              10,
              20
            ],
            30
          ],
          "expected": [],
          "description": "해당 없음"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Boolean Indexing 접근 순서",
        "body": "arr[arr >= threshold] 불리언 마스크를 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `arr >= threshold` 입니다.",
        "codeExample": "arr >= threshold"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `arr >= threshold` 를 적용해 보세요.",
        "codeExample": "arr >= threshold"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef filter_ge(values, threshold):\n    arr = np.array(values)\n    return arr[arr >= threshold].tolist()"
      }
    ],
    "sourceRef": "Python Lib D1B — Boolean Indexing",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 짝수만 추출",
      "story": "불리언 마스킹으로 기준 이상 추출의 변형 연습 문제입니다.",
      "goal": "배열에서 짝수만 추출해 리스트로 반환하는 filter_even(values)를 작성하세요.",
      "providedData": "함수: filter_even(...) · 입력 예시: [[1, 2, 3, 4, 5, 6]]",
      "expectedOutput": "filter_even([1, 2, 3, 4, 5, 6]) == [2, 4, 6]",
      "starterCode": "import numpy as np\n\ndef filter_even(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef filter_even(values):\n    arr = np.array(values)\n    return arr[arr % 2 == 0].tolist()",
      "grading": {
        "mode": "function",
        "functionName": "filter_even",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                3,
                4,
                5,
                6
              ]
            ],
            "expected": [
              2,
              4,
              6
            ],
            "description": "짝수 마스크"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-7",
    "version": "5.0.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-idx",
    "sectionTitle": "NumPy 마스킹 · 축(axis) 집계 · 형태 변환",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "조건 치환 (np.where)",
    "conceptTag": "np.where",
    "story": "점수 배열을 합격('PASS') / 불합격('FAIL') 라벨로 한 번에 변환해 봅니다.",
    "goal": "점수 리스트 scores에서 cut 이상이면 'PASS', 미만이면 'FAIL'로 변환한 리스트를 반환하는 label_pass(scores, cut)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: label_pass(...) · 입력 예시: [[55, 70, 85], 70]",
    "expectedOutput": "label_pass([55, 70, 85], 70) == [\"FAIL\", \"PASS\", \"PASS\"]",
    "starterCode": "import numpy as np\n\ndef label_pass(scores, cut):\n    arr = np.array(scores)\n    return np.where(___, 'PASS', 'FAIL').tolist()\n",
    "solutionCode": "import numpy as np\n\ndef label_pass(scores, cut):\n    arr = np.array(scores)\n    return np.where(arr >= cut, 'PASS', 'FAIL').tolist()",
    "grading": {
      "mode": "function",
      "functionName": "label_pass",
      "testCases": [
        {
          "args": [
            [
              55,
              70,
              85
            ],
            70
          ],
          "expected": [
            "FAIL",
            "PASS",
            "PASS"
          ],
          "description": "70점 기준"
        },
        {
          "args": [
            [
              90,
              40
            ],
            60
          ],
          "expected": [
            "PASS",
            "FAIL"
          ],
          "description": "60점 기준"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.where 접근 순서",
        "body": "np.where(조건, 참일때값, 거짓일때값)을 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `arr >= cut` 입니다.",
        "codeExample": "arr >= cut"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `arr >= cut` 를 적용해 보세요.",
        "codeExample": "arr >= cut"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef label_pass(scores, cut):\n    arr = np.array(scores)\n    return np.where(arr >= cut, 'PASS', 'FAIL').tolist()"
      }
    ],
    "sourceRef": "Python Lib D1B — np.where",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 음수 0으로 클리핑",
      "story": "조건 치환 (np.where)의 변형 연습 문제입니다.",
      "goal": "음수는 0으로 바꾸고 양수는 유지하는 relu_np(values)를 작성하세요.",
      "providedData": "함수: relu_np(...) · 입력 예시: [[-3, 0, 4, -1]]",
      "expectedOutput": "relu_np([-3, 0, 4, -1]) == [0, 0, 4, 0]",
      "starterCode": "import numpy as np\n\ndef relu_np(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef relu_np(values):\n    arr = np.array(values)\n    return np.where(arr < 0, 0, arr).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "relu_np",
        "testCases": [
          {
            "args": [
              [
                -3,
                0,
                4,
                -1
              ]
            ],
            "expected": [
              0,
              0,
              4,
              0
            ],
            "description": "ReLU 변환"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-8",
    "version": "5.0.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-idx",
    "sectionTitle": "NumPy 마스킹 · 축(axis) 집계 · 형태 변환",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "축(axis) 기준 행·열 합계 구하기",
    "conceptTag": "sum(axis=0 / axis=1)",
    "story": "2차원 표에서 axis=0은 세로(열별) 집계, axis=1은 가로(행별) 집계를 의미합니다.",
    "goal": "2차원 숫자 리스트 grid의 각 행(가로) 합계 리스트를 반환하는 row_sums(grid)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: row_sums(...) · 입력 예시: [[[1, 2, 3], [4, 5, 6]]]",
    "expectedOutput": "row_sums([[1, 2, 3], [4, 5, 6]]) == [6, 15]",
    "starterCode": "import numpy as np\n\ndef row_sums(grid):\n    arr = np.array(grid)\n    return arr.sum(___).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef row_sums(grid):\n    arr = np.array(grid)\n    return arr.sum(axis=1).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "row_sums",
      "testCases": [
        {
          "args": [
            [
              [
                1,
                2,
                3
              ],
              [
                4,
                5,
                6
              ]
            ]
          ],
          "expected": [
            6,
            15
          ],
          "description": "행별 합계"
        },
        {
          "args": [
            [
              [
                10,
                5
              ],
              [
                2,
                8
              ],
              [
                1,
                1
              ]
            ]
          ],
          "expected": [
            15,
            10,
            2
          ],
          "description": "3행 합계"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "sum(axis=0 / axis=1) 접근 순서",
        "body": "행(가로) 방향 합계는 axis=1입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `axis=1` 입니다.",
        "codeExample": "axis=1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `axis=1` 를 적용해 보세요.",
        "codeExample": "axis=1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef row_sums(grid):\n    arr = np.array(grid)\n    return arr.sum(axis=1).tolist()"
      }
    ],
    "sourceRef": "Python Lib D1B — sum(axis=0 / axis=1)",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 열별 합계",
      "story": "축(axis) 기준 행·열 합계 구하기의 변형 연습 문제입니다.",
      "goal": "각 열(세로)의 합계 리스트를 반환하는 col_sums(grid)를 작성하세요.",
      "providedData": "함수: col_sums(...) · 입력 예시: [[[1, 2, 3], [4, 5, 6]]]",
      "expectedOutput": "col_sums([[1, 2, 3], [4, 5, 6]]) == [5, 7, 9]",
      "starterCode": "import numpy as np\n\ndef col_sums(grid):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef col_sums(grid):\n    return np.array(grid).sum(axis=0).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "col_sums",
        "testCases": [
          {
            "args": [
              [
                [
                  1,
                  2,
                  3
                ],
                [
                  4,
                  5,
                  6
                ]
              ]
            ],
            "expected": [
              5,
              7,
              9
            ],
            "description": "열별 합계"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-9",
    "version": "5.0.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-idx",
    "sectionTitle": "NumPy 마스킹 · 축(axis) 집계 · 형태 변환",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "배열 형태 변환 (reshape)과 전치(T)",
    "conceptTag": "reshape · transpose",
    "story": "1차원 센서 로그를 2차원 배치(rows x cols) 행렬로 재배열합니다.",
    "goal": "1차원 리스트 data를 (rows, cols) 모양의 2차원 리스트로 변환하는 to_matrix(data, rows, cols)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: to_matrix(...) · 입력 예시: [[1, 2, 3, 4, 5, 6], 2, 3]",
    "expectedOutput": "to_matrix([1, 2, 3, 4, 5, 6], 2, 3) == [[1, 2, 3], [4, 5, 6]]",
    "starterCode": "import numpy as np\n\ndef to_matrix(data, rows, cols):\n    return np.array(data).reshape(___).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef to_matrix(data, rows, cols):\n    return np.array(data).reshape(rows, cols).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "to_matrix",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3,
              4,
              5,
              6
            ],
            2,
            3
          ],
          "expected": [
            [
              1,
              2,
              3
            ],
            [
              4,
              5,
              6
            ]
          ],
          "description": "2x3 변환"
        },
        {
          "args": [
            [
              1,
              2,
              3,
              4
            ],
            2,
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
            ]
          ],
          "description": "2x2 변환"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "reshape · transpose 접근 순서",
        "body": ".reshape(rows, cols)로 2차원 배열로 바꿉니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `rows, cols` 입니다.",
        "codeExample": "rows, cols"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `rows, cols` 를 적용해 보세요.",
        "codeExample": "rows, cols"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef to_matrix(data, rows, cols):\n    return np.array(data).reshape(rows, cols).tolist()"
      }
    ],
    "sourceRef": "Python Lib D1B — reshape · transpose",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 행렬 전치(T)",
      "story": "배열 형태 변환 (reshape)과 전치(T)의 변형 연습 문제입니다.",
      "goal": "2차원 행렬의 행과 열을 뒤집은 전치 리스트를 반환하는 transpose_mat(mat)를 작성하세요.",
      "providedData": "함수: transpose_mat(...) · 입력 예시: [[[1, 2, 3], [4, 5, 6]]]",
      "expectedOutput": "transpose_mat([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]",
      "starterCode": "import numpy as np\n\ndef transpose_mat(mat):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef transpose_mat(mat):\n    return np.array(mat).T.tolist()",
      "grading": {
        "mode": "function",
        "functionName": "transpose_mat",
        "testCases": [
          {
            "args": [
              [
                [
                  1,
                  2,
                  3
                ],
                [
                  4,
                  5,
                  6
                ]
              ]
            ],
            "expected": [
              [
                1,
                4
              ],
              [
                2,
                5
              ],
              [
                3,
                6
              ]
            ],
            "description": "2x3 -> 3x2 전치"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-10",
    "version": "5.0.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-idx",
    "sectionTitle": "NumPy 마스킹 · 축(axis) 집계 · 형태 변환",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "D1B 보스: 최댓값 위치(argmax)와 행렬 정규화",
    "conceptTag": "argmax · axis 평균",
    "story": "NumPy 입문 최종 보스! 과목별 점수 행렬에서 총점이 가장 높은 학생의 인덱스를 찾아내세요.",
    "goal": "학생별 과목 점수 2차원 리스트 scores에서 각 학생(행) 총점이 가장 높은 학생의 인덱스(int)를 반환하는 top_student_idx(scores)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: top_student_idx(...) · 입력 예시: [[[70, 80], [95, 90], [60, 75]]]",
    "expectedOutput": "top_student_idx([[70, 80], [95, 90], [60, 75]]) == 1",
    "starterCode": "import numpy as np\n\ndef top_student_idx(scores):\n    arr = np.array(scores)\n    totals = arr.sum(axis=1)\n    return int(___)\n",
    "solutionCode": "import numpy as np\n\ndef top_student_idx(scores):\n    arr = np.array(scores)\n    totals = arr.sum(axis=1)\n    return int(np.argmax(totals))",
    "grading": {
      "mode": "function",
      "functionName": "top_student_idx",
      "testCases": [
        {
          "args": [
            [
              [
                70,
                80
              ],
              [
                95,
                90
              ],
              [
                60,
                75
              ]
            ]
          ],
          "expected": 1,
          "description": "1번 학생 최고점"
        },
        {
          "args": [
            [
              [
                100,
                90
              ],
              [
                50,
                50
              ]
            ]
          ],
          "expected": 0,
          "description": "0번 학생 최고점"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "argmax · axis 평균 접근 순서",
        "body": "np.argmax(totals)로 최댓값의 위치(인덱스)를 찾습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `np.argmax(totals)` 입니다.",
        "codeExample": "np.argmax(totals)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `np.argmax(totals)` 를 적용해 보세요.",
        "codeExample": "np.argmax(totals)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef top_student_idx(scores):\n    arr = np.array(scores)\n    totals = arr.sum(axis=1)\n    return int(np.argmax(totals))"
      }
    ],
    "sourceRef": "Python Lib D1B — argmax · axis 평균",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 90,
    "variant": {
      "titleSuffix": "변형: 최저 총점 학생 인덱스",
      "story": "D1B 보스: 최댓값 위치(argmax)와 행렬 정규화의 변형 연습 문제입니다.",
      "goal": "총점이 가장 낮은 학생의 인덱스를 반환하는 lowest_student_idx(scores)를 작성하세요.",
      "providedData": "함수: lowest_student_idx(...) · 입력 예시: [[[70, 80], [95, 90], [60, 75]]]",
      "expectedOutput": "lowest_student_idx([[70, 80], [95, 90], [60, 75]]) == 2",
      "starterCode": "import numpy as np\n\ndef lowest_student_idx(scores):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef lowest_student_idx(scores):\n    return int(np.argmin(np.array(scores).sum(axis=1)))",
      "grading": {
        "mode": "function",
        "functionName": "lowest_student_idx",
        "testCases": [
          {
            "args": [
              [
                [
                  70,
                  80
                ],
                [
                  95,
                  90
                ],
                [
                  60,
                  75
                ]
              ]
            ],
            "expected": 2,
            "description": "2번 학생 최저점"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "D1B 데이터 수호자",
      "title": "Python Lib D1B 보스",
      "maxHp": 180,
      "introLine": "argmax · axis 평균 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D1-11",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-slice",
    "sectionTitle": "NumPy 슬라이싱 · 팬시 인덱싱 · linspace",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "2차원 배열 특정 열 슬라이싱",
    "conceptTag": "2D 슬라이싱 [:, col]",
    "story": "2차원 표에서 특정 세로 열(column)만 한 번에 뽑아낼 때는 arr[:, col] 문법을 씁니다.",
    "goal": "2차원 리스트 mat에서 col_idx번째 열만 추출해 1차원 리스트로 반환하는 get_col(mat, col_idx)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: get_col(...) · 입력 예시: [[[1, 2, 3], [4, 5, 6]], 1]",
    "expectedOutput": "get_col([[1, 2, 3], [4, 5, 6]], 1) == [2, 5]",
    "starterCode": "import numpy as np\n\ndef get_col(mat, col_idx):\n    arr = np.array(mat)\n    return arr[___].tolist()\n",
    "solutionCode": "import numpy as np\n\ndef get_col(mat, col_idx):\n    arr = np.array(mat)\n    return arr[:, col_idx].tolist()",
    "grading": {
      "mode": "function",
      "functionName": "get_col",
      "testCases": [
        {
          "args": [
            [
              [
                1,
                2,
                3
              ],
              [
                4,
                5,
                6
              ]
            ],
            1
          ],
          "expected": [
            2,
            5
          ],
          "description": "1번 열 추출"
        },
        {
          "args": [
            [
              [
                10,
                20
              ],
              [
                30,
                40
              ],
              [
                50,
                60
              ]
            ],
            0
          ],
          "expected": [
            10,
            30,
            50
          ],
          "description": "0번 열"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "2D 슬라이싱 [:, col] 접근 순서",
        "body": "모든 행(:)과 col_idx 열을 지정하면 arr[:, col_idx]가 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `:, col_idx` 입니다.",
        "codeExample": ":, col_idx"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `:, col_idx` 를 적용해 보세요.",
        "codeExample": ":, col_idx"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef get_col(mat, col_idx):\n    arr = np.array(mat)\n    return arr[:, col_idx].tolist()"
      }
    ],
    "sourceRef": "Python Lib D1C — 2D 슬라이싱 [:, col]",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 2차원 부분 행렬 자르기",
      "story": "2차원 배열 특정 열 슬라이싱의 변형 연습 문제입니다.",
      "goal": "상위 2행·앞 2열 부분 행렬을 반환하는 top_left_2x2(mat)를 작성하세요.",
      "providedData": "함수: top_left_2x2(...) · 입력 예시: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]]",
      "expectedOutput": "top_left_2x2([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == [[1, 2], [4, 5]]",
      "starterCode": "import numpy as np\n\ndef top_left_2x2(mat):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef top_left_2x2(mat):\n    return np.array(mat)[:2, :2].tolist()",
      "grading": {
        "mode": "function",
        "functionName": "top_left_2x2",
        "testCases": [
          {
            "args": [
              [
                [
                  1,
                  2,
                  3
                ],
                [
                  4,
                  5,
                  6
                ],
                [
                  7,
                  8,
                  9
                ]
              ]
            ],
            "expected": [
              [
                1,
                2
              ],
              [
                4,
                5
              ]
            ],
            "description": "좌상단 2x2"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-12",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-slice",
    "sectionTitle": "NumPy 슬라이싱 · 팬시 인덱싱 · linspace",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "균등 간격 실수 구간 생성 (np.linspace)",
    "conceptTag": "np.linspace",
    "story": "그래프 X축 좌표를 시작~끝까지 정확히 n등분할 때 np.linspace(start, stop, n)을 씁니다.",
    "goal": "start부터 stop까지 n개의 균등 간격 값을 소수 2자리 리스트로 반환하는 make_grid(start, stop, n)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: make_grid(...) · 입력 예시: [0, 1, 5]",
    "expectedOutput": "make_grid(0, 1, 5) == [0.0, 0.25, 0.5, 0.75, 1.0]",
    "starterCode": "import numpy as np\n\ndef make_grid(start, stop, n):\n    arr = np.linspace(___)\n    return [round(float(x), 2) for x in arr]\n",
    "solutionCode": "import numpy as np\n\ndef make_grid(start, stop, n):\n    arr = np.linspace(start, stop, n)\n    return [round(float(x), 2) for x in arr]",
    "grading": {
      "mode": "function",
      "functionName": "make_grid",
      "testCases": [
        {
          "args": [
            0,
            1,
            5
          ],
          "expected": [
            0.0,
            0.25,
            0.5,
            0.75,
            1.0
          ],
          "description": "0~1 5등분"
        },
        {
          "args": [
            10,
            20,
            3
          ],
          "expected": [
            10.0,
            15.0,
            20.0
          ],
          "description": "10~20 3점"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.linspace 접근 순서",
        "body": "np.linspace(start, stop, n)은 끝값(stop)을 포함해 정확히 n개 점을 만듭니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `start, stop, n` 입니다.",
        "codeExample": "start, stop, n"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `start, stop, n` 를 적용해 보세요.",
        "codeExample": "start, stop, n"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef make_grid(start, stop, n):\n    arr = np.linspace(start, stop, n)\n    return [round(float(x), 2) for x in arr]"
      }
    ],
    "sourceRef": "Python Lib D1C — np.linspace",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 끝값 제외 균등 분할",
      "story": "균등 간격 실수 구간 생성 (np.linspace)의 변형 연습 문제입니다.",
      "goal": "endpoint=False로 n개 점을 반환하는 make_open_grid(start, stop, n)을 작성하세요.",
      "providedData": "함수: make_open_grid(...) · 입력 예시: [0, 10, 5]",
      "expectedOutput": "make_open_grid(0, 10, 5) == [0.0, 2.0, 4.0, 6.0, 8.0]",
      "starterCode": "import numpy as np\n\ndef make_open_grid(start, stop, n):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef make_open_grid(start, stop, n):\n    return [round(float(x), 2) for x in np.linspace(start, stop, n, endpoint=False)]",
      "grading": {
        "mode": "function",
        "functionName": "make_open_grid",
        "testCases": [
          {
            "args": [
              0,
              10,
              5
            ],
            "expected": [
              0.0,
              2.0,
              4.0,
              6.0,
              8.0
            ],
            "description": "끝값 제외"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-13",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-slice",
    "sectionTitle": "NumPy 슬라이싱 · 팬시 인덱싱 · linspace",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "팬시 인덱싱으로 원하는 위치만 선택",
    "conceptTag": "Fancy Indexing",
    "story": "인덱스 목록([0, 3, 1])을 대괄호에 넘기면 원하는 순서대로 원소를 뽑아올 수 있습니다.",
    "goal": "리스트 values에서 indices 위치의 원소들만 추출해 리스트로 반환하는 pick_by_idx(values, indices)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: pick_by_idx(...) · 입력 예시: [[10, 20, 30, 40, 50], [4, 0, 2]]",
    "expectedOutput": "pick_by_idx([10, 20, 30, 40, 50], [4, 0, 2]) == [50, 10, 30]",
    "starterCode": "import numpy as np\n\ndef pick_by_idx(values, indices):\n    arr = np.array(values)\n    return arr[___].tolist()\n",
    "solutionCode": "import numpy as np\n\ndef pick_by_idx(values, indices):\n    arr = np.array(values)\n    return arr[indices].tolist()",
    "grading": {
      "mode": "function",
      "functionName": "pick_by_idx",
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
            [
              4,
              0,
              2
            ]
          ],
          "expected": [
            50,
            10,
            30
          ],
          "description": "팬시 인덱싱"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Fancy Indexing 접근 순서",
        "body": "정수 인덱스 리스트 indices를 그대로 arr[indices]에 넣습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `indices` 입니다.",
        "codeExample": "indices"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `indices` 를 적용해 보세요.",
        "codeExample": "indices"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef pick_by_idx(values, indices):\n    arr = np.array(values)\n    return arr[indices].tolist()"
      }
    ],
    "sourceRef": "Python Lib D1C — Fancy Indexing",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 역순 슬라이싱",
      "story": "팬시 인덱싱으로 원하는 위치만 선택의 변형 연습 문제입니다.",
      "goal": "배열을 뒤집은 리스트를 반환하는 reverse_arr(values)를 작성하세요.",
      "providedData": "함수: reverse_arr(...) · 입력 예시: [[1, 2, 3, 4]]",
      "expectedOutput": "reverse_arr([1, 2, 3, 4]) == [4, 3, 2, 1]",
      "starterCode": "import numpy as np\n\ndef reverse_arr(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef reverse_arr(values):\n    return np.array(values)[::-1].tolist()",
      "grading": {
        "mode": "function",
        "functionName": "reverse_arr",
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
            "expected": [
              4,
              3,
              2,
              1
            ],
            "description": "역순"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-14",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-slice",
    "sectionTitle": "NumPy 슬라이싱 · 팬시 인덱싱 · linspace",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "대각선 원소 추출 (np.diag)",
    "conceptTag": "np.diag",
    "story": "정사각 행렬의 주대각선(0,0), (1,1), (2,2) 원소는 혼동행렬의 정답 개수 추출에 자주 쓰입니다.",
    "goal": "정사각 2차원 리스트 mat의 주대각선 원소 리스트를 반환하는 main_diag(mat)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: main_diag(...) · 입력 예시: [[[5, 1, 0], [2, 8, 1], [0, 3, 7]]]",
    "expectedOutput": "main_diag([[5, 1, 0], [2, 8, 1], [0, 3, 7]]) == [5, 8, 7]",
    "starterCode": "import numpy as np\n\ndef main_diag(mat):\n    return np.___(np.array(mat)).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef main_diag(mat):\n    return np.diag(np.array(mat)).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "main_diag",
      "testCases": [
        {
          "args": [
            [
              [
                5,
                1,
                0
              ],
              [
                2,
                8,
                1
              ],
              [
                0,
                3,
                7
              ]
            ]
          ],
          "expected": [
            5,
            8,
            7
          ],
          "description": "대각선 [5, 8, 7]"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.diag 접근 순서",
        "body": "주대각선 추출 함수는 np.diag()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `diag` 입니다.",
        "codeExample": "diag"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `diag` 를 적용해 보세요.",
        "codeExample": "diag"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef main_diag(mat):\n    return np.diag(np.array(mat)).tolist()"
      }
    ],
    "sourceRef": "Python Lib D1C — np.diag",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 대각합(trace)",
      "story": "대각선 원소 추출 (np.diag)의 변형 연습 문제입니다.",
      "goal": "행렬의 대각합(np.trace)을 정수로 반환하는 mat_trace(mat)를 작성하세요.",
      "providedData": "함수: mat_trace(...) · 입력 예시: [[[5, 1], [2, 8]]]",
      "expectedOutput": "mat_trace([[5, 1], [2, 8]]) == 13",
      "starterCode": "import numpy as np\n\ndef mat_trace(mat):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef mat_trace(mat):\n    return int(np.trace(np.array(mat)))",
      "grading": {
        "mode": "function",
        "functionName": "mat_trace",
        "testCases": [
          {
            "args": [
              [
                [
                  5,
                  1
                ],
                [
                  2,
                  8
                ]
              ]
            ],
            "expected": 13,
            "description": "대각합 13"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-15",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-slice",
    "sectionTitle": "NumPy 슬라이싱 · 팬시 인덱싱 · linspace",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "D1C 보스: 2차원 행렬 조건 필터와 평탄화(flatten)",
    "conceptTag": "flatten · 마스킹",
    "story": "2차원 센서 행렬에서 기준치를 넘은 값만 1차원으로 추출해 오름차순 정렬하세요!",
    "goal": "2차원 리스트 grid에서 limit 초과 원소만 추출해 오름차순 리스트로 반환하는 above_sorted(grid, limit)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: above_sorted(...) · 입력 예시: [[[30, 10], [50, 20]], 15]",
    "expectedOutput": "above_sorted([[30, 10], [50, 20]], 15) == [20, 30, 50]",
    "starterCode": "import numpy as np\n\ndef above_sorted(grid, limit):\n    arr = np.array(grid)\n    picked = arr[arr > limit]\n    return np.___(picked).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef above_sorted(grid, limit):\n    arr = np.array(grid)\n    picked = arr[arr > limit]\n    return np.sort(picked).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "above_sorted",
      "testCases": [
        {
          "args": [
            [
              [
                30,
                10
              ],
              [
                50,
                20
              ]
            ],
            15
          ],
          "expected": [
            20,
            30,
            50
          ],
          "description": "15 초과 오름차순"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "flatten · 마스킹 접근 순서",
        "body": "불리언 필터링된 1차원 배열을 np.sort()로 정렬합니다."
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
        "codeExample": "import numpy as np\n\ndef above_sorted(grid, limit):\n    arr = np.array(grid)\n    picked = arr[arr > limit]\n    return np.sort(picked).tolist()"
      }
    ],
    "sourceRef": "Python Lib D1C — flatten · 마스킹",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 2D 평탄화(ravel)",
      "story": "D1C 보스: 2차원 행렬 조건 필터와 평탄화(flatten)의 변형 연습 문제입니다.",
      "goal": "2차원 행렬을 1차원 리스트로 평탄화하는 flat_arr(grid)를 작성하세요.",
      "providedData": "함수: flat_arr(...) · 입력 예시: [[[1, 2], [3, 4]]]",
      "expectedOutput": "flat_arr([[1, 2], [3, 4]]) == [1, 2, 3, 4]",
      "starterCode": "import numpy as np\n\ndef flat_arr(grid):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef flat_arr(grid):\n    return np.array(grid).ravel().tolist()",
      "grading": {
        "mode": "function",
        "functionName": "flat_arr",
        "testCases": [
          {
            "args": [
              [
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
            "expected": [
              1,
              2,
              3,
              4
            ],
            "description": "1차원 평탄화"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "D1C 데이터 수호자",
      "title": "Python Lib D1C 보스",
      "maxHp": 190,
      "introLine": "flatten · 마스킹 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D1-16",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-ops",
    "sectionTitle": "NumPy 생성 함수 · 수학 연산 · 정렬 · unique",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "단위 행렬(np.eye)과 상수 행렬(np.full)",
    "conceptTag": "np.eye · np.full",
    "story": "대각선이 1이고 나머지가 0인 단위 행렬을 np.eye로 생성해 봅니다.",
    "goal": "크기 n×n 정수 단위 행렬을 2차원 리스트로 반환하는 identity_mat(n)을 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: identity_mat(...) · 입력 예시: [3]",
    "expectedOutput": "identity_mat(3) == [[1, 0, 0], [0, 1, 0], [0, 0, 1]]",
    "starterCode": "import numpy as np\n\ndef identity_mat(n):\n    return np.___(n, dtype=int).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef identity_mat(n):\n    return np.eye(n, dtype=int).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "identity_mat",
      "testCases": [
        {
          "args": [
            3
          ],
          "expected": [
            [
              1,
              0,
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
          ],
          "description": "3x3 단위행렬"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.eye · np.full 접근 순서",
        "body": "n×n 단위 행렬 생성 함수는 np.eye(n, dtype=int)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `eye` 입니다.",
        "codeExample": "eye"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `eye` 를 적용해 보세요.",
        "codeExample": "eye"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef identity_mat(n):\n    return np.eye(n, dtype=int).tolist()"
      }
    ],
    "sourceRef": "Python Lib D1D — np.eye · np.full",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 지정 값 채우기(np.full)",
      "story": "단위 행렬(np.eye)과 상수 행렬(np.full)의 변형 연습 문제입니다.",
      "goal": "rows×cols를 val로 채운 2차원 리스트를 반환하는 fill_mat(rows, cols, val)을 작성하세요.",
      "providedData": "함수: fill_mat(...) · 입력 예시: [2, 3, 7]",
      "expectedOutput": "fill_mat(2, 3, 7) == [[7, 7, 7], [7, 7, 7]]",
      "starterCode": "import numpy as np\n\ndef fill_mat(rows, cols, val):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef fill_mat(rows, cols, val):\n    return np.full((rows, cols), val).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "fill_mat",
        "testCases": [
          {
            "args": [
              2,
              3,
              7
            ],
            "expected": [
              [
                7,
                7,
                7
              ],
              [
                7,
                7,
                7
              ]
            ],
            "description": "7로 채운 2x3"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-17",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-ops",
    "sectionTitle": "NumPy 생성 함수 · 수학 연산 · 정렬 · unique",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "유니버설 수학 함수 (np.sqrt · np.abs)",
    "conceptTag": "ufunc · sqrt · abs",
    "story": "NumPy의 유니버설 함수(ufunc)는 배열의 모든 원소에 제곱근·절댓값을 한 번에 적용합니다.",
    "goal": "숫자 리스트 values의 각 원소에 절댓값을 취한 뒤 제곱근을 구해 소수 2자리 리스트로 반환하는 abs_sqrt(values)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: abs_sqrt(...) · 입력 예시: [[-4, 9, -16]]",
    "expectedOutput": "abs_sqrt([-4, 9, -16]) == [2.0, 3.0, 4.0]",
    "starterCode": "import numpy as np\n\ndef abs_sqrt(values):\n    arr = np.sqrt(np.___(values))\n    return [round(float(x), 2) for x in arr]\n",
    "solutionCode": "import numpy as np\n\ndef abs_sqrt(values):\n    arr = np.sqrt(np.abs(values))\n    return [round(float(x), 2) for x in arr]",
    "grading": {
      "mode": "function",
      "functionName": "abs_sqrt",
      "testCases": [
        {
          "args": [
            [
              -4,
              9,
              -16
            ]
          ],
          "expected": [
            2.0,
            3.0,
            4.0
          ],
          "description": "절댓값 후 제곱근"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "ufunc · sqrt · abs 접근 순서",
        "body": "음수에 sqrt를 적용하기 전에 np.abs(values)로 절댓값을 구합니다."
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
        "codeExample": "import numpy as np\n\ndef abs_sqrt(values):\n    arr = np.sqrt(np.abs(values))\n    return [round(float(x), 2) for x in arr]"
      }
    ],
    "sourceRef": "Python Lib D1D — ufunc · sqrt · abs",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 원소별 제곱(np.square)",
      "story": "유니버설 수학 함수 (np.sqrt · np.abs)의 변형 연습 문제입니다.",
      "goal": "모든 원소를 제곱한 리스트를 반환하는 sq_arr(values)를 작성하세요.",
      "providedData": "함수: sq_arr(...) · 입력 예시: [[-3, 2, 5]]",
      "expectedOutput": "sq_arr([-3, 2, 5]) == [9, 4, 25]",
      "starterCode": "import numpy as np\n\ndef sq_arr(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef sq_arr(values):\n    return np.square(np.array(values)).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "sq_arr",
        "testCases": [
          {
            "args": [
              [
                -3,
                2,
                5
              ]
            ],
            "expected": [
              9,
              4,
              25
            ],
            "description": "원소별 제곱"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-18",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-ops",
    "sectionTitle": "NumPy 생성 함수 · 수학 연산 · 정렬 · unique",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "정렬 인덱스 구하기 (np.argsort)",
    "conceptTag": "np.argsort",
    "story": "값 자체가 아니라 '정렬했을 때의 원래 인덱스 순서'를 알아낼 때 np.argsort를 씁니다.",
    "goal": "숫자 리스트 scores를 오름차순 정렬했을 때의 인덱스 리스트를 반환하는 sort_indices(scores)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: sort_indices(...) · 입력 예시: [[30, 10, 20]]",
    "expectedOutput": "sort_indices([30, 10, 20]) == [1, 2, 0]",
    "starterCode": "import numpy as np\n\ndef sort_indices(scores):\n    return np.___(scores).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef sort_indices(scores):\n    return np.argsort(scores).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "sort_indices",
      "testCases": [
        {
          "args": [
            [
              30,
              10,
              20
            ]
          ],
          "expected": [
            1,
            2,
            0
          ],
          "description": "10(1), 20(2), 30(0)"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.argsort 접근 순서",
        "body": "정렬된 인덱스 배열을 반환하는 함수는 np.argsort입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `argsort` 입니다.",
        "codeExample": "argsort"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `argsort` 를 적용해 보세요.",
        "codeExample": "argsort"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef sort_indices(scores):\n    return np.argsort(scores).tolist()"
      }
    ],
    "sourceRef": "Python Lib D1D — np.argsort",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 내림차순 정렬 인덱스",
      "story": "정렬 인덱스 구하기 (np.argsort)의 변형 연습 문제입니다.",
      "goal": "큰 값부터 인덱스 순서를 반환하는 desc_indices(scores)를 작성하세요.",
      "providedData": "함수: desc_indices(...) · 입력 예시: [[30, 10, 20]]",
      "expectedOutput": "desc_indices([30, 10, 20]) == [0, 2, 1]",
      "starterCode": "import numpy as np\n\ndef desc_indices(scores):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef desc_indices(scores):\n    return np.argsort(scores)[::-1].tolist()",
      "grading": {
        "mode": "function",
        "functionName": "desc_indices",
        "testCases": [
          {
            "args": [
              [
                30,
                10,
                20
              ]
            ],
            "expected": [
              0,
              2,
              1
            ],
            "description": "30(0), 20(2), 10(1)"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-19",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-ops",
    "sectionTitle": "NumPy 생성 함수 · 수학 연산 · 정렬 · unique",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "고유값과 등장 빈도 (np.unique)",
    "conceptTag": "np.unique(return_counts=True)",
    "story": "배열에서 중복 없는 고유값과 각 값의 등장 횟수를 동시에 구합니다.",
    "goal": "정수 리스트 values에서 각 고유값의 개수를 {값: 개수} dict로 반환하는 freq_dict(values)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: freq_dict(...) · 입력 예시: [[3, 1, 3, 2, 1, 3]]",
    "expectedOutput": "freq_dict([3, 1, 3, 2, 1, 3]) == {\"1\": 2, \"2\": 1, \"3\": 3}",
    "starterCode": "import numpy as np\n\ndef freq_dict(values):\n    vals, cnts = np.unique(values, ___=True)\n    return {int(k): int(v) for k, v in zip(vals, cnts)}\n",
    "solutionCode": "import numpy as np\n\ndef freq_dict(values):\n    vals, cnts = np.unique(values, return_counts=True)\n    return {int(k): int(v) for k, v in zip(vals, cnts)}",
    "grading": {
      "mode": "function",
      "functionName": "freq_dict",
      "testCases": [
        {
          "args": [
            [
              3,
              1,
              3,
              2,
              1,
              3
            ]
          ],
          "expected": {
            "1": 2,
            "2": 1,
            "3": 3
          },
          "description": "고유값 빈도"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.unique(return_counts=True) 접근 순서",
        "body": "빈도까지 함께 받으려면 return_counts=True 옵션을 지정합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `return_counts` 입니다.",
        "codeExample": "return_counts"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `return_counts` 를 적용해 보세요.",
        "codeExample": "return_counts"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef freq_dict(values):\n    vals, cnts = np.unique(values, return_counts=True)\n    return {int(k): int(v) for k, v in zip(vals, cnts)}"
      }
    ],
    "sourceRef": "Python Lib D1D — np.unique(return_counts=True)",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 정렬된 고유값 리스트",
      "story": "고유값과 등장 빈도 (np.unique)의 변형 연습 문제입니다.",
      "goal": "중복 제거된 오름차순 리스트를 반환하는 unique_sorted(values)를 작성하세요.",
      "providedData": "함수: unique_sorted(...) · 입력 예시: [[4, 1, 4, 2]]",
      "expectedOutput": "unique_sorted([4, 1, 4, 2]) == [1, 2, 4]",
      "starterCode": "import numpy as np\n\ndef unique_sorted(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef unique_sorted(values):\n    return np.unique(values).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "unique_sorted",
        "testCases": [
          {
            "args": [
              [
                4,
                1,
                4,
                2
              ]
            ],
            "expected": [
              1,
              2,
              4
            ],
            "description": "고유값 정렬"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-20",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-ops",
    "sectionTitle": "NumPy 생성 함수 · 수학 연산 · 정렬 · unique",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "D1D 보스: 구간 제한(np.clip) 후 반올림 처리",
    "conceptTag": "np.clip · np.round",
    "story": "센서 노이즈를 [0, 100] 범위로 잘라내고 소수 1자리로 정리하는 전처리 보스 과제입니다.",
    "goal": "실수 리스트 vals를 [0.0, 100.0]으로 클리핑하고 소수 1자리로 반올림한 리스트를 반환하는 clean_sensor(vals)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: clean_sensor(...) · 입력 예시: [[-5.2, 45.67, 120.4]]",
    "expectedOutput": "clean_sensor([-5.2, 45.67, 120.4]) == [0.0, 45.7, 100.0]",
    "starterCode": "import numpy as np\n\ndef clean_sensor(vals):\n    clipped = np.___(vals, 0.0, 100.0)\n    return np.round(clipped, 1).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef clean_sensor(vals):\n    clipped = np.clip(vals, 0.0, 100.0)\n    return np.round(clipped, 1).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "clean_sensor",
      "testCases": [
        {
          "args": [
            [
              -5.2,
              45.67,
              120.4
            ]
          ],
          "expected": [
            0.0,
            45.7,
            100.0
          ],
          "description": "클리핑 + 반올림"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.clip · np.round 접근 순서",
        "body": "최솟값과 최댓값 사이로 자르는 함수는 np.clip(arr, min, max)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `clip` 입니다.",
        "codeExample": "clip"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `clip` 를 적용해 보세요.",
        "codeExample": "clip"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef clean_sensor(vals):\n    clipped = np.clip(vals, 0.0, 100.0)\n    return np.round(clipped, 1).tolist()"
      }
    ],
    "sourceRef": "Python Lib D1D — np.clip · np.round",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 10~50 범위 클리핑 평균",
      "story": "D1D 보스: 구간 제한(np.clip) 후 반올림 처리의 변형 연습 문제입니다.",
      "goal": "[10, 50] 클리핑 후 평균(소수 1자리)을 반환하는 clipped_mean(vals)를 작성하세요.",
      "providedData": "함수: clipped_mean(...) · 입력 예시: [[0, 30, 100]]",
      "expectedOutput": "clipped_mean([0, 30, 100]) == 30.0",
      "starterCode": "import numpy as np\n\ndef clipped_mean(vals):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef clipped_mean(vals):\n    return round(float(np.clip(vals, 10, 50).mean()), 1)",
      "grading": {
        "mode": "function",
        "functionName": "clipped_mean",
        "testCases": [
          {
            "args": [
              [
                0,
                30,
                100
              ]
            ],
            "expected": 30.0,
            "description": "(10+30+50)/3=30.0"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "D1D 데이터 수호자",
      "title": "Python Lib D1D 보스",
      "maxHp": 190,
      "introLine": "np.clip · np.round 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D1-21",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-stat",
    "sectionTitle": "NumPy 배열 결합 · 논리 판정 · 표준편차 & 입문 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "배열 세로·가로 붙이기 (vstack · hstack)",
    "conceptTag": "np.vstack · np.hstack",
    "story": "두 개의 1차원 벡터를 위아래로 쌓아 2차원 행렬로 합칩니다.",
    "goal": "두 리스트 a, b를 np.vstack으로 세로 결합한 2차원 리스트를 반환하는 stack_rows(a, b)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: stack_rows(...) · 입력 예시: [[1, 2], [3, 4]]",
    "expectedOutput": "stack_rows([1, 2], [3, 4]) == [[1, 2], [3, 4]]",
    "starterCode": "import numpy as np\n\ndef stack_rows(a, b):\n    return np.___([a, b]).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef stack_rows(a, b):\n    return np.vstack([a, b]).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "stack_rows",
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
            [
              1,
              2
            ],
            [
              3,
              4
            ]
          ],
          "description": "세로 결합"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.vstack · np.hstack 접근 순서",
        "body": "배열을 세로(행 방향)로 쌓는 함수는 np.vstack입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `vstack` 입니다.",
        "codeExample": "vstack"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `vstack` 를 적용해 보세요.",
        "codeExample": "vstack"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef stack_rows(a, b):\n    return np.vstack([a, b]).tolist()"
      }
    ],
    "sourceRef": "Python Lib D1E — np.vstack · np.hstack",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 가로 이어붙이기(hstack)",
      "story": "배열 세로·가로 붙이기 (vstack · hstack)의 변형 연습 문제입니다.",
      "goal": "두 리스트를 가로로 이어 1차원 리스트를 반환하는 concat_1d(a, b)를 작성하세요.",
      "providedData": "함수: concat_1d(...) · 입력 예시: [[1, 2], [3, 4]]",
      "expectedOutput": "concat_1d([1, 2], [3, 4]) == [1, 2, 3, 4]",
      "starterCode": "import numpy as np\n\ndef concat_1d(a, b):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef concat_1d(a, b):\n    return np.hstack([a, b]).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "concat_1d",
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
            "description": "가로 결합"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-22",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-stat",
    "sectionTitle": "NumPy 배열 결합 · 논리 판정 · 표준편차 & 입문 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "배열 전체/일부 조건 검사 (np.all · np.any)",
    "conceptTag": "np.all · np.any",
    "story": "모든 학생이 60점 이상인지(np.all) 또는 낙제생이 한 명이라도 있는지(np.any) 판별합니다.",
    "goal": "점수 리스트 scores의 모든 값이 cut 이상이면 True, 아니면 False를 반환하는 all_passed(scores, cut)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: all_passed(...) · 입력 예시: [[70, 80, 90], 60]",
    "expectedOutput": "all_passed([70, 80, 90], 60) == true",
    "starterCode": "import numpy as np\n\ndef all_passed(scores, cut):\n    arr = np.array(scores)\n    return bool(np.___(arr >= cut))\n",
    "solutionCode": "import numpy as np\n\ndef all_passed(scores, cut):\n    arr = np.array(scores)\n    return bool(np.all(arr >= cut))",
    "grading": {
      "mode": "function",
      "functionName": "all_passed",
      "testCases": [
        {
          "args": [
            [
              70,
              80,
              90
            ],
            60
          ],
          "expected": true,
          "description": "전원 통과"
        },
        {
          "args": [
            [
              70,
              50,
              90
            ],
            60
          ],
          "expected": false,
          "description": "1명 미달"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.all · np.any 접근 순서",
        "body": "모든 원소가 참인지 판별하는 함수는 np.all()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `all` 입니다.",
        "codeExample": "all"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `all` 를 적용해 보세요.",
        "codeExample": "all"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef all_passed(scores, cut):\n    arr = np.array(scores)\n    return bool(np.all(arr >= cut))"
      }
    ],
    "sourceRef": "Python Lib D1E — np.all · np.any",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 음수 존재 여부(np.any)",
      "story": "배열 전체/일부 조건 검사 (np.all · np.any)의 변형 연습 문제입니다.",
      "goal": "음수가 하나라도 있으면 True를 반환하는 has_negative(vals)를 작성하세요.",
      "providedData": "함수: has_negative(...) · 입력 예시: [[1, -2, 3]]",
      "expectedOutput": "has_negative([1, -2, 3]) == true",
      "starterCode": "import numpy as np\n\ndef has_negative(vals):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef has_negative(vals):\n    return bool(np.any(np.array(vals) < 0))",
      "grading": {
        "mode": "function",
        "functionName": "has_negative",
        "testCases": [
          {
            "args": [
              [
                1,
                -2,
                3
              ]
            ],
            "expected": true,
            "description": "음수 존재"
          },
          {
            "args": [
              [
                1,
                2,
                3
              ]
            ],
            "expected": false,
            "description": "음수 없음"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-23",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-stat",
    "sectionTitle": "NumPy 배열 결합 · 논리 판정 · 표준편차 & 입문 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "분산과 표준편차 (np.var · np.std)",
    "conceptTag": "np.std · np.var",
    "story": "데이터가 평균 주변에 얼마나 퍼져 있는지 표준편차(std)로 측정합니다.",
    "goal": "숫자 리스트 values의 모표준편차(np.std)를 소수 2자리 float로 반환하는 calc_std(values)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: calc_std(...) · 입력 예시: [[2, 4, 4, 4, 5, 5, 7, 9]]",
    "expectedOutput": "calc_std([2, 4, 4, 4, 5, 5, 7, 9]) == 2.0",
    "starterCode": "import numpy as np\n\ndef calc_std(values):\n    return round(float(np.___(values)), 2)\n",
    "solutionCode": "import numpy as np\n\ndef calc_std(values):\n    return round(float(np.std(values)), 2)",
    "grading": {
      "mode": "function",
      "functionName": "calc_std",
      "testCases": [
        {
          "args": [
            [
              2,
              4,
              4,
              4,
              5,
              5,
              7,
              9
            ]
          ],
          "expected": 2.0,
          "description": "표준편차 2.0"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.std · np.var 접근 순서",
        "body": "표준편차 함수는 np.std(values)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `std` 입니다.",
        "codeExample": "std"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `std` 를 적용해 보세요.",
        "codeExample": "std"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef calc_std(values):\n    return round(float(np.std(values)), 2)"
      }
    ],
    "sourceRef": "Python Lib D1E — np.std · np.var",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 분산 계산(np.var)",
      "story": "분산과 표준편차 (np.var · np.std)의 변형 연습 문제입니다.",
      "goal": "모분산(소수 2자리)을 반환하는 calc_var(values)를 작성하세요.",
      "providedData": "함수: calc_var(...) · 입력 예시: [[2, 4, 4, 4, 5, 5, 7, 9]]",
      "expectedOutput": "calc_var([2, 4, 4, 4, 5, 5, 7, 9]) == 4.0",
      "starterCode": "import numpy as np\n\ndef calc_var(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef calc_var(values):\n    return round(float(np.var(values)), 2)",
      "grading": {
        "mode": "function",
        "functionName": "calc_var",
        "testCases": [
          {
            "args": [
              [
                2,
                4,
                4,
                4,
                5,
                5,
                7,
                9
              ]
            ],
            "expected": 4.0,
            "description": "분산 4.0"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-24",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-stat",
    "sectionTitle": "NumPy 배열 결합 · 논리 판정 · 표준편차 & 입문 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "인접 원소 차분 (np.diff)과 누적곱 (np.cumprod)",
    "conceptTag": "np.diff",
    "story": "매일의 누적 방문자 수에서 일별 순증가량을 구할 때 np.diff가 유용합니다.",
    "goal": "숫자 리스트 values의 인접 원소 차이 리스트를 반환하는 step_diff(values)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: step_diff(...) · 입력 예시: [[10, 15, 22, 20]]",
    "expectedOutput": "step_diff([10, 15, 22, 20]) == [5, 7, -2]",
    "starterCode": "import numpy as np\n\ndef step_diff(values):\n    return np.___(values).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef step_diff(values):\n    return np.diff(values).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "step_diff",
      "testCases": [
        {
          "args": [
            [
              10,
              15,
              22,
              20
            ]
          ],
          "expected": [
            5,
            7,
            -2
          ],
          "description": "인접 차분"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.diff 접근 순서",
        "body": "연속된 원소 차이를 구하는 함수는 np.diff(values)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `diff` 입니다.",
        "codeExample": "diff"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `diff` 를 적용해 보세요.",
        "codeExample": "diff"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef step_diff(values):\n    return np.diff(values).tolist()"
      }
    ],
    "sourceRef": "Python Lib D1E — np.diff",
    "verified": true,
    "baseXp": 60,
    "baseCoins": 55,
    "variant": {
      "titleSuffix": "변형: 누적합(np.cumsum)",
      "story": "인접 원소 차분 (np.diff)과 누적곱 (np.cumprod)의 변형 연습 문제입니다.",
      "goal": "누적합 리스트를 반환하는 prefix_sum_np(values)를 작성하세요.",
      "providedData": "함수: prefix_sum_np(...) · 입력 예시: [[3, 5, 2]]",
      "expectedOutput": "prefix_sum_np([3, 5, 2]) == [3, 8, 10]",
      "starterCode": "import numpy as np\n\ndef prefix_sum_np(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef prefix_sum_np(values):\n    return np.cumsum(values).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "prefix_sum_np",
        "testCases": [
          {
            "args": [
              [
                3,
                5,
                2
              ]
            ],
            "expected": [
              3,
              8,
              10
            ],
            "description": "누적합"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D1-25",
    "version": "5.1.0",
    "subject": "data",
    "stage": 1,
    "sectionId": "data-1-np-stat",
    "sectionTitle": "NumPy 배열 결합 · 논리 판정 · 표준편차 & 입문 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "Python Lib 입문 최종 보스: 행별 평균 이상 인원 수 집계",
    "conceptTag": "NumPy 입문 총정리",
    "story": "NumPy 입문 최종 보스! 2차원 점수표에서 과목(열)별 평균 이상을 받은 셀의 총 개수를 브로드캐스팅으로 구하세요!",
    "goal": "학생×과목 2차원 점수 리스트 scores에서 각 과목(axis=0) 평균 이상인 점수의 총 개수를 정수로 반환하는 count_above_subject_avg(scores)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: count_above_subject_avg(...) · 입력 예시: [[[60, 80], [80, 60], [100, 100]]]",
    "expectedOutput": "count_above_subject_avg([[60, 80], [80, 60], [100, 100]]) == 4",
    "starterCode": "import numpy as np\n\ndef count_above_subject_avg(scores):\n    arr = np.array(scores, dtype=float)\n    col_avg = arr.mean(___)\n    return int(np.sum(arr >= col_avg))\n",
    "solutionCode": "import numpy as np\n\ndef count_above_subject_avg(scores):\n    arr = np.array(scores, dtype=float)\n    col_avg = arr.mean(axis=0)\n    return int(np.sum(arr >= col_avg))",
    "grading": {
      "mode": "function",
      "functionName": "count_above_subject_avg",
      "testCases": [
        {
          "args": [
            [
              [
                60,
                80
              ],
              [
                80,
                60
              ],
              [
                100,
                100
              ]
            ]
          ],
          "expected": 4,
          "description": "열 평균 [80, 80] 이상 4개"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "NumPy 입문 총정리 접근 순서",
        "body": "과목(열)별 평균은 axis=0으로 계산하면 2D 배열과 자동 브로드캐스팅 비교됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `axis=0` 입니다.",
        "codeExample": "axis=0"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `axis=0` 를 적용해 보세요.",
        "codeExample": "axis=0"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef count_above_subject_avg(scores):\n    arr = np.array(scores, dtype=float)\n    col_avg = arr.mean(axis=0)\n    return int(np.sum(arr >= col_avg))"
      }
    ],
    "sourceRef": "Python Lib D1E — NumPy 입문 총정리",
    "verified": true,
    "baseXp": 220,
    "baseCoins": 220,
    "variant": {
      "titleSuffix": "변형: 학생(행) 평균 최고점",
      "story": "Python Lib 입문 최종 보스: 행별 평균 이상 인원 수 집계의 변형 연습 문제입니다.",
      "goal": "학생별 평균 중 최댓값(소수 1자리)을 반환하는 best_student_avg(scores)를 작성하세요.",
      "providedData": "함수: best_student_avg(...) · 입력 예시: [[[70, 80], [90, 95]]]",
      "expectedOutput": "best_student_avg([[70, 80], [90, 95]]) == 92.5",
      "starterCode": "import numpy as np\n\ndef best_student_avg(scores):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef best_student_avg(scores):\n    return round(float(np.array(scores, dtype=float).mean(axis=1).max()), 1)",
      "grading": {
        "mode": "function",
        "functionName": "best_student_avg",
        "testCases": [
          {
            "args": [
              [
                [
                  70,
                  80
                ],
                [
                  90,
                  95
                ]
              ]
            ],
            "expected": 92.5,
            "description": "최고 평균 92.5"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "Python Lib 1스테이지 최종 보스",
      "title": "Python Lib 1스테이지 최종 보스",
      "maxHp": 320,
      "introLine": "NumPy 입문 총정리 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D2-1",
    "version": "5.0.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-base",
    "sectionTitle": "pandas Series · DataFrame · 결측치 처리",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "pandas Series 합계와 평균",
    "conceptTag": "pd.Series",
    "story": "pandas의 기본 1차원 자료구조인 Series로 매출 데이터를 요약합니다.",
    "goal": "숫자 리스트 sales로 pd.Series를 만들고 합계(int)를 반환하는 series_total(sales)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: series_total(...) · 입력 예시: [[100, 250, 150]]",
    "expectedOutput": "series_total([100, 250, 150]) == 500",
    "starterCode": "import pandas as pd\n\ndef series_total(sales):\n    s = pd.Series(sales)\n    return int(___)\n",
    "solutionCode": "import pandas as pd\n\ndef series_total(sales):\n    s = pd.Series(sales)\n    return int(s.sum())",
    "grading": {
      "mode": "function",
      "functionName": "series_total",
      "testCases": [
        {
          "args": [
            [
              100,
              250,
              150
            ]
          ],
          "expected": 500,
          "description": "합계 500"
        },
        {
          "args": [
            [
              10,
              20
            ]
          ],
          "expected": 30,
          "description": "합계 30"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pd.Series 접근 순서",
        "body": "Series 객체의 .sum() 메서드를 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `s.sum()` 입니다.",
        "codeExample": "s.sum()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `s.sum()` 를 적용해 보세요.",
        "codeExample": "s.sum()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef series_total(sales):\n    s = pd.Series(sales)\n    return int(s.sum())"
      }
    ],
    "sourceRef": "Python Lib D2A — pd.Series",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: Series 고유값 개수",
      "story": "pandas Series 합계와 평균의 변형 연습 문제입니다.",
      "goal": "Series의 중복 제거 고유값 개수(nunique)를 반환하는 unique_count(items)를 작성하세요.",
      "providedData": "함수: unique_count(...) · 입력 예시: [[\"a\", \"b\", \"a\", \"c\"]]",
      "expectedOutput": "unique_count([\"a\", \"b\", \"a\", \"c\"]) == 3",
      "starterCode": "import pandas as pd\n\ndef unique_count(items):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef unique_count(items):\n    return int(pd.Series(items).nunique())",
      "grading": {
        "mode": "function",
        "functionName": "unique_count",
        "testCases": [
          {
            "args": [
              [
                "a",
                "b",
                "a",
                "c"
              ]
            ],
            "expected": 3,
            "description": "고유값 3개"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-2",
    "version": "5.0.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-base",
    "sectionTitle": "pandas Series · DataFrame · 결측치 처리",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "DataFrame 생성과 파생 컬럼 추가",
    "conceptTag": "pd.DataFrame · 파생 컬럼",
    "story": "딕셔너리 리스트를 DataFrame으로 만들고 단가 × 수량 = 총액(total) 컬럼을 추가합니다.",
    "goal": "각 원소가 {'price': p, 'qty': q}인 rows에서 total = price * qty 합계를 정수로 반환하는 calc_revenue(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: calc_revenue(...) · 입력 예시: [[{\"price\": 100, \"qty\": 2}, {\"price\": 50, \"qty\": 4}]]",
    "expectedOutput": "calc_revenue([{\"price\": 100, \"qty\": 2}, {\"price\": 50, \"qty\": 4}]) == 400",
    "starterCode": "import pandas as pd\n\ndef calc_revenue(rows):\n    df = pd.DataFrame(rows)\n    df['total'] = ___\n    return int(df['total'].sum())\n",
    "solutionCode": "import pandas as pd\n\ndef calc_revenue(rows):\n    df = pd.DataFrame(rows)\n    df['total'] = df['price'] * df['qty']\n    return int(df['total'].sum())",
    "grading": {
      "mode": "function",
      "functionName": "calc_revenue",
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
                "qty": 4
              }
            ]
          ],
          "expected": 400,
          "description": "200+200=400"
        },
        {
          "args": [
            [
              {
                "price": 300,
                "qty": 1
              }
            ]
          ],
          "expected": 300,
          "description": "단일 행"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pd.DataFrame · 파생 컬럼 접근 순서",
        "body": "df['price'] * df['qty']로 벡터 연산 파생 컬럼을 만듭니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `df['price'] * df['qty']` 입니다.",
        "codeExample": "df['price'] * df['qty']"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `df['price'] * df['qty']` 를 적용해 보세요.",
        "codeExample": "df['price'] * df['qty']"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef calc_revenue(rows):\n    df = pd.DataFrame(rows)\n    df['total'] = df['price'] * df['qty']\n    return int(df['total'].sum())"
      }
    ],
    "sourceRef": "Python Lib D2A — pd.DataFrame · 파생 컬럼",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 평균 단가 계산",
      "story": "DataFrame 생성과 파생 컬럼 추가의 변형 연습 문제입니다.",
      "goal": "rows의 price 평균(소수 1자리)을 반환하는 avg_price(rows)를 작성하세요.",
      "providedData": "함수: avg_price(...) · 입력 예시: [[{\"price\": 100}, {\"price\": 200}, {\"price\": 300}]]",
      "expectedOutput": "avg_price([{\"price\": 100}, {\"price\": 200}, {\"price\": 300}]) == 200.0",
      "starterCode": "import pandas as pd\n\ndef avg_price(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef avg_price(rows):\n    df = pd.DataFrame(rows)\n    return round(float(df['price'].mean()), 1)",
      "grading": {
        "mode": "function",
        "functionName": "avg_price",
        "testCases": [
          {
            "args": [
              [
                {
                  "price": 100
                },
                {
                  "price": 200
                },
                {
                  "price": 300
                }
              ]
            ],
            "expected": 200.0,
            "description": "평균 200.0"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-3",
    "version": "5.0.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-base",
    "sectionTitle": "pandas Series · DataFrame · 결측치 처리",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "결측치 개수 세기 (isna().sum())",
    "conceptTag": "isna · isnull",
    "story": "실무 데이터에는 비어 있는 값(None/NaN)이 자주 섞여 있어 먼저 개수를 파악해야 합니다.",
    "goal": "None이 섞인 리스트 values에서 결측치 개수를 정수로 반환하는 count_missing(values)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: count_missing(...) · 입력 예시: [[1, null, 3, null, 5]]",
    "expectedOutput": "count_missing([1, null, 3, null, 5]) == 2",
    "starterCode": "import pandas as pd\n\ndef count_missing(values):\n    s = pd.Series(values)\n    return int(___)\n",
    "solutionCode": "import pandas as pd\n\ndef count_missing(values):\n    s = pd.Series(values)\n    return int(s.isna().sum())",
    "grading": {
      "mode": "function",
      "functionName": "count_missing",
      "testCases": [
        {
          "args": [
            [
              1,
              null,
              3,
              null,
              5
            ]
          ],
          "expected": 2,
          "description": "결측치 2개"
        },
        {
          "args": [
            [
              10,
              20
            ]
          ],
          "expected": 0,
          "description": "결측치 0개"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "isna · isnull 접근 순서",
        "body": "s.isna().sum()으로 결측치 개수를 셉니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `s.isna().sum()` 입니다.",
        "codeExample": "s.isna().sum()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `s.isna().sum()` 를 적용해 보세요.",
        "codeExample": "s.isna().sum()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef count_missing(values):\n    s = pd.Series(values)\n    return int(s.isna().sum())"
      }
    ],
    "sourceRef": "Python Lib D2A — isna · isnull",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 결측치 제거 후 길이",
      "story": "결측치 개수 세기 (isna().sum())의 변형 연습 문제입니다.",
      "goal": "dropna() 적용 후 남은 원소 개수를 반환하는 valid_count(values)를 작성하세요.",
      "providedData": "함수: valid_count(...) · 입력 예시: [[1, null, 3, null, 5]]",
      "expectedOutput": "valid_count([1, null, 3, null, 5]) == 3",
      "starterCode": "import pandas as pd\n\ndef valid_count(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef valid_count(values):\n    return int(pd.Series(values).dropna().shape[0])",
      "grading": {
        "mode": "function",
        "functionName": "valid_count",
        "testCases": [
          {
            "args": [
              [
                1,
                null,
                3,
                null,
                5
              ]
            ],
            "expected": 3,
            "description": "유효값 3개"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-4",
    "version": "5.0.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-base",
    "sectionTitle": "pandas Series · DataFrame · 결측치 처리",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "결측치 평균값으로 채우기 (fillna)",
    "conceptTag": "fillna(mean)",
    "story": "결측치를 삭제하지 않고 해당 컬럼의 평균값으로 대체(imputation)하는 대표 전처리 패턴입니다.",
    "goal": "None이 섞인 숫자 리스트 values의 결측치를 평균값으로 채운 뒤 소수 1자리 리스트로 반환하는 fill_with_mean(values)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: fill_with_mean(...) · 입력 예시: [[10, null, 30]]",
    "expectedOutput": "fill_with_mean([10, null, 30]) == [10.0, 20.0, 30.0]",
    "starterCode": "import pandas as pd\n\ndef fill_with_mean(values):\n    s = pd.Series(values, dtype=float)\n    filled = s.fillna(___)\n    return [round(float(x), 1) for x in filled]\n",
    "solutionCode": "import pandas as pd\n\ndef fill_with_mean(values):\n    s = pd.Series(values, dtype=float)\n    filled = s.fillna(s.mean())\n    return [round(float(x), 1) for x in filled]",
    "grading": {
      "mode": "function",
      "functionName": "fill_with_mean",
      "testCases": [
        {
          "args": [
            [
              10,
              null,
              30
            ]
          ],
          "expected": [
            10.0,
            20.0,
            30.0
          ],
          "description": "평균 20.0으로 대체"
        },
        {
          "args": [
            [
              4,
              8,
              null
            ]
          ],
          "expected": [
            4.0,
            8.0,
            6.0
          ],
          "description": "평균 6.0으로 대체"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "fillna(mean) 접근 순서",
        "body": "s.fillna(s.mean())으로 결측치를 평균으로 채웁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `s.mean()` 입니다.",
        "codeExample": "s.mean()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `s.mean()` 를 적용해 보세요.",
        "codeExample": "s.mean()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef fill_with_mean(values):\n    s = pd.Series(values, dtype=float)\n    filled = s.fillna(s.mean())\n    return [round(float(x), 1) for x in filled]"
      }
    ],
    "sourceRef": "Python Lib D2A — fillna(mean)",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 결측치 0으로 채우기",
      "story": "결측치 평균값으로 채우기 (fillna)의 변형 연습 문제입니다.",
      "goal": "결측치를 0으로 채워 정수 리스트로 반환하는 fill_zero(values)를 작성하세요.",
      "providedData": "함수: fill_zero(...) · 입력 예시: [[5, null, 7]]",
      "expectedOutput": "fill_zero([5, null, 7]) == [5, 0, 7]",
      "starterCode": "import pandas as pd\n\ndef fill_zero(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef fill_zero(values):\n    return pd.Series(values).fillna(0).astype(int).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "fill_zero",
        "testCases": [
          {
            "args": [
              [
                5,
                null,
                7
              ]
            ],
            "expected": [
              5,
              0,
              7
            ],
            "description": "0 대체"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-5",
    "version": "5.0.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-base",
    "sectionTitle": "pandas Series · DataFrame · 결측치 처리",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "D2A 보스: 빈도표(value_counts) 최빈 카테고리",
    "conceptTag": "value_counts",
    "story": "pandas 기초 보스! 주문 로그에서 가장 많이 팔린 카테고리 이름을 찾아내세요.",
    "goal": "카테고리 문자열 리스트 categories에서 가장 빈도가 높은 카테고리 문자열을 반환하는 top_category(categories)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: top_category(...) · 입력 예시: [[\"potion\", \"sword\", \"potion\", \"shield\", \"potion\"]]",
    "expectedOutput": "top_category([\"potion\", \"sword\", \"potion\", \"shield\", \"potion\"]) == \"potion\"",
    "starterCode": "import pandas as pd\n\ndef top_category(categories):\n    vc = pd.Series(categories).value_counts()\n    return str(___)\n",
    "solutionCode": "import pandas as pd\n\ndef top_category(categories):\n    vc = pd.Series(categories).value_counts()\n    return str(vc.index[0])",
    "grading": {
      "mode": "function",
      "functionName": "top_category",
      "testCases": [
        {
          "args": [
            [
              "potion",
              "sword",
              "potion",
              "shield",
              "potion"
            ]
          ],
          "expected": "potion",
          "description": "potion 최빈"
        },
        {
          "args": [
            [
              "A",
              "B",
              "B"
            ]
          ],
          "expected": "B",
          "description": "B 최빈"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "value_counts 접근 순서",
        "body": "value_counts()는 내림차순 정렬되므로 첫 번째 인덱스 vc.index[0]가 최빈값입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `vc.index[0]` 입니다.",
        "codeExample": "vc.index[0]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `vc.index[0]` 를 적용해 보세요.",
        "codeExample": "vc.index[0]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef top_category(categories):\n    vc = pd.Series(categories).value_counts()\n    return str(vc.index[0])"
      }
    ],
    "sourceRef": "Python Lib D2A — value_counts",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 90,
    "variant": {
      "titleSuffix": "변형: 카테고리별 빈도 딕셔너리",
      "story": "D2A 보스: 빈도표(value_counts) 최빈 카테고리의 변형 연습 문제입니다.",
      "goal": "각 카테고리의 출현 횟수를 dict로 반환하는 count_map(categories)를 작성하세요.",
      "providedData": "함수: count_map(...) · 입력 예시: [[\"x\", \"y\", \"x\"]]",
      "expectedOutput": "count_map([\"x\", \"y\", \"x\"]) == {\"x\": 2, \"y\": 1}",
      "starterCode": "import pandas as pd\n\ndef count_map(categories):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef count_map(categories):\n    return {str(k): int(v) for k, v in pd.Series(categories).value_counts().items()}",
      "grading": {
        "mode": "function",
        "functionName": "count_map",
        "testCases": [
          {
            "args": [
              [
                "x",
                "y",
                "x"
              ]
            ],
            "expected": {
              "x": 2,
              "y": 1
            },
            "description": "빈도 dict"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "D2A 데이터 수호자",
      "title": "Python Lib D2A 보스",
      "maxHp": 180,
      "introLine": "value_counts 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D2-6",
    "version": "5.0.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-grp",
    "sectionTitle": "pandas 필터링 · groupby 집계 · 정렬/병합",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "DataFrame 다중 조건 필터링",
    "conceptTag": "불리언 필터링 (&)",
    "story": "pandas에서 여러 조건을 동시에 걸 때는 각 조건을 괄호로 묶고 & 연산자로 연결합니다.",
    "goal": "rows([{'name':..., 'dept':..., 'score':...}])에서 dept == target_dept이고 score >= min_score인 name 리스트를 반환하는 filter_members(rows, target_dept, min_score)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: filter_members(...) · 입력 예시: [[{\"name\": \"A\", \"dept\": \"AI\", \"score\": 90}, {\"name\": \"B\", \"dept\": \"AI\", \"score\": 60}, {\"name\": \"C\", \"dept\": \"WEB\", \"score\": 95}], \"AI\", 80]",
    "expectedOutput": "filter_members([{\"name\": \"A\", \"dept\": \"AI\", \"score\": 90}, {\"name\": \"B\", \"dept\": \"AI\", \"score\": 60}, {\"name\": \"C\", \"dept\": \"WEB\", \"score\": 95}], \"AI\", 80) == [\"A\"]",
    "starterCode": "import pandas as pd\n\ndef filter_members(rows, target_dept, min_score):\n    df = pd.DataFrame(rows)\n    sub = df[___]\n    return sub['name'].tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef filter_members(rows, target_dept, min_score):\n    df = pd.DataFrame(rows)\n    sub = df[(df['dept'] == target_dept) & (df['score'] >= min_score)]\n    return sub['name'].tolist()",
    "grading": {
      "mode": "function",
      "functionName": "filter_members",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "A",
                "dept": "AI",
                "score": 90
              },
              {
                "name": "B",
                "dept": "AI",
                "score": 60
              },
              {
                "name": "C",
                "dept": "WEB",
                "score": 95
              }
            ],
            "AI",
            80
          ],
          "expected": [
            "A"
          ],
          "description": "AI & 80이상"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "불리언 필터링 (&) 접근 순서",
        "body": "(df['dept'] == target_dept) & (df['score'] >= min_score) 형태로 괄호를 꼭 감쌉니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `(df['dept'] == target_dept) & (df['score'] >= min_score)` 입니다.",
        "codeExample": "(df['dept'] == target_dept) & (df['score'] >= min_score)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `(df['dept'] == target_dept) & (df['score'] >= min_score)` 를 적용해 보세요.",
        "codeExample": "(df['dept'] == target_dept) & (df['score'] >= min_score)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef filter_members(rows, target_dept, min_score):\n    df = pd.DataFrame(rows)\n    sub = df[(df['dept'] == target_dept) & (df['score'] >= min_score)]\n    return sub['name'].tolist()"
      }
    ],
    "sourceRef": "Python Lib D2B — 불리언 필터링 (&)",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 점수 구간 필터",
      "story": "DataFrame 다중 조건 필터링의 변형 연습 문제입니다.",
      "goal": "score가 lo 이상 hi 이하인 name 리스트를 반환하는 score_between(rows, lo, hi)를 작성하세요.",
      "providedData": "함수: score_between(...) · 입력 예시: [[{\"name\": \"A\", \"score\": 75}, {\"name\": \"B\", \"score\": 50}, {\"name\": \"C\", \"score\": 85}], 70, 90]",
      "expectedOutput": "score_between([{\"name\": \"A\", \"score\": 75}, {\"name\": \"B\", \"score\": 50}, {\"name\": \"C\", \"score\": 85}], 70, 90) == [\"A\", \"C\"]",
      "starterCode": "import pandas as pd\n\ndef score_between(rows, lo, hi):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef score_between(rows, lo, hi):\n    df = pd.DataFrame(rows)\n    return df[df['score'].between(lo, hi)]['name'].tolist()",
      "grading": {
        "mode": "function",
        "functionName": "score_between",
        "testCases": [
          {
            "args": [
              [
                {
                  "name": "A",
                  "score": 75
                },
                {
                  "name": "B",
                  "score": 50
                },
                {
                  "name": "C",
                  "score": 85
                }
              ],
              70,
              90
            ],
            "expected": [
              "A",
              "C"
            ],
            "description": "70~90 구간"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-7",
    "version": "5.0.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-grp",
    "sectionTitle": "pandas 필터링 · groupby 집계 · 정렬/병합",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "groupby로 그룹별 합계 집계",
    "conceptTag": "groupby().sum()",
    "story": "SQL의 GROUP BY처럼 pandas에서도 groupby로 부서·카테고리별 매출 합계를 구합니다.",
    "goal": "rows([{'cat':..., 'amt':...}])에서 카테고리별 amt 합계를 dict로 반환하는 sum_by_cat(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: sum_by_cat(...) · 입력 예시: [[{\"cat\": \"A\", \"amt\": 10}, {\"cat\": \"B\", \"amt\": 20}, {\"cat\": \"A\", \"amt\": 30}]]",
    "expectedOutput": "sum_by_cat([{\"cat\": \"A\", \"amt\": 10}, {\"cat\": \"B\", \"amt\": 20}, {\"cat\": \"A\", \"amt\": 30}]) == {\"A\": 40, \"B\": 20}",
    "starterCode": "import pandas as pd\n\ndef sum_by_cat(rows):\n    df = pd.DataFrame(rows)\n    grouped = df.groupby('cat')['amt'].___\n    return {str(k): int(v) for k, v in grouped.items()}\n",
    "solutionCode": "import pandas as pd\n\ndef sum_by_cat(rows):\n    df = pd.DataFrame(rows)\n    grouped = df.groupby('cat')['amt'].sum()\n    return {str(k): int(v) for k, v in grouped.items()}",
    "grading": {
      "mode": "function",
      "functionName": "sum_by_cat",
      "testCases": [
        {
          "args": [
            [
              {
                "cat": "A",
                "amt": 10
              },
              {
                "cat": "B",
                "amt": 20
              },
              {
                "cat": "A",
                "amt": 30
              }
            ]
          ],
          "expected": {
            "A": 40,
            "B": 20
          },
          "description": "카테고리별 합계"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "groupby().sum() 접근 순서",
        "body": "df.groupby('cat')['amt'].sum()을 호출합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `sum()` 입니다.",
        "codeExample": "sum()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `sum()` 를 적용해 보세요.",
        "codeExample": "sum()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef sum_by_cat(rows):\n    df = pd.DataFrame(rows)\n    grouped = df.groupby('cat')['amt'].sum()\n    return {str(k): int(v) for k, v in grouped.items()}"
      }
    ],
    "sourceRef": "Python Lib D2B — groupby().sum()",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 그룹별 평균",
      "story": "groupby로 그룹별 합계 집계의 변형 연습 문제입니다.",
      "goal": "카테고리별 amt 평균(소수 1자리) dict를 반환하는 mean_by_cat(rows)를 작성하세요.",
      "providedData": "함수: mean_by_cat(...) · 입력 예시: [[{\"cat\": \"A\", \"amt\": 10}, {\"cat\": \"A\", \"amt\": 20}, {\"cat\": \"B\", \"amt\": 30}]]",
      "expectedOutput": "mean_by_cat([{\"cat\": \"A\", \"amt\": 10}, {\"cat\": \"A\", \"amt\": 20}, {\"cat\": \"B\", \"amt\": 30}]) == {\"A\": 15.0, \"B\": 30.0}",
      "starterCode": "import pandas as pd\n\ndef mean_by_cat(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef mean_by_cat(rows):\n    df = pd.DataFrame(rows)\n    g = df.groupby('cat')['amt'].mean()\n    return {str(k): round(float(v), 1) for k, v in g.items()}",
      "grading": {
        "mode": "function",
        "functionName": "mean_by_cat",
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
                  "amt": 20
                },
                {
                  "cat": "B",
                  "amt": 30
                }
              ]
            ],
            "expected": {
              "A": 15.0,
              "B": 30.0
            },
            "description": "그룹별 평균"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-8",
    "version": "5.0.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-grp",
    "sectionTitle": "pandas 필터링 · groupby 집계 · 정렬/병합",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "다중 기준 정렬과 상위 N건 (sort_values)",
    "conceptTag": "sort_values · head",
    "story": "점수 내림차순, 동점이면 이름 오름차순으로 정렬해 상위 k명을 뽑습니다.",
    "goal": "rows([{'name':..., 'score':...}])를 score 내림차순, name 오름차순 정렬 후 상위 k명의 name 리스트를 반환하는 top_k_names(rows, k)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: top_k_names(...) · 입력 예시: [[{\"name\": \"Kim\", \"score\": 90}, {\"name\": \"Ahn\", \"score\": 90}, {\"name\": \"Park\", \"score\": 95}], 2]",
    "expectedOutput": "top_k_names([{\"name\": \"Kim\", \"score\": 90}, {\"name\": \"Ahn\", \"score\": 90}, {\"name\": \"Park\", \"score\": 95}], 2) == [\"Park\", \"Ahn\"]",
    "starterCode": "import pandas as pd\n\ndef top_k_names(rows, k):\n    df = pd.DataFrame(rows)\n    ranked = df.sort_values(by=['score', 'name'], ascending=___)\n    return ranked['name'].head(k).tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef top_k_names(rows, k):\n    df = pd.DataFrame(rows)\n    ranked = df.sort_values(by=['score', 'name'], ascending=[False, True])\n    return ranked['name'].head(k).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "top_k_names",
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
            ],
            2
          ],
          "expected": [
            "Park",
            "Ahn"
          ],
          "description": "동점 시 이름 오름차순"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "sort_values · head 접근 순서",
        "body": "ascending=[False, True]로 컬럼별 정렬 방향을 지정합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `[False, True]` 입니다.",
        "codeExample": "[False, True]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `[False, True]` 를 적용해 보세요.",
        "codeExample": "[False, True]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef top_k_names(rows, k):\n    df = pd.DataFrame(rows)\n    ranked = df.sort_values(by=['score', 'name'], ascending=[False, True])\n    return ranked['name'].head(k).tolist()"
      }
    ],
    "sourceRef": "Python Lib D2B — sort_values · head",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 최하위 k명",
      "story": "다중 기준 정렬과 상위 N건 (sort_values)의 변형 연습 문제입니다.",
      "goal": "score 오름차순 상위 k명의 name 리스트를 반환하는 bottom_k_names(rows, k)를 작성하세요.",
      "providedData": "함수: bottom_k_names(...) · 입력 예시: [[{\"name\": \"A\", \"score\": 50}, {\"name\": \"B\", \"score\": 80}, {\"name\": \"C\", \"score\": 30}], 2]",
      "expectedOutput": "bottom_k_names([{\"name\": \"A\", \"score\": 50}, {\"name\": \"B\", \"score\": 80}, {\"name\": \"C\", \"score\": 30}], 2) == [\"C\", \"A\"]",
      "starterCode": "import pandas as pd\n\ndef bottom_k_names(rows, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef bottom_k_names(rows, k):\n    df = pd.DataFrame(rows).sort_values(['score', 'name'], ascending=[True, True])\n    return df['name'].head(k).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "bottom_k_names",
        "testCases": [
          {
            "args": [
              [
                {
                  "name": "A",
                  "score": 50
                },
                {
                  "name": "B",
                  "score": 80
                },
                {
                  "name": "C",
                  "score": 30
                }
              ],
              2
            ],
            "expected": [
              "C",
              "A"
            ],
            "description": "하위 2명"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-9",
    "version": "5.0.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-grp",
    "sectionTitle": "pandas 필터링 · groupby 집계 · 정렬/병합",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "두 DataFrame 병합 (pd.merge)",
    "conceptTag": "pd.merge (INNER JOIN)",
    "story": "사용자 테이블과 주문 테이블을 user_id 기준으로 병합해 사용자별 주문 총액을 계산합니다.",
    "goal": "users([{'uid':..., 'name':...}])와 orders([{'uid':..., 'amt':...}])를 pd.merge로 병합해 name별 amt 합계 dict를 반환하는 user_order_totals(users, orders)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: user_order_totals(...) · 입력 예시: [[{\"uid\": 1, \"name\": \"Ria\"}, {\"uid\": 2, \"name\": \"Kyle\"}], [{\"uid\": 1, \"amt\": 100}, {\"uid\": 1, \"amt\": 50}, {\"uid\": 2, \"amt\": 80}]]",
    "expectedOutput": "user_order_totals([{\"uid\": 1, \"name\": \"Ria\"}, {\"uid\": 2, \"name\": \"Kyle\"}], [{\"uid\": 1, \"amt\": 100}, {\"uid\": 1, \"amt\": 50}, {\"uid\": 2, \"amt\": 80}]) == {\"Kyle\": 80, \"Ria\": 150}",
    "starterCode": "import pandas as pd\n\ndef user_order_totals(users, orders):\n    u = pd.DataFrame(users)\n    o = pd.DataFrame(orders)\n    m = pd.merge(u, o, on=___)\n    g = m.groupby('name')['amt'].sum()\n    return {str(k): int(v) for k, v in g.items()}\n",
    "solutionCode": "import pandas as pd\n\ndef user_order_totals(users, orders):\n    u = pd.DataFrame(users)\n    o = pd.DataFrame(orders)\n    m = pd.merge(u, o, on='uid')\n    g = m.groupby('name')['amt'].sum()\n    return {str(k): int(v) for k, v in g.items()}",
    "grading": {
      "mode": "function",
      "functionName": "user_order_totals",
      "testCases": [
        {
          "args": [
            [
              {
                "uid": 1,
                "name": "Ria"
              },
              {
                "uid": 2,
                "name": "Kyle"
              }
            ],
            [
              {
                "uid": 1,
                "amt": 100
              },
              {
                "uid": 1,
                "amt": 50
              },
              {
                "uid": 2,
                "amt": 80
              }
            ]
          ],
          "expected": {
            "Kyle": 80,
            "Ria": 150
          },
          "description": "병합 후 합계"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pd.merge (INNER JOIN) 접근 순서",
        "body": "공통 키 컬럼 'uid'로 pd.merge(u, o, on='uid')를 실행합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `'uid'` 입니다.",
        "codeExample": "'uid'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `'uid'` 를 적용해 보세요.",
        "codeExample": "'uid'"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef user_order_totals(users, orders):\n    u = pd.DataFrame(users)\n    o = pd.DataFrame(orders)\n    m = pd.merge(u, o, on='uid')\n    g = m.groupby('name')['amt'].sum()\n    return {str(k): int(v) for k, v in g.items()}"
      }
    ],
    "sourceRef": "Python Lib D2B — pd.merge (INNER JOIN)",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 두 테이블 세로 합치기(concat)",
      "story": "두 DataFrame 병합 (pd.merge)의 변형 연습 문제입니다.",
      "goal": "두 rows 리스트를 pd.concat으로 합친 총 행 수를 반환하는 concat_count(r1, r2)를 작성하세요.",
      "providedData": "함수: concat_count(...) · 입력 예시: [[{\"a\": 1}], [{\"a\": 2}, {\"a\": 3}]]",
      "expectedOutput": "concat_count([{\"a\": 1}], [{\"a\": 2}, {\"a\": 3}]) == 3",
      "starterCode": "import pandas as pd\n\ndef concat_count(r1, r2):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef concat_count(r1, r2):\n    return int(len(pd.concat([pd.DataFrame(r1), pd.DataFrame(r2)], ignore_index=True)))",
      "grading": {
        "mode": "function",
        "functionName": "concat_count",
        "testCases": [
          {
            "args": [
              [
                {
                  "a": 1
                }
              ],
              [
                {
                  "a": 2
                },
                {
                  "a": 3
                }
              ]
            ],
            "expected": 3,
            "description": "총 3행"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-10",
    "version": "5.0.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-grp",
    "sectionTitle": "pandas 필터링 · groupby 집계 · 정렬/병합",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "D2B 보스: 중복 제거와 부서별 최우수 인원 집계",
    "conceptTag": "drop_duplicates · groupby",
    "story": "pandas 초급 최종 보스! 중복 제출 로그를 정리하고 부서별 평균 점수를 계산하세요.",
    "goal": "rows([{'id':..., 'dept':..., 'score':...}])에서 id 기준 마지막 제출(keep='last')만 남긴 뒤 dept별 score 평균(소수 1자리) dict를 반환하는 clean_dept_avg(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: clean_dept_avg(...) · 입력 예시: [[{\"id\": 1, \"dept\": \"A\", \"score\": 50}, {\"id\": 1, \"dept\": \"A\", \"score\": 90}, {\"id\": 2, \"dept\": \"A\", \"score\": 70}]]",
    "expectedOutput": "clean_dept_avg([{\"id\": 1, \"dept\": \"A\", \"score\": 50}, {\"id\": 1, \"dept\": \"A\", \"score\": 90}, {\"id\": 2, \"dept\": \"A\", \"score\": 70}]) == {\"A\": 80.0}",
    "starterCode": "import pandas as pd\n\ndef clean_dept_avg(rows):\n    df = pd.DataFrame(rows).drop_duplicates(subset=['id'], keep=___)\n    g = df.groupby('dept')['score'].mean()\n    return {str(k): round(float(v), 1) for k, v in g.items()}\n",
    "solutionCode": "import pandas as pd\n\ndef clean_dept_avg(rows):\n    df = pd.DataFrame(rows).drop_duplicates(subset=['id'], keep='last')\n    g = df.groupby('dept')['score'].mean()\n    return {str(k): round(float(v), 1) for k, v in g.items()}",
    "grading": {
      "mode": "function",
      "functionName": "clean_dept_avg",
      "testCases": [
        {
          "args": [
            [
              {
                "id": 1,
                "dept": "A",
                "score": 50
              },
              {
                "id": 1,
                "dept": "A",
                "score": 90
              },
              {
                "id": 2,
                "dept": "A",
                "score": 70
              }
            ]
          ],
          "expected": {
            "A": 80.0
          },
          "description": "중복 제거 후 (90+70)/2=80.0"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "drop_duplicates · groupby 접근 순서",
        "body": "drop_duplicates(subset=['id'], keep='last')로 최신 제출만 남깁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `'last'` 입니다.",
        "codeExample": "'last'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `'last'` 를 적용해 보세요.",
        "codeExample": "'last'"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef clean_dept_avg(rows):\n    df = pd.DataFrame(rows).drop_duplicates(subset=['id'], keep='last')\n    g = df.groupby('dept')['score'].mean()\n    return {str(k): round(float(v), 1) for k, v in g.items()}"
      }
    ],
    "sourceRef": "Python Lib D2B — drop_duplicates · groupby",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 90,
    "variant": {
      "titleSuffix": "변형: 첫 제출만 유지",
      "story": "D2B 보스: 중복 제거와 부서별 최우수 인원 집계의 변형 연습 문제입니다.",
      "goal": "keep='first'로 첫 제출만 남겨 총합을 반환하는 first_sum(rows)를 작성하세요.",
      "providedData": "함수: first_sum(...) · 입력 예시: [[{\"id\": 1, \"score\": 40}, {\"id\": 1, \"score\": 90}, {\"id\": 2, \"score\": 60}]]",
      "expectedOutput": "first_sum([{\"id\": 1, \"score\": 40}, {\"id\": 1, \"score\": 90}, {\"id\": 2, \"score\": 60}]) == 100",
      "starterCode": "import pandas as pd\n\ndef first_sum(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef first_sum(rows):\n    df = pd.DataFrame(rows).drop_duplicates(subset=['id'], keep='first')\n    return int(df['score'].sum())",
      "grading": {
        "mode": "function",
        "functionName": "first_sum",
        "testCases": [
          {
            "args": [
              [
                {
                  "id": 1,
                  "score": 40
                },
                {
                  "id": 1,
                  "score": 90
                },
                {
                  "id": 2,
                  "score": 60
                }
              ]
            ],
            "expected": 100,
            "description": "40+60=100"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "D2A 데이터 수호자",
      "title": "Python Lib D2A 보스",
      "maxHp": 180,
      "introLine": "drop_duplicates · groupby 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D2-11",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-sel",
    "sectionTitle": "pandas loc/iloc · isin · 컬럼 정리 · 형변환",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "iloc으로 특정 행 범위 슬라이싱",
    "conceptTag": "df.iloc",
    "story": "DataFrame에서 0부터 시작하는 정수 위치 기반으로 행과 열을 자를 때는 iloc을 씁니다.",
    "goal": "rows 리스트로 DataFrame을 만든 뒤 start 이상 end 미만 행의 'name' 컬럼 리스트를 iloc으로 반환하는 slice_names(rows, start, end)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: slice_names(...) · 입력 예시: [[{\"name\": \"A\"}, {\"name\": \"B\"}, {\"name\": \"C\"}, {\"name\": \"D\"}], 1, 3]",
    "expectedOutput": "slice_names([{\"name\": \"A\"}, {\"name\": \"B\"}, {\"name\": \"C\"}, {\"name\": \"D\"}], 1, 3) == [\"B\", \"C\"]",
    "starterCode": "import pandas as pd\n\ndef slice_names(rows, start, end):\n    df = pd.DataFrame(rows)\n    return df.___[start:end]['name'].tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef slice_names(rows, start, end):\n    df = pd.DataFrame(rows)\n    return df.iloc[start:end]['name'].tolist()",
    "grading": {
      "mode": "function",
      "functionName": "slice_names",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "A"
              },
              {
                "name": "B"
              },
              {
                "name": "C"
              },
              {
                "name": "D"
              }
            ],
            1,
            3
          ],
          "expected": [
            "B",
            "C"
          ],
          "description": "1~2번 행"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "df.iloc 접근 순서",
        "body": "정수 위치 기반 슬라이싱 접근자는 .iloc 입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `iloc` 입니다.",
        "codeExample": "iloc"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `iloc` 를 적용해 보세요.",
        "codeExample": "iloc"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef slice_names(rows, start, end):\n    df = pd.DataFrame(rows)\n    return df.iloc[start:end]['name'].tolist()"
      }
    ],
    "sourceRef": "Python Lib D2C — df.iloc",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: 마지막 2행 조회(tail)",
      "story": "iloc으로 특정 행 범위 슬라이싱의 변형 연습 문제입니다.",
      "goal": "마지막 k행의 name 리스트를 반환하는 last_names(rows, k)를 작성하세요.",
      "providedData": "함수: last_names(...) · 입력 예시: [[{\"name\": \"A\"}, {\"name\": \"B\"}, {\"name\": \"C\"}], 2]",
      "expectedOutput": "last_names([{\"name\": \"A\"}, {\"name\": \"B\"}, {\"name\": \"C\"}], 2) == [\"B\", \"C\"]",
      "starterCode": "import pandas as pd\n\ndef last_names(rows, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef last_names(rows, k):\n    return pd.DataFrame(rows).tail(k)['name'].tolist()",
      "grading": {
        "mode": "function",
        "functionName": "last_names",
        "testCases": [
          {
            "args": [
              [
                {
                  "name": "A"
                },
                {
                  "name": "B"
                },
                {
                  "name": "C"
                }
              ],
              2
            ],
            "expected": [
              "B",
              "C"
            ],
            "description": "마지막 2행"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-12",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-sel",
    "sectionTitle": "pandas loc/iloc · isin · 컬럼 정리 · 형변환",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "포함 여부 필터링 (isin)",
    "conceptTag": "Series.isin()",
    "story": "여러 허용 값 중 하나에 해당하는 행만 걸러낼 때는 OR(|)를 반복하는 대신 .isin(목록)을 씁니다.",
    "goal": "rows([{'name':..., 'dept':...}])에서 dept가 allowed 리스트에 포함된 name 리스트를 반환하는 filter_depts(rows, allowed)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: filter_depts(...) · 입력 예시: [[{\"name\": \"A\", \"dept\": \"AI\"}, {\"name\": \"B\", \"dept\": \"HR\"}, {\"name\": \"C\", \"dept\": \"DATA\"}], [\"AI\", \"DATA\"]]",
    "expectedOutput": "filter_depts([{\"name\": \"A\", \"dept\": \"AI\"}, {\"name\": \"B\", \"dept\": \"HR\"}, {\"name\": \"C\", \"dept\": \"DATA\"}], [\"AI\", \"DATA\"]) == [\"A\", \"C\"]",
    "starterCode": "import pandas as pd\n\ndef filter_depts(rows, allowed):\n    df = pd.DataFrame(rows)\n    return df[df['dept'].___(allowed)]['name'].tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef filter_depts(rows, allowed):\n    df = pd.DataFrame(rows)\n    return df[df['dept'].isin(allowed)]['name'].tolist()",
    "grading": {
      "mode": "function",
      "functionName": "filter_depts",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "A",
                "dept": "AI"
              },
              {
                "name": "B",
                "dept": "HR"
              },
              {
                "name": "C",
                "dept": "DATA"
              }
            ],
            [
              "AI",
              "DATA"
            ]
          ],
          "expected": [
            "A",
            "C"
          ],
          "description": "AI·DATA 부서"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Series.isin() 접근 순서",
        "body": "목록 포함 필터링 메서드는 .isin(allowed)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `isin` 입니다.",
        "codeExample": "isin"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `isin` 를 적용해 보세요.",
        "codeExample": "isin"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef filter_depts(rows, allowed):\n    df = pd.DataFrame(rows)\n    return df[df['dept'].isin(allowed)]['name'].tolist()"
      }
    ],
    "sourceRef": "Python Lib D2C — Series.isin()",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: 제외 필터링 (~isin)",
      "story": "포함 여부 필터링 (isin)의 변형 연습 문제입니다.",
      "goal": "excluded 부서를 제외한 name 리스트를 반환하는 exclude_depts(rows, excluded)를 작성하세요.",
      "providedData": "함수: exclude_depts(...) · 입력 예시: [[{\"name\": \"A\", \"dept\": \"AI\"}, {\"name\": \"B\", \"dept\": \"HR\"}], [\"HR\"]]",
      "expectedOutput": "exclude_depts([{\"name\": \"A\", \"dept\": \"AI\"}, {\"name\": \"B\", \"dept\": \"HR\"}], [\"HR\"]) == [\"A\"]",
      "starterCode": "import pandas as pd\n\ndef exclude_depts(rows, excluded):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef exclude_depts(rows, excluded):\n    df = pd.DataFrame(rows)\n    return df[~df['dept'].isin(excluded)]['name'].tolist()",
      "grading": {
        "mode": "function",
        "functionName": "exclude_depts",
        "testCases": [
          {
            "args": [
              [
                {
                  "name": "A",
                  "dept": "AI"
                },
                {
                  "name": "B",
                  "dept": "HR"
                }
              ],
              [
                "HR"
              ]
            ],
            "expected": [
              "A"
            ],
            "description": "HR 제외"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-13",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-sel",
    "sectionTitle": "pandas loc/iloc · isin · 컬럼 정리 · 형변환",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "컬럼 이름 변경 (rename)과 컬럼 삭제 (drop)",
    "conceptTag": "df.rename · df.drop",
    "story": "외부 CSV 파일의 불친절한 영문 컬럼명을 깔끔한 이름으로 바꾸고 불필요한 컬럼을 제거합니다.",
    "goal": "rows([{'amt':..., 'tmp':...}])에서 'amt'를 'amount'로 rename하고 'tmp'를 drop한 뒤 컬럼명 리스트를 반환하는 clean_columns(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: clean_columns(...) · 입력 예시: [[{\"amt\": 100, \"tmp\": 0}]]",
    "expectedOutput": "clean_columns([{\"amt\": 100, \"tmp\": 0}]) == [\"amount\"]",
    "starterCode": "import pandas as pd\n\ndef clean_columns(rows):\n    df = pd.DataFrame(rows)\n    df = df.rename(columns={'amt': 'amount'}).drop(columns=[___])\n    return df.columns.tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef clean_columns(rows):\n    df = pd.DataFrame(rows)\n    df = df.rename(columns={'amt': 'amount'}).drop(columns=['tmp'])\n    return df.columns.tolist()",
    "grading": {
      "mode": "function",
      "functionName": "clean_columns",
      "testCases": [
        {
          "args": [
            [
              {
                "amt": 100,
                "tmp": 0
              }
            ]
          ],
          "expected": [
            "amount"
          ],
          "description": "컬럼 정리"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "df.rename · df.drop 접근 순서",
        "body": "삭제할 컬럼명 'tmp'를 drop(columns=['tmp'])에 넘깁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `'tmp'` 입니다.",
        "codeExample": "'tmp'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `'tmp'` 를 적용해 보세요.",
        "codeExample": "'tmp'"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef clean_columns(rows):\n    df = pd.DataFrame(rows)\n    df = df.rename(columns={'amt': 'amount'}).drop(columns=['tmp'])\n    return df.columns.tolist()"
      }
    ],
    "sourceRef": "Python Lib D2C — df.rename · df.drop",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: 전체 컬럼 소문자 변환",
      "story": "컬럼 이름 변경 (rename)과 컬럼 삭제 (drop)의 변형 연습 문제입니다.",
      "goal": "모든 컬럼명을 소문자로 바꾼 리스트를 반환하는 lower_cols(rows)를 작성하세요.",
      "providedData": "함수: lower_cols(...) · 입력 예시: [[{\"ID\": 1, \"NAME\": \"A\"}]]",
      "expectedOutput": "lower_cols([{\"ID\": 1, \"NAME\": \"A\"}]) == [\"id\", \"name\"]",
      "starterCode": "import pandas as pd\n\ndef lower_cols(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef lower_cols(rows):\n    df = pd.DataFrame(rows)\n    return [c.lower() for c in df.columns]",
      "grading": {
        "mode": "function",
        "functionName": "lower_cols",
        "testCases": [
          {
            "args": [
              [
                {
                  "ID": 1,
                  "NAME": "A"
                }
              ]
            ],
            "expected": [
              "id",
              "name"
            ],
            "description": "소문자 컬럼"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-14",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-sel",
    "sectionTitle": "pandas loc/iloc · isin · 컬럼 정리 · 형변환",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "문자열 숫자를 정수로 형변환 (astype)",
    "conceptTag": "astype(int)",
    "story": "CSV에서 문자열('100', '250')로 읽힌 가격 컬럼을 정수형으로 변환해 합산합니다.",
    "goal": "문자열 숫자 리스트 str_nums를 pd.Series로 만들고 astype(int)로 변환한 합계(int)를 반환하는 sum_str_nums(str_nums)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: sum_str_nums(...) · 입력 예시: [[\"100\", \"250\", \"50\"]]",
    "expectedOutput": "sum_str_nums([\"100\", \"250\", \"50\"]) == 400",
    "starterCode": "import pandas as pd\n\ndef sum_str_nums(str_nums):\n    s = pd.Series(str_nums).___(int)\n    return int(s.sum())\n",
    "solutionCode": "import pandas as pd\n\ndef sum_str_nums(str_nums):\n    s = pd.Series(str_nums).astype(int)\n    return int(s.sum())",
    "grading": {
      "mode": "function",
      "functionName": "sum_str_nums",
      "testCases": [
        {
          "args": [
            [
              "100",
              "250",
              "50"
            ]
          ],
          "expected": 400,
          "description": "합 400"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "astype(int) 접근 순서",
        "body": "Series 형변환 메서드는 .astype(int)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `astype` 입니다.",
        "codeExample": "astype"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `astype` 를 적용해 보세요.",
        "codeExample": "astype"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef sum_str_nums(str_nums):\n    s = pd.Series(str_nums).astype(int)\n    return int(s.sum())"
      }
    ],
    "sourceRef": "Python Lib D2C — astype(int)",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: 안전 숫자 변환 (to_numeric)",
      "story": "문자열 숫자를 정수로 형변환 (astype)의 변형 연습 문제입니다.",
      "goal": "숫자가 아닌 값을 NaN 처리(errors='coerce') 후 합계를 반환하는 safe_num_sum(vals)를 작성하세요.",
      "providedData": "함수: safe_num_sum(...) · 입력 예시: [[\"10\", \"err\", \"20\"]]",
      "expectedOutput": "safe_num_sum([\"10\", \"err\", \"20\"]) == 30",
      "starterCode": "import pandas as pd\n\ndef safe_num_sum(vals):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef safe_num_sum(vals):\n    return int(pd.to_numeric(pd.Series(vals), errors='coerce').fillna(0).sum())",
      "grading": {
        "mode": "function",
        "functionName": "safe_num_sum",
        "testCases": [
          {
            "args": [
              [
                "10",
                "err",
                "20"
              ]
            ],
            "expected": 30,
            "description": "오류 무시 합 30"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-15",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-sel",
    "sectionTitle": "pandas loc/iloc · isin · 컬럼 정리 · 형변환",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "D2C 보스: loc 조건 수정(결측/음수 보정)",
    "conceptTag": "df.loc[조건, 컬럼] =",
    "story": "특정 조건을 만족하는 행의 특정 컬럼 값만 안전하게 덮어쓸 때는 df.loc[조건, 컬럼]을 씁니다.",
    "goal": "rows([{'name':..., 'score':...}])에서 score < 0인 행의 score를 0으로 보정한 뒤 전체 score 합계를 반환하는 fix_negative_scores(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: fix_negative_scores(...) · 입력 예시: [[{\"name\": \"A\", \"score\": 80}, {\"name\": \"B\", \"score\": -10}, {\"name\": \"C\", \"score\": 20}]]",
    "expectedOutput": "fix_negative_scores([{\"name\": \"A\", \"score\": 80}, {\"name\": \"B\", \"score\": -10}, {\"name\": \"C\", \"score\": 20}]) == 100",
    "starterCode": "import pandas as pd\n\ndef fix_negative_scores(rows):\n    df = pd.DataFrame(rows)\n    df.___[df['score'] < 0, 'score'] = 0\n    return int(df['score'].sum())\n",
    "solutionCode": "import pandas as pd\n\ndef fix_negative_scores(rows):\n    df = pd.DataFrame(rows)\n    df.loc[df['score'] < 0, 'score'] = 0\n    return int(df['score'].sum())",
    "grading": {
      "mode": "function",
      "functionName": "fix_negative_scores",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "A",
                "score": 80
              },
              {
                "name": "B",
                "score": -10
              },
              {
                "name": "C",
                "score": 20
              }
            ]
          ],
          "expected": 100,
          "description": "음수 0 보정 후 100"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "df.loc[조건, 컬럼] = 접근 순서",
        "body": "조건부 값 대입은 df.loc[행조건, 컬럼] = 값 패턴을 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `loc` 입니다.",
        "codeExample": "loc"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `loc` 를 적용해 보세요.",
        "codeExample": "loc"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef fix_negative_scores(rows):\n    df = pd.DataFrame(rows)\n    df.loc[df['score'] < 0, 'score'] = 0\n    return int(df['score'].sum())"
      }
    ],
    "sourceRef": "Python Lib D2C — df.loc[조건, 컬럼] =",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 100점 초과 상한 보정",
      "story": "D2C 보스: loc 조건 수정(결측/음수 보정)의 변형 연습 문제입니다.",
      "goal": "score > 100을 100으로 보정한 합계를 반환하는 cap_scores(rows)를 작성하세요.",
      "providedData": "함수: cap_scores(...) · 입력 예시: [[{\"score\": 120}, {\"score\": 80}]]",
      "expectedOutput": "cap_scores([{\"score\": 120}, {\"score\": 80}]) == 180",
      "starterCode": "import pandas as pd\n\ndef cap_scores(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef cap_scores(rows):\n    df = pd.DataFrame(rows)\n    df.loc[df['score'] > 100, 'score'] = 100\n    return int(df['score'].sum())",
      "grading": {
        "mode": "function",
        "functionName": "cap_scores",
        "testCases": [
          {
            "args": [
              [
                {
                  "score": 120
                },
                {
                  "score": 80
                }
              ]
            ],
            "expected": 180,
            "description": "100+80=180"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "D2C 데이터 수호자",
      "title": "Python Lib D2C 보스",
      "maxHp": 190,
      "introLine": "df.loc[조건, 컬럼] = 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D2-16",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-str",
    "sectionTitle": "pandas 문자열(.str) 정제 · map · apply 변환",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "pandas 문자열 공백 제거·대문자 통일 (.str)",
    "conceptTag": ".str.strip().str.upper()",
    "story": "pandas의 .str 접근자를 쓰면 컬럼 전체 문자열을 한 번에 정제할 수 있습니다.",
    "goal": "문자열 리스트 names의 앞뒤 공백을 제거하고 대문자로 통일한 리스트를 반환하는 normalize_names(names)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: normalize_names(...) · 입력 예시: [[\"  ria \", \"Kyle  \"]]",
    "expectedOutput": "normalize_names([\"  ria \", \"Kyle  \"]) == [\"RIA\", \"KYLE\"]",
    "starterCode": "import pandas as pd\n\ndef normalize_names(names):\n    s = pd.Series(names)\n    return s.str.strip().___().tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef normalize_names(names):\n    s = pd.Series(names)\n    return s.str.strip().str.upper().tolist()",
    "grading": {
      "mode": "function",
      "functionName": "normalize_names",
      "testCases": [
        {
          "args": [
            [
              "  ria ",
              "Kyle  "
            ]
          ],
          "expected": [
            "RIA",
            "KYLE"
          ],
          "description": "공백제거+대문자"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": ".str.strip().str.upper() 접근 순서",
        "body": ".str.strip() 뒤에 .str.upper()를 체이닝합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `str.upper` 입니다.",
        "codeExample": "str.upper"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `str.upper` 를 적용해 보세요.",
        "codeExample": "str.upper"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef normalize_names(names):\n    s = pd.Series(names)\n    return s.str.strip().str.upper().tolist()"
      }
    ],
    "sourceRef": "Python Lib D2D — .str.strip().str.upper()",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: 문자열 치환 (.str.replace)",
      "story": "pandas 문자열 공백 제거·대문자 통일 (.str)의 변형 연습 문제입니다.",
      "goal": "'-'를 ''로 제거한 전화번호 리스트를 반환하는 clean_phones(phones)를 작성하세요.",
      "providedData": "함수: clean_phones(...) · 입력 예시: [[\"010-1234-5678\"]]",
      "expectedOutput": "clean_phones([\"010-1234-5678\"]) == [\"01012345678\"]",
      "starterCode": "import pandas as pd\n\ndef clean_phones(phones):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef clean_phones(phones):\n    return pd.Series(phones).str.replace('-', '', regex=False).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "clean_phones",
        "testCases": [
          {
            "args": [
              [
                "010-1234-5678"
              ]
            ],
            "expected": [
              "01012345678"
            ],
            "description": "하이픈 제거"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-17",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-str",
    "sectionTitle": "pandas 문자열(.str) 정제 · map · apply 변환",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "키워드 포함 행 검색 (.str.contains)",
    "conceptTag": ".str.contains()",
    "story": "상품명 컬럼에서 특정 키워드가 들어간 행만 빠르게 검색할 때 .str.contains()를 사용합니다.",
    "goal": "문자열 리스트 titles에서 keyword가 포함된 항목 개수를 정수로 반환하는 count_keyword(titles, keyword)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: count_keyword(...) · 입력 예시: [[\"Python 기초\", \"SQL 입문\", \"PYTHON 고급\"], \"python\"]",
    "expectedOutput": "count_keyword([\"Python 기초\", \"SQL 입문\", \"PYTHON 고급\"], \"python\") == 2",
    "starterCode": "import pandas as pd\n\ndef count_keyword(titles, keyword):\n    s = pd.Series(titles)\n    return int(s.str.___(keyword, case=False, na=False).sum())\n",
    "solutionCode": "import pandas as pd\n\ndef count_keyword(titles, keyword):\n    s = pd.Series(titles)\n    return int(s.str.contains(keyword, case=False, na=False).sum())",
    "grading": {
      "mode": "function",
      "functionName": "count_keyword",
      "testCases": [
        {
          "args": [
            [
              "Python 기초",
              "SQL 입문",
              "PYTHON 고급"
            ],
            "python"
          ],
          "expected": 2,
          "description": "대소문자 무시 2건"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": ".str.contains() 접근 순서",
        "body": "부분 문자열 검색 메서드는 .str.contains()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `contains` 입니다.",
        "codeExample": "contains"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `contains` 를 적용해 보세요.",
        "codeExample": "contains"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef count_keyword(titles, keyword):\n    s = pd.Series(titles)\n    return int(s.str.contains(keyword, case=False, na=False).sum())"
      }
    ],
    "sourceRef": "Python Lib D2D — .str.contains()",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: 접두어 검색 (.str.startswith)",
      "story": "키워드 포함 행 검색 (.str.contains)의 변형 연습 문제입니다.",
      "goal": "prefix로 시작하는 문자열 리스트를 반환하는 filter_prefix(words, prefix)를 작성하세요.",
      "providedData": "함수: filter_prefix(...) · 입력 예시: [[\"py_1\", \"sql_1\", \"py_2\"], \"py_\"]",
      "expectedOutput": "filter_prefix([\"py_1\", \"sql_1\", \"py_2\"], \"py_\") == [\"py_1\", \"py_2\"]",
      "starterCode": "import pandas as pd\n\ndef filter_prefix(words, prefix):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef filter_prefix(words, prefix):\n    s = pd.Series(words)\n    return s[s.str.startswith(prefix)].tolist()",
      "grading": {
        "mode": "function",
        "functionName": "filter_prefix",
        "testCases": [
          {
            "args": [
              [
                "py_1",
                "sql_1",
                "py_2"
              ],
              "py_"
            ],
            "expected": [
              "py_1",
              "py_2"
            ],
            "description": "py_ 접두어"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-18",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-str",
    "sectionTitle": "pandas 문자열(.str) 정제 · map · apply 변환",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "이메일 도메인 분리 (.str.split)",
    "conceptTag": ".str.split().str[1]",
    "story": "이메일 주소 컬럼에서 '@' 뒷부분 도메인만 추출해 도메인별 사용자 분포를 파악합니다.",
    "goal": "이메일 리스트 emails에서 '@' 뒤 도메인 문자열 리스트를 반환하는 extract_domains(emails)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: extract_domains(...) · 입력 예시: [[\"a@gmail.com\", \"b@naver.com\"]]",
    "expectedOutput": "extract_domains([\"a@gmail.com\", \"b@naver.com\"]) == [\"gmail.com\", \"naver.com\"]",
    "starterCode": "import pandas as pd\n\ndef extract_domains(emails):\n    s = pd.Series(emails)\n    return s.str.split('@').str[___].tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef extract_domains(emails):\n    s = pd.Series(emails)\n    return s.str.split('@').str[1].tolist()",
    "grading": {
      "mode": "function",
      "functionName": "extract_domains",
      "testCases": [
        {
          "args": [
            [
              "a@gmail.com",
              "b@naver.com"
            ]
          ],
          "expected": [
            "gmail.com",
            "naver.com"
          ],
          "description": "도메인 추출"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": ".str.split().str[1] 접근 순서",
        "body": "split('@') 결과의 두 번째 원소는 .str[1]로 꺼냅니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `1` 입니다.",
        "codeExample": "1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `1` 를 적용해 보세요.",
        "codeExample": "1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef extract_domains(emails):\n    s = pd.Series(emails)\n    return s.str.split('@').str[1].tolist()"
      }
    ],
    "sourceRef": "Python Lib D2D — .str.split().str[1]",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: 문자열 길이 (.str.len)",
      "story": "이메일 도메인 분리 (.str.split)의 변형 연습 문제입니다.",
      "goal": "각 단어의 길이 리스트를 반환하는 word_lens(words)를 작성하세요.",
      "providedData": "함수: word_lens(...) · 입력 예시: [[\"cat\", \"python\"]]",
      "expectedOutput": "word_lens([\"cat\", \"python\"]) == [3, 6]",
      "starterCode": "import pandas as pd\n\ndef word_lens(words):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef word_lens(words):\n    return pd.Series(words).str.len().tolist()",
      "grading": {
        "mode": "function",
        "functionName": "word_lens",
        "testCases": [
          {
            "args": [
              [
                "cat",
                "python"
              ]
            ],
            "expected": [
              3,
              6
            ],
            "description": "문자 길이"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-19",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-str",
    "sectionTitle": "pandas 문자열(.str) 정제 · map · apply 변환",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "코드값 일괄 매핑 (.map)",
    "conceptTag": "Series.map(dict)",
    "story": "코드('KR', 'US')를 사람이 읽기 좋은 한글명('한국', '미국')으로 바꿀 때 .map(딕셔너리)가 깔끔합니다.",
    "goal": "코드 리스트 codes를 mapping 딕셔너리로 변환(없는 코드는 '기타')한 리스트를 반환하는 map_codes(codes, mapping)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: map_codes(...) · 입력 예시: [[\"KR\", \"JP\", \"XX\"], {\"KR\": \"한국\", \"JP\": \"일본\"}]",
    "expectedOutput": "map_codes([\"KR\", \"JP\", \"XX\"], {\"KR\": \"한국\", \"JP\": \"일본\"}) == [\"한국\", \"일본\", \"기타\"]",
    "starterCode": "import pandas as pd\n\ndef map_codes(codes, mapping):\n    return pd.Series(codes).___(mapping).fillna('기타').tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef map_codes(codes, mapping):\n    return pd.Series(codes).map(mapping).fillna('기타').tolist()",
    "grading": {
      "mode": "function",
      "functionName": "map_codes",
      "testCases": [
        {
          "args": [
            [
              "KR",
              "JP",
              "XX"
            ],
            {
              "KR": "한국",
              "JP": "일본"
            }
          ],
          "expected": [
            "한국",
            "일본",
            "기타"
          ],
          "description": "코드 치환"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Series.map(dict) 접근 순서",
        "body": "딕셔너리 치환 메서드는 .map(mapping)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `map` 입니다.",
        "codeExample": "map"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `map` 를 적용해 보세요.",
        "codeExample": "map"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef map_codes(codes, mapping):\n    return pd.Series(codes).map(mapping).fillna('기타').tolist()"
      }
    ],
    "sourceRef": "Python Lib D2D — Series.map(dict)",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: apply로 짝수/홀수 라벨",
      "story": "코드값 일괄 매핑 (.map)의 변형 연습 문제입니다.",
      "goal": "apply로 짝수면 'E', 홀수면 'O' 리스트를 반환하는 eo_labels(nums)를 작성하세요.",
      "providedData": "함수: eo_labels(...) · 입력 예시: [[2, 5, 8]]",
      "expectedOutput": "eo_labels([2, 5, 8]) == [\"E\", \"O\", \"E\"]",
      "starterCode": "import pandas as pd\n\ndef eo_labels(nums):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef eo_labels(nums):\n    return pd.Series(nums).apply(lambda x: 'E' if x % 2 == 0 else 'O').tolist()",
      "grading": {
        "mode": "function",
        "functionName": "eo_labels",
        "testCases": [
          {
            "args": [
              [
                2,
                5,
                8
              ]
            ],
            "expected": [
              "E",
              "O",
              "E"
            ],
            "description": "apply 라벨"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-20",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-str",
    "sectionTitle": "pandas 문자열(.str) 정제 · map · apply 변환",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "D2D 보스: 가격 문자열 정제 후 합계",
    "conceptTag": ".str.replace · astype",
    "story": "'1,200원', '850원' 같은 실무 크롤링 문자열에서 숫자만 정제해 총액을 계산하세요!",
    "goal": "가격 문자열 리스트 raw_prices에서 ','와 '원'을 제거하고 int 변환 후 총합을 반환하는 parse_krw_sum(raw_prices)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: parse_krw_sum(...) · 입력 예시: [[\"1,200원\", \"800원\", \"2,000원\"]]",
    "expectedOutput": "parse_krw_sum([\"1,200원\", \"800원\", \"2,000원\"]) == 4000",
    "starterCode": "import pandas as pd\n\ndef parse_krw_sum(raw_prices):\n    s = pd.Series(raw_prices).str.replace(',', '', regex=False).str.replace('원', '', regex=False)\n    return int(s.___(int).sum())\n",
    "solutionCode": "import pandas as pd\n\ndef parse_krw_sum(raw_prices):\n    s = pd.Series(raw_prices).str.replace(',', '', regex=False).str.replace('원', '', regex=False)\n    return int(s.astype(int).sum())",
    "grading": {
      "mode": "function",
      "functionName": "parse_krw_sum",
      "testCases": [
        {
          "args": [
            [
              "1,200원",
              "800원",
              "2,000원"
            ]
          ],
          "expected": 4000,
          "description": "총액 4000"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": ".str.replace · astype 접근 순서",
        "body": "정제된 숫자 문자열 Series에 .astype(int).sum()을 적용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `astype` 입니다.",
        "codeExample": "astype"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `astype` 를 적용해 보세요.",
        "codeExample": "astype"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef parse_krw_sum(raw_prices):\n    s = pd.Series(raw_prices).str.replace(',', '', regex=False).str.replace('원', '', regex=False)\n    return int(s.astype(int).sum())"
      }
    ],
    "sourceRef": "Python Lib D2D — .str.replace · astype",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: '$' 달러 문자열 합계",
      "story": "D2D 보스: 가격 문자열 정제 후 합계의 변형 연습 문제입니다.",
      "goal": "'$10', '$25' 문자열의 정수 합계를 반환하는 parse_usd_sum(vals)를 작성하세요.",
      "providedData": "함수: parse_usd_sum(...) · 입력 예시: [[\"$10\", \"$25\", \"$15\"]]",
      "expectedOutput": "parse_usd_sum([\"$10\", \"$25\", \"$15\"]) == 50",
      "starterCode": "import pandas as pd\n\ndef parse_usd_sum(vals):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef parse_usd_sum(vals):\n    return int(pd.Series(vals).str.replace('$', '', regex=False).astype(int).sum())",
      "grading": {
        "mode": "function",
        "functionName": "parse_usd_sum",
        "testCases": [
          {
            "args": [
              [
                "$10",
                "$25",
                "$15"
              ]
            ],
            "expected": 50,
            "description": "총액 50"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "D2D 데이터 수호자",
      "title": "Python Lib D2D 보스",
      "maxHp": 190,
      "introLine": ".str.replace · astype 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D2-21",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-agg",
    "sectionTitle": "pandas 다중 agg · LEFT merge · Top-N & 초급 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "다중 집계 한 번에 계산 (.groupby().agg())",
    "conceptTag": "groupby().agg()",
    "story": "부서별 합계와 인원 수를 두 번 따로 계산하지 않고 .agg(['sum', 'count'])로 한 번에 뽑습니다.",
    "goal": "rows([{'dept':..., 'amt':...}])에서 dept별 amt의 합계와 건수를 {dept: [sum, count]}로 반환하는 dept_summary(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: dept_summary(...) · 입력 예시: [[{\"dept\": \"A\", \"amt\": 100}, {\"dept\": \"A\", \"amt\": 200}, {\"dept\": \"B\", \"amt\": 50}]]",
    "expectedOutput": "dept_summary([{\"dept\": \"A\", \"amt\": 100}, {\"dept\": \"A\", \"amt\": 200}, {\"dept\": \"B\", \"amt\": 50}]) == {\"A\": [300, 2], \"B\": [50, 1]}",
    "starterCode": "import pandas as pd\n\ndef dept_summary(rows):\n    df = pd.DataFrame(rows)\n    g = df.groupby('dept')['amt'].___(['sum', 'count'])\n    return {str(k): [int(r['sum']), int(r['count'])] for k, r in g.iterrows()}\n",
    "solutionCode": "import pandas as pd\n\ndef dept_summary(rows):\n    df = pd.DataFrame(rows)\n    g = df.groupby('dept')['amt'].agg(['sum', 'count'])\n    return {str(k): [int(r['sum']), int(r['count'])] for k, r in g.iterrows()}",
    "grading": {
      "mode": "function",
      "functionName": "dept_summary",
      "testCases": [
        {
          "args": [
            [
              {
                "dept": "A",
                "amt": 100
              },
              {
                "dept": "A",
                "amt": 200
              },
              {
                "dept": "B",
                "amt": 50
              }
            ]
          ],
          "expected": {
            "A": [
              300,
              2
            ],
            "B": [
              50,
              1
            ]
          },
          "description": "합계+건수"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "groupby().agg() 접근 순서",
        "body": "여러 집계 함수를 동시에 적용할 때는 .agg(['sum', 'count'])를 씁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `agg` 입니다.",
        "codeExample": "agg"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `agg` 를 적용해 보세요.",
        "codeExample": "agg"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef dept_summary(rows):\n    df = pd.DataFrame(rows)\n    g = df.groupby('dept')['amt'].agg(['sum', 'count'])\n    return {str(k): [int(r['sum']), int(r['count'])] for k, r in g.iterrows()}"
      }
    ],
    "sourceRef": "Python Lib D2E — groupby().agg()",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: 그룹별 최소·최대",
      "story": "다중 집계 한 번에 계산 (.groupby().agg())의 변형 연습 문제입니다.",
      "goal": "{dept: [min, max]}를 반환하는 dept_minmax(rows)를 작성하세요.",
      "providedData": "함수: dept_minmax(...) · 입력 예시: [[{\"dept\": \"A\", \"amt\": 10}, {\"dept\": \"A\", \"amt\": 90}]]",
      "expectedOutput": "dept_minmax([{\"dept\": \"A\", \"amt\": 10}, {\"dept\": \"A\", \"amt\": 90}]) == {\"A\": [10, 90]}",
      "starterCode": "import pandas as pd\n\ndef dept_minmax(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef dept_minmax(rows):\n    g = pd.DataFrame(rows).groupby('dept')['amt'].agg(['min', 'max'])\n    return {str(k): [int(r['min']), int(r['max'])] for k, r in g.iterrows()}",
      "grading": {
        "mode": "function",
        "functionName": "dept_minmax",
        "testCases": [
          {
            "args": [
              [
                {
                  "dept": "A",
                  "amt": 10
                },
                {
                  "dept": "A",
                  "amt": 90
                }
              ]
            ],
            "expected": {
              "A": [
                10,
                90
              ]
            },
            "description": "최소 10 최대 90"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-22",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-agg",
    "sectionTitle": "pandas 다중 agg · LEFT merge · Top-N & 초급 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "LEFT OUTER MERGE로 미주문 회원 포함 집계",
    "conceptTag": "pd.merge(how='left')",
    "story": "주문 이력이 없는 회원도 누락 없이 0원으로 표시하려면 how='left' 병합과 fillna(0)을 조합합니다.",
    "goal": "users([{'uid':..., 'name':...}])와 orders([{'uid':..., 'amt':...}])를 left merge해 모든 name별 총 주문액(없으면 0) dict를 반환하는 left_user_totals(users, orders)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: left_user_totals(...) · 입력 예시: [[{\"uid\": 1, \"name\": \"Ria\"}, {\"uid\": 2, \"name\": \"Kyle\"}], [{\"uid\": 1, \"amt\": 100}]]",
    "expectedOutput": "left_user_totals([{\"uid\": 1, \"name\": \"Ria\"}, {\"uid\": 2, \"name\": \"Kyle\"}], [{\"uid\": 1, \"amt\": 100}]) == {\"Kyle\": 0, \"Ria\": 100}",
    "starterCode": "import pandas as pd\n\ndef left_user_totals(users, orders):\n    m = pd.merge(pd.DataFrame(users), pd.DataFrame(orders), on='uid', how=___)\n    m['amt'] = m['amt'].fillna(0)\n    g = m.groupby('name')['amt'].sum()\n    return {str(k): int(v) for k, v in g.items()}\n",
    "solutionCode": "import pandas as pd\n\ndef left_user_totals(users, orders):\n    m = pd.merge(pd.DataFrame(users), pd.DataFrame(orders), on='uid', how='left')\n    m['amt'] = m['amt'].fillna(0)\n    g = m.groupby('name')['amt'].sum()\n    return {str(k): int(v) for k, v in g.items()}",
    "grading": {
      "mode": "function",
      "functionName": "left_user_totals",
      "testCases": [
        {
          "args": [
            [
              {
                "uid": 1,
                "name": "Ria"
              },
              {
                "uid": 2,
                "name": "Kyle"
              }
            ],
            [
              {
                "uid": 1,
                "amt": 100
              }
            ]
          ],
          "expected": {
            "Kyle": 0,
            "Ria": 100
          },
          "description": "미주문 Kyle=0 포함"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pd.merge(how='left') 접근 순서",
        "body": "왼쪽 테이블(users)을 모두 보존하려면 how='left'를 지정합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `'left'` 입니다.",
        "codeExample": "'left'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `'left'` 를 적용해 보세요.",
        "codeExample": "'left'"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef left_user_totals(users, orders):\n    m = pd.merge(pd.DataFrame(users), pd.DataFrame(orders), on='uid', how='left')\n    m['amt'] = m['amt'].fillna(0)\n    g = m.groupby('name')['amt'].sum()\n    return {str(k): int(v) for k, v in g.items()}"
      }
    ],
    "sourceRef": "Python Lib D2E — pd.merge(how='left')",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: 미주문 회원 수 세기",
      "story": "LEFT OUTER MERGE로 미주문 회원 포함 집계의 변형 연습 문제입니다.",
      "goal": "주문 이력이 없는 회원 수를 정수로 반환하는 count_no_order(users, orders)를 작성하세요.",
      "providedData": "함수: count_no_order(...) · 입력 예시: [[{\"uid\": 1}, {\"uid\": 2}, {\"uid\": 3}], [{\"uid\": 1, \"amt\": 50}]]",
      "expectedOutput": "count_no_order([{\"uid\": 1}, {\"uid\": 2}, {\"uid\": 3}], [{\"uid\": 1, \"amt\": 50}]) == 2",
      "starterCode": "import pandas as pd\n\ndef count_no_order(users, orders):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef count_no_order(users, orders):\n    m = pd.merge(pd.DataFrame(users), pd.DataFrame(orders), on='uid', how='left')\n    return int(m['amt'].isna().sum())",
      "grading": {
        "mode": "function",
        "functionName": "count_no_order",
        "testCases": [
          {
            "args": [
              [
                {
                  "uid": 1
                },
                {
                  "uid": 2
                },
                {
                  "uid": 3
                }
              ],
              [
                {
                  "uid": 1,
                  "amt": 50
                }
              ]
            ],
            "expected": 2,
            "description": "미주문 2명"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-23",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-agg",
    "sectionTitle": "pandas 다중 agg · LEFT merge · Top-N & 초급 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "상위 N건 빠른 추출 (nlargest)",
    "conceptTag": "df.nlargest()",
    "story": "전체 정렬 대신 특정 수치 컬럼 기준 상위 k건만 빠르게 추출할 때 .nlargest(k, col)을 사용합니다.",
    "goal": "rows([{'name':..., 'xp':...}])에서 xp가 가장 높은 상위 k명의 name 리스트를 반환하는 top_xp_names(rows, k)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: top_xp_names(...) · 입력 예시: [[{\"name\": \"A\", \"xp\": 300}, {\"name\": \"B\", \"xp\": 900}, {\"name\": \"C\", \"xp\": 600}], 2]",
    "expectedOutput": "top_xp_names([{\"name\": \"A\", \"xp\": 300}, {\"name\": \"B\", \"xp\": 900}, {\"name\": \"C\", \"xp\": 600}], 2) == [\"B\", \"C\"]",
    "starterCode": "import pandas as pd\n\ndef top_xp_names(rows, k):\n    df = pd.DataFrame(rows)\n    return df.___(k, 'xp')['name'].tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef top_xp_names(rows, k):\n    df = pd.DataFrame(rows)\n    return df.nlargest(k, 'xp')['name'].tolist()",
    "grading": {
      "mode": "function",
      "functionName": "top_xp_names",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "A",
                "xp": 300
              },
              {
                "name": "B",
                "xp": 900
              },
              {
                "name": "C",
                "xp": 600
              }
            ],
            2
          ],
          "expected": [
            "B",
            "C"
          ],
          "description": "상위 2명"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "df.nlargest() 접근 순서",
        "body": "상위 k행 추출 메서드는 .nlargest(k, 'xp')입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `nlargest` 입니다.",
        "codeExample": "nlargest"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `nlargest` 를 적용해 보세요.",
        "codeExample": "nlargest"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef top_xp_names(rows, k):\n    df = pd.DataFrame(rows)\n    return df.nlargest(k, 'xp')['name'].tolist()"
      }
    ],
    "sourceRef": "Python Lib D2E — df.nlargest()",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: 하위 k건 (nsmallest)",
      "story": "상위 N건 빠른 추출 (nlargest)의 변형 연습 문제입니다.",
      "goal": "xp가 가장 낮은 k명의 name 리스트를 반환하는 low_xp_names(rows, k)를 작성하세요.",
      "providedData": "함수: low_xp_names(...) · 입력 예시: [[{\"name\": \"A\", \"xp\": 300}, {\"name\": \"B\", \"xp\": 900}, {\"name\": \"C\", \"xp\": 100}], 2]",
      "expectedOutput": "low_xp_names([{\"name\": \"A\", \"xp\": 300}, {\"name\": \"B\", \"xp\": 900}, {\"name\": \"C\", \"xp\": 100}], 2) == [\"C\", \"A\"]",
      "starterCode": "import pandas as pd\n\ndef low_xp_names(rows, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef low_xp_names(rows, k):\n    return pd.DataFrame(rows).nsmallest(k, 'xp')['name'].tolist()",
      "grading": {
        "mode": "function",
        "functionName": "low_xp_names",
        "testCases": [
          {
            "args": [
              [
                {
                  "name": "A",
                  "xp": 300
                },
                {
                  "name": "B",
                  "xp": 900
                },
                {
                  "name": "C",
                  "xp": 100
                }
              ],
              2
            ],
            "expected": [
              "C",
              "A"
            ],
            "description": "하위 2명"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-24",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-agg",
    "sectionTitle": "pandas 다중 agg · LEFT merge · Top-N & 초급 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "다중 키 groupby와 reset_index()",
    "conceptTag": "groupby([k1, k2]) · reset_index",
    "story": "지역과 카테고리 2개 키로 묶어 집계한 뒤 조건을 만족하는 조합 개수를 셉니다.",
    "goal": "rows([{'region':..., 'cat':..., 'amt':...}])에서 (region, cat)별 amt 합계가 min_amt 이상인 조합 수를 반환하는 high_pairs(rows, min_amt)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: high_pairs(...) · 입력 예시: [[{\"region\": \"S\", \"cat\": \"A\", \"amt\": 60}, {\"region\": \"S\", \"cat\": \"A\", \"amt\": 50}, {\"region\": \"B\", \"cat\": \"A\", \"amt\": 40}], 100]",
    "expectedOutput": "high_pairs([{\"region\": \"S\", \"cat\": \"A\", \"amt\": 60}, {\"region\": \"S\", \"cat\": \"A\", \"amt\": 50}, {\"region\": \"B\", \"cat\": \"A\", \"amt\": 40}], 100) == 1",
    "starterCode": "import pandas as pd\n\ndef high_pairs(rows, min_amt):\n    df = pd.DataFrame(rows)\n    g = df.groupby(['region', 'cat'])['amt'].sum().___()\n    return int((g['amt'] >= min_amt).sum())\n",
    "solutionCode": "import pandas as pd\n\ndef high_pairs(rows, min_amt):\n    df = pd.DataFrame(rows)\n    g = df.groupby(['region', 'cat'])['amt'].sum().reset_index()\n    return int((g['amt'] >= min_amt).sum())",
    "grading": {
      "mode": "function",
      "functionName": "high_pairs",
      "testCases": [
        {
          "args": [
            [
              {
                "region": "S",
                "cat": "A",
                "amt": 60
              },
              {
                "region": "S",
                "cat": "A",
                "amt": 50
              },
              {
                "region": "B",
                "cat": "A",
                "amt": 40
              }
            ],
            100
          ],
          "expected": 1,
          "description": "100 이상 1조합"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "groupby([k1, k2]) · reset_index 접근 순서",
        "body": "MultiIndex 집계 결과를 일반 DataFrame으로 평탄화할 때 .reset_index()를 씁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `reset_index` 입니다.",
        "codeExample": "reset_index"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `reset_index` 를 적용해 보세요.",
        "codeExample": "reset_index"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef high_pairs(rows, min_amt):\n    df = pd.DataFrame(rows)\n    g = df.groupby(['region', 'cat'])['amt'].sum().reset_index()\n    return int((g['amt'] >= min_amt).sum())"
      }
    ],
    "sourceRef": "Python Lib D2E — groupby([k1, k2]) · reset_index",
    "verified": true,
    "baseXp": 70,
    "baseCoins": 65,
    "variant": {
      "titleSuffix": "변형: 다중 키 최대 매출 조합 금액",
      "story": "다중 키 groupby와 reset_index()의 변형 연습 문제입니다.",
      "goal": "(region, cat) 합계 중 최댓값을 정수로 반환하는 max_pair_amt(rows)를 작성하세요.",
      "providedData": "함수: max_pair_amt(...) · 입력 예시: [[{\"region\": \"S\", \"cat\": \"A\", \"amt\": 60}, {\"region\": \"S\", \"cat\": \"A\", \"amt\": 50}, {\"region\": \"B\", \"cat\": \"A\", \"amt\": 90}]]",
      "expectedOutput": "max_pair_amt([{\"region\": \"S\", \"cat\": \"A\", \"amt\": 60}, {\"region\": \"S\", \"cat\": \"A\", \"amt\": 50}, {\"region\": \"B\", \"cat\": \"A\", \"amt\": 90}]) == 110",
      "starterCode": "import pandas as pd\n\ndef max_pair_amt(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef max_pair_amt(rows):\n    return int(pd.DataFrame(rows).groupby(['region', 'cat'])['amt'].sum().max())",
      "grading": {
        "mode": "function",
        "functionName": "max_pair_amt",
        "testCases": [
          {
            "args": [
              [
                {
                  "region": "S",
                  "cat": "A",
                  "amt": 60
                },
                {
                  "region": "S",
                  "cat": "A",
                  "amt": 50
                },
                {
                  "region": "B",
                  "cat": "A",
                  "amt": 90
                }
              ]
            ],
            "expected": 110,
            "description": "최대 110"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D2-25",
    "version": "5.1.0",
    "subject": "data",
    "stage": 2,
    "sectionId": "data-2-pd-agg",
    "sectionTitle": "pandas 다중 agg · LEFT merge · Top-N & 초급 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "Python Lib 초급 최종 보스: 회원·주문 정제·병합·랭킹 리포트",
    "conceptTag": "pandas 초급 총정리",
    "story": "pandas 초급 최종 보스! 이름 공백 정제, 중복 주문 제거, LEFT 병합, 상위 2명 추출을 한 번에 완성하세요!",
    "goal": "users([{'uid':..., 'name':...}])의 name을 strip() 정제하고, orders([{'oid':..., 'uid':..., 'amt':...}])의 oid 중복을 제거한 뒤 left merge해 총 주문액 상위 2명의 정제된 name 리스트(총액 내림차순, 동률 시 이름 오름차순)를 반환하는 top2_buyers(users, orders)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: top2_buyers(...) · 입력 예시: [[{\"uid\": 1, \"name\": \" Ria \"}, {\"uid\": 2, \"name\": \"Kyle\"}, {\"uid\": 3, \"name\": \"Amy\"}], [{\"oid\": 1, \"uid\": 1, \"amt\": 200}, {\"oid\": 1, \"uid\": 1, \"amt\": 200}, {\"oid\": 2, \"uid\": 2, \"amt\": 200}]]",
    "expectedOutput": "top2_buyers([{\"uid\": 1, \"name\": \" Ria \"}, {\"uid\": 2, \"name\": \"Kyle\"}, {\"uid\": 3, \"name\": \"Amy\"}], [{\"oid\": 1, \"uid\": 1, \"amt\": 200}, {\"oid\": 1, \"uid\": 1, \"amt\": 200}, {\"oid\": 2, \"uid\": 2, \"amt\": 200}]) == [\"Kyle\", \"Ria\"]",
    "starterCode": "import pandas as pd\n\ndef top2_buyers(users, orders):\n    u = pd.DataFrame(users)\n    u['name'] = u['name'].str.strip()\n    o = pd.DataFrame(orders).drop_duplicates(subset=['oid'])\n    m = pd.merge(u, o, on='uid', how='left')\n    m['amt'] = m['amt'].fillna(0)\n    g = m.groupby('name')['amt'].sum().reset_index()\n    g = g.sort_values(by=['amt', 'name'], ascending=___)\n    return g['name'].head(2).tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef top2_buyers(users, orders):\n    u = pd.DataFrame(users)\n    u['name'] = u['name'].str.strip()\n    o = pd.DataFrame(orders).drop_duplicates(subset=['oid'])\n    m = pd.merge(u, o, on='uid', how='left')\n    m['amt'] = m['amt'].fillna(0)\n    g = m.groupby('name')['amt'].sum().reset_index()\n    g = g.sort_values(by=['amt', 'name'], ascending=[False, True])\n    return g['name'].head(2).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "top2_buyers",
      "testCases": [
        {
          "args": [
            [
              {
                "uid": 1,
                "name": " Ria "
              },
              {
                "uid": 2,
                "name": "Kyle"
              },
              {
                "uid": 3,
                "name": "Amy"
              }
            ],
            [
              {
                "oid": 1,
                "uid": 1,
                "amt": 200
              },
              {
                "oid": 1,
                "uid": 1,
                "amt": 200
              },
              {
                "oid": 2,
                "uid": 2,
                "amt": 200
              }
            ]
          ],
          "expected": [
            "Kyle",
            "Ria"
          ],
          "description": "중복제거 후 동률 200 -> 이름순"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pandas 초급 총정리 접근 순서",
        "body": "금액 내림차순, 이름 오름차순이므로 ascending=[False, True]입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `[False, True]` 입니다.",
        "codeExample": "[False, True]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `[False, True]` 를 적용해 보세요.",
        "codeExample": "[False, True]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef top2_buyers(users, orders):\n    u = pd.DataFrame(users)\n    u['name'] = u['name'].str.strip()\n    o = pd.DataFrame(orders).drop_duplicates(subset=['oid'])\n    m = pd.merge(u, o, on='uid', how='left')\n    m['amt'] = m['amt'].fillna(0)\n    g = m.groupby('name')['amt'].sum().reset_index()\n    g = g.sort_values(by=['amt', 'name'], ascending=[False, True])\n    return g['name'].head(2).tolist()"
      }
    ],
    "sourceRef": "Python Lib D2E — pandas 초급 총정리",
    "verified": true,
    "baseXp": 220,
    "baseCoins": 220,
    "variant": {
      "titleSuffix": "변형: 전체 순매출 합계",
      "story": "Python Lib 초급 최종 보스: 회원·주문 정제·병합·랭킹 리포트의 변형 연습 문제입니다.",
      "goal": "중복 oid 제거 후 총 주문액을 반환하는 net_order_sum(orders)를 작성하세요.",
      "providedData": "함수: net_order_sum(...) · 입력 예시: [[{\"oid\": 1, \"amt\": 100}, {\"oid\": 1, \"amt\": 100}, {\"oid\": 2, \"amt\": 50}]]",
      "expectedOutput": "net_order_sum([{\"oid\": 1, \"amt\": 100}, {\"oid\": 1, \"amt\": 100}, {\"oid\": 2, \"amt\": 50}]) == 150",
      "starterCode": "import pandas as pd\n\ndef net_order_sum(orders):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef net_order_sum(orders):\n    return int(pd.DataFrame(orders).drop_duplicates(subset=['oid'])['amt'].sum())",
      "grading": {
        "mode": "function",
        "functionName": "net_order_sum",
        "testCases": [
          {
            "args": [
              [
                {
                  "oid": 1,
                  "amt": 100
                },
                {
                  "oid": 1,
                  "amt": 100
                },
                {
                  "oid": 2,
                  "amt": 50
                }
              ]
            ],
            "expected": 150,
            "description": "순매출 150"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "Python Lib 2스테이지 최종 보스",
      "title": "Python Lib 2스테이지 최종 보스",
      "maxHp": 320,
      "introLine": "pandas 초급 총정리 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D3-1",
    "version": "5.0.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-viz",
    "sectionTitle": "정규화 · 피벗 · 이동평균 · 차트 데이터 설계",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "Min-Max 정규화 (0~1 스케일링)",
    "conceptTag": "Min-Max Scaling",
    "story": "머신러닝 전처리에서 서로 다른 단위의 특성을 0~1 범위로 맞추는 Min-Max 정규화를 구현합니다.",
    "goal": "숫자 리스트 values를 (x - min) / (max - min)으로 정규화해 소수 2자리 리스트로 반환하는 minmax_scale(values)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: minmax_scale(...) · 입력 예시: [[10, 20, 30, 50]]",
    "expectedOutput": "minmax_scale([10, 20, 30, 50]) == [0.0, 0.25, 0.5, 1.0]",
    "starterCode": "import numpy as np\n\ndef minmax_scale(values):\n    arr = np.array(values, dtype=float)\n    scaled = (arr - arr.min()) / ___\n    return [round(float(x), 2) for x in scaled]\n",
    "solutionCode": "import numpy as np\n\ndef minmax_scale(values):\n    arr = np.array(values, dtype=float)\n    scaled = (arr - arr.min()) / (arr.max() - arr.min())\n    return [round(float(x), 2) for x in scaled]",
    "grading": {
      "mode": "function",
      "functionName": "minmax_scale",
      "testCases": [
        {
          "args": [
            [
              10,
              20,
              30,
              50
            ]
          ],
          "expected": [
            0.0,
            0.25,
            0.5,
            1.0
          ],
          "description": "0~1 정규화"
        },
        {
          "args": [
            [
              0,
              50,
              100
            ]
          ],
          "expected": [
            0.0,
            0.5,
            1.0
          ],
          "description": "0, 0.5, 1"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Min-Max Scaling 접근 순서",
        "body": "분모는 (arr.max() - arr.min())입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `(arr.max() - arr.min())` 입니다.",
        "codeExample": "(arr.max() - arr.min())"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `(arr.max() - arr.min())` 를 적용해 보세요.",
        "codeExample": "(arr.max() - arr.min())"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef minmax_scale(values):\n    arr = np.array(values, dtype=float)\n    scaled = (arr - arr.min()) / (arr.max() - arr.min())\n    return [round(float(x), 2) for x in scaled]"
      }
    ],
    "sourceRef": "Python Lib D3A — Min-Max Scaling",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: Z-score 표준화",
      "story": "Min-Max 정규화 (0~1 스케일링)의 변형 연습 문제입니다.",
      "goal": "(arr - mean) / std 결과를 소수 2자리 리스트로 반환하는 zscore(values)를 작성하세요.",
      "providedData": "함수: zscore(...) · 입력 예시: [[10, 20, 30]]",
      "expectedOutput": "zscore([10, 20, 30]) == [-1.22, 0.0, 1.22]",
      "starterCode": "import numpy as np\n\ndef zscore(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef zscore(values):\n    arr = np.array(values, dtype=float)\n    z = (arr - arr.mean()) / arr.std()\n    return [round(float(x), 2) for x in z]",
      "grading": {
        "mode": "function",
        "functionName": "zscore",
        "testCases": [
          {
            "args": [
              [
                10,
                20,
                30
              ]
            ],
            "expected": [
              -1.22,
              0.0,
              1.22
            ],
            "description": "표준화"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D3-2",
    "version": "5.0.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-viz",
    "sectionTitle": "정규화 · 피벗 · 이동평균 · 차트 데이터 설계",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "pandas 피벗 테이블 (pivot_table)",
    "conceptTag": "pd.pivot_table",
    "story": "행은 지점(branch), 열은 상품(item)으로 교차 집계표를 생성해 매출을 한눈에 파악합니다.",
    "goal": "rows([{'branch':..., 'item':..., 'amt':...}])를 pivot_table(합계, 결측 0)로 만든 뒤 특정 (branch, item) 셀 값을 정수로 반환하는 pivot_lookup(rows, branch, item)을 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: pivot_lookup(...) · 입력 예시: [[{\"branch\": \"Seoul\", \"item\": \"A\", \"amt\": 10}, {\"branch\": \"Seoul\", \"item\": \"A\", \"amt\": 25}, {\"branch\": \"Busan\", \"item\": \"B\", \"amt\": 40}], \"Seoul\", \"A\"]",
    "expectedOutput": "pivot_lookup([{\"branch\": \"Seoul\", \"item\": \"A\", \"amt\": 10}, {\"branch\": \"Seoul\", \"item\": \"A\", \"amt\": 25}, {\"branch\": \"Busan\", \"item\": \"B\", \"amt\": 40}], \"Seoul\", \"A\") == 35",
    "starterCode": "import pandas as pd\n\ndef pivot_lookup(rows, branch, item):\n    df = pd.DataFrame(rows)\n    pt = pd.pivot_table(df, index='branch', columns='item', values='amt', aggfunc='sum', fill_value=0)\n    return int(___)\n",
    "solutionCode": "import pandas as pd\n\ndef pivot_lookup(rows, branch, item):\n    df = pd.DataFrame(rows)\n    pt = pd.pivot_table(df, index='branch', columns='item', values='amt', aggfunc='sum', fill_value=0)\n    return int(pt.loc[branch, item])",
    "grading": {
      "mode": "function",
      "functionName": "pivot_lookup",
      "testCases": [
        {
          "args": [
            [
              {
                "branch": "Seoul",
                "item": "A",
                "amt": 10
              },
              {
                "branch": "Seoul",
                "item": "A",
                "amt": 25
              },
              {
                "branch": "Busan",
                "item": "B",
                "amt": 40
              }
            ],
            "Seoul",
            "A"
          ],
          "expected": 35,
          "description": "Seoul-A=35"
        },
        {
          "args": [
            [
              {
                "branch": "Seoul",
                "item": "A",
                "amt": 10
              },
              {
                "branch": "Busan",
                "item": "B",
                "amt": 40
              }
            ],
            "Seoul",
            "B"
          ],
          "expected": 0,
          "description": "fill_value=0"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pd.pivot_table 접근 순서",
        "body": "피벗 테이블 셀 조회는 pt.loc[branch, item]을 사용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `pt.loc[branch, item]` 입니다.",
        "codeExample": "pt.loc[branch, item]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `pt.loc[branch, item]` 를 적용해 보세요.",
        "codeExample": "pt.loc[branch, item]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef pivot_lookup(rows, branch, item):\n    df = pd.DataFrame(rows)\n    pt = pd.pivot_table(df, index='branch', columns='item', values='amt', aggfunc='sum', fill_value=0)\n    return int(pt.loc[branch, item])"
      }
    ],
    "sourceRef": "Python Lib D3A — pd.pivot_table",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 교차표 행 합계",
      "story": "pandas 피벗 테이블 (pivot_table)의 변형 연습 문제입니다.",
      "goal": "branch별 전체 합계 dict를 반환하는 branch_totals(rows)를 작성하세요.",
      "providedData": "함수: branch_totals(...) · 입력 예시: [[{\"branch\": \"S\", \"item\": \"A\", \"amt\": 10}, {\"branch\": \"S\", \"item\": \"B\", \"amt\": 20}]]",
      "expectedOutput": "branch_totals([{\"branch\": \"S\", \"item\": \"A\", \"amt\": 10}, {\"branch\": \"S\", \"item\": \"B\", \"amt\": 20}]) == {\"S\": 30}",
      "starterCode": "import pandas as pd\n\ndef branch_totals(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef branch_totals(rows):\n    df = pd.DataFrame(rows)\n    pt = pd.pivot_table(df, index='branch', columns='item', values='amt', aggfunc='sum', fill_value=0)\n    return {str(k): int(v) for k, v in pt.sum(axis=1).items()}",
      "grading": {
        "mode": "function",
        "functionName": "branch_totals",
        "testCases": [
          {
            "args": [
              [
                {
                  "branch": "S",
                  "item": "A",
                  "amt": 10
                },
                {
                  "branch": "S",
                  "item": "B",
                  "amt": 20
                }
              ]
            ],
            "expected": {
              "S": 30
            },
            "description": "행 합계"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-3",
    "version": "5.0.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-viz",
    "sectionTitle": "정규화 · 피벗 · 이동평균 · 차트 데이터 설계",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "시계열 이동평균 (rolling mean)",
    "conceptTag": "rolling(w).mean()",
    "story": "주식·트래픽 차트의 노이즈를 줄이기 위해 최근 w일 이동평균선을 계산합니다.",
    "goal": "숫자 리스트 series의 크기 w 이동평균(결측 NaN 제외, 소수 2자리) 리스트를 반환하는 moving_avg(series, w)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: moving_avg(...) · 입력 예시: [[10, 20, 30, 40, 50], 3]",
    "expectedOutput": "moving_avg([10, 20, 30, 40, 50], 3) == [20.0, 30.0, 40.0]",
    "starterCode": "import pandas as pd\n\ndef moving_avg(series, w):\n    s = pd.Series(series, dtype=float)\n    ma = s.rolling(___).mean().dropna()\n    return [round(float(x), 2) for x in ma]\n",
    "solutionCode": "import pandas as pd\n\ndef moving_avg(series, w):\n    s = pd.Series(series, dtype=float)\n    ma = s.rolling(w).mean().dropna()\n    return [round(float(x), 2) for x in ma]",
    "grading": {
      "mode": "function",
      "functionName": "moving_avg",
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
            3
          ],
          "expected": [
            20.0,
            30.0,
            40.0
          ],
          "description": "3일 이동평균"
        },
        {
          "args": [
            [
              2,
              4,
              6
            ],
            2
          ],
          "expected": [
            3.0,
            5.0
          ],
          "description": "2일 이동평균"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "rolling(w).mean() 접근 순서",
        "body": "s.rolling(w).mean().dropna()로 윈도우 크기 w의 이동평균을 구합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `w` 입니다.",
        "codeExample": "w"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `w` 를 적용해 보세요.",
        "codeExample": "w"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef moving_avg(series, w):\n    s = pd.Series(series, dtype=float)\n    ma = s.rolling(w).mean().dropna()\n    return [round(float(x), 2) for x in ma]"
      }
    ],
    "sourceRef": "Python Lib D3A — rolling(w).mean()",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 전일 대비 증감(diff)",
      "story": "시계열 이동평균 (rolling mean)의 변형 연습 문제입니다.",
      "goal": "전일 대비 변화량(dropna, 정수 리스트)을 반환하는 daily_diff(series)를 작성하세요.",
      "providedData": "함수: daily_diff(...) · 입력 예시: [[100, 120, 115, 130]]",
      "expectedOutput": "daily_diff([100, 120, 115, 130]) == [20, -5, 15]",
      "starterCode": "import pandas as pd\n\ndef daily_diff(series):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef daily_diff(series):\n    return pd.Series(series).diff().dropna().astype(int).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "daily_diff",
        "testCases": [
          {
            "args": [
              [
                100,
                120,
                115,
                130
              ]
            ],
            "expected": [
              20,
              -5,
              15
            ],
            "description": "일간 증감"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-4",
    "version": "5.0.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-viz",
    "sectionTitle": "정규화 · 피벗 · 이동평균 · 차트 데이터 설계",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "히스토그램 구간 빈도 (np.histogram)",
    "conceptTag": "np.histogram · 시각화 준비",
    "story": "Matplotlib 막대/히스토그램 차트를 그리기 전에 구간(bins)별 도수 분포 데이터를 계산합니다.",
    "goal": "숫자 리스트 values와 구간 경계 edges를 받아 각 구간에 속하는 원소 개수 리스트를 반환하는 hist_counts(values, edges)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: hist_counts(...) · 입력 예시: [[5, 12, 18, 25, 35], [0, 10, 20, 40]]",
    "expectedOutput": "hist_counts([5, 12, 18, 25, 35], [0, 10, 20, 40]) == [1, 2, 2]",
    "starterCode": "import numpy as np\n\ndef hist_counts(values, edges):\n    counts, _ = np.histogram(values, bins=___)\n    return counts.tolist()\n",
    "solutionCode": "import numpy as np\n\ndef hist_counts(values, edges):\n    counts, _ = np.histogram(values, bins=edges)\n    return counts.tolist()",
    "grading": {
      "mode": "function",
      "functionName": "hist_counts",
      "testCases": [
        {
          "args": [
            [
              5,
              12,
              18,
              25,
              35
            ],
            [
              0,
              10,
              20,
              40
            ]
          ],
          "expected": [
            1,
            2,
            2
          ],
          "description": "구간별 도수"
        },
        {
          "args": [
            [
              1,
              2,
              3
            ],
            [
              0,
              5
            ]
          ],
          "expected": [
            3
          ],
          "description": "단일 구간"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.histogram · 시각화 준비 접근 순서",
        "body": "np.histogram(values, bins=edges)는 (counts, bin_edges) 튜플을 반환합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `edges` 입니다.",
        "codeExample": "edges"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `edges` 를 적용해 보세요.",
        "codeExample": "edges"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef hist_counts(values, edges):\n    counts, _ = np.histogram(values, bins=edges)\n    return counts.tolist()"
      }
    ],
    "sourceRef": "Python Lib D3A — np.histogram · 시각화 준비",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 누적합 그래프 데이터(cumsum)",
      "story": "히스토그램 구간 빈도 (np.histogram)의 변형 연습 문제입니다.",
      "goal": "누적합(cumsum) 리스트를 반환하는 cum_series(values)를 작성하세요.",
      "providedData": "함수: cum_series(...) · 입력 예시: [[10, 20, 15]]",
      "expectedOutput": "cum_series([10, 20, 15]) == [10, 30, 45]",
      "starterCode": "import numpy as np\n\ndef cum_series(values):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef cum_series(values):\n    return np.cumsum(values).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "cum_series",
        "testCases": [
          {
            "args": [
              [
                10,
                20,
                15
              ]
            ],
            "expected": [
              10,
              30,
              45
            ],
            "description": "누적합"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D3-5",
    "version": "5.0.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-viz",
    "sectionTitle": "정규화 · 피벗 · 이동평균 · 차트 데이터 설계",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "D3A 보스: 막대그래프용 비율(%) 차트 데이터 생성",
    "conceptTag": "비율 계산 · 시각화 집계",
    "story": "대시보드 원형·막대 차트에 넣을 카테고리별 매출 비중(%) 데이터를 완성하세요!",
    "goal": "rows([{'cat':..., 'amt':...}])에서 카테고리별 매출 비중(%, 소수 1자리)을 dict로 반환하는 chart_share_pct(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: chart_share_pct(...) · 입력 예시: [[{\"cat\": \"A\", \"amt\": 30}, {\"cat\": \"B\", \"amt\": 70}]]",
    "expectedOutput": "chart_share_pct([{\"cat\": \"A\", \"amt\": 30}, {\"cat\": \"B\", \"amt\": 70}]) == {\"A\": 30.0, \"B\": 70.0}",
    "starterCode": "import pandas as pd\n\ndef chart_share_pct(rows):\n    df = pd.DataFrame(rows)\n    g = df.groupby('cat')['amt'].sum()\n    total = g.sum()\n    pct = (g / ___) * 100\n    return {str(k): round(float(v), 1) for k, v in pct.items()}\n",
    "solutionCode": "import pandas as pd\n\ndef chart_share_pct(rows):\n    df = pd.DataFrame(rows)\n    g = df.groupby('cat')['amt'].sum()\n    total = g.sum()\n    pct = (g / total) * 100\n    return {str(k): round(float(v), 1) for k, v in pct.items()}",
    "grading": {
      "mode": "function",
      "functionName": "chart_share_pct",
      "testCases": [
        {
          "args": [
            [
              {
                "cat": "A",
                "amt": 30
              },
              {
                "cat": "B",
                "amt": 70
              }
            ]
          ],
          "expected": {
            "A": 30.0,
            "B": 70.0
          },
          "description": "30% / 70%"
        },
        {
          "args": [
            [
              {
                "cat": "X",
                "amt": 10
              },
              {
                "cat": "X",
                "amt": 15
              },
              {
                "cat": "Y",
                "amt": 25
              }
            ]
          ],
          "expected": {
            "X": 50.0,
            "Y": 50.0
          },
          "description": "50% / 50%"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "비율 계산 · 시각화 집계 접근 순서",
        "body": "그룹 합계 Series g를 전체 합 total로 나누고 100을 곱합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `total` 입니다.",
        "codeExample": "total"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `total` 를 적용해 보세요.",
        "codeExample": "total"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef chart_share_pct(rows):\n    df = pd.DataFrame(rows)\n    g = df.groupby('cat')['amt'].sum()\n    total = g.sum()\n    pct = (g / total) * 100\n    return {str(k): round(float(v), 1) for k, v in pct.items()}"
      }
    ],
    "sourceRef": "Python Lib D3A — 비율 계산 · 시각화 집계",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 90,
    "variant": {
      "titleSuffix": "변형: 최대 비중 카테고리",
      "story": "D3A 보스: 막대그래프용 비율(%) 차트 데이터 생성의 변형 연습 문제입니다.",
      "goal": "매출 비중이 가장 큰 카테고리 이름을 반환하는 max_share_cat(rows)를 작성하세요.",
      "providedData": "함수: max_share_cat(...) · 입력 예시: [[{\"cat\": \"A\", \"amt\": 20}, {\"cat\": \"B\", \"amt\": 80}]]",
      "expectedOutput": "max_share_cat([{\"cat\": \"A\", \"amt\": 20}, {\"cat\": \"B\", \"amt\": 80}]) == \"B\"",
      "starterCode": "import pandas as pd\n\ndef max_share_cat(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef max_share_cat(rows):\n    g = pd.DataFrame(rows).groupby('cat')['amt'].sum()\n    return str(g.idxmax())",
      "grading": {
        "mode": "function",
        "functionName": "max_share_cat",
        "testCases": [
          {
            "args": [
              [
                {
                  "cat": "A",
                  "amt": 20
                },
                {
                  "cat": "B",
                  "amt": 80
                }
              ]
            ],
            "expected": "B",
            "description": "최대 비중 B"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "D3A 데이터 수호자",
      "title": "Python Lib D3A 보스",
      "maxHp": 180,
      "introLine": "비율 계산 · 시각화 집계 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D3-6",
    "version": "5.0.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-pipe",
    "sectionTitle": "이상치(IQR) · 상관계수 · 분석 파이프라인 보스",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "사분위수(IQR) 기반 이상치 탐지",
    "conceptTag": "np.percentile · IQR",
    "story": "박스플롯(Boxplot)에서 Q1 - 1.5*IQR 미만 또는 Q3 + 1.5*IQR 초과 값을 이상치로 판별합니다.",
    "goal": "숫자 리스트 values에서 IQR 규칙을 벗어나는 이상치 값들의 리스트를 반환하는 detect_outliers(values)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: detect_outliers(...) · 입력 예시: [[10, 12, 11, 13, 12, 100]]",
    "expectedOutput": "detect_outliers([10, 12, 11, 13, 12, 100]) == [100.0]",
    "starterCode": "import numpy as np\n\ndef detect_outliers(values):\n    arr = np.array(values, dtype=float)\n    q1, q3 = np.percentile(arr, [25, 75])\n    iqr = q3 - q1\n    lo, hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr\n    return [float(x) for x in arr[___]]\n",
    "solutionCode": "import numpy as np\n\ndef detect_outliers(values):\n    arr = np.array(values, dtype=float)\n    q1, q3 = np.percentile(arr, [25, 75])\n    iqr = q3 - q1\n    lo, hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr\n    return [float(x) for x in arr[(arr < lo) | (arr > hi)]]",
    "grading": {
      "mode": "function",
      "functionName": "detect_outliers",
      "testCases": [
        {
          "args": [
            [
              10,
              12,
              11,
              13,
              12,
              100
            ]
          ],
          "expected": [
            100.0
          ],
          "description": "이상치 100.0 탐지"
        },
        {
          "args": [
            [
              10,
              11,
              12,
              13
            ]
          ],
          "expected": [],
          "description": "이상치 없음"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.percentile · IQR 접근 순서",
        "body": "NumPy OR 조건은 | 연산자를 쓰며 각 비교를 괄호로 묶습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `(arr < lo) | (arr > hi)` 입니다.",
        "codeExample": "(arr < lo) | (arr > hi)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `(arr < lo) | (arr > hi)` 를 적용해 보세요.",
        "codeExample": "(arr < lo) | (arr > hi)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef detect_outliers(values):\n    arr = np.array(values, dtype=float)\n    q1, q3 = np.percentile(arr, [25, 75])\n    iqr = q3 - q1\n    lo, hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr\n    return [float(x) for x in arr[(arr < lo) | (arr > hi)]]"
      }
    ],
    "sourceRef": "Python Lib D3B — np.percentile · IQR",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 상한·하한 클리핑(np.clip)",
      "story": "사분위수(IQR) 기반 이상치 탐지의 변형 연습 문제입니다.",
      "goal": "배열을 [lo, hi] 범위로 잘라 리스트로 반환하는 clip_arr(values, lo, hi)를 작성하세요.",
      "providedData": "함수: clip_arr(...) · 입력 예시: [[-5, 3, 12], 0, 10]",
      "expectedOutput": "clip_arr([-5, 3, 12], 0, 10) == [0, 3, 10]",
      "starterCode": "import numpy as np\n\ndef clip_arr(values, lo, hi):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef clip_arr(values, lo, hi):\n    return np.clip(np.array(values), lo, hi).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "clip_arr",
        "testCases": [
          {
            "args": [
              [
                -5,
                3,
                12
              ],
              0,
              10
            ],
            "expected": [
              0,
              3,
              10
            ],
            "description": "0~10 클리핑"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D3-7",
    "version": "5.0.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-pipe",
    "sectionTitle": "이상치(IQR) · 상관계수 · 분석 파이프라인 보스",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "피어슨 상관계수 계산 (np.corrcoef)",
    "conceptTag": "np.corrcoef · 상관분석",
    "story": "공부 시간과 시험 점수 사이에 얼마나 강한 선형 관계가 있는지 상관계수(r)로 측정합니다.",
    "goal": "두 숫자 리스트 x, y의 피어슨 상관계수(소수 2자리)를 반환하는 pearson_r(x, y)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: pearson_r(...) · 입력 예시: [[1, 2, 3, 4], [2, 4, 6, 8]]",
    "expectedOutput": "pearson_r([1, 2, 3, 4], [2, 4, 6, 8]) == 1.0",
    "starterCode": "import numpy as np\n\ndef pearson_r(x, y):\n    mat = np.corrcoef(x, y)\n    return round(float(___), 2)\n",
    "solutionCode": "import numpy as np\n\ndef pearson_r(x, y):\n    mat = np.corrcoef(x, y)\n    return round(float(mat[0, 1]), 2)",
    "grading": {
      "mode": "function",
      "functionName": "pearson_r",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3,
              4
            ],
            [
              2,
              4,
              6,
              8
            ]
          ],
          "expected": 1.0,
          "description": "완벽한 양의 상관"
        },
        {
          "args": [
            [
              1,
              2,
              3,
              4
            ],
            [
              8,
              6,
              4,
              2
            ]
          ],
          "expected": -1.0,
          "description": "완벽한 음의 상관"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.corrcoef · 상관분석 접근 순서",
        "body": "2x2 상관행렬의 비대각 원소 mat[0, 1]이 두 변수의 상관계수입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `mat[0, 1]` 입니다.",
        "codeExample": "mat[0, 1]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `mat[0, 1]` 를 적용해 보세요.",
        "codeExample": "mat[0, 1]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef pearson_r(x, y):\n    mat = np.corrcoef(x, y)\n    return round(float(mat[0, 1]), 2)"
      }
    ],
    "sourceRef": "Python Lib D3B — np.corrcoef · 상관분석",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 코사인 유사도",
      "story": "피어슨 상관계수 계산 (np.corrcoef)의 변형 연습 문제입니다.",
      "goal": "두 벡터의 코사인 유사도(소수 2자리)를 반환하는 cos_sim(a, b)를 작성하세요.",
      "providedData": "함수: cos_sim(...) · 입력 예시: [[1, 0], [1, 0]]",
      "expectedOutput": "cos_sim([1, 0], [1, 0]) == 1.0",
      "starterCode": "import numpy as np\n\ndef cos_sim(a, b):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef cos_sim(a, b):\n    va, vb = np.array(a, dtype=float), np.array(b, dtype=float)\n    return round(float(np.dot(va, vb) / (np.linalg.norm(va) * np.linalg.norm(vb))), 2)",
      "grading": {
        "mode": "function",
        "functionName": "cos_sim",
        "testCases": [
          {
            "args": [
              [
                1,
                0
              ],
              [
                1,
                0
              ]
            ],
            "expected": 1.0,
            "description": "동일 방향 1.0"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D3-8",
    "version": "5.0.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-pipe",
    "sectionTitle": "이상치(IQR) · 상관계수 · 분석 파이프라인 보스",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "연속형 점수 구간화 (pd.cut)",
    "conceptTag": "pd.cut · 비닝(Binning)",
    "story": "수치형 점수를 'C'(0~59), 'B'(60~79), 'A'(80~100) 등급으로 구간화합니다.",
    "goal": "점수 리스트 scores를 pd.cut으로 [-1, 59, 79, 100] 구간과 ['C', 'B', 'A'] 라벨로 변환한 문자열 리스트를 반환하는 grade_cut(scores)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: grade_cut(...) · 입력 예시: [[45, 70, 92, 60]]",
    "expectedOutput": "grade_cut([45, 70, 92, 60]) == [\"C\", \"B\", \"A\", \"B\"]",
    "starterCode": "import pandas as pd\n\ndef grade_cut(scores):\n    cats = pd.cut(scores, bins=[-1, 59, 79, 100], labels=___)\n    return [str(x) for x in cats]\n",
    "solutionCode": "import pandas as pd\n\ndef grade_cut(scores):\n    cats = pd.cut(scores, bins=[-1, 59, 79, 100], labels=['C', 'B', 'A'])\n    return [str(x) for x in cats]",
    "grading": {
      "mode": "function",
      "functionName": "grade_cut",
      "testCases": [
        {
          "args": [
            [
              45,
              70,
              92,
              60
            ]
          ],
          "expected": [
            "C",
            "B",
            "A",
            "B"
          ],
          "description": "등급 구간화"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pd.cut · 비닝(Binning) 접근 순서",
        "body": "bins 경계 개수보다 1개 적은 3개의 라벨 ['C', 'B', 'A']를 전달합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `['C', 'B', 'A']` 입니다.",
        "codeExample": "['C', 'B', 'A']"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `['C', 'B', 'A']` 를 적용해 보세요.",
        "codeExample": "['C', 'B', 'A']"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef grade_cut(scores):\n    cats = pd.cut(scores, bins=[-1, 59, 79, 100], labels=['C', 'B', 'A'])\n    return [str(x) for x in cats]"
      }
    ],
    "sourceRef": "Python Lib D3B — pd.cut · 비닝(Binning)",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 등급별 인원 수",
      "story": "연속형 점수 구간화 (pd.cut)의 변형 연습 문제입니다.",
      "goal": "grade_cut 결과의 각 등급 개수를 dict로 반환하는 grade_counts(scores)를 작성하세요.",
      "providedData": "함수: grade_counts(...) · 입력 예시: [[45, 70, 92, 85]]",
      "expectedOutput": "grade_counts([45, 70, 92, 85]) == {\"A\": 2, \"B\": 1, \"C\": 1}",
      "starterCode": "import pandas as pd\n\ndef grade_counts(scores):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef grade_counts(scores):\n    cats = pd.cut(scores, bins=[-1, 59, 79, 100], labels=['C', 'B', 'A'])\n    return {str(k): int(v) for k, v in pd.Series(cats).value_counts().items() if v > 0}",
      "grading": {
        "mode": "function",
        "functionName": "grade_counts",
        "testCases": [
          {
            "args": [
              [
                45,
                70,
                92,
                85
              ]
            ],
            "expected": {
              "A": 2,
              "B": 1,
              "C": 1
            },
            "description": "등급별 인원"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-9",
    "version": "5.0.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-pipe",
    "sectionTitle": "이상치(IQR) · 상관계수 · 분석 파이프라인 보스",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "원-핫 인코딩 (pd.get_dummies)",
    "conceptTag": "pd.get_dummies · 특성 공학",
    "story": "머신러닝 모델에 범주형 문자열을 넣기 위해 0/1 더미 변수 컬럼으로 확장합니다.",
    "goal": "문자열 리스트 labels를 pd.get_dummies(dtype=int)로 변환했을 때 생성되는 정렬된 컬럼명 리스트를 반환하는 dummy_cols(labels)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: dummy_cols(...) · 입력 예시: [[\"red\", \"blue\", \"red\", \"green\"]]",
    "expectedOutput": "dummy_cols([\"red\", \"blue\", \"red\", \"green\"]) == [\"blue\", \"green\", \"red\"]",
    "starterCode": "import pandas as pd\n\ndef dummy_cols(labels):\n    df = pd.get_dummies(pd.Series(labels), dtype=int)\n    return sorted(___)\n",
    "solutionCode": "import pandas as pd\n\ndef dummy_cols(labels):\n    df = pd.get_dummies(pd.Series(labels), dtype=int)\n    return sorted(df.columns.tolist())",
    "grading": {
      "mode": "function",
      "functionName": "dummy_cols",
      "testCases": [
        {
          "args": [
            [
              "red",
              "blue",
              "red",
              "green"
            ]
          ],
          "expected": [
            "blue",
            "green",
            "red"
          ],
          "description": "3개 더미 컬럼"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pd.get_dummies · 특성 공학 접근 순서",
        "body": "df.columns.tolist()로 생성된 원-핫 컬럼 이름들을 가져옵니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `df.columns.tolist()` 입니다.",
        "codeExample": "df.columns.tolist()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `df.columns.tolist()` 를 적용해 보세요.",
        "codeExample": "df.columns.tolist()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef dummy_cols(labels):\n    df = pd.get_dummies(pd.Series(labels), dtype=int)\n    return sorted(df.columns.tolist())"
      }
    ],
    "sourceRef": "Python Lib D3B — pd.get_dummies · 특성 공학",
    "verified": true,
    "baseXp": 55,
    "baseCoins": 50,
    "variant": {
      "titleSuffix": "변형: 선형 회귀 직선 기울기(polyfit)",
      "story": "원-핫 인코딩 (pd.get_dummies)의 변형 연습 문제입니다.",
      "goal": "np.polyfit(x, y, 1)로 1차 직선의 기울기(소수 2자리)를 반환하는 fit_slope(x, y)를 작성하세요.",
      "providedData": "함수: fit_slope(...) · 입력 예시: [[1, 2, 3], [3, 5, 7]]",
      "expectedOutput": "fit_slope([1, 2, 3], [3, 5, 7]) == 2.0",
      "starterCode": "import numpy as np\n\ndef fit_slope(x, y):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef fit_slope(x, y):\n    slope, _ = np.polyfit(x, y, 1)\n    return round(float(slope), 2)",
      "grading": {
        "mode": "function",
        "functionName": "fit_slope",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                3
              ],
              [
                3,
                5,
                7
              ]
            ],
            "expected": 2.0,
            "description": "기울기 2.0"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-10",
    "version": "5.0.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-pipe",
    "sectionTitle": "이상치(IQR) · 상관계수 · 분석 파이프라인 보스",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "D3B 보스: 결측치·그룹·상위 지표 파이프라인",
    "conceptTag": "pandas+NumPy 종합 파이프라인",
    "story": "Python Lib의 최종 보스! 결측 매출을 중앙값으로 보정하고, 유효 주문만 집계해 최고 매출 팀과 총액을 리포트하세요!",
    "goal": "rows([{'team':..., 'amt':..., 'valid':...}])에서 valid==True만 남기고, amt 결측치를 남은 amt 중앙값으로 채운 뒤, team별 amt 합계가 가장 큰 팀의 {'team': 팀명, 'total': 정수합계}를 반환하는 run_analytics_boss(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: run_analytics_boss(...) · 입력 예시: [[{\"team\": \"A\", \"amt\": 100, \"valid\": true}, {\"team\": \"A\", \"amt\": null, \"valid\": true}, {\"team\": \"B\", \"amt\": 150, \"valid\": true}, {\"team\": \"B\", \"amt\": 999, \"valid\": false}]]",
    "expectedOutput": "run_analytics_boss([{\"team\": \"A\", \"amt\": 100, \"valid\": true}, {\"team\": \"A\", \"amt\": null, \"valid\": true}, {\"team\": \"B\", \"amt\": 150, \"valid\": true}, {\"team\": \"B\", \"amt\": 999, \"valid\": false}]) == {\"team\": \"A\", \"total\": 225}",
    "starterCode": "import pandas as pd\n\ndef run_analytics_boss(rows):\n    df = pd.DataFrame(rows)\n    df = df[df['valid'] == True].copy()\n    df['amt'] = df['amt'].fillna(___)\n    g = df.groupby('team')['amt'].sum()\n    best_team = str(g.idxmax())\n    return {'team': best_team, 'total': int(g[best_team])}\n",
    "solutionCode": "import pandas as pd\n\ndef run_analytics_boss(rows):\n    df = pd.DataFrame(rows)\n    df = df[df['valid'] == True].copy()\n    df['amt'] = df['amt'].fillna(df['amt'].median())\n    g = df.groupby('team')['amt'].sum()\n    best_team = str(g.idxmax())\n    return {'team': best_team, 'total': int(g[best_team])}",
    "grading": {
      "mode": "function",
      "functionName": "run_analytics_boss",
      "testCases": [
        {
          "args": [
            [
              {
                "team": "A",
                "amt": 100,
                "valid": true
              },
              {
                "team": "A",
                "amt": null,
                "valid": true
              },
              {
                "team": "B",
                "amt": 150,
                "valid": true
              },
              {
                "team": "B",
                "amt": 999,
                "valid": false
              }
            ]
          ],
          "expected": {
            "team": "A",
            "total": 225
          },
          "description": "중앙값 125 보정 후 A=225 > B=150"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pandas+NumPy 종합 파이프라인 접근 순서",
        "body": "df['amt'].median()으로 중앙값을 구해 결측치를 채웁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `df['amt'].median()` 입니다.",
        "codeExample": "df['amt'].median()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `df['amt'].median()` 를 적용해 보세요.",
        "codeExample": "df['amt'].median()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef run_analytics_boss(rows):\n    df = pd.DataFrame(rows)\n    df = df[df['valid'] == True].copy()\n    df['amt'] = df['amt'].fillna(df['amt'].median())\n    g = df.groupby('team')['amt'].sum()\n    best_team = str(g.idxmax())\n    return {'team': best_team, 'total': int(g[best_team])}"
      }
    ],
    "sourceRef": "Python Lib D3B — pandas+NumPy 종합 파이프라인",
    "verified": true,
    "baseXp": 180,
    "baseCoins": 180,
    "variant": {
      "titleSuffix": "변형: 전체 유효 매출 평균",
      "story": "Python Lib 최종 보스: 결측치·그룹·상위 지표 종합 파이프라인의 변형 연습 문제입니다.",
      "goal": "valid==True 행의 결측을 0으로 채운 평균(소수 1자리)을 반환하는 valid_avg(rows)를 작성하세요.",
      "providedData": "함수: valid_avg(...) · 입력 예시: [[{\"amt\": 100, \"valid\": true}, {\"amt\": null, \"valid\": true}, {\"amt\": 500, \"valid\": false}]]",
      "expectedOutput": "valid_avg([{\"amt\": 100, \"valid\": true}, {\"amt\": null, \"valid\": true}, {\"amt\": 500, \"valid\": false}]) == 50.0",
      "starterCode": "import pandas as pd\n\ndef valid_avg(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef valid_avg(rows):\n    df = pd.DataFrame(rows)\n    df = df[df['valid'] == True].copy()\n    return round(float(df['amt'].fillna(0).mean()), 1)",
      "grading": {
        "mode": "function",
        "functionName": "valid_avg",
        "testCases": [
          {
            "args": [
              [
                {
                  "amt": 100,
                  "valid": true
                },
                {
                  "amt": null,
                  "valid": true
                },
                {
                  "amt": 500,
                  "valid": false
                }
              ]
            ],
            "expected": 50.0,
            "description": "(100+0)/2=50.0"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "데이터 타이탄 판다스룡",
      "title": "Python Lib D3B 보스",
      "maxHp": 300,
      "introLine": "pandas+NumPy 종합 파이프라인 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D3-11",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-ts",
    "sectionTitle": "pandas 시계열 (pct_change · shift · ewm · datetime)",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "일간 수익률 계산 (pct_change)",
    "conceptTag": "Series.pct_change()",
    "story": "금융·트래픽 시계열에서 전일 대비 변화율(%)을 구할 때 .pct_change()를 사용합니다.",
    "goal": "가격 리스트 prices의 전일 대비 변화율(%, 소수 1자리, 첫 NaN 제외) 리스트를 반환하는 daily_returns_pct(prices)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: daily_returns_pct(...) · 입력 예시: [[100, 110, 99]]",
    "expectedOutput": "daily_returns_pct([100, 110, 99]) == [10.0, -10.0]",
    "starterCode": "import pandas as pd\n\ndef daily_returns_pct(prices):\n    r = pd.Series(prices, dtype=float).___().dropna() * 100\n    return [round(float(x), 1) for x in r]\n",
    "solutionCode": "import pandas as pd\n\ndef daily_returns_pct(prices):\n    r = pd.Series(prices, dtype=float).pct_change().dropna() * 100\n    return [round(float(x), 1) for x in r]",
    "grading": {
      "mode": "function",
      "functionName": "daily_returns_pct",
      "testCases": [
        {
          "args": [
            [
              100,
              110,
              99
            ]
          ],
          "expected": [
            10.0,
            -10.0
          ],
          "description": "+10%, -10%"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Series.pct_change() 접근 순서",
        "body": "비율 변화량을 구하는 메서드는 .pct_change()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `pct_change` 입니다.",
        "codeExample": "pct_change"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `pct_change` 를 적용해 보세요.",
        "codeExample": "pct_change"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef daily_returns_pct(prices):\n    r = pd.Series(prices, dtype=float).pct_change().dropna() * 100\n    return [round(float(x), 1) for x in r]"
      }
    ],
    "sourceRef": "Python Lib D3C — Series.pct_change()",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: 2일 전 대비 변화량(diff(2))",
      "story": "일간 수익률 계산 (pct_change)의 변형 연습 문제입니다.",
      "goal": "2기간 전 대비 차분 리스트(정수)를 반환하는 diff_2(vals)를 작성하세요.",
      "providedData": "함수: diff_2(...) · 입력 예시: [[10, 12, 18, 25]]",
      "expectedOutput": "diff_2([10, 12, 18, 25]) == [8, 13]",
      "starterCode": "import pandas as pd\n\ndef diff_2(vals):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef diff_2(vals):\n    return pd.Series(vals).diff(2).dropna().astype(int).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "diff_2",
        "testCases": [
          {
            "args": [
              [
                10,
                12,
                18,
                25
              ]
            ],
            "expected": [
              8,
              13
            ],
            "description": "2스텝 차분"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-12",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-ts",
    "sectionTitle": "pandas 시계열 (pct_change · shift · ewm · datetime)",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "시차 피처 생성 (shift)",
    "conceptTag": "Series.shift(1)",
    "story": "시계열 머신러닝에서 '어제 매출(lag_1)'을 특성으로 만들 때 .shift(1)을 사용합니다.",
    "goal": "리스트 vals에서 전날 값(shift(1), 첫 행은 0 채움) 정수 리스트를 반환하는 lag1_feature(vals)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: lag1_feature(...) · 입력 예시: [[10, 20, 30, 40]]",
    "expectedOutput": "lag1_feature([10, 20, 30, 40]) == [0, 10, 20, 30]",
    "starterCode": "import pandas as pd\n\ndef lag1_feature(vals):\n    return pd.Series(vals).___(1).fillna(0).astype(int).tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef lag1_feature(vals):\n    return pd.Series(vals).shift(1).fillna(0).astype(int).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "lag1_feature",
      "testCases": [
        {
          "args": [
            [
              10,
              20,
              30,
              40
            ]
          ],
          "expected": [
            0,
            10,
            20,
            30
          ],
          "description": "1칸 시차"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Series.shift(1) 접근 순서",
        "body": "값을 아래로 1칸 미는 메서드는 .shift(1)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `shift` 입니다.",
        "codeExample": "shift"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `shift` 를 적용해 보세요.",
        "codeExample": "shift"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef lag1_feature(vals):\n    return pd.Series(vals).shift(1).fillna(0).astype(int).tolist()"
      }
    ],
    "sourceRef": "Python Lib D3C — Series.shift(1)",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: 다음 날 값(shift(-1))",
      "story": "시차 피처 생성 (shift)의 변형 연습 문제입니다.",
      "goal": "다음 날 값(마지막 행 0 채움)을 반환하는 lead1_feature(vals)를 작성하세요.",
      "providedData": "함수: lead1_feature(...) · 입력 예시: [[10, 20, 30]]",
      "expectedOutput": "lead1_feature([10, 20, 30]) == [20, 30, 0]",
      "starterCode": "import pandas as pd\n\ndef lead1_feature(vals):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef lead1_feature(vals):\n    return pd.Series(vals).shift(-1).fillna(0).astype(int).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "lead1_feature",
        "testCases": [
          {
            "args": [
              [
                10,
                20,
                30
              ]
            ],
            "expected": [
              20,
              30,
              0
            ],
            "description": "1칸 선행"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-13",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-ts",
    "sectionTitle": "pandas 시계열 (pct_change · shift · ewm · datetime)",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "누적 확장 평균 (expanding().mean())",
    "conceptTag": "expanding().mean()",
    "story": "첫날부터 현재 시점까지의 누적 평균 추세를 구할 때 .expanding().mean()을 사용합니다.",
    "goal": "숫자 리스트 vals의 시점별 누적 평균(소수 1자리) 리스트를 반환하는 cum_avg(vals)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: cum_avg(...) · 입력 예시: [[10, 20, 30]]",
    "expectedOutput": "cum_avg([10, 20, 30]) == [10.0, 15.0, 20.0]",
    "starterCode": "import pandas as pd\n\ndef cum_avg(vals):\n    s = pd.Series(vals, dtype=float).___().mean()\n    return [round(float(x), 1) for x in s]\n",
    "solutionCode": "import pandas as pd\n\ndef cum_avg(vals):\n    s = pd.Series(vals, dtype=float).expanding().mean()\n    return [round(float(x), 1) for x in s]",
    "grading": {
      "mode": "function",
      "functionName": "cum_avg",
      "testCases": [
        {
          "args": [
            [
              10,
              20,
              30
            ]
          ],
          "expected": [
            10.0,
            15.0,
            20.0
          ],
          "description": "누적 평균"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "expanding().mean() 접근 순서",
        "body": "처음부터 현재까지 창을 넓히는 메서드는 .expanding()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `expanding` 입니다.",
        "codeExample": "expanding"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `expanding` 를 적용해 보세요.",
        "codeExample": "expanding"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef cum_avg(vals):\n    s = pd.Series(vals, dtype=float).expanding().mean()\n    return [round(float(x), 1) for x in s]"
      }
    ],
    "sourceRef": "Python Lib D3C — expanding().mean()",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: 누적 최댓값 (cummax)",
      "story": "누적 확장 평균 (expanding().mean())의 변형 연습 문제입니다.",
      "goal": "현재까지의 역대 최고값 리스트를 반환하는 running_max(vals)를 작성하세요.",
      "providedData": "함수: running_max(...) · 입력 예시: [[3, 1, 5, 2, 8]]",
      "expectedOutput": "running_max([3, 1, 5, 2, 8]) == [3, 3, 5, 5, 8]",
      "starterCode": "import pandas as pd\n\ndef running_max(vals):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef running_max(vals):\n    return pd.Series(vals).cummax().tolist()",
      "grading": {
        "mode": "function",
        "functionName": "running_max",
        "testCases": [
          {
            "args": [
              [
                3,
                1,
                5,
                2,
                8
              ]
            ],
            "expected": [
              3,
              3,
              5,
              5,
              8
            ],
            "description": "역대 최고"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-14",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-ts",
    "sectionTitle": "pandas 시계열 (pct_change · shift · ewm · datetime)",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "지수 이동평균 (ewm().mean())",
    "conceptTag": "ewm(span=k).mean()",
    "story": "최근 데이터에 더 큰 가중치를 주는 지수 이동평균(EMA)은 주가·트래픽 예측의 핵심입니다.",
    "goal": "숫자 리스트 vals의 span=3 지수 이동평균(adjust=False, 소수 2자리) 리스트를 반환하는 ema_3(vals)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: ema_3(...) · 입력 예시: [[10, 20, 30]]",
    "expectedOutput": "ema_3([10, 20, 30]) == [10.0, 15.0, 22.5]",
    "starterCode": "import pandas as pd\n\ndef ema_3(vals):\n    s = pd.Series(vals, dtype=float).___(span=3, adjust=False).mean()\n    return [round(float(x), 2) for x in s]\n",
    "solutionCode": "import pandas as pd\n\ndef ema_3(vals):\n    s = pd.Series(vals, dtype=float).ewm(span=3, adjust=False).mean()\n    return [round(float(x), 2) for x in s]",
    "grading": {
      "mode": "function",
      "functionName": "ema_3",
      "testCases": [
        {
          "args": [
            [
              10,
              20,
              30
            ]
          ],
          "expected": [
            10.0,
            15.0,
            22.5
          ],
          "description": "EMA span=3"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "ewm(span=k).mean() 접근 순서",
        "body": "지수 가중 이동 창 메서드는 .ewm(span=3, adjust=False)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `ewm` 입니다.",
        "codeExample": "ewm"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `ewm` 를 적용해 보세요.",
        "codeExample": "ewm"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef ema_3(vals):\n    s = pd.Series(vals, dtype=float).ewm(span=3, adjust=False).mean()\n    return [round(float(x), 2) for x in s]"
      }
    ],
    "sourceRef": "Python Lib D3C — ewm(span=k).mean()",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: 3일 이동 합계",
      "story": "지수 이동평균 (ewm().mean())의 변형 연습 문제입니다.",
      "goal": "rolling(3).sum() 결과(NaN 제외, 정수)를 반환하는 roll3_sum(vals)를 작성하세요.",
      "providedData": "함수: roll3_sum(...) · 입력 예시: [[1, 2, 3, 4]]",
      "expectedOutput": "roll3_sum([1, 2, 3, 4]) == [6, 9]",
      "starterCode": "import pandas as pd\n\ndef roll3_sum(vals):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef roll3_sum(vals):\n    return pd.Series(vals).rolling(3).sum().dropna().astype(int).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "roll3_sum",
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
            "expected": [
              6,
              9
            ],
            "description": "3일 이동합"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-15",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-ts",
    "sectionTitle": "pandas 시계열 (pct_change · shift · ewm · datetime)",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "D3C 보스: 날짜 파싱(to_datetime) 월별 매출 집계",
    "conceptTag": "pd.to_datetime · .dt.month",
    "story": "문자열 날짜('2026-01-15')를 datetime으로 변환해 월별 매출 합계를 집계하세요!",
    "goal": "rows([{'date':..., 'amt':...}])에서 date를 pd.to_datetime으로 변환한 뒤 월(int, .dt.month)별 amt 합계 dict를 반환하는 monthly_sales(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: monthly_sales(...) · 입력 예시: [[{\"date\": \"2026-01-10\", \"amt\": 100}, {\"date\": \"2026-01-25\", \"amt\": 50}, {\"date\": \"2026-02-03\", \"amt\": 200}]]",
    "expectedOutput": "monthly_sales([{\"date\": \"2026-01-10\", \"amt\": 100}, {\"date\": \"2026-01-25\", \"amt\": 50}, {\"date\": \"2026-02-03\", \"amt\": 200}]) == {\"1\": 150, \"2\": 200}",
    "starterCode": "import pandas as pd\n\ndef monthly_sales(rows):\n    df = pd.DataFrame(rows)\n    df['month'] = pd.to_datetime(df['date']).___\n    g = df.groupby('month')['amt'].sum()\n    return {int(k): int(v) for k, v in g.items()}\n",
    "solutionCode": "import pandas as pd\n\ndef monthly_sales(rows):\n    df = pd.DataFrame(rows)\n    df['month'] = pd.to_datetime(df['date']).dt.month\n    g = df.groupby('month')['amt'].sum()\n    return {int(k): int(v) for k, v in g.items()}",
    "grading": {
      "mode": "function",
      "functionName": "monthly_sales",
      "testCases": [
        {
          "args": [
            [
              {
                "date": "2026-01-10",
                "amt": 100
              },
              {
                "date": "2026-01-25",
                "amt": 50
              },
              {
                "date": "2026-02-03",
                "amt": 200
              }
            ]
          ],
          "expected": {
            "1": 150,
            "2": 200
          },
          "description": "1월 150, 2월 200"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pd.to_datetime · .dt.month 접근 순서",
        "body": "datetime Series에서 월 숫자를 꺼내는 속성은 .dt.month 입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `dt.month` 입니다.",
        "codeExample": "dt.month"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `dt.month` 를 적용해 보세요.",
        "codeExample": "dt.month"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef monthly_sales(rows):\n    df = pd.DataFrame(rows)\n    df['month'] = pd.to_datetime(df['date']).dt.month\n    g = df.groupby('month')['amt'].sum()\n    return {int(k): int(v) for k, v in g.items()}"
      }
    ],
    "sourceRef": "Python Lib D3C — pd.to_datetime · .dt.month",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 연도별 건수 집계",
      "story": "D3C 보스: 날짜 파싱(to_datetime) 월별 매출 집계의 변형 연습 문제입니다.",
      "goal": "연도(.dt.year)별 행 수 dict를 반환하는 yearly_counts(dates)를 작성하세요.",
      "providedData": "함수: yearly_counts(...) · 입력 예시: [[\"2025-12-01\", \"2026-01-01\", \"2026-05-05\"]]",
      "expectedOutput": "yearly_counts([\"2025-12-01\", \"2026-01-01\", \"2026-05-05\"]) == {\"2026\": 2, \"2025\": 1}",
      "starterCode": "import pandas as pd\n\ndef yearly_counts(dates):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef yearly_counts(dates):\n    vc = pd.to_datetime(pd.Series(dates)).dt.year.value_counts()\n    return {int(k): int(v) for k, v in vc.items()}",
      "grading": {
        "mode": "function",
        "functionName": "yearly_counts",
        "testCases": [
          {
            "args": [
              [
                "2025-12-01",
                "2026-01-01",
                "2026-05-05"
              ]
            ],
            "expected": {
              "2026": 2,
              "2025": 1
            },
            "description": "연도별 건수"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "D3C 데이터 수호자",
      "title": "Python Lib D3C 보스",
      "maxHp": 190,
      "introLine": "pd.to_datetime · .dt.month 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D3-16",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-reshape",
    "sectionTitle": "crosstab · melt · qcut · 그룹 transform/rank",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "교차 빈도표 (pd.crosstab)",
    "conceptTag": "pd.crosstab",
    "story": "두 범주형 변수(등급 vs 구매여부)의 교차 빈도를 한 줄로 집계합니다.",
    "goal": "rows([{'tier':..., 'bought':...}])의 crosstab에서 특정 (tier, bought) 빈도를 정수로 반환하는 cross_count(rows, tier, bought)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: cross_count(...) · 입력 예시: [[{\"tier\": \"VIP\", \"bought\": \"Y\"}, {\"tier\": \"VIP\", \"bought\": \"Y\"}, {\"tier\": \"NEW\", \"bought\": \"N\"}], \"VIP\", \"Y\"]",
    "expectedOutput": "cross_count([{\"tier\": \"VIP\", \"bought\": \"Y\"}, {\"tier\": \"VIP\", \"bought\": \"Y\"}, {\"tier\": \"NEW\", \"bought\": \"N\"}], \"VIP\", \"Y\") == 2",
    "starterCode": "import pandas as pd\n\ndef cross_count(rows, tier, bought):\n    df = pd.DataFrame(rows)\n    ct = pd.___(df['tier'], df['bought'])\n    return int(ct.loc[tier, bought])\n",
    "solutionCode": "import pandas as pd\n\ndef cross_count(rows, tier, bought):\n    df = pd.DataFrame(rows)\n    ct = pd.crosstab(df['tier'], df['bought'])\n    return int(ct.loc[tier, bought])",
    "grading": {
      "mode": "function",
      "functionName": "cross_count",
      "testCases": [
        {
          "args": [
            [
              {
                "tier": "VIP",
                "bought": "Y"
              },
              {
                "tier": "VIP",
                "bought": "Y"
              },
              {
                "tier": "NEW",
                "bought": "N"
              }
            ],
            "VIP",
            "Y"
          ],
          "expected": 2,
          "description": "VIP-Y=2"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pd.crosstab 접근 순서",
        "body": "교차 빈도표 함수는 pd.crosstab(행Series, 열Series)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `crosstab` 입니다.",
        "codeExample": "crosstab"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `crosstab` 를 적용해 보세요.",
        "codeExample": "crosstab"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef cross_count(rows, tier, bought):\n    df = pd.DataFrame(rows)\n    ct = pd.crosstab(df['tier'], df['bought'])\n    return int(ct.loc[tier, bought])"
      }
    ],
    "sourceRef": "Python Lib D3D — pd.crosstab",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: 그룹별 고유값 수",
      "story": "교차 빈도표 (pd.crosstab)의 변형 연습 문제입니다.",
      "goal": "tier별 bought 고유값 수 dict를 반환하는 tier_nunique(rows)를 작성하세요.",
      "providedData": "함수: tier_nunique(...) · 입력 예시: [[{\"tier\": \"VIP\", \"bought\": \"Y\"}, {\"tier\": \"VIP\", \"bought\": \"N\"}]]",
      "expectedOutput": "tier_nunique([{\"tier\": \"VIP\", \"bought\": \"Y\"}, {\"tier\": \"VIP\", \"bought\": \"N\"}]) == {\"VIP\": 2}",
      "starterCode": "import pandas as pd\n\ndef tier_nunique(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef tier_nunique(rows):\n    g = pd.DataFrame(rows).groupby('tier')['bought'].nunique()\n    return {str(k): int(v) for k, v in g.items()}",
      "grading": {
        "mode": "function",
        "functionName": "tier_nunique",
        "testCases": [
          {
            "args": [
              [
                {
                  "tier": "VIP",
                  "bought": "Y"
                },
                {
                  "tier": "VIP",
                  "bought": "N"
                }
              ]
            ],
            "expected": {
              "VIP": 2
            },
            "description": "고유값 2"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-17",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-reshape",
    "sectionTitle": "crosstab · melt · qcut · 그룹 transform/rank",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "가로 표를 세로 긴 형식으로 변환 (pd.melt)",
    "conceptTag": "pd.melt (Unpivot)",
    "story": "Seaborn/Matplotlib 시각화를 위해 가로(wide) 표를 세로(long) 형식으로 녹이는 melt 패턴입니다.",
    "goal": "rows([{'name':..., 'py':..., 'sql':...}])를 id_vars=['name']로 melt한 뒤 총 행 수를 반환하는 melted_row_count(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: melted_row_count(...) · 입력 예시: [[{\"name\": \"A\", \"py\": 90, \"sql\": 80}, {\"name\": \"B\", \"py\": 70, \"sql\": 85}]]",
    "expectedOutput": "melted_row_count([{\"name\": \"A\", \"py\": 90, \"sql\": 80}, {\"name\": \"B\", \"py\": 70, \"sql\": 85}]) == 4",
    "starterCode": "import pandas as pd\n\ndef melted_row_count(rows):\n    df = pd.DataFrame(rows)\n    m = pd.___(df, id_vars=['name'], var_name='subject', value_name='score')\n    return int(len(m))\n",
    "solutionCode": "import pandas as pd\n\ndef melted_row_count(rows):\n    df = pd.DataFrame(rows)\n    m = pd.melt(df, id_vars=['name'], var_name='subject', value_name='score')\n    return int(len(m))",
    "grading": {
      "mode": "function",
      "functionName": "melted_row_count",
      "testCases": [
        {
          "args": [
            [
              {
                "name": "A",
                "py": 90,
                "sql": 80
              },
              {
                "name": "B",
                "py": 70,
                "sql": 85
              }
            ]
          ],
          "expected": 4,
          "description": "2명x2과목=4행"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pd.melt (Unpivot) 접근 순서",
        "body": "가로→세로 언피벗 함수는 pd.melt입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `melt` 입니다.",
        "codeExample": "melt"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `melt` 를 적용해 보세요.",
        "codeExample": "melt"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef melted_row_count(rows):\n    df = pd.DataFrame(rows)\n    m = pd.melt(df, id_vars=['name'], var_name='subject', value_name='score')\n    return int(len(m))"
      }
    ],
    "sourceRef": "Python Lib D3D — pd.melt (Unpivot)",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: melt 후 전체 평균 점수",
      "story": "가로 표를 세로 긴 형식으로 변환 (pd.melt)의 변형 연습 문제입니다.",
      "goal": "melt된 score 컬럼의 평균(소수 1자리)을 반환하는 melted_avg(rows)를 작성하세요.",
      "providedData": "함수: melted_avg(...) · 입력 예시: [[{\"name\": \"A\", \"py\": 90, \"sql\": 70}]]",
      "expectedOutput": "melted_avg([{\"name\": \"A\", \"py\": 90, \"sql\": 70}]) == 80.0",
      "starterCode": "import pandas as pd\n\ndef melted_avg(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef melted_avg(rows):\n    m = pd.melt(pd.DataFrame(rows), id_vars=['name'], value_name='score')\n    return round(float(m['score'].mean()), 1)",
      "grading": {
        "mode": "function",
        "functionName": "melted_avg",
        "testCases": [
          {
            "args": [
              [
                {
                  "name": "A",
                  "py": 90,
                  "sql": 70
                }
              ]
            ],
            "expected": 80.0,
            "description": "평균 80.0"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-18",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-reshape",
    "sectionTitle": "crosstab · melt · qcut · 그룹 transform/rank",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "동일 인원 분위수 구간화 (pd.qcut)",
    "conceptTag": "pd.qcut",
    "story": "점수 경계가 아니라 인원수가 균등하게 3분위(하/중/상)로 나누려면 pd.qcut을 사용합니다.",
    "goal": "점수 리스트 scores를 pd.qcut(..., q=3, labels=['L', 'M', 'H'])로 변환한 리스트를 반환하는 quantile_tier(scores)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: quantile_tier(...) · 입력 예시: [[10, 20, 50, 60, 90, 100]]",
    "expectedOutput": "quantile_tier([10, 20, 50, 60, 90, 100]) == [\"L\", \"L\", \"M\", \"M\", \"H\", \"H\"]",
    "starterCode": "import pandas as pd\n\ndef quantile_tier(scores):\n    q = pd.___(scores, q=3, labels=['L', 'M', 'H'])\n    return [str(x) for x in q]\n",
    "solutionCode": "import pandas as pd\n\ndef quantile_tier(scores):\n    q = pd.qcut(scores, q=3, labels=['L', 'M', 'H'])\n    return [str(x) for x in q]",
    "grading": {
      "mode": "function",
      "functionName": "quantile_tier",
      "testCases": [
        {
          "args": [
            [
              10,
              20,
              50,
              60,
              90,
              100
            ]
          ],
          "expected": [
            "L",
            "L",
            "M",
            "M",
            "H",
            "H"
          ],
          "description": "3분위 균등 분할"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "pd.qcut 접근 순서",
        "body": "동일 빈도 분위수 분할 함수는 pd.qcut입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `qcut` 입니다.",
        "codeExample": "qcut"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `qcut` 를 적용해 보세요.",
        "codeExample": "qcut"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef quantile_tier(scores):\n    q = pd.qcut(scores, q=3, labels=['L', 'M', 'H'])\n    return [str(x) for x in q]"
      }
    ],
    "sourceRef": "Python Lib D3D — pd.qcut",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: 2분위 상/하위 분할",
      "story": "동일 인원 분위수 구간화 (pd.qcut)의 변형 연습 문제입니다.",
      "goal": "q=2, labels=['LOW', 'HIGH'] 리스트를 반환하는 split_half(scores)를 작성하세요.",
      "providedData": "함수: split_half(...) · 입력 예시: [[10, 20, 80, 90]]",
      "expectedOutput": "split_half([10, 20, 80, 90]) == [\"LOW\", \"LOW\", \"HIGH\", \"HIGH\"]",
      "starterCode": "import pandas as pd\n\ndef split_half(scores):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef split_half(scores):\n    return [str(x) for x in pd.qcut(scores, q=2, labels=['LOW', 'HIGH'])]",
      "grading": {
        "mode": "function",
        "functionName": "split_half",
        "testCases": [
          {
            "args": [
              [
                10,
                20,
                80,
                90
              ]
            ],
            "expected": [
              "LOW",
              "LOW",
              "HIGH",
              "HIGH"
            ],
            "description": "2분위"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-19",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-reshape",
    "sectionTitle": "crosstab · melt · qcut · 그룹 transform/rank",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "그룹 내 비중 계산 (groupby().transform('sum'))",
    "conceptTag": "groupby().transform()",
    "story": "행 수를 줄이지 않고 각 행에 자신이 속한 팀의 합계를 붙여 팀 내 기여도(%)를 계산합니다.",
    "goal": "rows([{'team':..., 'amt':...}])에서 각 행이 소속 팀 총액에서 차지하는 비율(%, 소수 1자리) 리스트를 반환하는 within_team_share(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: within_team_share(...) · 입력 예시: [[{\"team\": \"A\", \"amt\": 25}, {\"team\": \"A\", \"amt\": 75}, {\"team\": \"B\", \"amt\": 100}]]",
    "expectedOutput": "within_team_share([{\"team\": \"A\", \"amt\": 25}, {\"team\": \"A\", \"amt\": 75}, {\"team\": \"B\", \"amt\": 100}]) == [25.0, 75.0, 100.0]",
    "starterCode": "import pandas as pd\n\ndef within_team_share(rows):\n    df = pd.DataFrame(rows)\n    team_sum = df.groupby('team')['amt'].___('sum')\n    pct = (df['amt'] / team_sum) * 100\n    return [round(float(x), 1) for x in pct]\n",
    "solutionCode": "import pandas as pd\n\ndef within_team_share(rows):\n    df = pd.DataFrame(rows)\n    team_sum = df.groupby('team')['amt'].transform('sum')\n    pct = (df['amt'] / team_sum) * 100\n    return [round(float(x), 1) for x in pct]",
    "grading": {
      "mode": "function",
      "functionName": "within_team_share",
      "testCases": [
        {
          "args": [
            [
              {
                "team": "A",
                "amt": 25
              },
              {
                "team": "A",
                "amt": 75
              },
              {
                "team": "B",
                "amt": 100
              }
            ]
          ],
          "expected": [
            25.0,
            75.0,
            100.0
          ],
          "description": "팀 내 비중"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "groupby().transform() 접근 순서",
        "body": "원본 길이를 유지하며 그룹 집계를 브로드캐스팅하는 메서드는 .transform('sum')입니다."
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
        "codeExample": "import pandas as pd\n\ndef within_team_share(rows):\n    df = pd.DataFrame(rows)\n    team_sum = df.groupby('team')['amt'].transform('sum')\n    pct = (df['amt'] / team_sum) * 100\n    return [round(float(x), 1) for x in pct]"
      }
    ],
    "sourceRef": "Python Lib D3D — groupby().transform()",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: 팀 평균 대비 초과 여부",
      "story": "그룹 내 비중 계산 (groupby().transform('sum'))의 변형 연습 문제입니다.",
      "goal": "자신의 amt가 소속 팀 평균보다 크면 True인 불리언 리스트를 반환하는 above_team_mean(rows)를 작성하세요.",
      "providedData": "함수: above_team_mean(...) · 입력 예시: [[{\"team\": \"A\", \"amt\": 10}, {\"team\": \"A\", \"amt\": 30}]]",
      "expectedOutput": "above_team_mean([{\"team\": \"A\", \"amt\": 10}, {\"team\": \"A\", \"amt\": 30}]) == [false, true]",
      "starterCode": "import pandas as pd\n\ndef above_team_mean(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef above_team_mean(rows):\n    df = pd.DataFrame(rows)\n    return (df['amt'] > df.groupby('team')['amt'].transform('mean')).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "above_team_mean",
        "testCases": [
          {
            "args": [
              [
                {
                  "team": "A",
                  "amt": 10
                },
                {
                  "team": "A",
                  "amt": 30
                }
              ]
            ],
            "expected": [
              false,
              true
            ],
            "description": "팀 평균 20 초과"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-20",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-reshape",
    "sectionTitle": "crosstab · melt · qcut · 그룹 transform/rank",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "D3D 보스: 그룹별 순위 매기기 (groupby().rank())",
    "conceptTag": "groupby().rank()",
    "story": "SQL의 RANK() OVER (PARTITION BY dept ORDER BY score DESC)를 pandas 한 줄로 구현하세요!",
    "goal": "rows([{'dept':..., 'score':...}])에서 부서별 score 내림차순 순위(method='min', 정수) 리스트를 반환하는 dept_ranks(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: dept_ranks(...) · 입력 예시: [[{\"dept\": \"A\", \"score\": 90}, {\"dept\": \"A\", \"score\": 100}, {\"dept\": \"B\", \"score\": 70}]]",
    "expectedOutput": "dept_ranks([{\"dept\": \"A\", \"score\": 90}, {\"dept\": \"A\", \"score\": 100}, {\"dept\": \"B\", \"score\": 70}]) == [2, 1, 1]",
    "starterCode": "import pandas as pd\n\ndef dept_ranks(rows):\n    df = pd.DataFrame(rows)\n    r = df.groupby('dept')['score'].___(ascending=False, method='min')\n    return r.astype(int).tolist()\n",
    "solutionCode": "import pandas as pd\n\ndef dept_ranks(rows):\n    df = pd.DataFrame(rows)\n    r = df.groupby('dept')['score'].rank(ascending=False, method='min')\n    return r.astype(int).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "dept_ranks",
      "testCases": [
        {
          "args": [
            [
              {
                "dept": "A",
                "score": 90
              },
              {
                "dept": "A",
                "score": 100
              },
              {
                "dept": "B",
                "score": 70
              }
            ]
          ],
          "expected": [
            2,
            1,
            1
          ],
          "description": "부서별 순위"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "groupby().rank() 접근 순서",
        "body": "그룹별 순위 메서드는 .rank(ascending=False, method='min')입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `rank` 입니다.",
        "codeExample": "rank"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `rank` 를 적용해 보세요.",
        "codeExample": "rank"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef dept_ranks(rows):\n    df = pd.DataFrame(rows)\n    r = df.groupby('dept')['score'].rank(ascending=False, method='min')\n    return r.astype(int).tolist()"
      }
    ],
    "sourceRef": "Python Lib D3D — groupby().rank()",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 전체 백분위 순위 (pct=True)",
      "story": "D3D 보스: 그룹별 순위 매기기 (groupby().rank())의 변형 연습 문제입니다.",
      "goal": "전체에서의 백분위 순위(소수 2자리) 리스트를 반환하는 pct_ranks(scores)를 작성하세요.",
      "providedData": "함수: pct_ranks(...) · 입력 예시: [[10, 20, 30, 40]]",
      "expectedOutput": "pct_ranks([10, 20, 30, 40]) == [0.25, 0.5, 0.75, 1.0]",
      "starterCode": "import pandas as pd\n\ndef pct_ranks(scores):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef pct_ranks(scores):\n    return [round(float(x), 2) for x in pd.Series(scores).rank(pct=True)]",
      "grading": {
        "mode": "function",
        "functionName": "pct_ranks",
        "testCases": [
          {
            "args": [
              [
                10,
                20,
                30,
                40
              ]
            ],
            "expected": [
              0.25,
              0.5,
              0.75,
              1.0
            ],
            "description": "백분위 순위"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "D3D 데이터 수호자",
      "title": "Python Lib D3D 보스",
      "maxHp": 190,
      "introLine": "groupby().rank() 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D3-21",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-viz2",
    "sectionTitle": "회귀 예측 · 박스플롯 5수치 · 파레토 & 중급 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "1차 회귀선 추세 예측 (polyfit + polyval)",
    "conceptTag": "np.polyfit · np.polyval",
    "story": "산점도 위에 추세선을 그리고 새로운 x_new 지점의 예측값 y_hat을 구합니다.",
    "goal": "(x, y) 점들에 1차 직선을 피팅해 x_new에서의 예측값(소수 2자리)을 반환하는 predict_line(x, y, x_new)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: predict_line(...) · 입력 예시: [[1, 2, 3], [3, 5, 7], 5]",
    "expectedOutput": "predict_line([1, 2, 3], [3, 5, 7], 5) == 11.0",
    "starterCode": "import numpy as np\n\ndef predict_line(x, y, x_new):\n    coeffs = np.polyfit(x, y, 1)\n    return round(float(np.___(coeffs, x_new)), 2)\n",
    "solutionCode": "import numpy as np\n\ndef predict_line(x, y, x_new):\n    coeffs = np.polyfit(x, y, 1)\n    return round(float(np.polyval(coeffs, x_new)), 2)",
    "grading": {
      "mode": "function",
      "functionName": "predict_line",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3
            ],
            [
              3,
              5,
              7
            ],
            5
          ],
          "expected": 11.0,
          "description": "y=2x+1 -> x=5일 때 11.0"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.polyfit · np.polyval 접근 순서",
        "body": "피팅된 계수로 예측값을 계산하는 함수는 np.polyval(coeffs, x_new)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `polyval` 입니다.",
        "codeExample": "polyval"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `polyval` 를 적용해 보세요.",
        "codeExample": "polyval"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef predict_line(x, y, x_new):\n    coeffs = np.polyfit(x, y, 1)\n    return round(float(np.polyval(coeffs, x_new)), 2)"
      }
    ],
    "sourceRef": "Python Lib D3E — np.polyfit · np.polyval",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: 1차 직선 y절편 구하기",
      "story": "1차 회귀선 추세 예측 (polyfit + polyval)의 변형 연습 문제입니다.",
      "goal": "polyfit의 절편(coeffs[1], 소수 2자리)을 반환하는 fit_intercept(x, y)를 작성하세요.",
      "providedData": "함수: fit_intercept(...) · 입력 예시: [[1, 2, 3], [4, 7, 10]]",
      "expectedOutput": "fit_intercept([1, 2, 3], [4, 7, 10]) == 1.0",
      "starterCode": "import numpy as np\n\ndef fit_intercept(x, y):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef fit_intercept(x, y):\n    return round(float(np.polyfit(x, y, 1)[1]), 2)",
      "grading": {
        "mode": "function",
        "functionName": "fit_intercept",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                3
              ],
              [
                4,
                7,
                10
              ]
            ],
            "expected": 1.0,
            "description": "y=3x+1 절편 1.0"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D3-22",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-viz2",
    "sectionTitle": "회귀 예측 · 박스플롯 5수치 · 파레토 & 중급 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "박스플롯 5수치 요약 (Five-Number Summary)",
    "conceptTag": "np.percentile([0,25,50,75,100])",
    "story": "Matplotlib 박스플롯을 해석하는 핵심 통계량인 최솟값·Q1·중앙값·Q3·최댓값 5수치를 계산합니다.",
    "goal": "숫자 리스트 vals의 [min, q1, median, q3, max] 5수치(소수 1자리) 리스트를 반환하는 five_num_summary(vals)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: five_num_summary(...) · 입력 예시: [[10, 20, 30, 40, 50]]",
    "expectedOutput": "five_num_summary([10, 20, 30, 40, 50]) == [10.0, 20.0, 30.0, 40.0, 50.0]",
    "starterCode": "import numpy as np\n\ndef five_num_summary(vals):\n    pts = np.percentile(vals, ___)\n    return [round(float(x), 1) for x in pts]\n",
    "solutionCode": "import numpy as np\n\ndef five_num_summary(vals):\n    pts = np.percentile(vals, [0, 25, 50, 75, 100])\n    return [round(float(x), 1) for x in pts]",
    "grading": {
      "mode": "function",
      "functionName": "five_num_summary",
      "testCases": [
        {
          "args": [
            [
              10,
              20,
              30,
              40,
              50
            ]
          ],
          "expected": [
            10.0,
            20.0,
            30.0,
            40.0,
            50.0
          ],
          "description": "5수치 요약"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.percentile([0,25,50,75,100]) 접근 순서",
        "body": "백분위수 리스트 [0, 25, 50, 75, 100]을 전달합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `[0, 25, 50, 75, 100]` 입니다.",
        "codeExample": "[0, 25, 50, 75, 100]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `[0, 25, 50, 75, 100]` 를 적용해 보세요.",
        "codeExample": "[0, 25, 50, 75, 100]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef five_num_summary(vals):\n    pts = np.percentile(vals, [0, 25, 50, 75, 100])\n    return [round(float(x), 1) for x in pts]"
      }
    ],
    "sourceRef": "Python Lib D3E — np.percentile([0,25,50,75,100])",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: 사분위 범위(IQR) 값",
      "story": "박스플롯 5수치 요약 (Five-Number Summary)의 변형 연습 문제입니다.",
      "goal": "Q3 - Q1(소수 1자리)을 반환하는 calc_iqr(vals)를 작성하세요.",
      "providedData": "함수: calc_iqr(...) · 입력 예시: [[10, 20, 30, 40, 50]]",
      "expectedOutput": "calc_iqr([10, 20, 30, 40, 50]) == 20.0",
      "starterCode": "import numpy as np\n\ndef calc_iqr(vals):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef calc_iqr(vals):\n    q1, q3 = np.percentile(vals, [25, 75])\n    return round(float(q3 - q1), 1)",
      "grading": {
        "mode": "function",
        "functionName": "calc_iqr",
        "testCases": [
          {
            "args": [
              [
                10,
                20,
                30,
                40,
                50
              ]
            ],
            "expected": 20.0,
            "description": "40-20=20.0"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D3-23",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-viz2",
    "sectionTitle": "회귀 예측 · 박스플롯 5수치 · 파레토 & 중급 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "파레토 차트용 누적 매출 비중(%)",
    "conceptTag": "sort_values · cumsum",
    "story": "파레토(80/20) 차트를 그리기 위해 매출 내림차순 정렬 후 누적 비중(%) 곡선을 생성합니다.",
    "goal": "매출 리스트 sales를 내림차순 정렬한 뒤 각 지점의 누적 비중(%, 소수 1자리) 리스트를 반환하는 pareto_cum_pct(sales)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: pareto_cum_pct(...) · 입력 예시: [[10, 50, 40]]",
    "expectedOutput": "pareto_cum_pct([10, 50, 40]) == [50.0, 90.0, 100.0]",
    "starterCode": "import pandas as pd\n\ndef pareto_cum_pct(sales):\n    s = pd.Series(sales, dtype=float).sort_values(ascending=False)\n    cum_pct = (s.___() / s.sum()) * 100\n    return [round(float(x), 1) for x in cum_pct]\n",
    "solutionCode": "import pandas as pd\n\ndef pareto_cum_pct(sales):\n    s = pd.Series(sales, dtype=float).sort_values(ascending=False)\n    cum_pct = (s.cumsum() / s.sum()) * 100\n    return [round(float(x), 1) for x in cum_pct]",
    "grading": {
      "mode": "function",
      "functionName": "pareto_cum_pct",
      "testCases": [
        {
          "args": [
            [
              10,
              50,
              40
            ]
          ],
          "expected": [
            50.0,
            90.0,
            100.0
          ],
          "description": "파레토 누적 곡선"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "sort_values · cumsum 접근 순서",
        "body": "정렬된 Series에 .cumsum()으로 누적합을 구해 전체 합으로 나눕니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `cumsum` 입니다.",
        "codeExample": "cumsum"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `cumsum` 를 적용해 보세요.",
        "codeExample": "cumsum"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef pareto_cum_pct(sales):\n    s = pd.Series(sales, dtype=float).sort_values(ascending=False)\n    cum_pct = (s.cumsum() / s.sum()) * 100\n    return [round(float(x), 1) for x in cum_pct]"
      }
    ],
    "sourceRef": "Python Lib D3E — sort_values · cumsum",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: 누적 80% 도달 상품 수",
      "story": "파레토 차트용 누적 매출 비중(%)의 변형 연습 문제입니다.",
      "goal": "누적 비중이 처음으로 80% 이상이 되기까지 필요한 상위 상품 개수를 반환하는 pareto_80_cnt(sales)를 작성하세요.",
      "providedData": "함수: pareto_80_cnt(...) · 입력 예시: [[50, 35, 10, 5]]",
      "expectedOutput": "pareto_80_cnt([50, 35, 10, 5]) == 2",
      "starterCode": "import pandas as pd\n\ndef pareto_80_cnt(sales):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef pareto_80_cnt(sales):\n    s = pd.Series(sales, dtype=float).sort_values(ascending=False)\n    pct = (s.cumsum() / s.sum()) * 100\n    return int((pct < 80).sum()) + 1",
      "grading": {
        "mode": "function",
        "functionName": "pareto_80_cnt",
        "testCases": [
          {
            "args": [
              [
                50,
                35,
                10,
                5
              ]
            ],
            "expected": 2,
            "description": "50+35=85% -> 2개"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-24",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-viz2",
    "sectionTitle": "회귀 예측 · 박스플롯 5수치 · 파레토 & 중급 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "상관행렬(df.corr)로 타깃과 최강 상관 특성 찾기",
    "conceptTag": "df.corr()",
    "story": "히트맵(Heatmap) 분석에서 타깃 변수('y')와 절댓값 상관계수가 가장 높은 입력 특성을 자동 선별합니다.",
    "goal": "rows(숫자형 컬럼들과 'y' 포함)에서 'y'를 제외한 컬럼 중 'y'와의 상관계수 절댓값이 가장 큰 컬럼명을 반환하는 best_corr_feature(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: best_corr_feature(...) · 입력 예시: [[{\"a\": 1, \"b\": 10, \"y\": 2}, {\"a\": 2, \"b\": 10, \"y\": 4}, {\"a\": 3, \"b\": 12, \"y\": 6}]]",
    "expectedOutput": "best_corr_feature([{\"a\": 1, \"b\": 10, \"y\": 2}, {\"a\": 2, \"b\": 10, \"y\": 4}, {\"a\": 3, \"b\": 12, \"y\": 6}]) == \"a\"",
    "starterCode": "import pandas as pd\n\ndef best_corr_feature(rows):\n    df = pd.DataFrame(rows)\n    corrs = df.___()['y'].drop('y').abs()\n    return str(corrs.idxmax())\n",
    "solutionCode": "import pandas as pd\n\ndef best_corr_feature(rows):\n    df = pd.DataFrame(rows)\n    corrs = df.corr()['y'].drop('y').abs()\n    return str(corrs.idxmax())",
    "grading": {
      "mode": "function",
      "functionName": "best_corr_feature",
      "testCases": [
        {
          "args": [
            [
              {
                "a": 1,
                "b": 10,
                "y": 2
              },
              {
                "a": 2,
                "b": 10,
                "y": 4
              },
              {
                "a": 3,
                "b": 12,
                "y": 6
              }
            ]
          ],
          "expected": "a",
          "description": "a가 y와 완벽 비례"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "df.corr() 접근 순서",
        "body": "DataFrame의 상관행렬 메서드는 .corr()입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `corr` 입니다.",
        "codeExample": "corr"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `corr` 를 적용해 보세요.",
        "codeExample": "corr"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef best_corr_feature(rows):\n    df = pd.DataFrame(rows)\n    corrs = df.corr()['y'].drop('y').abs()\n    return str(corrs.idxmax())"
      }
    ],
    "sourceRef": "Python Lib D3E — df.corr()",
    "verified": true,
    "baseXp": 80,
    "baseCoins": 75,
    "variant": {
      "titleSuffix": "변형: 두 컬럼 공분산",
      "story": "상관행렬(df.corr)로 타깃과 최강 상관 특성 찾기의 변형 연습 문제입니다.",
      "goal": "컬럼 a, b의 표본 공분산(소수 2자리)을 반환하는 col_cov(rows)를 작성하세요.",
      "providedData": "함수: col_cov(...) · 입력 예시: [[{\"a\": 1, \"b\": 2}, {\"a\": 2, \"b\": 4}, {\"a\": 3, \"b\": 6}]]",
      "expectedOutput": "col_cov([{\"a\": 1, \"b\": 2}, {\"a\": 2, \"b\": 4}, {\"a\": 3, \"b\": 6}]) == 2.0",
      "starterCode": "import pandas as pd\n\ndef col_cov(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef col_cov(rows):\n    df = pd.DataFrame(rows)\n    return round(float(df['a'].cov(df['b'])), 2)",
      "grading": {
        "mode": "function",
        "functionName": "col_cov",
        "testCases": [
          {
            "args": [
              [
                {
                  "a": 1,
                  "b": 2
                },
                {
                  "a": 2,
                  "b": 4
                },
                {
                  "a": 3,
                  "b": 6
                }
              ]
            ],
            "expected": 2.0,
            "description": "공분산 2.0"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D3-25",
    "version": "5.1.0",
    "subject": "data",
    "stage": 3,
    "sectionId": "data-3-viz2",
    "sectionTitle": "회귀 예측 · 박스플롯 5수치 · 파레토 & 중급 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "Python Lib 중급 최종 보스: 시계열·이상치·차트 요약 대시보드",
    "conceptTag": "중급 데이터 분석 총결산",
    "story": "Python Lib 중급 최종 보스! 월별 집계, 전월 대비 성장률, 최고 성장 월을 한 번에 계산하는 대시보드 파이프라인을 완성하세요!",
    "goal": "rows([{'date':..., 'amt':...}])에서 월별 매출 합계를 구해 월 오름차순 정렬 후, 전월 대비 성장률(%, 소수 1자리)이 가장 높았던 월(int)을 반환하는 peak_growth_month(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: peak_growth_month(...) · 입력 예시: [[{\"date\": \"2026-01-05\", \"amt\": 100}, {\"date\": \"2026-02-10\", \"amt\": 120}, {\"date\": \"2026-03-15\", \"amt\": 240}]]",
    "expectedOutput": "peak_growth_month([{\"date\": \"2026-01-05\", \"amt\": 100}, {\"date\": \"2026-02-10\", \"amt\": 120}, {\"date\": \"2026-03-15\", \"amt\": 240}]) == 3",
    "starterCode": "import pandas as pd\n\ndef peak_growth_month(rows):\n    df = pd.DataFrame(rows)\n    df['m'] = pd.to_datetime(df['date']).dt.month\n    monthly = df.groupby('m')['amt'].sum().sort_index()\n    growth = monthly.___().dropna()\n    return int(growth.idxmax())\n",
    "solutionCode": "import pandas as pd\n\ndef peak_growth_month(rows):\n    df = pd.DataFrame(rows)\n    df['m'] = pd.to_datetime(df['date']).dt.month\n    monthly = df.groupby('m')['amt'].sum().sort_index()\n    growth = monthly.pct_change().dropna()\n    return int(growth.idxmax())",
    "grading": {
      "mode": "function",
      "functionName": "peak_growth_month",
      "testCases": [
        {
          "args": [
            [
              {
                "date": "2026-01-05",
                "amt": 100
              },
              {
                "date": "2026-02-10",
                "amt": 120
              },
              {
                "date": "2026-03-15",
                "amt": 240
              }
            ]
          ],
          "expected": 3,
          "description": "3월 +100% 최고 성장"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "중급 데이터 분석 총결산 접근 순서",
        "body": "월별 매출 Series에 .pct_change().dropna()로 성장률을 구하고 idxmax()를 취합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `pct_change` 입니다.",
        "codeExample": "pct_change"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `pct_change` 를 적용해 보세요.",
        "codeExample": "pct_change"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef peak_growth_month(rows):\n    df = pd.DataFrame(rows)\n    df['m'] = pd.to_datetime(df['date']).dt.month\n    monthly = df.groupby('m')['amt'].sum().sort_index()\n    growth = monthly.pct_change().dropna()\n    return int(growth.idxmax())"
      }
    ],
    "sourceRef": "Python Lib D3E — 중급 데이터 분석 총결산",
    "verified": true,
    "baseXp": 220,
    "baseCoins": 220,
    "variant": {
      "titleSuffix": "변형: 최고 매출 월",
      "story": "Python Lib 중급 최종 보스: 시계열·이상치·차트 요약 대시보드의 변형 연습 문제입니다.",
      "goal": "총 매출이 가장 큰 월(int)을 반환하는 top_sales_month(rows)를 작성하세요.",
      "providedData": "함수: top_sales_month(...) · 입력 예시: [[{\"date\": \"2026-01-05\", \"amt\": 300}, {\"date\": \"2026-02-10\", \"amt\": 120}]]",
      "expectedOutput": "top_sales_month([{\"date\": \"2026-01-05\", \"amt\": 300}, {\"date\": \"2026-02-10\", \"amt\": 120}]) == 1",
      "starterCode": "import pandas as pd\n\ndef top_sales_month(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef top_sales_month(rows):\n    df = pd.DataFrame(rows)\n    df['m'] = pd.to_datetime(df['date']).dt.month\n    return int(df.groupby('m')['amt'].sum().idxmax())",
      "grading": {
        "mode": "function",
        "functionName": "top_sales_month",
        "testCases": [
          {
            "args": [
              [
                {
                  "date": "2026-01-05",
                  "amt": 300
                },
                {
                  "date": "2026-02-10",
                  "amt": 120
                }
              ]
            ],
            "expected": 1,
            "description": "1월 최고 매출"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "Python Lib 3스테이지 최종 보스",
      "title": "Python Lib 3스테이지 최종 보스",
      "maxHp": 320,
      "introLine": "중급 데이터 분석 총결산 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D4-1",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-linalg",
    "sectionTitle": "NumPy 선형대수 (행렬곱 · 단위벡터 · 거리행렬 · 연립방정식)",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "2층 신경망 순전파 (MLP Forward: ReLU(XW1+b1)W2+b2)",
    "conceptTag": "행렬곱(@) · 브로드캐스팅 · ReLU",
    "story": "딥러닝 다층 퍼셉트론(MLP)의 핵심인 2층 순전파 Y = ReLU(X @ W1 + b1) @ W2 + b2를 NumPy 벡터 연산으로 구현합니다.",
    "goal": "입력 X, 1층 가중치·편향 (W1, b1), 2층 가중치·편향 (W2, b2)에 대해 은닉층 ReLU(np.maximum(0, ...))를 거친 최종 출력(소수 2자리 2D 리스트)을 반환하는 mlp_forward(X, W1, b1, W2, b2)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: mlp_forward(...) · 입력 예시: [[[1, -2], [2, 1]], [[1, 0], [0, 1]], [0, 1], [[2], [3]], [1]]",
    "expectedOutput": "mlp_forward([[1, -2], [2, 1]], [[1, 0], [0, 1]], [0, 1], [[2], [3]], [1]) == [[3.0], [11.0]]",
    "starterCode": "import numpy as np\n\ndef mlp_forward(X, W1, b1, W2, b2):\n    Xa, W1a, b1a = np.array(X, dtype=float), np.array(W1, dtype=float), np.array(b1, dtype=float)\n    W2a, b2a = np.array(W2, dtype=float), np.array(b2, dtype=float)\n    H = np.maximum(0, ___)\n    out = H @ W2a + b2a\n    return np.round(out, 2).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef mlp_forward(X, W1, b1, W2, b2):\n    Xa, W1a, b1a = np.array(X, dtype=float), np.array(W1, dtype=float), np.array(b1, dtype=float)\n    W2a, b2a = np.array(W2, dtype=float), np.array(b2, dtype=float)\n    H = np.maximum(0, Xa @ W1a + b1a)\n    out = H @ W2a + b2a\n    return np.round(out, 2).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "mlp_forward",
      "testCases": [
        {
          "args": [
            [
              [
                1,
                -2
              ],
              [
                2,
                1
              ]
            ],
            [
              [
                1,
                0
              ],
              [
                0,
                1
              ]
            ],
            [
              0,
              1
            ],
            [
              [
                2
              ],
              [
                3
              ]
            ],
            [
              1
            ]
          ],
          "expected": [
            [
              3.0
            ],
            [
              11.0
            ]
          ],
          "description": "1층 ReLU 음수 차단 + 2층 선형 출력"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "행렬곱(@) · 브로드캐스팅 · ReLU 접근 순서",
        "body": "1층 선형 변환 Xa @ W1a + b1a에 np.maximum(0, ...)로 ReLU 비선형성을 적용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `Xa @ W1a + b1a` 입니다.",
        "codeExample": "Xa @ W1a + b1a"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `Xa @ W1a + b1a` 를 적용해 보세요.",
        "codeExample": "Xa @ W1a + b1a"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef mlp_forward(X, W1, b1, W2, b2):\n    Xa, W1a, b1a = np.array(X, dtype=float), np.array(W1, dtype=float), np.array(b1, dtype=float)\n    W2a, b2a = np.array(W2, dtype=float), np.array(b2, dtype=float)\n    H = np.maximum(0, Xa @ W1a + b1a)\n    out = H @ W2a + b2a\n    return np.round(out, 2).tolist()"
      }
    ],
    "sourceRef": "Python Lib D4A — 행렬곱(@) · 브로드캐스팅 · ReLU",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: L2 가중치 규제항(Weight Decay) 계산",
      "story": "2층 신경망 순전파 (MLP Forward: ReLU(XW1+b1)W2+b2)의 변형 연습 문제입니다.",
      "goal": "가중치 행렬 W와 규제 계수 lam에 대해 0.5 * lam * sum(W^2)(소수 4자리)을 반환하는 l2_penalty(W, lam)를 작성하세요.",
      "providedData": "함수: l2_penalty(...) · 입력 예시: [[[1, -2], [0, 3]], 0.1]",
      "expectedOutput": "l2_penalty([[1, -2], [0, 3]], 0.1) == 0.7",
      "starterCode": "import numpy as np\n\ndef l2_penalty(W, lam):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef l2_penalty(W, lam):\n    return round(float(0.5 * lam * np.sum(np.array(W, dtype=float) ** 2)), 4)",
      "grading": {
        "mode": "function",
        "functionName": "l2_penalty",
        "testCases": [
          {
            "args": [
              [
                [
                  1,
                  -2
                ],
                [
                  0,
                  3
                ]
              ],
              0.1
            ],
            "expected": 0.7,
            "description": "0.5 * 0.1 * (1+4+0+9) = 0.7"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-2",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-linalg",
    "sectionTitle": "NumPy 선형대수 (행렬곱 · 단위벡터 · 거리행렬 · 연립방정식)",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "L2 정규화 (단위 벡터 변환)",
    "conceptTag": "np.linalg.norm",
    "story": "임베딩 벡터 검색에서 방향만 비교하기 위해 각 벡터의 크기를 1로 맞추는 L2 정규화를 수행합니다.",
    "goal": "벡터 v를 L2 노름(np.linalg.norm)으로 나눠 소수 2자리 리스트로 반환하는 l2_normalize(v)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: l2_normalize(...) · 입력 예시: [[3, 4]]",
    "expectedOutput": "l2_normalize([3, 4]) == [0.6, 0.8]",
    "starterCode": "import numpy as np\n\ndef l2_normalize(v):\n    arr = np.array(v, dtype=float)\n    norm = np.linalg.___(arr)\n    return [round(float(x), 2) for x in (arr / norm)]\n",
    "solutionCode": "import numpy as np\n\ndef l2_normalize(v):\n    arr = np.array(v, dtype=float)\n    norm = np.linalg.norm(arr)\n    return [round(float(x), 2) for x in (arr / norm)]",
    "grading": {
      "mode": "function",
      "functionName": "l2_normalize",
      "testCases": [
        {
          "args": [
            [
              3,
              4
            ]
          ],
          "expected": [
            0.6,
            0.8
          ],
          "description": "노름 5 -> [0.6, 0.8]"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.linalg.norm 접근 순서",
        "body": "벡터의 L2 크기(길이)는 np.linalg.norm(arr)로 계산합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `norm` 입니다.",
        "codeExample": "norm"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `norm` 를 적용해 보세요.",
        "codeExample": "norm"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef l2_normalize(v):\n    arr = np.array(v, dtype=float)\n    norm = np.linalg.norm(arr)\n    return [round(float(x), 2) for x in (arr / norm)]"
      }
    ],
    "sourceRef": "Python Lib D4A — np.linalg.norm",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 맨해튼(L1) 거리",
      "story": "L2 정규화 (단위 벡터 변환)의 변형 연습 문제입니다.",
      "goal": "두 벡터의 L1 거리 합을 반환하는 l1_dist(a, b)를 작성하세요.",
      "providedData": "함수: l1_dist(...) · 입력 예시: [[1, 2, 3], [4, 0, 3]]",
      "expectedOutput": "l1_dist([1, 2, 3], [4, 0, 3]) == 5.0",
      "starterCode": "import numpy as np\n\ndef l1_dist(a, b):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef l1_dist(a, b):\n    return float(np.sum(np.abs(np.array(a) - np.array(b))))",
      "grading": {
        "mode": "function",
        "functionName": "l1_dist",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                3
              ],
              [
                4,
                0,
                3
              ]
            ],
            "expected": 5.0,
            "description": "|1-4|+|2-0|+0=5.0"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-3",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-linalg",
    "sectionTitle": "NumPy 선형대수 (행렬곱 · 단위벡터 · 거리행렬 · 연립방정식)",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "브로드캐스팅으로 쌍별 유클리드 거리 행렬 계산",
    "conceptTag": "3D 브로드캐스팅 거리 행렬",
    "story": "이중 반복문 없이 NumPy 축 확장(None) 브로드캐스팅만으로 모든 점 쌍의 거리를 한 번에 구합니다.",
    "goal": "2D 좌표 리스트 pts([[x,y], ...])의 모든 쌍 유클리드 거리 행렬(소수 2자리)을 반환하는 pairwise_dist(pts)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: pairwise_dist(...) · 입력 예시: [[[0, 0], [3, 4]]]",
    "expectedOutput": "pairwise_dist([[0, 0], [3, 4]]) == [[0.0, 5.0], [5.0, 0.0]]",
    "starterCode": "import numpy as np\n\ndef pairwise_dist(pts):\n    P = np.array(pts, dtype=float)\n    diff = P[:, None, :] - P[None, :, :]\n    dist = np.sqrt(np.sum(diff ** 2, axis=___))\n    return np.round(dist, 2).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef pairwise_dist(pts):\n    P = np.array(pts, dtype=float)\n    diff = P[:, None, :] - P[None, :, :]\n    dist = np.sqrt(np.sum(diff ** 2, axis=-1))\n    return np.round(dist, 2).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "pairwise_dist",
      "testCases": [
        {
          "args": [
            [
              [
                0,
                0
              ],
              [
                3,
                4
              ]
            ]
          ],
          "expected": [
            [
              0.0,
              5.0
            ],
            [
              5.0,
              0.0
            ]
          ],
          "description": "거리 5.0 대칭 행렬"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "3D 브로드캐스팅 거리 행렬 접근 순서",
        "body": "마지막 좌표 축(axis=-1 또는 axis=2)을 따라 제곱합을 구합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `-1` 입니다.",
        "codeExample": "-1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `-1` 를 적용해 보세요.",
        "codeExample": "-1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef pairwise_dist(pts):\n    P = np.array(pts, dtype=float)\n    diff = P[:, None, :] - P[None, :, :]\n    dist = np.sqrt(np.sum(diff ** 2, axis=-1))\n    return np.round(dist, 2).tolist()"
      }
    ],
    "sourceRef": "Python Lib D4A — 3D 브로드캐스팅 거리 행렬",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 기준점에서 가장 가까운 점 인덱스",
      "story": "브로드캐스팅으로 쌍별 유클리드 거리 행렬 계산의 변형 연습 문제입니다.",
      "goal": "원점 [0, 0]에서 가장 가까운 점의 인덱스를 반환하는 nearest_origin(pts)를 작성하세요.",
      "providedData": "함수: nearest_origin(...) · 입력 예시: [[[3, 4], [1, 1], [5, 0]]]",
      "expectedOutput": "nearest_origin([[3, 4], [1, 1], [5, 0]]) == 1",
      "starterCode": "import numpy as np\n\ndef nearest_origin(pts):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef nearest_origin(pts):\n    P = np.array(pts, dtype=float)\n    return int(np.argmin(np.sum(P ** 2, axis=1)))",
      "grading": {
        "mode": "function",
        "functionName": "nearest_origin",
        "testCases": [
          {
            "args": [
              [
                [
                  3,
                  4
                ],
                [
                  1,
                  1
                ],
                [
                  5,
                  0
                ]
              ]
            ],
            "expected": 1,
            "description": "[1,1] 최단거리"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-4",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-linalg",
    "sectionTitle": "NumPy 선형대수 (행렬곱 · 단위벡터 · 거리행렬 · 연립방정식)",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "선형 연립방정식 해 구하기 (np.linalg.solve)",
    "conceptTag": "np.linalg.solve",
    "story": "Ax = b 형태의 선형 방정식(예: 2x+y=5, x+3y=5)을 역행렬보다 안정적인 np.linalg.solve로 풉니다.",
    "goal": "계수 행렬 A와 상수 벡터 b에 대해 해 벡터 x(소수 2자리)를 반환하는 solve_linear(A, b)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: solve_linear(...) · 입력 예시: [[[2, 1], [1, 3]], [5, 5]]",
    "expectedOutput": "solve_linear([[2, 1], [1, 3]], [5, 5]) == [2.0, 1.0]",
    "starterCode": "import numpy as np\n\ndef solve_linear(A, b):\n    x = np.linalg.___(np.array(A, dtype=float), np.array(b, dtype=float))\n    return [round(float(v), 2) for v in x]\n",
    "solutionCode": "import numpy as np\n\ndef solve_linear(A, b):\n    x = np.linalg.solve(np.array(A, dtype=float), np.array(b, dtype=float))\n    return [round(float(v), 2) for v in x]",
    "grading": {
      "mode": "function",
      "functionName": "solve_linear",
      "testCases": [
        {
          "args": [
            [
              [
                2,
                1
              ],
              [
                1,
                3
              ]
            ],
            [
              5,
              5
            ]
          ],
          "expected": [
            2.0,
            1.0
          ],
          "description": "x=2, y=1"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.linalg.solve 접근 순서",
        "body": "연립방정식 풀이 함수는 np.linalg.solve(A, b)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `solve` 입니다.",
        "codeExample": "solve"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `solve` 를 적용해 보세요.",
        "codeExample": "solve"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef solve_linear(A, b):\n    x = np.linalg.solve(np.array(A, dtype=float), np.array(b, dtype=float))\n    return [round(float(v), 2) for v in x]"
      }
    ],
    "sourceRef": "Python Lib D4A — np.linalg.solve",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 행렬식(determinant)",
      "story": "선형 연립방정식 해 구하기 (np.linalg.solve)의 변형 연습 문제입니다.",
      "goal": "2x2 행렬의 행렬식(소수 1자리)을 반환하는 calc_det(A)를 작성하세요.",
      "providedData": "함수: calc_det(...) · 입력 예시: [[[3, 2], [1, 4]]]",
      "expectedOutput": "calc_det([[3, 2], [1, 4]]) == 10.0",
      "starterCode": "import numpy as np\n\ndef calc_det(A):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef calc_det(A):\n    return round(float(np.linalg.det(np.array(A, dtype=float))), 1)",
      "grading": {
        "mode": "function",
        "functionName": "calc_det",
        "testCases": [
          {
            "args": [
              [
                [
                  3,
                  2
                ],
                [
                  1,
                  4
                ]
              ]
            ],
            "expected": 10.0,
            "description": "3*4-2*1=10.0"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-5",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-linalg",
    "sectionTitle": "NumPy 선형대수 (행렬곱 · 단위벡터 · 거리행렬 · 연립방정식)",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "section",
    "title": "D4A 보스: 공분산 행렬과 고유값(PCA 기초)",
    "conceptTag": "np.cov · np.linalg.eigvalsh",
    "story": "주성분 분석(PCA)의 핵심인 공분산 행렬의 최대 고유값(설명 분산)을 계산하세요!",
    "goal": "데이터 행렬 X(샘플×특성)의 공분산 행렬(rowvar=False)에서 가장 큰 고유값(소수 2자리)을 반환하는 pca_top_eigval(X)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: pca_top_eigval(...) · 입력 예시: [[[1, 1], [2, 2], [3, 3]]]",
    "expectedOutput": "pca_top_eigval([[1, 1], [2, 2], [3, 3]]) == 2.0",
    "starterCode": "import numpy as np\n\ndef pca_top_eigval(X):\n    cov = np.cov(np.array(X, dtype=float), rowvar=False)\n    vals = np.linalg.___(cov)\n    return round(float(vals.max()), 2)\n",
    "solutionCode": "import numpy as np\n\ndef pca_top_eigval(X):\n    cov = np.cov(np.array(X, dtype=float), rowvar=False)\n    vals = np.linalg.eigvalsh(cov)\n    return round(float(vals.max()), 2)",
    "grading": {
      "mode": "function",
      "functionName": "pca_top_eigval",
      "testCases": [
        {
          "args": [
            [
              [
                1,
                1
              ],
              [
                2,
                2
              ],
              [
                3,
                3
              ]
            ]
          ],
          "expected": 2.0,
          "description": "1D 완벽 상관 분산 2.0"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "np.cov · np.linalg.eigvalsh 접근 순서",
        "body": "대칭 행렬(공분산 행렬)의 실수 고유값은 np.linalg.eigvalsh(cov)로 구합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `eigvalsh` 입니다.",
        "codeExample": "eigvalsh"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `eigvalsh` 를 적용해 보세요.",
        "codeExample": "eigvalsh"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef pca_top_eigval(X):\n    cov = np.cov(np.array(X, dtype=float), rowvar=False)\n    vals = np.linalg.eigvalsh(cov)\n    return round(float(vals.max()), 2)"
      }
    ],
    "sourceRef": "Python Lib D4A — np.cov · np.linalg.eigvalsh",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 데이터 중심화(Centering)",
      "story": "D4A 보스: 공분산 행렬과 고유값(PCA 기초)의 변형 연습 문제입니다.",
      "goal": "열별 평균을 뺀 중심화 행렬(소수 1자리)을 반환하는 center_matrix(X)를 작성하세요.",
      "providedData": "함수: center_matrix(...) · 입력 예시: [[[1, 10], [3, 20]]]",
      "expectedOutput": "center_matrix([[1, 10], [3, 20]]) == [[-1.0, -5.0], [1.0, 5.0]]",
      "starterCode": "import numpy as np\n\ndef center_matrix(X):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef center_matrix(X):\n    A = np.array(X, dtype=float)\n    return np.round(A - A.mean(axis=0), 1).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "center_matrix",
        "testCases": [
          {
            "args": [
              [
                [
                  1,
                  10
                ],
                [
                  3,
                  20
                ]
              ]
            ],
            "expected": [
              [
                -1.0,
                -5.0
              ],
              [
                1.0,
                5.0
              ]
            ],
            "description": "열 평균 제거"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "D4A 데이터 수호자",
      "title": "Python Lib D4A 보스",
      "maxHp": 190,
      "introLine": "np.cov · np.linalg.eigvalsh 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D4-6",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-dlmath",
    "sectionTitle": "딥러닝 핵심 수학 (Sigmoid · Softmax · Cross-Entropy · 유사도)",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "시그모이드(Sigmoid) 활성화 함수",
    "conceptTag": "1 / (1 + exp(-x))",
    "story": "이진 분류 로지스틱 회귀와 신경망 출력층의 대표 활성화 함수인 시그모이드를 벡터화합니다.",
    "goal": "실수 리스트 x에 시그모이드 1 / (1 + np.exp(-x))를 적용해 소수 4자리 리스트로 반환하는 sigmoid(x)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: sigmoid(...) · 입력 예시: [[0.0]]",
    "expectedOutput": "sigmoid([0.0]) == [0.5]",
    "starterCode": "import numpy as np\n\ndef sigmoid(x):\n    arr = np.array(x, dtype=float)\n    s = 1.0 / (1.0 + np.exp(___))\n    return [round(float(v), 4) for v in s]\n",
    "solutionCode": "import numpy as np\n\ndef sigmoid(x):\n    arr = np.array(x, dtype=float)\n    s = 1.0 / (1.0 + np.exp(-arr))\n    return [round(float(v), 4) for v in s]",
    "grading": {
      "mode": "function",
      "functionName": "sigmoid",
      "testCases": [
        {
          "args": [
            [
              0.0
            ]
          ],
          "expected": [
            0.5
          ],
          "description": "sigmoid(0)=0.5"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "1 / (1 + exp(-x)) 접근 순서",
        "body": "지수부에는 음수 부호를 붙인 -arr을 넣습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `-arr` 입니다.",
        "codeExample": "-arr"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `-arr` 를 적용해 보세요.",
        "codeExample": "-arr"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef sigmoid(x):\n    arr = np.array(x, dtype=float)\n    s = 1.0 / (1.0 + np.exp(-arr))\n    return [round(float(v), 4) for v in s]"
      }
    ],
    "sourceRef": "Python Lib D4B — 1 / (1 + exp(-x))",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: Leaky ReLU",
      "story": "시그모이드(Sigmoid) 활성화 함수의 변형 연습 문제입니다.",
      "goal": "x>=0이면 x, 음수면 0.1*x를 반환하는 leaky_relu(x)를 작성하세요.",
      "providedData": "함수: leaky_relu(...) · 입력 예시: [[-10, 0, 5]]",
      "expectedOutput": "leaky_relu([-10, 0, 5]) == [-1.0, 0.0, 5.0]",
      "starterCode": "import numpy as np\n\ndef leaky_relu(x):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef leaky_relu(x):\n    a = np.array(x, dtype=float)\n    return [round(float(v), 2) for v in np.where(a >= 0, a, 0.1 * a)]",
      "grading": {
        "mode": "function",
        "functionName": "leaky_relu",
        "testCases": [
          {
            "args": [
              [
                -10,
                0,
                5
              ]
            ],
            "expected": [
              -1.0,
              0.0,
              5.0
            ],
            "description": "Leaky ReLU"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-7",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-dlmath",
    "sectionTitle": "딥러닝 핵심 수학 (Sigmoid · Softmax · Cross-Entropy · 유사도)",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "수치 안정 소프트맥스 (Softmax)",
    "conceptTag": "exp(x - max(x)) / sum",
    "story": "다중 분류 확률 분포를 만드는 Softmax는 오버플로우 방지를 위해 반드시 최댓값을 빼고 exp를 취합니다.",
    "goal": "로짓 리스트 logits에 수치 안정 Softmax를 적용해 소수 4자리 확률 리스트를 반환하는 softmax(logits)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: softmax(...) · 입력 예시: [[1.0, 1.0]]",
    "expectedOutput": "softmax([1.0, 1.0]) == [0.5, 0.5]",
    "starterCode": "import numpy as np\n\ndef softmax(logits):\n    z = np.array(logits, dtype=float)\n    e = np.exp(z - np.max(z))\n    p = e / ___\n    return [round(float(v), 4) for v in p]\n",
    "solutionCode": "import numpy as np\n\ndef softmax(logits):\n    z = np.array(logits, dtype=float)\n    e = np.exp(z - np.max(z))\n    p = e / np.sum(e)\n    return [round(float(v), 4) for v in p]",
    "grading": {
      "mode": "function",
      "functionName": "softmax",
      "testCases": [
        {
          "args": [
            [
              1.0,
              1.0
            ]
          ],
          "expected": [
            0.5,
            0.5
          ],
          "description": "동일 로짓 50:50"
        },
        {
          "args": [
            [
              1000.0,
              1000.0
            ]
          ],
          "expected": [
            0.5,
            0.5
          ],
          "description": "오버플로우 방지"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "exp(x - max(x)) / sum 접근 순서",
        "body": "분모는 전체 지수 합 np.sum(e)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `np.sum(e)` 입니다.",
        "codeExample": "np.sum(e)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `np.sum(e)` 를 적용해 보세요.",
        "codeExample": "np.sum(e)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef softmax(logits):\n    z = np.array(logits, dtype=float)\n    e = np.exp(z - np.max(z))\n    p = e / np.sum(e)\n    return [round(float(v), 4) for v in p]"
      }
    ],
    "sourceRef": "Python Lib D4B — exp(x - max(x)) / sum",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 예측 클래스 argmax",
      "story": "수치 안정 소프트맥스 (Softmax)의 변형 연습 문제입니다.",
      "goal": "로짓 배열에서 가장 확률이 높은 클래스 인덱스를 반환하는 predict_cls(logits)를 작성하세요.",
      "providedData": "함수: predict_cls(...) · 입력 예시: [[0.2, 2.5, 1.1]]",
      "expectedOutput": "predict_cls([0.2, 2.5, 1.1]) == 1",
      "starterCode": "import numpy as np\n\ndef predict_cls(logits):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef predict_cls(logits):\n    return int(np.argmax(logits))",
      "grading": {
        "mode": "function",
        "functionName": "predict_cls",
        "testCases": [
          {
            "args": [
              [
                0.2,
                2.5,
                1.1
              ]
            ],
            "expected": 1,
            "description": "클래스 1"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-8",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-dlmath",
    "sectionTitle": "딥러닝 핵심 수학 (Sigmoid · Softmax · Cross-Entropy · 유사도)",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "이진 교차 엔트로피 손실 (Binary Cross-Entropy)",
    "conceptTag": "BCE Loss · np.log",
    "story": "이진 분류 모델이 예측 확률 p를 얼마나 정확히 맞혔는지 측정하는 BCE 손실 함수를 구현합니다.",
    "goal": "정답 레이블 y(0/1)와 예측 확률 p(0<p<1)의 평균 BCE 손실(소수 4자리)을 반환하는 bce_loss(y, p)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: bce_loss(...) · 입력 예시: [[1, 0], [0.5, 0.5]]",
    "expectedOutput": "bce_loss([1, 0], [0.5, 0.5]) == 0.6931",
    "starterCode": "import numpy as np\n\ndef bce_loss(y, p):\n    yt = np.array(y, dtype=float)\n    yp = np.clip(np.array(p, dtype=float), 1e-12, 1 - 1e-12)\n    loss = -np.mean(yt * np.log(yp) + (1 - yt) * np.log(___))\n    return round(float(loss), 4)\n",
    "solutionCode": "import numpy as np\n\ndef bce_loss(y, p):\n    yt = np.array(y, dtype=float)\n    yp = np.clip(np.array(p, dtype=float), 1e-12, 1 - 1e-12)\n    loss = -np.mean(yt * np.log(yp) + (1 - yt) * np.log(1 - yp))\n    return round(float(loss), 4)",
    "grading": {
      "mode": "function",
      "functionName": "bce_loss",
      "testCases": [
        {
          "args": [
            [
              1,
              0
            ],
            [
              0.5,
              0.5
            ]
          ],
          "expected": 0.6931,
          "description": "ln(2) ≈ 0.6931"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "BCE Loss · np.log 접근 순서",
        "body": "y=0인 항의 로그 안에는 (1 - yp)가 들어갑니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `1 - yp` 입니다.",
        "codeExample": "1 - yp"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `1 - yp` 를 적용해 보세요.",
        "codeExample": "1 - yp"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef bce_loss(y, p):\n    yt = np.array(y, dtype=float)\n    yp = np.clip(np.array(p, dtype=float), 1e-12, 1 - 1e-12)\n    loss = -np.mean(yt * np.log(yp) + (1 - yt) * np.log(1 - yp))\n    return round(float(loss), 4)"
      }
    ],
    "sourceRef": "Python Lib D4B — BCE Loss · np.log",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 평균 제곱 오차(MSE)",
      "story": "이진 교차 엔트로피 손실 (Binary Cross-Entropy)의 변형 연습 문제입니다.",
      "goal": "mean((y - p)^2)(소수 4자리)을 반환하는 mse_loss(y, p)를 작성하세요.",
      "providedData": "함수: mse_loss(...) · 입력 예시: [[3, 5], [1, 5]]",
      "expectedOutput": "mse_loss([3, 5], [1, 5]) == 2.0",
      "starterCode": "import numpy as np\n\ndef mse_loss(y, p):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef mse_loss(y, p):\n    return round(float(np.mean((np.array(y) - np.array(p)) ** 2)), 4)",
      "grading": {
        "mode": "function",
        "functionName": "mse_loss",
        "testCases": [
          {
            "args": [
              [
                3,
                5
              ],
              [
                1,
                5
              ]
            ],
            "expected": 2.0,
            "description": "((2)^2+0)/2=2.0"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-9",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-dlmath",
    "sectionTitle": "딥러닝 핵심 수학 (Sigmoid · Softmax · Cross-Entropy · 유사도)",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "다중 분류 Cross-Entropy 손실 (Softmax + One-Hot 결합)",
    "conceptTag": "Softmax · np.eye · Cross-Entropy",
    "story": "다중 분류 신경망의 핵심 손실 함수! 배치 로짓을 수치 안정 Softmax 확률로 바꾸고 np.eye 원-핫 행렬과 결합해 평균 교차 엔트로피를 구합니다.",
    "goal": "2D 로짓 행렬 logits(N×C)와 정답 클래스 인덱스 labels(길이 N)에 대해 수치 안정 Softmax와 원-핫 행렬을 결합한 평균 Cross-Entropy 손실(소수 4자리)을 반환하는 cross_entropy_loss(logits, labels)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: cross_entropy_loss(...) · 입력 예시: [[[0.0, 0.0], [0.0, 0.0]], [0, 1]]",
    "expectedOutput": "cross_entropy_loss([[0.0, 0.0], [0.0, 0.0]], [0, 1]) == 0.6931",
    "starterCode": "import numpy as np\n\ndef cross_entropy_loss(logits, labels):\n    Z = np.array(logits, dtype=float)\n    Z_shift = Z - np.max(Z, axis=1, keepdims=True)\n    P = np.exp(Z_shift) / np.sum(np.exp(Z_shift), axis=1, keepdims=True)\n    Y = np.eye(Z.shape[1])[___]\n    loss = -np.mean(np.sum(Y * np.log(np.clip(P, 1e-12, 1.0)), axis=1))\n    return round(float(loss), 4)\n",
    "solutionCode": "import numpy as np\n\ndef cross_entropy_loss(logits, labels):\n    Z = np.array(logits, dtype=float)\n    Z_shift = Z - np.max(Z, axis=1, keepdims=True)\n    P = np.exp(Z_shift) / np.sum(np.exp(Z_shift), axis=1, keepdims=True)\n    Y = np.eye(Z.shape[1])[labels]\n    loss = -np.mean(np.sum(Y * np.log(np.clip(P, 1e-12, 1.0)), axis=1))\n    return round(float(loss), 4)",
    "grading": {
      "mode": "function",
      "functionName": "cross_entropy_loss",
      "testCases": [
        {
          "args": [
            [
              [
                0.0,
                0.0
              ],
              [
                0.0,
                0.0
              ]
            ],
            [
              0,
              1
            ]
          ],
          "expected": 0.6931,
          "description": "균등 확률 0.5 -> -ln(0.5) = 0.6931"
        },
        {
          "args": [
            [
              [
                10.0,
                0.0,
                0.0
              ],
              [
                0.0,
                10.0,
                0.0
              ]
            ],
            [
              0,
              1
            ]
          ],
          "expected": 0.0001,
          "description": "확신 예측 손실 ≈ 0.0001"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Softmax · np.eye · Cross-Entropy 접근 순서",
        "body": "np.eye(클래스수)[labels]로 정답 원-핫 행렬 Y를 만든 뒤 Softmax 확률 P의 로그와 곱해 평균을 구합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `labels` 입니다.",
        "codeExample": "labels"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `labels` 를 적용해 보세요.",
        "codeExample": "labels"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef cross_entropy_loss(logits, labels):\n    Z = np.array(logits, dtype=float)\n    Z_shift = Z - np.max(Z, axis=1, keepdims=True)\n    P = np.exp(Z_shift) / np.sum(np.exp(Z_shift), axis=1, keepdims=True)\n    Y = np.eye(Z.shape[1])[labels]\n    loss = -np.mean(np.sum(Y * np.log(np.clip(P, 1e-12, 1.0)), axis=1))\n    return round(float(loss), 4)"
      }
    ],
    "sourceRef": "Python Lib D4B — Softmax · np.eye · Cross-Entropy",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 배치 다중 분류 정확도",
      "story": "다중 분류 Cross-Entropy 손실 (Softmax + One-Hot 결합)의 변형 연습 문제입니다.",
      "goal": "2D 로짓 행렬 logits에서 argmax(axis=1) 예측과 labels의 일치율(소수 2자리)을 반환하는 batch_accuracy(logits, labels)를 작성하세요.",
      "providedData": "함수: batch_accuracy(...) · 입력 예시: [[[0.1, 2.3, 0.5], [3.0, 1.0, 0.2], [0.2, 0.4, 1.8], [1.5, 0.1, 0.2]], [1, 0, 2, 2]]",
      "expectedOutput": "batch_accuracy([[0.1, 2.3, 0.5], [3.0, 1.0, 0.2], [0.2, 0.4, 1.8], [1.5, 0.1, 0.2]], [1, 0, 2, 2]) == 0.75",
      "starterCode": "import numpy as np\n\ndef batch_accuracy(logits, labels):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef batch_accuracy(logits, labels):\n    preds = np.argmax(np.array(logits, dtype=float), axis=1)\n    return round(float(np.mean(preds == np.array(labels))), 2)",
      "grading": {
        "mode": "function",
        "functionName": "batch_accuracy",
        "testCases": [
          {
            "args": [
              [
                [
                  0.1,
                  2.3,
                  0.5
                ],
                [
                  3.0,
                  1.0,
                  0.2
                ],
                [
                  0.2,
                  0.4,
                  1.8
                ],
                [
                  1.5,
                  0.1,
                  0.2
                ]
              ],
              [
                1,
                0,
                2,
                2
              ]
            ],
            "expected": 0.75,
            "description": "4개 중 3개 일치 = 0.75"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-10",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-dlmath",
    "sectionTitle": "딥러닝 핵심 수학 (Sigmoid · Softmax · Cross-Entropy · 유사도)",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "section",
    "title": "D4B 보스: 배치 코사인 유사도 행렬 (추천 시스템 핵심)",
    "conceptTag": "정규화 + 행렬곱 (U @ U.T)",
    "story": "추천/RAG 검색 엔진의 핵심! 모든 임베딩 벡터 쌍의 코사인 유사도 행렬을 행렬곱 한 번으로 계산하세요.",
    "goal": "2차원 임베딩 행렬 X의 각 행을 L2 정규화한 뒤 U @ U.T 코사인 유사도 행렬(소수 2자리)을 반환하는 cosine_sim_matrix(X)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: cosine_sim_matrix(...) · 입력 예시: [[[1, 0], [0, 1], [1, 0]]]",
    "expectedOutput": "cosine_sim_matrix([[1, 0], [0, 1], [1, 0]]) == [[1.0, 0.0, 1.0], [0.0, 1.0, 0.0], [1.0, 0.0, 1.0]]",
    "starterCode": "import numpy as np\n\ndef cosine_sim_matrix(X):\n    A = np.array(X, dtype=float)\n    norms = np.linalg.norm(A, axis=1, keepdims=True)\n    U = A / norms\n    return np.round(___, 2).tolist()\n",
    "solutionCode": "import numpy as np\n\ndef cosine_sim_matrix(X):\n    A = np.array(X, dtype=float)\n    norms = np.linalg.norm(A, axis=1, keepdims=True)\n    U = A / norms\n    return np.round(U @ U.T, 2).tolist()",
    "grading": {
      "mode": "function",
      "functionName": "cosine_sim_matrix",
      "testCases": [
        {
          "args": [
            [
              [
                1,
                0
              ],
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
          "expected": [
            [
              1.0,
              0.0,
              1.0
            ],
            [
              0.0,
              1.0,
              0.0
            ],
            [
              1.0,
              0.0,
              1.0
            ]
          ],
          "description": "유사도 대칭 행렬"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "정규화 + 행렬곱 (U @ U.T) 접근 순서",
        "body": "정규화된 행렬 U와 전치 U.T의 행렬곱(U @ U.T)이 코사인 유사도 행렬입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `U @ U.T` 입니다.",
        "codeExample": "U @ U.T"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `U @ U.T` 를 적용해 보세요.",
        "codeExample": "U @ U.T"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef cosine_sim_matrix(X):\n    A = np.array(X, dtype=float)\n    norms = np.linalg.norm(A, axis=1, keepdims=True)\n    U = A / norms\n    return np.round(U @ U.T, 2).tolist()"
      }
    ],
    "sourceRef": "Python Lib D4B — 정규화 + 행렬곱 (U @ U.T)",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 쿼리와 가장 유사한 문서 인덱스",
      "story": "D4B 보스: 배치 코사인 유사도 행렬 (추천 시스템 핵심)의 변형 연습 문제입니다.",
      "goal": "docs 중 query와 코사인 유사도가 가장 큰 문서 인덱스를 반환하는 best_doc(docs, query)를 작성하세요.",
      "providedData": "함수: best_doc(...) · 입력 예시: [[[1, 0], [0, 1], [3, 4]], [0, 5]]",
      "expectedOutput": "best_doc([[1, 0], [0, 1], [3, 4]], [0, 5]) == 1",
      "starterCode": "import numpy as np\n\ndef best_doc(docs, query):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef best_doc(docs, query):\n    D = np.array(docs, dtype=float); q = np.array(query, dtype=float)\n    sims = (D @ q) / (np.linalg.norm(D, axis=1) * np.linalg.norm(q))\n    return int(np.argmax(sims))",
      "grading": {
        "mode": "function",
        "functionName": "best_doc",
        "testCases": [
          {
            "args": [
              [
                [
                  1,
                  0
                ],
                [
                  0,
                  1
                ],
                [
                  3,
                  4
                ]
              ],
              [
                0,
                5
              ]
            ],
            "expected": 1,
            "description": "1번 문서 일치"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "D4B 데이터 수호자",
      "title": "Python Lib D4B 보스",
      "maxHp": 190,
      "introLine": "정규화 + 행렬곱 (U @ U.T) 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D4-11",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-mlmetric",
    "sectionTitle": "ML 평가지표 (혼동행렬 · F1 · RMSE · R² · 엔트로피)",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "이진 분류 혼동행렬 (TP · FP · FN · TN)",
    "conceptTag": "Confusion Matrix",
    "story": "분류 모델 평가의 출발점인 TP, FP, FN, TN 4가지 카운트를 NumPy 불리언 연산으로 집계합니다.",
    "goal": "실제 레이블 y_true(0/1)와 예측 y_pred(0/1)로부터 {'tp':..., 'fp':..., 'fn':..., 'tn':...}를 반환하는 confusion_counts(y_true, y_pred)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: confusion_counts(...) · 입력 예시: [[1, 1, 0, 0], [1, 0, 1, 0]]",
    "expectedOutput": "confusion_counts([1, 1, 0, 0], [1, 0, 1, 0]) == {\"tp\": 1, \"fp\": 1, \"fn\": 1, \"tn\": 1}",
    "starterCode": "import numpy as np\n\ndef confusion_counts(y_true, y_pred):\n    yt, yp = np.array(y_true), np.array(y_pred)\n    return {\n        'tp': int(np.sum((yt == 1) & (yp == 1))),\n        'fp': int(np.sum((yt == 0) & (yp == 1))),\n        'fn': int(np.sum(___)),\n        'tn': int(np.sum((yt == 0) & (yp == 0))),\n    }\n",
    "solutionCode": "import numpy as np\n\ndef confusion_counts(y_true, y_pred):\n    yt, yp = np.array(y_true), np.array(y_pred)\n    return {\n        'tp': int(np.sum((yt == 1) & (yp == 1))),\n        'fp': int(np.sum((yt == 0) & (yp == 1))),\n        'fn': int(np.sum((yt == 1) & (yp == 0))),\n        'tn': int(np.sum((yt == 0) & (yp == 0))),\n    }",
    "grading": {
      "mode": "function",
      "functionName": "confusion_counts",
      "testCases": [
        {
          "args": [
            [
              1,
              1,
              0,
              0
            ],
            [
              1,
              0,
              1,
              0
            ]
          ],
          "expected": {
            "tp": 1,
            "fp": 1,
            "fn": 1,
            "tn": 1
          },
          "description": "각 1건씩"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Confusion Matrix 접근 순서",
        "body": "FN(False Negative)은 실제 1인데 예측을 0으로 한 경우: (yt == 1) & (yp == 0)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `(yt == 1) & (yp == 0)` 입니다.",
        "codeExample": "(yt == 1) & (yp == 0)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `(yt == 1) & (yp == 0)` 를 적용해 보세요.",
        "codeExample": "(yt == 1) & (yp == 0)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef confusion_counts(y_true, y_pred):\n    yt, yp = np.array(y_true), np.array(y_pred)\n    return {\n        'tp': int(np.sum((yt == 1) & (yp == 1))),\n        'fp': int(np.sum((yt == 0) & (yp == 1))),\n        'fn': int(np.sum((yt == 1) & (yp == 0))),\n        'tn': int(np.sum((yt == 0) & (yp == 0))),\n    }"
      }
    ],
    "sourceRef": "Python Lib D4C — Confusion Matrix",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 정확도(Accuracy)",
      "story": "이진 분류 혼동행렬 (TP · FP · FN · TN)의 변형 연습 문제입니다.",
      "goal": "분류 정확도(소수 2자리)를 반환하는 accuracy(y_true, y_pred)를 작성하세요.",
      "providedData": "함수: accuracy(...) · 입력 예시: [[1, 0, 1, 1], [1, 0, 0, 1]]",
      "expectedOutput": "accuracy([1, 0, 1, 1], [1, 0, 0, 1]) == 0.75",
      "starterCode": "import numpy as np\n\ndef accuracy(y_true, y_pred):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef accuracy(y_true, y_pred):\n    return round(float(np.mean(np.array(y_true) == np.array(y_pred))), 2)",
      "grading": {
        "mode": "function",
        "functionName": "accuracy",
        "testCases": [
          {
            "args": [
              [
                1,
                0,
                1,
                1
              ],
              [
                1,
                0,
                0,
                1
              ]
            ],
            "expected": 0.75,
            "description": "3/4=0.75"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-12",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-mlmetric",
    "sectionTitle": "ML 평가지표 (혼동행렬 · F1 · RMSE · R² · 엔트로피)",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "정밀도(Precision) · 재현율(Recall) · F1-Score",
    "conceptTag": "F1-Score",
    "story": "불균형 데이터(암 진단·사기 탐지)에서는 정확도 대신 F1-Score가 핵심 평가지표입니다.",
    "goal": "y_true, y_pred로부터 F1-Score(소수 4자리, 분모 0이면 0.0)를 반환하는 f1_score_np(y_true, y_pred)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: f1_score_np(...) · 입력 예시: [[1, 1, 1, 0], [1, 1, 0, 0]]",
    "expectedOutput": "f1_score_np([1, 1, 1, 0], [1, 1, 0, 0]) == 0.8",
    "starterCode": "import numpy as np\n\ndef f1_score_np(y_true, y_pred):\n    yt, yp = np.array(y_true), np.array(y_pred)\n    tp = np.sum((yt == 1) & (yp == 1))\n    fp = np.sum((yt == 0) & (yp == 1))\n    fn = np.sum((yt == 1) & (yp == 0))\n    denom = 2 * tp + fp + fn\n    return round(float(___ / denom), 4) if denom else 0.0\n",
    "solutionCode": "import numpy as np\n\ndef f1_score_np(y_true, y_pred):\n    yt, yp = np.array(y_true), np.array(y_pred)\n    tp = np.sum((yt == 1) & (yp == 1))\n    fp = np.sum((yt == 0) & (yp == 1))\n    fn = np.sum((yt == 1) & (yp == 0))\n    denom = 2 * tp + fp + fn\n    return round(float(2 * tp / denom), 4) if denom else 0.0",
    "grading": {
      "mode": "function",
      "functionName": "f1_score_np",
      "testCases": [
        {
          "args": [
            [
              1,
              1,
              1,
              0
            ],
            [
              1,
              1,
              0,
              0
            ]
          ],
          "expected": 0.8,
          "description": "TP=2,FN=1 -> 4/5=0.8"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "F1-Score 접근 순서",
        "body": "F1 = 2*TP / (2*TP + FP + FN) 공식에서 분자는 2 * tp입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `2 * tp` 입니다.",
        "codeExample": "2 * tp"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `2 * tp` 를 적용해 보세요.",
        "codeExample": "2 * tp"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef f1_score_np(y_true, y_pred):\n    yt, yp = np.array(y_true), np.array(y_pred)\n    tp = np.sum((yt == 1) & (yp == 1))\n    fp = np.sum((yt == 0) & (yp == 1))\n    fn = np.sum((yt == 1) & (yp == 0))\n    denom = 2 * tp + fp + fn\n    return round(float(2 * tp / denom), 4) if denom else 0.0"
      }
    ],
    "sourceRef": "Python Lib D4C — F1-Score",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 재현율(Recall)",
      "story": "정밀도(Precision) · 재현율(Recall) · F1-Score의 변형 연습 문제입니다.",
      "goal": "Recall = TP/(TP+FN)(소수 2자리)을 반환하는 recall_np(y_true, y_pred)를 작성하세요.",
      "providedData": "함수: recall_np(...) · 입력 예시: [[1, 1, 1, 1], [1, 1, 1, 0]]",
      "expectedOutput": "recall_np([1, 1, 1, 1], [1, 1, 1, 0]) == 0.75",
      "starterCode": "import numpy as np\n\ndef recall_np(y_true, y_pred):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef recall_np(y_true, y_pred):\n    yt, yp = np.array(y_true), np.array(y_pred)\n    tp = np.sum((yt == 1) & (yp == 1)); fn = np.sum((yt == 1) & (yp == 0))\n    return round(float(tp / (tp + fn)), 2) if (tp + fn) else 0.0",
      "grading": {
        "mode": "function",
        "functionName": "recall_np",
        "testCases": [
          {
            "args": [
              [
                1,
                1,
                1,
                1
              ],
              [
                1,
                1,
                1,
                0
              ]
            ],
            "expected": 0.75,
            "description": "3/4=0.75"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-13",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-mlmetric",
    "sectionTitle": "ML 평가지표 (혼동행렬 · F1 · RMSE · R² · 엔트로피)",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "회귀 오차 지표 (RMSE & MAE)",
    "conceptTag": "RMSE · MAE",
    "story": "의료비·매출 회귀 모델의 오차를 RMSE(큰 오차에 민감)와 MAE(평균 절대 오차)로 동시에 측정합니다.",
    "goal": "실제값 y와 예측값 yhat의 {'rmse': ..., 'mae': ...}(각 소수 2자리)를 반환하는 reg_metrics(y, yhat)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: reg_metrics(...) · 입력 예시: [[10, 20, 30], [10, 23, 27]]",
    "expectedOutput": "reg_metrics([10, 20, 30], [10, 23, 27]) == {\"rmse\": 2.45, \"mae\": 2.0}",
    "starterCode": "import numpy as np\n\ndef reg_metrics(y, yhat):\n    err = np.array(y, dtype=float) - np.array(yhat, dtype=float)\n    return {\n        'rmse': round(float(np.sqrt(np.mean(___))), 2),\n        'mae': round(float(np.mean(np.abs(err))), 2),\n    }\n",
    "solutionCode": "import numpy as np\n\ndef reg_metrics(y, yhat):\n    err = np.array(y, dtype=float) - np.array(yhat, dtype=float)\n    return {\n        'rmse': round(float(np.sqrt(np.mean(err ** 2))), 2),\n        'mae': round(float(np.mean(np.abs(err))), 2),\n    }",
    "grading": {
      "mode": "function",
      "functionName": "reg_metrics",
      "testCases": [
        {
          "args": [
            [
              10,
              20,
              30
            ],
            [
              10,
              23,
              27
            ]
          ],
          "expected": {
            "rmse": 2.45,
            "mae": 2.0
          },
          "description": "오차 [0,-3,3]"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "RMSE · MAE 접근 순서",
        "body": "RMSE는 오차 제곱(err ** 2)의 평균에 제곱근을 씌웁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `err ** 2` 입니다.",
        "codeExample": "err ** 2"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `err ** 2` 를 적용해 보세요.",
        "codeExample": "err ** 2"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef reg_metrics(y, yhat):\n    err = np.array(y, dtype=float) - np.array(yhat, dtype=float)\n    return {\n        'rmse': round(float(np.sqrt(np.mean(err ** 2))), 2),\n        'mae': round(float(np.mean(np.abs(err))), 2),\n    }"
      }
    ],
    "sourceRef": "Python Lib D4C — RMSE · MAE",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: MAPE(%) 오차",
      "story": "회귀 오차 지표 (RMSE & MAE)의 변형 연습 문제입니다.",
      "goal": "평균 절대 백분율 오차(%, 소수 1자리)를 반환하는 mape_pct(y, yhat)를 작성하세요.",
      "providedData": "함수: mape_pct(...) · 입력 예시: [[100, 200], [90, 220]]",
      "expectedOutput": "mape_pct([100, 200], [90, 220]) == 10.0",
      "starterCode": "import numpy as np\n\ndef mape_pct(y, yhat):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef mape_pct(y, yhat):\n    ya, yp = np.array(y, dtype=float), np.array(yhat, dtype=float)\n    return round(float(np.mean(np.abs((ya - yp) / ya)) * 100), 1)",
      "grading": {
        "mode": "function",
        "functionName": "mape_pct",
        "testCases": [
          {
            "args": [
              [
                100,
                200
              ],
              [
                90,
                220
              ]
            ],
            "expected": 10.0,
            "description": "10% 오차"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-14",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-mlmetric",
    "sectionTitle": "ML 평가지표 (혼동행렬 · F1 · RMSE · R² · 엔트로피)",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "결정계수 R² (R-Squared)",
    "conceptTag": "1 - SS_res / SS_tot",
    "story": "회귀 모델이 타깃 분산을 얼마나 잘 설명하는지 나타내는 결정계수 R²(1에 가까울수록 우수)를 구현합니다.",
    "goal": "실제값 y와 예측값 yhat의 R²(소수 4자리)를 반환하는 r2_score_np(y, yhat)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: r2_score_np(...) · 입력 예시: [[1, 2, 3], [1, 2, 3]]",
    "expectedOutput": "r2_score_np([1, 2, 3], [1, 2, 3]) == 1.0",
    "starterCode": "import numpy as np\n\ndef r2_score_np(y, yhat):\n    ya, yp = np.array(y, dtype=float), np.array(yhat, dtype=float)\n    ss_res = np.sum((ya - yp) ** 2)\n    ss_tot = np.sum((ya - ya.mean()) ** 2)\n    return round(float(1 - ___), 4)\n",
    "solutionCode": "import numpy as np\n\ndef r2_score_np(y, yhat):\n    ya, yp = np.array(y, dtype=float), np.array(yhat, dtype=float)\n    ss_res = np.sum((ya - yp) ** 2)\n    ss_tot = np.sum((ya - ya.mean()) ** 2)\n    return round(float(1 - ss_res / ss_tot), 4)",
    "grading": {
      "mode": "function",
      "functionName": "r2_score_np",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3
            ],
            [
              1,
              2,
              3
            ]
          ],
          "expected": 1.0,
          "description": "완벽 예측 R²=1.0"
        },
        {
          "args": [
            [
              1,
              2,
              3
            ],
            [
              2,
              2,
              2
            ]
          ],
          "expected": 0.0,
          "description": "평균 예측 R²=0.0"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "1 - SS_res / SS_tot 접근 순서",
        "body": "결정계수 공식은 1 - ss_res / ss_tot 입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `ss_res / ss_tot` 입니다.",
        "codeExample": "ss_res / ss_tot"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `ss_res / ss_tot` 를 적용해 보세요.",
        "codeExample": "ss_res / ss_tot"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef r2_score_np(y, yhat):\n    ya, yp = np.array(y, dtype=float), np.array(yhat, dtype=float)\n    ss_res = np.sum((ya - yp) ** 2)\n    ss_tot = np.sum((ya - ya.mean()) ** 2)\n    return round(float(1 - ss_res / ss_tot), 4)"
      }
    ],
    "sourceRef": "Python Lib D4C — 1 - SS_res / SS_tot",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 잔차 합계",
      "story": "결정계수 R² (R-Squared)의 변형 연습 문제입니다.",
      "goal": "잔차 제곱합(SS_res)을 정수로 반환하는 ss_res_val(y, yhat)를 작성하세요.",
      "providedData": "함수: ss_res_val(...) · 입력 예시: [[1, 4, 7], [2, 4, 5]]",
      "expectedOutput": "ss_res_val([1, 4, 7], [2, 4, 5]) == 5",
      "starterCode": "import numpy as np\n\ndef ss_res_val(y, yhat):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef ss_res_val(y, yhat):\n    return int(np.sum((np.array(y) - np.array(yhat)) ** 2))",
      "grading": {
        "mode": "function",
        "functionName": "ss_res_val",
        "testCases": [
          {
            "args": [
              [
                1,
                4,
                7
              ],
              [
                2,
                4,
                5
              ]
            ],
            "expected": 5,
            "description": "1+0+4=5"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-15",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-mlmetric",
    "sectionTitle": "ML 평가지표 (혼동행렬 · F1 · RMSE · R² · 엔트로피)",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "section",
    "title": "D4C 보스: 결정트리 지니 불순도와 정보 엔트로피",
    "conceptTag": "Gini Impurity · Entropy",
    "story": "결정트리(Decision Tree)가 최적 분할을 고를 때 쓰는 지니 불순도(1 - Σp²)를 구현하세요!",
    "goal": "클래스 레이블 리스트 labels의 지니 불순도(소수 4자리)를 반환하는 gini_impurity(labels)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: gini_impurity(...) · 입력 예시: [[\"A\", \"A\", \"B\", \"B\"]]",
    "expectedOutput": "gini_impurity([\"A\", \"A\", \"B\", \"B\"]) == 0.5",
    "starterCode": "import numpy as np\n\ndef gini_impurity(labels):\n    _, counts = np.unique(labels, return_counts=True)\n    p = counts / counts.sum()\n    return round(float(1 - np.sum(___)), 4)\n",
    "solutionCode": "import numpy as np\n\ndef gini_impurity(labels):\n    _, counts = np.unique(labels, return_counts=True)\n    p = counts / counts.sum()\n    return round(float(1 - np.sum(p ** 2)), 4)",
    "grading": {
      "mode": "function",
      "functionName": "gini_impurity",
      "testCases": [
        {
          "args": [
            [
              "A",
              "A",
              "B",
              "B"
            ]
          ],
          "expected": 0.5,
          "description": "50:50 지니=0.5"
        },
        {
          "args": [
            [
              "A",
              "A",
              "A"
            ]
          ],
          "expected": 0.0,
          "description": "순수 노드=0.0"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Gini Impurity · Entropy 접근 순서",
        "body": "지니 불순도는 1 - sum(p ** 2)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `p ** 2` 입니다.",
        "codeExample": "p ** 2"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `p ** 2` 를 적용해 보세요.",
        "codeExample": "p ** 2"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef gini_impurity(labels):\n    _, counts = np.unique(labels, return_counts=True)\n    p = counts / counts.sum()\n    return round(float(1 - np.sum(p ** 2)), 4)"
      }
    ],
    "sourceRef": "Python Lib D4C — Gini Impurity · Entropy",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 섀넌 엔트로피 (log2)",
      "story": "D4C 보스: 결정트리 지니 불순도와 정보 엔트로피의 변형 연습 문제입니다.",
      "goal": "-sum(p * log2(p))(소수 4자리)를 반환하는 shannon_entropy(labels)를 작성하세요.",
      "providedData": "함수: shannon_entropy(...) · 입력 예시: [[\"A\", \"A\", \"B\", \"B\"]]",
      "expectedOutput": "shannon_entropy([\"A\", \"A\", \"B\", \"B\"]) == 1.0",
      "starterCode": "import numpy as np\n\ndef shannon_entropy(labels):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef shannon_entropy(labels):\n    _, c = np.unique(labels, return_counts=True)\n    p = c / c.sum()\n    return round(float(-np.sum(p * np.log2(p))), 4)",
      "grading": {
        "mode": "function",
        "functionName": "shannon_entropy",
        "testCases": [
          {
            "args": [
              [
                "A",
                "A",
                "B",
                "B"
              ]
            ],
            "expected": 1.0,
            "description": "50:50 엔트로피=1.0"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "D4C 데이터 수호자",
      "title": "Python Lib D4C 보스",
      "maxHp": 190,
      "introLine": "Gini Impurity · Entropy 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D4-16",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-pdadv",
    "sectionTitle": "고급 pandas 분석 (그룹 Z-score · 코호트 · RFM · A/B 테스트)",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "그룹별 Z-score 표준화 (groupby transform)",
    "conceptTag": "그룹 내 표준화",
    "story": "부서마다 점수 분포가 다를 때 각 부서 내부 평균·표준편차 기준으로 공정하게 Z-score를 계산합니다.",
    "goal": "rows([{'dept':..., 'score':...}])에서 부서별 Z-score((x - mean) / std(ddof=0), 소수 2자리) 리스트를 반환하는 dept_zscore(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: dept_zscore(...) · 입력 예시: [[{\"dept\": \"A\", \"score\": 10}, {\"dept\": \"A\", \"score\": 30}, {\"dept\": \"B\", \"score\": 100}, {\"dept\": \"B\", \"score\": 200}]]",
    "expectedOutput": "dept_zscore([{\"dept\": \"A\", \"score\": 10}, {\"dept\": \"A\", \"score\": 30}, {\"dept\": \"B\", \"score\": 100}, {\"dept\": \"B\", \"score\": 200}]) == [-1.0, 1.0, -1.0, 1.0]",
    "starterCode": "import pandas as pd\n\ndef dept_zscore(rows):\n    df = pd.DataFrame(rows)\n    z = df.groupby('dept')['score'].transform(lambda s: (s - s.mean()) / s.std(ddof=___))\n    return [round(float(x), 2) for x in z]\n",
    "solutionCode": "import pandas as pd\n\ndef dept_zscore(rows):\n    df = pd.DataFrame(rows)\n    z = df.groupby('dept')['score'].transform(lambda s: (s - s.mean()) / s.std(ddof=0))\n    return [round(float(x), 2) for x in z]",
    "grading": {
      "mode": "function",
      "functionName": "dept_zscore",
      "testCases": [
        {
          "args": [
            [
              {
                "dept": "A",
                "score": 10
              },
              {
                "dept": "A",
                "score": 30
              },
              {
                "dept": "B",
                "score": 100
              },
              {
                "dept": "B",
                "score": 200
              }
            ]
          ],
          "expected": [
            -1.0,
            1.0,
            -1.0,
            1.0
          ],
          "description": "부서별 Z-score"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "그룹 내 표준화 접근 순서",
        "body": "모표준편차 기준은 ddof=0입니다."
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
        "codeExample": "import pandas as pd\n\ndef dept_zscore(rows):\n    df = pd.DataFrame(rows)\n    z = df.groupby('dept')['score'].transform(lambda s: (s - s.mean()) / s.std(ddof=0))\n    return [round(float(x), 2) for x in z]"
      }
    ],
    "sourceRef": "Python Lib D4D — 그룹 내 표준화",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 부서별 최댓값 대비 비율",
      "story": "그룹별 Z-score 표준화 (groupby transform)의 변형 연습 문제입니다.",
      "goal": "소속 부서 최댓값 대비 비율(소수 2자리)을 반환하는 dept_max_ratio(rows)를 작성하세요.",
      "providedData": "함수: dept_max_ratio(...) · 입력 예시: [[{\"dept\": \"A\", \"score\": 50}, {\"dept\": \"A\", \"score\": 100}]]",
      "expectedOutput": "dept_max_ratio([{\"dept\": \"A\", \"score\": 50}, {\"dept\": \"A\", \"score\": 100}]) == [0.5, 1.0]",
      "starterCode": "import pandas as pd\n\ndef dept_max_ratio(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef dept_max_ratio(rows):\n    df = pd.DataFrame(rows)\n    r = df['score'] / df.groupby('dept')['score'].transform('max')\n    return [round(float(x), 2) for x in r]",
      "grading": {
        "mode": "function",
        "functionName": "dept_max_ratio",
        "testCases": [
          {
            "args": [
              [
                {
                  "dept": "A",
                  "score": 50
                },
                {
                  "dept": "A",
                  "score": 100
                }
              ]
            ],
            "expected": [
              0.5,
              1.0
            ],
            "description": "최대 대비 비율"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D4-17",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-pdadv",
    "sectionTitle": "고급 pandas 분석 (그룹 Z-score · 코호트 · RFM · A/B 테스트)",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "월별 코호트 익월 잔존율(M+1 Cohort Retention %) 분석",
    "conceptTag": "코호트(Cohort) · transform('min') · 잔존율",
    "story": "단순 재구매율을 넘어, 각 고객의 첫 구매월(코호트)을 구한 뒤 다음 달(M+1)에도 재방문 구매한 코호트 잔존율(%)을 산출합니다.",
    "goal": "rows([{'uid':..., 'month':정수월}])에서 고객별 첫 구매월(cohort = min(month))을 붙이고, 첫 구매월 다음 달(month == cohort + 1)에 재구매한 고객 비율(전체 고유 고객 대비 %, 소수 1자리)을 반환하는 cohort_m1_retention(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: cohort_m1_retention(...) · 입력 예시: [[{\"uid\": 1, \"month\": 1}, {\"uid\": 1, \"month\": 2}, {\"uid\": 2, \"month\": 1}, {\"uid\": 2, \"month\": 3}, {\"uid\": 3, \"month\": 2}, {\"uid\": 3, \"month\": 3}]]",
    "expectedOutput": "cohort_m1_retention([{\"uid\": 1, \"month\": 1}, {\"uid\": 1, \"month\": 2}, {\"uid\": 2, \"month\": 1}, {\"uid\": 2, \"month\": 3}, {\"uid\": 3, \"month\": 2}, {\"uid\": 3, \"month\": 3}]) == 66.7",
    "starterCode": "import pandas as pd\n\ndef cohort_m1_retention(rows):\n    df = pd.DataFrame(rows)\n    df['cohort'] = df.groupby('uid')['month'].___('min')\n    retained = df[df['month'] == df['cohort'] + 1]['uid'].nunique()\n    total = df['uid'].nunique()\n    return round(float(retained / total * 100), 1) if total else 0.0\n",
    "solutionCode": "import pandas as pd\n\ndef cohort_m1_retention(rows):\n    df = pd.DataFrame(rows)\n    df['cohort'] = df.groupby('uid')['month'].transform('min')\n    retained = df[df['month'] == df['cohort'] + 1]['uid'].nunique()\n    total = df['uid'].nunique()\n    return round(float(retained / total * 100), 1) if total else 0.0",
    "grading": {
      "mode": "function",
      "functionName": "cohort_m1_retention",
      "testCases": [
        {
          "args": [
            [
              {
                "uid": 1,
                "month": 1
              },
              {
                "uid": 1,
                "month": 2
              },
              {
                "uid": 2,
                "month": 1
              },
              {
                "uid": 2,
                "month": 3
              },
              {
                "uid": 3,
                "month": 2
              },
              {
                "uid": 3,
                "month": 3
              }
            ]
          ],
          "expected": 66.7,
          "description": "3명 중 익월 잔존 2명(1, 3) = 66.7%"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "코호트(Cohort) · transform('min') · 잔존율 접근 순서",
        "body": "각 행에 고객의 첫 구매월을 브로드캐스팅하려면 groupby('uid')['month'].transform('min')을 사용합니다."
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
        "codeExample": "import pandas as pd\n\ndef cohort_m1_retention(rows):\n    df = pd.DataFrame(rows)\n    df['cohort'] = df.groupby('uid')['month'].transform('min')\n    retained = df[df['month'] == df['cohort'] + 1]['uid'].nunique()\n    total = df['uid'].nunique()\n    return round(float(retained / total * 100), 1) if total else 0.0"
      }
    ],
    "sourceRef": "Python Lib D4D — 코호트(Cohort) · transform('min') · 잔존율",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 코호트별 신규 유입 고객 수",
      "story": "월별 코호트 익월 잔존율(M+1 Cohort Retention %) 분석의 변형 연습 문제입니다.",
      "goal": "각 첫 구매월(cohort)별 신규 고객 수 dict({월: 인원})를 반환하는 cohort_sizes(rows)를 작성하세요.",
      "providedData": "함수: cohort_sizes(...) · 입력 예시: [[{\"uid\": 1, \"month\": 1}, {\"uid\": 1, \"month\": 2}, {\"uid\": 2, \"month\": 1}, {\"uid\": 3, \"month\": 2}]]",
      "expectedOutput": "cohort_sizes([{\"uid\": 1, \"month\": 1}, {\"uid\": 1, \"month\": 2}, {\"uid\": 2, \"month\": 1}, {\"uid\": 3, \"month\": 2}]) == {\"1\": 2, \"2\": 1}",
      "starterCode": "import pandas as pd\n\ndef cohort_sizes(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef cohort_sizes(rows):\n    df = pd.DataFrame(rows)\n    first = df.groupby('uid')['month'].min().value_counts()\n    return {int(k): int(v) for k, v in first.items()}",
      "grading": {
        "mode": "function",
        "functionName": "cohort_sizes",
        "testCases": [
          {
            "args": [
              [
                {
                  "uid": 1,
                  "month": 1
                },
                {
                  "uid": 1,
                  "month": 2
                },
                {
                  "uid": 2,
                  "month": 1
                },
                {
                  "uid": 3,
                  "month": 2
                }
              ]
            ],
            "expected": {
              "1": 2,
              "2": 1
            },
            "description": "1월 코호트 2명, 2월 1명"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D4-18",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-pdadv",
    "sectionTitle": "고급 pandas 분석 (그룹 Z-score · 코호트 · RFM · A/B 테스트)",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "A/B 테스트 상대 리프트(%)와 2-표본 Z-통계량 검정",
    "conceptTag": "A/B 테스트 · 합동 비율 Z-검정",
    "story": "단순 전환율 차이를 넘어, A/B 테스트 결과가 통계적으로 유의미한지 합동 표준오차(Pooled SE) 기반 2-표본 Z-통계량과 상대 리프트를 함께 계산합니다.",
    "goal": "rows([{'group':'A'|'B', 'conv':0|1}])에서 B의 A 대비 상대 리프트(lift_pct, 소수 1자리)와 합동 비율 2-표본 Z-통계량(z_score, 소수 2자리)을 딕셔너리로 반환하는 ab_test_zscore(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: ab_test_zscore(...) · 입력 예시: [[{\"group\": \"A\", \"conv\": 1}, {\"group\": \"A\", \"conv\": 0}, {\"group\": \"A\", \"conv\": 1}, {\"group\": \"A\", \"conv\": 0}, {\"group\": \"B\", \"conv\": 1}, {\"group\": \"B\", \"conv\": 1}, {\"group\": \"B\", \"conv\": 1}, {\"group\": \"B\", \"conv\": 0}]]",
    "expectedOutput": "ab_test_zscore([{\"group\": \"A\", \"conv\": 1}, {\"group\": \"A\", \"conv\": 0}, {\"group\": \"A\", \"conv\": 1}, {\"group\": \"A\", \"conv\": 0}, {\"group\": \"B\", \"conv\": 1}, {\"group\": \"B\", \"conv\": 1}, {\"group\": \"B\", \"conv\": 1}, {\"group\": \"B\", \"conv\": 0}]) == {\"lift_pct\": 50.0, \"z_score\": 0.73}",
    "starterCode": "import numpy as np\nimport pandas as pd\n\ndef ab_test_zscore(rows):\n    df = pd.DataFrame(rows)\n    g = df.groupby('group')['conv'].agg(['sum', 'count', 'mean'])\n    pa, pb = float(g.loc['A', 'mean']), float(g.loc['B', 'mean'])\n    na, nb = float(g.loc['A', 'count']), float(g.loc['B', 'count'])\n    p_pool = (float(g.loc['A', 'sum']) + float(g.loc['B', 'sum'])) / (na + nb)\n    se = np.sqrt(p_pool * (1 - p_pool) * (1 / na + 1 / nb))\n    z = (pb - pa) / ___ if se > 0 else 0.0\n    lift = ((pb - pa) / pa) * 100\n    return {'lift_pct': round(lift, 1), 'z_score': round(float(z), 2)}\n",
    "solutionCode": "import numpy as np\nimport pandas as pd\n\ndef ab_test_zscore(rows):\n    df = pd.DataFrame(rows)\n    g = df.groupby('group')['conv'].agg(['sum', 'count', 'mean'])\n    pa, pb = float(g.loc['A', 'mean']), float(g.loc['B', 'mean'])\n    na, nb = float(g.loc['A', 'count']), float(g.loc['B', 'count'])\n    p_pool = (float(g.loc['A', 'sum']) + float(g.loc['B', 'sum'])) / (na + nb)\n    se = np.sqrt(p_pool * (1 - p_pool) * (1 / na + 1 / nb))\n    z = (pb - pa) / se if se > 0 else 0.0\n    lift = ((pb - pa) / pa) * 100\n    return {'lift_pct': round(lift, 1), 'z_score': round(float(z), 2)}",
    "grading": {
      "mode": "function",
      "functionName": "ab_test_zscore",
      "testCases": [
        {
          "args": [
            [
              {
                "group": "A",
                "conv": 1
              },
              {
                "group": "A",
                "conv": 0
              },
              {
                "group": "A",
                "conv": 1
              },
              {
                "group": "A",
                "conv": 0
              },
              {
                "group": "B",
                "conv": 1
              },
              {
                "group": "B",
                "conv": 1
              },
              {
                "group": "B",
                "conv": 1
              },
              {
                "group": "B",
                "conv": 0
              }
            ]
          ],
          "expected": {
            "lift_pct": 50.0,
            "z_score": 0.73
          },
          "description": "전환율 50% -> 75%, lift +50%, z=0.73"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "A/B 테스트 · 합동 비율 Z-검정 접근 순서",
        "body": "2-표본 비율 Z-통계량은 전환율 차이 (pb - pa)를 합동 표준오차 se로 나눈 값입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `se` 입니다.",
        "codeExample": "se"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `se` 를 적용해 보세요.",
        "codeExample": "se"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\nimport pandas as pd\n\ndef ab_test_zscore(rows):\n    df = pd.DataFrame(rows)\n    g = df.groupby('group')['conv'].agg(['sum', 'count', 'mean'])\n    pa, pb = float(g.loc['A', 'mean']), float(g.loc['B', 'mean'])\n    na, nb = float(g.loc['A', 'count']), float(g.loc['B', 'count'])\n    p_pool = (float(g.loc['A', 'sum']) + float(g.loc['B', 'sum'])) / (na + nb)\n    se = np.sqrt(p_pool * (1 - p_pool) * (1 / na + 1 / nb))\n    z = (pb - pa) / se if se > 0 else 0.0\n    lift = ((pb - pa) / pa) * 100\n    return {'lift_pct': round(lift, 1), 'z_score': round(float(z), 2)}"
      }
    ],
    "sourceRef": "Python Lib D4D — A/B 테스트 · 합동 비율 Z-검정",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 95% 신뢰구간 오차한계(Margin of Error)",
      "story": "A/B 테스트 상대 리프트(%)와 2-표본 Z-통계량 검정의 변형 연습 문제입니다.",
      "goal": "전환율 p와 표본 크기 n에 대해 95% 신뢰구간 오차한계 1.96 * sqrt(p*(1-p)/n)(소수 4자리)을 반환하는 ci95_margin(p, n)을 작성하세요.",
      "providedData": "함수: ci95_margin(...) · 입력 예시: [0.5, 100]",
      "expectedOutput": "ci95_margin(0.5, 100) == 0.098",
      "starterCode": "import numpy as np\n\ndef ci95_margin(p, n):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef ci95_margin(p, n):\n    return round(float(1.96 * np.sqrt(p * (1 - p) / n)), 4)",
      "grading": {
        "mode": "function",
        "functionName": "ci95_margin",
        "testCases": [
          {
            "args": [
              0.5,
              100
            ],
            "expected": 0.098,
            "description": "p=0.5, n=100 -> 0.098"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D4-19",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-pdadv",
    "sectionTitle": "고급 pandas 분석 (그룹 Z-score · 코호트 · RFM · A/B 테스트)",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "데이터 누수 방지 Train/Test 표준화",
    "conceptTag": "Data Leakage Prevention",
    "story": "머신러닝 실무 철칙! 테스트 셋은 반드시 학습 셋(train)의 평균과 표준편차로만 변환해야 데이터 누수가 없습니다.",
    "goal": "train과 test 리스트가 주어질 때, train의 mean/std(ddof=0)만 사용해 test를 표준화한 소수 2자리 리스트를 반환하는 safe_scale_test(train, test)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: safe_scale_test(...) · 입력 예시: [[10, 20, 30], [20, 40]]",
    "expectedOutput": "safe_scale_test([10, 20, 30], [20, 40]) == [0.0, 2.45]",
    "starterCode": "import numpy as np\n\ndef safe_scale_test(train, test):\n    tr = np.array(train, dtype=float)\n    te = np.array(test, dtype=float)\n    scaled = (te - tr.mean()) / ___\n    return [round(float(x), 2) for x in scaled]\n",
    "solutionCode": "import numpy as np\n\ndef safe_scale_test(train, test):\n    tr = np.array(train, dtype=float)\n    te = np.array(test, dtype=float)\n    scaled = (te - tr.mean()) / tr.std()\n    return [round(float(x), 2) for x in scaled]",
    "grading": {
      "mode": "function",
      "functionName": "safe_scale_test",
      "testCases": [
        {
          "args": [
            [
              10,
              20,
              30
            ],
            [
              20,
              40
            ]
          ],
          "expected": [
            0.0,
            2.45
          ],
          "description": "train 통계로만 test 변환"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Data Leakage Prevention 접근 순서",
        "body": "테스트 셋의 std가 아닌 학습 셋의 tr.std()로 나눠야 합니다!"
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `tr.std()` 입니다.",
        "codeExample": "tr.std()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `tr.std()` 를 적용해 보세요.",
        "codeExample": "tr.std()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef safe_scale_test(train, test):\n    tr = np.array(train, dtype=float)\n    te = np.array(test, dtype=float)\n    scaled = (te - tr.mean()) / tr.std()\n    return [round(float(x), 2) for x in scaled]"
      }
    ],
    "sourceRef": "Python Lib D4D — Data Leakage Prevention",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: Train 기준 결측치 보정",
      "story": "데이터 누수 방지 Train/Test 표준화의 변형 연습 문제입니다.",
      "goal": "test의 None을 train의 평균으로 채워 반환하는 safe_impute(train, test)를 작성하세요.",
      "providedData": "함수: safe_impute(...) · 입력 예시: [[10, 20, 30], [5, null, 15]]",
      "expectedOutput": "safe_impute([10, 20, 30], [5, null, 15]) == [5.0, 20.0, 15.0]",
      "starterCode": "import pandas as pd\n\ndef safe_impute(train, test):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef safe_impute(train, test):\n    m = float(pd.Series(train).mean())\n    return [round(float(x), 1) for x in pd.Series(test, dtype=float).fillna(m)]",
      "grading": {
        "mode": "function",
        "functionName": "safe_impute",
        "testCases": [
          {
            "args": [
              [
                10,
                20,
                30
              ],
              [
                5,
                null,
                15
              ]
            ],
            "expected": [
              5.0,
              20.0,
              15.0
            ],
            "description": "train 평균 20.0 대체"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-20",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-pdadv",
    "sectionTitle": "고급 pandas 분석 (그룹 Z-score · 코호트 · RFM · A/B 테스트)",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "section",
    "title": "D4D 보스: RFM VIP 고객 세그먼트 추출",
    "conceptTag": "RFM 분석 · 다중 조건",
    "story": "마케팅 데이터 분석의 꽃 RFM! 최근성(recency<=30), 빈도(freq>=3), 총액(monetary>=300)을 모두 만족하는 VIP 고객을 추출하세요.",
    "goal": "rows([{'uid':..., 'days_ago':..., 'amt':...}])에서 고객별 min(days_ago)<=30, 주문건수>=3, 합계(amt)>=300인 uid 오름차순 리스트를 반환하는 rfm_vip(rows)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: rfm_vip(...) · 입력 예시: [[{\"uid\": \"U1\", \"days_ago\": 5, \"amt\": 150}, {\"uid\": \"U1\", \"days_ago\": 10, \"amt\": 100}, {\"uid\": \"U1\", \"days_ago\": 20, \"amt\": 100}, {\"uid\": \"U2\", \"days_ago\": 5, \"amt\": 500}]]",
    "expectedOutput": "rfm_vip([{\"uid\": \"U1\", \"days_ago\": 5, \"amt\": 150}, {\"uid\": \"U1\", \"days_ago\": 10, \"amt\": 100}, {\"uid\": \"U1\", \"days_ago\": 20, \"amt\": 100}, {\"uid\": \"U2\", \"days_ago\": 5, \"amt\": 500}]) == [\"U1\"]",
    "starterCode": "import pandas as pd\n\ndef rfm_vip(rows):\n    df = pd.DataFrame(rows)\n    rfm = df.groupby('uid').agg(R=('days_ago', 'min'), F=('amt', 'count'), M=('amt', 'sum'))\n    vip = rfm[(rfm['R'] <= 30) & (rfm['F'] >= 3) & (___)]\n    return sorted(vip.index.tolist())\n",
    "solutionCode": "import pandas as pd\n\ndef rfm_vip(rows):\n    df = pd.DataFrame(rows)\n    rfm = df.groupby('uid').agg(R=('days_ago', 'min'), F=('amt', 'count'), M=('amt', 'sum'))\n    vip = rfm[(rfm['R'] <= 30) & (rfm['F'] >= 3) & (rfm['M'] >= 300)]\n    return sorted(vip.index.tolist())",
    "grading": {
      "mode": "function",
      "functionName": "rfm_vip",
      "testCases": [
        {
          "args": [
            [
              {
                "uid": "U1",
                "days_ago": 5,
                "amt": 150
              },
              {
                "uid": "U1",
                "days_ago": 10,
                "amt": 100
              },
              {
                "uid": "U1",
                "days_ago": 20,
                "amt": 100
              },
              {
                "uid": "U2",
                "days_ago": 5,
                "amt": 500
              }
            ]
          ],
          "expected": [
            "U1"
          ],
          "description": "U1만 RFM 모두 충족"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "RFM 분석 · 다중 조건 접근 순서",
        "body": "총 구매액 M이 300 이상인지 rfm['M'] >= 300 조건을 추가합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `rfm['M'] >= 300` 입니다.",
        "codeExample": "rfm['M'] >= 300"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `rfm['M'] >= 300` 를 적용해 보세요.",
        "codeExample": "rfm['M'] >= 300"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef rfm_vip(rows):\n    df = pd.DataFrame(rows)\n    rfm = df.groupby('uid').agg(R=('days_ago', 'min'), F=('amt', 'count'), M=('amt', 'sum'))\n    vip = rfm[(rfm['R'] <= 30) & (rfm['F'] >= 3) & (rfm['M'] >= 300)]\n    return sorted(vip.index.tolist())"
      }
    ],
    "sourceRef": "Python Lib D4D — RFM 분석 · 다중 조건",
    "verified": true,
    "baseXp": 105,
    "baseCoins": 105,
    "variant": {
      "titleSuffix": "변형: 이탈 위험 고객(R > 60)",
      "story": "D4D 보스: RFM VIP 고객 세그먼트 추출의 변형 연습 문제입니다.",
      "goal": "min(days_ago) > 60인 uid 오름차순 리스트를 반환하는 churn_risk(rows)를 작성하세요.",
      "providedData": "함수: churn_risk(...) · 입력 예시: [[{\"uid\": \"U1\", \"days_ago\": 90}, {\"uid\": \"U2\", \"days_ago\": 10}]]",
      "expectedOutput": "churn_risk([{\"uid\": \"U1\", \"days_ago\": 90}, {\"uid\": \"U2\", \"days_ago\": 10}]) == [\"U1\"]",
      "starterCode": "import pandas as pd\n\ndef churn_risk(rows):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef churn_risk(rows):\n    r = pd.DataFrame(rows).groupby('uid')['days_ago'].min()\n    return sorted(r[r > 60].index.tolist())",
      "grading": {
        "mode": "function",
        "functionName": "churn_risk",
        "testCases": [
          {
            "args": [
              [
                {
                  "uid": "U1",
                  "days_ago": 90
                },
                {
                  "uid": "U2",
                  "days_ago": 10
                }
              ]
            ],
            "expected": [
              "U1"
            ],
            "description": "이탈 위험 U1"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "D4D 데이터 수호자",
      "title": "Python Lib D4D 보스",
      "maxHp": 190,
      "introLine": "RFM 분석 · 다중 조건 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  },
  {
    "id": "D4-21",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-boss",
    "sectionTitle": "실전 ML 알고리즘 기초 (K-NN · K-Means) & 고급 최종 보스",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "K-최근접 이웃(K-NN) 분류기 구현",
    "conceptTag": "K-NN · 거리 + 다수결",
    "story": "라이브러리 없이 NumPy만으로 K-NN(K-Nearest Neighbors) 분류기의 핵심을 직접 구현합니다!",
    "goal": "학습 점 X_train, 레이블 y_train(0/1), 테스트 점 q와 k(홀수)가 주어질 때 가장 가까운 k개 이웃의 다수결 레이블(0 또는 1)을 반환하는 knn_predict(X_train, y_train, q, k)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: knn_predict(...) · 입력 예시: [[[0, 0], [0, 1], [10, 10]], [0, 0, 1], [1, 0], 3]",
    "expectedOutput": "knn_predict([[0, 0], [0, 1], [10, 10]], [0, 0, 1], [1, 0], 3) == 0",
    "starterCode": "import numpy as np\n\ndef knn_predict(X_train, y_train, q, k):\n    X = np.array(X_train, dtype=float)\n    y = np.array(y_train, dtype=int)\n    dists = np.linalg.norm(X - np.array(q, dtype=float), axis=1)\n    idx = np.argsort(dists)[:___]\n    return int(np.sum(y[idx]) * 2 > k)\n",
    "solutionCode": "import numpy as np\n\ndef knn_predict(X_train, y_train, q, k):\n    X = np.array(X_train, dtype=float)\n    y = np.array(y_train, dtype=int)\n    dists = np.linalg.norm(X - np.array(q, dtype=float), axis=1)\n    idx = np.argsort(dists)[:k]\n    return int(np.sum(y[idx]) * 2 > k)",
    "grading": {
      "mode": "function",
      "functionName": "knn_predict",
      "testCases": [
        {
          "args": [
            [
              [
                0,
                0
              ],
              [
                0,
                1
              ],
              [
                10,
                10
              ]
            ],
            [
              0,
              0,
              1
            ],
            [
              1,
              0
            ],
            3
          ],
          "expected": 0,
          "description": "가까운 3개 중 0이 2개"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "K-NN · 거리 + 다수결 접근 순서",
        "body": "거리 오름차순 인덱스에서 상위 k개([:k])만 선택합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `k` 입니다.",
        "codeExample": "k"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `k` 를 적용해 보세요.",
        "codeExample": "k"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef knn_predict(X_train, y_train, q, k):\n    X = np.array(X_train, dtype=float)\n    y = np.array(y_train, dtype=int)\n    dists = np.linalg.norm(X - np.array(q, dtype=float), axis=1)\n    idx = np.argsort(dists)[:k]\n    return int(np.sum(y[idx]) * 2 > k)"
      }
    ],
    "sourceRef": "Python Lib D4E — K-NN · 거리 + 다수결",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 1-NN 최근접 이웃 레이블",
      "story": "K-최근접 이웃(K-NN) 분류기 구현의 변형 연습 문제입니다.",
      "goal": "가장 가까운 1개 점의 레이블을 반환하는 nn1_predict(X_train, y_train, q)를 작성하세요.",
      "providedData": "함수: nn1_predict(...) · 입력 예시: [[[0, 0], [5, 5]], [0, 1], [4, 5]]",
      "expectedOutput": "nn1_predict([[0, 0], [5, 5]], [0, 1], [4, 5]) == 1",
      "starterCode": "import numpy as np\n\ndef nn1_predict(X_train, y_train, q):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef nn1_predict(X_train, y_train, q):\n    d = np.linalg.norm(np.array(X_train, dtype=float) - np.array(q, dtype=float), axis=1)\n    return int(y_train[int(np.argmin(d))])",
      "grading": {
        "mode": "function",
        "functionName": "nn1_predict",
        "testCases": [
          {
            "args": [
              [
                [
                  0,
                  0
                ],
                [
                  5,
                  5
                ]
              ],
              [
                0,
                1
              ],
              [
                4,
                5
              ]
            ],
            "expected": 1,
            "description": "[5,5]에 가장 가까움"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-22",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-boss",
    "sectionTitle": "실전 ML 알고리즘 기초 (K-NN · K-Means) & 고급 최종 보스",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "K-Means 군집화 1스텝 중심점 갱신",
    "conceptTag": "K-Means · 클러스터링",
    "story": "비지도 학습 K-Means의 핵심인 '가장 가까운 중심점 할당 → 새 중심점 평균 갱신' 1스텝을 구현합니다.",
    "goal": "2D 점 리스트 pts와 초기 중심점 centers에 대해 각 점을 가장 가까운 중심에 배정한 뒤 갱신된 중심점(소수 1자리)을 반환하는 kmeans_step(pts, centers)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: kmeans_step(...) · 입력 예시: [[[0, 0], [2, 0], [10, 10], [12, 10]], [[0, 1], [10, 9]]]",
    "expectedOutput": "kmeans_step([[0, 0], [2, 0], [10, 10], [12, 10]], [[0, 1], [10, 9]]) == [[1.0, 0.0], [11.0, 10.0]]",
    "starterCode": "import numpy as np\n\ndef kmeans_step(pts, centers):\n    P = np.array(pts, dtype=float)\n    C = np.array(centers, dtype=float)\n    dists = np.linalg.norm(P[:, None, :] - C[None, :, :], axis=-1)\n    labels = np.argmin(dists, axis=___)\n    new_c = [np.round(P[labels == i].mean(axis=0), 1).tolist() for i in range(len(C))]\n    return new_c\n",
    "solutionCode": "import numpy as np\n\ndef kmeans_step(pts, centers):\n    P = np.array(pts, dtype=float)\n    C = np.array(centers, dtype=float)\n    dists = np.linalg.norm(P[:, None, :] - C[None, :, :], axis=-1)\n    labels = np.argmin(dists, axis=1)\n    new_c = [np.round(P[labels == i].mean(axis=0), 1).tolist() for i in range(len(C))]\n    return new_c",
    "grading": {
      "mode": "function",
      "functionName": "kmeans_step",
      "testCases": [
        {
          "args": [
            [
              [
                0,
                0
              ],
              [
                2,
                0
              ],
              [
                10,
                10
              ],
              [
                12,
                10
              ]
            ],
            [
              [
                0,
                1
              ],
              [
                10,
                9
              ]
            ]
          ],
          "expected": [
            [
              1.0,
              0.0
            ],
            [
              11.0,
              10.0
            ]
          ],
          "description": "새 중심점 갱신"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "K-Means · 클러스터링 접근 순서",
        "body": "각 점(행)마다 가장 가까운 중심점 열을 찾으므로 axis=1입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `1` 입니다.",
        "codeExample": "1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `1` 를 적용해 보세요.",
        "codeExample": "1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef kmeans_step(pts, centers):\n    P = np.array(pts, dtype=float)\n    C = np.array(centers, dtype=float)\n    dists = np.linalg.norm(P[:, None, :] - C[None, :, :], axis=-1)\n    labels = np.argmin(dists, axis=1)\n    new_c = [np.round(P[labels == i].mean(axis=0), 1).tolist() for i in range(len(C))]\n    return new_c"
      }
    ],
    "sourceRef": "Python Lib D4E — K-Means · 클러스터링",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 각 점의 군집 할당 결과",
      "story": "K-Means 군집화 1스텝 중심점 갱신의 변형 연습 문제입니다.",
      "goal": "가장 가까운 중심점 인덱스 리스트를 반환하는 assign_clusters(pts, centers)를 작성하세요.",
      "providedData": "함수: assign_clusters(...) · 입력 예시: [[[0, 0], [10, 10]], [[1, 1], [9, 9]]]",
      "expectedOutput": "assign_clusters([[0, 0], [10, 10]], [[1, 1], [9, 9]]) == [0, 1]",
      "starterCode": "import numpy as np\n\ndef assign_clusters(pts, centers):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef assign_clusters(pts, centers):\n    d = np.linalg.norm(np.array(pts, dtype=float)[:, None, :] - np.array(centers, dtype=float)[None, :, :], axis=-1)\n    return np.argmin(d, axis=1).tolist()",
      "grading": {
        "mode": "function",
        "functionName": "assign_clusters",
        "testCases": [
          {
            "args": [
              [
                [
                  0,
                  0
                ],
                [
                  10,
                  10
                ]
              ],
              [
                [
                  1,
                  1
                ],
                [
                  9,
                  9
                ]
              ]
            ],
            "expected": [
              0,
              1
            ],
            "description": "군집 배정"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-23",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-boss",
    "sectionTitle": "실전 ML 알고리즘 기초 (K-NN · K-Means) & 고급 최종 보스",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "선형 회귀 다중 스텝 경사 하강법 (w, b 동시 학습)",
    "conceptTag": "Gradient Descent · 편미분 학습 루프",
    "story": "단순 1스텝을 넘어, 기울기 w와 절편 b를 동시에 편미분해 steps회 반복 학습하여 선형 회귀 직선 y = w*x + b를 수렴시킵니다.",
    "goal": "x, y, 학습률 lr, 반복 횟수 steps가 주어질 때 w=0.0, b=0.0에서 시작해 MSE 손실의 편미분으로 steps회 경사 하강 학습한 [w, b](소수 2자리)를 반환하는 train_linear_gd(x, y, lr, steps)를 작성하세요.",
    "providedData": "필요 패키지: numpy · 함수: train_linear_gd(...) · 입력 예시: [[1, 2, 3, 4], [3, 5, 7, 9], 0.05, 500]",
    "expectedOutput": "train_linear_gd([1, 2, 3, 4], [3, 5, 7, 9], 0.05, 500) == [2.0, 1.0]",
    "starterCode": "import numpy as np\n\ndef train_linear_gd(x, y, lr, steps):\n    xa, ya = np.array(x, dtype=float), np.array(y, dtype=float)\n    w, b = 0.0, 0.0\n    for _ in range(steps):\n        err = (w * xa + b) - ya\n        gw = float(np.mean(2 * err * xa))\n        gb = float(np.mean(2 * err))\n        w -= lr * gw\n        b -= ___\n    return [round(w, 2), round(b, 2)]\n",
    "solutionCode": "import numpy as np\n\ndef train_linear_gd(x, y, lr, steps):\n    xa, ya = np.array(x, dtype=float), np.array(y, dtype=float)\n    w, b = 0.0, 0.0\n    for _ in range(steps):\n        err = (w * xa + b) - ya\n        gw = float(np.mean(2 * err * xa))\n        gb = float(np.mean(2 * err))\n        w -= lr * gw\n        b -= lr * gb\n    return [round(w, 2), round(b, 2)]",
    "grading": {
      "mode": "function",
      "functionName": "train_linear_gd",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3,
              4
            ],
            [
              3,
              5,
              7,
              9
            ],
            0.05,
            500
          ],
          "expected": [
            2.0,
            1.0
          ],
          "description": "y=2x+1로 w=2.0, b=1.0 수렴"
        }
      ],
      "needsPackages": [
        "numpy"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "Gradient Descent · 편미분 학습 루프 접근 순서",
        "body": "절편 b도 기울기 편미분 gb에 학습률 lr을 곱해 b -= lr * gb로 함께 업데이트합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `lr * gb` 입니다.",
        "codeExample": "lr * gb"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `lr * gb` 를 적용해 보세요.",
        "codeExample": "lr * gb"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import numpy as np\n\ndef train_linear_gd(x, y, lr, steps):\n    xa, ya = np.array(x, dtype=float), np.array(y, dtype=float)\n    w, b = 0.0, 0.0\n    for _ in range(steps):\n        err = (w * xa + b) - ya\n        gw = float(np.mean(2 * err * xa))\n        gb = float(np.mean(2 * err))\n        w -= lr * gw\n        b -= lr * gb\n    return [round(w, 2), round(b, 2)]"
      }
    ],
    "sourceRef": "Python Lib D4E — Gradient Descent · 편미분 학습 루프",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 학습 완료 후 최종 MSE 손실",
      "story": "선형 회귀 다중 스텝 경사 하강법 (w, b 동시 학습)의 변형 연습 문제입니다.",
      "goal": "w, b 동시 경사 하강 학습 후 최종 MSE(소수 4자리)를 반환하는 gd_final_mse(x, y, lr, steps)를 작성하세요.",
      "providedData": "함수: gd_final_mse(...) · 입력 예시: [[1, 2, 3, 4], [3, 5, 7, 9], 0.05, 500]",
      "expectedOutput": "gd_final_mse([1, 2, 3, 4], [3, 5, 7, 9], 0.05, 500) == 0.0",
      "starterCode": "import numpy as np\n\ndef gd_final_mse(x, y, lr, steps):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\n\ndef gd_final_mse(x, y, lr, steps):\n    xa, ya = np.array(x, dtype=float), np.array(y, dtype=float)\n    w, b = 0.0, 0.0\n    for _ in range(steps):\n        err = (w * xa + b) - ya\n        w -= lr * float(np.mean(2 * err * xa))\n        b -= lr * float(np.mean(2 * err))\n    return round(float(np.mean(((w * xa + b) - ya) ** 2)), 4)",
      "grading": {
        "mode": "function",
        "functionName": "gd_final_mse",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                3,
                4
              ],
              [
                3,
                5,
                7,
                9
              ],
              0.05,
              500
            ],
            "expected": 0.0,
            "description": "완벽 수렴 MSE ≈ 0.0"
          }
        ],
        "needsPackages": [
          "numpy"
        ]
      }
    }
  },
  {
    "id": "D4-24",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-boss",
    "sectionTitle": "실전 ML 알고리즘 기초 (K-NN · K-Means) & 고급 최종 보스",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "시계열 롤링 Z-score 실시간 이상치 탐지",
    "conceptTag": "rolling mean/std · Anomaly Detection",
    "story": "운영 서버 트래픽에서 최근 w기간 이동평균·이동표준편차 기준 |z| >= 2.0인 스파이크 시점을 감지합니다.",
    "goal": "숫자 리스트 vals와 윈도우 w에 대해 rolling(w) 평균/표준편차(ddof=0)로 Z-score를 구해 |z| >= 2.0인 인덱스 리스트를 반환하는 rolling_anomalies(vals, w)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: rolling_anomalies(...) · 입력 예시: [[10, 10, 10, 10, 10, 100], 5]",
    "expectedOutput": "rolling_anomalies([10, 10, 10, 10, 10, 100], 5) == [5]",
    "starterCode": "import pandas as pd\n\ndef rolling_anomalies(vals, w):\n    s = pd.Series(vals, dtype=float)\n    m = s.rolling(w).mean()\n    sd = s.rolling(w).std(ddof=0)\n    z = (s - m) / sd\n    return [int(i) for i in z[z.abs() >= ___].index]\n",
    "solutionCode": "import pandas as pd\n\ndef rolling_anomalies(vals, w):\n    s = pd.Series(vals, dtype=float)\n    m = s.rolling(w).mean()\n    sd = s.rolling(w).std(ddof=0)\n    z = (s - m) / sd\n    return [int(i) for i in z[z.abs() >= 2.0].index]",
    "grading": {
      "mode": "function",
      "functionName": "rolling_anomalies",
      "testCases": [
        {
          "args": [
            [
              10,
              10,
              10,
              10,
              10,
              100
            ],
            5
          ],
          "expected": [
            5
          ],
          "description": "5번 인덱스 스파이크 감지"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "rolling mean/std · Anomaly Detection 접근 순서",
        "body": "임계값 2.0 이상(|z| >= 2.0)인 인덱스를 추출합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 문법 포인트",
        "body": "핵심 표현식은 `2.0` 입니다.",
        "codeExample": "2.0"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기 가이드",
        "body": "빈칸(___) 자리에 `2.0` 를 적용해 보세요.",
        "codeExample": "2.0"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "모범 정답 코드",
        "body": "전체 정답 코드입니다.",
        "codeExample": "import pandas as pd\n\ndef rolling_anomalies(vals, w):\n    s = pd.Series(vals, dtype=float)\n    m = s.rolling(w).mean()\n    sd = s.rolling(w).std(ddof=0)\n    z = (s - m) / sd\n    return [int(i) for i in z[z.abs() >= 2.0].index]"
      }
    ],
    "sourceRef": "Python Lib D4E — rolling mean/std · Anomaly Detection",
    "verified": true,
    "baseXp": 90,
    "baseCoins": 85,
    "variant": {
      "titleSuffix": "변형: 이동 최댓값 돌파 시점",
      "story": "시계열 롤링 Z-score 실시간 이상치 탐지의 변형 연습 문제입니다.",
      "goal": "직전 w기간 최대치보다 큰 인덱스 리스트를 반환하는 breakout_idx(vals, w)를 작성하세요.",
      "providedData": "함수: breakout_idx(...) · 입력 예시: [[10, 12, 11, 15, 14, 20], 3]",
      "expectedOutput": "breakout_idx([10, 12, 11, 15, 14, 20], 3) == [3, 5]",
      "starterCode": "import pandas as pd\n\ndef breakout_idx(vals, w):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import pandas as pd\n\ndef breakout_idx(vals, w):\n    s = pd.Series(vals, dtype=float)\n    prev_max = s.shift(1).rolling(w).max()\n    return [int(i) for i in s[s > prev_max].index]",
      "grading": {
        "mode": "function",
        "functionName": "breakout_idx",
        "testCases": [
          {
            "args": [
              [
                10,
                12,
                11,
                15,
                14,
                20
              ],
              3
            ],
            "expected": [
              3,
              5
            ],
            "description": "신고가 돌파 3, 5"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    }
  },
  {
    "id": "D4-25",
    "version": "5.1.0",
    "subject": "data",
    "stage": 4,
    "sectionId": "data-4-boss",
    "sectionTitle": "실전 ML 알고리즘 기초 (K-NN · K-Means) & 고급 최종 보스",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "stage",
    "title": "Python Lib 고급 최종 보스: 엔드투엔드 ML 전처리 + 모델 평가 파이프라인",
    "conceptTag": "NumPy · pandas · ML 총결산",
    "story": "Python Lib 100문제 최종 보스! 결측치 중앙값 보정, 학습 기준 Z-score 표준화, 임계값 분류, F1-Score 산출까지 한 번에 완성하세요!",
    "goal": "train_x(결측 포함 가능), test_x(결측 포함 가능), y_test(0/1)가 주어질 때: 1) train_x 중앙값으로 train_x·test_x 결측치를 보정하고 2) train_x의 mean/std(ddof=0)로 test_x를 Z-score 변환한 뒤 3) z >= 0이면 1, 아니면 0으로 예측해 y_test와의 F1-Score(소수 4자리)를 반환하는 ml_final_boss(train_x, test_x, y_test)를 작성하세요.",
    "providedData": "필요 패키지: numpy, pandas · 함수: ml_final_boss(...) · 입력 예시: [[10, null, 20, 30], [5, null, 35, 25], [0, 1, 1, 1]]",
    "expectedOutput": "ml_final_boss([10, null, 20, 30], [5, null, 35, 25], [0, 1, 1, 1]) == 1.0",
    "starterCode": "import numpy as np\nimport pandas as pd\n\ndef ml_final_boss(train_x, test_x, y_test):\n    tr = pd.Series(train_x, dtype=float)\n    med = float(tr.median())\n    tr = tr.fillna(med).to_numpy()\n    te = pd.Series(test_x, dtype=float).fillna(med).to_numpy()\n    z = (te - tr.mean()) / tr.std()\n    yp = (z >= ___).astype(int)\n    yt = np.array(y_test, dtype=int)\n    tp = np.sum((yt == 1) & (yp == 1))\n    fp = np.sum((yt == 0) & (yp == 1))\n    fn = np.sum((yt == 1) & (yp == 0))\n    denom = 2 * tp + fp + fn\n    return round(float(2 * tp / denom), 4) if denom else 0.0\n",
    "solutionCode": "import numpy as np\nimport pandas as pd\n\ndef ml_final_boss(train_x, test_x, y_test):\n    tr = pd.Series(train_x, dtype=float)\n    med = float(tr.median())\n    tr = tr.fillna(med).to_numpy()\n    te = pd.Series(test_x, dtype=float).fillna(med).to_numpy()\n    z = (te - tr.mean()) / tr.std()\n    yp = (z >= 0).astype(int)\n    yt = np.array(y_test, dtype=int)\n    tp = np.sum((yt == 1) & (yp == 1))\n    fp = np.sum((yt == 0) & (yp == 1))\n    fn = np.sum((yt == 1) & (yp == 0))\n    denom = 2 * tp + fp + fn\n    return round(float(2 * tp / denom), 4) if denom else 0.0",
    "grading": {
      "mode": "function",
      "functionName": "ml_final_boss",
      "testCases": [
        {
          "args": [
            [
              10,
              null,
              20,
              30
            ],
            [
              5,
              null,
              35,
              25
            ],
            [
              0,
              1,
              1,
              1
            ]
          ],
          "expected": 1.0,
          "description": "완벽 분류 F1=1.0"
        }
      ],
      "needsPackages": [
        "numpy",
        "pandas"
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 해결 순서",
        "title": "NumPy · pandas · ML 총결산 접근 순서",
        "body": "표준화 점수 z가 0 이상이면 양성(1)으로 분류합니다."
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
        "codeExample": "import numpy as np\nimport pandas as pd\n\ndef ml_final_boss(train_x, test_x, y_test):\n    tr = pd.Series(train_x, dtype=float)\n    med = float(tr.median())\n    tr = tr.fillna(med).to_numpy()\n    te = pd.Series(test_x, dtype=float).fillna(med).to_numpy()\n    z = (te - tr.mean()) / tr.std()\n    yp = (z >= 0).astype(int)\n    yt = np.array(y_test, dtype=int)\n    tp = np.sum((yt == 1) & (yp == 1))\n    fp = np.sum((yt == 0) & (yp == 1))\n    fn = np.sum((yt == 1) & (yp == 0))\n    denom = 2 * tp + fp + fn\n    return round(float(2 * tp / denom), 4) if denom else 0.0"
      }
    ],
    "sourceRef": "Python Lib D4E — NumPy · pandas · ML 총결산",
    "verified": true,
    "baseXp": 220,
    "baseCoins": 220,
    "variant": {
      "titleSuffix": "변형: 정확도 산출 파이프라인",
      "story": "Python Lib 고급 최종 보스: 엔드투엔드 ML 전처리 + 모델 평가 파이프라인의 변형 연습 문제입니다.",
      "goal": "같은 전처리·분류 규칙으로 정확도(소수 2자리)를 반환하는 ml_acc_pipe(train_x, test_x, y_test)를 작성하세요.",
      "providedData": "함수: ml_acc_pipe(...) · 입력 예시: [[10, 20, 30], [5, 25, 35], [0, 1, 1]]",
      "expectedOutput": "ml_acc_pipe([10, 20, 30], [5, 25, 35], [0, 1, 1]) == 1.0",
      "starterCode": "import numpy as np\nimport pandas as pd\n\ndef ml_acc_pipe(train_x, test_x, y_test):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import numpy as np\nimport pandas as pd\n\ndef ml_acc_pipe(train_x, test_x, y_test):\n    tr = pd.Series(train_x, dtype=float); med = float(tr.median())\n    tr = tr.fillna(med).to_numpy(); te = pd.Series(test_x, dtype=float).fillna(med).to_numpy()\n    yp = ((te - tr.mean()) / tr.std() >= 0).astype(int)\n    return round(float(np.mean(yp == np.array(y_test, dtype=int))), 2)",
      "grading": {
        "mode": "function",
        "functionName": "ml_acc_pipe",
        "testCases": [
          {
            "args": [
              [
                10,
                20,
                30
              ],
              [
                5,
                25,
                35
              ],
              [
                0,
                1,
                1
              ]
            ],
            "expected": 1.0,
            "description": "정확도 1.0"
          }
        ],
        "needsPackages": [
          "numpy",
          "pandas"
        ]
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "Python Lib 4스테이지 최종 보스",
      "title": "Python Lib 4스테이지 최종 보스",
      "maxHp": 320,
      "introLine": "NumPy · pandas · ML 총결산 실력을 증명해 보아라!",
      "defeatLine": "완벽한 데이터 처리로구나! 다음 연구실로 나아가라!",
      "dropItemIds": []
    }
  }
];
