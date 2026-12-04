import { api } from "./client";

// ───────── 이미 연동 완료 ─────────

/**
 * 마이페이지 통계
 * -> { periodDays, summary: { totalDiagnosisCount, mostFrequentSubject },
 *      mostNeededCoachingTime, comprehensiveAdvice, symptomStatistics[], tarotCardStatistics[] }
 */
export const getMyStatistics = async () => {
  const res = await api.get("/api/v1/users/me/statistics");
  return res.data.data;
};

/**
 * 과거 처방 목록 (최신순, page 는 0부터)
 * -> { content: [...], page, size, totalElements, totalPages, last }
 */
export const getMyPrescriptions = async ({ page = 0, size = 3 } = {}) => {
  const res = await api.get("/api/v1/users/me/prescriptions", { params: { page, size } });
  return res.data.data;
};

// ───────── 아직 연동 안 함: "내 정보 조회 API" 담당자(다현)가 채우는 부분 ─────────
//
// 1) Swagger 에서 "내 정보 조회" API 를 찾아 메서드와 주소(URL)를 확인하세요.
//    (Swagger: https://pungsaeng.duckdns.org/swagger-ui/index.html → 마이페이지 항목)
//
// 2) 아래 주석을 풀고 ____ 세 군데를 채우세요.
//    - ① 메서드 이름을 소문자로 (예: get, post, delete)
//    - ② 주소 (예: "/api/v1/users/...")
//    - ③ 서버 응답은 { code, message, data, ... } 모양이에요. 내 정보가 들어 있는 칸 이름은?
//    힌트: 바로 위 getMyStatistics 가 거의 같은 모양이에요.
//
// export const getMyInfo = async () => {
//   const res = await api.____("____");   // ①, ②
//   return res.data.____;                 // ③
// };
//
// 3) 그 다음 src/pages/Mypage/Mypage.jsx 의 "내 정보 조회 API 연결" 주석을 따라가세요.
