import { QuestDefinition } from '../types/rpg';

export const PYTHON_STAGE4_QUESTS: QuestDefinition[] = [
  {
    "id": "4-1",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-stack",
    "sectionTitle": "단조 스택 · 우선순위 큐(heapq)",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "더 강한 마력이 오는 날 (단조 스택)",
    "conceptTag": "단조 스택 O(n)",
    "story": "매일의 마력 지수에서 처음으로 더 큰 값이 나오는 날까지 며칠 기다려야 하는지 O(n)으로 구합니다.",
    "goal": "정수 리스트 temps의 각 위치에서 자신보다 큰 값이 처음 나오는 날까지의 일수(없으면 0) 리스트를 반환하는 days_to_higher(temps)를 작성하세요.",
    "providedData": "함수 시그니처: days_to_higher(...) · 입력 예시: [[73, 74, 75, 71, 69, 72, 76, 73]]",
    "expectedOutput": "days_to_higher([73, 74, 75, 71, 69, 72, 76, 73]) == [1, 1, 4, 2, 1, 1, 0, 0]",
    "starterCode": "def days_to_higher(temps):\n    ans = [0] * len(temps)\n    stack = []\n    for i, t in enumerate(temps):\n        while stack and temps[stack[-1]] < t:\n            prev = stack.pop()\n            ans[prev] = ___\n        stack.append(i)\n    return ans\n",
    "solutionCode": "def days_to_higher(temps):\n    ans = [0] * len(temps)\n    stack = []\n    for i, t in enumerate(temps):\n        while stack and temps[stack[-1]] < t:\n            prev = stack.pop()\n            ans[prev] = i - prev\n        stack.append(i)\n    return ans",
    "grading": {
      "mode": "function",
      "functionName": "days_to_higher",
      "testCases": [
        {
          "args": [
            [
              73,
              74,
              75,
              71,
              69,
              72,
              76,
              73
            ]
          ],
          "expected": [
            1,
            1,
            4,
            2,
            1,
            1,
            0,
            0
          ],
          "description": "기본 기온 패턴"
        },
        {
          "args": [
            [
              90,
              80,
              70
            ]
          ],
          "expected": [
            0,
            0,
            0
          ],
          "description": "계속 하락"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "스택에 인덱스를 저장하고 현재 값이 더 크면 pop하며 i - prev를 기록합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "단조 스택 O(n) 핵심 포인트",
        "body": "단조 스택 O(n) 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "ans[prev] = i - prev"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "ans[prev] = i - prev"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "스택에 인덱스를 저장하고 현재 값이 더 크면 pop하며 i - prev를 기록합니다.",
        "codeExample": "def days_to_higher(temps):\n    ans = [0] * len(temps)\n    stack = []\n    for i, t in enumerate(temps):\n        while stack and temps[stack[-1]] < t:\n            prev = stack.pop()\n            ans[prev] = i - prev\n        stack.append(i)\n    return ans"
      }
    ],
    "sourceRef": "Python 고급 4A — 단조 스택 O(n)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 주식 가격 유지 시간",
      "story": "더 강한 마력이 오는 날 (단조 스택)의 심화 변형 문제입니다.",
      "goal": "가격이 떨어지지 않은 기간 리스트를 반환하는 hold_time(prices)를 작성하세요.",
      "providedData": "함수: hold_time(...) · 입력 예시: [[1, 2, 3, 2, 3]]",
      "expectedOutput": "hold_time([1, 2, 3, 2, 3]) == [4, 3, 1, 1, 0]",
      "starterCode": "def hold_time(prices):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def hold_time(prices):\n    n = len(prices)\n    ans = [0] * n\n    st = []\n    for i, p in enumerate(prices):\n        while st and prices[st[-1]] > p:\n            j = st.pop()\n            ans[j] = i - j\n        st.append(i)\n    for j in st:\n        ans[j] = n - 1 - j\n    return ans",
      "grading": {
        "mode": "function",
        "functionName": "hold_time",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                3,
                2,
                3
              ]
            ],
            "expected": [
              4,
              3,
              1,
              1,
              0
            ],
            "description": "주식 유지 기간"
          }
        ]
      }
    }
  },
  {
    "id": "4-2",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-stack",
    "sectionTitle": "단조 스택 · 우선순위 큐(heapq)",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "최소 힙으로 k번째 작은 수 찾기 (heapq)",
    "conceptTag": "heapq · 우선순위 큐",
    "story": "대규모 전리품 가격 중 k번째로 작은 값을 힙(heapq)으로 빠르게 꺼내 봅니다.",
    "goal": "정수 리스트 nums에서 k번째(1-based)로 작은 값을 반환하는 kth_smallest(nums, k)를 작성하세요.",
    "providedData": "함수 시그니처: kth_smallest(...) · 입력 예시: [[7, 10, 4, 3, 20, 15], 3]",
    "expectedOutput": "kth_smallest([7, 10, 4, 3, 20, 15], 3) == 7",
    "starterCode": "import heapq\n\ndef kth_smallest(nums, k):\n    h = list(nums)\n    heapq.heapify(h)\n    val = 0\n    for _ in range(k):\n        val = ___\n    return val\n",
    "solutionCode": "import heapq\n\ndef kth_smallest(nums, k):\n    h = list(nums)\n    heapq.heapify(h)\n    val = 0\n    for _ in range(k):\n        val = heapq.heappop(h)\n    return val",
    "grading": {
      "mode": "function",
      "functionName": "kth_smallest",
      "testCases": [
        {
          "args": [
            [
              7,
              10,
              4,
              3,
              20,
              15
            ],
            3
          ],
          "expected": 7,
          "description": "3번째 작은 수 = 7"
        },
        {
          "args": [
            [
              5,
              1,
              9
            ],
            1
          ],
          "expected": 1,
          "description": "1번째 작은 수 = 1"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "heapify로 최소 힙을 만든 뒤 heapq.heappop(h)을 k번 호출합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "heapq · 우선순위 큐 핵심 포인트",
        "body": "heapq · 우선순위 큐 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "val = heapq.heappop(h)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "val = heapq.heappop(h)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "heapify로 최소 힙을 만든 뒤 heapq.heappop(h)을 k번 호출합니다.",
        "codeExample": "import heapq\n\ndef kth_smallest(nums, k):\n    h = list(nums)\n    heapq.heapify(h)\n    val = 0\n    for _ in range(k):\n        val = heapq.heappop(h)\n    return val"
      }
    ],
    "sourceRef": "Python 고급 4A — heapq · 우선순위 큐",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: k번째 큰 수 찾기",
      "story": "최소 힙으로 k번째 작은 수 찾기 (heapq)의 심화 변형 문제입니다.",
      "goal": "nums에서 k번째로 큰 수를 반환하는 kth_largest(nums, k)를 작성하세요.",
      "providedData": "함수: kth_largest(...) · 입력 예시: [[3, 2, 1, 5, 6, 4], 2]",
      "expectedOutput": "kth_largest([3, 2, 1, 5, 6, 4], 2) == 5",
      "starterCode": "import heapq\n\ndef kth_largest(nums, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import heapq\n\ndef kth_largest(nums, k):\n    return heapq.nlargest(k, nums)[-1]",
      "grading": {
        "mode": "function",
        "functionName": "kth_largest",
        "testCases": [
          {
            "args": [
              [
                3,
                2,
                1,
                5,
                6,
                4
              ],
              2
            ],
            "expected": 5,
            "description": "2번째 큰 수 = 5"
          }
        ]
      }
    }
  },
  {
    "id": "4-3",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-stack",
    "sectionTitle": "단조 스택 · 우선순위 큐(heapq)",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "가장 가벼운 두 묶음 합치기 비용 (허프만 힙)",
    "conceptTag": "heapq · 최소 비용 병합",
    "story": "카드 묶음들을 두 묶음씩 합칠 때 비교 횟수는 두 묶음 크기의 합입니다. 전체 최소 비교 비용을 구하세요.",
    "goal": "양의 정수 리스트 bundles를 모두 하나로 합치는 최소 총 비용을 반환하는 min_merge_cost(bundles)를 작성하세요.",
    "providedData": "함수 시그니처: min_merge_cost(...) · 입력 예시: [[10, 20, 40]]",
    "expectedOutput": "min_merge_cost([10, 20, 40]) == 100",
    "starterCode": "import heapq\n\ndef min_merge_cost(bundles):\n    if len(bundles) <= 1:\n        return 0\n    h = list(bundles)\n    heapq.heapify(h)\n    cost = 0\n    while len(h) > 1:\n        a = heapq.heappop(h)\n        b = heapq.heappop(h)\n        cost += a + b\n        ___\n    return cost\n",
    "solutionCode": "import heapq\n\ndef min_merge_cost(bundles):\n    if len(bundles) <= 1:\n        return 0\n    h = list(bundles)\n    heapq.heapify(h)\n    cost = 0\n    while len(h) > 1:\n        a = heapq.heappop(h)\n        b = heapq.heappop(h)\n        cost += a + b\n        heapq.heappush(h, a + b)\n    return cost",
    "grading": {
      "mode": "function",
      "functionName": "min_merge_cost",
      "testCases": [
        {
          "args": [
            [
              10,
              20,
              40
            ]
          ],
          "expected": 100,
          "description": "(10+20)=30, (30+40)=70 -> 100"
        },
        {
          "args": [
            [
              1,
              2,
              3,
              4
            ]
          ],
          "expected": 19,
          "description": "최소 합치기 비용 19"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "항상 가장 작은 두 묶음을 꺼내 합친 뒤 다시 힙에 넣어야(heappush) 총 비용이 최소가 됩니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "heapq · 최소 비용 병합 핵심 포인트",
        "body": "heapq · 최소 비용 병합 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "heapq.heappush(h, a + b)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "heapq.heappush(h, a + b)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "항상 가장 작은 두 묶음을 꺼내 합친 뒤 다시 힙에 넣어야(heappush) 총 비용이 최소가 됩니다.",
        "codeExample": "import heapq\n\ndef min_merge_cost(bundles):\n    if len(bundles) <= 1:\n        return 0\n    h = list(bundles)\n    heapq.heapify(h)\n    cost = 0\n    while len(h) > 1:\n        a = heapq.heappop(h)\n        b = heapq.heappop(h)\n        cost += a + b\n        heapq.heappush(h, a + b)\n    return cost"
      }
    ],
    "sourceRef": "Python 고급 4A — heapq · 최소 비용 병합",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 스코빌 지수 섞기 횟수",
      "story": "가장 가벼운 두 묶음 합치기 비용 (허프만 힙)의 심화 변형 문제입니다.",
      "goal": "최소값이 k 이상이 될 때까지 a + 2*b로 섞는 최소 횟수(불가능 시 -1)를 반환하는 mix_spicy(nums, k)를 작성하세요.",
      "providedData": "함수: mix_spicy(...) · 입력 예시: [[1, 2, 3, 9, 10, 12], 7]",
      "expectedOutput": "mix_spicy([1, 2, 3, 9, 10, 12], 7) == 2",
      "starterCode": "import heapq\n\ndef mix_spicy(nums, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import heapq\n\ndef mix_spicy(nums, k):\n    h = list(nums)\n    heapq.heapify(h)\n    cnt = 0\n    while len(h) >= 2 and h[0] < k:\n        a = heapq.heappop(h)\n        b = heapq.heappop(h)\n        heapq.heappush(h, a + b * 2)\n        cnt += 1\n    return cnt if h and h[0] >= k else -1",
      "grading": {
        "mode": "function",
        "functionName": "mix_spicy",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                3,
                9,
                10,
                12
              ],
              7
            ],
            "expected": 2,
            "description": "2번 섞기"
          }
        ]
      }
    }
  },
  {
    "id": "4-4",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-stack",
    "sectionTitle": "단조 스택 · 우선순위 큐(heapq)",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "히스토그램 최대 직사각형 넓이",
    "conceptTag": "단조 스택 · 면적 계산",
    "story": "막대 높이 배열이 주어질 때 히스토그램 안에 들어가는 가장 넓은 직사각형 넓이를 구하세요.",
    "goal": "음이 아닌 정수 리스트 heights에서 만들 수 있는 가장 큰 직사각형 넓이를 반환하는 largest_rect(heights)를 작성하세요.",
    "providedData": "함수 시그니처: largest_rect(...) · 입력 예시: [[2, 1, 5, 6, 2, 3]]",
    "expectedOutput": "largest_rect([2, 1, 5, 6, 2, 3]) == 10",
    "starterCode": "def largest_rect(heights):\n    st = []\n    best = 0\n    for i, h in enumerate(heights + [0]):\n        while st and heights[st[-1]] > h:\n            height = heights[st.pop()]\n            width = i if not st else ___\n            best = max(best, height * width)\n        st.append(i)\n    return best\n",
    "solutionCode": "def largest_rect(heights):\n    st = []\n    best = 0\n    for i, h in enumerate(heights + [0]):\n        while st and heights[st[-1]] > h:\n            height = heights[st.pop()]\n            width = i if not st else i - st[-1] - 1\n            best = max(best, height * width)\n        st.append(i)\n    return best",
    "grading": {
      "mode": "function",
      "functionName": "largest_rect",
      "testCases": [
        {
          "args": [
            [
              2,
              1,
              5,
              6,
              2,
              3
            ]
          ],
          "expected": 10,
          "description": "높이 5 × 너비 2 = 10"
        },
        {
          "args": [
            [
              2,
              4
            ]
          ],
          "expected": 4,
          "description": "최대 넓이 4"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "스택이 비어 있지 않으면 너비는 현재 인덱스 i와 직전 작은 막대 st[-1] 사이(i - st[-1] - 1)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "단조 스택 · 면적 계산 핵심 포인트",
        "body": "단조 스택 · 면적 계산 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "width = i if not st else i - st[-1] - 1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "width = i if not st else i - st[-1] - 1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "스택이 비어 있지 않으면 너비는 현재 인덱스 i와 직전 작은 막대 st[-1] 사이(i - st[-1] - 1)입니다.",
        "codeExample": "def largest_rect(heights):\n    st = []\n    best = 0\n    for i, h in enumerate(heights + [0]):\n        while st and heights[st[-1]] > h:\n            height = heights[st.pop()]\n            width = i if not st else i - st[-1] - 1\n            best = max(best, height * width)\n        st.append(i)\n    return best"
      }
    ],
    "sourceRef": "Python 고급 4A — 단조 스택 · 면적 계산",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 빗물 가두기(Trapping Rain Water)",
      "story": "히스토그램 최대 직사각형 넓이의 심화 변형 문제입니다.",
      "goal": "높이 배열 height에 고이는 빗물 총량을 반환하는 trap_water(height)를 작성하세요.",
      "providedData": "함수: trap_water(...) · 입력 예시: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]]",
      "expectedOutput": "trap_water([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]) == 6",
      "starterCode": "def trap_water(height):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def trap_water(height):\n    if not height: return 0\n    l, r = 0, len(height) - 1\n    lm, rm, ans = height[l], height[r], 0\n    while l < r:\n        if lm < rm:\n            l += 1\n            lm = max(lm, height[l])\n            ans += lm - height[l]\n        else:\n            r -= 1\n            rm = max(rm, height[r])\n            ans += rm - height[r]\n    return ans",
      "grading": {
        "mode": "function",
        "functionName": "trap_water",
        "testCases": [
          {
            "args": [
              [
                0,
                1,
                0,
                2,
                1,
                0,
                1,
                3,
                2,
                1,
                2,
                1
              ]
            ],
            "expected": 6,
            "description": "빗물 6칸"
          }
        ]
      }
    }
  },
  {
    "id": "4-5",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-stack",
    "sectionTitle": "단조 스택 · 우선순위 큐(heapq)",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 슬라이딩 윈도우 최댓값 (단조 덱)",
    "conceptTag": "deque · 단조 큐 O(n)",
    "story": "길이 k 창을 오른쪽으로 밀며 매 구간의 최댓값을 O(n)으로 추출해 4A 보스를 돌파하세요.",
    "goal": "정수 리스트 nums와 창 길이 k에 대해 각 길이 k 구간의 최댓값 리스트를 반환하는 max_sliding(nums, k)를 작성하세요.",
    "providedData": "함수 시그니처: max_sliding(...) · 입력 예시: [[1, 3, -1, -3, 5, 3, 6, 7], 3]",
    "expectedOutput": "max_sliding([1, 3, -1, -3, 5, 3, 6, 7], 3) == [3, 3, 5, 5, 6, 7]",
    "starterCode": "from collections import deque\n\ndef max_sliding(nums, k):\n    dq = deque()\n    out = []\n    for i, val in enumerate(nums):\n        while dq and dq[0] <= i - k:\n            dq.popleft()\n        while dq and nums[dq[-1]] <= val:\n            ___\n        dq.append(i)\n        if i >= k - 1:\n            out.append(nums[dq[0]])\n    return out\n",
    "solutionCode": "from collections import deque\n\ndef max_sliding(nums, k):\n    dq = deque()\n    out = []\n    for i, val in enumerate(nums):\n        while dq and dq[0] <= i - k:\n            dq.popleft()\n        while dq and nums[dq[-1]] <= val:\n            dq.pop()\n        dq.append(i)\n        if i >= k - 1:\n            out.append(nums[dq[0]])\n    return out",
    "grading": {
      "mode": "function",
      "functionName": "max_sliding",
      "testCases": [
        {
          "args": [
            [
              1,
              3,
              -1,
              -3,
              5,
              3,
              6,
              7
            ],
            3
          ],
          "expected": [
            3,
            3,
            5,
            5,
            6,
            7
          ],
          "description": "창 3 최댓값 목록"
        },
        {
          "args": [
            [
              9,
              5,
              2
            ],
            2
          ],
          "expected": [
            9,
            5
          ],
          "description": "하락 수열"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "덱 뒤쪽에서 현재 값보다 작거나 같은 인덱스를 dq.pop()으로 제거하면 덱 맨 앞이 항상 구간 최댓값입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "deque · 단조 큐 O(n) 핵심 포인트",
        "body": "deque · 단조 큐 O(n) 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "dq.pop()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "dq.pop()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "덱 뒤쪽에서 현재 값보다 작거나 같은 인덱스를 dq.pop()으로 제거하면 덱 맨 앞이 항상 구간 최댓값입니다.",
        "codeExample": "from collections import deque\n\ndef max_sliding(nums, k):\n    dq = deque()\n    out = []\n    for i, val in enumerate(nums):\n        while dq and dq[0] <= i - k:\n            dq.popleft()\n        while dq and nums[dq[-1]] <= val:\n            dq.pop()\n        dq.append(i)\n        if i >= k - 1:\n            out.append(nums[dq[0]])\n    return out"
      }
    ],
    "sourceRef": "Python 고급 4A — deque · 단조 큐 O(n)",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 슬라이딩 윈도우 최솟값",
      "story": "[보스] 슬라이딩 윈도우 최댓값 (단조 덱)의 심화 변형 문제입니다.",
      "goal": "길이 k 구간의 최솟값 리스트를 반환하는 min_sliding(nums, k)를 작성하세요.",
      "providedData": "함수: min_sliding(...) · 입력 예시: [[1, 3, -1, -3, 5, 3, 6, 7], 3]",
      "expectedOutput": "min_sliding([1, 3, -1, -3, 5, 3, 6, 7], 3) == [-1, -3, -3, -3, 3, 3]",
      "starterCode": "from collections import deque\n\ndef min_sliding(nums, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "from collections import deque\n\ndef min_sliding(nums, k):\n    dq, out = deque(), []\n    for i, v in enumerate(nums):\n        while dq and dq[0] <= i - k: dq.popleft()\n        while dq and nums[dq[-1]] >= v: dq.pop()\n        dq.append(i)\n        if i >= k - 1: out.append(nums[dq[0]])\n    return out",
      "grading": {
        "mode": "function",
        "functionName": "min_sliding",
        "testCases": [
          {
            "args": [
              [
                1,
                3,
                -1,
                -3,
                5,
                3,
                6,
                7
              ],
              3
            ],
            "expected": [
              -1,
              -3,
              -3,
              -3,
              3,
              3
            ],
            "description": "창 3 최솟값"
          }
        ]
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "4A 수호 보스",
      "title": "Python 4A 구간 보스",
      "maxHp": 220,
      "introLine": "deque · 단조 큐 O(n) 실력을 증명해 보아라!",
      "defeatLine": "훌륭하다! 고급 관문을 완벽히 돌파했구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "4-6",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-dp1",
    "sectionTitle": "동적 계획법 I (배낭 · 동전 · LIS)",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "임의 화폐 최소 동전 교환 (Coin Change)",
    "conceptTag": "1D DP · 최소 비용",
    "story": "[1, 3, 4]처럼 그리디로 풀리지 않는 화폐를 DP로 최소 개수 교환합니다.",
    "goal": "동전 리스트 coins와 목표 amount를 만드는 최소 동전 수(불가 시 -1)를 반환하는 coin_change(coins, amount)를 작성하세요.",
    "providedData": "함수 시그니처: coin_change(...) · 입력 예시: [[1, 3, 4], 6]",
    "expectedOutput": "coin_change([1, 3, 4], 6) == 2",
    "starterCode": "def coin_change(coins, amount):\n    INF = amount + 1\n    dp = [INF] * (amount + 1)\n    dp[0] = 0\n    for a in range(1, amount + 1):\n        for c in coins:\n            if a >= c:\n                dp[a] = min(dp[a], ___)\n    return -1 if dp[amount] == INF else dp[amount]\n",
    "solutionCode": "def coin_change(coins, amount):\n    INF = amount + 1\n    dp = [INF] * (amount + 1)\n    dp[0] = 0\n    for a in range(1, amount + 1):\n        for c in coins:\n            if a >= c:\n                dp[a] = min(dp[a], dp[a - c] + 1)\n    return -1 if dp[amount] == INF else dp[amount]",
    "grading": {
      "mode": "function",
      "functionName": "coin_change",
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
          "description": "3+3 = 2개"
        },
        {
          "args": [
            [
              2
            ],
            3
          ],
          "expected": -1,
          "description": "불가능 -> -1"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "dp[a] = min(dp[a], dp[a - c] + 1) 점화식을 채우세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "1D DP · 최소 비용 핵심 포인트",
        "body": "1D DP · 최소 비용 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "dp[a - c] + 1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "dp[a - c] + 1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "dp[a] = min(dp[a], dp[a - c] + 1) 점화식을 채우세요.",
        "codeExample": "def coin_change(coins, amount):\n    INF = amount + 1\n    dp = [INF] * (amount + 1)\n    dp[0] = 0\n    for a in range(1, amount + 1):\n        for c in coins:\n            if a >= c:\n                dp[a] = min(dp[a], dp[a - c] + 1)\n    return -1 if dp[amount] == INF else dp[amount]"
      }
    ],
    "sourceRef": "Python 고급 4B — 1D DP · 최소 비용",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 동전 조합 경우의 수",
      "story": "임의 화폐 최소 동전 교환 (Coin Change)의 심화 변형 문제입니다.",
      "goal": "coins로 amount를 만드는 서로 다른 조합 수를 반환하는 coin_ways(coins, amount)를 작성하세요.",
      "providedData": "함수: coin_ways(...) · 입력 예시: [[1, 2, 5], 5]",
      "expectedOutput": "coin_ways([1, 2, 5], 5) == 4",
      "starterCode": "def coin_ways(coins, amount):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def coin_ways(coins, amount):\n    dp = [0] * (amount + 1)\n    dp[0] = 1\n    for c in coins:\n        for a in range(c, amount + 1):\n            dp[a] += dp[a - c]\n    return dp[amount]",
      "grading": {
        "mode": "function",
        "functionName": "coin_ways",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                5
              ],
              5
            ],
            "expected": 4,
            "description": "5원 만드는 4가지 방법"
          }
        ]
      }
    }
  },
  {
    "id": "4-7",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-dp1",
    "sectionTitle": "동적 계획법 I (배낭 · 동전 · LIS)",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "0/1 보물 배낭 최적화 (Knapsack DP)",
    "conceptTag": "0/1 배낭 DP · 역순 순회",
    "story": "무게 제한 안에서 보물을 최대 1번씩 담아 가치를 극대화합니다.",
    "goal": "weights, values, cap을 받아 얻을 수 있는 최대 가치를 반환하는 knapsack(weights, values, cap)를 작성하세요.",
    "providedData": "함수 시그니처: knapsack(...) · 입력 예시: [[2, 3, 4], [3, 4, 5], 5]",
    "expectedOutput": "knapsack([2, 3, 4], [3, 4, 5], 5) == 7",
    "starterCode": "def knapsack(weights, values, cap):\n    dp = [0] * (cap + 1)\n    for w, v in zip(weights, values):\n        for c in range(cap, w - 1, -1):\n            dp[c] = max(dp[c], ___)\n    return dp[cap]\n",
    "solutionCode": "def knapsack(weights, values, cap):\n    dp = [0] * (cap + 1)\n    for w, v in zip(weights, values):\n        for c in range(cap, w - 1, -1):\n            dp[c] = max(dp[c], dp[c - w] + v)\n    return dp[cap]",
    "grading": {
      "mode": "function",
      "functionName": "knapsack",
      "testCases": [
        {
          "args": [
            [
              2,
              3,
              4
            ],
            [
              3,
              4,
              5
            ],
            5
          ],
          "expected": 7,
          "description": "2+3 무게 가치 7"
        },
        {
          "args": [
            [
              1,
              3,
              4,
              5
            ],
            [
              1,
              4,
              5,
              7
            ],
            7
          ],
          "expected": 9,
          "description": "3+4 무게 가치 9"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "용량 c를 cap에서 w까지 역순으로 순회하며 dp[c - w] + v와 비교합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "0/1 배낭 DP · 역순 순회 핵심 포인트",
        "body": "0/1 배낭 DP · 역순 순회 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "dp[c - w] + v"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "dp[c - w] + v"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "용량 c를 cap에서 w까지 역순으로 순회하며 dp[c - w] + v와 비교합니다.",
        "codeExample": "def knapsack(weights, values, cap):\n    dp = [0] * (cap + 1)\n    for w, v in zip(weights, values):\n        for c in range(cap, w - 1, -1):\n            dp[c] = max(dp[c], dp[c - w] + v)\n    return dp[cap]"
      }
    ],
    "sourceRef": "Python 고급 4B — 0/1 배낭 DP · 역순 순회",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 목표 합 부분집합 가능 여부",
      "story": "0/1 보물 배낭 최적화 (Knapsack DP)의 심화 변형 문제입니다.",
      "goal": "nums의 부분집합으로 target을 만들 수 있으면 True를 반환하는 can_partition(nums, target)을 작성하세요.",
      "providedData": "함수: can_partition(...) · 입력 예시: [[3, 5, 7], 10]",
      "expectedOutput": "can_partition([3, 5, 7], 10) == true",
      "starterCode": "def can_partition(nums, target):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def can_partition(nums, target):\n    dp = [False] * (target + 1)\n    dp[0] = True\n    for x in nums:\n        for s in range(target, x - 1, -1):\n            if dp[s - x]: dp[s] = True\n    return dp[target]",
      "grading": {
        "mode": "function",
        "functionName": "can_partition",
        "testCases": [
          {
            "args": [
              [
                3,
                5,
                7
              ],
              10
            ],
            "expected": true,
            "description": "3+7=10 가능"
          },
          {
            "args": [
              [
                2,
                4,
                6
              ],
              5
            ],
            "expected": false,
            "description": "불가"
          }
        ]
      }
    }
  },
  {
    "id": "4-8",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-dp1",
    "sectionTitle": "동적 계획법 I (배낭 · 동전 · LIS)",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "최장 증가 부분 수열 (LIS)",
    "conceptTag": "DP · 부분 수열",
    "story": "순서를 유지하며 값이 엄격히 증가하는 가장 긴 부분 수열의 길이를 구합니다.",
    "goal": "정수 리스트 nums의 LIS 길이를 반환하는 lis_length(nums)를 작성하세요.",
    "providedData": "함수 시그니처: lis_length(...) · 입력 예시: [[10, 9, 2, 5, 3, 7, 101, 18]]",
    "expectedOutput": "lis_length([10, 9, 2, 5, 3, 7, 101, 18]) == 4",
    "starterCode": "def lis_length(nums):\n    if not nums:\n        return 0\n    dp = [1] * len(nums)\n    for i in range(len(nums)):\n        for j in range(i):\n            if nums[j] < nums[i]:\n                dp[i] = max(dp[i], ___)\n    return max(dp)\n",
    "solutionCode": "def lis_length(nums):\n    if not nums:\n        return 0\n    dp = [1] * len(nums)\n    for i in range(len(nums)):\n        for j in range(i):\n            if nums[j] < nums[i]:\n                dp[i] = max(dp[i], dp[j] + 1)\n    return max(dp)",
    "grading": {
      "mode": "function",
      "functionName": "lis_length",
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
          "description": "LIS 길이 4"
        },
        {
          "args": [
            [
              7,
              7,
              7
            ]
          ],
          "expected": 1,
          "description": "엄격 증가 -> 1"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "nums[j] < nums[i]일 때 dp[j] + 1로 dp[i]를 갱신합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "DP · 부분 수열 핵심 포인트",
        "body": "DP · 부분 수열 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "dp[j] + 1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "dp[j] + 1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "nums[j] < nums[i]일 때 dp[j] + 1로 dp[i]를 갱신합니다.",
        "codeExample": "def lis_length(nums):\n    if not nums:\n        return 0\n    dp = [1] * len(nums)\n    for i in range(len(nums)):\n        for j in range(i):\n            if nums[j] < nums[i]:\n                dp[i] = max(dp[i], dp[j] + 1)\n    return max(dp)"
      }
    ],
    "sourceRef": "Python 고급 4B — DP · 부분 수열",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 최장 공통 부분 수열(LCS) 길이",
      "story": "최장 증가 부분 수열 (LIS)의 심화 변형 문제입니다.",
      "goal": "두 문자열 a, b의 최장 공통 부분 수열 길이를 반환하는 lcs_len(a, b)를 작성하세요.",
      "providedData": "함수: lcs_len(...) · 입력 예시: [\"abcde\", \"ace\"]",
      "expectedOutput": "lcs_len(\"abcde\", \"ace\") == 3",
      "starterCode": "def lcs_len(a, b):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def lcs_len(a, b):\n    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\n    for i in range(1, len(a) + 1):\n        for j in range(1, len(b) + 1):\n            dp[i][j] = dp[i-1][j-1] + 1 if a[i-1] == b[j-1] else max(dp[i-1][j], dp[i][j-1])\n    return dp[-1][-1]",
      "grading": {
        "mode": "function",
        "functionName": "lcs_len",
        "testCases": [
          {
            "args": [
              "abcde",
              "ace"
            ],
            "expected": 3,
            "description": "ace -> 3"
          }
        ]
      }
    }
  },
  {
    "id": "4-9",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-dp1",
    "sectionTitle": "동적 계획법 I (배낭 · 동전 · LIS)",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "최소 경로 합 격자 DP",
    "conceptTag": "2D DP · 격자 최소 비용",
    "story": "오른쪽이나 아래로만 이동하며 (0,0)에서 우하단까지 밟는 칸 비용의 합을 최소화하세요.",
    "goal": "양의 정수 2D 격자 grid에서 (0,0)->(R-1,C-1) 최소 경로 합을 반환하는 min_path_sum(grid)를 작성하세요.",
    "providedData": "함수 시그니처: min_path_sum(...) · 입력 예시: [[[1, 3, 1], [1, 5, 1], [4, 2, 1]]]",
    "expectedOutput": "min_path_sum([[1, 3, 1], [1, 5, 1], [4, 2, 1]]) == 7",
    "starterCode": "def min_path_sum(grid):\n    r, c = len(grid), len(grid[0])\n    dp = [[0] * c for _ in range(r)]\n    dp[0][0] = grid[0][0]\n    for j in range(1, c): dp[0][j] = dp[0][j - 1] + grid[0][j]\n    for i in range(1, r): dp[i][0] = dp[i - 1][0] + grid[i][0]\n    for i in range(1, r):\n        for j in range(1, c):\n            dp[i][j] = grid[i][j] + min(___, ___)\n    return dp[-1][-1]\n",
    "solutionCode": "def min_path_sum(grid):\n    r, c = len(grid), len(grid[0])\n    dp = [[0] * c for _ in range(r)]\n    dp[0][0] = grid[0][0]\n    for j in range(1, c): dp[0][j] = dp[0][j - 1] + grid[0][j]\n    for i in range(1, r): dp[i][0] = dp[i - 1][0] + grid[i][0]\n    for i in range(1, r):\n        for j in range(1, c):\n            dp[i][j] = grid[i][j] + min(dp[i - 1][j], dp[i][j - 1])\n    return dp[-1][-1]",
    "grading": {
      "mode": "function",
      "functionName": "min_path_sum",
      "testCases": [
        {
          "args": [
            [
              [
                1,
                3,
                1
              ],
              [
                1,
                5,
                1
              ],
              [
                4,
                2,
                1
              ]
            ]
          ],
          "expected": 7,
          "description": "1->3->1->1->1 = 7"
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
              ]
            ]
          ],
          "expected": 7,
          "description": "1->2->4 = 7"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "위쪽(dp[i-1][j])과 왼쪽(dp[i][j-1]) 중 작은 값에 현재 칸 값을 더합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "2D DP · 격자 최소 비용 핵심 포인트",
        "body": "2D DP · 격자 최소 비용 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "min(dp[i - 1][j], dp[i][j - 1])"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "min(dp[i - 1][j], dp[i][j - 1])"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "위쪽(dp[i-1][j])과 왼쪽(dp[i][j-1]) 중 작은 값에 현재 칸 값을 더합니다.",
        "codeExample": "def min_path_sum(grid):\n    r, c = len(grid), len(grid[0])\n    dp = [[0] * c for _ in range(r)]\n    dp[0][0] = grid[0][0]\n    for j in range(1, c): dp[0][j] = dp[0][j - 1] + grid[0][j]\n    for i in range(1, r): dp[i][0] = dp[i - 1][0] + grid[i][0]\n    for i in range(1, r):\n        for j in range(1, c):\n            dp[i][j] = grid[i][j] + min(dp[i - 1][j], dp[i][j - 1])\n    return dp[-1][-1]"
      }
    ],
    "sourceRef": "Python 고급 4B — 2D DP · 격자 최소 비용",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 장애물 없는 경로 개수",
      "story": "최소 경로 합 격자 DP의 심화 변형 문제입니다.",
      "goal": "m×n 격자에서 우하단까지 경로 수를 반환하는 grid_paths(m, n)를 작성하세요.",
      "providedData": "함수: grid_paths(...) · 입력 예시: [3, 3]",
      "expectedOutput": "grid_paths(3, 3) == 6",
      "starterCode": "def grid_paths(m, n):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def grid_paths(m, n):\n    dp = [[1] * n for _ in range(m)]\n    for i in range(1, m):\n        for j in range(1, n):\n            dp[i][j] = dp[i-1][j] + dp[i][j-1]\n    return dp[-1][-1]",
      "grading": {
        "mode": "function",
        "functionName": "grid_paths",
        "testCases": [
          {
            "args": [
              3,
              3
            ],
            "expected": 6,
            "description": "3x3 -> 6"
          }
        ]
      }
    }
  },
  {
    "id": "4-10",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-dp1",
    "sectionTitle": "동적 계획법 I (배낭 · 동전 · LIS)",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 문자열 편집 거리 (Levenshtein DP)",
    "conceptTag": "2D 문자열 DP · 편집 거리",
    "story": "오타 교정 엔진의 핵심! 한 단어를 삽입·삭제·치환 최소 횟수로 다른 단어로 바꾸는 편집 거리를 구하세요.",
    "goal": "두 문자열 a, b 사이의 최소 편집 거리를 반환하는 edit_distance(a, b)를 작성하세요.",
    "providedData": "함수 시그니처: edit_distance(...) · 입력 예시: [\"horse\", \"ros\"]",
    "expectedOutput": "edit_distance(\"horse\", \"ros\") == 3",
    "starterCode": "def edit_distance(a, b):\n    m, n = len(a), len(b)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1): dp[i][0] = i\n    for j in range(n + 1): dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n            else:\n                dp[i][j] = 1 + min(___, dp[i][j - 1], dp[i - 1][j - 1])\n    return dp[m][n]\n",
    "solutionCode": "def edit_distance(a, b):\n    m, n = len(a), len(b)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1): dp[i][0] = i\n    for j in range(n + 1): dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n            else:\n                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])\n    return dp[m][n]",
    "grading": {
      "mode": "function",
      "functionName": "edit_distance",
      "testCases": [
        {
          "args": [
            "horse",
            "ros"
          ],
          "expected": 3,
          "description": "horse -> ros = 3"
        },
        {
          "args": [
            "kitten",
            "sitting"
          ],
          "expected": 3,
          "description": "kitten -> sitting = 3"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "삭제(dp[i-1][j]), 삽입(dp[i][j-1]), 치환(dp[i-1][j-1]) 중 최솟값에 1을 더합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "2D 문자열 DP · 편집 거리 핵심 포인트",
        "body": "2D 문자열 DP · 편집 거리 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "dp[i - 1][j]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "dp[i - 1][j]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "삭제(dp[i-1][j]), 삽입(dp[i][j-1]), 치환(dp[i-1][j-1]) 중 최솟값에 1을 더합니다.",
        "codeExample": "def edit_distance(a, b):\n    m, n = len(a), len(b)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1): dp[i][0] = i\n    for j in range(n + 1): dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n            else:\n                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])\n    return dp[m][n]"
      }
    ],
    "sourceRef": "Python 고급 4B — 2D 문자열 DP · 편집 거리",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 인접하지 않은 최대 합 (원형 배열)",
      "story": "[보스] 문자열 편집 거리 (Levenshtein DP)의 심화 변형 문제입니다.",
      "goal": "첫째와 마지막도 인접한 원형 배열 nums의 최대 비인접 합을 반환하는 rob_circle(nums)를 작성하세요.",
      "providedData": "함수: rob_circle(...) · 입력 예시: [[2, 3, 2]]",
      "expectedOutput": "rob_circle([2, 3, 2]) == 3",
      "starterCode": "def rob_circle(nums):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def rob_circle(nums):\n    if len(nums) == 1: return nums[0]\n    def lin(arr):\n        a = b = 0\n        for x in arr: a, b = b, max(b, a + x)\n        return b\n    return max(lin(nums[:-1]), lin(nums[1:]))",
      "grading": {
        "mode": "function",
        "functionName": "rob_circle",
        "testCases": [
          {
            "args": [
              [
                2,
                3,
                2
              ]
            ],
            "expected": 3,
            "description": "원형 최대 3"
          },
          {
            "args": [
              [
                1,
                2,
                3,
                1
              ]
            ],
            "expected": 4,
            "description": "원형 최대 4"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "4B 수호 보스",
      "title": "Python 4B 구간 보스",
      "maxHp": 220,
      "introLine": "2D 문자열 DP · 편집 거리 실력을 증명해 보아라!",
      "defeatLine": "훌륭하다! 고급 관문을 완벽히 돌파했구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "4-11",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-graph",
    "sectionTitle": "2D 미로 BFS · 다익스트라 · 위상정렬",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "던전 미로 최단 탈출 거리 (2D BFS)",
    "conceptTag": "2D 격자 BFS",
    "story": "0은 통로, 1은 벽인 2차원 미로에서 입구(0,0)부터 출구(R-1,C-1)까지 최단 이동 칸 수를 구하세요.",
    "goal": "미로 maze의 최단 경로 칸 수(도달 불가 시 -1)를 반환하는 shortest_maze(maze)를 작성하세요.",
    "providedData": "함수 시그니처: shortest_maze(...) · 입력 예시: [[[0, 0, 0], [1, 1, 0], [0, 0, 0]]]",
    "expectedOutput": "shortest_maze([[0, 0, 0], [1, 1, 0], [0, 0, 0]]) == 5",
    "starterCode": "from collections import deque\n\ndef shortest_maze(maze):\n    rows, cols = len(maze), len(maze[0])\n    if maze[0][0] == 1 or maze[-1][-1] == 1: return -1\n    q = deque([(0, 0, 1)])\n    vis = {(0, 0)}\n    while q:\n        r, c, d = q.popleft()\n        if r == rows - 1 and c == cols - 1: return d\n        for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] == 0 and (nr, nc) not in vis:\n                vis.add((nr, nc))\n                q.append(___)\n    return -1\n",
    "solutionCode": "from collections import deque\n\ndef shortest_maze(maze):\n    rows, cols = len(maze), len(maze[0])\n    if maze[0][0] == 1 or maze[-1][-1] == 1: return -1\n    q = deque([(0, 0, 1)])\n    vis = {(0, 0)}\n    while q:\n        r, c, d = q.popleft()\n        if r == rows - 1 and c == cols - 1: return d\n        for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] == 0 and (nr, nc) not in vis:\n                vis.add((nr, nc))\n                q.append((nr, nc, d + 1))\n    return -1",
    "grading": {
      "mode": "function",
      "functionName": "shortest_maze",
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
          "expected": 5,
          "description": "3x3 미로 5칸"
        },
        {
          "args": [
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
          "expected": -1,
          "description": "막힘 -1"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "다음 좌표를 넣을 때 거리 d + 1을 함께 큐에 저장합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "2D 격자 BFS 핵심 포인트",
        "body": "2D 격자 BFS 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "(nr, nc, d + 1)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "(nr, nc, d + 1)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "다음 좌표를 넣을 때 거리 d + 1을 함께 큐에 저장합니다.",
        "codeExample": "from collections import deque\n\ndef shortest_maze(maze):\n    rows, cols = len(maze), len(maze[0])\n    if maze[0][0] == 1 or maze[-1][-1] == 1: return -1\n    q = deque([(0, 0, 1)])\n    vis = {(0, 0)}\n    while q:\n        r, c, d = q.popleft()\n        if r == rows - 1 and c == cols - 1: return d\n        for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] == 0 and (nr, nc) not in vis:\n                vis.add((nr, nc))\n                q.append((nr, nc, d + 1))\n    return -1"
      }
    ],
    "sourceRef": "Python 고급 4C — 2D 격자 BFS",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 토마토 익는 최소 일수(멀티 시작점 BFS)",
      "story": "던전 미로 최단 탈출 거리 (2D BFS)의 심화 변형 문제입니다.",
      "goal": "2가 익은 칸, 1이 안 익은 칸, 0이 빈 칸일 때 모두 익는 일수(불가 시 -1)를 반환하는 ripen_days(grid)를 작성하세요.",
      "providedData": "함수: ripen_days(...) · 입력 예시: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]]",
      "expectedOutput": "ripen_days([[2, 1, 1], [1, 1, 0], [0, 1, 1]]) == 4",
      "starterCode": "from collections import deque\n\ndef ripen_days(grid):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "from collections import deque\n\ndef ripen_days(grid):\n    g = [row[:] for row in grid]\n    r, c = len(g), len(g[0])\n    q = deque([(i, j, 0) for i in range(r) for j in range(c) if g[i][j] == 2])\n    ans = 0\n    while q:\n        x, y, d = q.popleft()\n        ans = max(ans, d)\n        for dx, dy in ((-1,0),(1,0),(0,-1),(0,1)):\n            nx, ny = x + dx, y + dy\n            if 0 <= nx < r and 0 <= ny < c and g[nx][ny] == 1:\n                g[nx][ny] = 2\n                q.append((nx, ny, d + 1))\n    return -1 if any(1 in row for row in g) else ans",
      "grading": {
        "mode": "function",
        "functionName": "ripen_days",
        "testCases": [
          {
            "args": [
              [
                [
                  2,
                  1,
                  1
                ],
                [
                  1,
                  1,
                  0
                ],
                [
                  0,
                  1,
                  1
                ]
              ]
            ],
            "expected": 4,
            "description": "4일 소요"
          }
        ]
      }
    }
  },
  {
    "id": "4-12",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-graph",
    "sectionTitle": "2D 미로 BFS · 다익스트라 · 위상정렬",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "가중치 그래프 최단 거리 (다익스트라)",
    "conceptTag": "Dijkstra · heapq",
    "story": "포털마다 마나 비용이 다릅니다. 시작 노드에서 각 노드까지의 최소 마나 비용을 다익스트라로 구하세요.",
    "goal": "가중치 그래프 graph({u: [[v, w], ...]})와 start, target을 받아 최단 비용(불가 시 -1)을 반환하는 dijkstra(graph, start, target)를 작성하세요.",
    "providedData": "함수 시그니처: dijkstra(...) · 입력 예시: [{\"A\": [[\"B\", 4], [\"C\", 1]], \"C\": [[\"B\", 2], [\"D\", 5]], \"B\": [[\"D\", 1]], \"D\": []}, \"A\", \"D\"]",
    "expectedOutput": "dijkstra({\"A\": [[\"B\", 4], [\"C\", 1]], \"C\": [[\"B\", 2], [\"D\", 5]], \"B\": [[\"D\", 1]], \"D\": []}, \"A\", \"D\") == 4",
    "starterCode": "import heapq\n\ndef dijkstra(graph, start, target):\n    dist = {start: 0}\n    pq = [(0, start)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if u == target: return d\n        if d > dist.get(u, float('inf')): continue\n        for v, w in graph.get(u, []):\n            nd = d + w\n            if nd < dist.get(v, float('inf')):\n                dist[v] = nd\n                heapq.heappush(pq, ___)\n    return -1\n",
    "solutionCode": "import heapq\n\ndef dijkstra(graph, start, target):\n    dist = {start: 0}\n    pq = [(0, start)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if u == target: return d\n        if d > dist.get(u, float('inf')): continue\n        for v, w in graph.get(u, []):\n            nd = d + w\n            if nd < dist.get(v, float('inf')):\n                dist[v] = nd\n                heapq.heappush(pq, (nd, v))\n    return -1",
    "grading": {
      "mode": "function",
      "functionName": "dijkstra",
      "testCases": [
        {
          "args": [
            {
              "A": [
                [
                  "B",
                  4
                ],
                [
                  "C",
                  1
                ]
              ],
              "C": [
                [
                  "B",
                  2
                ],
                [
                  "D",
                  5
                ]
              ],
              "B": [
                [
                  "D",
                  1
                ]
              ],
              "D": []
            },
            "A",
            "D"
          ],
          "expected": 4,
          "description": "A->C->B->D = 4"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "우선순위 큐에는 항상 (누적거리, 노드) 튜플 (nd, v)를 넣어야 최소 거리가 먼저 꺼내집니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "Dijkstra · heapq 핵심 포인트",
        "body": "Dijkstra · heapq 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "(nd, v)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "(nd, v)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "우선순위 큐에는 항상 (누적거리, 노드) 튜플 (nd, v)를 넣어야 최소 거리가 먼저 꺼내집니다.",
        "codeExample": "import heapq\n\ndef dijkstra(graph, start, target):\n    dist = {start: 0}\n    pq = [(0, start)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if u == target: return d\n        if d > dist.get(u, float('inf')): continue\n        for v, w in graph.get(u, []):\n            nd = d + w\n            if nd < dist.get(v, float('inf')):\n                dist[v] = nd\n                heapq.heappush(pq, (nd, v))\n    return -1"
      }
    ],
    "sourceRef": "Python 고급 4C — Dijkstra · heapq",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 모든 노드까지 최단 거리 합",
      "story": "가중치 그래프 최단 거리 (다익스트라)의 심화 변형 문제입니다.",
      "goal": "start에서 도달 가능한 모든 노드까지 최단 거리 합을 반환하는 sum_shortest(graph, start)를 작성하세요.",
      "providedData": "함수: sum_shortest(...) · 입력 예시: [{\"A\": [[\"B\", 2], [\"C\", 5]], \"B\": [[\"C\", 1]], \"C\": []}, \"A\"]",
      "expectedOutput": "sum_shortest({\"A\": [[\"B\", 2], [\"C\", 5]], \"B\": [[\"C\", 1]], \"C\": []}, \"A\") == 5",
      "starterCode": "import heapq\n\ndef sum_shortest(graph, start):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import heapq\n\ndef sum_shortest(graph, start):\n    dist = {start: 0}\n    pq = [(0, start)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist.get(u, float('inf')): continue\n        for v, w in graph.get(u, []):\n            if d + w < dist.get(v, float('inf')):\n                dist[v] = d + w\n                heapq.heappush(pq, (d + w, v))\n    return sum(dist.values())",
      "grading": {
        "mode": "function",
        "functionName": "sum_shortest",
        "testCases": [
          {
            "args": [
              {
                "A": [
                  [
                    "B",
                    2
                  ],
                  [
                    "C",
                    5
                  ]
                ],
                "B": [
                  [
                    "C",
                    1
                  ]
                ],
                "C": []
              },
              "A"
            ],
            "expected": 5,
            "description": "0 + 2 + 3 = 5"
          }
        ]
      }
    }
  },
  {
    "id": "4-13",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-graph",
    "sectionTitle": "2D 미로 BFS · 다익스트라 · 위상정렬",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "선수 과목 이수 가능 여부 (위상정렬)",
    "conceptTag": "위상정렬(Kahn) · 진입차수",
    "story": "선수 과목 조건 [과목, 선수과목]이 주어질 때 사이클 없이 모든 과목을 수강할 수 있는지 판별하세요.",
    "goal": "과목 수 n(0..n-1)과 [과목, 선수과목] 리스트 prereqs가 주어질 때 모두 이수 가능하면 True, 불가능(사이클)하면 False를 반환하는 can_finish(n, prereqs)를 작성하세요.",
    "providedData": "함수 시그니처: can_finish(...) · 입력 예시: [3, [[1, 0], [2, 1]]]",
    "expectedOutput": "can_finish(3, [[1, 0], [2, 1]]) == true",
    "starterCode": "from collections import deque\n\ndef can_finish(n, prereqs):\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for cur, pre in prereqs:\n        adj[pre].append(cur)\n        indeg[cur] += 1\n    q = deque([i for i in range(n) if indeg[i] == 0])\n    done = 0\n    while q:\n        u = q.popleft()\n        done += 1\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                q.append(___)\n    return done == n\n",
    "solutionCode": "from collections import deque\n\ndef can_finish(n, prereqs):\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for cur, pre in prereqs:\n        adj[pre].append(cur)\n        indeg[cur] += 1\n    q = deque([i for i in range(n) if indeg[i] == 0])\n    done = 0\n    while q:\n        u = q.popleft()\n        done += 1\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                q.append(v)\n    return done == n",
    "grading": {
      "mode": "function",
      "functionName": "can_finish",
      "testCases": [
        {
          "args": [
            3,
            [
              [
                1,
                0
              ],
              [
                2,
                1
              ]
            ]
          ],
          "expected": true,
          "description": "0->1->2 가능"
        },
        {
          "args": [
            2,
            [
              [
                1,
                0
              ],
              [
                0,
                1
              ]
            ]
          ],
          "expected": false,
          "description": "순환 사이클 불가"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "진입차수(indeg)가 0이 된 노드 v를 큐에 넣으며 방문한 총 수가 n이면 사이클이 없습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "위상정렬(Kahn) · 진입차수 핵심 포인트",
        "body": "위상정렬(Kahn) · 진입차수 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "q.append(v)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "q.append(v)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "진입차수(indeg)가 0이 된 노드 v를 큐에 넣으며 방문한 총 수가 n이면 사이클이 없습니다.",
        "codeExample": "from collections import deque\n\ndef can_finish(n, prereqs):\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for cur, pre in prereqs:\n        adj[pre].append(cur)\n        indeg[cur] += 1\n    q = deque([i for i in range(n) if indeg[i] == 0])\n    done = 0\n    while q:\n        u = q.popleft()\n        done += 1\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                q.append(v)\n    return done == n"
      }
    ],
    "sourceRef": "Python 고급 4C — 위상정렬(Kahn) · 진입차수",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 이수 순서 반환(위상정렬)",
      "story": "선수 과목 이수 가능 여부 (위상정렬)의 심화 변형 문제입니다.",
      "goal": "가능한 이수 순서 리스트(불가 시 [])를 반환하는 course_order(n, prereqs)를 작성하세요.",
      "providedData": "함수: course_order(...) · 입력 예시: [3, [[1, 0], [2, 1]]]",
      "expectedOutput": "course_order(3, [[1, 0], [2, 1]]) == [0, 1, 2]",
      "starterCode": "from collections import deque\n\ndef course_order(n, prereqs):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "from collections import deque\n\ndef course_order(n, prereqs):\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for c, p in prereqs:\n        adj[p].append(c)\n        indeg[c] += 1\n    q = deque([i for i in range(n) if indeg[i] == 0])\n    out = []\n    while q:\n        u = q.popleft()\n        out.append(u)\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0: q.append(v)\n    return out if len(out) == n else []",
      "grading": {
        "mode": "function",
        "functionName": "course_order",
        "testCases": [
          {
            "args": [
              3,
              [
                [
                  1,
                  0
                ],
                [
                  2,
                  1
                ]
              ]
            ],
            "expected": [
              0,
              1,
              2
            ],
            "description": "순서 [0,1,2]"
          }
        ]
      }
    }
  },
  {
    "id": "4-14",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-graph",
    "sectionTitle": "2D 미로 BFS · 다익스트라 · 위상정렬",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "이분 그래프 판별하기 (2-Coloring BFS)",
    "conceptTag": "BFS · 2색 칠하기",
    "story": "서로 적대하는 모험가 쌍이 주어질 때 모든 모험가를 두 팀으로 충돌 없이 나눌 수 있는지 판별하세요.",
    "goal": "노드 수 n과 무방향 간선 edges에 대해 이분 그래프이면 True, 아니면 False를 반환하는 is_bipartite(n, edges)를 작성하세요.",
    "providedData": "함수 시그니처: is_bipartite(...) · 입력 예시: [4, [[0, 1], [1, 2], [2, 3], [3, 0]]]",
    "expectedOutput": "is_bipartite(4, [[0, 1], [1, 2], [2, 3], [3, 0]]) == true",
    "starterCode": "from collections import deque\n\ndef is_bipartite(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v); adj[v].append(u)\n    color = [0] * n\n    for s in range(n):\n        if color[s] != 0: continue\n        color[s] = 1\n        q = deque([s])\n        while q:\n            u = q.popleft()\n            for v in adj[u]:\n                if color[v] == 0:\n                    color[v] = ___\n                    q.append(v)\n                elif color[v] == color[u]:\n                    return False\n    return True\n",
    "solutionCode": "from collections import deque\n\ndef is_bipartite(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v); adj[v].append(u)\n    color = [0] * n\n    for s in range(n):\n        if color[s] != 0: continue\n        color[s] = 1\n        q = deque([s])\n        while q:\n            u = q.popleft()\n            for v in adj[u]:\n                if color[v] == 0:\n                    color[v] = -color[u]\n                    q.append(v)\n                elif color[v] == color[u]:\n                    return False\n    return True",
    "grading": {
      "mode": "function",
      "functionName": "is_bipartite",
      "testCases": [
        {
          "args": [
            4,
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
                2,
                3
              ],
              [
                3,
                0
              ]
            ]
          ],
          "expected": true,
          "description": "짝수 사이클 이분 가능"
        },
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
              ],
              [
                2,
                0
              ]
            ]
          ],
          "expected": false,
          "description": "삼각형 불가"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "인접 노드에는 현재 색의 반대 색(-color[u])을 칠합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "BFS · 2색 칠하기 핵심 포인트",
        "body": "BFS · 2색 칠하기 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "-color[u]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "-color[u]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "인접 노드에는 현재 색의 반대 색(-color[u])을 칠합니다.",
        "codeExample": "from collections import deque\n\ndef is_bipartite(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v); adj[v].append(u)\n    color = [0] * n\n    for s in range(n):\n        if color[s] != 0: continue\n        color[s] = 1\n        q = deque([s])\n        while q:\n            u = q.popleft()\n            for v in adj[u]:\n                if color[v] == 0:\n                    color[v] = -color[u]\n                    q.append(v)\n                elif color[v] == color[u]:\n                    return False\n    return True"
      }
    ],
    "sourceRef": "Python 고급 4C — BFS · 2색 칠하기",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 연결 요소(컴포넌트) 개수",
      "story": "이분 그래프 판별하기 (2-Coloring BFS)의 심화 변형 문제입니다.",
      "goal": "무방향 그래프의 연결 요소 개수를 반환하는 count_components(n, edges)를 작성하세요.",
      "providedData": "함수: count_components(...) · 입력 예시: [5, [[0, 1], [1, 2], [3, 4]]]",
      "expectedOutput": "count_components(5, [[0, 1], [1, 2], [3, 4]]) == 2",
      "starterCode": "def count_components(n, edges):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def count_components(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges: adj[u].append(v); adj[v].append(u)\n    vis, cnt = set(), 0\n    for i in range(n):\n        if i not in vis:\n            cnt += 1\n            st = [i]; vis.add(i)\n            while st:\n                u = st.pop()\n                for v in adj[u]:\n                    if v not in vis: vis.add(v); st.append(v)\n    return cnt",
      "grading": {
        "mode": "function",
        "functionName": "count_components",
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
            "description": "컴포넌트 2개"
          }
        ]
      }
    }
  },
  {
    "id": "4-15",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-graph",
    "sectionTitle": "2D 미로 BFS · 다익스트라 · 위상정렬",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 단어 사다리 최단 변환 (Word Ladder BFS)",
    "conceptTag": "문자열 그래프 BFS",
    "story": "한 번에 한 글자씩만 바꾸어 begin에서 end 단어로 도달하는 최단 단계 수를 구하세요.",
    "goal": "begin, end, 단어 리스트 words가 주어질 때 변환 단계 수(begin 포함, 불가 시 0)를 반환하는 word_ladder(begin, end, words)를 작성하세요.",
    "providedData": "함수 시그니처: word_ladder(...) · 입력 예시: [\"hit\", \"cog\", [\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\"]]",
    "expectedOutput": "word_ladder(\"hit\", \"cog\", [\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\"]) == 5",
    "starterCode": "from collections import deque\n\ndef word_ladder(begin, end, words):\n    wset = set(words)\n    if end not in wset: return 0\n    q = deque([(begin, 1)])\n    while q:\n        cur, step = q.popleft()\n        if cur == end: return step\n        for i in range(len(cur)):\n            for c in 'abcdefghijklmnopqrstuvwxyz':\n                nxt = cur[:i] + c + cur[i + 1:]\n                if nxt in wset:\n                    wset.remove(nxt)\n                    q.append(___)\n    return 0\n",
    "solutionCode": "from collections import deque\n\ndef word_ladder(begin, end, words):\n    wset = set(words)\n    if end not in wset: return 0\n    q = deque([(begin, 1)])\n    while q:\n        cur, step = q.popleft()\n        if cur == end: return step\n        for i in range(len(cur)):\n            for c in 'abcdefghijklmnopqrstuvwxyz':\n                nxt = cur[:i] + c + cur[i + 1:]\n                if nxt in wset:\n                    wset.remove(nxt)\n                    q.append((nxt, step + 1))\n    return 0",
    "grading": {
      "mode": "function",
      "functionName": "word_ladder",
      "testCases": [
        {
          "args": [
            "hit",
            "cog",
            [
              "hot",
              "dot",
              "dog",
              "lot",
              "log",
              "cog"
            ]
          ],
          "expected": 5,
          "description": "hit->hot->dot->dog->cog (5)"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "단어 집합에서 한 글자 다른 nxt를 찾으면 중복 방문 방지를 위해 remove 후 (nxt, step + 1)을 큐에 넣습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "문자열 그래프 BFS 핵심 포인트",
        "body": "문자열 그래프 BFS 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "(nxt, step + 1)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "(nxt, step + 1)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "단어 집합에서 한 글자 다른 nxt를 찾으면 중복 방문 방지를 위해 remove 후 (nxt, step + 1)을 큐에 넣습니다.",
        "codeExample": "from collections import deque\n\ndef word_ladder(begin, end, words):\n    wset = set(words)\n    if end not in wset: return 0\n    q = deque([(begin, 1)])\n    while q:\n        cur, step = q.popleft()\n        if cur == end: return step\n        for i in range(len(cur)):\n            for c in 'abcdefghijklmnopqrstuvwxyz':\n                nxt = cur[:i] + c + cur[i + 1:]\n                if nxt in wset:\n                    wset.remove(nxt)\n                    q.append((nxt, step + 1))\n    return 0"
      }
    ],
    "sourceRef": "Python 고급 4C — 문자열 그래프 BFS",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 한 글자 차이 이웃 단어 목록",
      "story": "[보스] 단어 사다리 최단 변환 (Word Ladder BFS)의 심화 변형 문제입니다.",
      "goal": "word와 정확히 1글자만 다른 단어를 words에서 오름차순 반환하는 one_diff_words(word, words)를 작성하세요.",
      "providedData": "함수: one_diff_words(...) · 입력 예시: [\"hot\", [\"dot\", \"dog\", \"lot\", \"hot\"]]",
      "expectedOutput": "one_diff_words(\"hot\", [\"dot\", \"dog\", \"lot\", \"hot\"]) == [\"dot\", \"lot\"]",
      "starterCode": "def one_diff_words(word, words):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def one_diff_words(word, words):\n    return sorted([w for w in words if len(w) == len(word) and sum(a != b for a, b in zip(w, word)) == 1])",
      "grading": {
        "mode": "function",
        "functionName": "one_diff_words",
        "testCases": [
          {
            "args": [
              "hot",
              [
                "dot",
                "dog",
                "lot",
                "hot"
              ]
            ],
            "expected": [
              "dot",
              "lot"
            ],
            "description": "dot, lot"
          }
        ]
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "4C 수호 보스",
      "title": "Python 4C 구간 보스",
      "maxHp": 220,
      "introLine": "문자열 그래프 BFS 실력을 증명해 보아라!",
      "defeatLine": "훌륭하다! 고급 관문을 완벽히 돌파했구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "4-16",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-bt",
    "sectionTitle": "백트래킹 (조합 · 순열 · 부분집합)",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "백트래킹 조합 생성 (nCk)",
    "conceptTag": "백트래킹 · 조합",
    "story": "리스트에서 k개를 뽑는 모든 조합을 사전순으로 생성합니다.",
    "goal": "items에서 k개를 고르는 모든 조합 리스트를 반환하는 get_combinations(items, k)를 작성하세요.",
    "providedData": "함수 시그니처: get_combinations(...) · 입력 예시: [[1, 2, 3], 2]",
    "expectedOutput": "get_combinations([1, 2, 3], 2) == [[1, 2], [1, 3], [2, 3]]",
    "starterCode": "def get_combinations(items, k):\n    res = []\n    def bt(start, path):\n        if len(path) == k:\n            res.append(path[:]); return\n        for i in range(start, len(items)):\n            path.append(items[i])\n            bt(___, path)\n            path.pop()\n    bt(0, [])\n    return res\n",
    "solutionCode": "def get_combinations(items, k):\n    res = []\n    def bt(start, path):\n        if len(path) == k:\n            res.append(path[:]); return\n        for i in range(start, len(items)):\n            path.append(items[i])\n            bt(i + 1, path)\n            path.pop()\n    bt(0, [])\n    return res",
    "grading": {
      "mode": "function",
      "functionName": "get_combinations",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3
            ],
            2
          ],
          "expected": [
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              2,
              3
            ]
          ],
          "description": "3C2 = 3개"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "다음 탐색은 i + 1부터 시작해 중복을 피합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "백트래킹 · 조합 핵심 포인트",
        "body": "백트래킹 · 조합 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "bt(i + 1, path)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "bt(i + 1, path)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "다음 탐색은 i + 1부터 시작해 중복을 피합니다.",
        "codeExample": "def get_combinations(items, k):\n    res = []\n    def bt(start, path):\n        if len(path) == k:\n            res.append(path[:]); return\n        for i in range(start, len(items)):\n            path.append(items[i])\n            bt(i + 1, path)\n            path.pop()\n    bt(0, [])\n    return res"
      }
    ],
    "sourceRef": "Python 고급 4D — 백트래킹 · 조합",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 모든 부분집합 개수 2^n 생성",
      "story": "백트래킹 조합 생성 (nCk)의 심화 변형 문제입니다.",
      "goal": "items의 모든 부분집합 리스트를 반환하는 all_subsets(items)를 작성하세요.",
      "providedData": "함수: all_subsets(...) · 입력 예시: [[1, 2]]",
      "expectedOutput": "all_subsets([1, 2]) == [[], [1], [2], [1, 2]]",
      "starterCode": "def all_subsets(items):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def all_subsets(items):\n    res = [[]]\n    for x in items:\n        res += [s + [x] for s in res]\n    return res",
      "grading": {
        "mode": "function",
        "functionName": "all_subsets",
        "testCases": [
          {
            "args": [
              [
                1,
                2
              ]
            ],
            "expected": [
              [],
              [
                1
              ],
              [
                2
              ],
              [
                1,
                2
              ]
            ],
            "description": "4개 부분집합"
          }
        ]
      }
    }
  },
  {
    "id": "4-17",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-bt",
    "sectionTitle": "백트래킹 (조합 · 순열 · 부분집합)",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "백트래킹 순열 생성 (Permutations)",
    "conceptTag": "백트래킹 · used 배열",
    "story": "서로 다른 원소들을 순서 있게 나열하는 모든 순열을 생성합니다.",
    "goal": "리스트 nums의 모든 순열을 2차원 리스트로 반환하는 get_permutations(nums)를 작성하세요.",
    "providedData": "함수 시그니처: get_permutations(...) · 입력 예시: [[1, 2, 3]]",
    "expectedOutput": "get_permutations([1, 2, 3]) == [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]",
    "starterCode": "def get_permutations(nums):\n    res = []\n    used = [False] * len(nums)\n    def bt(path):\n        if len(path) == len(nums):\n            res.append(path[:]); return\n        for i in range(len(nums)):\n            if not used[i]:\n                used[i] = True\n                path.append(nums[i])\n                bt(path)\n                path.pop()\n                used[i] = ___\n    bt([])\n    return res\n",
    "solutionCode": "def get_permutations(nums):\n    res = []\n    used = [False] * len(nums)\n    def bt(path):\n        if len(path) == len(nums):\n            res.append(path[:]); return\n        for i in range(len(nums)):\n            if not used[i]:\n                used[i] = True\n                path.append(nums[i])\n                bt(path)\n                path.pop()\n                used[i] = False\n    bt([])\n    return res",
    "grading": {
      "mode": "function",
      "functionName": "get_permutations",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3
            ]
          ],
          "expected": [
            [
              1,
              2,
              3
            ],
            [
              1,
              3,
              2
            ],
            [
              2,
              1,
              3
            ],
            [
              2,
              3,
              1
            ],
            [
              3,
              1,
              2
            ],
            [
              3,
              2,
              1
            ]
          ],
          "description": "3! = 6개"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "재귀 호출이 끝난 뒤 used[i] = False로 원상 복구해야 다른 분기에서 재사용할 수 있습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "백트래킹 · used 배열 핵심 포인트",
        "body": "백트래킹 · used 배열 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "used[i] = False"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "used[i] = False"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "재귀 호출이 끝난 뒤 used[i] = False로 원상 복구해야 다른 분기에서 재사용할 수 있습니다.",
        "codeExample": "def get_permutations(nums):\n    res = []\n    used = [False] * len(nums)\n    def bt(path):\n        if len(path) == len(nums):\n            res.append(path[:]); return\n        for i in range(len(nums)):\n            if not used[i]:\n                used[i] = True\n                path.append(nums[i])\n                bt(path)\n                path.pop()\n                used[i] = False\n    bt([])\n    return res"
      }
    ],
    "sourceRef": "Python 고급 4D — 백트래킹 · used 배열",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 중복 허용 k자리 비밀번호 개수",
      "story": "백트래킹 순열 생성 (Permutations)의 심화 변형 문제입니다.",
      "goal": "길이 k이고 문자 집합 chars로 만든 모든 문자열 리스트를 반환하는 gen_codes(chars, k)를 작성하세요.",
      "providedData": "함수: gen_codes(...) · 입력 예시: [\"ab\", 2]",
      "expectedOutput": "gen_codes(\"ab\", 2) == [\"aa\", \"ab\", \"ba\", \"bb\"]",
      "starterCode": "def gen_codes(chars, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def gen_codes(chars, k):\n    res = []\n    def bt(p):\n        if len(p) == k: res.append(p); return\n        for ch in chars: bt(p + ch)\n    bt('')\n    return res",
      "grading": {
        "mode": "function",
        "functionName": "gen_codes",
        "testCases": [
          {
            "args": [
              "ab",
              2
            ],
            "expected": [
              "aa",
              "ab",
              "ba",
              "bb"
            ],
            "description": "4가지"
          }
        ]
      }
    }
  },
  {
    "id": "4-18",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-bt",
    "sectionTitle": "백트래킹 (조합 · 순열 · 부분집합)",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "합이 target인 조합 모두 찾기 (Combination Sum)",
    "conceptTag": "백트래킹 · 가지치기",
    "story": "중복 선택 가능한 양의 정수 후보들에서 합이 정확히 target이 되는 모든 조합을 찾습니다.",
    "goal": "오름차순 정수 리스트 cands와 target에 대해 합이 target인 모든 오름차순 조합을 반환하는 comb_sum(cands, target)을 작성하세요.",
    "providedData": "함수 시그니처: comb_sum(...) · 입력 예시: [[2, 3, 6, 7], 7]",
    "expectedOutput": "comb_sum([2, 3, 6, 7], 7) == [[2, 2, 3], [7]]",
    "starterCode": "def comb_sum(cands, target):\n    res = []\n    def bt(start, rem, path):\n        if rem == 0:\n            res.append(path[:]); return\n        for i in range(start, len(cands)):\n            if cands[i] > rem: break\n            path.append(cands[i])\n            bt(i, ___, path)\n            path.pop()\n    bt(0, target, [])\n    return res\n",
    "solutionCode": "def comb_sum(cands, target):\n    res = []\n    def bt(start, rem, path):\n        if rem == 0:\n            res.append(path[:]); return\n        for i in range(start, len(cands)):\n            if cands[i] > rem: break\n            path.append(cands[i])\n            bt(i, rem - cands[i], path)\n            path.pop()\n    bt(0, target, [])\n    return res",
    "grading": {
      "mode": "function",
      "functionName": "comb_sum",
      "testCases": [
        {
          "args": [
            [
              2,
              3,
              6,
              7
            ],
            7
          ],
          "expected": [
            [
              2,
              2,
              3
            ],
            [
              7
            ]
          ],
          "description": "합 7 조합 2개"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "남은 목표 rem에서 현재 선택한 cands[i]를 뺀 rem - cands[i]를 넘깁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "백트래킹 · 가지치기 핵심 포인트",
        "body": "백트래킹 · 가지치기 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "rem - cands[i]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "rem - cands[i]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "남은 목표 rem에서 현재 선택한 cands[i]를 뺀 rem - cands[i]를 넘깁니다.",
        "codeExample": "def comb_sum(cands, target):\n    res = []\n    def bt(start, rem, path):\n        if rem == 0:\n            res.append(path[:]); return\n        for i in range(start, len(cands)):\n            if cands[i] > rem: break\n            path.append(cands[i])\n            bt(i, rem - cands[i], path)\n            path.pop()\n    bt(0, target, [])\n    return res"
      }
    ],
    "sourceRef": "Python 고급 4D — 백트래킹 · 가지치기",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 부분집합 합 개수(중복 불가)",
      "story": "합이 target인 조합 모두 찾기 (Combination Sum)의 심화 변형 문제입니다.",
      "goal": "nums에서 합이 target인 부분집합 개수를 반환하는 count_subsum(nums, target)을 작성하세요.",
      "providedData": "함수: count_subsum(...) · 입력 예시: [[1, 2, 3, 4], 5]",
      "expectedOutput": "count_subsum([1, 2, 3, 4], 5) == 2",
      "starterCode": "def count_subsum(nums, target):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def count_subsum(nums, target):\n    def dfs(i, s):\n        if s == target: return 1\n        if i == len(nums) or s > target: return 0\n        return dfs(i+1, s+nums[i]) + dfs(i+1, s)\n    return dfs(0, 0)",
      "grading": {
        "mode": "function",
        "functionName": "count_subsum",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                3,
                4
              ],
              5
            ],
            "expected": 2,
            "description": "[1,4], [2,3] -> 2"
          }
        ]
      }
    }
  },
  {
    "id": "4-19",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-bt",
    "sectionTitle": "백트래킹 (조합 · 순열 · 부분집합)",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "올바른 괄호 n쌍 모두 생성하기",
    "conceptTag": "백트래킹 · 균형 조건",
    "story": "열고 닫는 괄호 n쌍으로 만들 수 있는 모든 올바른 괄호 문자열을 생성합니다.",
    "goal": "정수 n에 대해 올바른 괄호 문자열 전체 리스트(사전순)를 반환하는 gen_parens(n)를 작성하세요.",
    "providedData": "함수 시그니처: gen_parens(...) · 입력 예시: [2]",
    "expectedOutput": "gen_parens(2) == [\"(())\", \"()()\"]",
    "starterCode": "def gen_parens(n):\n    res = []\n    def bt(cur, opened, closed):\n        if len(cur) == 2 * n:\n            res.append(cur); return\n        if opened < n:\n            bt(cur + '(', opened + 1, closed)\n        if ___:\n            bt(cur + ')', opened, closed + 1)\n    bt('', 0, 0)\n    return res\n",
    "solutionCode": "def gen_parens(n):\n    res = []\n    def bt(cur, opened, closed):\n        if len(cur) == 2 * n:\n            res.append(cur); return\n        if opened < n:\n            bt(cur + '(', opened + 1, closed)\n        if closed < opened:\n            bt(cur + ')', opened, closed + 1)\n    bt('', 0, 0)\n    return res",
    "grading": {
      "mode": "function",
      "functionName": "gen_parens",
      "testCases": [
        {
          "args": [
            2
          ],
          "expected": [
            "(())",
            "()()"
          ],
          "description": "n=2 -> 2개"
        },
        {
          "args": [
            3
          ],
          "expected": [
            "((()))",
            "(()())",
            "(())()",
            "()(())",
            "()()()"
          ],
          "description": "n=3 -> 5개"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "닫는 괄호는 지금까지 연 괄호 수보다 적을 때(closed < opened)만 붙일 수 있습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "백트래킹 · 균형 조건 핵심 포인트",
        "body": "백트래킹 · 균형 조건 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "closed < opened"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "closed < opened"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "닫는 괄호는 지금까지 연 괄호 수보다 적을 때(closed < opened)만 붙일 수 있습니다.",
        "codeExample": "def gen_parens(n):\n    res = []\n    def bt(cur, opened, closed):\n        if len(cur) == 2 * n:\n            res.append(cur); return\n        if opened < n:\n            bt(cur + '(', opened + 1, closed)\n        if closed < opened:\n            bt(cur + ')', opened, closed + 1)\n    bt('', 0, 0)\n    return res"
      }
    ],
    "sourceRef": "Python 고급 4D — 백트래킹 · 균형 조건",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 카탈란 수(괄호 쌍 개수만 반환)",
      "story": "올바른 괄호 n쌍 모두 생성하기의 심화 변형 문제입니다.",
      "goal": "n쌍 괄호의 유효 조합 개수만 정수로 반환하는 count_parens(n)를 작성하세요.",
      "providedData": "함수: count_parens(...) · 입력 예시: [3]",
      "expectedOutput": "count_parens(3) == 5",
      "starterCode": "def count_parens(n):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def count_parens(n):\n    dp = [0] * (n + 1)\n    dp[0] = 1\n    for i in range(1, n + 1):\n        for j in range(i): dp[i] += dp[j] * dp[i - 1 - j]\n    return dp[n]",
      "grading": {
        "mode": "function",
        "functionName": "count_parens",
        "testCases": [
          {
            "args": [
              3
            ],
            "expected": 5,
            "description": "C3 = 5"
          },
          {
            "args": [
              4
            ],
            "expected": 14,
            "description": "C4 = 14"
          }
        ]
      }
    }
  },
  {
    "id": "4-20",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-bt",
    "sectionTitle": "백트래킹 (조합 · 순열 · 부분집합)",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] N-Queen 체스판 배치 경우의 수",
    "conceptTag": "백트래킹 · 대각선 집합",
    "story": "n×n 체스판에 n명의 퀸을 서로 공격하지 않게 놓는 모든 방법의 수를 구해 4D 보스를 격파하세요.",
    "goal": "정수 n에 대해 N-Queen 해답의 총 개수를 반환하는 n_queens(n)를 작성하세요.",
    "providedData": "함수 시그니처: n_queens(...) · 입력 예시: [4]",
    "expectedOutput": "n_queens(4) == 2",
    "starterCode": "def n_queens(n):\n    cols, d1, d2 = set(), set(), set()\n    def bt(r):\n        if r == n: return 1\n        total = 0\n        for c in range(n):\n            if c in cols or (r - c) in d1 or (r + c) in d2:\n                continue\n            cols.add(c); d1.add(r - c); d2.add(r + c)\n            total += bt(___)\n            cols.remove(c); d1.remove(r - c); d2.remove(r + c)\n        return total\n    return bt(0)\n",
    "solutionCode": "def n_queens(n):\n    cols, d1, d2 = set(), set(), set()\n    def bt(r):\n        if r == n: return 1\n        total = 0\n        for c in range(n):\n            if c in cols or (r - c) in d1 or (r + c) in d2:\n                continue\n            cols.add(c); d1.add(r - c); d2.add(r + c)\n            total += bt(r + 1)\n            cols.remove(c); d1.remove(r - c); d2.remove(r + c)\n        return total\n    return bt(0)",
    "grading": {
      "mode": "function",
      "functionName": "n_queens",
      "testCases": [
        {
          "args": [
            4
          ],
          "expected": 2,
          "description": "4-Queen = 2가지"
        },
        {
          "args": [
            5
          ],
          "expected": 10,
          "description": "5-Queen = 10가지"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "같은 대각선은 (r - c)와 (r + c)가 같다는 성질을 집합으로 O(1) 검사하고 다음 행 r + 1로 내려갑니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "백트래킹 · 대각선 집합 핵심 포인트",
        "body": "백트래킹 · 대각선 집합 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "bt(r + 1)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "bt(r + 1)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "같은 대각선은 (r - c)와 (r + c)가 같다는 성질을 집합으로 O(1) 검사하고 다음 행 r + 1로 내려갑니다.",
        "codeExample": "def n_queens(n):\n    cols, d1, d2 = set(), set(), set()\n    def bt(r):\n        if r == n: return 1\n        total = 0\n        for c in range(n):\n            if c in cols or (r - c) in d1 or (r + c) in d2:\n                continue\n            cols.add(c); d1.add(r - c); d2.add(r + c)\n            total += bt(r + 1)\n            cols.remove(c); d1.remove(r - c); d2.remove(r + c)\n        return total\n    return bt(0)"
      }
    ],
    "sourceRef": "Python 고급 4D — 백트래킹 · 대각선 집합",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 2D 보드 단어 찾기(Word Search)",
      "story": "[보스] N-Queen 체스판 배치 경우의 수의 심화 변형 문제입니다.",
      "goal": "격자에서 상하좌우 인접 칸으로 word를 만들 수 있으면 True를 반환하는 exist_word(board, word)를 작성하세요.",
      "providedData": "함수: exist_word(...) · 입력 예시: [[[\"A\", \"B\"], [\"C\", \"D\"]], \"ABDC\"]",
      "expectedOutput": "exist_word([[\"A\", \"B\"], [\"C\", \"D\"]], \"ABDC\") == true",
      "starterCode": "def exist_word(board, word):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def exist_word(board, word):\n    r, c = len(board), len(board[0])\n    def dfs(i, j, k, vis):\n        if k == len(word): return True\n        if not (0 <= i < r and 0 <= j < c) or (i, j) in vis or board[i][j] != word[k]: return False\n        vis.add((i, j))\n        ok = any(dfs(i+di, j+dj, k+1, vis) for di, dj in ((-1,0),(1,0),(0,-1),(0,1)))\n        vis.remove((i, j))\n        return ok\n    return any(dfs(i, j, 0, set()) for i in range(r) for j in range(c))",
      "grading": {
        "mode": "function",
        "functionName": "exist_word",
        "testCases": [
          {
            "args": [
              [
                [
                  "A",
                  "B"
                ],
                [
                  "C",
                  "D"
                ]
              ],
              "ABDC"
            ],
            "expected": true,
            "description": "경로 존재"
          }
        ]
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "4D 수호 보스",
      "title": "Python 4D 구간 보스",
      "maxHp": 220,
      "introLine": "백트래킹 · 대각선 집합 실력을 증명해 보아라!",
      "defeatLine": "훌륭하다! 고급 관문을 완벽히 돌파했구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "4-21",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-str",
    "sectionTitle": "고급 문자열 · 정규표현식(re)",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "명명 그룹 (?P<...>) 서버 로그 파서 및 레벨별 집계",
    "conceptTag": "re.compile · 명명 그룹(?P<...>)",
    "story": "서버 로그 문자열에서 명명 캡처 그룹(?P<...>)으로 날짜·레벨·서비스·메시지를 구조화 파싱하고 유효 로그만 레벨별로 집계합니다.",
    "goal": "로그 문자열 리스트 logs에서 '[YYYY-MM-DD] [INFO|WARN|ERROR] service: message' 형식에 일치하는 줄만 파싱해 레벨별 발생 횟수 딕셔너리를 반환하는 parse_log_summary(logs)를 작성하세요.",
    "providedData": "함수 시그니처: parse_log_summary(...) · 입력 예시: [[\"[2026-12-03] [ERROR] auth: timeout\", \"[2026-12-03] [INFO] db: ok\", \"broken line\", \"[2026-12-03] [ERROR] pay: fail\"]]",
    "expectedOutput": "parse_log_summary([\"[2026-12-03] [ERROR] auth: timeout\", \"[2026-12-03] [INFO] db: ok\", \"broken line\", \"[2026-12-03] [ERROR] pay: fail\"]) == {\"ERROR\": 2, \"INFO\": 1}",
    "starterCode": "import re\n\ndef parse_log_summary(logs):\n    pat = re.compile(r'^\\[(?P<date>\\d{4}-\\d{2}-\\d{2})\\] \\[(?P<level>INFO|WARN|ERROR)\\] (?P<svc>[a-z]+): (?P<msg>.+)$')\n    counts = {}\n    for line in logs:\n        m = pat.match(line)\n        if m:\n            lv = m.group(___)\n            counts[lv] = counts.get(lv, 0) + 1\n    return counts\n",
    "solutionCode": "import re\n\ndef parse_log_summary(logs):\n    pat = re.compile(r'^\\[(?P<date>\\d{4}-\\d{2}-\\d{2})\\] \\[(?P<level>INFO|WARN|ERROR)\\] (?P<svc>[a-z]+): (?P<msg>.+)$')\n    counts = {}\n    for line in logs:\n        m = pat.match(line)\n        if m:\n            lv = m.group('level')\n            counts[lv] = counts.get(lv, 0) + 1\n    return counts",
    "grading": {
      "mode": "function",
      "functionName": "parse_log_summary",
      "testCases": [
        {
          "args": [
            [
              "[2026-12-03] [ERROR] auth: timeout",
              "[2026-12-03] [INFO] db: ok",
              "broken line",
              "[2026-12-03] [ERROR] pay: fail"
            ]
          ],
          "expected": {
            "ERROR": 2,
            "INFO": 1
          },
          "description": "유효 로그 3건 레벨별 집계"
        },
        {
          "args": [
            [
              "bad",
              "[2026-12-03] [DEBUG] app: hi"
            ]
          ],
          "expected": {},
          "description": "미지원 레벨 무시"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "명명 그룹 (?P<level>...)으로 추출한 값은 m.group('level')로 가독성 높게 꺼낼 수 있습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "re.compile · 명명 그룹(?P<...>) 핵심 포인트",
        "body": "re.compile · 명명 그룹(?P<...>) 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "'level'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "'level'"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "명명 그룹 (?P<level>...)으로 추출한 값은 m.group('level')로 가독성 높게 꺼낼 수 있습니다.",
        "codeExample": "import re\n\ndef parse_log_summary(logs):\n    pat = re.compile(r'^\\[(?P<date>\\d{4}-\\d{2}-\\d{2})\\] \\[(?P<level>INFO|WARN|ERROR)\\] (?P<svc>[a-z]+): (?P<msg>.+)$')\n    counts = {}\n    for line in logs:\n        m = pat.match(line)\n        if m:\n            lv = m.group('level')\n            counts[lv] = counts.get(lv, 0) + 1\n    return counts"
      }
    ],
    "sourceRef": "Python 고급 4E — re.compile · 명명 그룹(?P<...>)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: ERROR 로그의 서비스별 횟수 집계",
      "story": "명명 그룹 (?P<...>) 서버 로그 파서 및 레벨별 집계의 심화 변형 문제입니다.",
      "goal": "명명 그룹 정규표현식으로 ERROR 레벨 로그만 필터링해 서비스(svc)별 오류 횟수 딕셔너리를 반환하는 count_service_errors(logs)를 작성하세요.",
      "providedData": "함수: count_service_errors(...) · 입력 예시: [[\"[2026-12-03] [ERROR] auth: timeout\", \"[2026-12-03] [WARN] auth: slow\", \"[2026-12-03] [ERROR] auth: deny\", \"[2026-12-03] [ERROR] db: lock\"]]",
      "expectedOutput": "count_service_errors([\"[2026-12-03] [ERROR] auth: timeout\", \"[2026-12-03] [WARN] auth: slow\", \"[2026-12-03] [ERROR] auth: deny\", \"[2026-12-03] [ERROR] db: lock\"]) == {\"auth\": 2, \"db\": 1}",
      "starterCode": "import re\n\ndef count_service_errors(logs):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import re\n\ndef count_service_errors(logs):\n    pat = re.compile(r'^\\[(?P<date>\\d{4}-\\d{2}-\\d{2})\\] \\[(?P<level>INFO|WARN|ERROR)\\] (?P<svc>[a-z]+): (?P<msg>.+)$')\n    out = {}\n    for line in logs:\n        m = pat.match(line)\n        if m and m.group('level') == 'ERROR':\n            svc = m.group('svc')\n            out[svc] = out.get(svc, 0) + 1\n    return out",
      "grading": {
        "mode": "function",
        "functionName": "count_service_errors",
        "testCases": [
          {
            "args": [
              [
                "[2026-12-03] [ERROR] auth: timeout",
                "[2026-12-03] [WARN] auth: slow",
                "[2026-12-03] [ERROR] auth: deny",
                "[2026-12-03] [ERROR] db: lock"
              ]
            ],
            "expected": {
              "auth": 2,
              "db": 1
            },
            "description": "ERROR 서비스별 집계"
          }
        ]
      }
    }
  },
  {
    "id": "4-22",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-str",
    "sectionTitle": "고급 문자열 · 정규표현식(re)",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "다중 전방탐색 (?=...) 보안 비밀번호 정책 검증기",
    "conceptTag": "정규표현식 전방탐색(Lookahead)",
    "story": "길이와 대문자·소문자·숫자·특수문자·공백 금지 조건을 단일 정규표현식의 다중 전방탐색(?=...)으로 동시에 검증합니다.",
    "goal": "문자열 pw가 공백 없이 8~20자이며 대문자·소문자·숫자·특수문자(!@#$%^&*)를 각각 1개 이상 포함하면 True, 아니면 False를 반환하는 is_strong_password(pw)를 작성하세요.",
    "providedData": "함수 시그니처: is_strong_password(...) · 입력 예시: [\"PyRpg2026!\"]",
    "expectedOutput": "is_strong_password(\"PyRpg2026!\") == true",
    "starterCode": "import re\n\ndef is_strong_password(pw):\n    pat = r'^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*])___$'\n    return bool(re.fullmatch(pat, pw))\n",
    "solutionCode": "import re\n\ndef is_strong_password(pw):\n    pat = r'^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*])\\S{8,20}$'\n    return bool(re.fullmatch(pat, pw))",
    "grading": {
      "mode": "function",
      "functionName": "is_strong_password",
      "testCases": [
        {
          "args": [
            "PyRpg2026!"
          ],
          "expected": true,
          "description": "모든 조건 충족"
        },
        {
          "args": [
            "pyrpg2026!"
          ],
          "expected": false,
          "description": "대문자 누락"
        },
        {
          "args": [
            "PyRpg 2026!"
          ],
          "expected": false,
          "description": "공백 포함 불가"
        },
        {
          "args": [
            "Py1!"
          ],
          "expected": false,
          "description": "8자 미만"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "다중 긍정 전방탐색(?=...)으로 각 문자군 존재를 확인한 뒤 \\S{8,20}로 공백 금지와 길이(8~20)를 동시에 검증합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "정규표현식 전방탐색(Lookahead) 핵심 포인트",
        "body": "정규표현식 전방탐색(Lookahead) 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "\\S{8,20}"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "\\S{8,20}"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "다중 긍정 전방탐색(?=...)으로 각 문자군 존재를 확인한 뒤 \\S{8,20}로 공백 금지와 길이(8~20)를 동시에 검증합니다.",
        "codeExample": "import re\n\ndef is_strong_password(pw):\n    pat = r'^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*])\\S{8,20}$'\n    return bool(re.fullmatch(pat, pw))"
      }
    ],
    "sourceRef": "Python 고급 4E — 정규표현식 전방탐색(Lookahead)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 전화번호 중간 4자리 정규식 마스킹",
      "story": "다중 전방탐색 (?=...) 보안 비밀번호 정책 검증기의 심화 변형 문제입니다.",
      "goal": "re.sub 역참조(\\1, \\2)로 '010-1234-5678' 패턴의 가운데 4자리를 '****'로 마스킹하는 mask_phones(text)를 작성하세요.",
      "providedData": "함수: mask_phones(...) · 입력 예시: [\"연락처 010-1234-5678, 비상 010-9876-5432\"]",
      "expectedOutput": "mask_phones(\"연락처 010-1234-5678, 비상 010-9876-5432\") == \"연락처 010-****-5678, 비상 010-****-5432\"",
      "starterCode": "import re\n\ndef mask_phones(text):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import re\n\ndef mask_phones(text):\n    return re.sub(r'(\\b\\d{3}-)\\d{4}(-\\d{4}\\b)', r'\\1****\\2', text)",
      "grading": {
        "mode": "function",
        "functionName": "mask_phones",
        "testCases": [
          {
            "args": [
              "연락처 010-1234-5678, 비상 010-9876-5432"
            ],
            "expected": "연락처 010-****-5678, 비상 010-****-5432",
            "description": "전화번호 중간 마스킹"
          }
        ]
      }
    }
  },
  {
    "id": "4-23",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-str",
    "sectionTitle": "고급 문자열 · 정규표현식(re)",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "최장 팰린드롬 부분 문자열 찾기",
    "conceptTag": "중심 확장 알고리즘",
    "story": "문자열 안에서 가장 긴 회문(팰린드롬) 부분 문자열의 길이를 중심 확장법으로 구합니다.",
    "goal": "문자열 s에서 가장 긴 팰린드롬 부분 문자열의 길이를 반환하는 longest_pal_len(s)를 작성하세요.",
    "providedData": "함수 시그니처: longest_pal_len(...) · 입력 예시: [\"babad\"]",
    "expectedOutput": "longest_pal_len(\"babad\") == 3",
    "starterCode": "def longest_pal_len(s):\n    def expand(l, r):\n        while l >= 0 and r < len(s) and s[l] == s[r]:\n            l -= 1; r += 1\n        return r - l - 1\n    best = 0\n    for i in range(len(s)):\n        best = max(best, expand(i, i), ___)\n    return best\n",
    "solutionCode": "def longest_pal_len(s):\n    def expand(l, r):\n        while l >= 0 and r < len(s) and s[l] == s[r]:\n            l -= 1; r += 1\n        return r - l - 1\n    best = 0\n    for i in range(len(s)):\n        best = max(best, expand(i, i), expand(i, i + 1))\n    return best",
    "grading": {
      "mode": "function",
      "functionName": "longest_pal_len",
      "testCases": [
        {
          "args": [
            "babad"
          ],
          "expected": 3,
          "description": "bab/aba -> 3"
        },
        {
          "args": [
            "cbbd"
          ],
          "expected": 2,
          "description": "bb -> 2"
        },
        {
          "args": [
            "racecar"
          ],
          "expected": 7,
          "description": "전체 회문 7"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "홀수 길이 중심 expand(i, i)와 짝수 길이 중심 expand(i, i + 1)를 모두 확인합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "중심 확장 알고리즘 핵심 포인트",
        "body": "중심 확장 알고리즘 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "expand(i, i + 1)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "expand(i, i + 1)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "홀수 길이 중심 expand(i, i)와 짝수 길이 중심 expand(i, i + 1)를 모두 확인합니다.",
        "codeExample": "def longest_pal_len(s):\n    def expand(l, r):\n        while l >= 0 and r < len(s) and s[l] == s[r]:\n            l -= 1; r += 1\n        return r - l - 1\n    best = 0\n    for i in range(len(s)):\n        best = max(best, expand(i, i), expand(i, i + 1))\n    return best"
      }
    ],
    "sourceRef": "Python 고급 4E — 중심 확장 알고리즘",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 회문 부분 문자열 개수 세기",
      "story": "최장 팰린드롬 부분 문자열 찾기의 심화 변형 문제입니다.",
      "goal": "s 안의 모든 회문 부분 문자열 개수를 반환하는 count_pals(s)를 작성하세요.",
      "providedData": "함수: count_pals(...) · 입력 예시: [\"aaa\"]",
      "expectedOutput": "count_pals(\"aaa\") == 6",
      "starterCode": "def count_pals(s):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def count_pals(s):\n    cnt = 0\n    for i in range(len(s)):\n        for l, r in ((i, i), (i, i+1)):\n            while l >= 0 and r < len(s) and s[l] == s[r]:\n                cnt += 1; l -= 1; r += 1\n    return cnt",
      "grading": {
        "mode": "function",
        "functionName": "count_pals",
        "testCases": [
          {
            "args": [
              "aaa"
            ],
            "expected": 6,
            "description": "a,a,a,aa,aa,aaa -> 6"
          }
        ]
      }
    }
  },
  {
    "id": "4-24",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-str",
    "sectionTitle": "고급 문자열 · 정규표현식(re)",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "중첩 압축 문자열 디코더 (3[a2[c]])",
    "conceptTag": "스택 · 중첩 문자열 디코딩",
    "story": "\"3[a2[c]]\"처럼 중첩된 반복 암호를 스택으로 해독해 \"accaccacc\"로 복원합니다.",
    "goal": "k[encoded] 형식의 중첩 문자열 s를 해독해 반환하는 decode_str(s)를 작성하세요.",
    "providedData": "함수 시그니처: decode_str(...) · 입력 예시: [\"3[a2[c]]\"]",
    "expectedOutput": "decode_str(\"3[a2[c]]\") == \"accaccacc\"",
    "starterCode": "def decode_str(s):\n    stack = []\n    cur_str, cur_num = '', 0\n    for ch in s:\n        if ch.isdigit():\n            cur_num = cur_num * 10 + int(ch)\n        elif ch == '[':\n            stack.append((cur_str, cur_num))\n            cur_str, cur_num = '', 0\n        elif ch == ']':\n            prev_str, num = stack.pop()\n            cur_str = ___\n        else:\n            cur_str += ch\n    return cur_str\n",
    "solutionCode": "def decode_str(s):\n    stack = []\n    cur_str, cur_num = '', 0\n    for ch in s:\n        if ch.isdigit():\n            cur_num = cur_num * 10 + int(ch)\n        elif ch == '[':\n            stack.append((cur_str, cur_num))\n            cur_str, cur_num = '', 0\n        elif ch == ']':\n            prev_str, num = stack.pop()\n            cur_str = prev_str + cur_str * num\n        else:\n            cur_str += ch\n    return cur_str",
    "grading": {
      "mode": "function",
      "functionName": "decode_str",
      "testCases": [
        {
          "args": [
            "3[a2[c]]"
          ],
          "expected": "accaccacc",
          "description": "중첩 디코딩"
        },
        {
          "args": [
            "2[ab]3[c]"
          ],
          "expected": "ababccc",
          "description": "연속 디코딩"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "']'를 만나면 직전 문자열 prev_str 뒤에 현재 문자열 cur_str을 num번 곱해 이어 붙입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "스택 · 중첩 문자열 디코딩 핵심 포인트",
        "body": "스택 · 중첩 문자열 디코딩 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "prev_str + cur_str * num"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "prev_str + cur_str * num"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "']'를 만나면 직전 문자열 prev_str 뒤에 현재 문자열 cur_str을 num번 곱해 이어 붙입니다.",
        "codeExample": "def decode_str(s):\n    stack = []\n    cur_str, cur_num = '', 0\n    for ch in s:\n        if ch.isdigit():\n            cur_num = cur_num * 10 + int(ch)\n        elif ch == '[':\n            stack.append((cur_str, cur_num))\n            cur_str, cur_num = '', 0\n        elif ch == ']':\n            prev_str, num = stack.pop()\n            cur_str = prev_str + cur_str * num\n        else:\n            cur_str += ch\n    return cur_str"
      }
    ],
    "sourceRef": "Python 고급 4E — 스택 · 중첩 문자열 디코딩",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 가장 긴 공통 접두사(LCP)",
      "story": "중첩 압축 문자열 디코더 (3[a2[c]])의 심화 변형 문제입니다.",
      "goal": "문자열 리스트 strs의 가장 긴 공통 접두사를 반환하는 longest_prefix(strs)를 작성하세요.",
      "providedData": "함수: longest_prefix(...) · 입력 예시: [[\"flower\", \"flow\", \"flight\"]]",
      "expectedOutput": "longest_prefix([\"flower\", \"flow\", \"flight\"]) == \"fl\"",
      "starterCode": "def longest_prefix(strs):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def longest_prefix(strs):\n    if not strs: return ''\n    pre = strs[0]\n    for s in strs[1:]:\n        while not s.startswith(pre): pre = pre[:-1]\n    return pre",
      "grading": {
        "mode": "function",
        "functionName": "longest_prefix",
        "testCases": [
          {
            "args": [
              [
                "flower",
                "flow",
                "flight"
              ]
            ],
            "expected": "fl",
            "description": "공통 접두사 fl"
          }
        ]
      }
    }
  },
  {
    "id": "4-25",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-str",
    "sectionTitle": "고급 문자열 · 정규표현식(re)",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 로그 라인 구조화 파서 (Regex Named Group)",
    "conceptTag": "re.match · 그룹 파싱 종합",
    "story": "정규표현식 그룹으로 \"[2026-12-03] [ERROR] user=aria ms=42\" 로그를 딕셔너리로 구조화하세요.",
    "goal": "위 형식 로그를 받아 {'date': ..., 'level': ..., 'user': ..., 'ms': int} 딕셔너리(불일치 시 {})를 반환하는 parse_sys_log(line)을 작성하세요.",
    "providedData": "함수 시그니처: parse_sys_log(...) · 입력 예시: [\"[2026-12-03] [ERROR] user=aria ms=42\"]",
    "expectedOutput": "parse_sys_log(\"[2026-12-03] [ERROR] user=aria ms=42\") == {\"date\": \"2026-12-03\", \"level\": \"ERROR\", \"user\": \"aria\", \"ms\": 42}",
    "starterCode": "import re\n\ndef parse_sys_log(line):\n    m = re.match(r'^\\[(\\d{4}-\\d{2}-\\d{2})\\]\\s+\\[([A-Z]+)\\]\\s+user=(\\w+)\\s+ms=(\\d+)$', line.strip())\n    if not m:\n        return {}\n    return {'date': m.group(1), 'level': m.group(2), 'user': m.group(3), 'ms': ___}\n",
    "solutionCode": "import re\n\ndef parse_sys_log(line):\n    m = re.match(r'^\\[(\\d{4}-\\d{2}-\\d{2})\\]\\s+\\[([A-Z]+)\\]\\s+user=(\\w+)\\s+ms=(\\d+)$', line.strip())\n    if not m:\n        return {}\n    return {'date': m.group(1), 'level': m.group(2), 'user': m.group(3), 'ms': int(m.group(4))}",
    "grading": {
      "mode": "function",
      "functionName": "parse_sys_log",
      "testCases": [
        {
          "args": [
            "[2026-12-03] [ERROR] user=aria ms=42"
          ],
          "expected": {
            "date": "2026-12-03",
            "level": "ERROR",
            "user": "aria",
            "ms": 42
          },
          "description": "정상 파싱"
        },
        {
          "args": [
            "invalid log"
          ],
          "expected": {},
          "description": "불일치 시 빈 dict"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "정규표현식 4번째 괄호 그룹 m.group(4)를 int()로 변환해 넣습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "re.match · 그룹 파싱 종합 핵심 포인트",
        "body": "re.match · 그룹 파싱 종합 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "int(m.group(4))"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "int(m.group(4))"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "정규표현식 4번째 괄호 그룹 m.group(4)를 int()로 변환해 넣습니다.",
        "codeExample": "import re\n\ndef parse_sys_log(line):\n    m = re.match(r'^\\[(\\d{4}-\\d{2}-\\d{2})\\]\\s+\\[([A-Z]+)\\]\\s+user=(\\w+)\\s+ms=(\\d+)$', line.strip())\n    if not m:\n        return {}\n    return {'date': m.group(1), 'level': m.group(2), 'user': m.group(3), 'ms': int(m.group(4))}"
      }
    ],
    "sourceRef": "Python 고급 4E — re.match · 그룹 파싱 종합",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 카멜케이스 -> 스네이크케이스 변환",
      "story": "[보스] 로그 라인 구조화 파서 (Regex Named Group)의 심화 변형 문제입니다.",
      "goal": "re.sub로 camelCase를 snake_case로 바꾸는 to_snake(name)을 작성하세요.",
      "providedData": "함수: to_snake(...) · 입력 예시: [\"userProfileName\"]",
      "expectedOutput": "to_snake(\"userProfileName\") == \"user_profile_name\"",
      "starterCode": "import re\n\ndef to_snake(name):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import re\n\ndef to_snake(name):\n    return re.sub(r'([A-Z])', r'_\\1', name).lower().lstrip('_')",
      "grading": {
        "mode": "function",
        "functionName": "to_snake",
        "testCases": [
          {
            "args": [
              "userProfileName"
            ],
            "expected": "user_profile_name",
            "description": "스네이크 변환"
          }
        ]
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "4E 수호 보스",
      "title": "Python 4E 구간 보스",
      "maxHp": 220,
      "introLine": "re.match · 그룹 파싱 종합 실력을 증명해 보아라!",
      "defeatLine": "훌륭하다! 고급 관문을 완벽히 돌파했구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "4-26",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-bs",
    "sectionTitle": "파라메트릭 서치 · 구간 병합",
    "orderInStage": 26,
    "type": "write",
    "bossTier": "none",
    "title": "나무 자르기 최대 절단 높이 (파라메트릭 서치)",
    "conceptTag": "이진 탐색 · 결정 문제",
    "story": "높이 H로 나무들을 잘라 최소 target만큼 목재를 얻을 수 있는 가장 높은 절단기 높이 H를 구합니다.",
    "goal": "나무 높이 리스트 trees와 필요 목재 target에 대해 조건을 만족하는 최대 정수 높이 H를 반환하는 max_cut_height(trees, target)을 작성하세요.",
    "providedData": "함수 시그니처: max_cut_height(...) · 입력 예시: [[20, 15, 10, 17], 7]",
    "expectedOutput": "max_cut_height([20, 15, 10, 17], 7) == 15",
    "starterCode": "def max_cut_height(trees, target):\n    lo, hi = 0, max(trees)\n    ans = 0\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        wood = sum(t - mid for t in trees if t > mid)\n        if wood >= target:\n            ans = mid\n            lo = ___\n        else:\n            hi = mid - 1\n    return ans\n",
    "solutionCode": "def max_cut_height(trees, target):\n    lo, hi = 0, max(trees)\n    ans = 0\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        wood = sum(t - mid for t in trees if t > mid)\n        if wood >= target:\n            ans = mid\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return ans",
    "grading": {
      "mode": "function",
      "functionName": "max_cut_height",
      "testCases": [
        {
          "args": [
            [
              20,
              15,
              10,
              17
            ],
            7
          ],
          "expected": 15,
          "description": "높이 15 -> 5+0+0+2 = 7"
        },
        {
          "args": [
            [
              4,
              42,
              40,
              26,
              46
            ],
            20
          ],
          "expected": 36,
          "description": "높이 36 -> 20"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "충분한 목재를 얻었으면 더 높은 절단 높이도 가능한지 오른쪽(lo = mid + 1)을 탐색합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "이진 탐색 · 결정 문제 핵심 포인트",
        "body": "이진 탐색 · 결정 문제 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "mid + 1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "mid + 1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "충분한 목재를 얻었으면 더 높은 절단 높이도 가능한지 오른쪽(lo = mid + 1)을 탐색합니다.",
        "codeExample": "def max_cut_height(trees, target):\n    lo, hi = 0, max(trees)\n    ans = 0\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        wood = sum(t - mid for t in trees if t > mid)\n        if wood >= target:\n            ans = mid\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return ans"
      }
    ],
    "sourceRef": "Python 고급 4F — 이진 탐색 · 결정 문제",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 바나나 먹기 최소 속도(Koko)",
      "story": "나무 자르기 최대 절단 높이 (파라메트릭 서치)의 심화 변형 문제입니다.",
      "goal": "h시간 안에 piles를 다 먹는 최소 시간당 속도 k를 반환하는 min_speed(piles, h)를 작성하세요.",
      "providedData": "함수: min_speed(...) · 입력 예시: [[3, 6, 7, 11], 8]",
      "expectedOutput": "min_speed([3, 6, 7, 11], 8) == 4",
      "starterCode": "def min_speed(piles, h):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def min_speed(piles, h):\n    lo, hi = 1, max(piles)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if sum((p + mid - 1) // mid for p in piles) <= h: hi = mid\n        else: lo = mid + 1\n    return lo",
      "grading": {
        "mode": "function",
        "functionName": "min_speed",
        "testCases": [
          {
            "args": [
              [
                3,
                6,
                7,
                11
              ],
              8
            ],
            "expected": 4,
            "description": "속도 4"
          }
        ]
      }
    }
  },
  {
    "id": "4-27",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-bs",
    "sectionTitle": "파라메트릭 서치 · 구간 병합",
    "orderInStage": 27,
    "type": "write",
    "bossTier": "none",
    "title": "겹치는 시간 구간 병합 (Merge Intervals)",
    "conceptTag": "구간 정렬 · 병합",
    "story": "예약된 시간 구간들이 겹치면 하나의 연속 구간으로 합쳐 정리합니다.",
    "goal": "[시작, 끝] 리스트 intervals의 겹치는 구간을 모두 병합한 정렬 리스트를 반환하는 merge_intervals(intervals)를 작성하세요.",
    "providedData": "함수 시그니처: merge_intervals(...) · 입력 예시: [[[1, 3], [2, 6], [8, 10], [15, 18]]]",
    "expectedOutput": "merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]]) == [[1, 6], [8, 10], [15, 18]]",
    "starterCode": "def merge_intervals(intervals):\n    if not intervals: return []\n    arr = sorted(intervals)\n    merged = [arr[0][:]]\n    for s, e in arr[1:]:\n        if s <= merged[-1][1]:\n            merged[-1][1] = ___\n        else:\n            merged.append([s, e])\n    return merged\n",
    "solutionCode": "def merge_intervals(intervals):\n    if not intervals: return []\n    arr = sorted(intervals)\n    merged = [arr[0][:]]\n    for s, e in arr[1:]:\n        if s <= merged[-1][1]:\n            merged[-1][1] = max(merged[-1][1], e)\n        else:\n            merged.append([s, e])\n    return merged",
    "grading": {
      "mode": "function",
      "functionName": "merge_intervals",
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
        },
        {
          "args": [
            [
              [
                1,
                4
              ],
              [
                2,
                3
              ]
            ]
          ],
          "expected": [
            [
              1,
              4
            ]
          ],
          "description": "완전 포함 구간"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "겹칠 때 끝점은 두 끝점 중 큰 값 max(merged[-1][1], e)로 갱신해야 완전 포함 구간도 깨지지 않습니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "구간 정렬 · 병합 핵심 포인트",
        "body": "구간 정렬 · 병합 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "max(merged[-1][1], e)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "max(merged[-1][1], e)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "겹칠 때 끝점은 두 끝점 중 큰 값 max(merged[-1][1], e)로 갱신해야 완전 포함 구간도 깨지지 않습니다.",
        "codeExample": "def merge_intervals(intervals):\n    if not intervals: return []\n    arr = sorted(intervals)\n    merged = [arr[0][:]]\n    for s, e in arr[1:]:\n        if s <= merged[-1][1]:\n            merged[-1][1] = max(merged[-1][1], e)\n        else:\n            merged.append([s, e])\n    return merged"
      }
    ],
    "sourceRef": "Python 고급 4F — 구간 정렬 · 병합",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 동시 최대 필요 회의실 개수",
      "story": "겹치는 시간 구간 병합 (Merge Intervals)의 심화 변형 문제입니다.",
      "goal": "모든 회의를 소화하기 위해 동시에 필요한 최소 회의실 수를 반환하는 min_rooms(intervals)를 작성하세요.",
      "providedData": "함수: min_rooms(...) · 입력 예시: [[[0, 30], [5, 10], [15, 20]]]",
      "expectedOutput": "min_rooms([[0, 30], [5, 10], [15, 20]]) == 2",
      "starterCode": "import heapq\n\ndef min_rooms(intervals):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "import heapq\n\ndef min_rooms(intervals):\n    h = []\n    for s, e in sorted(intervals):\n        if h and h[0] <= s: heapq.heappop(h)\n        heapq.heappush(h, e)\n    return len(h)",
      "grading": {
        "mode": "function",
        "functionName": "min_rooms",
        "testCases": [
          {
            "args": [
              [
                [
                  0,
                  30
                ],
                [
                  5,
                  10
                ],
                [
                  15,
                  20
                ]
              ]
            ],
            "expected": 2,
            "description": "최소 2개 방"
          }
        ]
      }
    }
  },
  {
    "id": "4-28",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-bs",
    "sectionTitle": "파라메트릭 서치 · 구간 병합",
    "orderInStage": 28,
    "type": "write",
    "bossTier": "none",
    "title": "회전된 정렬 배열에서 값 찾기",
    "conceptTag": "변형 이진 탐색 O(log n)",
    "story": "[4,5,6,7,0,1,2]처럼 한 번 회전된 정렬 배열에서도 이진 탐색으로 O(log n)에 목표를 찾습니다.",
    "goal": "회전된 중복 없는 정렬 배열 nums에서 target의 인덱스(없으면 -1)를 반환하는 search_rotated(nums, target)을 작성하세요.",
    "providedData": "함수 시그니처: search_rotated(...) · 입력 예시: [[4, 5, 6, 7, 0, 1, 2], 0]",
    "expectedOutput": "search_rotated([4, 5, 6, 7, 0, 1, 2], 0) == 4",
    "starterCode": "def search_rotated(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target: return mid\n        if nums[lo] <= nums[mid]:\n            if nums[lo] <= target < nums[mid]: hi = mid - 1\n            else: lo = ___\n        else:\n            if nums[mid] < target <= nums[hi]: lo = mid + 1\n            else: hi = mid - 1\n    return -1\n",
    "solutionCode": "def search_rotated(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target: return mid\n        if nums[lo] <= nums[mid]:\n            if nums[lo] <= target < nums[mid]: hi = mid - 1\n            else: lo = mid + 1\n        else:\n            if nums[mid] < target <= nums[hi]: lo = mid + 1\n            else: hi = mid - 1\n    return -1",
    "grading": {
      "mode": "function",
      "functionName": "search_rotated",
      "testCases": [
        {
          "args": [
            [
              4,
              5,
              6,
              7,
              0,
              1,
              2
            ],
            0
          ],
          "expected": 4,
          "description": "0은 인덱스 4"
        },
        {
          "args": [
            [
              4,
              5,
              6,
              7,
              0,
              1,
              2
            ],
            3
          ],
          "expected": -1,
          "description": "없음 -1"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "왼쪽 절반이 정렬되어 있는데 target이 그 범위에 없으면 오른쪽 절반(lo = mid + 1)으로 이동합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "변형 이진 탐색 O(log n) 핵심 포인트",
        "body": "변형 이진 탐색 O(log n) 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "mid + 1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "mid + 1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "왼쪽 절반이 정렬되어 있는데 target이 그 범위에 없으면 오른쪽 절반(lo = mid + 1)으로 이동합니다.",
        "codeExample": "def search_rotated(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target: return mid\n        if nums[lo] <= nums[mid]:\n            if nums[lo] <= target < nums[mid]: hi = mid - 1\n            else: lo = mid + 1\n        else:\n            if nums[mid] < target <= nums[hi]: lo = mid + 1\n            else: hi = mid - 1\n    return -1"
      }
    ],
    "sourceRef": "Python 고급 4F — 변형 이진 탐색 O(log n)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 회전 배열의 최솟값 찾기",
      "story": "회전된 정렬 배열에서 값 찾기의 심화 변형 문제입니다.",
      "goal": "회전된 정렬 배열의 최솟값을 반환하는 find_rotated_min(nums)를 작성하세요.",
      "providedData": "함수: find_rotated_min(...) · 입력 예시: [[3, 4, 5, 1, 2]]",
      "expectedOutput": "find_rotated_min([3, 4, 5, 1, 2]) == 1",
      "starterCode": "def find_rotated_min(nums):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def find_rotated_min(nums):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] > nums[hi]: lo = mid + 1\n        else: hi = mid\n    return nums[lo]",
      "grading": {
        "mode": "function",
        "functionName": "find_rotated_min",
        "testCases": [
          {
            "args": [
              [
                3,
                4,
                5,
                1,
                2
              ]
            ],
            "expected": 1,
            "description": "최솟값 1"
          }
        ]
      }
    }
  },
  {
    "id": "4-29",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-bs",
    "sectionTitle": "파라메트릭 서치 · 구간 병합",
    "orderInStage": 29,
    "type": "write",
    "bossTier": "none",
    "title": "2차원 누적합(Prefix Sum) 사각형 합",
    "conceptTag": "2D Prefix Sum · O(1) 질의",
    "story": "격자의 부분 직사각형 합을 매번 반복하지 않고 2D 누적합으로 구합니다.",
    "goal": "2D 정수 배열 mat과 (r1,c1,r2,c2) 좌표를 받아 닫힌 직사각형 영역 합을 반환하는 rect_sum(mat, r1, c1, r2, c2)를 작성하세요.",
    "providedData": "함수 시그니처: rect_sum(...) · 입력 예시: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1, 1, 2, 2]",
    "expectedOutput": "rect_sum([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1, 1, 2, 2) == 28",
    "starterCode": "def rect_sum(mat, r1, c1, r2, c2):\n    R, C = len(mat), len(mat[0])\n    ps = [[0] * (C + 1) for _ in range(R + 1)]\n    for i in range(1, R + 1):\n        for j in range(1, C + 1):\n            ps[i][j] = mat[i-1][j-1] + ps[i-1][j] + ps[i][j-1] - ps[i-1][j-1]\n    return ps[r2+1][c2+1] - ps[r1][c2+1] - ps[r2+1][c1] + ___\n",
    "solutionCode": "def rect_sum(mat, r1, c1, r2, c2):\n    R, C = len(mat), len(mat[0])\n    ps = [[0] * (C + 1) for _ in range(R + 1)]\n    for i in range(1, R + 1):\n        for j in range(1, C + 1):\n            ps[i][j] = mat[i-1][j-1] + ps[i-1][j] + ps[i][j-1] - ps[i-1][j-1]\n    return ps[r2+1][c2+1] - ps[r1][c2+1] - ps[r2+1][c1] + ps[r1][c1]",
    "grading": {
      "mode": "function",
      "functionName": "rect_sum",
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
            ],
            1,
            1,
            2,
            2
          ],
          "expected": 28,
          "description": "5+6+8+9 = 28"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "포함-배제 원리에 따라 두 번 빠진 좌상단 영역 ps[r1][c1]을 한 번 다시 더해 줍니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "2D Prefix Sum · O(1) 질의 핵심 포인트",
        "body": "2D Prefix Sum · O(1) 질의 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "ps[r1][c1]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "ps[r1][c1]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "포함-배제 원리에 따라 두 번 빠진 좌상단 영역 ps[r1][c1]을 한 번 다시 더해 줍니다.",
        "codeExample": "def rect_sum(mat, r1, c1, r2, c2):\n    R, C = len(mat), len(mat[0])\n    ps = [[0] * (C + 1) for _ in range(R + 1)]\n    for i in range(1, R + 1):\n        for j in range(1, C + 1):\n            ps[i][j] = mat[i-1][j-1] + ps[i-1][j] + ps[i][j-1] - ps[i-1][j-1]\n    return ps[r2+1][c2+1] - ps[r1][c2+1] - ps[r2+1][c1] + ps[r1][c1]"
      }
    ],
    "sourceRef": "Python 고급 4F — 2D Prefix Sum · O(1) 질의",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 합이 k인 연속 부분배열 개수",
      "story": "2차원 누적합(Prefix Sum) 사각형 합의 심화 변형 문제입니다.",
      "goal": "정수 배열 nums에서 합이 정확히 k인 연속 부분배열 개수를 반환하는 subarray_sum_k(nums, k)를 작성하세요.",
      "providedData": "함수: subarray_sum_k(...) · 입력 예시: [[1, 1, 1], 2]",
      "expectedOutput": "subarray_sum_k([1, 1, 1], 2) == 2",
      "starterCode": "def subarray_sum_k(nums, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def subarray_sum_k(nums, k):\n    cnt, acc, seen = 0, 0, {0: 1}\n    for x in nums:\n        acc += x\n        cnt += seen.get(acc - k, 0)\n        seen[acc] = seen.get(acc, 0) + 1\n    return cnt",
      "grading": {
        "mode": "function",
        "functionName": "subarray_sum_k",
        "testCases": [
          {
            "args": [
              [
                1,
                1,
                1
              ],
              2
            ],
            "expected": 2,
            "description": "2개"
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
            "expected": 2,
            "description": "[1,2]와 [3]"
          }
        ]
      }
    }
  },
  {
    "id": "4-30",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-bs",
    "sectionTitle": "파라메트릭 서치 · 구간 병합",
    "orderInStage": 30,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 화물선 D일 배송 최소 용량",
    "conceptTag": "파라메트릭 서치 종합",
    "story": "화물을 순서대로 실어 days일 안에 모두 배송할 수 있는 최소 선박 적재량을 파라메트릭 서치로 구하세요.",
    "goal": "화물 무게 weights와 기한 days를 받아 최소 선박 용량을 반환하는 min_ship_cap(weights, days)를 작성하세요.",
    "providedData": "함수 시그니처: min_ship_cap(...) · 입력 예시: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5]",
    "expectedOutput": "min_ship_cap([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5) == 15",
    "starterCode": "def min_ship_cap(weights, days):\n    lo, hi = max(weights), sum(weights)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        need, cur = 1, 0\n        for w in weights:\n            if cur + w > mid:\n                need += 1; cur = 0\n            cur += w\n        if need <= days:\n            hi = ___\n        else:\n            lo = mid + 1\n    return lo\n",
    "solutionCode": "def min_ship_cap(weights, days):\n    lo, hi = max(weights), sum(weights)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        need, cur = 1, 0\n        for w in weights:\n            if cur + w > mid:\n                need += 1; cur = 0\n            cur += w\n        if need <= days:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo",
    "grading": {
      "mode": "function",
      "functionName": "min_ship_cap",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10
            ],
            5
          ],
          "expected": 15,
          "description": "5일 배송 최소 용량 15"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "need <= days로 가능하면 더 작은 용량도 가능한지 hi = mid로 상한을 낮춥니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "파라메트릭 서치 종합 핵심 포인트",
        "body": "파라메트릭 서치 종합 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "hi = mid"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "hi = mid"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "need <= days로 가능하면 더 작은 용량도 가능한지 hi = mid로 상한을 낮춥니다.",
        "codeExample": "def min_ship_cap(weights, days):\n    lo, hi = max(weights), sum(weights)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        need, cur = 1, 0\n        for w in weights:\n            if cur + w > mid:\n                need += 1; cur = 0\n            cur += w\n        if need <= days:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo"
      }
    ],
    "sourceRef": "Python 고급 4F — 파라메트릭 서치 종합",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 공유기 최대 최소 거리",
      "story": "[보스] 화물선 D일 배송 최소 용량의 심화 변형 문제입니다.",
      "goal": "집 좌표 houses에 c개 공유기를 설치할 때 인접 최소 거리의 최댓값을 반환하는 max_router_dist(houses, c)를 작성하세요.",
      "providedData": "함수: max_router_dist(...) · 입력 예시: [[1, 2, 8, 4, 9], 3]",
      "expectedOutput": "max_router_dist([1, 2, 8, 4, 9], 3) == 3",
      "starterCode": "def max_router_dist(houses, c):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def max_router_dist(houses, c):\n    h = sorted(houses)\n    lo, hi, ans = 1, h[-1] - h[0], 0\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        cnt, last = 1, h[0]\n        for x in h[1:]:\n            if x - last >= mid: cnt += 1; last = x\n        if cnt >= c: ans = mid; lo = mid + 1\n        else: hi = mid - 1\n    return ans",
      "grading": {
        "mode": "function",
        "functionName": "max_router_dist",
        "testCases": [
          {
            "args": [
              [
                1,
                2,
                8,
                4,
                9
              ],
              3
            ],
            "expected": 3,
            "description": "거리 3"
          }
        ]
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "4F 수호 보스",
      "title": "Python 4F 구간 보스",
      "maxHp": 220,
      "introLine": "파라메트릭 서치 종합 실력을 증명해 보아라!",
      "defeatLine": "훌륭하다! 고급 관문을 완벽히 돌파했구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "4-31",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-py",
    "sectionTitle": "제너레이터 · 데코레이터 · 고급 OOP",
    "orderInStage": 31,
    "type": "write",
    "bossTier": "none",
    "title": "제너레이터(yield)로 배치 청크 분할기",
    "conceptTag": "yield · 메모리 효율 제너레이터",
    "story": "대용량 데이터를 한 번에 복사하지 않고 size개씩 잘라 넘겨주는 제너레이터 함수를 만듭니다.",
    "goal": "리스트 items를 size개씩 묶어 리스트의 리스트로 반환하되 yield 제너레이터를 활용해 chunk_list(items, size)를 작성하세요.",
    "providedData": "함수 시그니처: chunk_list(...) · 입력 예시: [[1, 2, 3, 4, 5], 2]",
    "expectedOutput": "chunk_list([1, 2, 3, 4, 5], 2) == [[1, 2], [3, 4], [5]]",
    "starterCode": "def gen_chunks(items, size):\n    for i in range(0, len(items), size):\n        yield ___\n\ndef chunk_list(items, size):\n    return list(gen_chunks(items, size))\n",
    "solutionCode": "def gen_chunks(items, size):\n    for i in range(0, len(items), size):\n        yield items[i:i + size]\n\ndef chunk_list(items, size):\n    return list(gen_chunks(items, size))",
    "grading": {
      "mode": "function",
      "functionName": "chunk_list",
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
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "슬라이싱 items[i:i + size]를 yield로 하나씩 내보냅니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "yield · 메모리 효율 제너레이터 핵심 포인트",
        "body": "yield · 메모리 효율 제너레이터 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "yield items[i:i + size]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "yield items[i:i + size]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "슬라이싱 items[i:i + size]를 yield로 하나씩 내보냅니다.",
        "codeExample": "def gen_chunks(items, size):\n    for i in range(0, len(items), size):\n        yield items[i:i + size]\n\ndef chunk_list(items, size):\n    return list(gen_chunks(items, size))"
      }
    ],
    "sourceRef": "Python 고급 4G — yield · 메모리 효율 제너레이터",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 피보나치 제너레이터 앞 n개",
      "story": "제너레이터(yield)로 배치 청크 분할기의 심화 변형 문제입니다.",
      "goal": "yield로 피보나치 앞 n항 리스트를 반환하는 fib_gen_list(n)을 작성하세요.",
      "providedData": "함수: fib_gen_list(...) · 입력 예시: [6]",
      "expectedOutput": "fib_gen_list(6) == [0, 1, 1, 2, 3, 5]",
      "starterCode": "def fib_gen_list(n):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def fib_gen_list(n):\n    def gen():\n        a, b = 0, 1\n        for _ in range(n):\n            yield a\n            a, b = b, a + b\n    return list(gen())",
      "grading": {
        "mode": "function",
        "functionName": "fib_gen_list",
        "testCases": [
          {
            "args": [
              6
            ],
            "expected": [
              0,
              1,
              1,
              2,
              3,
              5
            ],
            "description": "피보나치 6항"
          }
        ]
      }
    }
  },
  {
    "id": "4-32",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-py",
    "sectionTitle": "제너레이터 · 데코레이터 · 고급 OOP",
    "orderInStage": 32,
    "type": "write",
    "bossTier": "none",
    "title": "데코레이터로 함수 결과 2배 증폭기 만들기",
    "conceptTag": "데코레이터(@) · 클로저",
    "story": "원본 함수를 고치지 않고 반환값에 자동으로 2배 버프를 거는 데코레이터를 작성합니다.",
    "goal": "함수 반환값에 2를 곱해주는 double_result 데코레이터를 완성해 run_buffed(x)가 (x + 5) * 2를 반환하도록 작성하세요.",
    "providedData": "함수 시그니처: run_buffed(...) · 입력 예시: [3]",
    "expectedOutput": "run_buffed(3) == 16",
    "starterCode": "def double_result(fn):\n    def wrapper(*args, **kwargs):\n        return ___ * 2\n    return wrapper\n\n@double_result\ndef add_five(x):\n    return x + 5\n\ndef run_buffed(x):\n    return add_five(x)\n",
    "solutionCode": "def double_result(fn):\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs) * 2\n    return wrapper\n\n@double_result\ndef add_five(x):\n    return x + 5\n\ndef run_buffed(x):\n    return add_five(x)",
    "grading": {
      "mode": "function",
      "functionName": "run_buffed",
      "testCases": [
        {
          "args": [
            3
          ],
          "expected": 16,
          "description": "(3+5)*2 = 16"
        },
        {
          "args": [
            10
          ],
          "expected": 30,
          "description": "(10+5)*2 = 30"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "wrapper 안에서 원본 함수 fn(*args, **kwargs)를 호출한 결과에 2를 곱합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "데코레이터(@) · 클로저 핵심 포인트",
        "body": "데코레이터(@) · 클로저 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "fn(*args, **kwargs)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "fn(*args, **kwargs)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "wrapper 안에서 원본 함수 fn(*args, **kwargs)를 호출한 결과에 2를 곱합니다.",
        "codeExample": "def double_result(fn):\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs) * 2\n    return wrapper\n\n@double_result\ndef add_five(x):\n    return x + 5\n\ndef run_buffed(x):\n    return add_five(x)"
      }
    ],
    "sourceRef": "Python 고급 4G — 데코레이터(@) · 클로저",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 메모이제이션(캐시) 데코레이터",
      "story": "데코레이터로 함수 결과 2배 증폭기 만들기의 심화 변형 문제입니다.",
      "goal": "결과를 dict에 캐시하는 memoize 데코레이터로 fib_cached(n)을 작성하세요.",
      "providedData": "함수: fib_cached(...) · 입력 예시: [10]",
      "expectedOutput": "fib_cached(10) == 55",
      "starterCode": "def fib_cached(n):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def memoize(fn):\n    cache = {}\n    def w(n):\n        if n not in cache: cache[n] = fn(n)\n        return cache[n]\n    return w\n\n@memoize\ndef fib_cached(n):\n    return n if n <= 1 else fib_cached(n-1) + fib_cached(n-2)",
      "grading": {
        "mode": "function",
        "functionName": "fib_cached",
        "testCases": [
          {
            "args": [
              10
            ],
            "expected": 55,
            "description": "fib(10)=55"
          }
        ]
      }
    }
  },
  {
    "id": "4-33",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-py",
    "sectionTitle": "제너레이터 · 데코레이터 · 고급 OOP",
    "orderInStage": 33,
    "type": "write",
    "bossTier": "none",
    "title": "클래스 상속과 메서드 오버라이딩 (OOP)",
    "conceptTag": "상속 · super() · 다형성",
    "story": "기본 캐릭터 Unit을 상속받아 치명타 보너스가 있는 Knight 클래스를 설계합니다.",
    "goal": "Unit.attack()은 atk를 반환하고, Knight(Unit)는 super().attack() + bonus를 반환할 때, Knight(atk, bonus).attack() 결과를 반환하는 test_knight(atk, bonus)를 작성하세요.",
    "providedData": "함수 시그니처: test_knight(...) · 입력 예시: [20, 15]",
    "expectedOutput": "test_knight(20, 15) == 35",
    "starterCode": "class Unit:\n    def __init__(self, atk):\n        self.atk = atk\n    def attack(self):\n        return self.atk\n\nclass Knight(Unit):\n    def __init__(self, atk, bonus):\n        super().__init__(atk)\n        self.bonus = bonus\n    def attack(self):\n        return ___\n\ndef test_knight(atk, bonus):\n    return Knight(atk, bonus).attack()\n",
    "solutionCode": "class Unit:\n    def __init__(self, atk):\n        self.atk = atk\n    def attack(self):\n        return self.atk\n\nclass Knight(Unit):\n    def __init__(self, atk, bonus):\n        super().__init__(atk)\n        self.bonus = bonus\n    def attack(self):\n        return super().attack() + self.bonus\n\ndef test_knight(atk, bonus):\n    return Knight(atk, bonus).attack()",
    "grading": {
      "mode": "function",
      "functionName": "test_knight",
      "testCases": [
        {
          "args": [
            20,
            15
          ],
          "expected": 35,
          "description": "20 + 15 = 35"
        },
        {
          "args": [
            50,
            0
          ],
          "expected": 50,
          "description": "보너스 0 -> 50"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "부모 메서드 호출은 super().attack()으로 합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "상속 · super() · 다형성 핵심 포인트",
        "body": "상속 · super() · 다형성 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "super().attack() + self.bonus"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "super().attack() + self.bonus"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "부모 메서드 호출은 super().attack()으로 합니다.",
        "codeExample": "class Unit:\n    def __init__(self, atk):\n        self.atk = atk\n    def attack(self):\n        return self.atk\n\nclass Knight(Unit):\n    def __init__(self, atk, bonus):\n        super().__init__(atk)\n        self.bonus = bonus\n    def attack(self):\n        return super().attack() + self.bonus\n\ndef test_knight(atk, bonus):\n    return Knight(atk, bonus).attack()"
      }
    ],
    "sourceRef": "Python 고급 4G — 상속 · super() · 다형성",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: __add__ 연산자 오버로딩 벡터",
      "story": "클래스 상속과 메서드 오버라이딩 (OOP)의 심화 변형 문제입니다.",
      "goal": "2D 벡터 Vec(x, y)의 + 연산으로 합친 [x, y]를 반환하는 add_vecs(a, b)를 작성하세요.",
      "providedData": "함수: add_vecs(...) · 입력 예시: [[1, 2], [3, 4]]",
      "expectedOutput": "add_vecs([1, 2], [3, 4]) == [4, 6]",
      "starterCode": "def add_vecs(a, b):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "class Vec:\n    def __init__(self, x, y): self.x, self.y = x, y\n    def __add__(self, o): return Vec(self.x + o.x, self.y + o.y)\n\ndef add_vecs(a, b):\n    r = Vec(*a) + Vec(*b)\n    return [r.x, r.y]",
      "grading": {
        "mode": "function",
        "functionName": "add_vecs",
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
              4,
              6
            ],
            "description": "벡터 합 [4,6]"
          }
        ]
      }
    }
  },
  {
    "id": "4-34",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-py",
    "sectionTitle": "제너레이터 · 데코레이터 · 고급 OOP",
    "orderInStage": 34,
    "type": "write",
    "bossTier": "none",
    "title": "OrderedDict 기반 진짜 LRU 캐시 O(1)",
    "conceptTag": "OrderedDict · move_to_end",
    "story": "조회(get)와 저장(put)이 모두 O(1)에 동작하는 LRU 캐시를 OrderedDict로 구현합니다.",
    "goal": "용량 cap과 명령 ops([['put',k,v], ['get',k]])를 실행해 모든 get 결과 리스트(없으면 -1)를 반환하는 run_lru(cap, ops)를 작성하세요.",
    "providedData": "함수 시그니처: run_lru(...) · 입력 예시: [2, [[\"put\", 1, 10], [\"put\", 2, 20], [\"get\", 1], [\"put\", 3, 30], [\"get\", 2], [\"get\", 3]]]",
    "expectedOutput": "run_lru(2, [[\"put\", 1, 10], [\"put\", 2, 20], [\"get\", 1], [\"put\", 3, 30], [\"get\", 2], [\"get\", 3]]) == [10, -1, 30]",
    "starterCode": "from collections import OrderedDict\n\ndef run_lru(cap, ops):\n    cache = OrderedDict()\n    out = []\n    for op in ops:\n        if op[0] == 'get':\n            k = op[1]\n            if k in cache:\n                cache.move_to_end(k)\n                out.append(cache[k])\n            else:\n                out.append(-1)\n        else:\n            k, v = op[1], op[2]\n            if k in cache: cache.move_to_end(k)\n            cache[k] = v\n            if len(cache) > cap:\n                cache.popitem(___)\n    return out\n",
    "solutionCode": "from collections import OrderedDict\n\ndef run_lru(cap, ops):\n    cache = OrderedDict()\n    out = []\n    for op in ops:\n        if op[0] == 'get':\n            k = op[1]\n            if k in cache:\n                cache.move_to_end(k)\n                out.append(cache[k])\n            else:\n                out.append(-1)\n        else:\n            k, v = op[1], op[2]\n            if k in cache: cache.move_to_end(k)\n            cache[k] = v\n            if len(cache) > cap:\n                cache.popitem(last=False)\n    return out",
    "grading": {
      "mode": "function",
      "functionName": "run_lru",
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
          "description": "2번 축출 확인"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "가장 오래된 맨 앞 항목을 제거하려면 cache.popitem(last=False)를 호출합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "OrderedDict · move_to_end 핵심 포인트",
        "body": "OrderedDict · move_to_end 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "last=False"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "last=False"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "가장 오래된 맨 앞 항목을 제거하려면 cache.popitem(last=False)를 호출합니다.",
        "codeExample": "from collections import OrderedDict\n\ndef run_lru(cap, ops):\n    cache = OrderedDict()\n    out = []\n    for op in ops:\n        if op[0] == 'get':\n            k = op[1]\n            if k in cache:\n                cache.move_to_end(k)\n                out.append(cache[k])\n            else:\n                out.append(-1)\n        else:\n            k, v = op[1], op[2]\n            if k in cache: cache.move_to_end(k)\n            cache[k] = v\n            if len(cache) > cap:\n                cache.popitem(last=False)\n    return out"
      }
    ],
    "sourceRef": "Python 고급 4G — OrderedDict · move_to_end",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: TTL 만료 캐시 조회",
      "story": "OrderedDict 기반 진짜 LRU 캐시 O(1)의 심화 변형 문제입니다.",
      "goal": "현재 시각 t 기준 만료되지 않은 항목만 반환하는 active_keys(entries, now)를 작성하세요.",
      "providedData": "함수: active_keys(...) · 입력 예시: [{\"a\": 10, \"b\": 5, \"c\": 20}, 8]",
      "expectedOutput": "active_keys({\"a\": 10, \"b\": 5, \"c\": 20}, 8) == [\"a\", \"c\"]",
      "starterCode": "def active_keys(entries, now):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def active_keys(entries, now):\n    return sorted([k for k, exp in entries.items() if exp > now])",
      "grading": {
        "mode": "function",
        "functionName": "active_keys",
        "testCases": [
          {
            "args": [
              {
                "a": 10,
                "b": 5,
                "c": 20
              },
              8
            ],
            "expected": [
              "a",
              "c"
            ],
            "description": "8 초과 키만 활성"
          }
        ]
      }
    }
  },
  {
    "id": "4-35",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-py",
    "sectionTitle": "제너레이터 · 데코레이터 · 고급 OOP",
    "orderInStage": 35,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 이벤트 버스 (Pub/Sub 패턴 클래스)",
    "conceptTag": "옵저버 패턴 · OOP 종합",
    "story": "이벤트 이름별로 리스너 함수를 등록(on)하고 발행(emit)하는 미니 이벤트 버스를 구현하세요.",
    "goal": "EventBus에 핸들러를 등록해 ['hit', 10], ['heal', 5] 이벤트 리스트를 처리한 최종 누적 점수를 반환하는 run_bus(events)를 작성하세요.",
    "providedData": "함수 시그니처: run_bus(...) · 입력 예시: [[[\"gain\", 50], [\"lose\", 15], [\"gain\", 20]]]",
    "expectedOutput": "run_bus([[\"gain\", 50], [\"lose\", 15], [\"gain\", 20]]) == 55",
    "starterCode": "class EventBus:\n    def __init__(self):\n        self.handlers = {}\n    def on(self, name, fn):\n        self.handlers.setdefault(name, []).append(fn)\n    def emit(self, name, payload):\n        for fn in self.handlers.get(name, []):\n            ___\n\ndef run_bus(events):\n    score = [0]\n    bus = EventBus()\n    bus.on('gain', lambda v: score.__setitem__(0, score[0] + v))\n    bus.on('lose', lambda v: score.__setitem__(0, score[0] - v))\n    for name, val in events:\n        bus.emit(name, val)\n    return score[0]\n",
    "solutionCode": "class EventBus:\n    def __init__(self):\n        self.handlers = {}\n    def on(self, name, fn):\n        self.handlers.setdefault(name, []).append(fn)\n    def emit(self, name, payload):\n        for fn in self.handlers.get(name, []):\n            fn(payload)\n\ndef run_bus(events):\n    score = [0]\n    bus = EventBus()\n    bus.on('gain', lambda v: score.__setitem__(0, score[0] + v))\n    bus.on('lose', lambda v: score.__setitem__(0, score[0] - v))\n    for name, val in events:\n        bus.emit(name, val)\n    return score[0]",
    "grading": {
      "mode": "function",
      "functionName": "run_bus",
      "testCases": [
        {
          "args": [
            [
              [
                "gain",
                50
              ],
              [
                "lose",
                15
              ],
              [
                "gain",
                20
              ]
            ]
          ],
          "expected": 55,
          "description": "50 - 15 + 20 = 55"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "등록된 각 콜백 함수 fn에 payload를 넘겨 fn(payload)로 실행합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "옵저버 패턴 · OOP 종합 핵심 포인트",
        "body": "옵저버 패턴 · OOP 종합 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "fn(payload)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "fn(payload)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "등록된 각 콜백 함수 fn에 payload를 넘겨 fn(payload)로 실행합니다.",
        "codeExample": "class EventBus:\n    def __init__(self):\n        self.handlers = {}\n    def on(self, name, fn):\n        self.handlers.setdefault(name, []).append(fn)\n    def emit(self, name, payload):\n        for fn in self.handlers.get(name, []):\n            fn(payload)\n\ndef run_bus(events):\n    score = [0]\n    bus = EventBus()\n    bus.on('gain', lambda v: score.__setitem__(0, score[0] + v))\n    bus.on('lose', lambda v: score.__setitem__(0, score[0] - v))\n    for name, val in events:\n        bus.emit(name, val)\n    return score[0]"
      }
    ],
    "sourceRef": "Python 고급 4G — 옵저버 패턴 · OOP 종합",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 명령 히스토리 Undo 스택",
      "story": "[보스] 이벤트 버스 (Pub/Sub 패턴 클래스)의 심화 변형 문제입니다.",
      "goal": "['add',x]와 ['undo',0]을 처리해 최종 합을 반환하는 run_undo(cmds)를 작성하세요.",
      "providedData": "함수: run_undo(...) · 입력 예시: [[[\"add\", 10], [\"add\", 20], [\"undo\", 0], [\"add\", 5]]]",
      "expectedOutput": "run_undo([[\"add\", 10], [\"add\", 20], [\"undo\", 0], [\"add\", 5]]) == 15",
      "starterCode": "def run_undo(cmds):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def run_undo(cmds):\n    st = []\n    for op, v in cmds:\n        if op == 'add': st.append(v)\n        elif op == 'undo' and st: st.pop()\n    return sum(st)",
      "grading": {
        "mode": "function",
        "functionName": "run_undo",
        "testCases": [
          {
            "args": [
              [
                [
                  "add",
                  10
                ],
                [
                  "add",
                  20
                ],
                [
                  "undo",
                  0
                ],
                [
                  "add",
                  5
                ]
              ]
            ],
            "expected": 15,
            "description": "10 + 5 = 15"
          }
        ]
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "4G 수호 보스",
      "title": "Python 4G 구간 보스",
      "maxHp": 220,
      "introLine": "옵저버 패턴 · OOP 종합 실력을 증명해 보아라!",
      "defeatLine": "훌륭하다! 고급 관문을 완벽히 돌파했구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "4-36",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-tree",
    "sectionTitle": "트리 · 트라이 · 유니온 파인드",
    "orderInStage": 36,
    "type": "write",
    "bossTier": "none",
    "title": "유니온 파인드 (Union-Find) 길드 동맹",
    "conceptTag": "서로소 집합 · 경로 압축",
    "story": "길드원들의 동맹 관계를 유니온 파인드로 합쳐 총 몇 개의 독립 동맹 그룹이 생기는지 구하세요.",
    "goal": "인원 n(0..n-1)과 동맹 쌍 pairs를 합친 뒤 서로 다른 루트(그룹) 개수를 반환하는 count_alliances(n, pairs)를 작성하세요.",
    "providedData": "함수 시그니처: count_alliances(...) · 입력 예시: [5, [[0, 1], [1, 2], [3, 4]]]",
    "expectedOutput": "count_alliances(5, [[0, 1], [1, 2], [3, 4]]) == 2",
    "starterCode": "def count_alliances(n, pairs):\n    parent = list(range(n))\n    def find(x):\n        if parent[x] != x:\n            parent[x] = find(parent[x])\n        return parent[x]\n    for a, b in pairs:\n        ra, rb = find(a), find(b)\n        if ra != rb:\n            parent[rb] = ___\n    return len({find(i) for i in range(n)})\n",
    "solutionCode": "def count_alliances(n, pairs):\n    parent = list(range(n))\n    def find(x):\n        if parent[x] != x:\n            parent[x] = find(parent[x])\n        return parent[x]\n    for a, b in pairs:\n        ra, rb = find(a), find(b)\n        if ra != rb:\n            parent[rb] = ra\n    return len({find(i) for i in range(n)})",
    "grading": {
      "mode": "function",
      "functionName": "count_alliances",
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
          "description": "2개 동맹 그룹"
        },
        {
          "args": [
            4,
            [
              [
                0,
                1
              ],
              [
                2,
                3
              ],
              [
                1,
                2
              ]
            ]
          ],
          "expected": 1,
          "description": "모두 한 동맹"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "서로 다른 루트 ra, rb를 하나로 합치기 위해 parent[rb] = ra로 연결합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "서로소 집합 · 경로 압축 핵심 포인트",
        "body": "서로소 집합 · 경로 압축 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "parent[rb] = ra"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "parent[rb] = ra"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "서로 다른 루트 ra, rb를 하나로 합치기 위해 parent[rb] = ra로 연결합니다.",
        "codeExample": "def count_alliances(n, pairs):\n    parent = list(range(n))\n    def find(x):\n        if parent[x] != x:\n            parent[x] = find(parent[x])\n        return parent[x]\n    for a, b in pairs:\n        ra, rb = find(a), find(b)\n        if ra != rb:\n            parent[rb] = ra\n    return len({find(i) for i in range(n)})"
      }
    ],
    "sourceRef": "Python 고급 4H — 서로소 집합 · 경로 압축",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 사이클 유발 간선 찾기",
      "story": "유니온 파인드 (Union-Find) 길드 동맹의 심화 변형 문제입니다.",
      "goal": "edges를 순서대로 합칠 때 처음 사이클을 만드는 간선 [a,b]를 반환하는 find_redundant(n, edges)를 작성하세요.",
      "providedData": "함수: find_redundant(...) · 입력 예시: [3, [[1, 2], [1, 3], [2, 3]]]",
      "expectedOutput": "find_redundant(3, [[1, 2], [1, 3], [2, 3]]) == [2, 3]",
      "starterCode": "def find_redundant(n, edges):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def find_redundant(n, edges):\n    p = list(range(n + 1))\n    def f(x):\n        while p[x] != x: p[x] = p[p[x]]; x = p[x]\n        return x\n    for a, b in edges:\n        ra, rb = f(a), f(b)\n        if ra == rb: return [a, b]\n        p[rb] = ra\n    return []",
      "grading": {
        "mode": "function",
        "functionName": "find_redundant",
        "testCases": [
          {
            "args": [
              3,
              [
                [
                  1,
                  2
                ],
                [
                  1,
                  3
                ],
                [
                  2,
                  3
                ]
              ]
            ],
            "expected": [
              2,
              3
            ],
            "description": "사이클 간선 [2,3]"
          }
        ]
      }
    }
  },
  {
    "id": "4-37",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-tree",
    "sectionTitle": "트리 · 트라이 · 유니온 파인드",
    "orderInStage": 37,
    "type": "write",
    "bossTier": "none",
    "title": "트라이(Trie) 접두사 자동완성 카운터",
    "conceptTag": "Trie 자료구조 · 접두사 검색",
    "story": "검색창 자동완성의 핵심인 트라이(Trie)에 단어들을 삽입하고 특정 접두사로 시작하는 단어 수를 빠르게 셉니다.",
    "goal": "단어 리스트 words를 트라이에 넣은 뒤 접두사 prefix로 시작하는 단어 개수를 반환하는 count_prefix_trie(words, prefix)를 작성하세요.",
    "providedData": "함수 시그니처: count_prefix_trie(...) · 입력 예시: [[\"rune\", \"run\", \"runner\", \"ruby\", \"sql\"], \"run\"]",
    "expectedOutput": "count_prefix_trie([\"rune\", \"run\", \"runner\", \"ruby\", \"sql\"], \"run\") == 3",
    "starterCode": "def count_prefix_trie(words, prefix):\n    root = {}\n    for w in words:\n        node = root\n        for ch in w:\n            node = node.setdefault(ch, {'_cnt': 0})\n            node['_cnt'] += 1\n    cur = root\n    for ch in prefix:\n        if ch not in cur:\n            return 0\n        cur = ___\n    return cur['_cnt']\n",
    "solutionCode": "def count_prefix_trie(words, prefix):\n    root = {}\n    for w in words:\n        node = root\n        for ch in w:\n            node = node.setdefault(ch, {'_cnt': 0})\n            node['_cnt'] += 1\n    cur = root\n    for ch in prefix:\n        if ch not in cur:\n            return 0\n        cur = cur[ch]\n    return cur['_cnt']",
    "grading": {
      "mode": "function",
      "functionName": "count_prefix_trie",
      "testCases": [
        {
          "args": [
            [
              "rune",
              "run",
              "runner",
              "ruby",
              "sql"
            ],
            "run"
          ],
          "expected": 3,
          "description": "run 접두사 3개"
        },
        {
          "args": [
            [
              "cat",
              "car"
            ],
            "dog"
          ],
          "expected": 0,
          "description": "없음 0"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "접두사 문자를 따라 cur = cur[ch]로 내려간 뒤 해당 노드의 _cnt를 반환합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "Trie 자료구조 · 접두사 검색 핵심 포인트",
        "body": "Trie 자료구조 · 접두사 검색 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "cur = cur[ch]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "cur = cur[ch]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "접두사 문자를 따라 cur = cur[ch]로 내려간 뒤 해당 노드의 _cnt를 반환합니다.",
        "codeExample": "def count_prefix_trie(words, prefix):\n    root = {}\n    for w in words:\n        node = root\n        for ch in w:\n            node = node.setdefault(ch, {'_cnt': 0})\n            node['_cnt'] += 1\n    cur = root\n    for ch in prefix:\n        if ch not in cur:\n            return 0\n        cur = cur[ch]\n    return cur['_cnt']"
      }
    ],
    "sourceRef": "Python 고급 4H — Trie 자료구조 · 접두사 검색",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 트라이 단어 존재 여부",
      "story": "트라이(Trie) 접두사 자동완성 카운터의 심화 변형 문제입니다.",
      "goal": "words에 target이 정확히 있으면 True를 반환하는 trie_search(words, target)을 작성하세요.",
      "providedData": "함수: trie_search(...) · 입력 예시: [[\"app\", \"apple\"], \"app\"]",
      "expectedOutput": "trie_search([\"app\", \"apple\"], \"app\") == true",
      "starterCode": "def trie_search(words, target):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def trie_search(words, target):\n    root = {}\n    for w in words:\n        n = root\n        for ch in w: n = n.setdefault(ch, {})\n        n['$'] = True\n    n = root\n    for ch in target:\n        if ch not in n: return False\n        n = n[ch]\n    return '$' in n",
      "grading": {
        "mode": "function",
        "functionName": "trie_search",
        "testCases": [
          {
            "args": [
              [
                "app",
                "apple"
              ],
              "app"
            ],
            "expected": true,
            "description": "app 존재"
          },
          {
            "args": [
              [
                "apple"
              ],
              "app"
            ],
            "expected": false,
            "description": "끝 표시 없음"
          }
        ]
      }
    }
  },
  {
    "id": "4-38",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-tree",
    "sectionTitle": "트리 · 트라이 · 유니온 파인드",
    "orderInStage": 38,
    "type": "write",
    "bossTier": "none",
    "title": "이진 트리의 지름(Diameter) 구하기 (Tree DP)",
    "conceptTag": "트리 DFS · 후위 순회 DP",
    "story": "이진 트리에서 임의의 두 노드 사이 최장 경로의 간선 수(지름)를 구합니다. 최장 경로는 루트를 지나지 않을 수도 있습니다!",
    "goal": "중첩 딕셔너리({'val':1, 'left':..., 'right':...}) 이진 트리 node에서 임의 두 노드 간 최대 간선 수(지름)를 반환하는 tree_diameter(node)를 작성하세요.",
    "providedData": "함수 시그니처: tree_diameter(...) · 입력 예시: [{\"val\": 1, \"left\": {\"val\": 2, \"left\": {\"val\": 4}, \"right\": {\"val\": 5}}, \"right\": {\"val\": 3}}]",
    "expectedOutput": "tree_diameter({\"val\": 1, \"left\": {\"val\": 2, \"left\": {\"val\": 4}, \"right\": {\"val\": 5}}, \"right\": {\"val\": 3}}) == 3",
    "starterCode": "def tree_diameter(node):\n    best = [0]\n    def height(n):\n        if not n:\n            return 0\n        lh = height(n.get('left'))\n        rh = height(n.get('right'))\n        best[0] = max(best[0], ___)\n        return 1 + max(lh, rh)\n    height(node)\n    return best[0]\n",
    "solutionCode": "def tree_diameter(node):\n    best = [0]\n    def height(n):\n        if not n:\n            return 0\n        lh = height(n.get('left'))\n        rh = height(n.get('right'))\n        best[0] = max(best[0], lh + rh)\n        return 1 + max(lh, rh)\n    height(node)\n    return best[0]",
    "grading": {
      "mode": "function",
      "functionName": "tree_diameter",
      "testCases": [
        {
          "args": [
            {
              "val": 1,
              "left": {
                "val": 2,
                "left": {
                  "val": 4
                },
                "right": {
                  "val": 5
                }
              },
              "right": {
                "val": 3
              }
            }
          ],
          "expected": 3,
          "description": "4-2-1-3 간선 3개"
        },
        {
          "args": [
            {
              "val": 1,
              "left": {
                "val": 2,
                "left": {
                  "val": 3,
                  "left": {
                    "val": 4
                  }
                },
                "right": {
                  "val": 5,
                  "right": {
                    "val": 6
                  }
                }
              }
            }
          ],
          "expected": 4,
          "description": "루트를 안 지나는 4-3-2-5-6 지름 4"
        },
        {
          "args": [
            null
          ],
          "expected": 0,
          "description": "빈 트리 0"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "각 노드를 꺾임점으로 하는 최장 경로 간선 수는 왼쪽 서브트리 높이(lh) + 오른쪽 서브트리 높이(rh)입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "트리 DFS · 후위 순회 DP 핵심 포인트",
        "body": "트리 DFS · 후위 순회 DP 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "lh + rh"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "lh + rh"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "각 노드를 꺾임점으로 하는 최장 경로 간선 수는 왼쪽 서브트리 높이(lh) + 오른쪽 서브트리 높이(rh)입니다.",
        "codeExample": "def tree_diameter(node):\n    best = [0]\n    def height(n):\n        if not n:\n            return 0\n        lh = height(n.get('left'))\n        rh = height(n.get('right'))\n        best[0] = max(best[0], lh + rh)\n        return 1 + max(lh, rh)\n    height(node)\n    return best[0]"
      }
    ],
    "sourceRef": "Python 고급 4H — 트리 DFS · 후위 순회 DP",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 높이 균형 이진 트리(Balanced Tree) 판별",
      "story": "이진 트리의 지름(Diameter) 구하기 (Tree DP)의 심화 변형 문제입니다.",
      "goal": "모든 노드의 좌·우 서브트리 높이 차가 1 이하이면 True를 O(n)으로 반환하는 is_balanced_tree(node)를 작성하세요.",
      "providedData": "함수: is_balanced_tree(...) · 입력 예시: [{\"val\": 1, \"left\": {\"val\": 2}, \"right\": {\"val\": 3}}]",
      "expectedOutput": "is_balanced_tree({\"val\": 1, \"left\": {\"val\": 2}, \"right\": {\"val\": 3}}) == true",
      "starterCode": "def is_balanced_tree(node):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def is_balanced_tree(node):\n    def check(n):\n        if not n: return 0\n        l = check(n.get('left'))\n        if l == -1: return -1\n        r = check(n.get('right'))\n        if r == -1 or abs(l - r) > 1: return -1\n        return 1 + max(l, r)\n    return check(node) != -1",
      "grading": {
        "mode": "function",
        "functionName": "is_balanced_tree",
        "testCases": [
          {
            "args": [
              {
                "val": 1,
                "left": {
                  "val": 2
                },
                "right": {
                  "val": 3
                }
              }
            ],
            "expected": true,
            "description": "균형 트리"
          },
          {
            "args": [
              {
                "val": 1,
                "left": {
                  "val": 2,
                  "left": {
                    "val": 3
                  }
                }
              }
            ],
            "expected": false,
            "description": "불균형 트리"
          }
        ]
      }
    }
  },
  {
    "id": "4-39",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-tree",
    "sectionTitle": "트리 · 트라이 · 유니온 파인드",
    "orderInStage": 39,
    "type": "write",
    "bossTier": "none",
    "title": "이진 탐색 트리(BST) 유효성 검증",
    "conceptTag": "트리 범위 재귀 검증",
    "story": "모든 왼쪽 자식은 현재보다 작고 오른쪽 자식은 큰 BST 조건을 만족하는지 전체 범위로 검증합니다.",
    "goal": "이진 트리 node가 올바른 BST이면 True, 아니면 False를 반환하는 is_valid_bst(node)를 작성하세요.",
    "providedData": "함수 시그니처: is_valid_bst(...) · 입력 예시: [{\"val\": 5, \"left\": {\"val\": 2}, \"right\": {\"val\": 8}}]",
    "expectedOutput": "is_valid_bst({\"val\": 5, \"left\": {\"val\": 2}, \"right\": {\"val\": 8}}) == true",
    "starterCode": "def is_valid_bst(node):\n    def check(n, lo, hi):\n        if not n: return True\n        v = n['val']\n        if not (lo < v < hi): return False\n        return check(n.get('left'), lo, v) and check(n.get('right'), ___, hi)\n    return check(node, float('-inf'), float('inf'))\n",
    "solutionCode": "def is_valid_bst(node):\n    def check(n, lo, hi):\n        if not n: return True\n        v = n['val']\n        if not (lo < v < hi): return False\n        return check(n.get('left'), lo, v) and check(n.get('right'), v, hi)\n    return check(node, float('-inf'), float('inf'))",
    "grading": {
      "mode": "function",
      "functionName": "is_valid_bst",
      "testCases": [
        {
          "args": [
            {
              "val": 5,
              "left": {
                "val": 2
              },
              "right": {
                "val": 8
              }
            }
          ],
          "expected": true,
          "description": "정상 BST"
        },
        {
          "args": [
            {
              "val": 5,
              "left": {
                "val": 2
              },
              "right": {
                "val": 4
              }
            }
          ],
          "expected": false,
          "description": "오른쪽이 5보다 작음 -> False"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "오른쪽 서브트리는 모든 값이 현재 노드 값 v보다 커야 하므로 하한을 v로 넘깁니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "트리 범위 재귀 검증 핵심 포인트",
        "body": "트리 범위 재귀 검증 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "v"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "v"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "오른쪽 서브트리는 모든 값이 현재 노드 값 v보다 커야 하므로 하한을 v로 넘깁니다.",
        "codeExample": "def is_valid_bst(node):\n    def check(n, lo, hi):\n        if not n: return True\n        v = n['val']\n        if not (lo < v < hi): return False\n        return check(n.get('left'), lo, v) and check(n.get('right'), v, hi)\n    return check(node, float('-inf'), float('inf'))"
      }
    ],
    "sourceRef": "Python 고급 4H — 트리 범위 재귀 검증",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: BST 중위 순회(오름차순 리스트)",
      "story": "이진 탐색 트리(BST) 유효성 검증의 심화 변형 문제입니다.",
      "goal": "BST를 중위 순회(left->val->right)한 리스트를 반환하는 inorder(node)를 작성하세요.",
      "providedData": "함수: inorder(...) · 입력 예시: [{\"val\": 5, \"left\": {\"val\": 2}, \"right\": {\"val\": 8}}]",
      "expectedOutput": "inorder({\"val\": 5, \"left\": {\"val\": 2}, \"right\": {\"val\": 8}}) == [2, 5, 8]",
      "starterCode": "def inorder(node):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def inorder(node):\n    if not node: return []\n    return inorder(node.get('left')) + [node['val']] + inorder(node.get('right'))",
      "grading": {
        "mode": "function",
        "functionName": "inorder",
        "testCases": [
          {
            "args": [
              {
                "val": 5,
                "left": {
                  "val": 2
                },
                "right": {
                  "val": 8
                }
              }
            ],
            "expected": [
              2,
              5,
              8
            ],
            "description": "중위 순회 [2,5,8]"
          }
        ]
      }
    }
  },
  {
    "id": "4-40",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-tree",
    "sectionTitle": "트리 · 트라이 · 유니온 파인드",
    "orderInStage": 40,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 최소 신장 트리 비용 (크루스칼 MST)",
    "conceptTag": "Kruskal · Union-Find 종합",
    "story": "모든 마을을 최소 마나 비용으로 연결하는 포털 네트워크의 최소 총 비용을 크루스칼 알고리즘으로 구하세요.",
    "goal": "노드 수 n(0..n-1)과 [u, v, cost] 리스트 edges의 최소 신장 트리(MST) 총 비용을 반환하는 mst_cost(n, edges)를 작성하세요.",
    "providedData": "함수 시그니처: mst_cost(...) · 입력 예시: [4, [[0, 1, 1], [0, 2, 4], [1, 2, 2], [2, 3, 3], [1, 3, 5]]]",
    "expectedOutput": "mst_cost(4, [[0, 1, 1], [0, 2, 4], [1, 2, 2], [2, 3, 3], [1, 3, 5]]) == 6",
    "starterCode": "def mst_cost(n, edges):\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n    total = 0\n    for u, v, w in sorted(edges, key=lambda e: ___):\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[rv] = ru\n            total += w\n    return total\n",
    "solutionCode": "def mst_cost(n, edges):\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n    total = 0\n    for u, v, w in sorted(edges, key=lambda e: e[2]):\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[rv] = ru\n            total += w\n    return total",
    "grading": {
      "mode": "function",
      "functionName": "mst_cost",
      "testCases": [
        {
          "args": [
            4,
            [
              [
                0,
                1,
                1
              ],
              [
                0,
                2,
                4
              ],
              [
                1,
                2,
                2
              ],
              [
                2,
                3,
                3
              ],
              [
                1,
                3,
                5
              ]
            ]
          ],
          "expected": 6,
          "description": "1 + 2 + 3 = 6"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "간선을 비용 e[2] 오름차순으로 정렬한 뒤 사이클이 안 생기는 간선만 선택합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "Kruskal · Union-Find 종합 핵심 포인트",
        "body": "Kruskal · Union-Find 종합 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "e[2]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "e[2]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "간선을 비용 e[2] 오름차순으로 정렬한 뒤 사이클이 안 생기는 간선만 선택합니다.",
        "codeExample": "def mst_cost(n, edges):\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n    total = 0\n    for u, v, w in sorted(edges, key=lambda e: e[2]):\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[rv] = ru\n            total += w\n    return total"
      }
    ],
    "sourceRef": "Python 고급 4H — Kruskal · Union-Find 종합",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 트리 레벨별 순회(BFS)",
      "story": "[보스] 최소 신장 트리 비용 (크루스칼 MST)의 심화 변형 문제입니다.",
      "goal": "이진 트리의 각 레벨 값 리스트(2차원)를 반환하는 level_order(root)를 작성하세요.",
      "providedData": "함수: level_order(...) · 입력 예시: [{\"val\": 1, \"left\": {\"val\": 2}, \"right\": {\"val\": 3}}]",
      "expectedOutput": "level_order({\"val\": 1, \"left\": {\"val\": 2}, \"right\": {\"val\": 3}}) == [[1], [2, 3]]",
      "starterCode": "from collections import deque\n\ndef level_order(root):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "from collections import deque\n\ndef level_order(root):\n    if not root: return []\n    q, res = deque([root]), []\n    while q:\n        lvl = []\n        for _ in range(len(q)):\n            n = q.popleft()\n            lvl.append(n['val'])\n            if n.get('left'): q.append(n['left'])\n            if n.get('right'): q.append(n['right'])\n        res.append(lvl)\n    return res",
      "grading": {
        "mode": "function",
        "functionName": "level_order",
        "testCases": [
          {
            "args": [
              {
                "val": 1,
                "left": {
                  "val": 2
                },
                "right": {
                  "val": 3
                }
              }
            ],
            "expected": [
              [
                1
              ],
              [
                2,
                3
              ]
            ],
            "description": "레벨별 순회"
          }
        ]
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "4H 수호 보스",
      "title": "Python 4H 구간 보스",
      "maxHp": 220,
      "introLine": "Kruskal · Union-Find 종합 실력을 증명해 보아라!",
      "defeatLine": "훌륭하다! 고급 관문을 완벽히 돌파했구나!",
      "dropItemIds": []
    }
  },
  {
    "id": "4-41",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-sys",
    "sectionTitle": "실전 시스템 설계 & 고급 최종 보스",
    "orderInStage": 41,
    "type": "write",
    "bossTier": "none",
    "title": "API 요청 속도 제한기 (Rate Limiter)",
    "conceptTag": "슬라이딩 윈도우 · 타임스탬프 큐",
    "story": "최근 window초 안에 최대 limit건까지만 요청을 허용하는 API 속도 제한기를 구현합니다.",
    "goal": "오름차순 요청 시각 리스트 timestamps, window, limit을 받아 각 요청 허용 여부(True/False) 리스트를 반환하는 rate_limit(timestamps, window, limit)을 작성하세요.",
    "providedData": "함수 시그니처: rate_limit(...) · 입력 예시: [[1, 2, 3, 4, 11], 10, 2]",
    "expectedOutput": "rate_limit([1, 2, 3, 4, 11], 10, 2) == [true, true, false, false, true]",
    "starterCode": "from collections import deque\n\ndef rate_limit(timestamps, window, limit):\n    q = deque()\n    out = []\n    for t in timestamps:\n        while q and q[0] <= t - window:\n            q.popleft()\n        if len(q) < limit:\n            q.append(t)\n            out.append(___)\n        else:\n            out.append(False)\n    return out\n",
    "solutionCode": "from collections import deque\n\ndef rate_limit(timestamps, window, limit):\n    q = deque()\n    out = []\n    for t in timestamps:\n        while q and q[0] <= t - window:\n            q.popleft()\n        if len(q) < limit:\n            q.append(t)\n            out.append(True)\n        else:\n            out.append(False)\n    return out",
    "grading": {
      "mode": "function",
      "functionName": "rate_limit",
      "testCases": [
        {
          "args": [
            [
              1,
              2,
              3,
              4,
              11
            ],
            10,
            2
          ],
          "expected": [
            true,
            true,
            false,
            false,
            true
          ],
          "description": "10초 내 최대 2회 허용"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "허용 시 타임스탬프를 큐에 기록하고 True를 결과에 추가합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "슬라이딩 윈도우 · 타임스탬프 큐 핵심 포인트",
        "body": "슬라이딩 윈도우 · 타임스탬프 큐 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "True"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "True"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "허용 시 타임스탬프를 큐에 기록하고 True를 결과에 추가합니다.",
        "codeExample": "from collections import deque\n\ndef rate_limit(timestamps, window, limit):\n    q = deque()\n    out = []\n    for t in timestamps:\n        while q and q[0] <= t - window:\n            q.popleft()\n        if len(q) < limit:\n            q.append(t)\n            out.append(True)\n        else:\n            out.append(False)\n    return out"
      }
    ],
    "sourceRef": "Python 고급 4I — 슬라이딩 윈도우 · 타임스탬프 큐",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 동시 접속자 최대 피크 수",
      "story": "API 요청 속도 제한기 (Rate Limiter)의 심화 변형 문제입니다.",
      "goal": "[입장, 퇴장] 로그에서 최대 동시 접속자 수를 반환하는 max_concurrent(logs)를 작성하세요.",
      "providedData": "함수: max_concurrent(...) · 입력 예시: [[[1, 5], [2, 6], [4, 8], [6, 9]]]",
      "expectedOutput": "max_concurrent([[1, 5], [2, 6], [4, 8], [6, 9]]) == 3",
      "starterCode": "def max_concurrent(logs):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def max_concurrent(logs):\n    ev = []\n    for s, e in logs: ev.append((s, 1)); ev.append((e, -1))\n    ev.sort()\n    cur = best = 0\n    for _, d in ev: cur += d; best = max(best, cur)\n    return best",
      "grading": {
        "mode": "function",
        "functionName": "max_concurrent",
        "testCases": [
          {
            "args": [
              [
                [
                  1,
                  5
                ],
                [
                  2,
                  6
                ],
                [
                  4,
                  8
                ],
                [
                  6,
                  9
                ]
              ]
            ],
            "expected": 3,
            "description": "피크 3명"
          }
        ]
      }
    }
  },
  {
    "id": "4-42",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-sys",
    "sectionTitle": "실전 시스템 설계 & 고급 최종 보스",
    "orderInStage": 42,
    "type": "write",
    "bossTier": "none",
    "title": "간이 인메모리 DB 인덱스 검색기",
    "conceptTag": "역인덱스(Inverted Index) · 집합 교집합",
    "story": "문서 목록에서 여러 검색어가 모두 포함된 문서 ID를 역인덱스로 즉시 찾습니다.",
    "goal": "문서 리스트 docs(인덱스=문서ID)와 쿼리 단어 리스트 query를 받아 query의 모든 단어를 포함하는 문서 ID 오름차순 리스트를 반환하는 search_docs(docs, query)를 작성하세요.",
    "providedData": "함수 시그니처: search_docs(...) · 입력 예시: [[\"python sql rpg\", \"java html\", \"sql python guide\"], [\"python\", \"sql\"]]",
    "expectedOutput": "search_docs([\"python sql rpg\", \"java html\", \"sql python guide\"], [\"python\", \"sql\"]) == [0, 2]",
    "starterCode": "def search_docs(docs, query):\n    inv = {}\n    for idx, text in enumerate(docs):\n        for w in text.lower().split():\n            inv.setdefault(w, set()).add(idx)\n    sets = [inv.get(q.lower(), set()) for q in query]\n    if not sets: return []\n    res = sets[0].copy()\n    for s in sets[1:]:\n        res &= ___\n    return sorted(res)\n",
    "solutionCode": "def search_docs(docs, query):\n    inv = {}\n    for idx, text in enumerate(docs):\n        for w in text.lower().split():\n            inv.setdefault(w, set()).add(idx)\n    sets = [inv.get(q.lower(), set()) for q in query]\n    if not sets: return []\n    res = sets[0].copy()\n    for s in sets[1:]:\n        res &= s\n    return sorted(res)",
    "grading": {
      "mode": "function",
      "functionName": "search_docs",
      "testCases": [
        {
          "args": [
            [
              "python sql rpg",
              "java html",
              "sql python guide"
            ],
            [
              "python",
              "sql"
            ]
          ],
          "expected": [
            0,
            2
          ],
          "description": "0번, 2번 문서 일치"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "모든 검색어가 포함되어야 하므로 집합 교집합 연산(res &= s)을 차례로 적용합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "역인덱스(Inverted Index) · 집합 교집합 핵심 포인트",
        "body": "역인덱스(Inverted Index) · 집합 교집합 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "s"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "s"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "모든 검색어가 포함되어야 하므로 집합 교집합 연산(res &= s)을 차례로 적용합니다.",
        "codeExample": "def search_docs(docs, query):\n    inv = {}\n    for idx, text in enumerate(docs):\n        for w in text.lower().split():\n            inv.setdefault(w, set()).add(idx)\n    sets = [inv.get(q.lower(), set()) for q in query]\n    if not sets: return []\n    res = sets[0].copy()\n    for s in sets[1:]:\n        res &= s\n    return sorted(res)"
      }
    ],
    "sourceRef": "Python 고급 4I — 역인덱스(Inverted Index) · 집합 교집합",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 상위 K개 키워드 자동완성",
      "story": "간이 인메모리 DB 인덱스 검색기의 심화 변형 문제입니다.",
      "goal": "검색어 후보 중 prefix로 시작하는 상위 k개(사전순)를 반환하는 autocomplete(words, prefix, k)를 작성하세요.",
      "providedData": "함수: autocomplete(...) · 입력 예시: [[\"py\", \"python\", \"pycharm\", \"java\"], \"py\", 2]",
      "expectedOutput": "autocomplete([\"py\", \"python\", \"pycharm\", \"java\"], \"py\", 2) == [\"py\", \"pycharm\"]",
      "starterCode": "def autocomplete(words, prefix, k):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def autocomplete(words, prefix, k):\n    return sorted([w for w in set(words) if w.startswith(prefix)])[:k]",
      "grading": {
        "mode": "function",
        "functionName": "autocomplete",
        "testCases": [
          {
            "args": [
              [
                "py",
                "python",
                "pycharm",
                "java"
              ],
              "py",
              2
            ],
            "expected": [
              "py",
              "pycharm"
            ],
            "description": "상위 2개"
          }
        ]
      }
    }
  },
  {
    "id": "4-43",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-sys",
    "sectionTitle": "실전 시스템 설계 & 고급 최종 보스",
    "orderInStage": 43,
    "type": "write",
    "bossTier": "none",
    "title": "작업 의존성 스케줄러 (DAG 총 소요 시간)",
    "conceptTag": "DAG · 위상정렬 + DP",
    "story": "병렬 실행 가능한 작업들과 선행 의존성이 있을 때 모든 작업을 끝내는 최소 총 시간을 구합니다.",
    "goal": "작업별 소요 시간 times(0..n-1)와 [후행, 선행] 의존성 deps가 주어질 때 전체 완료 최소 시간을 반환하는 min_project_time(times, deps)를 작성하세요.",
    "providedData": "함수 시그니처: min_project_time(...) · 입력 예시: [[3, 2, 5, 4], [[2, 0], [2, 1], [3, 2]]]",
    "expectedOutput": "min_project_time([3, 2, 5, 4], [[2, 0], [2, 1], [3, 2]]) == 12",
    "starterCode": "from collections import deque\n\ndef min_project_time(times, deps):\n    n = len(times)\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for nxt, pre in deps:\n        adj[pre].append(nxt); indeg[nxt] += 1\n    dp = times[:]\n    q = deque([i for i in range(n) if indeg[i] == 0])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            dp[v] = max(dp[v], ___)\n            indeg[v] -= 1\n            if indeg[v] == 0: q.append(v)\n    return max(dp)\n",
    "solutionCode": "from collections import deque\n\ndef min_project_time(times, deps):\n    n = len(times)\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for nxt, pre in deps:\n        adj[pre].append(nxt); indeg[nxt] += 1\n    dp = times[:]\n    q = deque([i for i in range(n) if indeg[i] == 0])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            dp[v] = max(dp[v], dp[u] + times[v])\n            indeg[v] -= 1\n            if indeg[v] == 0: q.append(v)\n    return max(dp)",
    "grading": {
      "mode": "function",
      "functionName": "min_project_time",
      "testCases": [
        {
          "args": [
            [
              3,
              2,
              5,
              4
            ],
            [
              [
                2,
                0
              ],
              [
                2,
                1
              ],
              [
                3,
                2
              ]
            ]
          ],
          "expected": 12,
          "description": "max(3,2)+5+4 = 12"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "후행 작업 v의 완료 시각은 모든 선행 작업 u 완료 시각 + times[v] 중 최댓값입니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "DAG · 위상정렬 + DP 핵심 포인트",
        "body": "DAG · 위상정렬 + DP 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "dp[u] + times[v]"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "dp[u] + times[v]"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "후행 작업 v의 완료 시각은 모든 선행 작업 u 완료 시각 + times[v] 중 최댓값입니다.",
        "codeExample": "from collections import deque\n\ndef min_project_time(times, deps):\n    n = len(times)\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for nxt, pre in deps:\n        adj[pre].append(nxt); indeg[nxt] += 1\n    dp = times[:]\n    q = deque([i for i in range(n) if indeg[i] == 0])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            dp[v] = max(dp[v], dp[u] + times[v])\n            indeg[v] -= 1\n            if indeg[v] == 0: q.append(v)\n    return max(dp)"
      }
    ],
    "sourceRef": "Python 고급 4I — DAG · 위상정렬 + DP",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 직렬 vs 병렬 실행 시간 차이",
      "story": "작업 의존성 스케줄러 (DAG 총 소요 시간)의 심화 변형 문제입니다.",
      "goal": "전체 합 sum(times)에서 병렬 완료 시간 max(times)를 뺀 절감 시간을 반환하는 saved_time(times)를 작성하세요.",
      "providedData": "함수: saved_time(...) · 입력 예시: [[3, 5, 2]]",
      "expectedOutput": "saved_time([3, 5, 2]) == 5",
      "starterCode": "def saved_time(times):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def saved_time(times):\n    return sum(times) - max(times) if times else 0",
      "grading": {
        "mode": "function",
        "functionName": "saved_time",
        "testCases": [
          {
            "args": [
              [
                3,
                5,
                2
              ]
            ],
            "expected": 5,
            "description": "10 - 5 = 5"
          }
        ]
      }
    }
  },
  {
    "id": "4-44",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-sys",
    "sectionTitle": "실전 시스템 설계 & 고급 최종 보스",
    "orderInStage": 44,
    "type": "write",
    "bossTier": "none",
    "title": "거래 원장 정산기 (최소 잔액 감사)",
    "conceptTag": "트랜잭션 상태 머신 · 예외 방어",
    "story": "송금 로그(['A','B',50])를 순서대로 처리하되 송신자 잔액이 부족한 송금은 자동 거절하고 최종 잔액 딕셔너리를 구합니다.",
    "goal": "초기 잔액 dict balances와 송금 목록 txs([[from, to, amt]])를 처리한 최종 잔액 dict를 반환하는 settle_transfers(balances, txs)를 작성하세요.",
    "providedData": "함수 시그니처: settle_transfers(...) · 입력 예시: [{\"A\": 100, \"B\": 50}, [[\"A\", \"B\", 40], [\"B\", \"A\", 200], [\"A\", \"C\", 30]]]",
    "expectedOutput": "settle_transfers({\"A\": 100, \"B\": 50}, [[\"A\", \"B\", 40], [\"B\", \"A\", 200], [\"A\", \"C\", 30]]) == {\"A\": 30, \"B\": 90, \"C\": 30}",
    "starterCode": "def settle_transfers(balances, txs):\n    bal = dict(balances)\n    for src, dst, amt in txs:\n        if amt > 0 and bal.get(src, 0) >= amt:\n            bal[src] -= amt\n            bal[dst] = ___\n    return bal\n",
    "solutionCode": "def settle_transfers(balances, txs):\n    bal = dict(balances)\n    for src, dst, amt in txs:\n        if amt > 0 and bal.get(src, 0) >= amt:\n            bal[src] -= amt\n            bal[dst] = bal.get(dst, 0) + amt\n    return bal",
    "grading": {
      "mode": "function",
      "functionName": "settle_transfers",
      "testCases": [
        {
          "args": [
            {
              "A": 100,
              "B": 50
            },
            [
              [
                "A",
                "B",
                40
              ],
              [
                "B",
                "A",
                200
              ],
              [
                "A",
                "C",
                30
              ]
            ]
          ],
          "expected": {
            "A": 30,
            "B": 90,
            "C": 30
          },
          "description": "초과 송금 거절 + 신규 수신자 C 처리"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "수신자 dst가 기존 잔액표에 없을 수도 있으므로 bal.get(dst, 0) + amt로 안전하게 더합니다."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "트랜잭션 상태 머신 · 예외 방어 핵심 포인트",
        "body": "트랜잭션 상태 머신 · 예외 방어 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "bal.get(dst, 0) + amt"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "bal.get(dst, 0) + amt"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "수신자 dst가 기존 잔액표에 없을 수도 있으므로 bal.get(dst, 0) + amt로 안전하게 더합니다.",
        "codeExample": "def settle_transfers(balances, txs):\n    bal = dict(balances)\n    for src, dst, amt in txs:\n        if amt > 0 and bal.get(src, 0) >= amt:\n            bal[src] -= amt\n            bal[dst] = bal.get(dst, 0) + amt\n    return bal"
      }
    ],
    "sourceRef": "Python 고급 4I — 트랜잭션 상태 머신 · 예외 방어",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 잔액 1위 계좌 찾기",
      "story": "거래 원장 정산기 (최소 잔액 감사)의 심화 변형 문제입니다.",
      "goal": "최종 잔액이 가장 높은(동률 시 이름순) 계좌명을 반환하는 richest_account(bal)를 작성하세요.",
      "providedData": "함수: richest_account(...) · 입력 예시: [{\"A\": 100, \"B\": 200, \"C\": 200}]",
      "expectedOutput": "richest_account({\"A\": 100, \"B\": 200, \"C\": 200}) == \"B\"",
      "starterCode": "def richest_account(bal):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def richest_account(bal):\n    return sorted(bal.items(), key=lambda x: (-x[1], x[0]))[0][0]",
      "grading": {
        "mode": "function",
        "functionName": "richest_account",
        "testCases": [
          {
            "args": [
              {
                "A": 100,
                "B": 200,
                "C": 200
              }
            ],
            "expected": "B",
            "description": "동률 시 B"
          }
        ]
      }
    }
  },
  {
    "id": "4-45",
    "version": "3.0.0",
    "subject": "python",
    "stage": 4,
    "sectionId": "py-4-sys",
    "sectionTitle": "실전 시스템 설계 & 고급 최종 보스",
    "orderInStage": 45,
    "type": "boss",
    "bossTier": "stage",
    "title": "[스테이지 4 최종 보스] PyRPG 미니 스킬 쿨타임 엔진",
    "conceptTag": "힙 · 시뮬레이션 · 종합 설계",
    "story": "스킬별 쿨타임과 공격력이 주어질 때, 매 턴 사용 가능한 스킬 중 가장 강한 스킬을 골라 총 T턴 동안 입히는 최대 누적 데미지를 계산하세요!",
    "goal": "스킬 리스트 skills([[dmg, cooldown], ...])와 총 턴 수 T를 받아(사용한 스킬은 cooldown턴 동안 재사용 불가, 예: 1턴에 cooldown=2 스킬 사용 시 4턴부터 재사용 가능) 최대 누적 데미지를 반환하는 max_skill_damage(skills, T)를 작성하세요.",
    "providedData": "함수 시그니처: max_skill_damage(...) · 입력 예시: [[[30, 2], [10, 0]], 5]",
    "expectedOutput": "max_skill_damage([[30, 2], [10, 0]], 5) == 90",
    "starterCode": "def max_skill_damage(skills, T):\n    ready_at = [1] * len(skills)\n    total = 0\n    for turn in range(1, T + 1):\n        best_i = -1\n        for i, (dmg, cd) in enumerate(skills):\n            if ready_at[i] <= turn:\n                if best_i == -1 or dmg > skills[best_i][0]:\n                    best_i = i\n        if best_i != -1:\n            dmg, cd = skills[best_i]\n            total += dmg\n            ready_at[best_i] = ___\n    return total\n",
    "solutionCode": "def max_skill_damage(skills, T):\n    ready_at = [1] * len(skills)\n    total = 0\n    for turn in range(1, T + 1):\n        best_i = -1\n        for i, (dmg, cd) in enumerate(skills):\n            if ready_at[i] <= turn:\n                if best_i == -1 or dmg > skills[best_i][0]:\n                    best_i = i\n        if best_i != -1:\n            dmg, cd = skills[best_i]\n            total += dmg\n            ready_at[best_i] = turn + cd + 1\n    return total",
    "grading": {
      "mode": "function",
      "functionName": "max_skill_damage",
      "testCases": [
        {
          "args": [
            [
              [
                30,
                2
              ],
              [
                10,
                0
              ]
            ],
            5
          ],
          "expected": 90,
          "description": "1턴 30, 2턴 10, 3턴 10, 4턴 30, 5턴 10 = 90"
        },
        {
          "args": [
            [
              [
                50,
                1
              ]
            ],
            4
          ],
          "expected": 100,
          "description": "1턴 50, 3턴 50 = 100"
        }
      ]
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 알고리즘 설계",
        "title": "핵심 접근 전략",
        "body": "turn에 쿨타임 cd인 스킬을 쓰면 다음 cd턴 동안 쉬어야 하므로 ready_at은 turn + cd + 1이 됩니다!"
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 패턴",
        "title": "힙 · 시뮬레이션 · 종합 설계 핵심 포인트",
        "body": "힙 · 시뮬레이션 · 종합 설계 패턴을 적용해 시간 복잡도와 경계 조건을 깔끔히 처리합니다.",
        "codeExample": "turn + cd + 1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "핵심 구현 줄",
        "body": "아래 핵심 코드를 빈칸(___)에 맞춰 완성해 보세요.",
        "codeExample": "turn + cd + 1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 코드와 해설",
        "body": "turn에 쿨타임 cd인 스킬을 쓰면 다음 cd턴 동안 쉬어야 하므로 ready_at은 turn + cd + 1이 됩니다!",
        "codeExample": "def max_skill_damage(skills, T):\n    ready_at = [1] * len(skills)\n    total = 0\n    for turn in range(1, T + 1):\n        best_i = -1\n        for i, (dmg, cd) in enumerate(skills):\n            if ready_at[i] <= turn:\n                if best_i == -1 or dmg > skills[best_i][0]:\n                    best_i = i\n        if best_i != -1:\n            dmg, cd = skills[best_i]\n            total += dmg\n            ready_at[best_i] = turn + cd + 1\n    return total"
      }
    ],
    "sourceRef": "Python 고급 4I — 힙 · 시뮬레이션 · 종합 설계",
    "verified": true,
    "baseXp": 250,
    "baseCoins": 250,
    "variant": {
      "titleSuffix": "변형: 턴별 데미지 로그 반환",
      "story": "[스테이지 4 최종 보스] PyRPG 미니 스킬 쿨타임 엔진의 심화 변형 문제입니다.",
      "goal": "매 턴 입힌 데미지(못 쓰면 0) 리스트를 반환하는 skill_damage_log(skills, T)를 작성하세요.",
      "providedData": "함수: skill_damage_log(...) · 입력 예시: [[[30, 2], [10, 0]], 5]",
      "expectedOutput": "skill_damage_log([[30, 2], [10, 0]], 5) == [30, 10, 10, 30, 10]",
      "starterCode": "def skill_damage_log(skills, T):\n    # 변형 문제: 직접 작성해 보세요\n    return ___\n",
      "solutionCode": "def skill_damage_log(skills, T):\n    ready = [1] * len(skills)\n    log = []\n    for turn in range(1, T + 1):\n        bi = -1\n        for i, (d, c) in enumerate(skills):\n            if ready[i] <= turn and (bi == -1 or d > skills[bi][0]): bi = i\n        if bi != -1:\n            log.append(skills[bi][0]); ready[bi] = turn + skills[bi][1] + 1\n        else: log.append(0)\n    return log",
      "grading": {
        "mode": "function",
        "functionName": "skill_damage_log",
        "testCases": [
          {
            "args": [
              [
                [
                  30,
                  2
                ],
                [
                  10,
                  0
                ]
              ],
              5
            ],
            "expected": [
              30,
              10,
              10,
              30,
              10
            ],
            "description": "5턴 로그"
          }
        ]
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "고급 심연룡 하이페리온",
      "title": "Python 4스테이지 최종 보스",
      "maxHp": 350,
      "introLine": "힙 · 시뮬레이션 · 종합 설계 실력을 증명해 보아라!",
      "defeatLine": "훌륭하다! 고급 관문을 완벽히 돌파했구나!",
      "dropItemIds": []
    }
  }
];
