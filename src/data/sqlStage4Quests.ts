import { QuestDefinition } from '../types/rpg';

export const SQL_STAGE4_QUESTS: QuestDefinition[] = [
  {
    "id": "S4-1",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-corr",
    "sectionTitle": "상관 서브쿼리 · 그룹 내 비교",
    "orderInStage": 1,
    "type": "write",
    "bossTier": "none",
    "title": "본인 부서 평균 급여 초과 모험가",
    "conceptTag": "상관 서브쿼리 (Correlated)",
    "story": "전체 평균이 아니라 '본인이 속한 부서'의 평균 급여보다 많이 받는 모험가를 찾으세요.",
    "goal": "전체 평균이 아니라 '본인이 속한 부서'의 평균 급여보다 많이 받는 모험가를 찾으세요. (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('카일', 'D001', 5100)",
    "starterCode": "SELECT M.MEMBER_NAME, M.DEPT_ID, M.GOLD_SALARY\n  FROM GUILD_MEMBER M\n WHERE M.GOLD_SALARY > (\n   SELECT AVG(M2.GOLD_SALARY) FROM GUILD_MEMBER M2 WHERE ___\n )\n ORDER BY M.GOLD_SALARY DESC;\n",
    "solutionCode": "SELECT M.MEMBER_NAME, M.DEPT_ID, M.GOLD_SALARY FROM GUILD_MEMBER M WHERE M.GOLD_SALARY > (SELECT AVG(M2.GOLD_SALARY) FROM GUILD_MEMBER M2 WHERE M2.DEPT_ID = M.DEPT_ID) ORDER BY M.GOLD_SALARY DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT M.MEMBER_NAME, M.DEPT_ID, M.GOLD_SALARY FROM GUILD_MEMBER M WHERE M.GOLD_SALARY > (SELECT AVG(M2.GOLD_SALARY) FROM GUILD_MEMBER M2 WHERE M2.DEPT_ID = M.DEPT_ID) ORDER BY M.GOLD_SALARY DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "상관 서브쿼리 (Correlated) 접근 순서",
        "body": "상관 서브쿼리 (Correlated) 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `M2.DEPT_ID = M.DEPT_ID` 입니다.",
        "codeExample": "M2.DEPT_ID = M.DEPT_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `M2.DEPT_ID = M.DEPT_ID` 를 적용해 보세요.",
        "codeExample": "M2.DEPT_ID = M.DEPT_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT M.MEMBER_NAME, M.DEPT_ID, M.GOLD_SALARY FROM GUILD_MEMBER M WHERE M.GOLD_SALARY > (SELECT AVG(M2.GOLD_SALARY) FROM GUILD_MEMBER M2 WHERE M2.DEPT_ID = M.DEPT_ID) ORDER BY M.GOLD_SALARY DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4A — 상관 서브쿼리 (Correlated)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 본인 부서 평균 급여 미만 모험가",
      "story": "본인 부서 평균 급여 초과 모험가의 심화 변형 쿼리입니다.",
      "goal": "변형: 본인 부서 평균 급여 미만 모험가 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('리아', 'D002', 3100)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT M.MEMBER_NAME, M.DEPT_ID, M.GOLD_SALARY FROM GUILD_MEMBER M WHERE M.GOLD_SALARY < (SELECT AVG(M2.GOLD_SALARY) FROM GUILD_MEMBER M2 WHERE M2.DEPT_ID = M.DEPT_ID) ORDER BY M.GOLD_SALARY ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT M.MEMBER_NAME, M.DEPT_ID, M.GOLD_SALARY FROM GUILD_MEMBER M WHERE M.GOLD_SALARY < (SELECT AVG(M2.GOLD_SALARY) FROM GUILD_MEMBER M2 WHERE M2.DEPT_ID = M.DEPT_ID) ORDER BY M.GOLD_SALARY ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-2",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-corr",
    "sectionTitle": "상관 서브쿼리 · 그룹 내 비교",
    "orderInStage": 2,
    "type": "write",
    "bossTier": "none",
    "title": "카테고리별 최고가 물품 (상관 MAX)",
    "conceptTag": "상관 MAX 서브쿼리",
    "story": "각 카테고리 안에서 가격이 가장 비싼 물품만 상관 서브쿼리로 조회하세요.",
    "goal": "각 카테고리 안에서 가격이 가장 비싼 물품만 상관 서브쿼리로 조회하세요. (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('WEAPON', '별빛 지팡이', 1200)",
    "starterCode": "SELECT I.CATEGORY, I.ITEM_NAME, I.PRICE\n  FROM GUILD_ITEM I\n WHERE I.PRICE = (\n   SELECT MAX(I2.PRICE) FROM GUILD_ITEM I2 WHERE ___\n )\n ORDER BY I.PRICE DESC;\n",
    "solutionCode": "SELECT I.CATEGORY, I.ITEM_NAME, I.PRICE FROM GUILD_ITEM I WHERE I.PRICE = (SELECT MAX(I2.PRICE) FROM GUILD_ITEM I2 WHERE I2.CATEGORY = I.CATEGORY) ORDER BY I.PRICE DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT I.CATEGORY, I.ITEM_NAME, I.PRICE FROM GUILD_ITEM I WHERE I.PRICE = (SELECT MAX(I2.PRICE) FROM GUILD_ITEM I2 WHERE I2.CATEGORY = I.CATEGORY) ORDER BY I.PRICE DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "상관 MAX 서브쿼리 접근 순서",
        "body": "상관 MAX 서브쿼리 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `I2.CATEGORY = I.CATEGORY` 입니다.",
        "codeExample": "I2.CATEGORY = I.CATEGORY"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `I2.CATEGORY = I.CATEGORY` 를 적용해 보세요.",
        "codeExample": "I2.CATEGORY = I.CATEGORY"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT I.CATEGORY, I.ITEM_NAME, I.PRICE FROM GUILD_ITEM I WHERE I.PRICE = (SELECT MAX(I2.PRICE) FROM GUILD_ITEM I2 WHERE I2.CATEGORY = I.CATEGORY) ORDER BY I.PRICE DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4A — 상관 MAX 서브쿼리",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 카테고리별 최저가 물품",
      "story": "카테고리별 최고가 물품 (상관 MAX)의 심화 변형 쿼리입니다.",
      "goal": "변형: 카테고리별 최저가 물품 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('POTION', '체력 물약', 120)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT I.CATEGORY, I.ITEM_NAME, I.PRICE FROM GUILD_ITEM I WHERE I.PRICE = (SELECT MIN(I2.PRICE) FROM GUILD_ITEM I2 WHERE I2.CATEGORY = I.CATEGORY) ORDER BY I.PRICE ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT I.CATEGORY, I.ITEM_NAME, I.PRICE FROM GUILD_ITEM I WHERE I.PRICE = (SELECT MIN(I2.PRICE) FROM GUILD_ITEM I2 WHERE I2.CATEGORY = I.CATEGORY) ORDER BY I.PRICE ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-3",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-corr",
    "sectionTitle": "상관 서브쿼리 · 그룹 내 비교",
    "orderInStage": 3,
    "type": "write",
    "bossTier": "none",
    "title": "과목 평균보다 높은 점수를 받은 학생",
    "conceptTag": "상관 서브쿼리 · 성적 비교",
    "story": "각 과목(파이썬/SQL)의 과목 평균을 넘는 학생·과목·점수를 조회하세요.",
    "goal": "각 과목(파이썬/SQL)의 과목 평균을 넘는 학생·과목·점수를 조회하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('SQL', '김현철', 85)",
    "starterCode": "SELECT A.SUBJECT, A.STUDENT_NAME, A.SCORE\n  FROM ACADEMY_SCORE A\n WHERE A.SCORE > (\n   SELECT AVG(A2.SCORE) FROM ACADEMY_SCORE A2 WHERE ___\n )\n ORDER BY A.SUBJECT ASC, A.SCORE DESC;\n",
    "solutionCode": "SELECT A.SUBJECT, A.STUDENT_NAME, A.SCORE FROM ACADEMY_SCORE A WHERE A.SCORE > (SELECT AVG(A2.SCORE) FROM ACADEMY_SCORE A2 WHERE A2.SUBJECT = A.SUBJECT) ORDER BY A.SUBJECT ASC, A.SCORE DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT A.SUBJECT, A.STUDENT_NAME, A.SCORE FROM ACADEMY_SCORE A WHERE A.SCORE > (SELECT AVG(A2.SCORE) FROM ACADEMY_SCORE A2 WHERE A2.SUBJECT = A.SUBJECT) ORDER BY A.SUBJECT ASC, A.SCORE DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "상관 서브쿼리 · 성적 비교 접근 순서",
        "body": "상관 서브쿼리 · 성적 비교 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `A2.SUBJECT = A.SUBJECT` 입니다.",
        "codeExample": "A2.SUBJECT = A.SUBJECT"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `A2.SUBJECT = A.SUBJECT` 를 적용해 보세요.",
        "codeExample": "A2.SUBJECT = A.SUBJECT"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT A.SUBJECT, A.STUDENT_NAME, A.SCORE FROM ACADEMY_SCORE A WHERE A.SCORE > (SELECT AVG(A2.SCORE) FROM ACADEMY_SCORE A2 WHERE A2.SUBJECT = A.SUBJECT) ORDER BY A.SUBJECT ASC, A.SCORE DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4A — 상관 서브쿼리 · 성적 비교",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 과목 평균 미만 학생",
      "story": "과목 평균보다 높은 점수를 받은 학생의 심화 변형 쿼리입니다.",
      "goal": "변형: 과목 평균 미만 학생 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('SQL', '박나선', 60)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT A.SUBJECT, A.STUDENT_NAME, A.SCORE FROM ACADEMY_SCORE A WHERE A.SCORE < (SELECT AVG(A2.SCORE) FROM ACADEMY_SCORE A2 WHERE A2.SUBJECT = A.SUBJECT) ORDER BY A.SUBJECT ASC, A.SCORE ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT A.SUBJECT, A.STUDENT_NAME, A.SCORE FROM ACADEMY_SCORE A WHERE A.SCORE < (SELECT AVG(A2.SCORE) FROM ACADEMY_SCORE A2 WHERE A2.SUBJECT = A.SUBJECT) ORDER BY A.SUBJECT ASC, A.SCORE ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-4",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-corr",
    "sectionTitle": "상관 서브쿼리 · 그룹 내 비교",
    "orderInStage": 4,
    "type": "write",
    "bossTier": "none",
    "title": "상품 평균 평점보다 낮은 악성 리뷰 찾기",
    "conceptTag": "상관 서브쿼리 · 리뷰 이상치",
    "story": "같은 상품의 평균 평점보다 낮은 점수를 남긴 리뷰를 찾아내세요.",
    "goal": "같은 상품의 평균 평점보다 낮은 점수를 남긴 리뷰를 찾아내세요. (기대 결과: 2행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 2행 · 첫 행 예시: ('R002', 'I001', 4)",
    "starterCode": "SELECT R.REVIEW_ID, R.ITEM_ID, R.RATING\n  FROM GUILD_REVIEW R\n WHERE R.RATING < (\n   SELECT AVG(R2.RATING) FROM GUILD_REVIEW R2 WHERE ___\n )\n ORDER BY R.REVIEW_ID ASC;\n",
    "solutionCode": "SELECT R.REVIEW_ID, R.ITEM_ID, R.RATING FROM GUILD_REVIEW R WHERE R.RATING < (SELECT AVG(R2.RATING) FROM GUILD_REVIEW R2 WHERE R2.ITEM_ID = R.ITEM_ID) ORDER BY R.REVIEW_ID ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT R.REVIEW_ID, R.ITEM_ID, R.RATING FROM GUILD_REVIEW R WHERE R.RATING < (SELECT AVG(R2.RATING) FROM GUILD_REVIEW R2 WHERE R2.ITEM_ID = R.ITEM_ID) ORDER BY R.REVIEW_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "상관 서브쿼리 · 리뷰 이상치 접근 순서",
        "body": "상관 서브쿼리 · 리뷰 이상치 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `R2.ITEM_ID = R.ITEM_ID` 입니다.",
        "codeExample": "R2.ITEM_ID = R.ITEM_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `R2.ITEM_ID = R.ITEM_ID` 를 적용해 보세요.",
        "codeExample": "R2.ITEM_ID = R.ITEM_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT R.REVIEW_ID, R.ITEM_ID, R.RATING FROM GUILD_REVIEW R WHERE R.RATING < (SELECT AVG(R2.RATING) FROM GUILD_REVIEW R2 WHERE R2.ITEM_ID = R.ITEM_ID) ORDER BY R.REVIEW_ID ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4A — 상관 서브쿼리 · 리뷰 이상치",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 상품 평균 평점 초과 호평 리뷰",
      "story": "상품 평균 평점보다 낮은 악성 리뷰 찾기의 심화 변형 쿼리입니다.",
      "goal": "변형: 상품 평균 평점 초과 호평 리뷰 조건에 맞는 SQL을 작성하세요. (기대 결과: 2행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 2행 · 첫 행 예시: ('R001', 'I001', 5)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT R.REVIEW_ID, R.ITEM_ID, R.RATING FROM GUILD_REVIEW R WHERE R.RATING > (SELECT AVG(R2.RATING) FROM GUILD_REVIEW R2 WHERE R2.ITEM_ID = R.ITEM_ID) ORDER BY R.REVIEW_ID ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT R.REVIEW_ID, R.ITEM_ID, R.RATING FROM GUILD_REVIEW R WHERE R.RATING > (SELECT AVG(R2.RATING) FROM GUILD_REVIEW R2 WHERE R2.ITEM_ID = R.ITEM_ID) ORDER BY R.REVIEW_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-5",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-corr",
    "sectionTitle": "상관 서브쿼리 · 그룹 내 비교",
    "orderInStage": 5,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 회원별 본인 최고가 주문 내역",
    "conceptTag": "상관 서브쿼리 종합",
    "story": "주문을 남긴 각 회원이 결제한 주문 중 본인 최고 금액 주문 행만 상관 서브쿼리로 뽑으세요.",
    "goal": "주문을 남긴 각 회원이 결제한 주문 중 본인 최고 금액 주문 행만 상관 서브쿼리로 뽑으세요. (기대 결과: 5행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 5행 · 첫 행 예시: ('M001', 'O001', 850)",
    "starterCode": "SELECT O.MEMBER_ID, O.ORDER_ID, O.ORDER_PRICE\n  FROM GUILD_ORDER O\n WHERE O.ORDER_PRICE = (\n   SELECT MAX(O2.ORDER_PRICE) FROM GUILD_ORDER O2 WHERE ___\n )\n ORDER BY O.MEMBER_ID ASC;\n",
    "solutionCode": "SELECT O.MEMBER_ID, O.ORDER_ID, O.ORDER_PRICE FROM GUILD_ORDER O WHERE O.ORDER_PRICE = (SELECT MAX(O2.ORDER_PRICE) FROM GUILD_ORDER O2 WHERE O2.MEMBER_ID = O.MEMBER_ID) ORDER BY O.MEMBER_ID ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT O.MEMBER_ID, O.ORDER_ID, O.ORDER_PRICE FROM GUILD_ORDER O WHERE O.ORDER_PRICE = (SELECT MAX(O2.ORDER_PRICE) FROM GUILD_ORDER O2 WHERE O2.MEMBER_ID = O.MEMBER_ID) ORDER BY O.MEMBER_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "상관 서브쿼리 종합 접근 순서",
        "body": "상관 서브쿼리 종합 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `O2.MEMBER_ID = O.MEMBER_ID` 입니다.",
        "codeExample": "O2.MEMBER_ID = O.MEMBER_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `O2.MEMBER_ID = O.MEMBER_ID` 를 적용해 보세요.",
        "codeExample": "O2.MEMBER_ID = O.MEMBER_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT O.MEMBER_ID, O.ORDER_ID, O.ORDER_PRICE FROM GUILD_ORDER O WHERE O.ORDER_PRICE = (SELECT MAX(O2.ORDER_PRICE) FROM GUILD_ORDER O2 WHERE O2.MEMBER_ID = O.MEMBER_ID) ORDER BY O.MEMBER_ID ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4A — 상관 서브쿼리 종합",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 회원별 가장 최근 주문 행",
      "story": "[보스] 회원별 본인 최고가 주문 내역의 심화 변형 쿼리입니다.",
      "goal": "변형: 회원별 가장 최근 주문 행 조건에 맞는 SQL을 작성하세요. (기대 결과: 5행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 5행 · 첫 행 예시: ('M001', 'O002', 120)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT O.MEMBER_ID, O.ORDER_ID, O.ORDER_PRICE FROM GUILD_ORDER O WHERE O.ORDER_DATE = (SELECT MAX(O2.ORDER_DATE) FROM GUILD_ORDER O2 WHERE O2.MEMBER_ID = O.MEMBER_ID) ORDER BY O.MEMBER_ID ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT O.MEMBER_ID, O.ORDER_ID, O.ORDER_PRICE FROM GUILD_ORDER O WHERE O.ORDER_DATE = (SELECT MAX(O2.ORDER_DATE) FROM GUILD_ORDER O2 WHERE O2.MEMBER_ID = O.MEMBER_ID) ORDER BY O.MEMBER_ID ASC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "SQL S4A 심연 보스",
      "title": "SQL S4A 구간 보스",
      "maxHp": 220,
      "introLine": "상관 서브쿼리 종합 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-6",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-lag",
    "sectionTitle": "윈도우 LAG · LEAD · 시계열 증감",
    "orderInStage": 6,
    "type": "write",
    "bossTier": "none",
    "title": "직전 주문 금액과 차이 비교 (LAG)",
    "conceptTag": "LAG() OVER",
    "story": "주문 날짜순으로 직전 주문액(PREV_PRICE)과 현재 주문액의 증감을 비교하세요.",
    "goal": "주문 날짜순으로 직전 주문액(PREV_PRICE)과 현재 주문액의 증감을 비교하세요. (기대 결과: 7행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 7행 · 첫 행 예시: ('O001', '20260110', 850, 0)",
    "starterCode": "SELECT ORDER_ID, ORDER_DATE, ORDER_PRICE\n     , LAG(___, 1, 0) OVER (ORDER BY ORDER_DATE, ORDER_ID) AS PREV_PRICE\n  FROM GUILD_ORDER\n ORDER BY ORDER_DATE ASC, ORDER_ID ASC;\n",
    "solutionCode": "SELECT ORDER_ID, ORDER_DATE, ORDER_PRICE, LAG(ORDER_PRICE, 1, 0) OVER (ORDER BY ORDER_DATE, ORDER_ID) AS PREV_PRICE FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT ORDER_ID, ORDER_DATE, ORDER_PRICE, LAG(ORDER_PRICE, 1, 0) OVER (ORDER BY ORDER_DATE, ORDER_ID) AS PREV_PRICE FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "LAG() OVER 접근 순서",
        "body": "LAG() OVER 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `ORDER_PRICE` 입니다.",
        "codeExample": "ORDER_PRICE"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `ORDER_PRICE` 를 적용해 보세요.",
        "codeExample": "ORDER_PRICE"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT ORDER_ID, ORDER_DATE, ORDER_PRICE, LAG(ORDER_PRICE, 1, 0) OVER (ORDER BY ORDER_DATE, ORDER_ID) AS PREV_PRICE FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4B — LAG() OVER",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 직전 주문 대비 증감액",
      "story": "직전 주문 금액과 차이 비교 (LAG)의 심화 변형 쿼리입니다.",
      "goal": "변형: 직전 주문 대비 증감액 조건에 맞는 SQL을 작성하세요. (기대 결과: 7행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 7행 · 첫 행 예시: ('O001', '20260110', 850, 850)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT ORDER_ID, ORDER_DATE, ORDER_PRICE, ORDER_PRICE - LAG(ORDER_PRICE, 1, 0) OVER (ORDER BY ORDER_DATE, ORDER_ID) AS DIFF_PRICE FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT ORDER_ID, ORDER_DATE, ORDER_PRICE, ORDER_PRICE - LAG(ORDER_PRICE, 1, 0) OVER (ORDER BY ORDER_DATE, ORDER_ID) AS DIFF_PRICE FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-7",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-lag",
    "sectionTitle": "윈도우 LAG · LEAD · 시계열 증감",
    "orderInStage": 7,
    "type": "write",
    "bossTier": "none",
    "title": "다음 주문 날짜 확인하기 (LEAD)",
    "conceptTag": "LEAD() OVER",
    "story": "주문일순으로 바로 다음 주문 날짜(NEXT_DATE, 없으면 'END')를 나란히 표시하세요.",
    "goal": "주문일순으로 바로 다음 주문 날짜(NEXT_DATE, 없으면 'END')를 나란히 표시하세요. (기대 결과: 7행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 7행 · 첫 행 예시: ('O001', '20260110', '20260115')",
    "starterCode": "SELECT ORDER_ID, ORDER_DATE\n     , LEAD(ORDER_DATE, 1, ___) OVER (ORDER BY ORDER_DATE, ORDER_ID) AS NEXT_DATE\n  FROM GUILD_ORDER\n ORDER BY ORDER_DATE ASC, ORDER_ID ASC;\n",
    "solutionCode": "SELECT ORDER_ID, ORDER_DATE, LEAD(ORDER_DATE, 1, 'END') OVER (ORDER BY ORDER_DATE, ORDER_ID) AS NEXT_DATE FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT ORDER_ID, ORDER_DATE, LEAD(ORDER_DATE, 1, 'END') OVER (ORDER BY ORDER_DATE, ORDER_ID) AS NEXT_DATE FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "LEAD() OVER 접근 순서",
        "body": "LEAD() OVER 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `'END'` 입니다.",
        "codeExample": "'END'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `'END'` 를 적용해 보세요.",
        "codeExample": "'END'"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT ORDER_ID, ORDER_DATE, LEAD(ORDER_DATE, 1, 'END') OVER (ORDER BY ORDER_DATE, ORDER_ID) AS NEXT_DATE FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4B — LEAD() OVER",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 다음 주문 금액 확인",
      "story": "다음 주문 날짜 확인하기 (LEAD)의 심화 변형 쿼리입니다.",
      "goal": "변형: 다음 주문 금액 확인 조건에 맞는 SQL을 작성하세요. (기대 결과: 7행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 7행 · 첫 행 예시: ('O001', 850, 120)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT ORDER_ID, ORDER_PRICE, LEAD(ORDER_PRICE, 1, 0) OVER (ORDER BY ORDER_DATE, ORDER_ID) AS NEXT_PRICE FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT ORDER_ID, ORDER_PRICE, LEAD(ORDER_PRICE, 1, 0) OVER (ORDER BY ORDER_DATE, ORDER_ID) AS NEXT_PRICE FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-8",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-lag",
    "sectionTitle": "윈도우 LAG · LEAD · 시계열 증감",
    "orderInStage": 8,
    "type": "write",
    "bossTier": "none",
    "title": "월별 매출 전월 대비 증감액 (CTE + LAG)",
    "conceptTag": "CTE + LAG 시계열",
    "story": "월별(YYYYMM) 총 매출을 구한 뒤 전월 매출 대비 증감액(DIFF_MON)을 산출하세요.",
    "goal": "월별(YYYYMM) 총 매출을 구한 뒤 전월 매출 대비 증감액(DIFF_MON)을 산출하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('202601', 970, 970)",
    "starterCode": "WITH M AS (\n  SELECT SUBSTR(ORDER_DATE,1,6) AS YM, SUM(ORDER_PRICE) AS SALES\n    FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)\n)\nSELECT YM, SALES\n     , SALES - LAG(SALES, 1, 0) OVER (ORDER BY ___) AS DIFF_MON\n  FROM M\n ORDER BY YM ASC;\n",
    "solutionCode": "WITH M AS (SELECT SUBSTR(ORDER_DATE,1,6) AS YM, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)) SELECT YM, SALES, SALES - LAG(SALES, 1, 0) OVER (ORDER BY YM) AS DIFF_MON FROM M ORDER BY YM ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH M AS (SELECT SUBSTR(ORDER_DATE,1,6) AS YM, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)) SELECT YM, SALES, SALES - LAG(SALES, 1, 0) OVER (ORDER BY YM) AS DIFF_MON FROM M ORDER BY YM ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE + LAG 시계열 접근 순서",
        "body": "CTE + LAG 시계열 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `YM` 입니다.",
        "codeExample": "YM"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `YM` 를 적용해 보세요.",
        "codeExample": "YM"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH M AS (SELECT SUBSTR(ORDER_DATE,1,6) AS YM, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)) SELECT YM, SALES, SALES - LAG(SALES, 1, 0) OVER (ORDER BY YM) AS DIFF_MON FROM M ORDER BY YM ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4B — CTE + LAG 시계열",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 월별 주문 건수 전월 대비 증감",
      "story": "월별 매출 전월 대비 증감액 (CTE + LAG)의 심화 변형 쿼리입니다.",
      "goal": "변형: 월별 주문 건수 전월 대비 증감 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('202601', 2, 2)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH M AS (SELECT SUBSTR(ORDER_DATE,1,6) AS YM, COUNT(*) AS CNT FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)) SELECT YM, CNT, CNT - LAG(CNT, 1, 0) OVER (ORDER BY YM) AS DIFF_CNT FROM M ORDER BY YM ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH M AS (SELECT SUBSTR(ORDER_DATE,1,6) AS YM, COUNT(*) AS CNT FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)) SELECT YM, CNT, CNT - LAG(CNT, 1, 0) OVER (ORDER BY YM) AS DIFF_CNT FROM M ORDER BY YM ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-9",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-lag",
    "sectionTitle": "윈도우 LAG · LEAD · 시계열 증감",
    "orderInStage": 9,
    "type": "write",
    "bossTier": "none",
    "title": "회원별 직전 주문 대비 구매액 변화",
    "conceptTag": "LAG PARTITION BY",
    "story": "같은 회원의 이전 주문과 비교해 금액 변화를 추적하세요.",
    "goal": "같은 회원의 이전 주문과 비교해 금액 변화를 추적하세요. (기대 결과: 7행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 7행 · 첫 행 예시: ('M001', 'O001', 850, 0)",
    "starterCode": "SELECT MEMBER_ID, ORDER_ID, ORDER_PRICE\n     , LAG(ORDER_PRICE, 1, 0) OVER (PARTITION BY ___ ORDER BY ORDER_DATE, ORDER_ID) AS PREV_AMT\n  FROM GUILD_ORDER\n ORDER BY MEMBER_ID ASC, ORDER_DATE ASC;\n",
    "solutionCode": "SELECT MEMBER_ID, ORDER_ID, ORDER_PRICE, LAG(ORDER_PRICE, 1, 0) OVER (PARTITION BY MEMBER_ID ORDER BY ORDER_DATE, ORDER_ID) AS PREV_AMT FROM GUILD_ORDER ORDER BY MEMBER_ID ASC, ORDER_DATE ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT MEMBER_ID, ORDER_ID, ORDER_PRICE, LAG(ORDER_PRICE, 1, 0) OVER (PARTITION BY MEMBER_ID ORDER BY ORDER_DATE, ORDER_ID) AS PREV_AMT FROM GUILD_ORDER ORDER BY MEMBER_ID ASC, ORDER_DATE ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "LAG PARTITION BY 접근 순서",
        "body": "LAG PARTITION BY 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `MEMBER_ID` 입니다.",
        "codeExample": "MEMBER_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `MEMBER_ID` 를 적용해 보세요.",
        "codeExample": "MEMBER_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT MEMBER_ID, ORDER_ID, ORDER_PRICE, LAG(ORDER_PRICE, 1, 0) OVER (PARTITION BY MEMBER_ID ORDER BY ORDER_DATE, ORDER_ID) AS PREV_AMT FROM GUILD_ORDER ORDER BY MEMBER_ID ASC, ORDER_DATE ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4B — LAG PARTITION BY",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 회원별 직전 주문일 표시",
      "story": "회원별 직전 주문 대비 구매액 변화의 심화 변형 쿼리입니다.",
      "goal": "변형: 회원별 직전 주문일 표시 조건에 맞는 SQL을 작성하세요. (기대 결과: 7행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 7행 · 첫 행 예시: ('M001', 'O001', '20260110', 'FIRST')",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT MEMBER_ID, ORDER_ID, ORDER_DATE, LAG(ORDER_DATE, 1, 'FIRST') OVER (PARTITION BY MEMBER_ID ORDER BY ORDER_DATE, ORDER_ID) AS PREV_DATE FROM GUILD_ORDER ORDER BY MEMBER_ID ASC, ORDER_DATE ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT MEMBER_ID, ORDER_ID, ORDER_DATE, LAG(ORDER_DATE, 1, 'FIRST') OVER (PARTITION BY MEMBER_ID ORDER BY ORDER_DATE, ORDER_ID) AS PREV_DATE FROM GUILD_ORDER ORDER BY MEMBER_ID ASC, ORDER_DATE ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-10",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-lag",
    "sectionTitle": "윈도우 LAG · LEAD · 시계열 증감",
    "orderInStage": 10,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 급여 순위 바로 위 사람과의 격차",
    "conceptTag": "LAG · 급여 사다리 분석",
    "story": "급여 내림차순으로 정렬했을 때 바로 윗 순위 모험가와의 급여 차액(GAP_ABOVE, 1위는 0)을 구하세요.",
    "goal": "급여 내림차순으로 정렬했을 때 바로 윗 순위 모험가와의 급여 차액(GAP_ABOVE, 1위는 0)을 구하세요. (기대 결과: 8행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 8행 · 첫 행 예시: ('카일', 5100, 0)",
    "starterCode": "SELECT MEMBER_NAME, GOLD_SALARY\n     , NVL(LAG(GOLD_SALARY) OVER (ORDER BY ___) - GOLD_SALARY, 0) AS GAP_ABOVE\n  FROM GUILD_MEMBER\n ORDER BY GOLD_SALARY DESC;\n",
    "solutionCode": "SELECT MEMBER_NAME, GOLD_SALARY, NVL(LAG(GOLD_SALARY) OVER (ORDER BY GOLD_SALARY DESC) - GOLD_SALARY, 0) AS GAP_ABOVE FROM GUILD_MEMBER ORDER BY GOLD_SALARY DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT MEMBER_NAME, GOLD_SALARY, NVL(LAG(GOLD_SALARY) OVER (ORDER BY GOLD_SALARY DESC) - GOLD_SALARY, 0) AS GAP_ABOVE FROM GUILD_MEMBER ORDER BY GOLD_SALARY DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "LAG · 급여 사다리 분석 접근 순서",
        "body": "LAG · 급여 사다리 분석 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `GOLD_SALARY DESC` 입니다.",
        "codeExample": "GOLD_SALARY DESC"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `GOLD_SALARY DESC` 를 적용해 보세요.",
        "codeExample": "GOLD_SALARY DESC"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT MEMBER_NAME, GOLD_SALARY, NVL(LAG(GOLD_SALARY) OVER (ORDER BY GOLD_SALARY DESC) - GOLD_SALARY, 0) AS GAP_ABOVE FROM GUILD_MEMBER ORDER BY GOLD_SALARY DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4B — LAG · 급여 사다리 분석",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 바로 아래 순위와의 급여 차액",
      "story": "[보스] 급여 순위 바로 위 사람과의 격차의 심화 변형 쿼리입니다.",
      "goal": "변형: 바로 아래 순위와의 급여 차액 조건에 맞는 SQL을 작성하세요. (기대 결과: 8행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 8행 · 첫 행 예시: ('카일', 5100, 300)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT MEMBER_NAME, GOLD_SALARY, NVL(GOLD_SALARY - LEAD(GOLD_SALARY) OVER (ORDER BY GOLD_SALARY DESC), 0) AS GAP_BELOW FROM GUILD_MEMBER ORDER BY GOLD_SALARY DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT MEMBER_NAME, GOLD_SALARY, NVL(GOLD_SALARY - LEAD(GOLD_SALARY) OVER (ORDER BY GOLD_SALARY DESC), 0) AS GAP_BELOW FROM GUILD_MEMBER ORDER BY GOLD_SALARY DESC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "SQL S4B 심연 보스",
      "title": "SQL S4B 구간 보스",
      "maxHp": 220,
      "introLine": "LAG · 급여 사다리 분석 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-11",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-win",
    "sectionTitle": "윈도우 비율 · 이동합 · FIRST/LAST_VALUE",
    "orderInStage": 11,
    "type": "write",
    "bossTier": "none",
    "title": "전체 매출 대비 채널별 매출 비중(%) (OVER)",
    "conceptTag": "SUM() OVER() 비율",
    "story": "서브쿼리 없이 윈도우 SUM(SALES) OVER()로 각 채널의 매출 비중(%)을 구하세요.",
    "goal": "서브쿼리 없이 윈도우 SUM(SALES) OVER()로 각 채널의 매출 비중(%)을 구하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('GUILD_APP', 2530, 67.1)",
    "starterCode": "WITH C AS (SELECT CHANNEL, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY CHANNEL)\nSELECT CHANNEL, SALES\n     , ROUND(100.0 * SALES / SUM(SALES) OVER (___), 1) AS PCT\n  FROM C\n ORDER BY SALES DESC;\n",
    "solutionCode": "WITH C AS (SELECT CHANNEL, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY CHANNEL) SELECT CHANNEL, SALES, ROUND(100.0 * SALES / SUM(SALES) OVER (), 1) AS PCT FROM C ORDER BY SALES DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH C AS (SELECT CHANNEL, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY CHANNEL) SELECT CHANNEL, SALES, ROUND(100.0 * SALES / SUM(SALES) OVER (), 1) AS PCT FROM C ORDER BY SALES DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "SUM() OVER() 비율 접근 순서",
        "body": "SUM() OVER() 비율 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `빈 괄호 OVER ()` 입니다.",
        "codeExample": "빈 괄호 OVER ()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `빈 괄호 OVER ()` 를 적용해 보세요.",
        "codeExample": "빈 괄호 OVER ()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH C AS (SELECT CHANNEL, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY CHANNEL) SELECT CHANNEL, SALES, ROUND(100.0 * SALES / SUM(SALES) OVER (), 1) AS PCT FROM C ORDER BY SALES DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4C — SUM() OVER() 비율",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 부서별 급여 총액 비중(%)",
      "story": "전체 매출 대비 채널별 매출 비중(%) (OVER)의 심화 변형 쿼리입니다.",
      "goal": "변형: 부서별 급여 총액 비중(%) 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('D001', 9100, 27.6)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH C AS (SELECT DEPT_ID, SUM(GOLD_SALARY) AS TOT FROM GUILD_MEMBER GROUP BY DEPT_ID) SELECT DEPT_ID, TOT, ROUND(100.0 * TOT / SUM(TOT) OVER (), 1) AS PCT FROM C ORDER BY TOT DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH C AS (SELECT DEPT_ID, SUM(GOLD_SALARY) AS TOT FROM GUILD_MEMBER GROUP BY DEPT_ID) SELECT DEPT_ID, TOT, ROUND(100.0 * TOT / SUM(TOT) OVER (), 1) AS PCT FROM C ORDER BY TOT DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-12",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-win",
    "sectionTitle": "윈도우 비율 · 이동합 · FIRST/LAST_VALUE",
    "orderInStage": 12,
    "type": "write",
    "bossTier": "none",
    "title": "부서 내 급여 비중(%) 계산",
    "conceptTag": "SUM() OVER (PARTITION BY)",
    "story": "각 모험가의 급여가 본인 소속 부서 총 급여에서 차지하는 비중(%)을 구하세요.",
    "goal": "각 모험가의 급여가 본인 소속 부서 총 급여에서 차지하는 비중(%)을 구하세요. (기대 결과: 8행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 8행 · 첫 행 예시: ('D001', '카일', 5100, 56.0)",
    "starterCode": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY\n     , ROUND(100.0 * GOLD_SALARY / SUM(GOLD_SALARY) OVER (PARTITION BY ___), 1) AS DEPT_PCT\n  FROM GUILD_MEMBER\n ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;\n",
    "solutionCode": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY, ROUND(100.0 * GOLD_SALARY / SUM(GOLD_SALARY) OVER (PARTITION BY DEPT_ID), 1) AS DEPT_PCT FROM GUILD_MEMBER ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY, ROUND(100.0 * GOLD_SALARY / SUM(GOLD_SALARY) OVER (PARTITION BY DEPT_ID), 1) AS DEPT_PCT FROM GUILD_MEMBER ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "SUM() OVER (PARTITION BY) 접근 순서",
        "body": "SUM() OVER (PARTITION BY) 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `DEPT_ID` 입니다.",
        "codeExample": "DEPT_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `DEPT_ID` 를 적용해 보세요.",
        "codeExample": "DEPT_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY, ROUND(100.0 * GOLD_SALARY / SUM(GOLD_SALARY) OVER (PARTITION BY DEPT_ID), 1) AS DEPT_PCT FROM GUILD_MEMBER ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4C — SUM() OVER (PARTITION BY)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 본인 부서 평균 급여와의 차이",
      "story": "부서 내 급여 비중(%) 계산의 심화 변형 쿼리입니다.",
      "goal": "변형: 본인 부서 평균 급여와의 차이 조건에 맞는 SQL을 작성하세요. (기대 결과: 8행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 8행 · 첫 행 예시: ('D001', '카일', 5100, 550.0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY, ROUND(GOLD_SALARY - AVG(GOLD_SALARY) OVER (PARTITION BY DEPT_ID)) AS DIFF_DEPT_AVG FROM GUILD_MEMBER ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY, ROUND(GOLD_SALARY - AVG(GOLD_SALARY) OVER (PARTITION BY DEPT_ID)) AS DIFF_DEPT_AVG FROM GUILD_MEMBER ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-13",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-win",
    "sectionTitle": "윈도우 비율 · 이동합 · FIRST/LAST_VALUE",
    "orderInStage": 13,
    "type": "write",
    "bossTier": "none",
    "title": "최근 3건 이동 평균 주문액 (ROWS BETWEEN)",
    "conceptTag": "ROWS BETWEEN 2 PRECEDING AND CURRENT ROW",
    "story": "주문 날짜순으로 현재 주문과 직전 2건(최대 3건)의 이동 평균 주문액을 구하세요.",
    "goal": "주문 날짜순으로 현재 주문과 직전 2건(최대 3건)의 이동 평균 주문액을 구하세요. (기대 결과: 7행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 7행 · 첫 행 예시: ('O001', '20260110', 850, 850.0)",
    "starterCode": "SELECT ORDER_ID, ORDER_DATE, ORDER_PRICE\n     , ROUND(AVG(ORDER_PRICE) OVER (ORDER BY ORDER_DATE, ORDER_ID ROWS BETWEEN ___ PRECEDING AND CURRENT ROW), 1) AS MA3\n  FROM GUILD_ORDER\n ORDER BY ORDER_DATE ASC, ORDER_ID ASC;\n",
    "solutionCode": "SELECT ORDER_ID, ORDER_DATE, ORDER_PRICE, ROUND(AVG(ORDER_PRICE) OVER (ORDER BY ORDER_DATE, ORDER_ID ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS MA3 FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT ORDER_ID, ORDER_DATE, ORDER_PRICE, ROUND(AVG(ORDER_PRICE) OVER (ORDER BY ORDER_DATE, ORDER_ID ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS MA3 FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "ROWS BETWEEN 2 PRECEDING AND CURRENT ROW 접근 순서",
        "body": "ROWS BETWEEN 2 PRECEDING AND CURRENT ROW 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `2` 입니다.",
        "codeExample": "2"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `2` 를 적용해 보세요.",
        "codeExample": "2"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT ORDER_ID, ORDER_DATE, ORDER_PRICE, ROUND(AVG(ORDER_PRICE) OVER (ORDER BY ORDER_DATE, ORDER_ID ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS MA3 FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4C — ROWS BETWEEN 2 PRECEDING AND CURRENT ROW",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 최근 2건 이동 합계",
      "story": "최근 3건 이동 평균 주문액 (ROWS BETWEEN)의 심화 변형 쿼리입니다.",
      "goal": "변형: 최근 2건 이동 합계 조건에 맞는 SQL을 작성하세요. (기대 결과: 7행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 7행 · 첫 행 예시: ('O001', 850, 850)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT ORDER_ID, ORDER_PRICE, SUM(ORDER_PRICE) OVER (ORDER BY ORDER_DATE, ORDER_ID ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS SUM2 FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT ORDER_ID, ORDER_PRICE, SUM(ORDER_PRICE) OVER (ORDER BY ORDER_DATE, ORDER_ID ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS SUM2 FROM GUILD_ORDER ORDER BY ORDER_DATE ASC, ORDER_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-14",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-win",
    "sectionTitle": "윈도우 비율 · 이동합 · FIRST/LAST_VALUE",
    "orderInStage": 14,
    "type": "write",
    "bossTier": "none",
    "title": "부서별 최고 급여자 이름 함께 표시 (FIRST_VALUE)",
    "conceptTag": "FIRST_VALUE() OVER",
    "story": "모든 모험가 행 옆에 본인 부서의 최고 급여자 이름을 나란히 표시하세요.",
    "goal": "모든 모험가 행 옆에 본인 부서의 최고 급여자 이름을 나란히 표시하세요. (기대 결과: 8행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 8행 · 첫 행 예시: ('D001', '카일', 5100, '카일')",
    "starterCode": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY\n     , FIRST_VALUE(___) OVER (PARTITION BY DEPT_ID ORDER BY GOLD_SALARY DESC) AS DEPT_TOP\n  FROM GUILD_MEMBER\n ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;\n",
    "solutionCode": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY, FIRST_VALUE(MEMBER_NAME) OVER (PARTITION BY DEPT_ID ORDER BY GOLD_SALARY DESC) AS DEPT_TOP FROM GUILD_MEMBER ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY, FIRST_VALUE(MEMBER_NAME) OVER (PARTITION BY DEPT_ID ORDER BY GOLD_SALARY DESC) AS DEPT_TOP FROM GUILD_MEMBER ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "FIRST_VALUE() OVER 접근 순서",
        "body": "FIRST_VALUE() OVER 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `MEMBER_NAME` 입니다.",
        "codeExample": "MEMBER_NAME"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `MEMBER_NAME` 를 적용해 보세요.",
        "codeExample": "MEMBER_NAME"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY, FIRST_VALUE(MEMBER_NAME) OVER (PARTITION BY DEPT_ID ORDER BY GOLD_SALARY DESC) AS DEPT_TOP FROM GUILD_MEMBER ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4C — FIRST_VALUE() OVER",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 부서 최고 급여와의 격차",
      "story": "부서별 최고 급여자 이름 함께 표시 (FIRST_VALUE)의 심화 변형 쿼리입니다.",
      "goal": "변형: 부서 최고 급여와의 격차 조건에 맞는 SQL을 작성하세요. (기대 결과: 8행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 8행 · 첫 행 예시: ('D001', '카일', 5100, 0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY, MAX(GOLD_SALARY) OVER (PARTITION BY DEPT_ID) - GOLD_SALARY AS GAP_FROM_TOP FROM GUILD_MEMBER ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT DEPT_ID, MEMBER_NAME, GOLD_SALARY, MAX(GOLD_SALARY) OVER (PARTITION BY DEPT_ID) - GOLD_SALARY AS GAP_FROM_TOP FROM GUILD_MEMBER ORDER BY DEPT_ID ASC, GOLD_SALARY DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-15",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-win",
    "sectionTitle": "윈도우 비율 · 이동합 · FIRST/LAST_VALUE",
    "orderInStage": 15,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 누적 매출 비중(%) 파레토 분석",
    "conceptTag": "파레토(ABC) 누적 비중",
    "story": "상품별 매출을 큰 순으로 나열하고 전체 매출 대비 누적 비중(%)을 계산해 핵심 상품(A등급)을 파악하세요.",
    "goal": "상품별 매출을 큰 순으로 나열하고 전체 매출 대비 누적 비중(%)을 계산해 핵심 상품(A등급)을 파악하세요. (기대 결과: 5행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 5행 · 첫 행 예시: ('고대 마법서', 1700, 45.1)",
    "starterCode": "WITH S AS (\n  SELECT I.ITEM_NAME, SUM(O.ORDER_PRICE) AS SALES\n    FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID\n   GROUP BY I.ITEM_NAME\n)\nSELECT ITEM_NAME, SALES\n     , ROUND(100.0 * SUM(SALES) OVER (ORDER BY SALES DESC, ITEM_NAME ASC) / SUM(SALES) OVER (), 1) AS CUM_PCT\n  FROM ___\n ORDER BY SALES DESC, ITEM_NAME ASC;\n",
    "solutionCode": "WITH S AS (SELECT I.ITEM_NAME, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY I.ITEM_NAME) SELECT ITEM_NAME, SALES, ROUND(100.0 * SUM(SALES) OVER (ORDER BY SALES DESC, ITEM_NAME ASC) / SUM(SALES) OVER (), 1) AS CUM_PCT FROM S ORDER BY SALES DESC, ITEM_NAME ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH S AS (SELECT I.ITEM_NAME, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY I.ITEM_NAME) SELECT ITEM_NAME, SALES, ROUND(100.0 * SUM(SALES) OVER (ORDER BY SALES DESC, ITEM_NAME ASC) / SUM(SALES) OVER (), 1) AS CUM_PCT FROM S ORDER BY SALES DESC, ITEM_NAME ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "파레토(ABC) 누적 비중 접근 순서",
        "body": "파레토(ABC) 누적 비중 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `S` 입니다.",
        "codeExample": "S"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `S` 를 적용해 보세요.",
        "codeExample": "S"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH S AS (SELECT I.ITEM_NAME, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY I.ITEM_NAME) SELECT ITEM_NAME, SALES, ROUND(100.0 * SUM(SALES) OVER (ORDER BY SALES DESC, ITEM_NAME ASC) / SUM(SALES) OVER (), 1) AS CUM_PCT FROM S ORDER BY SALES DESC, ITEM_NAME ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4C — 파레토(ABC) 누적 비중",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 채널별 매출 누적 비중(%)",
      "story": "[보스] 누적 매출 비중(%) 파레토 분석의 심화 변형 쿼리입니다.",
      "goal": "변형: 채널별 매출 누적 비중(%) 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('GUILD_APP', 2530, 67.1)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH S AS (SELECT CHANNEL, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY CHANNEL) SELECT CHANNEL, SALES, ROUND(100.0 * SUM(SALES) OVER (ORDER BY SALES DESC) / SUM(SALES) OVER (), 1) AS CUM_PCT FROM S ORDER BY SALES DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH S AS (SELECT CHANNEL, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY CHANNEL) SELECT CHANNEL, SALES, ROUND(100.0 * SUM(SALES) OVER (ORDER BY SALES DESC) / SUM(SALES) OVER (), 1) AS CUM_PCT FROM S ORDER BY SALES DESC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "SQL S4C 심연 보스",
      "title": "SQL S4C 구간 보스",
      "maxHp": 220,
      "introLine": "파레토(ABC) 누적 비중 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-16",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-self",
    "sectionTitle": "셀프 조인(Self Join) · 쌍 비교",
    "orderInStage": 16,
    "type": "write",
    "bossTier": "none",
    "title": "같은 부서 동료 쌍의 급여 격차와 평균 대비 격차율(%) (CTE + Self Join)",
    "conceptTag": "CTE · SELF JOIN · 격차율(%)",
    "story": "부서 평균 급여 CTE를 만든 뒤 같은 부서 동료 쌍(A.MEMBER_ID < B.MEMBER_ID)의 급여 차이와 부서 평균 대비 격차율(%)을 구하세요.",
    "goal": "부서 평균 급여 CTE를 만든 뒤 같은 부서 동료 쌍(A.MEMBER_ID < B.MEMBER_ID)의 급여 차이와 부서 평균 대비 격차율(%)을 구하세요. (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('D002', '아리아', '리아', 1100, 30.1)",
    "starterCode": "WITH DA AS (SELECT DEPT_ID, AVG(GOLD_SALARY) AS AVG_SAL FROM GUILD_MEMBER GROUP BY DEPT_ID)\nSELECT A.DEPT_ID, A.MEMBER_NAME AS M1, B.MEMBER_NAME AS M2\n     , ABS(A.GOLD_SALARY - B.GOLD_SALARY) AS SAL_GAP\n     , ROUND(100.0 * ABS(A.GOLD_SALARY - B.GOLD_SALARY) / DA.AVG_SAL, 1) AS GAP_PCT\n  FROM GUILD_MEMBER A\n  INNER JOIN GUILD_MEMBER B ON A.DEPT_ID = B.DEPT_ID AND ___\n  INNER JOIN DA ON A.DEPT_ID = DA.DEPT_ID\n ORDER BY GAP_PCT DESC, A.DEPT_ID ASC;\n",
    "solutionCode": "WITH DA AS (SELECT DEPT_ID, AVG(GOLD_SALARY) AS AVG_SAL FROM GUILD_MEMBER GROUP BY DEPT_ID) SELECT A.DEPT_ID, A.MEMBER_NAME AS M1, B.MEMBER_NAME AS M2, ABS(A.GOLD_SALARY - B.GOLD_SALARY) AS SAL_GAP, ROUND(100.0 * ABS(A.GOLD_SALARY - B.GOLD_SALARY) / DA.AVG_SAL, 1) AS GAP_PCT FROM GUILD_MEMBER A INNER JOIN GUILD_MEMBER B ON A.DEPT_ID = B.DEPT_ID AND A.MEMBER_ID < B.MEMBER_ID INNER JOIN DA ON A.DEPT_ID = DA.DEPT_ID ORDER BY GAP_PCT DESC, A.DEPT_ID ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH DA AS (SELECT DEPT_ID, AVG(GOLD_SALARY) AS AVG_SAL FROM GUILD_MEMBER GROUP BY DEPT_ID) SELECT A.DEPT_ID, A.MEMBER_NAME AS M1, B.MEMBER_NAME AS M2, ABS(A.GOLD_SALARY - B.GOLD_SALARY) AS SAL_GAP, ROUND(100.0 * ABS(A.GOLD_SALARY - B.GOLD_SALARY) / DA.AVG_SAL, 1) AS GAP_PCT FROM GUILD_MEMBER A INNER JOIN GUILD_MEMBER B ON A.DEPT_ID = B.DEPT_ID AND A.MEMBER_ID < B.MEMBER_ID INNER JOIN DA ON A.DEPT_ID = DA.DEPT_ID ORDER BY GAP_PCT DESC, A.DEPT_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE · SELF JOIN · 격차율(%) 접근 순서",
        "body": "CTE · SELF JOIN · 격차율(%) 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `A.MEMBER_ID < B.MEMBER_ID` 입니다.",
        "codeExample": "A.MEMBER_ID < B.MEMBER_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `A.MEMBER_ID < B.MEMBER_ID` 를 적용해 보세요.",
        "codeExample": "A.MEMBER_ID < B.MEMBER_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH DA AS (SELECT DEPT_ID, AVG(GOLD_SALARY) AS AVG_SAL FROM GUILD_MEMBER GROUP BY DEPT_ID) SELECT A.DEPT_ID, A.MEMBER_NAME AS M1, B.MEMBER_NAME AS M2, ABS(A.GOLD_SALARY - B.GOLD_SALARY) AS SAL_GAP, ROUND(100.0 * ABS(A.GOLD_SALARY - B.GOLD_SALARY) / DA.AVG_SAL, 1) AS GAP_PCT FROM GUILD_MEMBER A INNER JOIN GUILD_MEMBER B ON A.DEPT_ID = B.DEPT_ID AND A.MEMBER_ID < B.MEMBER_ID INNER JOIN DA ON A.DEPT_ID = DA.DEPT_ID ORDER BY GAP_PCT DESC, A.DEPT_ID ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4D — CTE · SELF JOIN · 격차율(%)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 같은 카테고리 물품 쌍의 평균가 대비 가격 격차율(%)",
      "story": "같은 부서 동료 쌍의 급여 격차와 평균 대비 격차율(%) (CTE + Self Join)의 심화 변형 쿼리입니다.",
      "goal": "변형: 같은 카테고리 물품 쌍의 평균가 대비 가격 격차율(%) 조건에 맞는 SQL을 작성하세요. (기대 결과: 2행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 2행 · 첫 행 예시: ('WEAPON', '별빛 지팡이', '수습 단검', 120.0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH CA AS (SELECT CATEGORY, AVG(PRICE) AS AVG_P FROM GUILD_ITEM GROUP BY CATEGORY) SELECT A.CATEGORY, A.ITEM_NAME AS I1, B.ITEM_NAME AS I2, ROUND(100.0 * ABS(A.PRICE - B.PRICE) / CA.AVG_P, 1) AS GAP_PCT FROM GUILD_ITEM A INNER JOIN GUILD_ITEM B ON A.CATEGORY = B.CATEGORY AND A.ITEM_ID < B.ITEM_ID INNER JOIN CA ON A.CATEGORY = CA.CATEGORY ORDER BY GAP_PCT DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH CA AS (SELECT CATEGORY, AVG(PRICE) AS AVG_P FROM GUILD_ITEM GROUP BY CATEGORY) SELECT A.CATEGORY, A.ITEM_NAME AS I1, B.ITEM_NAME AS I2, ROUND(100.0 * ABS(A.PRICE - B.PRICE) / CA.AVG_P, 1) AS GAP_PCT FROM GUILD_ITEM A INNER JOIN GUILD_ITEM B ON A.CATEGORY = B.CATEGORY AND A.ITEM_ID < B.ITEM_ID INNER JOIN CA ON A.CATEGORY = CA.CATEGORY ORDER BY GAP_PCT DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-17",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-self",
    "sectionTitle": "셀프 조인(Self Join) · 쌍 비교",
    "orderInStage": 17,
    "type": "write",
    "bossTier": "none",
    "title": "같은 부서 선후배 급여 차이와 전체 급여 순위 격차 (Self Join + RANK)",
    "conceptTag": "CTE · RANK() OVER · SELF JOIN",
    "story": "전체 급여 순위(RANK) CTE를 생성한 뒤 같은 부서 선배(입사 빠름)와 후배의 급여 차이와 전체 순위 차이를 함께 비교하세요.",
    "goal": "전체 급여 순위(RANK) CTE를 생성한 뒤 같은 부서 선배(입사 빠름)와 후배의 급여 차이와 전체 순위 차이를 함께 비교하세요. (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('D004', '노아', '하준', 1200, 5)",
    "starterCode": "WITH R AS (\n  SELECT MEMBER_ID, MEMBER_NAME, DEPT_ID, HIRE_DATE, GOLD_SALARY\n       , RANK() OVER (ORDER BY GOLD_SALARY DESC) AS ALL_RK\n    FROM GUILD_MEMBER\n)\nSELECT A.DEPT_ID, A.MEMBER_NAME AS SENIOR, B.MEMBER_NAME AS JUNIOR\n     , A.GOLD_SALARY - B.GOLD_SALARY AS SAL_DIFF\n     , B.ALL_RK - A.ALL_RK AS RANK_DIFF\n  FROM R A INNER JOIN R B ON A.DEPT_ID = B.DEPT_ID AND ___\n ORDER BY SAL_DIFF DESC, A.DEPT_ID ASC;\n",
    "solutionCode": "WITH R AS (SELECT MEMBER_ID, MEMBER_NAME, DEPT_ID, HIRE_DATE, GOLD_SALARY, RANK() OVER (ORDER BY GOLD_SALARY DESC) AS ALL_RK FROM GUILD_MEMBER) SELECT A.DEPT_ID, A.MEMBER_NAME AS SENIOR, B.MEMBER_NAME AS JUNIOR, A.GOLD_SALARY - B.GOLD_SALARY AS SAL_DIFF, B.ALL_RK - A.ALL_RK AS RANK_DIFF FROM R A INNER JOIN R B ON A.DEPT_ID = B.DEPT_ID AND A.HIRE_DATE < B.HIRE_DATE ORDER BY SAL_DIFF DESC, A.DEPT_ID ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH R AS (SELECT MEMBER_ID, MEMBER_NAME, DEPT_ID, HIRE_DATE, GOLD_SALARY, RANK() OVER (ORDER BY GOLD_SALARY DESC) AS ALL_RK FROM GUILD_MEMBER) SELECT A.DEPT_ID, A.MEMBER_NAME AS SENIOR, B.MEMBER_NAME AS JUNIOR, A.GOLD_SALARY - B.GOLD_SALARY AS SAL_DIFF, B.ALL_RK - A.ALL_RK AS RANK_DIFF FROM R A INNER JOIN R B ON A.DEPT_ID = B.DEPT_ID AND A.HIRE_DATE < B.HIRE_DATE ORDER BY SAL_DIFF DESC, A.DEPT_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE · RANK() OVER · SELF JOIN 접근 순서",
        "body": "CTE · RANK() OVER · SELF JOIN 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `A.HIRE_DATE < B.HIRE_DATE` 입니다.",
        "codeExample": "A.HIRE_DATE < B.HIRE_DATE"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `A.HIRE_DATE < B.HIRE_DATE` 를 적용해 보세요.",
        "codeExample": "A.HIRE_DATE < B.HIRE_DATE"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH R AS (SELECT MEMBER_ID, MEMBER_NAME, DEPT_ID, HIRE_DATE, GOLD_SALARY, RANK() OVER (ORDER BY GOLD_SALARY DESC) AS ALL_RK FROM GUILD_MEMBER) SELECT A.DEPT_ID, A.MEMBER_NAME AS SENIOR, B.MEMBER_NAME AS JUNIOR, A.GOLD_SALARY - B.GOLD_SALARY AS SAL_DIFF, B.ALL_RK - A.ALL_RK AS RANK_DIFF FROM R A INNER JOIN R B ON A.DEPT_ID = B.DEPT_ID AND A.HIRE_DATE < B.HIRE_DATE ORDER BY SAL_DIFF DESC, A.DEPT_ID ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4D — CTE · RANK() OVER · SELF JOIN",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 같은 부서 연장자·연소자 전체 급여 순위 격차",
      "story": "같은 부서 선후배 급여 차이와 전체 급여 순위 격차 (Self Join + RANK)의 심화 변형 쿼리입니다.",
      "goal": "변형: 같은 부서 연장자·연소자 전체 급여 순위 격차 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('카일', '레오', 4)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH R AS (SELECT MEMBER_ID, MEMBER_NAME, DEPT_ID, BIRTH_DATE, GOLD_SALARY, RANK() OVER (ORDER BY GOLD_SALARY DESC) AS ALL_RK FROM GUILD_MEMBER) SELECT A.MEMBER_NAME AS OLDER, B.MEMBER_NAME AS YOUNGER, B.ALL_RK - A.ALL_RK AS RANK_DIFF FROM R A INNER JOIN R B ON A.DEPT_ID = B.DEPT_ID AND A.BIRTH_DATE < B.BIRTH_DATE ORDER BY A.DEPT_ID ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH R AS (SELECT MEMBER_ID, MEMBER_NAME, DEPT_ID, BIRTH_DATE, GOLD_SALARY, RANK() OVER (ORDER BY GOLD_SALARY DESC) AS ALL_RK FROM GUILD_MEMBER) SELECT A.MEMBER_NAME AS OLDER, B.MEMBER_NAME AS YOUNGER, B.ALL_RK - A.ALL_RK AS RANK_DIFF FROM R A INNER JOIN R B ON A.DEPT_ID = B.DEPT_ID AND A.BIRTH_DATE < B.BIRTH_DATE ORDER BY A.DEPT_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-18",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-self",
    "sectionTitle": "셀프 조인(Self Join) · 쌍 비교",
    "orderInStage": 18,
    "type": "write",
    "bossTier": "none",
    "title": "같은 상품을 주문한 서로 다른 회원 쌍",
    "conceptTag": "SELF JOIN · 공동 구매자",
    "story": "동일한 물품(ITEM_ID)을 구매한 서로 다른 두 회원 ID 쌍을 찾으세요.",
    "goal": "동일한 물품(ITEM_ID)을 구매한 서로 다른 두 회원 ID 쌍을 찾으세요. (기대 결과: 2행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 2행 · 첫 행 예시: ('I001', 'M001', 'M005')",
    "starterCode": "SELECT DISTINCT A.ITEM_ID, A.MEMBER_ID AS BUYER1, B.MEMBER_ID AS BUYER2\n  FROM GUILD_ORDER A\n  INNER JOIN GUILD_ORDER B\n     ON A.ITEM_ID = B.ITEM_ID\n    AND ___\n ORDER BY A.ITEM_ID ASC;\n",
    "solutionCode": "SELECT DISTINCT A.ITEM_ID, A.MEMBER_ID AS BUYER1, B.MEMBER_ID AS BUYER2 FROM GUILD_ORDER A INNER JOIN GUILD_ORDER B ON A.ITEM_ID = B.ITEM_ID AND A.MEMBER_ID < B.MEMBER_ID ORDER BY A.ITEM_ID ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT DISTINCT A.ITEM_ID, A.MEMBER_ID AS BUYER1, B.MEMBER_ID AS BUYER2 FROM GUILD_ORDER A INNER JOIN GUILD_ORDER B ON A.ITEM_ID = B.ITEM_ID AND A.MEMBER_ID < B.MEMBER_ID ORDER BY A.ITEM_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "SELF JOIN · 공동 구매자 접근 순서",
        "body": "SELF JOIN · 공동 구매자 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `A.MEMBER_ID < B.MEMBER_ID` 입니다.",
        "codeExample": "A.MEMBER_ID < B.MEMBER_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `A.MEMBER_ID < B.MEMBER_ID` 를 적용해 보세요.",
        "codeExample": "A.MEMBER_ID < B.MEMBER_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT DISTINCT A.ITEM_ID, A.MEMBER_ID AS BUYER1, B.MEMBER_ID AS BUYER2 FROM GUILD_ORDER A INNER JOIN GUILD_ORDER B ON A.ITEM_ID = B.ITEM_ID AND A.MEMBER_ID < B.MEMBER_ID ORDER BY A.ITEM_ID ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4D — SELF JOIN · 공동 구매자",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 같은 채널 이용 회원 쌍",
      "story": "같은 상품을 주문한 서로 다른 회원 쌍의 심화 변형 쿼리입니다.",
      "goal": "변형: 같은 채널 이용 회원 쌍 조건에 맞는 SQL을 작성하세요. (기대 결과: 6행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 6행 · 첫 행 예시: ('GUILD_APP', 'M001', 'M003')",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT DISTINCT A.CHANNEL, A.MEMBER_ID AS M1, B.MEMBER_ID AS M2 FROM GUILD_ORDER A INNER JOIN GUILD_ORDER B ON A.CHANNEL = B.CHANNEL AND A.MEMBER_ID < B.MEMBER_ID ORDER BY A.CHANNEL ASC, M1 ASC, M2 ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT DISTINCT A.CHANNEL, A.MEMBER_ID AS M1, B.MEMBER_ID AS M2 FROM GUILD_ORDER A INNER JOIN GUILD_ORDER B ON A.CHANNEL = B.CHANNEL AND A.MEMBER_ID < B.MEMBER_ID ORDER BY A.CHANNEL ASC, M1 ASC, M2 ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-19",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-self",
    "sectionTitle": "셀프 조인(Self Join) · 쌍 비교",
    "orderInStage": 19,
    "type": "write",
    "bossTier": "none",
    "title": "학생별 과목 평균 대비 초과 점수 교차 비교 (CTE + Self Join)",
    "conceptTag": "CTE · SELF JOIN · 과목 편차 비교",
    "story": "과목별 평균 CTE와 ACADEMY_SCORE 셀프 조인을 결합해 두 과목 모두 응시한 학생의 파이썬·SQL 과목 평균 대비 초과 점수(PY_EXCESS, SQL_EXCESS)를 나란히 비교하세요.",
    "goal": "과목별 평균 CTE와 ACADEMY_SCORE 셀프 조인을 결합해 두 과목 모두 응시한 학생의 파이썬·SQL 과목 평균 대비 초과 점수(PY_EXCESS, SQL_EXCESS)를 나란히 비교하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('문현중', 10.0, -3.8, 13.8)",
    "starterCode": "WITH SA AS (SELECT SUBJECT, AVG(SCORE) AS AVG_S FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL GROUP BY SUBJECT)\nSELECT P.STUDENT_NAME\n     , ROUND(P.SCORE - PA.AVG_S, 1) AS PY_EXCESS\n     , ROUND(S.SCORE - SQA.AVG_S, 1) AS SQL_EXCESS\n     , ROUND((P.SCORE - PA.AVG_S) - (S.SCORE - SQA.AVG_S), 1) AS BIAS_DIFF\n  FROM ACADEMY_SCORE P\n  INNER JOIN ACADEMY_SCORE S ON P.STUDENT_ID = S.STUDENT_ID AND P.SUBJECT = '파이썬' AND S.SUBJECT = 'SQL'\n  INNER JOIN SA PA ON ___\n  INNER JOIN SA SQA ON SQA.SUBJECT = S.SUBJECT\n WHERE P.SCORE IS NOT NULL AND S.SCORE IS NOT NULL\n ORDER BY BIAS_DIFF DESC;\n",
    "solutionCode": "WITH SA AS (SELECT SUBJECT, AVG(SCORE) AS AVG_S FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL GROUP BY SUBJECT) SELECT P.STUDENT_NAME, ROUND(P.SCORE - PA.AVG_S, 1) AS PY_EXCESS, ROUND(S.SCORE - SQA.AVG_S, 1) AS SQL_EXCESS, ROUND((P.SCORE - PA.AVG_S) - (S.SCORE - SQA.AVG_S), 1) AS BIAS_DIFF FROM ACADEMY_SCORE P INNER JOIN ACADEMY_SCORE S ON P.STUDENT_ID = S.STUDENT_ID AND P.SUBJECT = '파이썬' AND S.SUBJECT = 'SQL' INNER JOIN SA PA ON PA.SUBJECT = P.SUBJECT INNER JOIN SA SQA ON SQA.SUBJECT = S.SUBJECT WHERE P.SCORE IS NOT NULL AND S.SCORE IS NOT NULL ORDER BY BIAS_DIFF DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH SA AS (SELECT SUBJECT, AVG(SCORE) AS AVG_S FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL GROUP BY SUBJECT) SELECT P.STUDENT_NAME, ROUND(P.SCORE - PA.AVG_S, 1) AS PY_EXCESS, ROUND(S.SCORE - SQA.AVG_S, 1) AS SQL_EXCESS, ROUND((P.SCORE - PA.AVG_S) - (S.SCORE - SQA.AVG_S), 1) AS BIAS_DIFF FROM ACADEMY_SCORE P INNER JOIN ACADEMY_SCORE S ON P.STUDENT_ID = S.STUDENT_ID AND P.SUBJECT = '파이썬' AND S.SUBJECT = 'SQL' INNER JOIN SA PA ON PA.SUBJECT = P.SUBJECT INNER JOIN SA SQA ON SQA.SUBJECT = S.SUBJECT WHERE P.SCORE IS NOT NULL AND S.SCORE IS NOT NULL ORDER BY BIAS_DIFF DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE · SELF JOIN · 과목 편차 비교 접근 순서",
        "body": "CTE · SELF JOIN · 과목 편차 비교 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `PA.SUBJECT = P.SUBJECT` 입니다.",
        "codeExample": "PA.SUBJECT = P.SUBJECT"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `PA.SUBJECT = P.SUBJECT` 를 적용해 보세요.",
        "codeExample": "PA.SUBJECT = P.SUBJECT"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH SA AS (SELECT SUBJECT, AVG(SCORE) AS AVG_S FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL GROUP BY SUBJECT) SELECT P.STUDENT_NAME, ROUND(P.SCORE - PA.AVG_S, 1) AS PY_EXCESS, ROUND(S.SCORE - SQA.AVG_S, 1) AS SQL_EXCESS, ROUND((P.SCORE - PA.AVG_S) - (S.SCORE - SQA.AVG_S), 1) AS BIAS_DIFF FROM ACADEMY_SCORE P INNER JOIN ACADEMY_SCORE S ON P.STUDENT_ID = S.STUDENT_ID AND P.SUBJECT = '파이썬' AND S.SUBJECT = 'SQL' INNER JOIN SA PA ON PA.SUBJECT = P.SUBJECT INNER JOIN SA SQA ON SQA.SUBJECT = S.SUBJECT WHERE P.SCORE IS NOT NULL AND S.SCORE IS NOT NULL ORDER BY BIAS_DIFF DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4D — CTE · SELF JOIN · 과목 편차 비교",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 학생별 두 과목 평균 대비 초과 점수 합계",
      "story": "학생별 과목 평균 대비 초과 점수 교차 비교 (CTE + Self Join)의 심화 변형 쿼리입니다.",
      "goal": "변형: 학생별 두 과목 평균 대비 초과 점수 합계 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('김현철', 11.3)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH SA AS (SELECT SUBJECT, AVG(SCORE) AS AVG_S FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL GROUP BY SUBJECT) SELECT P.STUDENT_NAME, ROUND((P.SCORE - PA.AVG_S) + (S.SCORE - SQA.AVG_S), 1) AS TOTAL_EXCESS FROM ACADEMY_SCORE P INNER JOIN ACADEMY_SCORE S ON P.STUDENT_ID = S.STUDENT_ID AND P.SUBJECT = '파이썬' AND S.SUBJECT = 'SQL' INNER JOIN SA PA ON PA.SUBJECT = P.SUBJECT INNER JOIN SA SQA ON SQA.SUBJECT = S.SUBJECT WHERE P.SCORE IS NOT NULL AND S.SCORE IS NOT NULL ORDER BY TOTAL_EXCESS DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH SA AS (SELECT SUBJECT, AVG(SCORE) AS AVG_S FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL GROUP BY SUBJECT) SELECT P.STUDENT_NAME, ROUND((P.SCORE - PA.AVG_S) + (S.SCORE - SQA.AVG_S), 1) AS TOTAL_EXCESS FROM ACADEMY_SCORE P INNER JOIN ACADEMY_SCORE S ON P.STUDENT_ID = S.STUDENT_ID AND P.SUBJECT = '파이썬' AND S.SUBJECT = 'SQL' INNER JOIN SA PA ON PA.SUBJECT = P.SUBJECT INNER JOIN SA SQA ON SQA.SUBJECT = S.SUBJECT WHERE P.SCORE IS NOT NULL AND S.SCORE IS NOT NULL ORDER BY TOTAL_EXCESS DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-20",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-self",
    "sectionTitle": "셀프 조인(Self Join) · 쌍 비교",
    "orderInStage": 20,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 교차 카테고리 번들 추천 & 합산 매출 TOP-5 순위 (CTE + Self Join + RANK)",
    "conceptTag": "CTE · SELF JOIN · RANK() OVER",
    "story": "상품별 누적 매출 CTE를 만든 뒤 서로 다른 카테고리 두 상품의 번들(가격 합 600~1400G)을 조합하고, 합산 매출 순위 상위 5개 번들을 추출하세요.",
    "goal": "상품별 누적 매출 CTE를 만든 뒤 서로 다른 카테고리 두 상품의 번들(가격 합 600~1400G)을 조합하고, 합산 매출 순위 상위 5개 번들을 추출하세요. (기대 결과: 5행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 5행 · 첫 행 예시: ('룬 나침반', '고대 마법서', 1330, 2180)",
    "starterCode": "WITH ISALES AS (\n  SELECT I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE, NVL(SUM(O.ORDER_PRICE), 0) AS SALES\n    FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_ORDER O ON I.ITEM_ID = O.ITEM_ID\n   GROUP BY I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE\n),\nB AS (\n  SELECT A.ITEM_NAME AS ITEM1, B.ITEM_NAME AS ITEM2\n       , A.PRICE + B.PRICE AS BUNDLE_PRICE\n       , A.SALES + B.SALES AS COMBINED_SALES\n       , ROW_NUMBER() OVER (ORDER BY A.SALES + B.SALES DESC, A.PRICE + B.PRICE ASC, A.ITEM_NAME ASC) AS RN\n    FROM ISALES A INNER JOIN ISALES B ON A.ITEM_ID < B.ITEM_ID AND ___\n   WHERE A.PRICE + B.PRICE BETWEEN 600 AND 1400\n)\nSELECT ITEM1, ITEM2, BUNDLE_PRICE, COMBINED_SALES FROM B WHERE RN <= 5 ORDER BY RN ASC;\n",
    "solutionCode": "WITH ISALES AS (SELECT I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE, NVL(SUM(O.ORDER_PRICE), 0) AS SALES FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_ORDER O ON I.ITEM_ID = O.ITEM_ID GROUP BY I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE), B AS (SELECT A.ITEM_NAME AS ITEM1, B.ITEM_NAME AS ITEM2, A.PRICE + B.PRICE AS BUNDLE_PRICE, A.SALES + B.SALES AS COMBINED_SALES, ROW_NUMBER() OVER (ORDER BY A.SALES + B.SALES DESC, A.PRICE + B.PRICE ASC, A.ITEM_NAME ASC) AS RN FROM ISALES A INNER JOIN ISALES B ON A.ITEM_ID < B.ITEM_ID AND A.CATEGORY <> B.CATEGORY WHERE A.PRICE + B.PRICE BETWEEN 600 AND 1400) SELECT ITEM1, ITEM2, BUNDLE_PRICE, COMBINED_SALES FROM B WHERE RN <= 5 ORDER BY RN ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH ISALES AS (SELECT I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE, NVL(SUM(O.ORDER_PRICE), 0) AS SALES FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_ORDER O ON I.ITEM_ID = O.ITEM_ID GROUP BY I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE), B AS (SELECT A.ITEM_NAME AS ITEM1, B.ITEM_NAME AS ITEM2, A.PRICE + B.PRICE AS BUNDLE_PRICE, A.SALES + B.SALES AS COMBINED_SALES, ROW_NUMBER() OVER (ORDER BY A.SALES + B.SALES DESC, A.PRICE + B.PRICE ASC, A.ITEM_NAME ASC) AS RN FROM ISALES A INNER JOIN ISALES B ON A.ITEM_ID < B.ITEM_ID AND A.CATEGORY <> B.CATEGORY WHERE A.PRICE + B.PRICE BETWEEN 600 AND 1400) SELECT ITEM1, ITEM2, BUNDLE_PRICE, COMBINED_SALES FROM B WHERE RN <= 5 ORDER BY RN ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE · SELF JOIN · RANK() OVER 접근 순서",
        "body": "CTE · SELF JOIN · RANK() OVER 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `A.CATEGORY <> B.CATEGORY` 입니다.",
        "codeExample": "A.CATEGORY <> B.CATEGORY"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `A.CATEGORY <> B.CATEGORY` 를 적용해 보세요.",
        "codeExample": "A.CATEGORY <> B.CATEGORY"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH ISALES AS (SELECT I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE, NVL(SUM(O.ORDER_PRICE), 0) AS SALES FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_ORDER O ON I.ITEM_ID = O.ITEM_ID GROUP BY I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE), B AS (SELECT A.ITEM_NAME AS ITEM1, B.ITEM_NAME AS ITEM2, A.PRICE + B.PRICE AS BUNDLE_PRICE, A.SALES + B.SALES AS COMBINED_SALES, ROW_NUMBER() OVER (ORDER BY A.SALES + B.SALES DESC, A.PRICE + B.PRICE ASC, A.ITEM_NAME ASC) AS RN FROM ISALES A INNER JOIN ISALES B ON A.ITEM_ID < B.ITEM_ID AND A.CATEGORY <> B.CATEGORY WHERE A.PRICE + B.PRICE BETWEEN 600 AND 1400) SELECT ITEM1, ITEM2, BUNDLE_PRICE, COMBINED_SALES FROM B WHERE RN <= 5 ORDER BY RN ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4D — CTE · SELF JOIN · RANK() OVER",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 서로 다른 카테고리 600G 이하 가성비 번들 합산 매출순",
      "story": "[보스] 교차 카테고리 번들 추천 & 합산 매출 TOP-5 순위 (CTE + Self Join + RANK)의 심화 변형 쿼리입니다.",
      "goal": "변형: 서로 다른 카테고리 600G 이하 가성비 번들 합산 매출순 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('체력 물약', '룬 나침반', 600, 720)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH ISALES AS (SELECT I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE, NVL(SUM(O.ORDER_PRICE), 0) AS SALES FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_ORDER O ON I.ITEM_ID = O.ITEM_ID GROUP BY I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE) SELECT A.ITEM_NAME AS ITEM1, B.ITEM_NAME AS ITEM2, A.PRICE + B.PRICE AS BUNDLE_PRICE, A.SALES + B.SALES AS COMBINED_SALES FROM ISALES A INNER JOIN ISALES B ON A.ITEM_ID < B.ITEM_ID AND A.CATEGORY <> B.CATEGORY WHERE A.PRICE + B.PRICE <= 600 ORDER BY COMBINED_SALES DESC, BUNDLE_PRICE ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH ISALES AS (SELECT I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE, NVL(SUM(O.ORDER_PRICE), 0) AS SALES FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_ORDER O ON I.ITEM_ID = O.ITEM_ID GROUP BY I.ITEM_ID, I.ITEM_NAME, I.CATEGORY, I.PRICE) SELECT A.ITEM_NAME AS ITEM1, B.ITEM_NAME AS ITEM2, A.PRICE + B.PRICE AS BUNDLE_PRICE, A.SALES + B.SALES AS COMBINED_SALES FROM ISALES A INNER JOIN ISALES B ON A.ITEM_ID < B.ITEM_ID AND A.CATEGORY <> B.CATEGORY WHERE A.PRICE + B.PRICE <= 600 ORDER BY COMBINED_SALES DESC, BUNDLE_PRICE ASC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "mimic_scale",
      "name": "SQL S4D 심연 보스",
      "title": "SQL S4D 구간 보스",
      "maxHp": 220,
      "introLine": "CTE · SELF JOIN · RANK() OVER 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-21",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-cte2",
    "sectionTitle": "다중 CTE · 고객 세그먼트(RFM 기초)",
    "orderInStage": 21,
    "type": "write",
    "bossTier": "none",
    "title": "전체 회원 구매 등급 세그먼트 (VIP/일반/미구매)",
    "conceptTag": "CTE + LEFT JOIN + CASE",
    "story": "전체 8명 회원을 누적 구매액 기준 VIP(>=1000), NORMAL(>0), NONE(0)으로 분류하고 등급별 인원을 세세요.",
    "goal": "전체 8명 회원을 누적 구매액 기준 VIP(>=1000), NORMAL(>0), NONE(0)으로 분류하고 등급별 인원을 세세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('NONE', 3)",
    "starterCode": "WITH MS AS (\n  SELECT M.MEMBER_ID, NVL(SUM(O.ORDER_PRICE), 0) AS AMT\n    FROM GUILD_MEMBER M LEFT OUTER JOIN GUILD_ORDER O ON M.MEMBER_ID = O.MEMBER_ID\n   GROUP BY M.MEMBER_ID\n),\nSEG AS (\n  SELECT MEMBER_ID\n       , CASE WHEN AMT >= 1000 THEN 'VIP' WHEN ___ THEN 'NORMAL' ELSE 'NONE' END AS TIER\n    FROM MS\n)\nSELECT TIER, COUNT(*) AS CNT FROM SEG GROUP BY TIER ORDER BY TIER ASC;\n",
    "solutionCode": "WITH MS AS (SELECT M.MEMBER_ID, NVL(SUM(O.ORDER_PRICE), 0) AS AMT FROM GUILD_MEMBER M LEFT OUTER JOIN GUILD_ORDER O ON M.MEMBER_ID = O.MEMBER_ID GROUP BY M.MEMBER_ID), SEG AS (SELECT MEMBER_ID, CASE WHEN AMT >= 1000 THEN 'VIP' WHEN AMT > 0 THEN 'NORMAL' ELSE 'NONE' END AS TIER FROM MS) SELECT TIER, COUNT(*) AS CNT FROM SEG GROUP BY TIER ORDER BY TIER ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH MS AS (SELECT M.MEMBER_ID, NVL(SUM(O.ORDER_PRICE), 0) AS AMT FROM GUILD_MEMBER M LEFT OUTER JOIN GUILD_ORDER O ON M.MEMBER_ID = O.MEMBER_ID GROUP BY M.MEMBER_ID), SEG AS (SELECT MEMBER_ID, CASE WHEN AMT >= 1000 THEN 'VIP' WHEN AMT > 0 THEN 'NORMAL' ELSE 'NONE' END AS TIER FROM MS) SELECT TIER, COUNT(*) AS CNT FROM SEG GROUP BY TIER ORDER BY TIER ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE + LEFT JOIN + CASE 접근 순서",
        "body": "CTE + LEFT JOIN + CASE 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `AMT > 0` 입니다.",
        "codeExample": "AMT > 0"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `AMT > 0` 를 적용해 보세요.",
        "codeExample": "AMT > 0"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH MS AS (SELECT M.MEMBER_ID, NVL(SUM(O.ORDER_PRICE), 0) AS AMT FROM GUILD_MEMBER M LEFT OUTER JOIN GUILD_ORDER O ON M.MEMBER_ID = O.MEMBER_ID GROUP BY M.MEMBER_ID), SEG AS (SELECT MEMBER_ID, CASE WHEN AMT >= 1000 THEN 'VIP' WHEN AMT > 0 THEN 'NORMAL' ELSE 'NONE' END AS TIER FROM MS) SELECT TIER, COUNT(*) AS CNT FROM SEG GROUP BY TIER ORDER BY TIER ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4E — CTE + LEFT JOIN + CASE",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 재구매/1회구매/미구매 고객 수",
      "story": "전체 회원 구매 등급 세그먼트 (VIP/일반/미구매)의 심화 변형 쿼리입니다.",
      "goal": "변형: 재구매/1회구매/미구매 고객 수 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('1회구매', 3)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH MS AS (SELECT M.MEMBER_ID, COUNT(O.ORDER_ID) AS CNT FROM GUILD_MEMBER M LEFT OUTER JOIN GUILD_ORDER O ON M.MEMBER_ID = O.MEMBER_ID GROUP BY M.MEMBER_ID) SELECT CASE WHEN CNT >= 2 THEN '재구매' WHEN CNT = 1 THEN '1회구매' ELSE '미구매' END AS SEG, COUNT(*) AS MEMBERS FROM MS GROUP BY CASE WHEN CNT >= 2 THEN '재구매' WHEN CNT = 1 THEN '1회구매' ELSE '미구매' END ORDER BY SEG ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH MS AS (SELECT M.MEMBER_ID, COUNT(O.ORDER_ID) AS CNT FROM GUILD_MEMBER M LEFT OUTER JOIN GUILD_ORDER O ON M.MEMBER_ID = O.MEMBER_ID GROUP BY M.MEMBER_ID) SELECT CASE WHEN CNT >= 2 THEN '재구매' WHEN CNT = 1 THEN '1회구매' ELSE '미구매' END AS SEG, COUNT(*) AS MEMBERS FROM MS GROUP BY CASE WHEN CNT >= 2 THEN '재구매' WHEN CNT = 1 THEN '1회구매' ELSE '미구매' END ORDER BY SEG ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-22",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-cte2",
    "sectionTitle": "다중 CTE · 고객 세그먼트(RFM 기초)",
    "orderInStage": 22,
    "type": "write",
    "bossTier": "none",
    "title": "재직자 vs 퇴직자 구매력 비교 CTE",
    "conceptTag": "CTE · 코호트 비교",
    "story": "재직 여부(RETIRE_YN)별로 총 인원, 구매 경험자 수, 총 구매액을 한 표로 비교하세요.",
    "goal": "재직 여부(RETIRE_YN)별로 총 인원, 구매 경험자 수, 총 구매액을 한 표로 비교하세요. (기대 결과: 2행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 2행 · 첫 행 예시: ('N', 5, 5, 3770)",
    "starterCode": "WITH BUY AS (SELECT MEMBER_ID, SUM(ORDER_PRICE) AS AMT FROM GUILD_ORDER GROUP BY MEMBER_ID)\nSELECT M.RETIRE_YN, COUNT(*) AS TOTAL_M, COUNT(___) AS BUYER_M, NVL(SUM(B.AMT), 0) AS TOTAL_SALES\n  FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID\n GROUP BY M.RETIRE_YN\n ORDER BY M.RETIRE_YN ASC;\n",
    "solutionCode": "WITH BUY AS (SELECT MEMBER_ID, SUM(ORDER_PRICE) AS AMT FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.RETIRE_YN, COUNT(*) AS TOTAL_M, COUNT(B.MEMBER_ID) AS BUYER_M, NVL(SUM(B.AMT), 0) AS TOTAL_SALES FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID GROUP BY M.RETIRE_YN ORDER BY M.RETIRE_YN ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH BUY AS (SELECT MEMBER_ID, SUM(ORDER_PRICE) AS AMT FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.RETIRE_YN, COUNT(*) AS TOTAL_M, COUNT(B.MEMBER_ID) AS BUYER_M, NVL(SUM(B.AMT), 0) AS TOTAL_SALES FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID GROUP BY M.RETIRE_YN ORDER BY M.RETIRE_YN ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE · 코호트 비교 접근 순서",
        "body": "CTE · 코호트 비교 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `B.MEMBER_ID` 입니다.",
        "codeExample": "B.MEMBER_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `B.MEMBER_ID` 를 적용해 보세요.",
        "codeExample": "B.MEMBER_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH BUY AS (SELECT MEMBER_ID, SUM(ORDER_PRICE) AS AMT FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.RETIRE_YN, COUNT(*) AS TOTAL_M, COUNT(B.MEMBER_ID) AS BUYER_M, NVL(SUM(B.AMT), 0) AS TOTAL_SALES FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID GROUP BY M.RETIRE_YN ORDER BY M.RETIRE_YN ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4E — CTE · 코호트 비교",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 성별 구매력 비교 CTE",
      "story": "재직자 vs 퇴직자 구매력 비교 CTE의 심화 변형 쿼리입니다.",
      "goal": "변형: 성별 구매력 비교 CTE 조건에 맞는 SQL을 작성하세요. (기대 결과: 2행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 2행 · 첫 행 예시: ('F', 4, 1240)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH BUY AS (SELECT MEMBER_ID, SUM(ORDER_PRICE) AS AMT FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.GENDER, COUNT(*) AS TOTAL_M, NVL(SUM(B.AMT), 0) AS TOTAL_SALES FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID GROUP BY M.GENDER ORDER BY M.GENDER ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH BUY AS (SELECT MEMBER_ID, SUM(ORDER_PRICE) AS AMT FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.GENDER, COUNT(*) AS TOTAL_M, NVL(SUM(B.AMT), 0) AS TOTAL_SALES FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID GROUP BY M.GENDER ORDER BY M.GENDER ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-23",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-cte2",
    "sectionTitle": "다중 CTE · 고객 세그먼트(RFM 기초)",
    "orderInStage": 23,
    "type": "write",
    "bossTier": "none",
    "title": "직급별 평균 급여 vs 평균 구매액 비교",
    "conceptTag": "다중 CTE 조인",
    "story": "직급(JOB_TITLE)별로 평균 급여와 소속 회원의 1인당 평균 구매액을 비교하세요.",
    "goal": "직급(JOB_TITLE)별로 평균 급여와 소속 회원의 1인당 평균 구매액을 비교하세요. (기대 결과: 5행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 5행 · 첫 행 예시: ('책임', 4800.0, 1330.0)",
    "starterCode": "WITH BUY AS (SELECT MEMBER_ID, SUM(ORDER_PRICE) AS AMT FROM GUILD_ORDER GROUP BY MEMBER_ID)\nSELECT M.JOB_TITLE, ROUND(AVG(M.GOLD_SALARY)) AS AVG_SAL, ROUND(AVG(NVL(___, 0))) AS AVG_BUY\n  FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID\n GROUP BY M.JOB_TITLE\n ORDER BY AVG_BUY DESC, M.JOB_TITLE ASC;\n",
    "solutionCode": "WITH BUY AS (SELECT MEMBER_ID, SUM(ORDER_PRICE) AS AMT FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.JOB_TITLE, ROUND(AVG(M.GOLD_SALARY)) AS AVG_SAL, ROUND(AVG(NVL(B.AMT, 0))) AS AVG_BUY FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID GROUP BY M.JOB_TITLE ORDER BY AVG_BUY DESC, M.JOB_TITLE ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH BUY AS (SELECT MEMBER_ID, SUM(ORDER_PRICE) AS AMT FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.JOB_TITLE, ROUND(AVG(M.GOLD_SALARY)) AS AVG_SAL, ROUND(AVG(NVL(B.AMT, 0))) AS AVG_BUY FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID GROUP BY M.JOB_TITLE ORDER BY AVG_BUY DESC, M.JOB_TITLE ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "다중 CTE 조인 접근 순서",
        "body": "다중 CTE 조인 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `B.AMT` 입니다.",
        "codeExample": "B.AMT"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `B.AMT` 를 적용해 보세요.",
        "codeExample": "B.AMT"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH BUY AS (SELECT MEMBER_ID, SUM(ORDER_PRICE) AS AMT FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.JOB_TITLE, ROUND(AVG(M.GOLD_SALARY)) AS AVG_SAL, ROUND(AVG(NVL(B.AMT, 0))) AS AVG_BUY FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID GROUP BY M.JOB_TITLE ORDER BY AVG_BUY DESC, M.JOB_TITLE ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4E — 다중 CTE 조인",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 직급별 총 주문 건수",
      "story": "직급별 평균 급여 vs 평균 구매액 비교의 심화 변형 쿼리입니다.",
      "goal": "변형: 직급별 총 주문 건수 조건에 맞는 SQL을 작성하세요. (기대 결과: 5행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 5행 · 첫 행 예시: ('선임', 3)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH BUY AS (SELECT MEMBER_ID, COUNT(*) AS CNT FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.JOB_TITLE, SUM(NVL(B.CNT, 0)) AS TOTAL_ORDERS FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID GROUP BY M.JOB_TITLE ORDER BY TOTAL_ORDERS DESC, M.JOB_TITLE ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH BUY AS (SELECT MEMBER_ID, COUNT(*) AS CNT FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.JOB_TITLE, SUM(NVL(B.CNT, 0)) AS TOTAL_ORDERS FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID GROUP BY M.JOB_TITLE ORDER BY TOTAL_ORDERS DESC, M.JOB_TITLE ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-24",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-cte2",
    "sectionTitle": "다중 CTE · 고객 세그먼트(RFM 기초)",
    "orderInStage": 24,
    "type": "write",
    "bossTier": "none",
    "title": "첫 구매월(코호트)별 회원 수 집계",
    "conceptTag": "CTE · 코호트 분석 기초",
    "story": "각 구매 회원의 첫 주문월(MIN(SUBSTR(ORDER_DATE,1,6)))을 구한 뒤, 첫 구매월별 신규 구매자 수를 세세요.",
    "goal": "각 구매 회원의 첫 주문월(MIN(SUBSTR(ORDER_DATE,1,6)))을 구한 뒤, 첫 구매월별 신규 구매자 수를 세세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('202601', 1)",
    "starterCode": "WITH FIRST_BUY AS (\n  SELECT MEMBER_ID, MIN(SUBSTR(ORDER_DATE, 1, 6)) AS FIRST_YM\n    FROM GUILD_ORDER GROUP BY ___\n)\nSELECT FIRST_YM, COUNT(*) AS NEW_BUYERS FROM FIRST_BUY GROUP BY FIRST_YM ORDER BY FIRST_YM ASC;\n",
    "solutionCode": "WITH FIRST_BUY AS (SELECT MEMBER_ID, MIN(SUBSTR(ORDER_DATE,1,6)) AS FIRST_YM FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT FIRST_YM, COUNT(*) AS NEW_BUYERS FROM FIRST_BUY GROUP BY FIRST_YM ORDER BY FIRST_YM ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH FIRST_BUY AS (SELECT MEMBER_ID, MIN(SUBSTR(ORDER_DATE,1,6)) AS FIRST_YM FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT FIRST_YM, COUNT(*) AS NEW_BUYERS FROM FIRST_BUY GROUP BY FIRST_YM ORDER BY FIRST_YM ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE · 코호트 분석 기초 접근 순서",
        "body": "CTE · 코호트 분석 기초 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `MEMBER_ID` 입니다.",
        "codeExample": "MEMBER_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `MEMBER_ID` 를 적용해 보세요.",
        "codeExample": "MEMBER_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH FIRST_BUY AS (SELECT MEMBER_ID, MIN(SUBSTR(ORDER_DATE,1,6)) AS FIRST_YM FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT FIRST_YM, COUNT(*) AS NEW_BUYERS FROM FIRST_BUY GROUP BY FIRST_YM ORDER BY FIRST_YM ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4E — CTE · 코호트 분석 기초",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 최근 구매월별 회원 수",
      "story": "첫 구매월(코호트)별 회원 수 집계의 심화 변형 쿼리입니다.",
      "goal": "변형: 최근 구매월별 회원 수 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('202601', 1)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH LAST_BUY AS (SELECT MEMBER_ID, MAX(SUBSTR(ORDER_DATE,1,6)) AS LAST_YM FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT LAST_YM, COUNT(*) AS BUYERS FROM LAST_BUY GROUP BY LAST_YM ORDER BY LAST_YM ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH LAST_BUY AS (SELECT MEMBER_ID, MAX(SUBSTR(ORDER_DATE,1,6)) AS LAST_YM FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT LAST_YM, COUNT(*) AS BUYERS FROM LAST_BUY GROUP BY LAST_YM ORDER BY LAST_YM ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-25",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-cte2",
    "sectionTitle": "다중 CTE · 고객 세그먼트(RFM 기초)",
    "orderInStage": 25,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 회원별 Recency·Frequency·Monetary (RFM 표)",
    "conceptTag": "RFM 분석 종합 CTE",
    "story": "구매 이력이 있는 5명 회원의 최근 구매일(R), 구매 횟수(F), 총 구매액(M)을 이름과 함께 정리하세요.",
    "goal": "구매 이력이 있는 5명 회원의 최근 구매일(R), 구매 횟수(F), 총 구매액(M)을 이름과 함께 정리하세요. (기대 결과: 5행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 5행 · 첫 행 예시: ('노아', '20260319', 2, 1330)",
    "starterCode": "WITH RFM AS (\n  SELECT MEMBER_ID, MAX(ORDER_DATE) AS RECENCY, COUNT(*) AS FREQ, SUM(ORDER_PRICE) AS MONETARY\n    FROM GUILD_ORDER GROUP BY MEMBER_ID\n)\nSELECT M.MEMBER_NAME, R.RECENCY, R.FREQ, R.MONETARY\n  FROM RFM R INNER JOIN GUILD_MEMBER M ON ___\n ORDER BY R.MONETARY DESC;\n",
    "solutionCode": "WITH RFM AS (SELECT MEMBER_ID, MAX(ORDER_DATE) AS RECENCY, COUNT(*) AS FREQ, SUM(ORDER_PRICE) AS MONETARY FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.MEMBER_NAME, R.RECENCY, R.FREQ, R.MONETARY FROM RFM R INNER JOIN GUILD_MEMBER M ON R.MEMBER_ID = M.MEMBER_ID ORDER BY R.MONETARY DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH RFM AS (SELECT MEMBER_ID, MAX(ORDER_DATE) AS RECENCY, COUNT(*) AS FREQ, SUM(ORDER_PRICE) AS MONETARY FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.MEMBER_NAME, R.RECENCY, R.FREQ, R.MONETARY FROM RFM R INNER JOIN GUILD_MEMBER M ON R.MEMBER_ID = M.MEMBER_ID ORDER BY R.MONETARY DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "RFM 분석 종합 CTE 접근 순서",
        "body": "RFM 분석 종합 CTE 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `R.MEMBER_ID = M.MEMBER_ID` 입니다.",
        "codeExample": "R.MEMBER_ID = M.MEMBER_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `R.MEMBER_ID = M.MEMBER_ID` 를 적용해 보세요.",
        "codeExample": "R.MEMBER_ID = M.MEMBER_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH RFM AS (SELECT MEMBER_ID, MAX(ORDER_DATE) AS RECENCY, COUNT(*) AS FREQ, SUM(ORDER_PRICE) AS MONETARY FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.MEMBER_NAME, R.RECENCY, R.FREQ, R.MONETARY FROM RFM R INNER JOIN GUILD_MEMBER M ON R.MEMBER_ID = M.MEMBER_ID ORDER BY R.MONETARY DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4E — RFM 분석 종합 CTE",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 회원별 평균 객단가(AOV)",
      "story": "[보스] 회원별 Recency·Frequency·Monetary (RFM 표)의 심화 변형 쿼리입니다.",
      "goal": "변형: 회원별 평균 객단가(AOV) 조건에 맞는 SQL을 작성하세요. (기대 결과: 5행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 5행 · 첫 행 예시: ('레오', 1, 1200, 1200.0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH RFM AS (SELECT MEMBER_ID, COUNT(*) AS F, SUM(ORDER_PRICE) AS M FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.MEMBER_NAME, R.F, R.M, ROUND(R.M * 1.0 / R.F) AS AOV FROM RFM R INNER JOIN GUILD_MEMBER M ON R.MEMBER_ID = M.MEMBER_ID ORDER BY AOV DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH RFM AS (SELECT MEMBER_ID, COUNT(*) AS F, SUM(ORDER_PRICE) AS M FROM GUILD_ORDER GROUP BY MEMBER_ID) SELECT M.MEMBER_NAME, R.F, R.M, ROUND(R.M * 1.0 / R.F) AS AOV FROM RFM R INNER JOIN GUILD_MEMBER M ON R.MEMBER_ID = M.MEMBER_ID ORDER BY AOV DESC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "sphinx_string",
      "name": "SQL S4E 심연 보스",
      "title": "SQL S4E 구간 보스",
      "maxHp": 220,
      "introLine": "RFM 분석 종합 CTE 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-26",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-audit",
    "sectionTitle": "실무 데이터 품질 감사 · 이상치 탐지",
    "orderInStage": 26,
    "type": "write",
    "bossTier": "none",
    "title": "회원 마스터 3대 무결성 규칙 감사 및 품질 점수(%) (CTE + EXISTS)",
    "conceptTag": "CTE · EXISTS · 다중 품질 규칙 감사",
    "story": "① 재직·퇴사일 정합성, ② 입사일 > 생년월일, ③ 유효 부서 FK(EXISTS) 3대 규칙을 모두 통과한 비율(QUALITY_PCT)을 상태별로 감사하세요.",
    "goal": "① 재직·퇴사일 정합성, ② 입사일 > 생년월일, ③ 유효 부서 FK(EXISTS) 3대 규칙을 모두 통과한 비율(QUALITY_PCT)을 상태별로 감사하세요. (기대 결과: 2행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 2행 · 첫 행 예시: ('N', 5, 5, 100.0)",
    "starterCode": "WITH CHK AS (\n  SELECT M.RETIRE_YN\n       , CASE WHEN ((M.RETIRE_YN='N' AND M.RETIRED_AT IS NULL) OR (M.RETIRE_YN='Y' AND M.RETIRED_AT IS NOT NULL))\n                   AND M.HIRE_DATE > M.BIRTH_DATE\n                   AND EXISTS (SELECT 1 FROM GUILD_DEPT D WHERE ___) THEN 1 ELSE 0 END AS ALL_OK\n    FROM GUILD_MEMBER M\n)\nSELECT RETIRE_YN, COUNT(*) AS CNT, SUM(ALL_OK) AS PASS_CNT\n     , ROUND(100.0 * SUM(ALL_OK) / COUNT(*), 1) AS QUALITY_PCT\n  FROM CHK GROUP BY RETIRE_YN ORDER BY RETIRE_YN ASC;\n",
    "solutionCode": "WITH CHK AS (SELECT M.RETIRE_YN, CASE WHEN ((M.RETIRE_YN='N' AND M.RETIRED_AT IS NULL) OR (M.RETIRE_YN='Y' AND M.RETIRED_AT IS NOT NULL)) AND M.HIRE_DATE > M.BIRTH_DATE AND EXISTS (SELECT 1 FROM GUILD_DEPT D WHERE D.DEPT_ID = M.DEPT_ID) THEN 1 ELSE 0 END AS ALL_OK FROM GUILD_MEMBER M) SELECT RETIRE_YN, COUNT(*) AS CNT, SUM(ALL_OK) AS PASS_CNT, ROUND(100.0 * SUM(ALL_OK) / COUNT(*), 1) AS QUALITY_PCT FROM CHK GROUP BY RETIRE_YN ORDER BY RETIRE_YN ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH CHK AS (SELECT M.RETIRE_YN, CASE WHEN ((M.RETIRE_YN='N' AND M.RETIRED_AT IS NULL) OR (M.RETIRE_YN='Y' AND M.RETIRED_AT IS NOT NULL)) AND M.HIRE_DATE > M.BIRTH_DATE AND EXISTS (SELECT 1 FROM GUILD_DEPT D WHERE D.DEPT_ID = M.DEPT_ID) THEN 1 ELSE 0 END AS ALL_OK FROM GUILD_MEMBER M) SELECT RETIRE_YN, COUNT(*) AS CNT, SUM(ALL_OK) AS PASS_CNT, ROUND(100.0 * SUM(ALL_OK) / COUNT(*), 1) AS QUALITY_PCT FROM CHK GROUP BY RETIRE_YN ORDER BY RETIRE_YN ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE · EXISTS · 다중 품질 규칙 감사 접근 순서",
        "body": "CTE · EXISTS · 다중 품질 규칙 감사 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `D.DEPT_ID = M.DEPT_ID` 입니다.",
        "codeExample": "D.DEPT_ID = M.DEPT_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `D.DEPT_ID = M.DEPT_ID` 를 적용해 보세요.",
        "codeExample": "D.DEPT_ID = M.DEPT_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH CHK AS (SELECT M.RETIRE_YN, CASE WHEN ((M.RETIRE_YN='N' AND M.RETIRED_AT IS NULL) OR (M.RETIRE_YN='Y' AND M.RETIRED_AT IS NOT NULL)) AND M.HIRE_DATE > M.BIRTH_DATE AND EXISTS (SELECT 1 FROM GUILD_DEPT D WHERE D.DEPT_ID = M.DEPT_ID) THEN 1 ELSE 0 END AS ALL_OK FROM GUILD_MEMBER M) SELECT RETIRE_YN, COUNT(*) AS CNT, SUM(ALL_OK) AS PASS_CNT, ROUND(100.0 * SUM(ALL_OK) / COUNT(*), 1) AS QUALITY_PCT FROM CHK GROUP BY RETIRE_YN ORDER BY RETIRE_YN ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4F — CTE · EXISTS · 다중 품질 규칙 감사",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 과목별 성적 유효율(비NULL·0~100 범위) 감사",
      "story": "회원 마스터 3대 무결성 규칙 감사 및 품질 점수(%) (CTE + EXISTS)의 심화 변형 쿼리입니다.",
      "goal": "변형: 과목별 성적 유효율(비NULL·0~100 범위) 감사 조건에 맞는 SQL을 작성하세요. (기대 결과: 2행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 2행 · 첫 행 예시: ('SQL', 4, 4, 100.0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH CHK AS (SELECT SUBJECT, COUNT(*) AS TOT, SUM(CASE WHEN SCORE IS NOT NULL AND SCORE BETWEEN 0 AND 100 THEN 1 ELSE 0 END) AS VALID_CNT FROM ACADEMY_SCORE GROUP BY SUBJECT) SELECT SUBJECT, TOT, VALID_CNT, ROUND(100.0 * VALID_CNT / TOT, 1) AS VALID_PCT FROM CHK ORDER BY SUBJECT ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH CHK AS (SELECT SUBJECT, COUNT(*) AS TOT, SUM(CASE WHEN SCORE IS NOT NULL AND SCORE BETWEEN 0 AND 100 THEN 1 ELSE 0 END) AS VALID_CNT FROM ACADEMY_SCORE GROUP BY SUBJECT) SELECT SUBJECT, TOT, VALID_CNT, ROUND(100.0 * VALID_CNT / TOT, 1) AS VALID_PCT FROM CHK ORDER BY SUBJECT ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-27",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-audit",
    "sectionTitle": "실무 데이터 품질 감사 · 이상치 탐지",
    "orderInStage": 27,
    "type": "write",
    "bossTier": "none",
    "title": "주문 단가 vs 상품 마스터 정가 일치 감사",
    "conceptTag": "조인 정합성 감사",
    "story": "GUILD_ORDER의 ORDER_PRICE가 GUILD_ITEM의 정가 PRICE와 일치하는 주문 건수와 불일치 건수를 확인하세요.",
    "goal": "GUILD_ORDER의 ORDER_PRICE가 GUILD_ITEM의 정가 PRICE와 일치하는 주문 건수와 불일치 건수를 확인하세요. (기대 결과: 1행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 1행 · 첫 행 예시: (7, 0)",
    "starterCode": "SELECT SUM(CASE WHEN O.ORDER_PRICE = I.PRICE THEN 1 ELSE 0 END) AS MATCH_CNT\n     , SUM(CASE WHEN ___ THEN 1 ELSE 0 END) AS DIFF_CNT\n  FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID;\n",
    "solutionCode": "SELECT SUM(CASE WHEN O.ORDER_PRICE = I.PRICE THEN 1 ELSE 0 END) AS MATCH_CNT, SUM(CASE WHEN O.ORDER_PRICE <> I.PRICE THEN 1 ELSE 0 END) AS DIFF_CNT FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT SUM(CASE WHEN O.ORDER_PRICE = I.PRICE THEN 1 ELSE 0 END) AS MATCH_CNT, SUM(CASE WHEN O.ORDER_PRICE <> I.PRICE THEN 1 ELSE 0 END) AS DIFF_CNT FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID;",
      "orderMatters": false
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "조인 정합성 감사 접근 순서",
        "body": "조인 정합성 감사 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `O.ORDER_PRICE <> I.PRICE` 입니다.",
        "codeExample": "O.ORDER_PRICE <> I.PRICE"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `O.ORDER_PRICE <> I.PRICE` 를 적용해 보세요.",
        "codeExample": "O.ORDER_PRICE <> I.PRICE"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT SUM(CASE WHEN O.ORDER_PRICE = I.PRICE THEN 1 ELSE 0 END) AS MATCH_CNT, SUM(CASE WHEN O.ORDER_PRICE <> I.PRICE THEN 1 ELSE 0 END) AS DIFF_CNT FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID;"
      }
    ],
    "sourceRef": "SQL 고급 S4F — 조인 정합성 감사",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 주문별 정가 괴리 확인",
      "story": "주문 단가 vs 상품 마스터 정가 일치 감사의 심화 변형 쿼리입니다.",
      "goal": "변형: 주문별 정가 괴리 확인 조건에 맞는 SQL을 작성하세요. (기대 결과: 7행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 7행 · 첫 행 예시: ('O001', 0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT O.ORDER_ID, O.ORDER_PRICE - I.PRICE AS PRICE_GAP FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID ORDER BY O.ORDER_ID ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT O.ORDER_ID, O.ORDER_PRICE - I.PRICE AS PRICE_GAP FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID ORDER BY O.ORDER_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-28",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-audit",
    "sectionTitle": "실무 데이터 품질 감사 · 이상치 탐지",
    "orderInStage": 28,
    "type": "write",
    "bossTier": "none",
    "title": "미판매·미리뷰 고립 상품 동시 감사",
    "conceptTag": "이중 NOT EXISTS 감사",
    "story": "주문도 없고 리뷰도 없는 완전히 고립된 상품을 이중 NOT EXISTS로 찾아내세요.",
    "goal": "주문도 없고 리뷰도 없는 완전히 고립된 상품을 이중 NOT EXISTS로 찾아내세요. (기대 결과: 1행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 1행 · 첫 행 예시: ('I006', '수습 단검')",
    "starterCode": "SELECT I.ITEM_ID, I.ITEM_NAME\n  FROM GUILD_ITEM I\n WHERE NOT EXISTS (SELECT 1 FROM GUILD_ORDER O WHERE O.ITEM_ID = I.ITEM_ID)\n   AND NOT EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE ___);\n",
    "solutionCode": "SELECT I.ITEM_ID, I.ITEM_NAME FROM GUILD_ITEM I WHERE NOT EXISTS (SELECT 1 FROM GUILD_ORDER O WHERE O.ITEM_ID = I.ITEM_ID) AND NOT EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = I.ITEM_ID);",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT I.ITEM_ID, I.ITEM_NAME FROM GUILD_ITEM I WHERE NOT EXISTS (SELECT 1 FROM GUILD_ORDER O WHERE O.ITEM_ID = I.ITEM_ID) AND NOT EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = I.ITEM_ID);",
      "orderMatters": false
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "이중 NOT EXISTS 감사 접근 순서",
        "body": "이중 NOT EXISTS 감사 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `R.ITEM_ID = I.ITEM_ID` 입니다.",
        "codeExample": "R.ITEM_ID = I.ITEM_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `R.ITEM_ID = I.ITEM_ID` 를 적용해 보세요.",
        "codeExample": "R.ITEM_ID = I.ITEM_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT I.ITEM_ID, I.ITEM_NAME FROM GUILD_ITEM I WHERE NOT EXISTS (SELECT 1 FROM GUILD_ORDER O WHERE O.ITEM_ID = I.ITEM_ID) AND NOT EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = I.ITEM_ID);"
      }
    ],
    "sourceRef": "SQL 고급 S4F — 이중 NOT EXISTS 감사",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 주문·리뷰 모두 존재하는 활성 상품",
      "story": "미판매·미리뷰 고립 상품 동시 감사의 심화 변형 쿼리입니다.",
      "goal": "변형: 주문·리뷰 모두 존재하는 활성 상품 조건에 맞는 SQL을 작성하세요. (기대 결과: 5행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 5행 · 첫 행 예시: ('I001', '체력 물약')",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT I.ITEM_ID, I.ITEM_NAME FROM GUILD_ITEM I WHERE EXISTS (SELECT 1 FROM GUILD_ORDER O WHERE O.ITEM_ID = I.ITEM_ID) AND EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = I.ITEM_ID) ORDER BY I.ITEM_ID ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT I.ITEM_ID, I.ITEM_NAME FROM GUILD_ITEM I WHERE EXISTS (SELECT 1 FROM GUILD_ORDER O WHERE O.ITEM_ID = I.ITEM_ID) AND EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = I.ITEM_ID) ORDER BY I.ITEM_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-29",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-audit",
    "sectionTitle": "실무 데이터 품질 감사 · 이상치 탐지",
    "orderInStage": 29,
    "type": "write",
    "bossTier": "none",
    "title": "평균 + 1표준편차급 고액 주문 이상치 탐색",
    "conceptTag": "통계 기준 이상치 탐지",
    "story": "평균 주문액의 1.5배를 초과하는 초고액 주문을 탐지하세요.",
    "goal": "평균 주문액의 1.5배를 초과하는 초고액 주문을 탐지하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('O005', 'M006', 1200)",
    "starterCode": "SELECT ORDER_ID, MEMBER_ID, ORDER_PRICE\n  FROM GUILD_ORDER\n WHERE ORDER_PRICE > (SELECT ___ FROM GUILD_ORDER)\n ORDER BY ORDER_PRICE DESC, ORDER_ID ASC;\n",
    "solutionCode": "SELECT ORDER_ID, MEMBER_ID, ORDER_PRICE FROM GUILD_ORDER WHERE ORDER_PRICE > (SELECT AVG(ORDER_PRICE) * 1.5 FROM GUILD_ORDER) ORDER BY ORDER_PRICE DESC, ORDER_ID ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT ORDER_ID, MEMBER_ID, ORDER_PRICE FROM GUILD_ORDER WHERE ORDER_PRICE > (SELECT AVG(ORDER_PRICE) * 1.5 FROM GUILD_ORDER) ORDER BY ORDER_PRICE DESC, ORDER_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "통계 기준 이상치 탐지 접근 순서",
        "body": "통계 기준 이상치 탐지 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `AVG(ORDER_PRICE) * 1.5` 입니다.",
        "codeExample": "AVG(ORDER_PRICE) * 1.5"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `AVG(ORDER_PRICE) * 1.5` 를 적용해 보세요.",
        "codeExample": "AVG(ORDER_PRICE) * 1.5"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT ORDER_ID, MEMBER_ID, ORDER_PRICE FROM GUILD_ORDER WHERE ORDER_PRICE > (SELECT AVG(ORDER_PRICE) * 1.5 FROM GUILD_ORDER) ORDER BY ORDER_PRICE DESC, ORDER_ID ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4F — 통계 기준 이상치 탐지",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 평균 절반 미만 초소액 주문",
      "story": "평균 + 1표준편차급 고액 주문 이상치 탐색의 심화 변형 쿼리입니다.",
      "goal": "변형: 평균 절반 미만 초소액 주문 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('O002', 'M001', 120)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT ORDER_ID, MEMBER_ID, ORDER_PRICE FROM GUILD_ORDER WHERE ORDER_PRICE < (SELECT AVG(ORDER_PRICE) * 0.5 FROM GUILD_ORDER) ORDER BY ORDER_PRICE ASC, ORDER_ID ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT ORDER_ID, MEMBER_ID, ORDER_PRICE FROM GUILD_ORDER WHERE ORDER_PRICE < (SELECT AVG(ORDER_PRICE) * 0.5 FROM GUILD_ORDER) ORDER BY ORDER_PRICE ASC, ORDER_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-30",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-audit",
    "sectionTitle": "실무 데이터 품질 감사 · 이상치 탐지",
    "orderInStage": 30,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 전 테이블 행 수·점유율(%) 및 FK 고아 레코드 통합 헬스체크",
    "conceptTag": "CTE · UNION ALL · Window 비중",
    "story": "5개 핵심 테이블의 행 수와 주문 테이블의 고아 회원 FK 건수를 UNION ALL CTE로 모은 뒤 전체 대비 점유율(%)을 윈도우 함수로 산출하세요.",
    "goal": "5개 핵심 테이블의 행 수와 주문 테이블의 고아 회원 FK 건수를 UNION ALL CTE로 모은 뒤 전체 대비 점유율(%)을 윈도우 함수로 산출하세요. (기대 결과: 6행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 6행 · 첫 행 예시: ('GUILD_MEMBER', 8, 25.0)",
    "starterCode": "WITH STATS AS (\n  SELECT 'GUILD_DEPT' AS TBL, COUNT(*) AS ROW_CNT FROM GUILD_DEPT\n  UNION ALL SELECT 'GUILD_MEMBER', COUNT(*) FROM GUILD_MEMBER\n  UNION ALL SELECT 'GUILD_ITEM', COUNT(*) FROM GUILD_ITEM\n  UNION ALL SELECT 'GUILD_ORDER', COUNT(*) FROM GUILD_ORDER\n  UNION ALL SELECT 'GUILD_REVIEW', COUNT(*) FROM GUILD_REVIEW\n  UNION ALL SELECT 'ORPHAN_ORDER_FK', COUNT(*) FROM GUILD_ORDER O WHERE NOT EXISTS (SELECT 1 FROM GUILD_MEMBER M WHERE M.MEMBER_ID = O.MEMBER_ID)\n)\nSELECT TBL, ROW_CNT, ROUND(100.0 * ROW_CNT / SUM(ROW_CNT) OVER (___), 1) AS SHARE_PCT\n  FROM STATS ORDER BY ROW_CNT DESC, TBL ASC;\n",
    "solutionCode": "WITH STATS AS (SELECT 'GUILD_DEPT' AS TBL, COUNT(*) AS ROW_CNT FROM GUILD_DEPT UNION ALL SELECT 'GUILD_MEMBER', COUNT(*) FROM GUILD_MEMBER UNION ALL SELECT 'GUILD_ITEM', COUNT(*) FROM GUILD_ITEM UNION ALL SELECT 'GUILD_ORDER', COUNT(*) FROM GUILD_ORDER UNION ALL SELECT 'GUILD_REVIEW', COUNT(*) FROM GUILD_REVIEW UNION ALL SELECT 'ORPHAN_ORDER_FK', COUNT(*) FROM GUILD_ORDER O WHERE NOT EXISTS (SELECT 1 FROM GUILD_MEMBER M WHERE M.MEMBER_ID = O.MEMBER_ID)) SELECT TBL, ROW_CNT, ROUND(100.0 * ROW_CNT / SUM(ROW_CNT) OVER (), 1) AS SHARE_PCT FROM STATS ORDER BY ROW_CNT DESC, TBL ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH STATS AS (SELECT 'GUILD_DEPT' AS TBL, COUNT(*) AS ROW_CNT FROM GUILD_DEPT UNION ALL SELECT 'GUILD_MEMBER', COUNT(*) FROM GUILD_MEMBER UNION ALL SELECT 'GUILD_ITEM', COUNT(*) FROM GUILD_ITEM UNION ALL SELECT 'GUILD_ORDER', COUNT(*) FROM GUILD_ORDER UNION ALL SELECT 'GUILD_REVIEW', COUNT(*) FROM GUILD_REVIEW UNION ALL SELECT 'ORPHAN_ORDER_FK', COUNT(*) FROM GUILD_ORDER O WHERE NOT EXISTS (SELECT 1 FROM GUILD_MEMBER M WHERE M.MEMBER_ID = O.MEMBER_ID)) SELECT TBL, ROW_CNT, ROUND(100.0 * ROW_CNT / SUM(ROW_CNT) OVER (), 1) AS SHARE_PCT FROM STATS ORDER BY ROW_CNT DESC, TBL ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE · UNION ALL · Window 비중 접근 순서",
        "body": "CTE · UNION ALL · Window 비중 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `빈 괄호 OVER ()` 입니다.",
        "codeExample": "빈 괄호 OVER ()"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `빈 괄호 OVER ()` 를 적용해 보세요.",
        "codeExample": "빈 괄호 OVER ()"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH STATS AS (SELECT 'GUILD_DEPT' AS TBL, COUNT(*) AS ROW_CNT FROM GUILD_DEPT UNION ALL SELECT 'GUILD_MEMBER', COUNT(*) FROM GUILD_MEMBER UNION ALL SELECT 'GUILD_ITEM', COUNT(*) FROM GUILD_ITEM UNION ALL SELECT 'GUILD_ORDER', COUNT(*) FROM GUILD_ORDER UNION ALL SELECT 'GUILD_REVIEW', COUNT(*) FROM GUILD_REVIEW UNION ALL SELECT 'ORPHAN_ORDER_FK', COUNT(*) FROM GUILD_ORDER O WHERE NOT EXISTS (SELECT 1 FROM GUILD_MEMBER M WHERE M.MEMBER_ID = O.MEMBER_ID)) SELECT TBL, ROW_CNT, ROUND(100.0 * ROW_CNT / SUM(ROW_CNT) OVER (), 1) AS SHARE_PCT FROM STATS ORDER BY ROW_CNT DESC, TBL ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4F — CTE · UNION ALL · Window 비중",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 재직/퇴직 인원 비중(%) 헬스체크",
      "story": "[보스] 전 테이블 행 수·점유율(%) 및 FK 고아 레코드 통합 헬스체크의 심화 변형 쿼리입니다.",
      "goal": "변형: 재직/퇴직 인원 비중(%) 헬스체크 조건에 맞는 SQL을 작성하세요. (기대 결과: 2행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 2행 · 첫 행 예시: ('ACTIVE', 5, 62.5)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH S AS (SELECT 'ACTIVE' AS GRP, COUNT(*) AS CNT FROM GUILD_MEMBER WHERE RETIRE_YN='N' UNION ALL SELECT 'RETIRED', COUNT(*) FROM GUILD_MEMBER WHERE RETIRE_YN='Y') SELECT GRP, CNT, ROUND(100.0 * CNT / SUM(CNT) OVER (), 1) AS PCT FROM S ORDER BY CNT DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH S AS (SELECT 'ACTIVE' AS GRP, COUNT(*) AS CNT FROM GUILD_MEMBER WHERE RETIRE_YN='N' UNION ALL SELECT 'RETIRED', COUNT(*) FROM GUILD_MEMBER WHERE RETIRE_YN='Y') SELECT GRP, CNT, ROUND(100.0 * CNT / SUM(CNT) OVER (), 1) AS PCT FROM S ORDER BY CNT DESC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "SQL S4F 심연 보스",
      "title": "SQL S4F 구간 보스",
      "maxHp": 220,
      "introLine": "CTE · UNION ALL · Window 비중 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-31",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-pivot2",
    "sectionTitle": "고급 교차 피벗 · 다차원 분석",
    "orderInStage": 31,
    "type": "write",
    "bossTier": "none",
    "title": "카테고리별 가격대(저가/중가/고가) 가로 피벗",
    "conceptTag": "다중 CASE 피벗",
    "story": "카테고리별로 저가(<300), 중가(300~799), 고가(>=800) 상품 수를 가로로 집계하세요.",
    "goal": "카테고리별로 저가(<300), 중가(300~799), 고가(>=800) 상품 수를 가로로 집계하세요. (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('BOOK', 0, 0, 1)",
    "starterCode": "SELECT CATEGORY\n     , SUM(CASE WHEN PRICE < 300 THEN 1 ELSE 0 END) AS LOW_C\n     , SUM(CASE WHEN PRICE BETWEEN 300 AND 799 THEN 1 ELSE 0 END) AS MID_C\n     , SUM(CASE WHEN ___ THEN 1 ELSE 0 END) AS HIGH_C\n  FROM GUILD_ITEM GROUP BY CATEGORY ORDER BY CATEGORY ASC;\n",
    "solutionCode": "SELECT CATEGORY, SUM(CASE WHEN PRICE < 300 THEN 1 ELSE 0 END) AS LOW_C, SUM(CASE WHEN PRICE BETWEEN 300 AND 799 THEN 1 ELSE 0 END) AS MID_C, SUM(CASE WHEN PRICE >= 800 THEN 1 ELSE 0 END) AS HIGH_C FROM GUILD_ITEM GROUP BY CATEGORY ORDER BY CATEGORY ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT CATEGORY, SUM(CASE WHEN PRICE < 300 THEN 1 ELSE 0 END) AS LOW_C, SUM(CASE WHEN PRICE BETWEEN 300 AND 799 THEN 1 ELSE 0 END) AS MID_C, SUM(CASE WHEN PRICE >= 800 THEN 1 ELSE 0 END) AS HIGH_C FROM GUILD_ITEM GROUP BY CATEGORY ORDER BY CATEGORY ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "다중 CASE 피벗 접근 순서",
        "body": "다중 CASE 피벗 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `PRICE >= 800` 입니다.",
        "codeExample": "PRICE >= 800"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `PRICE >= 800` 를 적용해 보세요.",
        "codeExample": "PRICE >= 800"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT CATEGORY, SUM(CASE WHEN PRICE < 300 THEN 1 ELSE 0 END) AS LOW_C, SUM(CASE WHEN PRICE BETWEEN 300 AND 799 THEN 1 ELSE 0 END) AS MID_C, SUM(CASE WHEN PRICE >= 800 THEN 1 ELSE 0 END) AS HIGH_C FROM GUILD_ITEM GROUP BY CATEGORY ORDER BY CATEGORY ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4G — 다중 CASE 피벗",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 카테고리별 재고 부족/충분 피벗",
      "story": "카테고리별 가격대(저가/중가/고가) 가로 피벗의 심화 변형 쿼리입니다.",
      "goal": "변형: 카테고리별 재고 부족/충분 피벗 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('BOOK', 1, 0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT CATEGORY, SUM(CASE WHEN STOCK_QTY < 100 THEN 1 ELSE 0 END) AS LOW_STK, SUM(CASE WHEN STOCK_QTY >= 100 THEN 1 ELSE 0 END) AS OK_STK FROM GUILD_ITEM GROUP BY CATEGORY ORDER BY CATEGORY ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT CATEGORY, SUM(CASE WHEN STOCK_QTY < 100 THEN 1 ELSE 0 END) AS LOW_STK, SUM(CASE WHEN STOCK_QTY >= 100 THEN 1 ELSE 0 END) AS OK_STK FROM GUILD_ITEM GROUP BY CATEGORY ORDER BY CATEGORY ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-32",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-pivot2",
    "sectionTitle": "고급 교차 피벗 · 다차원 분석",
    "orderInStage": 32,
    "type": "write",
    "bossTier": "none",
    "title": "지역별 직급 인원 피벗 (매니저/선임/기타)",
    "conceptTag": "조인 + 3단 피벗",
    "story": "지역(REGION)별로 매니저, 선임, 기타 직급 인원을 가로로 비교하세요.",
    "goal": "지역(REGION)별로 매니저, 선임, 기타 직급 인원을 가로로 비교하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('동부', 1, 1, 0)",
    "starterCode": "SELECT D.REGION\n     , SUM(CASE WHEN M.JOB_TITLE='매니저' THEN 1 ELSE 0 END) AS MGR\n     , SUM(CASE WHEN M.JOB_TITLE='선임' THEN 1 ELSE 0 END) AS SNR\n     , SUM(CASE WHEN ___ THEN 1 ELSE 0 END) AS ETC\n  FROM GUILD_DEPT D INNER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID\n GROUP BY D.REGION ORDER BY D.REGION ASC;\n",
    "solutionCode": "SELECT D.REGION, SUM(CASE WHEN M.JOB_TITLE='매니저' THEN 1 ELSE 0 END) AS MGR, SUM(CASE WHEN M.JOB_TITLE='선임' THEN 1 ELSE 0 END) AS SNR, SUM(CASE WHEN M.JOB_TITLE NOT IN ('매니저','선임') THEN 1 ELSE 0 END) AS ETC FROM GUILD_DEPT D INNER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID GROUP BY D.REGION ORDER BY D.REGION ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT D.REGION, SUM(CASE WHEN M.JOB_TITLE='매니저' THEN 1 ELSE 0 END) AS MGR, SUM(CASE WHEN M.JOB_TITLE='선임' THEN 1 ELSE 0 END) AS SNR, SUM(CASE WHEN M.JOB_TITLE NOT IN ('매니저','선임') THEN 1 ELSE 0 END) AS ETC FROM GUILD_DEPT D INNER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID GROUP BY D.REGION ORDER BY D.REGION ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "조인 + 3단 피벗 접근 순서",
        "body": "조인 + 3단 피벗 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `M.JOB_TITLE NOT IN ('매니저','선임')` 입니다.",
        "codeExample": "M.JOB_TITLE NOT IN ('매니저','선임')"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `M.JOB_TITLE NOT IN ('매니저','선임')` 를 적용해 보세요.",
        "codeExample": "M.JOB_TITLE NOT IN ('매니저','선임')"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT D.REGION, SUM(CASE WHEN M.JOB_TITLE='매니저' THEN 1 ELSE 0 END) AS MGR, SUM(CASE WHEN M.JOB_TITLE='선임' THEN 1 ELSE 0 END) AS SNR, SUM(CASE WHEN M.JOB_TITLE NOT IN ('매니저','선임') THEN 1 ELSE 0 END) AS ETC FROM GUILD_DEPT D INNER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID GROUP BY D.REGION ORDER BY D.REGION ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4G — 조인 + 3단 피벗",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 지역별 인원 및 평균 급여",
      "story": "지역별 직급 인원 피벗 (매니저/선임/기타)의 심화 변형 쿼리입니다.",
      "goal": "변형: 지역별 인원 및 평균 급여 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('북부', 2, 4550.0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT D.REGION, COUNT(*) AS CNT, ROUND(AVG(M.GOLD_SALARY)) AS AVG_SAL FROM GUILD_DEPT D INNER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID GROUP BY D.REGION ORDER BY AVG_SAL DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT D.REGION, COUNT(*) AS CNT, ROUND(AVG(M.GOLD_SALARY)) AS AVG_SAL FROM GUILD_DEPT D INNER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID GROUP BY D.REGION ORDER BY AVG_SAL DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-33",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-pivot2",
    "sectionTitle": "고급 교차 피벗 · 다차원 분석",
    "orderInStage": 33,
    "type": "write",
    "bossTier": "none",
    "title": "월별 카테고리 매출 피벗 (1~3월)",
    "conceptTag": "조인 + 월별 카테고리 피벗",
    "story": "월별(YM)로 BOOK, WEAPON, 기타 카테고리 매출을 나란히 비교하세요.",
    "goal": "월별(YM)로 BOOK, WEAPON, 기타 카테고리 매출을 나란히 비교하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('202601', 850, 0, 120)",
    "starterCode": "SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM\n     , SUM(CASE WHEN I.CATEGORY='BOOK' THEN O.ORDER_PRICE ELSE 0 END) AS BOOK_S\n     , SUM(CASE WHEN I.CATEGORY='WEAPON' THEN O.ORDER_PRICE ELSE 0 END) AS WEAPON_S\n     , SUM(CASE WHEN ___ THEN O.ORDER_PRICE ELSE 0 END) AS ETC_S\n  FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID\n GROUP BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY YM ASC;\n",
    "solutionCode": "SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM, SUM(CASE WHEN I.CATEGORY='BOOK' THEN O.ORDER_PRICE ELSE 0 END) AS BOOK_S, SUM(CASE WHEN I.CATEGORY='WEAPON' THEN O.ORDER_PRICE ELSE 0 END) AS WEAPON_S, SUM(CASE WHEN I.CATEGORY NOT IN ('BOOK','WEAPON') THEN O.ORDER_PRICE ELSE 0 END) AS ETC_S FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY YM ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM, SUM(CASE WHEN I.CATEGORY='BOOK' THEN O.ORDER_PRICE ELSE 0 END) AS BOOK_S, SUM(CASE WHEN I.CATEGORY='WEAPON' THEN O.ORDER_PRICE ELSE 0 END) AS WEAPON_S, SUM(CASE WHEN I.CATEGORY NOT IN ('BOOK','WEAPON') THEN O.ORDER_PRICE ELSE 0 END) AS ETC_S FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY YM ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "조인 + 월별 카테고리 피벗 접근 순서",
        "body": "조인 + 월별 카테고리 피벗 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `I.CATEGORY NOT IN ('BOOK','WEAPON')` 입니다.",
        "codeExample": "I.CATEGORY NOT IN ('BOOK','WEAPON')"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `I.CATEGORY NOT IN ('BOOK','WEAPON')` 를 적용해 보세요.",
        "codeExample": "I.CATEGORY NOT IN ('BOOK','WEAPON')"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM, SUM(CASE WHEN I.CATEGORY='BOOK' THEN O.ORDER_PRICE ELSE 0 END) AS BOOK_S, SUM(CASE WHEN I.CATEGORY='WEAPON' THEN O.ORDER_PRICE ELSE 0 END) AS WEAPON_S, SUM(CASE WHEN I.CATEGORY NOT IN ('BOOK','WEAPON') THEN O.ORDER_PRICE ELSE 0 END) AS ETC_S FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY YM ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4G — 조인 + 월별 카테고리 피벗",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 월별 활성 구매자(MAU) 및 매출",
      "story": "월별 카테고리 매출 피벗 (1~3월)의 심화 변형 쿼리입니다.",
      "goal": "변형: 월별 활성 구매자(MAU) 및 매출 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('202601', 1, 970)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM, COUNT(DISTINCT O.MEMBER_ID) AS MAU, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_ORDER O GROUP BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY YM ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM, COUNT(DISTINCT O.MEMBER_ID) AS MAU, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_ORDER O GROUP BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY YM ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-34",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-pivot2",
    "sectionTitle": "고급 교차 피벗 · 다차원 분석",
    "orderInStage": 34,
    "type": "write",
    "bossTier": "none",
    "title": "입사 세대별 급여 지수(전체평균=100) 및 구매 전환율(%)",
    "conceptTag": "다중 CTE · 코호트 지수 분석",
    "story": "입사 연도를 3개 세대로 묶어 세대별 평균 급여, 전체 평균 대비 급여 지수(SAL_INDEX), 그리고 구매 이력이 있는 모험가 전환율(BUY_RATE)을 한 번에 계산하세요.",
    "goal": "입사 연도를 3개 세대로 묶어 세대별 평균 급여, 전체 평균 대비 급여 지수(SAL_INDEX), 그리고 구매 이력이 있는 모험가 전환율(BUY_RATE)을 한 번에 계산하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('1_초기', 3, 4633.0, 112.3, 66.7)",
    "starterCode": "WITH BUY AS (SELECT DISTINCT MEMBER_ID FROM GUILD_ORDER),\nG AS (\n  SELECT CASE WHEN SUBSTR(M.HIRE_DATE,1,4)<='2020' THEN '1_초기' WHEN SUBSTR(M.HIRE_DATE,1,4)<='2023' THEN '2_중기' ELSE '3_신규' END AS GEN\n       , M.GOLD_SALARY, CASE WHEN B.MEMBER_ID IS NOT NULL THEN 1 ELSE 0 END AS HAS_BUY\n    FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID\n)\nSELECT GEN, COUNT(*) AS CNT, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL\n     , ROUND(100.0 * AVG(GOLD_SALARY) / (SELECT ___ FROM GUILD_MEMBER), 1) AS SAL_INDEX\n     , ROUND(100.0 * SUM(HAS_BUY) / COUNT(*), 1) AS BUY_RATE\n  FROM G GROUP BY GEN ORDER BY GEN ASC;\n",
    "solutionCode": "WITH BUY AS (SELECT DISTINCT MEMBER_ID FROM GUILD_ORDER), G AS (SELECT CASE WHEN SUBSTR(M.HIRE_DATE,1,4)<='2020' THEN '1_초기' WHEN SUBSTR(M.HIRE_DATE,1,4)<='2023' THEN '2_중기' ELSE '3_신규' END AS GEN, M.GOLD_SALARY, CASE WHEN B.MEMBER_ID IS NOT NULL THEN 1 ELSE 0 END AS HAS_BUY FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID) SELECT GEN, COUNT(*) AS CNT, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL, ROUND(100.0 * AVG(GOLD_SALARY) / (SELECT AVG(GOLD_SALARY) FROM GUILD_MEMBER), 1) AS SAL_INDEX, ROUND(100.0 * SUM(HAS_BUY) / COUNT(*), 1) AS BUY_RATE FROM G GROUP BY GEN ORDER BY GEN ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH BUY AS (SELECT DISTINCT MEMBER_ID FROM GUILD_ORDER), G AS (SELECT CASE WHEN SUBSTR(M.HIRE_DATE,1,4)<='2020' THEN '1_초기' WHEN SUBSTR(M.HIRE_DATE,1,4)<='2023' THEN '2_중기' ELSE '3_신규' END AS GEN, M.GOLD_SALARY, CASE WHEN B.MEMBER_ID IS NOT NULL THEN 1 ELSE 0 END AS HAS_BUY FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID) SELECT GEN, COUNT(*) AS CNT, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL, ROUND(100.0 * AVG(GOLD_SALARY) / (SELECT AVG(GOLD_SALARY) FROM GUILD_MEMBER), 1) AS SAL_INDEX, ROUND(100.0 * SUM(HAS_BUY) / COUNT(*), 1) AS BUY_RATE FROM G GROUP BY GEN ORDER BY GEN ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "다중 CTE · 코호트 지수 분석 접근 순서",
        "body": "다중 CTE · 코호트 지수 분석 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `AVG(GOLD_SALARY)` 입니다.",
        "codeExample": "AVG(GOLD_SALARY)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `AVG(GOLD_SALARY)` 를 적용해 보세요.",
        "codeExample": "AVG(GOLD_SALARY)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH BUY AS (SELECT DISTINCT MEMBER_ID FROM GUILD_ORDER), G AS (SELECT CASE WHEN SUBSTR(M.HIRE_DATE,1,4)<='2020' THEN '1_초기' WHEN SUBSTR(M.HIRE_DATE,1,4)<='2023' THEN '2_중기' ELSE '3_신규' END AS GEN, M.GOLD_SALARY, CASE WHEN B.MEMBER_ID IS NOT NULL THEN 1 ELSE 0 END AS HAS_BUY FROM GUILD_MEMBER M LEFT OUTER JOIN BUY B ON M.MEMBER_ID = B.MEMBER_ID) SELECT GEN, COUNT(*) AS CNT, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL, ROUND(100.0 * AVG(GOLD_SALARY) / (SELECT AVG(GOLD_SALARY) FROM GUILD_MEMBER), 1) AS SAL_INDEX, ROUND(100.0 * SUM(HAS_BUY) / COUNT(*), 1) AS BUY_RATE FROM G GROUP BY GEN ORDER BY GEN ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4G — 다중 CTE · 코호트 지수 분석",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 입사 연도별 평균 급여 및 전체 대비 지수",
      "story": "입사 세대별 급여 지수(전체평균=100) 및 구매 전환율(%)의 심화 변형 쿼리입니다.",
      "goal": "변형: 입사 연도별 평균 급여 및 전체 대비 지수 조건에 맞는 SQL을 작성하세요. (기대 결과: 7행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 7행 · 첫 행 예시: ('2019', 1, 5100.0, 123.6)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH G AS (SELECT SUBSTR(HIRE_DATE,1,4) AS YR, GOLD_SALARY FROM GUILD_MEMBER) SELECT YR, COUNT(*) AS CNT, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL, ROUND(100.0 * AVG(GOLD_SALARY) / (SELECT AVG(GOLD_SALARY) FROM GUILD_MEMBER), 1) AS SAL_IDX FROM G GROUP BY YR ORDER BY YR ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH G AS (SELECT SUBSTR(HIRE_DATE,1,4) AS YR, GOLD_SALARY FROM GUILD_MEMBER) SELECT YR, COUNT(*) AS CNT, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL, ROUND(100.0 * AVG(GOLD_SALARY) / (SELECT AVG(GOLD_SALARY) FROM GUILD_MEMBER), 1) AS SAL_IDX FROM G GROUP BY YR ORDER BY YR ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-35",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-pivot2",
    "sectionTitle": "고급 교차 피벗 · 다차원 분석",
    "orderInStage": 35,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 채널별 매출 + 총계 행 추가 (ROLLUP 시뮬레이션)",
    "conceptTag": "UNION ALL 소계·총계",
    "story": "채널별 주문 건수·매출 아래에 'TOTAL' 총계 행을 UNION ALL로 깔끔히 덧붙이세요.",
    "goal": "채널별 주문 건수·매출 아래에 'TOTAL' 총계 행을 UNION ALL로 깔끔히 덧붙이세요. (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('CALL_DESK', 1, 150)",
    "starterCode": "SELECT CHANNEL, COUNT(*) AS CNT, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY CHANNEL\nUNION ALL\nSELECT 'TOTAL', COUNT(*), ___ FROM GUILD_ORDER;\n",
    "solutionCode": "SELECT CHANNEL, COUNT(*) AS CNT, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY CHANNEL UNION ALL SELECT 'TOTAL', COUNT(*), SUM(ORDER_PRICE) FROM GUILD_ORDER;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT CHANNEL, COUNT(*) AS CNT, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY CHANNEL UNION ALL SELECT 'TOTAL', COUNT(*), SUM(ORDER_PRICE) FROM GUILD_ORDER;",
      "orderMatters": false
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "UNION ALL 소계·총계 접근 순서",
        "body": "UNION ALL 소계·총계 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `SUM(ORDER_PRICE)` 입니다.",
        "codeExample": "SUM(ORDER_PRICE)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `SUM(ORDER_PRICE)` 를 적용해 보세요.",
        "codeExample": "SUM(ORDER_PRICE)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT CHANNEL, COUNT(*) AS CNT, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY CHANNEL UNION ALL SELECT 'TOTAL', COUNT(*), SUM(ORDER_PRICE) FROM GUILD_ORDER;"
      }
    ],
    "sourceRef": "SQL 고급 S4G — UNION ALL 소계·총계",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 카테고리별 재고가치 + TOTAL 행",
      "story": "[보스] 채널별 매출 + 총계 행 추가 (ROLLUP 시뮬레이션)의 심화 변형 쿼리입니다.",
      "goal": "변형: 카테고리별 재고가치 + TOTAL 행 조건에 맞는 SQL을 작성하세요. (기대 결과: 5행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 5행 · 첫 행 예시: ('BOOK', 1, 38250)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT CATEGORY, COUNT(*) AS CNT, SUM(PRICE * STOCK_QTY) AS VAL FROM GUILD_ITEM GROUP BY CATEGORY UNION ALL SELECT 'TOTAL', COUNT(*), SUM(PRICE * STOCK_QTY) FROM GUILD_ITEM;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT CATEGORY, COUNT(*) AS CNT, SUM(PRICE * STOCK_QTY) AS VAL FROM GUILD_ITEM GROUP BY CATEGORY UNION ALL SELECT 'TOTAL', COUNT(*), SUM(PRICE * STOCK_QTY) FROM GUILD_ITEM;",
        "orderMatters": false
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "SQL S4G 심연 보스",
      "title": "SQL S4G 구간 보스",
      "maxHp": 220,
      "introLine": "UNION ALL 소계·총계 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-36",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-rank2",
    "sectionTitle": "그룹별 Top-N · NTILE 분위수",
    "orderInStage": 36,
    "type": "write",
    "bossTier": "none",
    "title": "급여 4분위 등급 나누기 (NTILE 4)",
    "conceptTag": "NTILE(4) OVER",
    "story": "8명 모험가를 급여 높은 순으로 4개 분위(1~4등급)로 균등 분할하세요.",
    "goal": "8명 모험가를 급여 높은 순으로 4개 분위(1~4등급)로 균등 분할하세요. (기대 결과: 8행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 8행 · 첫 행 예시: ('카일', 5100, 1)",
    "starterCode": "SELECT MEMBER_NAME, GOLD_SALARY\n     , NTILE(___) OVER (ORDER BY GOLD_SALARY DESC) AS QUARTILE\n  FROM GUILD_MEMBER\n ORDER BY GOLD_SALARY DESC;\n",
    "solutionCode": "SELECT MEMBER_NAME, GOLD_SALARY, NTILE(4) OVER (ORDER BY GOLD_SALARY DESC) AS QUARTILE FROM GUILD_MEMBER ORDER BY GOLD_SALARY DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT MEMBER_NAME, GOLD_SALARY, NTILE(4) OVER (ORDER BY GOLD_SALARY DESC) AS QUARTILE FROM GUILD_MEMBER ORDER BY GOLD_SALARY DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "NTILE(4) OVER 접근 순서",
        "body": "NTILE(4) OVER 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `4` 입니다.",
        "codeExample": "4"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `4` 를 적용해 보세요.",
        "codeExample": "4"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT MEMBER_NAME, GOLD_SALARY, NTILE(4) OVER (ORDER BY GOLD_SALARY DESC) AS QUARTILE FROM GUILD_MEMBER ORDER BY GOLD_SALARY DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4H — NTILE(4) OVER",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 상품 가격 3분위 등급",
      "story": "급여 4분위 등급 나누기 (NTILE 4)의 심화 변형 쿼리입니다.",
      "goal": "변형: 상품 가격 3분위 등급 조건에 맞는 SQL을 작성하세요. (기대 결과: 6행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 6행 · 첫 행 예시: ('별빛 지팡이', 1200, 1)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT ITEM_NAME, PRICE, NTILE(3) OVER (ORDER BY PRICE DESC) AS PRICE_BAND FROM GUILD_ITEM ORDER BY PRICE DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT ITEM_NAME, PRICE, NTILE(3) OVER (ORDER BY PRICE DESC) AS PRICE_BAND FROM GUILD_ITEM ORDER BY PRICE DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-37",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-rank2",
    "sectionTitle": "그룹별 Top-N · NTILE 분위수",
    "orderInStage": 37,
    "type": "write",
    "bossTier": "none",
    "title": "채널별 최고액 주문 + 채널 매출 점유율(%) 및 2위 대비 격차 (CTE + LEAD + SUM OVER)",
    "conceptTag": "ROW_NUMBER · LEAD · SUM() OVER",
    "story": "각 판매 채널의 1위 주문(ORDER_ID, ORDER_PRICE)과 해당 주문의 채널 매출 점유율(CH_SHARE_PCT), 그리고 같은 채널 2위 주문과의 금액 격차(GAP_TO_2ND)를 구하세요.",
    "goal": "각 판매 채널의 1위 주문(ORDER_ID, ORDER_PRICE)과 해당 주문의 채널 매출 점유율(CH_SHARE_PCT), 그리고 같은 채널 2위 주문과의 금액 격차(GAP_TO_2ND)를 구하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('CALL_DESK', 'O006', 150, 100.0, 150)",
    "starterCode": "WITH R AS (\n  SELECT CHANNEL, ORDER_ID, ORDER_PRICE\n       , ROW_NUMBER() OVER (PARTITION BY CHANNEL ORDER BY ORDER_PRICE DESC, ORDER_ID ASC) AS RN\n       , SUM(ORDER_PRICE) OVER (PARTITION BY CHANNEL) AS CH_TOT\n       , LEAD(ORDER_PRICE, 1, 0) OVER (PARTITION BY ___ ORDER BY ORDER_PRICE DESC, ORDER_ID ASC) AS NEXT_P\n    FROM GUILD_ORDER\n)\nSELECT CHANNEL, ORDER_ID, ORDER_PRICE\n     , ROUND(100.0 * ORDER_PRICE / CH_TOT, 1) AS CH_SHARE_PCT\n     , ORDER_PRICE - NEXT_P AS GAP_TO_2ND\n  FROM R WHERE RN = 1 ORDER BY CHANNEL ASC;\n",
    "solutionCode": "WITH R AS (SELECT CHANNEL, ORDER_ID, ORDER_PRICE, ROW_NUMBER() OVER (PARTITION BY CHANNEL ORDER BY ORDER_PRICE DESC, ORDER_ID ASC) AS RN, SUM(ORDER_PRICE) OVER (PARTITION BY CHANNEL) AS CH_TOT, LEAD(ORDER_PRICE, 1, 0) OVER (PARTITION BY CHANNEL ORDER BY ORDER_PRICE DESC, ORDER_ID ASC) AS NEXT_P FROM GUILD_ORDER) SELECT CHANNEL, ORDER_ID, ORDER_PRICE, ROUND(100.0 * ORDER_PRICE / CH_TOT, 1) AS CH_SHARE_PCT, ORDER_PRICE - NEXT_P AS GAP_TO_2ND FROM R WHERE RN = 1 ORDER BY CHANNEL ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH R AS (SELECT CHANNEL, ORDER_ID, ORDER_PRICE, ROW_NUMBER() OVER (PARTITION BY CHANNEL ORDER BY ORDER_PRICE DESC, ORDER_ID ASC) AS RN, SUM(ORDER_PRICE) OVER (PARTITION BY CHANNEL) AS CH_TOT, LEAD(ORDER_PRICE, 1, 0) OVER (PARTITION BY CHANNEL ORDER BY ORDER_PRICE DESC, ORDER_ID ASC) AS NEXT_P FROM GUILD_ORDER) SELECT CHANNEL, ORDER_ID, ORDER_PRICE, ROUND(100.0 * ORDER_PRICE / CH_TOT, 1) AS CH_SHARE_PCT, ORDER_PRICE - NEXT_P AS GAP_TO_2ND FROM R WHERE RN = 1 ORDER BY CHANNEL ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "ROW_NUMBER · LEAD · SUM() OVER 접근 순서",
        "body": "ROW_NUMBER · LEAD · SUM() OVER 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `CHANNEL` 입니다.",
        "codeExample": "CHANNEL"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `CHANNEL` 를 적용해 보세요.",
        "codeExample": "CHANNEL"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH R AS (SELECT CHANNEL, ORDER_ID, ORDER_PRICE, ROW_NUMBER() OVER (PARTITION BY CHANNEL ORDER BY ORDER_PRICE DESC, ORDER_ID ASC) AS RN, SUM(ORDER_PRICE) OVER (PARTITION BY CHANNEL) AS CH_TOT, LEAD(ORDER_PRICE, 1, 0) OVER (PARTITION BY CHANNEL ORDER BY ORDER_PRICE DESC, ORDER_ID ASC) AS NEXT_P FROM GUILD_ORDER) SELECT CHANNEL, ORDER_ID, ORDER_PRICE, ROUND(100.0 * ORDER_PRICE / CH_TOT, 1) AS CH_SHARE_PCT, ORDER_PRICE - NEXT_P AS GAP_TO_2ND FROM R WHERE RN = 1 ORDER BY CHANNEL ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4H — ROW_NUMBER · LEAD · SUM() OVER",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 카테고리별 최고가 상품 및 2위 대비 가격 격차",
      "story": "채널별 최고액 주문 + 채널 매출 점유율(%) 및 2위 대비 격차 (CTE + LEAD + SUM OVER)의 심화 변형 쿼리입니다.",
      "goal": "변형: 카테고리별 최고가 상품 및 2위 대비 가격 격차 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('BOOK', '고대 마법서', 850, 850)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH R AS (SELECT CATEGORY, ITEM_NAME, PRICE, ROW_NUMBER() OVER (PARTITION BY CATEGORY ORDER BY PRICE DESC) AS RN, LEAD(PRICE, 1, 0) OVER (PARTITION BY CATEGORY ORDER BY PRICE DESC) AS NEXT_P FROM GUILD_ITEM) SELECT CATEGORY, ITEM_NAME, PRICE, PRICE - NEXT_P AS GAP_2ND FROM R WHERE RN = 1 ORDER BY CATEGORY ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH R AS (SELECT CATEGORY, ITEM_NAME, PRICE, ROW_NUMBER() OVER (PARTITION BY CATEGORY ORDER BY PRICE DESC) AS RN, LEAD(PRICE, 1, 0) OVER (PARTITION BY CATEGORY ORDER BY PRICE DESC) AS NEXT_P FROM GUILD_ITEM) SELECT CATEGORY, ITEM_NAME, PRICE, PRICE - NEXT_P AS GAP_2ND FROM R WHERE RN = 1 ORDER BY CATEGORY ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-38",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-rank2",
    "sectionTitle": "그룹별 Top-N · NTILE 분위수",
    "orderInStage": 38,
    "type": "write",
    "bossTier": "none",
    "title": "월별 최고액 주문자·상품명 및 월 매출 집중도(%) (3테이블 JOIN + Window)",
    "conceptTag": "다중 JOIN · ROW_NUMBER · SUM() OVER",
    "story": "주문·회원·상품 3개 테이블을 조인해 각 월의 1위 주문자, 상품명, 금액, 그리고 해당 주문이 그 달 전체 매출에서 차지하는 집중도(%)를 산출하세요.",
    "goal": "주문·회원·상품 3개 테이블을 조인해 각 월의 1위 주문자, 상품명, 금액, 그리고 해당 주문이 그 달 전체 매출에서 차지하는 집중도(%)를 산출하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('202601', '아리아', '고대 마법서', 850, 87.6)",
    "starterCode": "WITH R AS (\n  SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM, M.MEMBER_NAME, I.ITEM_NAME, O.ORDER_PRICE\n       , ROW_NUMBER() OVER (PARTITION BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY O.ORDER_PRICE DESC, O.ORDER_ID ASC) AS RN\n       , SUM(O.ORDER_PRICE) OVER (PARTITION BY ___) AS MON_TOT\n    FROM GUILD_ORDER O\n    INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID = M.MEMBER_ID\n    INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID\n)\nSELECT YM, MEMBER_NAME, ITEM_NAME, ORDER_PRICE\n     , ROUND(100.0 * ORDER_PRICE / MON_TOT, 1) AS MON_SHARE_PCT\n  FROM R WHERE RN = 1 ORDER BY YM ASC;\n",
    "solutionCode": "WITH R AS (SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM, M.MEMBER_NAME, I.ITEM_NAME, O.ORDER_PRICE, ROW_NUMBER() OVER (PARTITION BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY O.ORDER_PRICE DESC, O.ORDER_ID ASC) AS RN, SUM(O.ORDER_PRICE) OVER (PARTITION BY SUBSTR(O.ORDER_DATE,1,6)) AS MON_TOT FROM GUILD_ORDER O INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID = M.MEMBER_ID INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID) SELECT YM, MEMBER_NAME, ITEM_NAME, ORDER_PRICE, ROUND(100.0 * ORDER_PRICE / MON_TOT, 1) AS MON_SHARE_PCT FROM R WHERE RN = 1 ORDER BY YM ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH R AS (SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM, M.MEMBER_NAME, I.ITEM_NAME, O.ORDER_PRICE, ROW_NUMBER() OVER (PARTITION BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY O.ORDER_PRICE DESC, O.ORDER_ID ASC) AS RN, SUM(O.ORDER_PRICE) OVER (PARTITION BY SUBSTR(O.ORDER_DATE,1,6)) AS MON_TOT FROM GUILD_ORDER O INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID = M.MEMBER_ID INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID) SELECT YM, MEMBER_NAME, ITEM_NAME, ORDER_PRICE, ROUND(100.0 * ORDER_PRICE / MON_TOT, 1) AS MON_SHARE_PCT FROM R WHERE RN = 1 ORDER BY YM ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "다중 JOIN · ROW_NUMBER · SUM() OVER 접근 순서",
        "body": "다중 JOIN · ROW_NUMBER · SUM() OVER 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `SUBSTR(O.ORDER_DATE,1,6)` 입니다.",
        "codeExample": "SUBSTR(O.ORDER_DATE,1,6)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `SUBSTR(O.ORDER_DATE,1,6)` 를 적용해 보세요.",
        "codeExample": "SUBSTR(O.ORDER_DATE,1,6)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH R AS (SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM, M.MEMBER_NAME, I.ITEM_NAME, O.ORDER_PRICE, ROW_NUMBER() OVER (PARTITION BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY O.ORDER_PRICE DESC, O.ORDER_ID ASC) AS RN, SUM(O.ORDER_PRICE) OVER (PARTITION BY SUBSTR(O.ORDER_DATE,1,6)) AS MON_TOT FROM GUILD_ORDER O INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID = M.MEMBER_ID INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID) SELECT YM, MEMBER_NAME, ITEM_NAME, ORDER_PRICE, ROUND(100.0 * ORDER_PRICE / MON_TOT, 1) AS MON_SHARE_PCT FROM R WHERE RN = 1 ORDER BY YM ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4H — 다중 JOIN · ROW_NUMBER · SUM() OVER",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 월별 첫 주문자 및 첫 주문 매출 비중(%)",
      "story": "월별 최고액 주문자·상품명 및 월 매출 집중도(%) (3테이블 JOIN + Window)의 심화 변형 쿼리입니다.",
      "goal": "변형: 월별 첫 주문자 및 첫 주문 매출 비중(%) 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('202601', '아리아', '20260110', 87.6)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH R AS (SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM, M.MEMBER_NAME, O.ORDER_DATE, O.ORDER_PRICE, ROW_NUMBER() OVER (PARTITION BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY O.ORDER_DATE ASC, O.ORDER_ID ASC) AS RN, SUM(O.ORDER_PRICE) OVER (PARTITION BY SUBSTR(O.ORDER_DATE,1,6)) AS MON_TOT FROM GUILD_ORDER O INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID = M.MEMBER_ID) SELECT YM, MEMBER_NAME, ORDER_DATE, ROUND(100.0 * ORDER_PRICE / MON_TOT, 1) AS FIRST_SHARE FROM R WHERE RN = 1 ORDER BY YM ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH R AS (SELECT SUBSTR(O.ORDER_DATE,1,6) AS YM, M.MEMBER_NAME, O.ORDER_DATE, O.ORDER_PRICE, ROW_NUMBER() OVER (PARTITION BY SUBSTR(O.ORDER_DATE,1,6) ORDER BY O.ORDER_DATE ASC, O.ORDER_ID ASC) AS RN, SUM(O.ORDER_PRICE) OVER (PARTITION BY SUBSTR(O.ORDER_DATE,1,6)) AS MON_TOT FROM GUILD_ORDER O INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID = M.MEMBER_ID) SELECT YM, MEMBER_NAME, ORDER_DATE, ROUND(100.0 * ORDER_PRICE / MON_TOT, 1) AS FIRST_SHARE FROM R WHERE RN = 1 ORDER BY YM ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-39",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-rank2",
    "sectionTitle": "그룹별 Top-N · NTILE 분위수",
    "orderInStage": 39,
    "type": "write",
    "bossTier": "none",
    "title": "전체 급여 상위 25% 모험가 추출 (NTILE 필터)",
    "conceptTag": "CTE + NTILE 필터",
    "story": "NTILE(4)로 4등분한 뒤 1분위(상위 25%)에 속하는 모험가만 추려내세요.",
    "goal": "NTILE(4)로 4등분한 뒤 1분위(상위 25%)에 속하는 모험가만 추려내세요. (기대 결과: 2행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 2행 · 첫 행 예시: ('카일', 5100)",
    "starterCode": "WITH Q AS (\n  SELECT MEMBER_NAME, GOLD_SALARY, NTILE(4) OVER (ORDER BY GOLD_SALARY DESC) AS Q_GRP\n    FROM GUILD_MEMBER\n)\nSELECT MEMBER_NAME, GOLD_SALARY FROM Q WHERE ___ ORDER BY GOLD_SALARY DESC;\n",
    "solutionCode": "WITH Q AS (SELECT MEMBER_NAME, GOLD_SALARY, NTILE(4) OVER (ORDER BY GOLD_SALARY DESC) AS Q_GRP FROM GUILD_MEMBER) SELECT MEMBER_NAME, GOLD_SALARY FROM Q WHERE Q_GRP = 1 ORDER BY GOLD_SALARY DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH Q AS (SELECT MEMBER_NAME, GOLD_SALARY, NTILE(4) OVER (ORDER BY GOLD_SALARY DESC) AS Q_GRP FROM GUILD_MEMBER) SELECT MEMBER_NAME, GOLD_SALARY FROM Q WHERE Q_GRP = 1 ORDER BY GOLD_SALARY DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE + NTILE 필터 접근 순서",
        "body": "CTE + NTILE 필터 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `Q_GRP = 1` 입니다.",
        "codeExample": "Q_GRP = 1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `Q_GRP = 1` 를 적용해 보세요.",
        "codeExample": "Q_GRP = 1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH Q AS (SELECT MEMBER_NAME, GOLD_SALARY, NTILE(4) OVER (ORDER BY GOLD_SALARY DESC) AS Q_GRP FROM GUILD_MEMBER) SELECT MEMBER_NAME, GOLD_SALARY FROM Q WHERE Q_GRP = 1 ORDER BY GOLD_SALARY DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4H — CTE + NTILE 필터",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 급여 4분위별 평균 급여",
      "story": "전체 급여 상위 25% 모험가 추출 (NTILE 필터)의 심화 변형 쿼리입니다.",
      "goal": "변형: 급여 4분위별 평균 급여 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: (1, 4950.0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH Q AS (SELECT MEMBER_NAME, GOLD_SALARY, NTILE(4) OVER (ORDER BY GOLD_SALARY DESC) AS Q_GRP FROM GUILD_MEMBER) SELECT Q_GRP, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL FROM Q GROUP BY Q_GRP ORDER BY Q_GRP ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH Q AS (SELECT MEMBER_NAME, GOLD_SALARY, NTILE(4) OVER (ORDER BY GOLD_SALARY DESC) AS Q_GRP FROM GUILD_MEMBER) SELECT Q_GRP, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL FROM Q GROUP BY Q_GRP ORDER BY Q_GRP ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-40",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-rank2",
    "sectionTitle": "그룹별 Top-N · NTILE 분위수",
    "orderInStage": 40,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 부서별 현직·퇴직 무관 급여 순위 1~2위 표",
    "conceptTag": "PARTITION BY + 부서명 조인",
    "story": "부서 이름과 함께 각 부서 내 급여 순위(1위, 2위)를 깔끔하게 매겨 출력하세요.",
    "goal": "부서 이름과 함께 각 부서 내 급여 순위(1위, 2위)를 깔끔하게 매겨 출력하세요. (기대 결과: 8행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 8행 · 첫 행 예시: ('데이터실', '노아', 4800, 1)",
    "starterCode": "SELECT D.DEPT_NAME, M.MEMBER_NAME, M.GOLD_SALARY\n     , RANK() OVER (PARTITION BY ___ ORDER BY M.GOLD_SALARY DESC) AS DEPT_RK\n  FROM GUILD_MEMBER M INNER JOIN GUILD_DEPT D ON M.DEPT_ID = D.DEPT_ID\n ORDER BY D.DEPT_NAME ASC, DEPT_RK ASC;\n",
    "solutionCode": "SELECT D.DEPT_NAME, M.MEMBER_NAME, M.GOLD_SALARY, RANK() OVER (PARTITION BY D.DEPT_NAME ORDER BY M.GOLD_SALARY DESC) AS DEPT_RK FROM GUILD_MEMBER M INNER JOIN GUILD_DEPT D ON M.DEPT_ID = D.DEPT_ID ORDER BY D.DEPT_NAME ASC, DEPT_RK ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT D.DEPT_NAME, M.MEMBER_NAME, M.GOLD_SALARY, RANK() OVER (PARTITION BY D.DEPT_NAME ORDER BY M.GOLD_SALARY DESC) AS DEPT_RK FROM GUILD_MEMBER M INNER JOIN GUILD_DEPT D ON M.DEPT_ID = D.DEPT_ID ORDER BY D.DEPT_NAME ASC, DEPT_RK ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "PARTITION BY + 부서명 조인 접근 순서",
        "body": "PARTITION BY + 부서명 조인 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `D.DEPT_NAME` 입니다.",
        "codeExample": "D.DEPT_NAME"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `D.DEPT_NAME` 를 적용해 보세요.",
        "codeExample": "D.DEPT_NAME"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT D.DEPT_NAME, M.MEMBER_NAME, M.GOLD_SALARY, RANK() OVER (PARTITION BY D.DEPT_NAME ORDER BY M.GOLD_SALARY DESC) AS DEPT_RK FROM GUILD_MEMBER M INNER JOIN GUILD_DEPT D ON M.DEPT_ID = D.DEPT_ID ORDER BY D.DEPT_NAME ASC, DEPT_RK ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4H — PARTITION BY + 부서명 조인",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 지역별 급여 순위",
      "story": "[보스] 부서별 현직·퇴직 무관 급여 순위 1~2위 표의 심화 변형 쿼리입니다.",
      "goal": "변형: 지역별 급여 순위 조건에 맞는 SQL을 작성하세요. (기대 결과: 8행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 8행 · 첫 행 예시: ('동부', '세라', 4300, 1)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT D.REGION, M.MEMBER_NAME, M.GOLD_SALARY, RANK() OVER (PARTITION BY D.REGION ORDER BY M.GOLD_SALARY DESC) AS REG_RK FROM GUILD_MEMBER M INNER JOIN GUILD_DEPT D ON M.DEPT_ID = D.DEPT_ID ORDER BY D.REGION ASC, REG_RK ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT D.REGION, M.MEMBER_NAME, M.GOLD_SALARY, RANK() OVER (PARTITION BY D.REGION ORDER BY M.GOLD_SALARY DESC) AS REG_RK FROM GUILD_MEMBER M INNER JOIN GUILD_DEPT D ON M.DEPT_ID = D.DEPT_ID ORDER BY D.REGION ASC, REG_RK ASC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "SQL S4H 심연 보스",
      "title": "SQL S4H 구간 보스",
      "maxHp": 220,
      "introLine": "PARTITION BY + 부서명 조인 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-41",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-join2",
    "sectionTitle": "복합 외부조인 · 복합 집계 정합성",
    "orderInStage": 41,
    "type": "write",
    "bossTier": "none",
    "title": "LEFT JOIN 시 ON 조건 vs WHERE 조건 차이",
    "conceptTag": "LEFT JOIN ON 필터",
    "story": "전체 부서 4개를 모두 유지하면서 '현직자(RETIRE_YN=N)' 인원만 세려면 조건을 WHERE가 아니라 ON에 넣어야 합니다!",
    "goal": "전체 부서 4개를 모두 유지하면서 '현직자(RETIRE_YN=N)' 인원만 세려면 조건을 WHERE가 아니라 ON에 넣어야 합니다! (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('데이터실', 1)",
    "starterCode": "SELECT D.DEPT_NAME, COUNT(M.MEMBER_ID) AS ACTIVE_CNT\n  FROM GUILD_DEPT D\n  LEFT OUTER JOIN GUILD_MEMBER M\n    ON D.DEPT_ID = M.DEPT_ID\n   AND ___\n GROUP BY D.DEPT_NAME ORDER BY D.DEPT_NAME ASC;\n",
    "solutionCode": "SELECT D.DEPT_NAME, COUNT(M.MEMBER_ID) AS ACTIVE_CNT FROM GUILD_DEPT D LEFT OUTER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID AND M.RETIRE_YN = 'N' GROUP BY D.DEPT_NAME ORDER BY D.DEPT_NAME ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT D.DEPT_NAME, COUNT(M.MEMBER_ID) AS ACTIVE_CNT FROM GUILD_DEPT D LEFT OUTER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID AND M.RETIRE_YN = 'N' GROUP BY D.DEPT_NAME ORDER BY D.DEPT_NAME ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "LEFT JOIN ON 필터 접근 순서",
        "body": "LEFT JOIN ON 필터 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `M.RETIRE_YN = 'N'` 입니다.",
        "codeExample": "M.RETIRE_YN = 'N'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `M.RETIRE_YN = 'N'` 를 적용해 보세요.",
        "codeExample": "M.RETIRE_YN = 'N'"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT D.DEPT_NAME, COUNT(M.MEMBER_ID) AS ACTIVE_CNT FROM GUILD_DEPT D LEFT OUTER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID AND M.RETIRE_YN = 'N' GROUP BY D.DEPT_NAME ORDER BY D.DEPT_NAME ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4I — LEFT JOIN ON 필터",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 전체 부서 유지 + 퇴직자 수 (도서관 0명 유지!)",
      "story": "LEFT JOIN 시 ON 조건 vs WHERE 조건 차이의 심화 변형 쿼리입니다.",
      "goal": "변형: 전체 부서 유지 + 퇴직자 수 (도서관 0명 유지!) 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('데이터실', 1)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT D.DEPT_NAME, COUNT(M.MEMBER_ID) AS RETIRED_CNT FROM GUILD_DEPT D LEFT OUTER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID AND M.RETIRE_YN = 'Y' GROUP BY D.DEPT_NAME ORDER BY D.DEPT_NAME ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT D.DEPT_NAME, COUNT(M.MEMBER_ID) AS RETIRED_CNT FROM GUILD_DEPT D LEFT OUTER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID AND M.RETIRE_YN = 'Y' GROUP BY D.DEPT_NAME ORDER BY D.DEPT_NAME ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-42",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-join2",
    "sectionTitle": "복합 외부조인 · 복합 집계 정합성",
    "orderInStage": 42,
    "type": "write",
    "bossTier": "none",
    "title": "전체 상품 유지 + 3월 주문 매출만 LEFT JOIN",
    "conceptTag": "LEFT JOIN ON 날짜 필터",
    "story": "전체 6개 상품을 빠짐없이 표시하면서 2026년 3월('202603') 매출만 0 포함으로 집계하세요.",
    "goal": "전체 6개 상품을 빠짐없이 표시하면서 2026년 3월('202603') 매출만 0 포함으로 집계하세요. (기대 결과: 6행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 6행 · 첫 행 예시: ('별빛 지팡이', 1200)",
    "starterCode": "SELECT I.ITEM_NAME, NVL(SUM(O.ORDER_PRICE), 0) AS MAR_SALES\n  FROM GUILD_ITEM I\n  LEFT OUTER JOIN GUILD_ORDER O\n    ON I.ITEM_ID = O.ITEM_ID\n   AND ___\n GROUP BY I.ITEM_NAME ORDER BY MAR_SALES DESC, I.ITEM_NAME ASC;\n",
    "solutionCode": "SELECT I.ITEM_NAME, NVL(SUM(O.ORDER_PRICE), 0) AS MAR_SALES FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_ORDER O ON I.ITEM_ID = O.ITEM_ID AND SUBSTR(O.ORDER_DATE,1,6) = '202603' GROUP BY I.ITEM_NAME ORDER BY MAR_SALES DESC, I.ITEM_NAME ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT I.ITEM_NAME, NVL(SUM(O.ORDER_PRICE), 0) AS MAR_SALES FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_ORDER O ON I.ITEM_ID = O.ITEM_ID AND SUBSTR(O.ORDER_DATE,1,6) = '202603' GROUP BY I.ITEM_NAME ORDER BY MAR_SALES DESC, I.ITEM_NAME ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "LEFT JOIN ON 날짜 필터 접근 순서",
        "body": "LEFT JOIN ON 날짜 필터 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `SUBSTR(O.ORDER_DATE,1,6) = '202603'` 입니다.",
        "codeExample": "SUBSTR(O.ORDER_DATE,1,6) = '202603'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `SUBSTR(O.ORDER_DATE,1,6) = '202603'` 를 적용해 보세요.",
        "codeExample": "SUBSTR(O.ORDER_DATE,1,6) = '202603'"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT I.ITEM_NAME, NVL(SUM(O.ORDER_PRICE), 0) AS MAR_SALES FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_ORDER O ON I.ITEM_ID = O.ITEM_ID AND SUBSTR(O.ORDER_DATE,1,6) = '202603' GROUP BY I.ITEM_NAME ORDER BY MAR_SALES DESC, I.ITEM_NAME ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4I — LEFT JOIN ON 날짜 필터",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 전체 상품 유지 + 앱 채널 매출만 집계",
      "story": "전체 상품 유지 + 3월 주문 매출만 LEFT JOIN의 심화 변형 쿼리입니다.",
      "goal": "변형: 전체 상품 유지 + 앱 채널 매출만 집계 조건에 맞는 SQL을 작성하세요. (기대 결과: 6행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 6행 · 첫 행 예시: ('별빛 지팡이', 1200)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT I.ITEM_NAME, NVL(SUM(O.ORDER_PRICE), 0) AS APP_SALES FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_ORDER O ON I.ITEM_ID = O.ITEM_ID AND O.CHANNEL = 'GUILD_APP' GROUP BY I.ITEM_NAME ORDER BY APP_SALES DESC, I.ITEM_NAME ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT I.ITEM_NAME, NVL(SUM(O.ORDER_PRICE), 0) AS APP_SALES FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_ORDER O ON I.ITEM_ID = O.ITEM_ID AND O.CHANNEL = 'GUILD_APP' GROUP BY I.ITEM_NAME ORDER BY APP_SALES DESC, I.ITEM_NAME ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-43",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-join2",
    "sectionTitle": "복합 외부조인 · 복합 집계 정합성",
    "orderInStage": 43,
    "type": "write",
    "bossTier": "none",
    "title": "전체 회원 유지 + 500G 이상 고액 주문 횟수",
    "conceptTag": "LEFT JOIN ON 금액 필터",
    "story": "전체 8명 회원을 유지하면서 500G 이상 고액 주문을 몇 번 했는지 0회 포함으로 세세요.",
    "goal": "전체 8명 회원을 유지하면서 500G 이상 고액 주문을 몇 번 했는지 0회 포함으로 세세요. (기대 결과: 8행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 8행 · 첫 행 예시: ('노아', 1)",
    "starterCode": "SELECT M.MEMBER_NAME, COUNT(O.ORDER_ID) AS HIGH_ORD_CNT\n  FROM GUILD_MEMBER M\n  LEFT OUTER JOIN GUILD_ORDER O\n    ON M.MEMBER_ID = O.MEMBER_ID\n   AND ___\n GROUP BY M.MEMBER_NAME ORDER BY HIGH_ORD_CNT DESC, M.MEMBER_NAME ASC;\n",
    "solutionCode": "SELECT M.MEMBER_NAME, COUNT(O.ORDER_ID) AS HIGH_ORD_CNT FROM GUILD_MEMBER M LEFT OUTER JOIN GUILD_ORDER O ON M.MEMBER_ID = O.MEMBER_ID AND O.ORDER_PRICE >= 500 GROUP BY M.MEMBER_NAME ORDER BY HIGH_ORD_CNT DESC, M.MEMBER_NAME ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT M.MEMBER_NAME, COUNT(O.ORDER_ID) AS HIGH_ORD_CNT FROM GUILD_MEMBER M LEFT OUTER JOIN GUILD_ORDER O ON M.MEMBER_ID = O.MEMBER_ID AND O.ORDER_PRICE >= 500 GROUP BY M.MEMBER_NAME ORDER BY HIGH_ORD_CNT DESC, M.MEMBER_NAME ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "LEFT JOIN ON 금액 필터 접근 순서",
        "body": "LEFT JOIN ON 금액 필터 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `O.ORDER_PRICE >= 500` 입니다.",
        "codeExample": "O.ORDER_PRICE >= 500"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `O.ORDER_PRICE >= 500` 를 적용해 보세요.",
        "codeExample": "O.ORDER_PRICE >= 500"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT M.MEMBER_NAME, COUNT(O.ORDER_ID) AS HIGH_ORD_CNT FROM GUILD_MEMBER M LEFT OUTER JOIN GUILD_ORDER O ON M.MEMBER_ID = O.MEMBER_ID AND O.ORDER_PRICE >= 500 GROUP BY M.MEMBER_NAME ORDER BY HIGH_ORD_CNT DESC, M.MEMBER_NAME ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4I — LEFT JOIN ON 금액 필터",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 전체 회원 유지 + 설치 주문 횟수",
      "story": "전체 회원 유지 + 500G 이상 고액 주문 횟수의 심화 변형 쿼리입니다.",
      "goal": "변형: 전체 회원 유지 + 설치 주문 횟수 조건에 맞는 SQL을 작성하세요. (기대 결과: 8행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 8행 · 첫 행 예시: ('노아', 2)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT M.MEMBER_NAME, COUNT(O.ORDER_ID) AS INST_CNT FROM GUILD_MEMBER M LEFT OUTER JOIN GUILD_ORDER O ON M.MEMBER_ID = O.MEMBER_ID AND O.INSTALL_YN = 'Y' GROUP BY M.MEMBER_NAME ORDER BY INST_CNT DESC, M.MEMBER_NAME ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT M.MEMBER_NAME, COUNT(O.ORDER_ID) AS INST_CNT FROM GUILD_MEMBER M LEFT OUTER JOIN GUILD_ORDER O ON M.MEMBER_ID = O.MEMBER_ID AND O.INSTALL_YN = 'Y' GROUP BY M.MEMBER_NAME ORDER BY INST_CNT DESC, M.MEMBER_NAME ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-44",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-join2",
    "sectionTitle": "복합 외부조인 · 복합 집계 정합성",
    "orderInStage": 44,
    "type": "write",
    "bossTier": "none",
    "title": "전체 상품 유지 + 4점 이상 긍정 리뷰 수",
    "conceptTag": "LEFT JOIN ON 평점 필터",
    "story": "전체 6개 상품을 유지하면서 4점 이상 긍정 리뷰 건수를 0건 포함으로 조회하세요.",
    "goal": "전체 6개 상품을 유지하면서 4점 이상 긍정 리뷰 건수를 0건 포함으로 조회하세요. (기대 결과: 6행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 6행 · 첫 행 예시: ('체력 물약', 2)",
    "starterCode": "SELECT I.ITEM_NAME, COUNT(R.REVIEW_ID) AS POS_REV\n  FROM GUILD_ITEM I\n  LEFT OUTER JOIN GUILD_REVIEW R\n    ON I.ITEM_ID = R.ITEM_ID\n   AND ___\n GROUP BY I.ITEM_NAME ORDER BY POS_REV DESC, I.ITEM_NAME ASC;\n",
    "solutionCode": "SELECT I.ITEM_NAME, COUNT(R.REVIEW_ID) AS POS_REV FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_REVIEW R ON I.ITEM_ID = R.ITEM_ID AND R.RATING >= 4 GROUP BY I.ITEM_NAME ORDER BY POS_REV DESC, I.ITEM_NAME ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT I.ITEM_NAME, COUNT(R.REVIEW_ID) AS POS_REV FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_REVIEW R ON I.ITEM_ID = R.ITEM_ID AND R.RATING >= 4 GROUP BY I.ITEM_NAME ORDER BY POS_REV DESC, I.ITEM_NAME ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "LEFT JOIN ON 평점 필터 접근 순서",
        "body": "LEFT JOIN ON 평점 필터 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `R.RATING >= 4` 입니다.",
        "codeExample": "R.RATING >= 4"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `R.RATING >= 4` 를 적용해 보세요.",
        "codeExample": "R.RATING >= 4"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT I.ITEM_NAME, COUNT(R.REVIEW_ID) AS POS_REV FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_REVIEW R ON I.ITEM_ID = R.ITEM_ID AND R.RATING >= 4 GROUP BY I.ITEM_NAME ORDER BY POS_REV DESC, I.ITEM_NAME ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4I — LEFT JOIN ON 평점 필터",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 전체 상품 유지 + 2점 이하 부정 리뷰 수",
      "story": "전체 상품 유지 + 4점 이상 긍정 리뷰 수의 심화 변형 쿼리입니다.",
      "goal": "변형: 전체 상품 유지 + 2점 이하 부정 리뷰 수 조건에 맞는 SQL을 작성하세요. (기대 결과: 6행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 6행 · 첫 행 예시: ('마나 물약', 1)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT I.ITEM_NAME, COUNT(R.REVIEW_ID) AS NEG_REV FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_REVIEW R ON I.ITEM_ID = R.ITEM_ID AND R.RATING <= 2 GROUP BY I.ITEM_NAME ORDER BY NEG_REV DESC, I.ITEM_NAME ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT I.ITEM_NAME, COUNT(R.REVIEW_ID) AS NEG_REV FROM GUILD_ITEM I LEFT OUTER JOIN GUILD_REVIEW R ON I.ITEM_ID = R.ITEM_ID AND R.RATING <= 2 GROUP BY I.ITEM_NAME ORDER BY NEG_REV DESC, I.ITEM_NAME ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-45",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-join2",
    "sectionTitle": "복합 외부조인 · 복합 집계 정합성",
    "orderInStage": 45,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 카테고리별 상품 수·판매량·평균평점 통합 (선집계 3중 조인)",
    "conceptTag": "3단계 선집계 CTE 종합",
    "story": "Fan-out(중복 뻥튀기) 없이 카테고리별 상품 수, 총 판매액, 리뷰 평균 평점을 정확히 통합하세요.",
    "goal": "Fan-out(중복 뻥튀기) 없이 카테고리별 상품 수, 총 판매액, 리뷰 평균 평점을 정확히 통합하세요. (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('BOOK', 1, 1700, 4.0)",
    "starterCode": "WITH C_ITEM AS (SELECT CATEGORY, COUNT(*) AS ITEM_CNT FROM GUILD_ITEM GROUP BY CATEGORY),\nC_ORD AS (SELECT I.CATEGORY, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY),\nC_REV AS (SELECT I.CATEGORY, ROUND(AVG(R.RATING), 1) AS AVG_R FROM GUILD_REVIEW R INNER JOIN GUILD_ITEM I ON R.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY)\nSELECT CI.CATEGORY, CI.ITEM_CNT, NVL(CO.SALES, 0) AS SALES, NVL(CR.AVG_R, 0) AS AVG_R\n  FROM C_ITEM CI\n  LEFT OUTER JOIN C_ORD CO ON CI.CATEGORY = CO.CATEGORY\n  LEFT OUTER JOIN C_REV CR ON ___\n ORDER BY SALES DESC;\n",
    "solutionCode": "WITH C_ITEM AS (SELECT CATEGORY, COUNT(*) AS ITEM_CNT FROM GUILD_ITEM GROUP BY CATEGORY), C_ORD AS (SELECT I.CATEGORY, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY), C_REV AS (SELECT I.CATEGORY, ROUND(AVG(R.RATING), 1) AS AVG_R FROM GUILD_REVIEW R INNER JOIN GUILD_ITEM I ON R.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY) SELECT CI.CATEGORY, CI.ITEM_CNT, NVL(CO.SALES, 0) AS SALES, NVL(CR.AVG_R, 0) AS AVG_R FROM C_ITEM CI LEFT OUTER JOIN C_ORD CO ON CI.CATEGORY = CO.CATEGORY LEFT OUTER JOIN C_REV CR ON CI.CATEGORY = CR.CATEGORY ORDER BY SALES DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH C_ITEM AS (SELECT CATEGORY, COUNT(*) AS ITEM_CNT FROM GUILD_ITEM GROUP BY CATEGORY), C_ORD AS (SELECT I.CATEGORY, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY), C_REV AS (SELECT I.CATEGORY, ROUND(AVG(R.RATING), 1) AS AVG_R FROM GUILD_REVIEW R INNER JOIN GUILD_ITEM I ON R.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY) SELECT CI.CATEGORY, CI.ITEM_CNT, NVL(CO.SALES, 0) AS SALES, NVL(CR.AVG_R, 0) AS AVG_R FROM C_ITEM CI LEFT OUTER JOIN C_ORD CO ON CI.CATEGORY = CO.CATEGORY LEFT OUTER JOIN C_REV CR ON CI.CATEGORY = CR.CATEGORY ORDER BY SALES DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "3단계 선집계 CTE 종합 접근 순서",
        "body": "3단계 선집계 CTE 종합 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `CI.CATEGORY = CR.CATEGORY` 입니다.",
        "codeExample": "CI.CATEGORY = CR.CATEGORY"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `CI.CATEGORY = CR.CATEGORY` 를 적용해 보세요.",
        "codeExample": "CI.CATEGORY = CR.CATEGORY"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH C_ITEM AS (SELECT CATEGORY, COUNT(*) AS ITEM_CNT FROM GUILD_ITEM GROUP BY CATEGORY), C_ORD AS (SELECT I.CATEGORY, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY), C_REV AS (SELECT I.CATEGORY, ROUND(AVG(R.RATING), 1) AS AVG_R FROM GUILD_REVIEW R INNER JOIN GUILD_ITEM I ON R.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY) SELECT CI.CATEGORY, CI.ITEM_CNT, NVL(CO.SALES, 0) AS SALES, NVL(CR.AVG_R, 0) AS AVG_R FROM C_ITEM CI LEFT OUTER JOIN C_ORD CO ON CI.CATEGORY = CO.CATEGORY LEFT OUTER JOIN C_REV CR ON CI.CATEGORY = CR.CATEGORY ORDER BY SALES DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4I — 3단계 선집계 CTE 종합",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 카테고리별 재고 총합 vs 판매 건수",
      "story": "[보스] 카테고리별 상품 수·판매량·평균평점 통합 (선집계 3중 조인)의 심화 변형 쿼리입니다.",
      "goal": "변형: 카테고리별 재고 총합 vs 판매 건수 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('BOOK', 45, 2)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH C_ITEM AS (SELECT CATEGORY, SUM(STOCK_QTY) AS STK FROM GUILD_ITEM GROUP BY CATEGORY), C_ORD AS (SELECT I.CATEGORY, COUNT(*) AS OCNT FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY) SELECT CI.CATEGORY, CI.STK, NVL(CO.OCNT, 0) AS OCNT FROM C_ITEM CI LEFT OUTER JOIN C_ORD CO ON CI.CATEGORY = CO.CATEGORY ORDER BY CI.CATEGORY ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH C_ITEM AS (SELECT CATEGORY, SUM(STOCK_QTY) AS STK FROM GUILD_ITEM GROUP BY CATEGORY), C_ORD AS (SELECT I.CATEGORY, COUNT(*) AS OCNT FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY) SELECT CI.CATEGORY, CI.STK, NVL(CO.OCNT, 0) AS OCNT FROM C_ITEM CI LEFT OUTER JOIN C_ORD CO ON CI.CATEGORY = CO.CATEGORY ORDER BY CI.CATEGORY ASC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "SQL S4I 심연 보스",
      "title": "SQL S4I 구간 보스",
      "maxHp": 220,
      "introLine": "3단계 선집계 CTE 종합 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-46",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-score",
    "sectionTitle": "아카데미 성적 심화 분석",
    "orderInStage": 46,
    "type": "write",
    "bossTier": "none",
    "title": "학생별 총점(NULL=0)과 전체 석차 매기기",
    "conceptTag": "CTE + RANK 성적표",
    "story": "학생별 파이썬+SQL 총점(NULL은 0점 처리)을 구하고 총점 내림차순 석차를 매기세요.",
    "goal": "학생별 파이썬+SQL 총점(NULL은 0점 처리)을 구하고 총점 내림차순 석차를 매기세요. (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('김현철', 175, 1)",
    "starterCode": "WITH T AS (SELECT STUDENT_NAME, SUM(NVL(SCORE, 0)) AS TOT FROM ACADEMY_SCORE GROUP BY STUDENT_NAME)\nSELECT STUDENT_NAME, TOT, RANK() OVER (ORDER BY ___) AS RK FROM T ORDER BY RK ASC;\n",
    "solutionCode": "WITH T AS (SELECT STUDENT_NAME, SUM(NVL(SCORE, 0)) AS TOT FROM ACADEMY_SCORE GROUP BY STUDENT_NAME) SELECT STUDENT_NAME, TOT, RANK() OVER (ORDER BY TOT DESC) AS RK FROM T ORDER BY RK ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH T AS (SELECT STUDENT_NAME, SUM(NVL(SCORE, 0)) AS TOT FROM ACADEMY_SCORE GROUP BY STUDENT_NAME) SELECT STUDENT_NAME, TOT, RANK() OVER (ORDER BY TOT DESC) AS RK FROM T ORDER BY RK ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE + RANK 성적표 접근 순서",
        "body": "CTE + RANK 성적표 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `TOT DESC` 입니다.",
        "codeExample": "TOT DESC"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `TOT DESC` 를 적용해 보세요.",
        "codeExample": "TOT DESC"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH T AS (SELECT STUDENT_NAME, SUM(NVL(SCORE, 0)) AS TOT FROM ACADEMY_SCORE GROUP BY STUDENT_NAME) SELECT STUDENT_NAME, TOT, RANK() OVER (ORDER BY TOT DESC) AS RK FROM T ORDER BY RK ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4J — CTE + RANK 성적표",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 학생별 보정 평균 석차",
      "story": "학생별 총점(NULL=0)과 전체 석차 매기기의 심화 변형 쿼리입니다.",
      "goal": "변형: 학생별 보정 평균 석차 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('김현철', 87.5, 1)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH T AS (SELECT STUDENT_NAME, ROUND(AVG(NVL(SCORE, 0)), 1) AS AVG_S FROM ACADEMY_SCORE GROUP BY STUDENT_NAME) SELECT STUDENT_NAME, AVG_S, RANK() OVER (ORDER BY AVG_S DESC) AS RK FROM T ORDER BY RK ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH T AS (SELECT STUDENT_NAME, ROUND(AVG(NVL(SCORE, 0)), 1) AS AVG_S FROM ACADEMY_SCORE GROUP BY STUDENT_NAME) SELECT STUDENT_NAME, AVG_S, RANK() OVER (ORDER BY AVG_S DESC) AS RK FROM T ORDER BY RK ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-47",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-score",
    "sectionTitle": "아카데미 성적 심화 분석",
    "orderInStage": 47,
    "type": "write",
    "bossTier": "none",
    "title": "과목별 1등과의 점수 차이 계산",
    "conceptTag": "MAX() OVER(PARTITION BY)",
    "story": "각 응시 행(NULL 제외)에서 해당 과목 1등 점수와의 차이를 계산하세요.",
    "goal": "각 응시 행(NULL 제외)에서 해당 과목 1등 점수와의 차이를 계산하세요. (기대 결과: 7행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 7행 · 첫 행 예시: ('SQL', '김현철', 85, 0)",
    "starterCode": "SELECT SUBJECT, STUDENT_NAME, SCORE\n     , MAX(SCORE) OVER (PARTITION BY ___) - SCORE AS GAP_1ST\n  FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL\n ORDER BY SUBJECT ASC, GAP_1ST ASC;\n",
    "solutionCode": "SELECT SUBJECT, STUDENT_NAME, SCORE, MAX(SCORE) OVER (PARTITION BY SUBJECT) - SCORE AS GAP_1ST FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL ORDER BY SUBJECT ASC, GAP_1ST ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT SUBJECT, STUDENT_NAME, SCORE, MAX(SCORE) OVER (PARTITION BY SUBJECT) - SCORE AS GAP_1ST FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL ORDER BY SUBJECT ASC, GAP_1ST ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "MAX() OVER(PARTITION BY) 접근 순서",
        "body": "MAX() OVER(PARTITION BY) 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `SUBJECT` 입니다.",
        "codeExample": "SUBJECT"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `SUBJECT` 를 적용해 보세요.",
        "codeExample": "SUBJECT"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT SUBJECT, STUDENT_NAME, SCORE, MAX(SCORE) OVER (PARTITION BY SUBJECT) - SCORE AS GAP_1ST FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL ORDER BY SUBJECT ASC, GAP_1ST ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4J — MAX() OVER(PARTITION BY)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 과목 평균 대비 편차",
      "story": "과목별 1등과의 점수 차이 계산의 심화 변형 쿼리입니다.",
      "goal": "변형: 과목 평균 대비 편차 조건에 맞는 SQL을 작성하세요. (기대 결과: 7행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 7행 · 첫 행 예시: ('SQL', '김현철', 85, 11.3)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT SUBJECT, STUDENT_NAME, SCORE, ROUND(SCORE - AVG(SCORE) OVER (PARTITION BY SUBJECT), 1) AS DIFF_AVG FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL ORDER BY SUBJECT ASC, SCORE DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT SUBJECT, STUDENT_NAME, SCORE, ROUND(SCORE - AVG(SCORE) OVER (PARTITION BY SUBJECT), 1) AS DIFF_AVG FROM ACADEMY_SCORE WHERE SCORE IS NOT NULL ORDER BY SUBJECT ASC, SCORE DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-48",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-score",
    "sectionTitle": "아카데미 성적 심화 분석",
    "orderInStage": 48,
    "type": "write",
    "bossTier": "none",
    "title": "올패스(전과목 70↑) 우등생 + 반 평균 총점 대비 편차 및 석차",
    "conceptTag": "다중 CTE · 반 평균 비교 · RANK",
    "story": "결시(NULL=0) 포함 전 과목 70점 이상인 올패스 학생을 가려내고, 소속 반 평균 총점 대비 편차(DIFF_CLS)와 우등생 내 석차(PASS_RK)를 구하세요.",
    "goal": "결시(NULL=0) 포함 전 과목 70점 이상인 올패스 학생을 가려내고, 소속 반 평균 총점 대비 편차(DIFF_CLS)와 우등생 내 석차(PASS_RK)를 구하세요. (기대 결과: 2행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 2행 · 첫 행 예시: ('김현철', 'A', 175, 2.5, 1)",
    "starterCode": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, MIN(NVL(SCORE,0)) AS MIN_SC, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME),\nCLS AS (SELECT CLASS_NAME, AVG(TOT_SC) AS CLS_AVG FROM STU GROUP BY CLASS_NAME)\nSELECT S.STUDENT_NAME, S.CLASS_NAME, S.TOT_SC\n     , ROUND(S.TOT_SC - C.CLS_AVG, 1) AS DIFF_CLS\n     , RANK() OVER (ORDER BY S.TOT_SC DESC) AS PASS_RK\n  FROM STU S INNER JOIN CLS C ON S.CLASS_NAME = C.CLASS_NAME\n WHERE ___ >= 70\n ORDER BY PASS_RK ASC, S.STUDENT_NAME ASC;\n",
    "solutionCode": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, MIN(NVL(SCORE,0)) AS MIN_SC, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME), CLS AS (SELECT CLASS_NAME, AVG(TOT_SC) AS CLS_AVG FROM STU GROUP BY CLASS_NAME) SELECT S.STUDENT_NAME, S.CLASS_NAME, S.TOT_SC, ROUND(S.TOT_SC - C.CLS_AVG, 1) AS DIFF_CLS, RANK() OVER (ORDER BY S.TOT_SC DESC) AS PASS_RK FROM STU S INNER JOIN CLS C ON S.CLASS_NAME = C.CLASS_NAME WHERE S.MIN_SC >= 70 ORDER BY PASS_RK ASC, S.STUDENT_NAME ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, MIN(NVL(SCORE,0)) AS MIN_SC, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME), CLS AS (SELECT CLASS_NAME, AVG(TOT_SC) AS CLS_AVG FROM STU GROUP BY CLASS_NAME) SELECT S.STUDENT_NAME, S.CLASS_NAME, S.TOT_SC, ROUND(S.TOT_SC - C.CLS_AVG, 1) AS DIFF_CLS, RANK() OVER (ORDER BY S.TOT_SC DESC) AS PASS_RK FROM STU S INNER JOIN CLS C ON S.CLASS_NAME = C.CLASS_NAME WHERE S.MIN_SC >= 70 ORDER BY PASS_RK ASC, S.STUDENT_NAME ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "다중 CTE · 반 평균 비교 · RANK 접근 순서",
        "body": "다중 CTE · 반 평균 비교 · RANK 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `S.MIN_SC` 입니다.",
        "codeExample": "S.MIN_SC"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `S.MIN_SC` 를 적용해 보세요.",
        "codeExample": "S.MIN_SC"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, MIN(NVL(SCORE,0)) AS MIN_SC, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME), CLS AS (SELECT CLASS_NAME, AVG(TOT_SC) AS CLS_AVG FROM STU GROUP BY CLASS_NAME) SELECT S.STUDENT_NAME, S.CLASS_NAME, S.TOT_SC, ROUND(S.TOT_SC - C.CLS_AVG, 1) AS DIFF_CLS, RANK() OVER (ORDER BY S.TOT_SC DESC) AS PASS_RK FROM STU S INNER JOIN CLS C ON S.CLASS_NAME = C.CLASS_NAME WHERE S.MIN_SC >= 70 ORDER BY PASS_RK ASC, S.STUDENT_NAME ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4J — 다중 CTE · 반 평균 비교 · RANK",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 90점 이상 과목 보유 학생 총점 석차",
      "story": "올패스(전과목 70↑) 우등생 + 반 평균 총점 대비 편차 및 석차의 심화 변형 쿼리입니다.",
      "goal": "변형: 90점 이상 과목 보유 학생 총점 석차 조건에 맞는 SQL을 작성하세요. (기대 결과: 2행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 2행 · 첫 행 예시: ('김현철', 175, 1)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, MAX(NVL(SCORE,0)) AS MAX_SC, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME) SELECT STUDENT_NAME, TOT_SC, RANK() OVER (ORDER BY TOT_SC DESC) AS RK FROM STU WHERE MAX_SC >= 90 ORDER BY RK ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, MAX(NVL(SCORE,0)) AS MAX_SC, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME) SELECT STUDENT_NAME, TOT_SC, RANK() OVER (ORDER BY TOT_SC DESC) AS RK FROM STU WHERE MAX_SC >= 90 ORDER BY RK ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-49",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-score",
    "sectionTitle": "아카데미 성적 심화 분석",
    "orderInStage": 49,
    "type": "write",
    "bossTier": "none",
    "title": "반별 총점 1위 수석 학생 + 반 내 2위 격차 및 전체 석차 (CTE + LEAD + RANK)",
    "conceptTag": "다중 CTE · LEAD · RANK() OVER",
    "story": "학생별 총점(NULL=0)을 집계한 뒤 각 반 수석 학생, 같은 반 2위와의 총점 격차(GAP_2ND), 그리고 전체 석차(ALL_RK)를 한 번에 조회하세요.",
    "goal": "학생별 총점(NULL=0)을 집계한 뒤 각 반 수석 학생, 같은 반 2위와의 총점 격차(GAP_2ND), 그리고 전체 석차(ALL_RK)를 한 번에 조회하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('A', '김현철', 175, 5, 1)",
    "starterCode": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME),\nR AS (\n  SELECT CLASS_NAME, STUDENT_NAME, TOT_SC\n       , ROW_NUMBER() OVER (PARTITION BY CLASS_NAME ORDER BY TOT_SC DESC, STUDENT_NAME ASC) AS RN\n       , LEAD(TOT_SC, 1, 0) OVER (PARTITION BY ___ ORDER BY TOT_SC DESC, STUDENT_NAME ASC) AS NEXT_SC\n       , RANK() OVER (ORDER BY TOT_SC DESC) AS ALL_RK\n    FROM STU\n)\nSELECT CLASS_NAME, STUDENT_NAME, TOT_SC, TOT_SC - NEXT_SC AS GAP_2ND, ALL_RK\n  FROM R WHERE RN = 1 ORDER BY CLASS_NAME ASC;\n",
    "solutionCode": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME), R AS (SELECT CLASS_NAME, STUDENT_NAME, TOT_SC, ROW_NUMBER() OVER (PARTITION BY CLASS_NAME ORDER BY TOT_SC DESC, STUDENT_NAME ASC) AS RN, LEAD(TOT_SC, 1, 0) OVER (PARTITION BY CLASS_NAME ORDER BY TOT_SC DESC, STUDENT_NAME ASC) AS NEXT_SC, RANK() OVER (ORDER BY TOT_SC DESC) AS ALL_RK FROM STU) SELECT CLASS_NAME, STUDENT_NAME, TOT_SC, TOT_SC - NEXT_SC AS GAP_2ND, ALL_RK FROM R WHERE RN = 1 ORDER BY CLASS_NAME ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME), R AS (SELECT CLASS_NAME, STUDENT_NAME, TOT_SC, ROW_NUMBER() OVER (PARTITION BY CLASS_NAME ORDER BY TOT_SC DESC, STUDENT_NAME ASC) AS RN, LEAD(TOT_SC, 1, 0) OVER (PARTITION BY CLASS_NAME ORDER BY TOT_SC DESC, STUDENT_NAME ASC) AS NEXT_SC, RANK() OVER (ORDER BY TOT_SC DESC) AS ALL_RK FROM STU) SELECT CLASS_NAME, STUDENT_NAME, TOT_SC, TOT_SC - NEXT_SC AS GAP_2ND, ALL_RK FROM R WHERE RN = 1 ORDER BY CLASS_NAME ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "다중 CTE · LEAD · RANK() OVER 접근 순서",
        "body": "다중 CTE · LEAD · RANK() OVER 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `CLASS_NAME` 입니다.",
        "codeExample": "CLASS_NAME"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `CLASS_NAME` 를 적용해 보세요.",
        "codeExample": "CLASS_NAME"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME), R AS (SELECT CLASS_NAME, STUDENT_NAME, TOT_SC, ROW_NUMBER() OVER (PARTITION BY CLASS_NAME ORDER BY TOT_SC DESC, STUDENT_NAME ASC) AS RN, LEAD(TOT_SC, 1, 0) OVER (PARTITION BY CLASS_NAME ORDER BY TOT_SC DESC, STUDENT_NAME ASC) AS NEXT_SC, RANK() OVER (ORDER BY TOT_SC DESC) AS ALL_RK FROM STU) SELECT CLASS_NAME, STUDENT_NAME, TOT_SC, TOT_SC - NEXT_SC AS GAP_2ND, ALL_RK FROM R WHERE RN = 1 ORDER BY CLASS_NAME ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4J — 다중 CTE · LEAD · RANK() OVER",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 반별 총점 최하위 학생 추출",
      "story": "반별 총점 1위 수석 학생 + 반 내 2위 격차 및 전체 석차 (CTE + LEAD + RANK)의 심화 변형 쿼리입니다.",
      "goal": "변형: 반별 총점 최하위 학생 추출 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('A', '문현중', 170)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME), R AS (SELECT CLASS_NAME, STUDENT_NAME, TOT_SC, ROW_NUMBER() OVER (PARTITION BY CLASS_NAME ORDER BY TOT_SC ASC, STUDENT_NAME ASC) AS RN FROM STU) SELECT CLASS_NAME, STUDENT_NAME, TOT_SC FROM R WHERE RN = 1 ORDER BY CLASS_NAME ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH STU AS (SELECT CLASS_NAME, STUDENT_NAME, SUM(NVL(SCORE,0)) AS TOT_SC FROM ACADEMY_SCORE GROUP BY CLASS_NAME, STUDENT_NAME), R AS (SELECT CLASS_NAME, STUDENT_NAME, TOT_SC, ROW_NUMBER() OVER (PARTITION BY CLASS_NAME ORDER BY TOT_SC ASC, STUDENT_NAME ASC) AS RN FROM STU) SELECT CLASS_NAME, STUDENT_NAME, TOT_SC FROM R WHERE RN = 1 ORDER BY CLASS_NAME ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-50",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-score",
    "sectionTitle": "아카데미 성적 심화 분석",
    "orderInStage": 50,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 아카데미 종합 성적 리포트 (피벗+총점+등급)",
    "conceptTag": "피벗 + CTE + 등급 종합",
    "story": "학생별 파이썬, SQL 점수, 총점(NULL=0), 그리고 총점 160 이상 '우수'/미만 '보통' 등급을 한 표로 완성하세요.",
    "goal": "학생별 파이썬, SQL 점수, 총점(NULL=0), 그리고 총점 160 이상 '우수'/미만 '보통' 등급을 한 표로 완성하세요. (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('김현철', 90, 85, 175, '우수')",
    "starterCode": "WITH P AS (\n  SELECT STUDENT_NAME\n       , MAX(CASE WHEN SUBJECT='파이썬' THEN NVL(SCORE,0) ELSE 0 END) AS PY\n       , MAX(CASE WHEN SUBJECT='SQL' THEN NVL(SCORE,0) ELSE 0 END) AS SQ\n    FROM ACADEMY_SCORE GROUP BY STUDENT_NAME\n)\nSELECT STUDENT_NAME, PY, SQ, PY + SQ AS TOT\n     , CASE WHEN ___ THEN '우수' ELSE '보통' END AS GRADE\n  FROM P ORDER BY TOT DESC;\n",
    "solutionCode": "WITH P AS (SELECT STUDENT_NAME, MAX(CASE WHEN SUBJECT='파이썬' THEN NVL(SCORE,0) ELSE 0 END) AS PY, MAX(CASE WHEN SUBJECT='SQL' THEN NVL(SCORE,0) ELSE 0 END) AS SQ FROM ACADEMY_SCORE GROUP BY STUDENT_NAME) SELECT STUDENT_NAME, PY, SQ, PY + SQ AS TOT, CASE WHEN PY + SQ >= 160 THEN '우수' ELSE '보통' END AS GRADE FROM P ORDER BY TOT DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH P AS (SELECT STUDENT_NAME, MAX(CASE WHEN SUBJECT='파이썬' THEN NVL(SCORE,0) ELSE 0 END) AS PY, MAX(CASE WHEN SUBJECT='SQL' THEN NVL(SCORE,0) ELSE 0 END) AS SQ FROM ACADEMY_SCORE GROUP BY STUDENT_NAME) SELECT STUDENT_NAME, PY, SQ, PY + SQ AS TOT, CASE WHEN PY + SQ >= 160 THEN '우수' ELSE '보통' END AS GRADE FROM P ORDER BY TOT DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "피벗 + CTE + 등급 종합 접근 순서",
        "body": "피벗 + CTE + 등급 종합 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `PY + SQ >= 160` 입니다.",
        "codeExample": "PY + SQ >= 160"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `PY + SQ >= 160` 를 적용해 보세요.",
        "codeExample": "PY + SQ >= 160"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH P AS (SELECT STUDENT_NAME, MAX(CASE WHEN SUBJECT='파이썬' THEN NVL(SCORE,0) ELSE 0 END) AS PY, MAX(CASE WHEN SUBJECT='SQL' THEN NVL(SCORE,0) ELSE 0 END) AS SQ FROM ACADEMY_SCORE GROUP BY STUDENT_NAME) SELECT STUDENT_NAME, PY, SQ, PY + SQ AS TOT, CASE WHEN PY + SQ >= 160 THEN '우수' ELSE '보통' END AS GRADE FROM P ORDER BY TOT DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4J — 피벗 + CTE + 등급 종합",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 학생별 강점 과목 판정",
      "story": "[보스] 아카데미 종합 성적 리포트 (피벗+총점+등급)의 심화 변형 쿼리입니다.",
      "goal": "변형: 학생별 강점 과목 판정 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('김현철', '파이썬강점')",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH P AS (SELECT STUDENT_NAME, MAX(CASE WHEN SUBJECT='파이썬' THEN NVL(SCORE,0) ELSE 0 END) AS PY, MAX(CASE WHEN SUBJECT='SQL' THEN NVL(SCORE,0) ELSE 0 END) AS SQ FROM ACADEMY_SCORE GROUP BY STUDENT_NAME) SELECT STUDENT_NAME, CASE WHEN PY > SQ THEN '파이썬강점' ELSE 'SQL강점' END AS STRENGTH FROM P ORDER BY STUDENT_NAME ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH P AS (SELECT STUDENT_NAME, MAX(CASE WHEN SUBJECT='파이썬' THEN NVL(SCORE,0) ELSE 0 END) AS PY, MAX(CASE WHEN SUBJECT='SQL' THEN NVL(SCORE,0) ELSE 0 END) AS SQ FROM ACADEMY_SCORE GROUP BY STUDENT_NAME) SELECT STUDENT_NAME, CASE WHEN PY > SQ THEN '파이썬강점' ELSE 'SQL강점' END AS STRENGTH FROM P ORDER BY STUDENT_NAME ASC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "clock_loop",
      "name": "SQL S4J 심연 보스",
      "title": "SQL S4J 구간 보스",
      "maxHp": 220,
      "introLine": "피벗 + CTE + 등급 종합 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-51",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-voc",
    "sectionTitle": "리뷰 VOC · 리스크 상품 분석",
    "orderInStage": 51,
    "type": "write",
    "bossTier": "none",
    "title": "고가(400G↑)·평점 이탈 리스크 상품 + 매출·위험 순위 경보 (다중 CTE + RANK)",
    "conceptTag": "선집계 CTE · 전체평균 이탈 · RANK",
    "story": "주문 매출 CTE와 리뷰 평균 평점 CTE를 선집계해 400G 이상·평점 4.0 이하 상품의 누적 매출, 전체 평균 대비 평점 편차, 리스크 순위(RISK_RK)를 산출하세요.",
    "goal": "주문 매출 CTE와 리뷰 평균 평점 CTE를 선집계해 400G 이상·평점 4.0 이하 상품의 누적 매출, 전체 평균 대비 평점 편차, 리스크 순위(RISK_RK)를 산출하세요. (기대 결과: 2행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 2행 · 첫 행 예시: ('별빛 지팡이', 1200, 1200, 1.0, -2.6, 1)",
    "starterCode": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID),\nR AS (SELECT ITEM_ID, AVG(RATING) AS AVG_R FROM GUILD_REVIEW GROUP BY ITEM_ID)\nSELECT I.ITEM_NAME, I.PRICE, NVL(O.SALES, 0) AS SALES, ROUND(R.AVG_R, 1) AS AVG_R\n     , ROUND(R.AVG_R - (SELECT AVG(RATING) FROM GUILD_REVIEW), 1) AS RATING_GAP\n     , RANK() OVER (ORDER BY ___ ASC, NVL(O.SALES, 0) DESC) AS RISK_RK\n  FROM GUILD_ITEM I INNER JOIN R ON I.ITEM_ID = R.ITEM_ID LEFT OUTER JOIN O ON I.ITEM_ID = O.ITEM_ID\n WHERE I.PRICE >= 400 AND R.AVG_R <= 4.0 ORDER BY RISK_RK ASC;\n",
    "solutionCode": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID), R AS (SELECT ITEM_ID, AVG(RATING) AS AVG_R FROM GUILD_REVIEW GROUP BY ITEM_ID) SELECT I.ITEM_NAME, I.PRICE, NVL(O.SALES, 0) AS SALES, ROUND(R.AVG_R, 1) AS AVG_R, ROUND(R.AVG_R - (SELECT AVG(RATING) FROM GUILD_REVIEW), 1) AS RATING_GAP, RANK() OVER (ORDER BY R.AVG_R ASC, NVL(O.SALES, 0) DESC) AS RISK_RK FROM GUILD_ITEM I INNER JOIN R ON I.ITEM_ID = R.ITEM_ID LEFT OUTER JOIN O ON I.ITEM_ID = O.ITEM_ID WHERE I.PRICE >= 400 AND R.AVG_R <= 4.0 ORDER BY RISK_RK ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID), R AS (SELECT ITEM_ID, AVG(RATING) AS AVG_R FROM GUILD_REVIEW GROUP BY ITEM_ID) SELECT I.ITEM_NAME, I.PRICE, NVL(O.SALES, 0) AS SALES, ROUND(R.AVG_R, 1) AS AVG_R, ROUND(R.AVG_R - (SELECT AVG(RATING) FROM GUILD_REVIEW), 1) AS RATING_GAP, RANK() OVER (ORDER BY R.AVG_R ASC, NVL(O.SALES, 0) DESC) AS RISK_RK FROM GUILD_ITEM I INNER JOIN R ON I.ITEM_ID = R.ITEM_ID LEFT OUTER JOIN O ON I.ITEM_ID = O.ITEM_ID WHERE I.PRICE >= 400 AND R.AVG_R <= 4.0 ORDER BY RISK_RK ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "선집계 CTE · 전체평균 이탈 · RANK 접근 순서",
        "body": "선집계 CTE · 전체평균 이탈 · RANK 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `R.AVG_R` 입니다.",
        "codeExample": "R.AVG_R"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `R.AVG_R` 를 적용해 보세요.",
        "codeExample": "R.AVG_R"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID), R AS (SELECT ITEM_ID, AVG(RATING) AS AVG_R FROM GUILD_REVIEW GROUP BY ITEM_ID) SELECT I.ITEM_NAME, I.PRICE, NVL(O.SALES, 0) AS SALES, ROUND(R.AVG_R, 1) AS AVG_R, ROUND(R.AVG_R - (SELECT AVG(RATING) FROM GUILD_REVIEW), 1) AS RATING_GAP, RANK() OVER (ORDER BY R.AVG_R ASC, NVL(O.SALES, 0) DESC) AS RISK_RK FROM GUILD_ITEM I INNER JOIN R ON I.ITEM_ID = R.ITEM_ID LEFT OUTER JOIN O ON I.ITEM_ID = O.ITEM_ID WHERE I.PRICE >= 400 AND R.AVG_R <= 4.0 ORDER BY RISK_RK ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4K — 선집계 CTE · 전체평균 이탈 · RANK",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 500G 이하 가성비 최우수(4.5↑) 상품 + 누적 매출",
      "story": "고가(400G↑)·평점 이탈 리스크 상품 + 매출·위험 순위 경보 (다중 CTE + RANK)의 심화 변형 쿼리입니다.",
      "goal": "변형: 500G 이하 가성비 최우수(4.5↑) 상품 + 누적 매출 조건에 맞는 SQL을 작성하세요. (기대 결과: 2행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 2행 · 첫 행 예시: ('룬 나침반', 480, 480, 5.0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID), R AS (SELECT ITEM_ID, AVG(RATING) AS AVG_R FROM GUILD_REVIEW GROUP BY ITEM_ID) SELECT I.ITEM_NAME, I.PRICE, NVL(O.SALES, 0) AS SALES, ROUND(R.AVG_R, 1) AS AVG_R FROM GUILD_ITEM I INNER JOIN R ON I.ITEM_ID = R.ITEM_ID LEFT OUTER JOIN O ON I.ITEM_ID = O.ITEM_ID WHERE I.PRICE <= 500 AND R.AVG_R >= 4.5 ORDER BY AVG_R DESC, SALES DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID), R AS (SELECT ITEM_ID, AVG(RATING) AS AVG_R FROM GUILD_REVIEW GROUP BY ITEM_ID) SELECT I.ITEM_NAME, I.PRICE, NVL(O.SALES, 0) AS SALES, ROUND(R.AVG_R, 1) AS AVG_R FROM GUILD_ITEM I INNER JOIN R ON I.ITEM_ID = R.ITEM_ID LEFT OUTER JOIN O ON I.ITEM_ID = O.ITEM_ID WHERE I.PRICE <= 500 AND R.AVG_R >= 4.5 ORDER BY AVG_R DESC, SALES DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-52",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-voc",
    "sectionTitle": "리뷰 VOC · 리스크 상품 분석",
    "orderInStage": 52,
    "type": "write",
    "bossTier": "none",
    "title": "리뷰 상세도(길이) 전체 평균 대비 편차 및 상위 3건 랭킹 (CTE + Window AVG/RANK)",
    "conceptTag": "CTE · AVG() OVER · RANK() OVER",
    "story": "모든 리뷰의 본문 길이(LENGTH)와 전체 평균 길이 대비 초과 글자 수(LEN_DIFF)를 윈도우 함수로 계산한 뒤, 상품명과 함께 최장 상세 리뷰 TOP-3를 추출하세요.",
    "goal": "모든 리뷰의 본문 길이(LENGTH)와 전체 평균 길이 대비 초과 글자 수(LEN_DIFF)를 윈도우 함수로 계산한 뒤, 상품명과 함께 최장 상세 리뷰 TOP-3를 추출하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('R001', '체력 물약', 5, 19, 1.6)",
    "starterCode": "WITH RL AS (\n  SELECT R.REVIEW_ID, I.ITEM_NAME, R.RATING, LENGTH(R.REVIEW_TEXT) AS TXT_LEN\n       , ROUND(AVG(LENGTH(R.REVIEW_TEXT)) OVER (), 1) AS AVG_LEN\n       , ROW_NUMBER() OVER (ORDER BY LENGTH(R.REVIEW_TEXT) DESC, R.REVIEW_ID ASC) AS RN\n    FROM GUILD_REVIEW R INNER JOIN GUILD_ITEM I ON R.ITEM_ID = I.ITEM_ID\n)\nSELECT REVIEW_ID, ITEM_NAME, RATING, TXT_LEN, ROUND(TXT_LEN - AVG_LEN, 1) AS LEN_DIFF\n  FROM RL WHERE ___ ORDER BY RN ASC;\n",
    "solutionCode": "WITH RL AS (SELECT R.REVIEW_ID, I.ITEM_NAME, R.RATING, LENGTH(R.REVIEW_TEXT) AS TXT_LEN, ROUND(AVG(LENGTH(R.REVIEW_TEXT)) OVER (), 1) AS AVG_LEN, ROW_NUMBER() OVER (ORDER BY LENGTH(R.REVIEW_TEXT) DESC, R.REVIEW_ID ASC) AS RN FROM GUILD_REVIEW R INNER JOIN GUILD_ITEM I ON R.ITEM_ID = I.ITEM_ID) SELECT REVIEW_ID, ITEM_NAME, RATING, TXT_LEN, ROUND(TXT_LEN - AVG_LEN, 1) AS LEN_DIFF FROM RL WHERE RN <= 3 ORDER BY RN ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH RL AS (SELECT R.REVIEW_ID, I.ITEM_NAME, R.RATING, LENGTH(R.REVIEW_TEXT) AS TXT_LEN, ROUND(AVG(LENGTH(R.REVIEW_TEXT)) OVER (), 1) AS AVG_LEN, ROW_NUMBER() OVER (ORDER BY LENGTH(R.REVIEW_TEXT) DESC, R.REVIEW_ID ASC) AS RN FROM GUILD_REVIEW R INNER JOIN GUILD_ITEM I ON R.ITEM_ID = I.ITEM_ID) SELECT REVIEW_ID, ITEM_NAME, RATING, TXT_LEN, ROUND(TXT_LEN - AVG_LEN, 1) AS LEN_DIFF FROM RL WHERE RN <= 3 ORDER BY RN ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CTE · AVG() OVER · RANK() OVER 접근 순서",
        "body": "CTE · AVG() OVER · RANK() OVER 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `RN <= 3` 입니다.",
        "codeExample": "RN <= 3"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `RN <= 3` 를 적용해 보세요.",
        "codeExample": "RN <= 3"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH RL AS (SELECT R.REVIEW_ID, I.ITEM_NAME, R.RATING, LENGTH(R.REVIEW_TEXT) AS TXT_LEN, ROUND(AVG(LENGTH(R.REVIEW_TEXT)) OVER (), 1) AS AVG_LEN, ROW_NUMBER() OVER (ORDER BY LENGTH(R.REVIEW_TEXT) DESC, R.REVIEW_ID ASC) AS RN FROM GUILD_REVIEW R INNER JOIN GUILD_ITEM I ON R.ITEM_ID = I.ITEM_ID) SELECT REVIEW_ID, ITEM_NAME, RATING, TXT_LEN, ROUND(TXT_LEN - AVG_LEN, 1) AS LEN_DIFF FROM RL WHERE RN <= 3 ORDER BY RN ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4K — CTE · AVG() OVER · RANK() OVER",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 긍정 vs 비긍정 리뷰의 전체 평균 대비 길이 편차",
      "story": "리뷰 상세도(길이) 전체 평균 대비 편차 및 상위 3건 랭킹 (CTE + Window AVG/RANK)의 심화 변형 쿼리입니다.",
      "goal": "변형: 긍정 vs 비긍정 리뷰의 전체 평균 대비 길이 편차 조건에 맞는 SQL을 작성하세요. (기대 결과: 2행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 2행 · 첫 행 예시: ('긍정', 17.8, 0.3)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH S AS (SELECT CASE WHEN RATING >= 4 THEN '긍정' ELSE '비긍정' END AS GRP, LENGTH(REVIEW_TEXT) AS L FROM GUILD_REVIEW) SELECT GRP, ROUND(AVG(L), 1) AS AVG_LEN, ROUND(AVG(L) - (SELECT AVG(LENGTH(REVIEW_TEXT)) FROM GUILD_REVIEW), 1) AS DIFF_ALL FROM S GROUP BY GRP ORDER BY GRP ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH S AS (SELECT CASE WHEN RATING >= 4 THEN '긍정' ELSE '비긍정' END AS GRP, LENGTH(REVIEW_TEXT) AS L FROM GUILD_REVIEW) SELECT GRP, ROUND(AVG(L), 1) AS AVG_LEN, ROUND(AVG(L) - (SELECT AVG(LENGTH(REVIEW_TEXT)) FROM GUILD_REVIEW), 1) AS DIFF_ALL FROM S GROUP BY GRP ORDER BY GRP ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-53",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-voc",
    "sectionTitle": "리뷰 VOC · 리스크 상품 분석",
    "orderInStage": 53,
    "type": "write",
    "bossTier": "none",
    "title": "상품별 최신 리뷰 날짜와 평점 찾기",
    "conceptTag": "PARTITION BY CREATED_AT DESC",
    "story": "각 상품에 달린 가장 최근 리뷰 1건의 상품ID, 작성일, 평점을 조회하세요.",
    "goal": "각 상품에 달린 가장 최근 리뷰 1건의 상품ID, 작성일, 평점을 조회하세요. (기대 결과: 5행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 5행 · 첫 행 예시: ('I001', '20260125', 4)",
    "starterCode": "WITH R AS (\n  SELECT ITEM_ID, CREATED_AT, RATING\n       , ROW_NUMBER() OVER (PARTITION BY ITEM_ID ORDER BY ___) AS RN\n    FROM GUILD_REVIEW\n)\nSELECT ITEM_ID, CREATED_AT, RATING FROM R WHERE RN = 1 ORDER BY ITEM_ID ASC;\n",
    "solutionCode": "WITH R AS (SELECT ITEM_ID, CREATED_AT, RATING, ROW_NUMBER() OVER (PARTITION BY ITEM_ID ORDER BY CREATED_AT DESC) AS RN FROM GUILD_REVIEW) SELECT ITEM_ID, CREATED_AT, RATING FROM R WHERE RN = 1 ORDER BY ITEM_ID ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH R AS (SELECT ITEM_ID, CREATED_AT, RATING, ROW_NUMBER() OVER (PARTITION BY ITEM_ID ORDER BY CREATED_AT DESC) AS RN FROM GUILD_REVIEW) SELECT ITEM_ID, CREATED_AT, RATING FROM R WHERE RN = 1 ORDER BY ITEM_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "PARTITION BY CREATED_AT DESC 접근 순서",
        "body": "PARTITION BY CREATED_AT DESC 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `CREATED_AT DESC` 입니다.",
        "codeExample": "CREATED_AT DESC"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `CREATED_AT DESC` 를 적용해 보세요.",
        "codeExample": "CREATED_AT DESC"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH R AS (SELECT ITEM_ID, CREATED_AT, RATING, ROW_NUMBER() OVER (PARTITION BY ITEM_ID ORDER BY CREATED_AT DESC) AS RN FROM GUILD_REVIEW) SELECT ITEM_ID, CREATED_AT, RATING FROM R WHERE RN = 1 ORDER BY ITEM_ID ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4K — PARTITION BY CREATED_AT DESC",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 상품별 최초 리뷰 평점",
      "story": "상품별 최신 리뷰 날짜와 평점 찾기의 심화 변형 쿼리입니다.",
      "goal": "변형: 상품별 최초 리뷰 평점 조건에 맞는 SQL을 작성하세요. (기대 결과: 5행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 5행 · 첫 행 예시: ('I001', '20260120', 5)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH R AS (SELECT ITEM_ID, CREATED_AT, RATING, ROW_NUMBER() OVER (PARTITION BY ITEM_ID ORDER BY CREATED_AT ASC) AS RN FROM GUILD_REVIEW) SELECT ITEM_ID, CREATED_AT, RATING FROM R WHERE RN = 1 ORDER BY ITEM_ID ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH R AS (SELECT ITEM_ID, CREATED_AT, RATING, ROW_NUMBER() OVER (PARTITION BY ITEM_ID ORDER BY CREATED_AT ASC) AS RN FROM GUILD_REVIEW) SELECT ITEM_ID, CREATED_AT, RATING FROM R WHERE RN = 1 ORDER BY ITEM_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-54",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-voc",
    "sectionTitle": "리뷰 VOC · 리스크 상품 분석",
    "orderInStage": 54,
    "type": "write",
    "bossTier": "none",
    "title": "불만 키워드(소음/불량/환불) 건수 비중(%)",
    "conceptTag": "다중 LIKE + 비율",
    "story": "전체 리뷰 중 '소음', '불량', '환불' 중 하나라도 포함된 리뷰 건수와 비중(%)을 구하세요.",
    "goal": "전체 리뷰 중 '소음', '불량', '환불' 중 하나라도 포함된 리뷰 건수와 비중(%)을 구하세요. (기대 결과: 1행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 1행 · 첫 행 예시: (3, 42.9)",
    "starterCode": "SELECT SUM(CASE WHEN REVIEW_TEXT LIKE '%소음%' OR REVIEW_TEXT LIKE '%불량%' OR REVIEW_TEXT LIKE '%환불%' THEN 1 ELSE 0 END) AS VOC_CNT\n     , ROUND(100.0 * SUM(CASE WHEN REVIEW_TEXT LIKE '%소음%' OR REVIEW_TEXT LIKE '%불량%' OR ___ THEN 1 ELSE 0 END) / COUNT(*), 1) AS VOC_PCT\n  FROM GUILD_REVIEW;\n",
    "solutionCode": "SELECT SUM(CASE WHEN REVIEW_TEXT LIKE '%소음%' OR REVIEW_TEXT LIKE '%불량%' OR REVIEW_TEXT LIKE '%환불%' THEN 1 ELSE 0 END) AS VOC_CNT, ROUND(100.0 * SUM(CASE WHEN REVIEW_TEXT LIKE '%소음%' OR REVIEW_TEXT LIKE '%불량%' OR REVIEW_TEXT LIKE '%환불%' THEN 1 ELSE 0 END) / COUNT(*), 1) AS VOC_PCT FROM GUILD_REVIEW;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "SELECT SUM(CASE WHEN REVIEW_TEXT LIKE '%소음%' OR REVIEW_TEXT LIKE '%불량%' OR REVIEW_TEXT LIKE '%환불%' THEN 1 ELSE 0 END) AS VOC_CNT, ROUND(100.0 * SUM(CASE WHEN REVIEW_TEXT LIKE '%소음%' OR REVIEW_TEXT LIKE '%불량%' OR REVIEW_TEXT LIKE '%환불%' THEN 1 ELSE 0 END) / COUNT(*), 1) AS VOC_PCT FROM GUILD_REVIEW;",
      "orderMatters": false
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "다중 LIKE + 비율 접근 순서",
        "body": "다중 LIKE + 비율 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `REVIEW_TEXT LIKE '%환불%'` 입니다.",
        "codeExample": "REVIEW_TEXT LIKE '%환불%'"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `REVIEW_TEXT LIKE '%환불%'` 를 적용해 보세요.",
        "codeExample": "REVIEW_TEXT LIKE '%환불%'"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "SELECT SUM(CASE WHEN REVIEW_TEXT LIKE '%소음%' OR REVIEW_TEXT LIKE '%불량%' OR REVIEW_TEXT LIKE '%환불%' THEN 1 ELSE 0 END) AS VOC_CNT, ROUND(100.0 * SUM(CASE WHEN REVIEW_TEXT LIKE '%소음%' OR REVIEW_TEXT LIKE '%불량%' OR REVIEW_TEXT LIKE '%환불%' THEN 1 ELSE 0 END) / COUNT(*), 1) AS VOC_PCT FROM GUILD_REVIEW;"
      }
    ],
    "sourceRef": "SQL 고급 S4K — 다중 LIKE + 비율",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 카테고리별 리뷰 수와 평균 평점",
      "story": "불만 키워드(소음/불량/환불) 건수 비중(%)의 심화 변형 쿼리입니다.",
      "goal": "변형: 카테고리별 리뷰 수와 평균 평점 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('TOOL', 1, 5.0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT I.CATEGORY, COUNT(*) AS REV_CNT, ROUND(AVG(R.RATING), 1) AS AVG_R FROM GUILD_REVIEW R INNER JOIN GUILD_ITEM I ON R.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY ORDER BY AVG_R DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT I.CATEGORY, COUNT(*) AS REV_CNT, ROUND(AVG(R.RATING), 1) AS AVG_R FROM GUILD_REVIEW R INNER JOIN GUILD_ITEM I ON R.ITEM_ID = I.ITEM_ID GROUP BY I.CATEGORY ORDER BY AVG_R DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-55",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-voc",
    "sectionTitle": "리뷰 VOC · 리스크 상품 분석",
    "orderInStage": 55,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 상품별 매출 대비 평점 매트릭스 등급",
    "conceptTag": "선집계 CTE + 다중 조건 분류",
    "story": "매출 >= 500 & 평점 >= 4.0이면 'STAR', 매출 >= 500 & 평점 < 4.0이면 'RISK', 그 외 'NORMAL'로 전 상품을 분류하세요.",
    "goal": "매출 >= 500 & 평점 >= 4.0이면 'STAR', 매출 >= 500 & 평점 < 4.0이면 'RISK', 그 외 'NORMAL'로 전 상품을 분류하세요. (기대 결과: 6행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 6행 · 첫 행 예시: ('고대 마법서', 1700, 4.0, 'STAR')",
    "starterCode": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID),\nR AS (SELECT ITEM_ID, AVG(RATING) AS AVG_R FROM GUILD_REVIEW GROUP BY ITEM_ID)\nSELECT I.ITEM_NAME, NVL(O.SALES,0) AS SALES, ROUND(NVL(R.AVG_R,0),1) AS AVG_R\n     , CASE WHEN NVL(O.SALES,0)>=500 AND NVL(R.AVG_R,0)>=4.0 THEN 'STAR'\n            WHEN ___ THEN 'RISK' ELSE 'NORMAL' END AS QUAD\n  FROM GUILD_ITEM I LEFT OUTER JOIN O ON I.ITEM_ID=O.ITEM_ID LEFT OUTER JOIN R ON I.ITEM_ID=R.ITEM_ID\n ORDER BY SALES DESC, I.ITEM_NAME ASC;\n",
    "solutionCode": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID), R AS (SELECT ITEM_ID, AVG(RATING) AS AVG_R FROM GUILD_REVIEW GROUP BY ITEM_ID) SELECT I.ITEM_NAME, NVL(O.SALES,0) AS SALES, ROUND(NVL(R.AVG_R,0),1) AS AVG_R, CASE WHEN NVL(O.SALES,0)>=500 AND NVL(R.AVG_R,0)>=4.0 THEN 'STAR' WHEN NVL(O.SALES,0)>=500 THEN 'RISK' ELSE 'NORMAL' END AS QUAD FROM GUILD_ITEM I LEFT OUTER JOIN O ON I.ITEM_ID=O.ITEM_ID LEFT OUTER JOIN R ON I.ITEM_ID=R.ITEM_ID ORDER BY SALES DESC, I.ITEM_NAME ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID), R AS (SELECT ITEM_ID, AVG(RATING) AS AVG_R FROM GUILD_REVIEW GROUP BY ITEM_ID) SELECT I.ITEM_NAME, NVL(O.SALES,0) AS SALES, ROUND(NVL(R.AVG_R,0),1) AS AVG_R, CASE WHEN NVL(O.SALES,0)>=500 AND NVL(R.AVG_R,0)>=4.0 THEN 'STAR' WHEN NVL(O.SALES,0)>=500 THEN 'RISK' ELSE 'NORMAL' END AS QUAD FROM GUILD_ITEM I LEFT OUTER JOIN O ON I.ITEM_ID=O.ITEM_ID LEFT OUTER JOIN R ON I.ITEM_ID=R.ITEM_ID ORDER BY SALES DESC, I.ITEM_NAME ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "선집계 CTE + 다중 조건 분류 접근 순서",
        "body": "선집계 CTE + 다중 조건 분류 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `NVL(O.SALES,0)>=500` 입니다.",
        "codeExample": "NVL(O.SALES,0)>=500"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `NVL(O.SALES,0)>=500` 를 적용해 보세요.",
        "codeExample": "NVL(O.SALES,0)>=500"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID), R AS (SELECT ITEM_ID, AVG(RATING) AS AVG_R FROM GUILD_REVIEW GROUP BY ITEM_ID) SELECT I.ITEM_NAME, NVL(O.SALES,0) AS SALES, ROUND(NVL(R.AVG_R,0),1) AS AVG_R, CASE WHEN NVL(O.SALES,0)>=500 AND NVL(R.AVG_R,0)>=4.0 THEN 'STAR' WHEN NVL(O.SALES,0)>=500 THEN 'RISK' ELSE 'NORMAL' END AS QUAD FROM GUILD_ITEM I LEFT OUTER JOIN O ON I.ITEM_ID=O.ITEM_ID LEFT OUTER JOIN R ON I.ITEM_ID=R.ITEM_ID ORDER BY SALES DESC, I.ITEM_NAME ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4K — 선집계 CTE + 다중 조건 분류",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: 매출 구간별 상품 개수",
      "story": "[보스] 상품별 매출 대비 평점 매트릭스 등급의 심화 변형 쿼리입니다.",
      "goal": "변형: 매출 구간별 상품 개수 조건에 맞는 SQL을 작성하세요. (기대 결과: 2행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 2행 · 첫 행 예시: ('HIGH', 2)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID) SELECT CASE WHEN NVL(O.SALES,0)>=500 THEN 'HIGH' ELSE 'LOW' END AS BAND, COUNT(*) AS CNT FROM GUILD_ITEM I LEFT OUTER JOIN O ON I.ITEM_ID=O.ITEM_ID GROUP BY CASE WHEN NVL(O.SALES,0)>=500 THEN 'HIGH' ELSE 'LOW' END ORDER BY BAND ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH O AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID) SELECT CASE WHEN NVL(O.SALES,0)>=500 THEN 'HIGH' ELSE 'LOW' END AS BAND, COUNT(*) AS CNT FROM GUILD_ITEM I LEFT OUTER JOIN O ON I.ITEM_ID=O.ITEM_ID GROUP BY CASE WHEN NVL(O.SALES,0)>=500 THEN 'HIGH' ELSE 'LOW' END ORDER BY BAND ASC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "golem_slate",
      "name": "SQL S4K 심연 보스",
      "title": "SQL S4K 구간 보스",
      "maxHp": 220,
      "introLine": "선집계 CTE + 다중 조건 분류 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-56",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-dml2",
    "sectionTitle": "서브쿼리 기반 DML(UPDATE · DELETE · INSERT)",
    "orderInStage": 56,
    "type": "write",
    "bossTier": "none",
    "title": "평균 이하 급여 재직자 10% 일괄 인상 (UPDATE 서브쿼리)",
    "conceptTag": "UPDATE + 서브쿼리",
    "story": "재직자 중 전체 평균 급여 미만인 모험가의 급여를 10% 인상(ROUND(GOLD_SALARY * 1.1))하세요.",
    "goal": "재직자 중 전체 평균 급여 미만인 모험가의 급여를 10% 인상(ROUND(GOLD_SALARY * 1.1))하세요. (기대 결과: 8행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 8행 · 첫 행 예시: ('M001', 4200)",
    "starterCode": "UPDATE GUILD_MEMBER\n   SET GOLD_SALARY = ROUND(GOLD_SALARY * 1.1)\n WHERE RETIRE_YN = 'N'\n   AND GOLD_SALARY < (SELECT ___ FROM GUILD_MEMBER);\n",
    "solutionCode": "UPDATE GUILD_MEMBER SET GOLD_SALARY = ROUND(GOLD_SALARY * 1.1) WHERE RETIRE_YN = 'N' AND GOLD_SALARY < (SELECT AVG(GOLD_SALARY) FROM GUILD_MEMBER);",
    "grading": {
      "mode": "sql_dml",
      "expectedSql": "UPDATE GUILD_MEMBER SET GOLD_SALARY = ROUND(GOLD_SALARY * 1.1) WHERE RETIRE_YN = 'N' AND GOLD_SALARY < (SELECT AVG(GOLD_SALARY) FROM GUILD_MEMBER);",
      "verifySql": "SELECT MEMBER_ID, GOLD_SALARY FROM GUILD_MEMBER ORDER BY MEMBER_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "UPDATE + 서브쿼리 접근 순서",
        "body": "UPDATE + 서브쿼리 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `AVG(GOLD_SALARY)` 입니다.",
        "codeExample": "AVG(GOLD_SALARY)"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `AVG(GOLD_SALARY)` 를 적용해 보세요.",
        "codeExample": "AVG(GOLD_SALARY)"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "UPDATE GUILD_MEMBER SET GOLD_SALARY = ROUND(GOLD_SALARY * 1.1) WHERE RETIRE_YN = 'N' AND GOLD_SALARY < (SELECT AVG(GOLD_SALARY) FROM GUILD_MEMBER);"
      }
    ],
    "sourceRef": "SQL 고급 S4L — UPDATE + 서브쿼리",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 평점 4.5 이상 상품 50G 인상",
      "story": "평균 이하 급여 재직자 10% 일괄 인상 (UPDATE 서브쿼리)의 심화 변형 쿼리입니다.",
      "goal": "변형: 평점 4.5 이상 상품 50G 인상 조건에 맞는 SQL을 작성하세요. (기대 결과: 6행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 6행 · 첫 행 예시: ('I001', 170)",
      "starterCode": "-- 변형 DML 문을 직접 작성해 보세요\nUPDATE ___;\n",
      "solutionCode": "UPDATE GUILD_ITEM SET PRICE = PRICE + 50 WHERE ITEM_ID IN (SELECT ITEM_ID FROM GUILD_REVIEW GROUP BY ITEM_ID HAVING AVG(RATING) >= 4.5);",
      "grading": {
        "mode": "sql_dml",
        "expectedSql": "UPDATE GUILD_ITEM SET PRICE = PRICE + 50 WHERE ITEM_ID IN (SELECT ITEM_ID FROM GUILD_REVIEW GROUP BY ITEM_ID HAVING AVG(RATING) >= 4.5);",
        "verifySql": "SELECT ITEM_ID, PRICE FROM GUILD_ITEM ORDER BY ITEM_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-57",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-dml2",
    "sectionTitle": "서브쿼리 기반 DML(UPDATE · DELETE · INSERT)",
    "orderInStage": 57,
    "type": "write",
    "bossTier": "none",
    "title": "한 번도 안 팔린 상품 재고 정리 (DELETE NOT EXISTS)",
    "conceptTag": "DELETE + NOT EXISTS",
    "story": "주문 기록이 전혀 없는 미판매 상품을 GUILD_ITEM에서 정리(DELETE)하세요.",
    "goal": "주문 기록이 전혀 없는 미판매 상품을 GUILD_ITEM에서 정리(DELETE)하세요. (기대 결과: 5행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 5행 · 첫 행 예시: ('I001', '체력 물약')",
    "starterCode": "DELETE FROM GUILD_ITEM\n WHERE NOT EXISTS (\n   SELECT 1 FROM GUILD_ORDER O WHERE ___\n );\n",
    "solutionCode": "DELETE FROM GUILD_ITEM WHERE NOT EXISTS (SELECT 1 FROM GUILD_ORDER O WHERE O.ITEM_ID = GUILD_ITEM.ITEM_ID);",
    "grading": {
      "mode": "sql_dml",
      "expectedSql": "DELETE FROM GUILD_ITEM WHERE NOT EXISTS (SELECT 1 FROM GUILD_ORDER O WHERE O.ITEM_ID = GUILD_ITEM.ITEM_ID);",
      "verifySql": "SELECT ITEM_ID, ITEM_NAME FROM GUILD_ITEM ORDER BY ITEM_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "DELETE + NOT EXISTS 접근 순서",
        "body": "DELETE + NOT EXISTS 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `O.ITEM_ID = GUILD_ITEM.ITEM_ID` 입니다.",
        "codeExample": "O.ITEM_ID = GUILD_ITEM.ITEM_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `O.ITEM_ID = GUILD_ITEM.ITEM_ID` 를 적용해 보세요.",
        "codeExample": "O.ITEM_ID = GUILD_ITEM.ITEM_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "DELETE FROM GUILD_ITEM WHERE NOT EXISTS (SELECT 1 FROM GUILD_ORDER O WHERE O.ITEM_ID = GUILD_ITEM.ITEM_ID);"
      }
    ],
    "sourceRef": "SQL 고급 S4L — DELETE + NOT EXISTS",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 미주문 퇴직자 데이터 정리",
      "story": "한 번도 안 팔린 상품 재고 정리 (DELETE NOT EXISTS)의 심화 변형 쿼리입니다.",
      "goal": "변형: 미주문 퇴직자 데이터 정리 조건에 맞는 SQL을 작성하세요. (기대 결과: 5행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 5행 · 첫 행 예시: ('M001', '아리아')",
      "starterCode": "-- 변형 DML 문을 직접 작성해 보세요\nUPDATE ___;\n",
      "solutionCode": "DELETE FROM GUILD_MEMBER WHERE RETIRE_YN = 'Y' AND NOT EXISTS (SELECT 1 FROM GUILD_ORDER O WHERE O.MEMBER_ID = GUILD_MEMBER.MEMBER_ID);",
      "grading": {
        "mode": "sql_dml",
        "expectedSql": "DELETE FROM GUILD_MEMBER WHERE RETIRE_YN = 'Y' AND NOT EXISTS (SELECT 1 FROM GUILD_ORDER O WHERE O.MEMBER_ID = GUILD_MEMBER.MEMBER_ID);",
        "verifySql": "SELECT MEMBER_ID, MEMBER_NAME FROM GUILD_MEMBER ORDER BY MEMBER_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-58",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-dml2",
    "sectionTitle": "서브쿼리 기반 DML(UPDATE · DELETE · INSERT)",
    "orderInStage": 58,
    "type": "write",
    "bossTier": "none",
    "title": "상관 서브쿼리 기반 평점 연동 동적 가격 재산정 (UPDATE + CASE + EXISTS)",
    "conceptTag": "UPDATE · 상관 EXISTS · CASE WHEN",
    "story": "평균 평점이 4.5 이상인 인기 상품은 정가를 10% 인상하고, 평균 평점 2.5 이하 저평점 상품은 10% 인하, 그 외는 유지하는 단일 UPDATE 문을 작성하세요.",
    "goal": "평균 평점이 4.5 이상인 인기 상품은 정가를 10% 인상하고, 평균 평점 2.5 이하 저평점 상품은 10% 인하, 그 외는 유지하는 단일 UPDATE 문을 작성하세요. (기대 결과: 6행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 6행 · 첫 행 예시: ('I001', 132)",
    "starterCode": "UPDATE GUILD_ITEM\n   SET PRICE = CASE\n     WHEN EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = GUILD_ITEM.ITEM_ID GROUP BY R.ITEM_ID HAVING AVG(R.RATING) >= 4.5) THEN ROUND(PRICE * 1.1)\n     WHEN EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE ___ GROUP BY R.ITEM_ID HAVING AVG(R.RATING) <= 2.5) THEN ROUND(PRICE * 0.9)\n     ELSE PRICE\n   END;\n",
    "solutionCode": "UPDATE GUILD_ITEM SET PRICE = CASE WHEN EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = GUILD_ITEM.ITEM_ID GROUP BY R.ITEM_ID HAVING AVG(R.RATING) >= 4.5) THEN ROUND(PRICE * 1.1) WHEN EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = GUILD_ITEM.ITEM_ID GROUP BY R.ITEM_ID HAVING AVG(R.RATING) <= 2.5) THEN ROUND(PRICE * 0.9) ELSE PRICE END;",
    "grading": {
      "mode": "sql_dml",
      "expectedSql": "UPDATE GUILD_ITEM SET PRICE = CASE WHEN EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = GUILD_ITEM.ITEM_ID GROUP BY R.ITEM_ID HAVING AVG(R.RATING) >= 4.5) THEN ROUND(PRICE * 1.1) WHEN EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = GUILD_ITEM.ITEM_ID GROUP BY R.ITEM_ID HAVING AVG(R.RATING) <= 2.5) THEN ROUND(PRICE * 0.9) ELSE PRICE END;",
      "verifySql": "SELECT ITEM_ID, PRICE FROM GUILD_ITEM ORDER BY ITEM_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "UPDATE · 상관 EXISTS · CASE WHEN 접근 순서",
        "body": "UPDATE · 상관 EXISTS · CASE WHEN 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `R.ITEM_ID = GUILD_ITEM.ITEM_ID` 입니다.",
        "codeExample": "R.ITEM_ID = GUILD_ITEM.ITEM_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `R.ITEM_ID = GUILD_ITEM.ITEM_ID` 를 적용해 보세요.",
        "codeExample": "R.ITEM_ID = GUILD_ITEM.ITEM_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "UPDATE GUILD_ITEM SET PRICE = CASE WHEN EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = GUILD_ITEM.ITEM_ID GROUP BY R.ITEM_ID HAVING AVG(R.RATING) >= 4.5) THEN ROUND(PRICE * 1.1) WHEN EXISTS (SELECT 1 FROM GUILD_REVIEW R WHERE R.ITEM_ID = GUILD_ITEM.ITEM_ID GROUP BY R.ITEM_ID HAVING AVG(R.RATING) <= 2.5) THEN ROUND(PRICE * 0.9) ELSE PRICE END;"
      }
    ],
    "sourceRef": "SQL 고급 S4L — UPDATE · 상관 EXISTS · CASE WHEN",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 누적 구매액(상관 서브쿼리) 연동 차등 급여 인상",
      "story": "상관 서브쿼리 기반 평점 연동 동적 가격 재산정 (UPDATE + CASE + EXISTS)의 심화 변형 쿼리입니다.",
      "goal": "변형: 누적 구매액(상관 서브쿼리) 연동 차등 급여 인상 조건에 맞는 SQL을 작성하세요. (기대 결과: 8행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 8행 · 첫 행 예시: ('M001', 4410)",
      "starterCode": "-- 변형 DML 문을 직접 작성해 보세요\nUPDATE ___;\n",
      "solutionCode": "UPDATE GUILD_MEMBER SET GOLD_SALARY = CASE WHEN (SELECT NVL(SUM(O.ORDER_PRICE), 0) FROM GUILD_ORDER O WHERE O.MEMBER_ID = GUILD_MEMBER.MEMBER_ID) >= 1000 THEN ROUND(GOLD_SALARY * 1.15) WHEN (SELECT NVL(SUM(O.ORDER_PRICE), 0) FROM GUILD_ORDER O WHERE O.MEMBER_ID = GUILD_MEMBER.MEMBER_ID) > 0 THEN ROUND(GOLD_SALARY * 1.05) ELSE GOLD_SALARY END;",
      "grading": {
        "mode": "sql_dml",
        "expectedSql": "UPDATE GUILD_MEMBER SET GOLD_SALARY = CASE WHEN (SELECT NVL(SUM(O.ORDER_PRICE), 0) FROM GUILD_ORDER O WHERE O.MEMBER_ID = GUILD_MEMBER.MEMBER_ID) >= 1000 THEN ROUND(GOLD_SALARY * 1.15) WHEN (SELECT NVL(SUM(O.ORDER_PRICE), 0) FROM GUILD_ORDER O WHERE O.MEMBER_ID = GUILD_MEMBER.MEMBER_ID) > 0 THEN ROUND(GOLD_SALARY * 1.05) ELSE GOLD_SALARY END;",
        "verifySql": "SELECT MEMBER_ID, GOLD_SALARY FROM GUILD_MEMBER ORDER BY MEMBER_ID ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-59",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-dml2",
    "sectionTitle": "서브쿼리 기반 DML(UPDATE · DELETE · INSERT)",
    "orderInStage": 59,
    "type": "write",
    "bossTier": "none",
    "title": "요약 테이블 생성 및 INSERT INTO ... SELECT 적재",
    "conceptTag": "CREATE + INSERT SELECT (ETL)",
    "story": "부서별 매출 요약 테이블 DEPT_SUMMARY를 만들고, 집계 결과를 INSERT INTO ... SELECT로 적재하세요.",
    "goal": "부서별 매출 요약 테이블 DEPT_SUMMARY를 만들고, 집계 결과를 INSERT INTO ... SELECT로 적재하세요. (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('데이터실', 1330)",
    "starterCode": "CREATE TABLE DEPT_SUMMARY (DEPT_NAME TEXT, TOTAL_SALES INTEGER);\nINSERT INTO DEPT_SUMMARY\nSELECT D.DEPT_NAME, SUM(O.ORDER_PRICE)\n  FROM GUILD_DEPT D\n  INNER JOIN GUILD_MEMBER M ON D.DEPT_ID = M.DEPT_ID\n  INNER JOIN GUILD_ORDER O ON ___\n GROUP BY D.DEPT_NAME;\n",
    "solutionCode": "CREATE TABLE DEPT_SUMMARY (DEPT_NAME TEXT, TOTAL_SALES INTEGER); INSERT INTO DEPT_SUMMARY SELECT D.DEPT_NAME, SUM(O.ORDER_PRICE) FROM GUILD_DEPT D INNER JOIN GUILD_MEMBER M ON D.DEPT_ID=M.DEPT_ID INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY D.DEPT_NAME;",
    "grading": {
      "mode": "sql_dml",
      "expectedSql": "CREATE TABLE DEPT_SUMMARY (DEPT_NAME TEXT, TOTAL_SALES INTEGER); INSERT INTO DEPT_SUMMARY SELECT D.DEPT_NAME, SUM(O.ORDER_PRICE) FROM GUILD_DEPT D INNER JOIN GUILD_MEMBER M ON D.DEPT_ID=M.DEPT_ID INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY D.DEPT_NAME;",
      "verifySql": "SELECT DEPT_NAME, TOTAL_SALES FROM DEPT_SUMMARY ORDER BY TOTAL_SALES DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "CREATE + INSERT SELECT (ETL) 접근 순서",
        "body": "CREATE + INSERT SELECT (ETL) 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `M.MEMBER_ID = O.MEMBER_ID` 입니다.",
        "codeExample": "M.MEMBER_ID = O.MEMBER_ID"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `M.MEMBER_ID = O.MEMBER_ID` 를 적용해 보세요.",
        "codeExample": "M.MEMBER_ID = O.MEMBER_ID"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "CREATE TABLE DEPT_SUMMARY (DEPT_NAME TEXT, TOTAL_SALES INTEGER); INSERT INTO DEPT_SUMMARY SELECT D.DEPT_NAME, SUM(O.ORDER_PRICE) FROM GUILD_DEPT D INNER JOIN GUILD_MEMBER M ON D.DEPT_ID=M.DEPT_ID INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY D.DEPT_NAME;"
      }
    ],
    "sourceRef": "SQL 고급 S4L — CREATE + INSERT SELECT (ETL)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: VIP_LIST 요약 테이블 적재",
      "story": "요약 테이블 생성 및 INSERT INTO ... SELECT 적재의 심화 변형 쿼리입니다.",
      "goal": "변형: VIP_LIST 요약 테이블 적재 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('M003', 1330)",
      "starterCode": "-- 변형 DML 문을 직접 작성해 보세요\nUPDATE ___;\n",
      "solutionCode": "CREATE TABLE VIP_LIST (MEMBER_ID TEXT, TOTAL_AMT INTEGER); INSERT INTO VIP_LIST SELECT MEMBER_ID, SUM(ORDER_PRICE) FROM GUILD_ORDER GROUP BY MEMBER_ID HAVING SUM(ORDER_PRICE) >= 900;",
      "grading": {
        "mode": "sql_dml",
        "expectedSql": "CREATE TABLE VIP_LIST (MEMBER_ID TEXT, TOTAL_AMT INTEGER); INSERT INTO VIP_LIST SELECT MEMBER_ID, SUM(ORDER_PRICE) FROM GUILD_ORDER GROUP BY MEMBER_ID HAVING SUM(ORDER_PRICE) >= 900;",
        "verifySql": "SELECT MEMBER_ID, TOTAL_AMT FROM VIP_LIST ORDER BY TOTAL_AMT DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-60",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-dml2",
    "sectionTitle": "서브쿼리 기반 DML(UPDATE · DELETE · INSERT)",
    "orderInStage": 60,
    "type": "boss",
    "bossTier": "mid",
    "title": "[보스] 저평점 상품 20% 할인 + 저재고 보충 일괄 DML",
    "conceptTag": "복합 서브쿼리 DML 종합",
    "story": "평균 평점 2.5 이하 상품은 가격을 20% 인하하고, 재고 50 미만 상품은 재고를 100개 보충하세요.",
    "goal": "평균 평점 2.5 이하 상품은 가격을 20% 인하하고, 재고 50 미만 상품은 재고를 100개 보충하세요. (기대 결과: 6행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 6행 · 첫 행 예시: ('I001', 120, 350)",
    "starterCode": "UPDATE GUILD_ITEM\n   SET PRICE = ROUND(PRICE * 0.8)\n WHERE ITEM_ID IN (SELECT ITEM_ID FROM GUILD_REVIEW GROUP BY ITEM_ID HAVING ___);\nUPDATE GUILD_ITEM SET STOCK_QTY = STOCK_QTY + 100 WHERE STOCK_QTY < 50;\n",
    "solutionCode": "UPDATE GUILD_ITEM SET PRICE = ROUND(PRICE * 0.8) WHERE ITEM_ID IN (SELECT ITEM_ID FROM GUILD_REVIEW GROUP BY ITEM_ID HAVING AVG(RATING) <= 2.5); UPDATE GUILD_ITEM SET STOCK_QTY = STOCK_QTY + 100 WHERE STOCK_QTY < 50;",
    "grading": {
      "mode": "sql_dml",
      "expectedSql": "UPDATE GUILD_ITEM SET PRICE = ROUND(PRICE * 0.8) WHERE ITEM_ID IN (SELECT ITEM_ID FROM GUILD_REVIEW GROUP BY ITEM_ID HAVING AVG(RATING) <= 2.5); UPDATE GUILD_ITEM SET STOCK_QTY = STOCK_QTY + 100 WHERE STOCK_QTY < 50;",
      "verifySql": "SELECT ITEM_ID, PRICE, STOCK_QTY FROM GUILD_ITEM ORDER BY ITEM_ID ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "복합 서브쿼리 DML 종합 접근 순서",
        "body": "복합 서브쿼리 DML 종합 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `AVG(RATING) <= 2.5` 입니다.",
        "codeExample": "AVG(RATING) <= 2.5"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `AVG(RATING) <= 2.5` 를 적용해 보세요.",
        "codeExample": "AVG(RATING) <= 2.5"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "UPDATE GUILD_ITEM SET PRICE = ROUND(PRICE * 0.8) WHERE ITEM_ID IN (SELECT ITEM_ID FROM GUILD_REVIEW GROUP BY ITEM_ID HAVING AVG(RATING) <= 2.5); UPDATE GUILD_ITEM SET STOCK_QTY = STOCK_QTY + 100 WHERE STOCK_QTY < 50;"
      }
    ],
    "sourceRef": "SQL 고급 S4L — 복합 서브쿼리 DML 종합",
    "verified": true,
    "baseXp": 140,
    "baseCoins": 140,
    "variant": {
      "titleSuffix": "변형: VIP 구매 회원 급여 300G 보너스 지급",
      "story": "[보스] 저평점 상품 20% 할인 + 저재고 보충 일괄 DML의 심화 변형 쿼리입니다.",
      "goal": "변형: VIP 구매 회원 급여 300G 보너스 지급 조건에 맞는 SQL을 작성하세요. (기대 결과: 8행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 8행 · 첫 행 예시: ('M001', 4200)",
      "starterCode": "-- 변형 DML 문을 직접 작성해 보세요\nUPDATE ___;\n",
      "solutionCode": "UPDATE GUILD_MEMBER SET GOLD_SALARY = GOLD_SALARY + 300 WHERE MEMBER_ID IN (SELECT MEMBER_ID FROM GUILD_ORDER GROUP BY MEMBER_ID HAVING SUM(ORDER_PRICE) >= 1000);",
      "grading": {
        "mode": "sql_dml",
        "expectedSql": "UPDATE GUILD_MEMBER SET GOLD_SALARY = GOLD_SALARY + 300 WHERE MEMBER_ID IN (SELECT MEMBER_ID FROM GUILD_ORDER GROUP BY MEMBER_ID HAVING SUM(ORDER_PRICE) >= 1000);",
        "verifySql": "SELECT MEMBER_ID, GOLD_SALARY FROM GUILD_MEMBER ORDER BY MEMBER_ID ASC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "gargoyle_data",
      "name": "SQL S4L 심연 보스",
      "title": "SQL S4L 구간 보스",
      "maxHp": 220,
      "introLine": "복합 서브쿼리 DML 종합 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  },
  {
    "id": "S4-61",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-boss",
    "sectionTitle": "경영진 종합 대시보드 & 고급 최종 보스",
    "orderInStage": 61,
    "type": "write",
    "bossTier": "none",
    "title": "월별 매출 성장률(%) 대시보드 (CTE + LAG)",
    "conceptTag": "MoM 성장률(%)",
    "story": "월별(YM) 매출과 전월 대비 성장률(첫 달은 0.0)을 소수 1자리 퍼센트로 계산하세요.",
    "goal": "월별(YM) 매출과 전월 대비 성장률(첫 달은 0.0)을 소수 1자리 퍼센트로 계산하세요. (기대 결과: 3행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 3행 · 첫 행 예시: ('202601', 970, 0.0)",
    "starterCode": "WITH M AS (SELECT SUBSTR(ORDER_DATE,1,6) AS YM, SUM(ORDER_PRICE) AS S FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)),\nL AS (SELECT YM, S, LAG(S) OVER (ORDER BY YM) AS PREV FROM M)\nSELECT YM, S, CASE WHEN PREV IS NULL THEN 0.0 ELSE ROUND(100.0 * (___) / PREV, 1) END AS GROWTH_PCT\n  FROM L ORDER BY YM ASC;\n",
    "solutionCode": "WITH M AS (SELECT SUBSTR(ORDER_DATE,1,6) AS YM, SUM(ORDER_PRICE) AS S FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)), L AS (SELECT YM, S, LAG(S) OVER (ORDER BY YM) AS PREV FROM M) SELECT YM, S, CASE WHEN PREV IS NULL THEN 0.0 ELSE ROUND(100.0 * (S - PREV) / PREV, 1) END AS GROWTH_PCT FROM L ORDER BY YM ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH M AS (SELECT SUBSTR(ORDER_DATE,1,6) AS YM, SUM(ORDER_PRICE) AS S FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)), L AS (SELECT YM, S, LAG(S) OVER (ORDER BY YM) AS PREV FROM M) SELECT YM, S, CASE WHEN PREV IS NULL THEN 0.0 ELSE ROUND(100.0 * (S - PREV) / PREV, 1) END AS GROWTH_PCT FROM L ORDER BY YM ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "MoM 성장률(%) 접근 순서",
        "body": "MoM 성장률(%) 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `S - PREV` 입니다.",
        "codeExample": "S - PREV"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `S - PREV` 를 적용해 보세요.",
        "codeExample": "S - PREV"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH M AS (SELECT SUBSTR(ORDER_DATE,1,6) AS YM, SUM(ORDER_PRICE) AS S FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)), L AS (SELECT YM, S, LAG(S) OVER (ORDER BY YM) AS PREV FROM M) SELECT YM, S, CASE WHEN PREV IS NULL THEN 0.0 ELSE ROUND(100.0 * (S - PREV) / PREV, 1) END AS GROWTH_PCT FROM L ORDER BY YM ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4M — MoM 성장률(%)",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 월별 누적 주문 건수",
      "story": "월별 매출 성장률(%) 대시보드 (CTE + LAG)의 심화 변형 쿼리입니다.",
      "goal": "변형: 월별 누적 주문 건수 조건에 맞는 SQL을 작성하세요. (기대 결과: 3행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 3행 · 첫 행 예시: ('202601', 2, 2)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH M AS (SELECT SUBSTR(ORDER_DATE,1,6) AS YM, COUNT(*) AS C FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)) SELECT YM, C, SUM(C) OVER (ORDER BY YM) AS CUM_C FROM M ORDER BY YM ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH M AS (SELECT SUBSTR(ORDER_DATE,1,6) AS YM, COUNT(*) AS C FROM GUILD_ORDER GROUP BY SUBSTR(ORDER_DATE,1,6)) SELECT YM, C, SUM(C) OVER (ORDER BY YM) AS CUM_C FROM M ORDER BY YM ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-62",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-boss",
    "sectionTitle": "경영진 종합 대시보드 & 고급 최종 보스",
    "orderInStage": 62,
    "type": "write",
    "bossTier": "none",
    "title": "부서별 인건비 대비 구매 매출 비율(%)",
    "conceptTag": "다중 CTE · ROI 분석",
    "story": "부서별 총 급여(인건비)와 소속 모험가의 총 주문 매출을 비교해 매출/급여 비율(%)을 구하세요.",
    "goal": "부서별 총 급여(인건비)와 소속 모험가의 총 주문 매출을 비교해 매출/급여 비율(%)을 구하세요. (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('데이터실', 8400, 1330, 15.8)",
    "starterCode": "WITH PAY AS (SELECT DEPT_ID, SUM(GOLD_SALARY) AS SAL FROM GUILD_MEMBER GROUP BY DEPT_ID),\nORD AS (SELECT M.DEPT_ID, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_MEMBER M INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY M.DEPT_ID)\nSELECT D.DEPT_NAME, P.SAL, NVL(O.SALES,0) AS SALES\n     , ROUND(100.0 * NVL(O.SALES,0) / ___, 1) AS RATIO_PCT\n  FROM GUILD_DEPT D INNER JOIN PAY P ON D.DEPT_ID=P.DEPT_ID LEFT OUTER JOIN ORD O ON D.DEPT_ID=O.DEPT_ID\n ORDER BY RATIO_PCT DESC;\n",
    "solutionCode": "WITH PAY AS (SELECT DEPT_ID, SUM(GOLD_SALARY) AS SAL FROM GUILD_MEMBER GROUP BY DEPT_ID), ORD AS (SELECT M.DEPT_ID, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_MEMBER M INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY M.DEPT_ID) SELECT D.DEPT_NAME, P.SAL, NVL(O.SALES,0) AS SALES, ROUND(100.0 * NVL(O.SALES,0) / P.SAL, 1) AS RATIO_PCT FROM GUILD_DEPT D INNER JOIN PAY P ON D.DEPT_ID=P.DEPT_ID LEFT OUTER JOIN ORD O ON D.DEPT_ID=O.DEPT_ID ORDER BY RATIO_PCT DESC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH PAY AS (SELECT DEPT_ID, SUM(GOLD_SALARY) AS SAL FROM GUILD_MEMBER GROUP BY DEPT_ID), ORD AS (SELECT M.DEPT_ID, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_MEMBER M INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY M.DEPT_ID) SELECT D.DEPT_NAME, P.SAL, NVL(O.SALES,0) AS SALES, ROUND(100.0 * NVL(O.SALES,0) / P.SAL, 1) AS RATIO_PCT FROM GUILD_DEPT D INNER JOIN PAY P ON D.DEPT_ID=P.DEPT_ID LEFT OUTER JOIN ORD O ON D.DEPT_ID=O.DEPT_ID ORDER BY RATIO_PCT DESC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "다중 CTE · ROI 분석 접근 순서",
        "body": "다중 CTE · ROI 분석 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `P.SAL` 입니다.",
        "codeExample": "P.SAL"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `P.SAL` 를 적용해 보세요.",
        "codeExample": "P.SAL"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH PAY AS (SELECT DEPT_ID, SUM(GOLD_SALARY) AS SAL FROM GUILD_MEMBER GROUP BY DEPT_ID), ORD AS (SELECT M.DEPT_ID, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_MEMBER M INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY M.DEPT_ID) SELECT D.DEPT_NAME, P.SAL, NVL(O.SALES,0) AS SALES, ROUND(100.0 * NVL(O.SALES,0) / P.SAL, 1) AS RATIO_PCT FROM GUILD_DEPT D INNER JOIN PAY P ON D.DEPT_ID=P.DEPT_ID LEFT OUTER JOIN ORD O ON D.DEPT_ID=O.DEPT_ID ORDER BY RATIO_PCT DESC;"
      }
    ],
    "sourceRef": "SQL 고급 S4M — 다중 CTE · ROI 분석",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 부서별 구매 참여율(%)",
      "story": "부서별 인건비 대비 구매 매출 비율(%)의 심화 변형 쿼리입니다.",
      "goal": "변형: 부서별 구매 참여율(%) 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('도서관', 100.0)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH ORD AS (SELECT M.DEPT_ID, COUNT(DISTINCT O.MEMBER_ID) AS BUYERS FROM GUILD_MEMBER M INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY M.DEPT_ID), EMP AS (SELECT DEPT_ID, COUNT(*) AS TOT FROM GUILD_MEMBER GROUP BY DEPT_ID) SELECT D.DEPT_NAME, ROUND(100.0 * NVL(O.BUYERS,0) / E.TOT, 1) AS BUYER_RATE FROM GUILD_DEPT D INNER JOIN EMP E ON D.DEPT_ID=E.DEPT_ID LEFT OUTER JOIN ORD O ON D.DEPT_ID=O.DEPT_ID ORDER BY BUYER_RATE DESC, D.DEPT_NAME ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH ORD AS (SELECT M.DEPT_ID, COUNT(DISTINCT O.MEMBER_ID) AS BUYERS FROM GUILD_MEMBER M INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY M.DEPT_ID), EMP AS (SELECT DEPT_ID, COUNT(*) AS TOT FROM GUILD_MEMBER GROUP BY DEPT_ID) SELECT D.DEPT_NAME, ROUND(100.0 * NVL(O.BUYERS,0) / E.TOT, 1) AS BUYER_RATE FROM GUILD_DEPT D INNER JOIN EMP E ON D.DEPT_ID=E.DEPT_ID LEFT OUTER JOIN ORD O ON D.DEPT_ID=O.DEPT_ID ORDER BY BUYER_RATE DESC, D.DEPT_NAME ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-63",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-boss",
    "sectionTitle": "경영진 종합 대시보드 & 고급 최종 보스",
    "orderInStage": 63,
    "type": "write",
    "bossTier": "none",
    "title": "고객별 최애(최다 지출) 카테고리 찾기",
    "conceptTag": "다중 JOIN + ROW_NUMBER",
    "story": "주문을 남긴 각 회원이 가장 많은 금액을 지출한 대표 카테고리를 1개씩 뽑으세요.",
    "goal": "주문을 남긴 각 회원이 가장 많은 금액을 지출한 대표 카테고리를 1개씩 뽑으세요. (기대 결과: 5행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 5행 · 첫 행 예시: ('레오', 'WEAPON', 1200)",
    "starterCode": "WITH MC AS (\n  SELECT M.MEMBER_NAME, I.CATEGORY, SUM(O.ORDER_PRICE) AS AMT\n       , ROW_NUMBER() OVER (PARTITION BY M.MEMBER_NAME ORDER BY SUM(O.ORDER_PRICE) DESC, I.CATEGORY ASC) AS RN\n    FROM GUILD_ORDER O INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID=M.MEMBER_ID INNER JOIN GUILD_ITEM I ON O.ITEM_ID=I.ITEM_ID\n   GROUP BY M.MEMBER_NAME, I.CATEGORY\n)\nSELECT MEMBER_NAME, CATEGORY, AMT FROM MC WHERE ___ ORDER BY AMT DESC, MEMBER_NAME ASC;\n",
    "solutionCode": "WITH MC AS (SELECT M.MEMBER_NAME, I.CATEGORY, SUM(O.ORDER_PRICE) AS AMT, ROW_NUMBER() OVER (PARTITION BY M.MEMBER_NAME ORDER BY SUM(O.ORDER_PRICE) DESC, I.CATEGORY ASC) AS RN FROM GUILD_ORDER O INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID=M.MEMBER_ID INNER JOIN GUILD_ITEM I ON O.ITEM_ID=I.ITEM_ID GROUP BY M.MEMBER_NAME, I.CATEGORY) SELECT MEMBER_NAME, CATEGORY, AMT FROM MC WHERE RN = 1 ORDER BY AMT DESC, MEMBER_NAME ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH MC AS (SELECT M.MEMBER_NAME, I.CATEGORY, SUM(O.ORDER_PRICE) AS AMT, ROW_NUMBER() OVER (PARTITION BY M.MEMBER_NAME ORDER BY SUM(O.ORDER_PRICE) DESC, I.CATEGORY ASC) AS RN FROM GUILD_ORDER O INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID=M.MEMBER_ID INNER JOIN GUILD_ITEM I ON O.ITEM_ID=I.ITEM_ID GROUP BY M.MEMBER_NAME, I.CATEGORY) SELECT MEMBER_NAME, CATEGORY, AMT FROM MC WHERE RN = 1 ORDER BY AMT DESC, MEMBER_NAME ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "다중 JOIN + ROW_NUMBER 접근 순서",
        "body": "다중 JOIN + ROW_NUMBER 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `RN = 1` 입니다.",
        "codeExample": "RN = 1"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `RN = 1` 를 적용해 보세요.",
        "codeExample": "RN = 1"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH MC AS (SELECT M.MEMBER_NAME, I.CATEGORY, SUM(O.ORDER_PRICE) AS AMT, ROW_NUMBER() OVER (PARTITION BY M.MEMBER_NAME ORDER BY SUM(O.ORDER_PRICE) DESC, I.CATEGORY ASC) AS RN FROM GUILD_ORDER O INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID=M.MEMBER_ID INNER JOIN GUILD_ITEM I ON O.ITEM_ID=I.ITEM_ID GROUP BY M.MEMBER_NAME, I.CATEGORY) SELECT MEMBER_NAME, CATEGORY, AMT FROM MC WHERE RN = 1 ORDER BY AMT DESC, MEMBER_NAME ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4M — 다중 JOIN + ROW_NUMBER",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 부서별 주력 구매 채널 1위",
      "story": "고객별 최애(최다 지출) 카테고리 찾기의 심화 변형 쿼리입니다.",
      "goal": "변형: 부서별 주력 구매 채널 1위 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('데이터실', 'SHOP', 850)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH DC AS (SELECT D.DEPT_NAME, O.CHANNEL, SUM(O.ORDER_PRICE) AS AMT, ROW_NUMBER() OVER (PARTITION BY D.DEPT_NAME ORDER BY SUM(O.ORDER_PRICE) DESC) AS RN FROM GUILD_ORDER O INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID=M.MEMBER_ID INNER JOIN GUILD_DEPT D ON M.DEPT_ID=D.DEPT_ID GROUP BY D.DEPT_NAME, O.CHANNEL) SELECT DEPT_NAME, CHANNEL, AMT FROM DC WHERE RN = 1 ORDER BY DEPT_NAME ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH DC AS (SELECT D.DEPT_NAME, O.CHANNEL, SUM(O.ORDER_PRICE) AS AMT, ROW_NUMBER() OVER (PARTITION BY D.DEPT_NAME ORDER BY SUM(O.ORDER_PRICE) DESC) AS RN FROM GUILD_ORDER O INNER JOIN GUILD_MEMBER M ON O.MEMBER_ID=M.MEMBER_ID INNER JOIN GUILD_DEPT D ON M.DEPT_ID=D.DEPT_ID GROUP BY D.DEPT_NAME, O.CHANNEL) SELECT DEPT_NAME, CHANNEL, AMT FROM DC WHERE RN = 1 ORDER BY DEPT_NAME ASC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-64",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-boss",
    "sectionTitle": "경영진 종합 대시보드 & 고급 최종 보스",
    "orderInStage": 64,
    "type": "write",
    "bossTier": "none",
    "title": "재고 회전 잠재력 분석 (판매액 / 재고가치)",
    "conceptTag": "상품 효율성 KPI",
    "story": "각 상품의 현재 재고 가치(PRICE * STOCK_QTY) 대비 누적 판매액 비율(%)을 계산하세요.",
    "goal": "각 상품의 현재 재고 가치(PRICE * STOCK_QTY) 대비 누적 판매액 비율(%)을 계산하세요. (기대 결과: 6행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 6행 · 첫 행 예시: ('고대 마법서', 38250, 1700, 4.4)",
    "starterCode": "WITH S AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID)\nSELECT I.ITEM_NAME, I.PRICE * I.STOCK_QTY AS STK_VAL, NVL(S.SALES, 0) AS SALES\n     , ROUND(100.0 * NVL(S.SALES, 0) / (___), 1) AS TURN_PCT\n  FROM GUILD_ITEM I LEFT OUTER JOIN S ON I.ITEM_ID = S.ITEM_ID\n ORDER BY TURN_PCT DESC, I.ITEM_NAME ASC;\n",
    "solutionCode": "WITH S AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID) SELECT I.ITEM_NAME, I.PRICE * I.STOCK_QTY AS STK_VAL, NVL(S.SALES, 0) AS SALES, ROUND(100.0 * NVL(S.SALES, 0) / (I.PRICE * I.STOCK_QTY), 1) AS TURN_PCT FROM GUILD_ITEM I LEFT OUTER JOIN S ON I.ITEM_ID = S.ITEM_ID ORDER BY TURN_PCT DESC, I.ITEM_NAME ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH S AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID) SELECT I.ITEM_NAME, I.PRICE * I.STOCK_QTY AS STK_VAL, NVL(S.SALES, 0) AS SALES, ROUND(100.0 * NVL(S.SALES, 0) / (I.PRICE * I.STOCK_QTY), 1) AS TURN_PCT FROM GUILD_ITEM I LEFT OUTER JOIN S ON I.ITEM_ID = S.ITEM_ID ORDER BY TURN_PCT DESC, I.ITEM_NAME ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "상품 효율성 KPI 접근 순서",
        "body": "상품 효율성 KPI 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `I.PRICE * I.STOCK_QTY` 입니다.",
        "codeExample": "I.PRICE * I.STOCK_QTY"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `I.PRICE * I.STOCK_QTY` 를 적용해 보세요.",
        "codeExample": "I.PRICE * I.STOCK_QTY"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH S AS (SELECT ITEM_ID, SUM(ORDER_PRICE) AS SALES FROM GUILD_ORDER GROUP BY ITEM_ID) SELECT I.ITEM_NAME, I.PRICE * I.STOCK_QTY AS STK_VAL, NVL(S.SALES, 0) AS SALES, ROUND(100.0 * NVL(S.SALES, 0) / (I.PRICE * I.STOCK_QTY), 1) AS TURN_PCT FROM GUILD_ITEM I LEFT OUTER JOIN S ON I.ITEM_ID = S.ITEM_ID ORDER BY TURN_PCT DESC, I.ITEM_NAME ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4M — 상품 효율성 KPI",
    "verified": true,
    "baseXp": 75,
    "baseCoins": 70,
    "variant": {
      "titleSuffix": "변형: 전체 재고 자산 중 상품별 비중(%)",
      "story": "재고 회전 잠재력 분석 (판매액 / 재고가치)의 심화 변형 쿼리입니다.",
      "goal": "변형: 전체 재고 자산 중 상품별 비중(%) 조건에 맞는 SQL을 작성하세요. (기대 결과: 6행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 6행 · 첫 행 예시: ('수습 단검', 300, 220, 26.8)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "SELECT ITEM_NAME, PRICE, STOCK_QTY, ROUND(100.0 * (PRICE * STOCK_QTY) / (SELECT SUM(PRICE * STOCK_QTY) FROM GUILD_ITEM), 1) AS ASSET_PCT FROM GUILD_ITEM ORDER BY ASSET_PCT DESC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "SELECT ITEM_NAME, PRICE, STOCK_QTY, ROUND(100.0 * (PRICE * STOCK_QTY) / (SELECT SUM(PRICE * STOCK_QTY) FROM GUILD_ITEM), 1) AS ASSET_PCT FROM GUILD_ITEM ORDER BY ASSET_PCT DESC;",
        "orderMatters": true
      }
    }
  },
  {
    "id": "S4-65",
    "version": "3.0.0",
    "subject": "sql",
    "stage": 4,
    "sectionId": "sql-4-boss",
    "sectionTitle": "경영진 종합 대시보드 & 고급 최종 보스",
    "orderInStage": 65,
    "type": "boss",
    "bossTier": "stage",
    "title": "[스테이지 4 최종 보스] PyRPG 경영진 360도 KPI 대시보드",
    "conceptTag": "다중 CTE · 윈도우 · 선집계 총결산",
    "story": "부서별 현직 인원, 평균 급여, 누적 매출, 전체 매출 대비 비중(%), 매출 순위를 단 하나의 쿼리로 완성해 SQL 고급을 제패하세요!",
    "goal": "부서별 현직 인원, 평균 급여, 누적 매출, 전체 매출 대비 비중(%), 매출 순위를 단 하나의 쿼리로 완성해 SQL 고급을 제패하세요! (기대 결과: 4행)",
    "providedData": "사용 테이블: GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE (하단 [전체 DB 테이블 구조 보기] 참고)",
    "expectedOutput": "총 4행 · 첫 행 예시: ('데이터실', 1, 4200.0, 1330, 35.3, 1)",
    "starterCode": "WITH E AS (SELECT DEPT_ID, SUM(CASE WHEN RETIRE_YN='N' THEN 1 ELSE 0 END) AS ACT_CNT, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL FROM GUILD_MEMBER GROUP BY DEPT_ID),\nS AS (SELECT M.DEPT_ID, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_MEMBER M INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY M.DEPT_ID),\nBASE AS (SELECT D.DEPT_NAME, E.ACT_CNT, E.AVG_SAL, NVL(S.SALES,0) AS SALES FROM GUILD_DEPT D INNER JOIN E ON D.DEPT_ID=E.DEPT_ID LEFT OUTER JOIN S ON D.DEPT_ID=S.DEPT_ID)\nSELECT DEPT_NAME, ACT_CNT, AVG_SAL, SALES\n     , ROUND(100.0 * SALES / SUM(SALES) OVER (), 1) AS SHARE_PCT\n     , RANK() OVER (ORDER BY ___ DESC) AS RK\n  FROM BASE\n ORDER BY RK ASC, DEPT_NAME ASC;\n",
    "solutionCode": "WITH E AS (SELECT DEPT_ID, SUM(CASE WHEN RETIRE_YN='N' THEN 1 ELSE 0 END) AS ACT_CNT, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL FROM GUILD_MEMBER GROUP BY DEPT_ID), S AS (SELECT M.DEPT_ID, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_MEMBER M INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY M.DEPT_ID), BASE AS (SELECT D.DEPT_NAME, E.ACT_CNT, E.AVG_SAL, NVL(S.SALES,0) AS SALES FROM GUILD_DEPT D INNER JOIN E ON D.DEPT_ID=E.DEPT_ID LEFT OUTER JOIN S ON D.DEPT_ID=S.DEPT_ID) SELECT DEPT_NAME, ACT_CNT, AVG_SAL, SALES, ROUND(100.0 * SALES / SUM(SALES) OVER (), 1) AS SHARE_PCT, RANK() OVER (ORDER BY SALES DESC) AS RK FROM BASE ORDER BY RK ASC, DEPT_NAME ASC;",
    "grading": {
      "mode": "sql_result",
      "expectedSql": "WITH E AS (SELECT DEPT_ID, SUM(CASE WHEN RETIRE_YN='N' THEN 1 ELSE 0 END) AS ACT_CNT, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL FROM GUILD_MEMBER GROUP BY DEPT_ID), S AS (SELECT M.DEPT_ID, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_MEMBER M INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY M.DEPT_ID), BASE AS (SELECT D.DEPT_NAME, E.ACT_CNT, E.AVG_SAL, NVL(S.SALES,0) AS SALES FROM GUILD_DEPT D INNER JOIN E ON D.DEPT_ID=E.DEPT_ID LEFT OUTER JOIN S ON D.DEPT_ID=S.DEPT_ID) SELECT DEPT_NAME, ACT_CNT, AVG_SAL, SALES, ROUND(100.0 * SALES / SUM(SALES) OVER (), 1) AS SHARE_PCT, RANK() OVER (ORDER BY SALES DESC) AS RK FROM BASE ORDER BY RK ASC, DEPT_NAME ASC;",
      "orderMatters": true
    },
    "hints": [
      {
        "level": 1,
        "label": "1단계 · 쿼리 설계",
        "title": "다중 CTE · 윈도우 · 선집계 총결산 접근 순서",
        "body": "다중 CTE · 윈도우 · 선집계 총결산 문법을 활용해 단계별로 결과를 구성하세요."
      },
      {
        "level": 2,
        "label": "2단계 · 핵심 문법",
        "title": "핵심 SQL 구문",
        "body": "핵심 표현식은 `SALES` 입니다.",
        "codeExample": "SALES"
      },
      {
        "level": 3,
        "label": "3단계 · 빈칸 힌트",
        "title": "빈칸 채우기",
        "body": "빈칸(___) 자리에 `SALES` 를 적용해 보세요.",
        "codeExample": "SALES"
      },
      {
        "level": 4,
        "label": "4단계 · 전체 풀이",
        "title": "정답 SQL",
        "body": "전체 정답 쿼리입니다.",
        "codeExample": "WITH E AS (SELECT DEPT_ID, SUM(CASE WHEN RETIRE_YN='N' THEN 1 ELSE 0 END) AS ACT_CNT, ROUND(AVG(GOLD_SALARY)) AS AVG_SAL FROM GUILD_MEMBER GROUP BY DEPT_ID), S AS (SELECT M.DEPT_ID, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_MEMBER M INNER JOIN GUILD_ORDER O ON M.MEMBER_ID=O.MEMBER_ID GROUP BY M.DEPT_ID), BASE AS (SELECT D.DEPT_NAME, E.ACT_CNT, E.AVG_SAL, NVL(S.SALES,0) AS SALES FROM GUILD_DEPT D INNER JOIN E ON D.DEPT_ID=E.DEPT_ID LEFT OUTER JOIN S ON D.DEPT_ID=S.DEPT_ID) SELECT DEPT_NAME, ACT_CNT, AVG_SAL, SALES, ROUND(100.0 * SALES / SUM(SALES) OVER (), 1) AS SHARE_PCT, RANK() OVER (ORDER BY SALES DESC) AS RK FROM BASE ORDER BY RK ASC, DEPT_NAME ASC;"
      }
    ],
    "sourceRef": "SQL 고급 S4M — 다중 CTE · 윈도우 · 선집계 총결산",
    "verified": true,
    "baseXp": 250,
    "baseCoins": 250,
    "variant": {
      "titleSuffix": "변형: 카테고리별 매출 비중 및 순위 대시보드",
      "story": "[스테이지 4 최종 보스] PyRPG 경영진 360도 KPI 대시보드의 심화 변형 쿼리입니다.",
      "goal": "변형: 카테고리별 매출 비중 및 순위 대시보드 조건에 맞는 SQL을 작성하세요. (기대 결과: 4행)",
      "providedData": "공용 6개 테이블 (GUILD_DEPT, GUILD_MEMBER, GUILD_ITEM, GUILD_ORDER, GUILD_REVIEW, ACADEMY_SCORE)",
      "expectedOutput": "총 4행 · 첫 행 예시: ('BOOK', 1700, 45.1, 1)",
      "starterCode": "-- 변형 문제: SQL을 직접 작성해 보세요\nSELECT ___\n  FROM ___;\n",
      "solutionCode": "WITH S AS (SELECT I.CATEGORY, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID=I.ITEM_ID GROUP BY I.CATEGORY) SELECT CATEGORY, SALES, ROUND(100.0 * SALES / SUM(SALES) OVER (), 1) AS PCT, RANK() OVER (ORDER BY SALES DESC) AS RK FROM S ORDER BY RK ASC;",
      "grading": {
        "mode": "sql_result",
        "expectedSql": "WITH S AS (SELECT I.CATEGORY, SUM(O.ORDER_PRICE) AS SALES FROM GUILD_ORDER O INNER JOIN GUILD_ITEM I ON O.ITEM_ID=I.ITEM_ID GROUP BY I.CATEGORY) SELECT CATEGORY, SALES, ROUND(100.0 * SALES / SUM(SALES) OVER (), 1) AS PCT, RANK() OVER (ORDER BY SALES DESC) AS RK FROM S ORDER BY RK ASC;",
        "orderMatters": true
      }
    },
    "boss": {
      "id": "dragon_guild",
      "name": "SQL 고급 고대룡 레비아탄",
      "title": "SQL 4스테이지 최종 보스",
      "maxHp": 350,
      "introLine": "다중 CTE · 윈도우 · 선집계 총결산 고급 분석 쿼리로 나를 돌파해 보아라!",
      "defeatLine": "완벽한 고급 SQL 실력이다!",
      "dropItemIds": []
    }
  }
];
