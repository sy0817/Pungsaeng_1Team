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

// ───────── 아직 연동 안 함: "처방 결과 조회 API" 담당자(가현)가 채우는 부분 ─────────
//
// 1) Swagger 에서 "처방 결과 조회" API 를 찾아 메서드와 주소(URL)를 확인하세요.
//    (Swagger: https://pungsaeng.duckdns.org/swagger-ui/index.html → Prescription 항목)
//
// 2) 아래 주석을 풀고 ____ 세 군데를 채우세요.
//    - ① 메서드 이름을 소문자로 (예: get, post, delete)
//    - ② 주소. 주소 안에 prescriptionId 값을 넣어야 해요.
//         힌트: 바로 위 deletePrescription 처럼 백틱(`)으로 감싸고 ${prescriptionId} 를 쓰면 돼요.
//    - ③ 서버 응답은 { code, message, data, ... } 모양이에요. 처방전 내용이 들어 있는 칸 이름은?
//         힌트: 맨 위 createPrescription 의 return 줄과 같아요.
//
// export const getPrescription = async (prescriptionId) => {
//   const res = await api.____(`____`);   // ①, ②
//   return res.data.____;                  // ③
// };
//
// 3) 그 다음 src/pages/Prescription/Prescription.jsx 의 "처방 결과 조회 API 연결" 주석을 따라가세요.
