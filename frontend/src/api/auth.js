import { api } from "./client";
import { saveSession } from "../utils/auth";

// ───────── 이미 연동 완료 ─────────

// 아이디 중복 확인 -> { available: true | false }
export const checkLoginId = async (loginId) => {
  const res = await api.get("/api/v1/auth/check-id", { params: { loginId } });
  return res.data.data;
};

// 회원가입 -> { userId, loginId }
export const signup = async ({ loginId, password, passwordConfirm }) => {
  const res = await api.post("/api/v1/auth/signup", { loginId, password, passwordConfirm });
  return res.data.data;
};

// 로그인 -> { accessToken, tokenType, expiresIn, loginId, title }
// 성공하면 토큰/아이디/칭호를 저장한다. (Refresh Token 은 서버가 쿠키로 내려줌)
export const login = async ({ loginId, password }) => {
  const res = await api.post("/api/v1/auth/login", { loginId, password });
  saveSession(res.data.data);
  return res.data.data;
};

// 로그아웃 (현아)
// 서버의 Refresh Token 을 지우고 쿠키도 지운다. 쿠키가 없어도 200 으로 응답함
export const logout = async () => {
  await api.post("/api/v1/auth/logout");
};
