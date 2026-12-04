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

// ───────── 아직 연동 안 함: 로그아웃 API 담당자(현아)가 채우는 부분 ─────────
//
// 1) Swagger 에서 "로그아웃" API 를 찾아 메서드(GET/POST/DELETE ...)와 주소(URL)를 확인하세요.
//    (Swagger: https://pungsaeng.duckdns.org/swagger-ui/index.html → Auth 항목)
//
// 2) 아래 주석을 풀고 ____ 두 군데를 채우세요.
//    - 첫 번째 ____ : 메서드 이름을 소문자로 (예: get, post, delete)
//    - 두 번째 ____ : 주소 (예: "/api/v1/auth/...")
//    힌트: 바로 위의 login 함수가 같은 모양이에요. 로그아웃은 보낼 값(body)이 없고, 돌려받을 값도 쓰지 않아요.
//
// export const logout = async () => {
//   await api.____("____");
// };
//
// 3) 그 다음 src/components/Header.jsx 의 handleLogout 안에 있는 "로그아웃 API 연결" 주석을 따라가세요.
