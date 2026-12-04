// ─────────────────────────────────────────────────────────────────────────────
// [가현] 처방전 페이지 + 처방 결과 조회 API 연결
//
// 이 페이지에 들어오는 길은 두 가지예요.
//   1) 타로 카드 선택 -> "처방전 보러 가기"
//      : 타로 페이지가 방금 만든 처방전을 location.state 에 담아서 넘겨줘요. -> 서버에 다시 물어볼 필요 없음
//   2) 마이페이지 "상세보기" 클릭, 주소창에 /prescription/12 직접 입력, 새로고침
//      : 넘겨받은 처방전이 없어요. -> 주소의 번호(12)로 서버에 "12번 처방전 줘" 라고 요청해서 받아 와요.
//
// 서버 요청 함수(getPrescription)는 src/api/prescriptions.js 에 있어요.
//   GET /api/v1/prescriptions/{prescriptionId}  ->  응답의 data 칸에 처방전 내용이 들어 있음
// ─────────────────────────────────────────────────────────────────────────────

// [import] 다른 파일에 있는 함수/컴포넌트를 이 파일에서 쓰겠다고 가져오는 줄
//   "../../" 는 폴더 두 칸 위로 올라간다는 뜻 (pages/Prescription/ -> pages/ -> src/)
import { useEffect, useRef, useState } from "react"; // useState: 화면이 기억하는 값, useEffect: 화면이 열릴 때 실행할 코드, useRef: 화면 요소를 가리키는 손잡이
import { toPng } from "html-to-image"; // 화면 요소를 PNG 이미지로 바꿔 주는 라이브러리 (처방전 저장)
import { useLocation, useNavigate, useParams } from "react-router-dom"; // 주소/페이지 이동 관련 도구
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Prescription_Intro from "./Prescription_Intro"; // "./" 는 같은 폴더
import Prescription_Card from "./Prescription_Card";
import Prescription_Summary from "./Prescription_Summary";
import Prescription_Plan from "./Prescription_Plan";
import Prescription_Toolbar from "./Prescription_Toolbar";
import { toViewModel } from "./prescriptionMapper"; // 서버 응답을 화면에서 쓰기 좋은 모양으로 바꿔 주는 함수
import { getUserId } from "../../utils/auth"; // 로그인한 아이디
import { getErrorMessage } from "../../api/client"; // 에러가 났을 때 보여줄 문구를 뽑아 주는 함수
import { getPrescription } from "../../api/prescriptions"; // [가현] 처방전 1개를 서버에서 불러오는 함수

// 처방전을 보여줄 수 없을 때(불러오는 중 / 실패 / 처방전 없음) 나오는 안내 화면
// message: 화면에 보여줄 문구, onCheck: "고민 진단하러 가기" 버튼을 눌렀을 때 실행할 함수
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
  const navigate = useNavigate(); // 다른 페이지로 이동할 때 쓰는 함수 (예: navigate("/mypage"))
  const location = useLocation(); // 지금 주소 정보. 이전 페이지가 넘겨준 값은 location.state 에 들어 있음
  const userId = getUserId() || "게스트"; // 로그인 아이디가 없으면 "게스트"

  // [useParams] 주소에서 번호를 꺼낸다. /prescription/12 로 들어오면 prescriptionId 는 "12"
  //   (App.jsx 에서 경로를 "/prescription/:prescriptionId" 로 정해 둬서 이 이름으로 꺼낼 수 있음)
  const { prescriptionId } = useParams();

  // [useState] 화면이 기억하는 값. 앞은 값, 뒤의 set... 은 값을 바꾸는 함수.
  //   set... 으로 값을 바꾸면 화면이 자동으로 다시 그려진다.
  const [fetched, setFetched] = useState(null); // 서버에서 불러온 처방전 (처음엔 없음 = null)
  const [loading, setLoading] = useState(false); // 지금 불러오는 중인지 (true/false)
  const [loadError, setLoadError] = useState(""); // 불러오기에 실패했을 때 보여줄 문구

  // [useEffect] 화면이 열릴 때 실행되는 코드. 여기서 서버에 처방전을 요청한다.
  //   맨 끝 [prescriptionId, location.state] 는 "이 값이 바뀌면 다시 실행해" 라는 뜻
  //   (예: 상세보기로 다른 처방전 번호로 들어오면 다시 불러옴)
  useEffect(() => {
    // 이미 넘겨받은 처방전이 있거나, 주소에 번호가 없으면 서버에 물어볼 필요가 없으니 여기서 끝
    if (location.state?.prescription || !prescriptionId) return;

    setLoading(true); // "불러오는 중" 켜기 -> 화면에 "처방전을 불러오는 중이에요..." 가 보임

    getPrescription(prescriptionId) // 서버에 "이 번호의 처방전 줘" 요청 (답이 올 때까지 시간이 걸림)
      .then((data) => setFetched(data)) // 성공: 받은 처방전을 fetched 에 저장 -> 화면에 처방전이 그려짐
      .catch((e) => setLoadError(getErrorMessage(e, "처방전을 불러오지 못했어요."))) // 실패: 에러 문구 저장
      .finally(() => setLoading(false)); // 성공이든 실패든 마지막에 "불러오는 중" 끄기
  }, [prescriptionId, location.state]);

  // 보여줄 처방전 고르기
  //   ?. : 값이 없으면 에러 내지 말고 그냥 비워 둬 (location.state 가 없을 수도 있어서)
  //   ?? : 앞의 값이 없으면 뒤의 값을 써
  //   -> 넘겨받은 처방전이 있으면 그걸, 없으면 서버에서 불러온 처방전(fetched)을 사용
  const source = location.state?.prescription ?? fetched;

  // 처방전이 있으면 화면용 모양으로 바꾸고, 없으면 null (아래에서 안내 화면을 보여줌)
  const data = source ? toViewModel(source) : null;

  // 처방전 저장: 처방전 영역(captureRef)을 PNG 이미지 1장으로 만들어 바로 다운로드한다 (html-to-image 라이브러리)
  //   버튼 영역(className="no-print")은 이미지에서 뺀다
  const captureRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const handleSave = async () => {
    if (!captureRef.current || saving) return;
    setSaving(true);
    try {
      const dataUrl = await toPng(captureRef.current, {
        backgroundColor: "#141029", // 페이지 배경색 (투명하게 저장되지 않게)
        pixelRatio: 2, // 2배 해상도로 선명하게
        filter: (node) => !node.classList?.contains("no-print"),
      });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `처방전_${data.keyword}.png`; // 저장될 파일 이름
      link.click();
    } catch {
      window.alert("처방전 이미지를 저장하지 못했어요. 다시 시도해 주세요.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "56px", width: "100%", minHeight: "100vh", background: "#141029" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", paddingBottom: "219px" }}>
        {/* 헤더 */}
        <div className="no-print" style={{ width: "100%", maxWidth: "1376px", padding: "20px 40px 0" }}>
          <Header />
        </div>

        {/* 본문 (처방전 저장 시 이 영역이 이미지가 됨) */}
        <div
          ref={captureRef}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "36px",
            width: "100%",
            maxWidth: "1376px",
            padding: "36px 40px",
          }}
        >
          {/* data ? (A) : (B) -> 처방전이 있으면 A(처방전 화면), 없으면 B(안내 화면) */}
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

              <div className="no-print">
                <Prescription_Toolbar
                  saving={saving}
                  onSave={handleSave}
                  onRetry={() => navigate("/check")}
                  onMypage={() => navigate("/mypage")}
                />
              </div>
            </>
          ) : (
            // 안내 문구 고르기: 불러오는 중이면 "불러오는 중", 실패했으면 에러 문구, 둘 다 아니면 "처방전 없음"
            <Prescription_Empty
              message={loading ? "처방전을 불러오는 중이에요..." : loadError || "표시할 처방전이 없어요. 고민 진단부터 시작해 주세요."}
              onCheck={() => navigate("/check")}
            />
          )}
        </div>
      </div>

      <div className="no-print" style={{ width: "100%" }}>
        <Footer />
      </div>
    </div>
  );
}

export default Prescription;
