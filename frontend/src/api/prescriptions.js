import { api } from "./client";

// ───────── 이미 연동 완료 ─────────

/**
 * 처방전 생성 (고민 진단 -> 타로 카드 선택 -> 생성)
 * body: { subject: "MATH", subSubject: "공통수학 1", tarotCardId: "CHALLENGE", symptomIds: [1, 3], primarySymptomId: 1 }
 * 응답: PrescriptionResponse (처방전 페이지에서 쓰는 모든 정보가 들어 있음)
 *   { prescriptionId, prescriptionKeyword, card, diagnosisSummary, actionGuides, createdAt }
 */
export const createPrescription = async (body) => {
  const res = await api.post("/api/v1/prescriptions", body);
  return res.data.data;
};

// 처방전 삭제 (본인 것만 가능)
export const deletePrescription = async (prescriptionId) => {
  await api.delete(`/api/v1/prescriptions/${prescriptionId}`);
};

// 처방 결과 조회 - 처방전 1개 (가현)
// 응답 모양은 처방전 생성과 같은 PrescriptionResponse
export const getPrescription = async (prescriptionId) => {
  const res = await api.get(`/api/v1/prescriptions/${prescriptionId}`);
  return res.data.data;
};
