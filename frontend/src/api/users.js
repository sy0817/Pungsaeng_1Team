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

/**
 * 내 정보 조회 (다현)
 * -> { userId, loginId, totalDiagnosisCount, title, createdAt }
 */
export const getMyInfo = async () => {
  const res = await api.get("/api/v1/users/me");
  return res.data.data;
};
