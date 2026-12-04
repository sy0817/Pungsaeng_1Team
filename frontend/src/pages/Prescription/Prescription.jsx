import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Prescription_Intro from "./Prescription_Intro";
import Prescription_Card from "./Prescription_Card";
import Prescription_Summary from "./Prescription_Summary";
import Prescription_Plan from "./Prescription_Plan";
import Prescription_Toolbar from "./Prescription_Toolbar";
import { toViewModel } from "./prescriptionMapper";
import { getUserId } from "../../utils/auth";
import { getErrorMessage } from "../../api/client";

// ─────────────────────────────────────────────────────────────────────────────
// [가현] 처방 결과 조회 API 연결 - 지우는 코드 없이 빈칸(____)만 채우면 돼요.
//
// 지금은 "타로 카드 선택 -> 처방전 보러 가기" 로 들어왔을 때만 보여줘요. (그때 받은 처방전을 location.state 로 넘겨 받음)
// 주소창에 /prescription/12 처럼 직접 들어오거나 마이페이지 "상세보기"로 들어오면
// state 가 없어서 빈 화면 안내가 나와요. 그때 서버에서 처방전을 불러오도록 만드는 작업이에요.
// (저장할 칸 fetched, 불러오는 중 loading, 에러 문구 loadError 와 화면 표시는 이미 만들어 둠)
//
// 1) src/api/prescriptions.js 의 getPrescription 함수를 먼저 완성한다.
// 2) 이 파일 맨 위에 getPrescription 을 가져오는 import 한 줄을 직접 쓴다.
//    힌트: 바로 위 줄 `import { getErrorMessage } from "../../api/client";` 와 같은 모양, 파일 위치는 "../../api/prescriptions"
// 3) 아래 [처방 결과 조회] 블록의 주석을 풀고 ____ 세 군데를 채운다.
// 4) 확인: 마이페이지 "상세보기" 클릭 또는 처방전 화면에서 새로고침 → 처방전이 그대로 보이면 성공
// ─────────────────────────────────────────────────────────────────────────────

// 처방전을 보여줄 수 없을 때의 안내 화면
function Prescription_Empty({ message, onCheck }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
        padding: "64px 25px",
        borderRadius: "12px",
        border: "1px solid rgba(83, 68, 52, 0.3)",
        background: "#1C1831",
      }}
    >
      <span style={{ fontFamily: '"Liberation Serif"', color: "#E6DEFF", fontSize: "18px", lineHeight: "26px" }}>{message}</span>
      <div
        onClick={onCheck}
        style={{ padding: "10px 24px", borderRadius: "8px", background: "#F59E0B", cursor: "pointer" }}
      >
        <span style={{ fontFamily: '"Liberation Serif"', color: "#613B00", fontSize: "14px", lineHeight: "20px", whiteSpace: "nowrap" }}>
          고민 진단하러 가기
        </span>
      </div>
    </div>
  );
}

function Prescription() {
  const navigate = useNavigate();
  const location = useLocation();
  const userId = getUserId() || "게스트";

  const { prescriptionId } = useParams(); // 주소 /prescription/12 의 12
  const [fetched, setFetched] = useState(null); // 서버에서 불러온 처방전
  const [loading, setLoading] = useState(false); // 불러오는 중인지
  const [loadError, setLoadError] = useState(""); // 불러오기 실패 문구

  // [처방 결과 조회] 주석을 풀고 ____ 를 채우세요
  // useEffect(() => {
  //   if (location.state?.prescription || !prescriptionId) return; // 이미 받아 온 처방전이 있으면 호출 안 함
  //   setLoading(true);
  //   ____(prescriptionId)                   // ① 처방전 1개를 불러오는 함수 이름
  //     .then((data) => ____(data))          // ② 받은 처방전을 fetched 에 저장하는 함수 이름 (위 useState 참고)
  //     .catch((e) => setLoadError(getErrorMessage(e, "처방전을 불러오지 못했어요.")))
  //     .finally(() => ____(false));         // ③ 다 끝났으니 loading 을 끄는 함수 이름
  // }, [prescriptionId, location.state]);

  // 생성 직후 넘어온 처방전이 있으면 그걸, 없으면 서버에서 불러온 처방전을 사용
  const source = location.state?.prescription ?? fetched;

  const data = source ? toViewModel(source) : null;

  const handleSave = () => {
    // TODO: 처방전 이미지(PNG) 저장 기능 연동
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "56px", width: "100%", minHeight: "100vh", background: "#141029" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", paddingBottom: "219px" }}>
        {/* 헤더 */}
        <div style={{ width: "100%", maxWidth: "1376px", padding: "20px 40px 0" }}>
          <Header />
        </div>

        {/* 본문 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "36px",
            width: "100%",
            maxWidth: "1376px",
            padding: "36px 40px",
          }}
        >
          {data ? (
            <>
              <Prescription_Intro userId={userId} keyword={data.keyword} />

              <div style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: "24px", alignItems: "start" }}>
                <div style={{ gridColumn: "1 / span 5" }}>
                  <Prescription_Card card={data.card} />
                </div>
                <div style={{ gridColumn: "6 / span 7", display: "flex", flexDirection: "column", gap: "16px" }}>
                  <Prescription_Summary subject={data.subject} problem={data.problem} core={data.core} />
                  <Prescription_Plan actions={data.actions} />
                </div>
              </div>

              <Prescription_Toolbar
                onSave={handleSave}
                onRetry={() => navigate("/check")}
                onMypage={() => navigate("/mypage")}
              />
            </>
          ) : (
            <Prescription_Empty message={loading ? "처방전을 불러오는 중이에요..." : loadError || "표시할 처방전이 없어요. 고민 진단부터 시작해 주세요."} onCheck={() => navigate("/check")} />
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Prescription;
