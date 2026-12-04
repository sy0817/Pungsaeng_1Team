// 서버가 실천 지침(actionGuides)을 하나도 주지 않을 때 대신 보여줄 기본 지침
// - 백엔드 tarot_action_master 테이블에 아직 데이터가 없어서 임시로 프론트에서 채운다
// - 키는 서버 응답 diagnosisSummary.symptoms 의 고민 키워드 (백엔드 data.sql 의 symptom.keyword_suffix 와 같아야 함)
// - 서버에 지침 데이터가 들어오면 서버 지침이 우선으로 나오고 이 파일은 쓰이지 않는다
export const FALLBACK_GUIDES = {
  "개념 부족": [
    { title: "교과서 개념 1개를 백지에 설명하듯 써 보기", tag: "백지 복습", description: "오늘 배운 개념 하나를 골라 책을 덮고 정의와 예시를 백지에 써 본 뒤, 틀리거나 빠진 부분만 다시 확인합니다." },
    { title: "기본 예제 3문항을 풀이 과정까지 다시 풀기", tag: "기본기", description: "심화 문제는 잠시 미루고 교과서 대표 예제 3문항을 풀이 과정을 생략하지 않고 처음부터 끝까지 풀어 봅니다." },
    { title: "모르는 용어 5개를 단어장에 정리하기", tag: "용어 정리", description: "개념 설명에서 막히는 용어를 5개만 골라 뜻과 예시를 한 줄씩 적어 두고, 쉬는 시간에 한 번씩 읽어 봅니다." },
  ],
  "문제 풀이 막힘": [
    { title: "틀린 문제 3개를 유형별로 오답 노트에 정리하기", tag: "오답 노트", description: "최근에 틀린 문제 3개를 골라 어디서 막혔는지 한 줄로 적고, 같은 유형 문제를 한 문제씩 더 풀어 봅니다." },
    { title: "막힌 문제는 10분만 고민하고 풀이 확인하기", tag: "10분 규칙", description: "한 문제를 오래 붙잡지 말고 10분이 지나면 해설을 보고, 해설을 덮은 뒤 혼자 다시 풀어 봅니다." },
    { title: "풀이 과정을 말로 설명해 보기", tag: "메타인지", description: "푼 문제 중 하나를 골라 친구에게 설명하듯 소리 내어 풀이를 말해 보면 이해가 부족한 부분을 찾을 수 있습니다." },
  ],
  "집중력 저하": [
    { title: "25분 집중 + 5분 휴식 타이머 켜기", tag: "25분 집중", description: "타이머를 25분으로 맞추고 한 과목만 공부한 뒤 5분 쉬는 것을 2번 반복해 봅니다." },
    { title: "책상 위에 교재 1권과 필기구만 남기기", tag: "환경 정리", description: "공부를 시작하기 전에 지금 공부할 교재와 노트, 펜만 남기고 나머지 물건은 모두 치웁니다." },
    { title: "공부 시작 전 물 한 잔 마시고 1분 스트레칭", tag: "컨디션", description: "앉기 전에 물을 마시고 어깨와 목을 1분 동안 풀어 주면 처음 집중하기가 쉬워집니다." },
  ],
  "계획 실천 부족": [
    { title: "오늘 할 일을 3개만 적기", tag: "할 일 3개", description: "하고 싶은 것을 다 적지 말고 오늘 꼭 끝낼 일 3개만 포스트잇에 적어 책상에 붙여 둡니다." },
    { title: "할 일마다 시작 시간을 정해 두기", tag: "시간 정하기", description: "\"수학 문제집 2쪽, 저녁 8시\"처럼 할 일 옆에 시작 시간을 적어 두면 미루는 시간이 줄어듭니다." },
    { title: "잠들기 전 체크리스트 확인하기", tag: "하루 점검", description: "자기 전에 오늘 적은 할 일을 확인해 끝낸 것은 표시하고, 못 한 것은 내일 할 일 맨 위로 옮깁니다." },
  ],
  "스마트폰 과다 사용": [
    { title: "공부할 때 스마트폰을 다른 방에 두기", tag: "거리 두기", description: "공부를 시작할 때 스마트폰을 손이 닿지 않는 곳에 두고, 쉬는 시간에만 확인합니다." },
    { title: "숏폼 앱 알림 끄기", tag: "알림 끄기", description: "자주 보는 숏폼·SNS 앱의 알림을 꺼 두면 공부 중에 손이 가는 횟수가 줄어듭니다." },
    { title: "스마트폰은 공부를 끝낸 뒤 보상으로 쓰기", tag: "보상", description: "할 일을 하나 끝낼 때마다 10분만 스마트폰을 보는 식으로 정해 두고 타이머로 시간을 지킵니다." },
  ],
  "시험 불안": [
    { title: "시험 범위 중 자신 있는 단원부터 복습하기", tag: "자신감", description: "불안할 때는 잘 아는 단원부터 다시 보면서 \"할 수 있다\"는 느낌을 먼저 만든 뒤 어려운 단원으로 넘어갑니다." },
    { title: "실제 시험 시간에 맞춰 모의 풀이 해 보기", tag: "실전 연습", description: "시험과 같은 시간 안에 문제를 풀어 보면 시험장에서 시간이 모자랄까 하는 걱정이 줄어듭니다." },
    { title: "긴장될 때 4초 들이쉬고 6초 내쉬기", tag: "호흡", description: "시험 직전이나 문제가 막힐 때 숨을 4초 들이쉬고 6초 내쉬기를 3번 반복하면 마음이 가라앉습니다." },
  ],
};

const MAX_GUIDES = 3;

// 고민 키워드 목록(첫 번째가 대표 고민)으로 기본 지침 최대 3개를 고른다
// 대표 고민에서 2개, 두 번째 고민에서 1개 (고민이 1개면 대표 고민에서 3개) - 백엔드 지침 선택 방식과 같음
export const pickFallbackGuides = (symptoms = []) => {
  const [primary, secondary] = symptoms.map((keyword) => FALLBACK_GUIDES[keyword] ?? []);
  if (!primary) return [];
  const fromSecondary = secondary?.length ? secondary.slice(0, 1) : [];
  const fromPrimary = primary.slice(0, MAX_GUIDES - fromSecondary.length);
  return [...fromPrimary, ...fromSecondary].map((guide, index) => ({ actionId: `fallback-${index}`, ...guide }));
};
