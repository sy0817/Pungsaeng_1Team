import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Mypage_Profile from "./Mypage_Profile";
import Mypage_Troubles from "./Mypage_Troubles";
import Mypage_Arcana from "./Mypage_Arcana";
import Mypage_History from "./Mypage_History";
import { toProfile, toStats, toTroubles, toArcana, toHistory } from "./mypageMapper";
import { getMyStatistics, getMyPrescriptions } from "../../api/users";
import { deletePrescription } from "../../api/prescriptions";
import { getErrorMessage } from "../../api/client";
import { getUserId, getUserTitle } from "../../utils/auth";

const PAGE_SIZE = 3; // 과거 처방전은 한 페이지에 3건

const blur = (style) => ({ position: "absolute", borderRadius: "9999px", pointerEvents: "none", ...style });

// ─────────────────────────────────────────────────────────────────────────────
// [다현] 내 정보 조회 API 연결 - 지우는 코드 없이 빈칸(____)만 채우면 돼요.
//
// 프로필 배너의 "○○ 아키타입" 칭호를 서버의 최신 칭호로 보여주는 작업이에요.
// 지금은 로그인할 때 받은 칭호라서, 진단을 더 해서 칭호가 올라가도 다시 로그인하기 전까지 그대로예요.
// (저장할 칸 myInfo 와 화면에 칭호를 넣는 코드는 이미 만들어 둠)
//
// 1) src/api/users.js 의 getMyInfo 함수를 먼저 완성한다.
// 2) 이 파일 맨 위에 getMyInfo 를 가져오는 import 한 줄을 직접 쓴다.
//    힌트: 위쪽 `import { deletePrescription } from "../../api/prescriptions";` 와 같은 모양, 파일 위치는 "../../api/users"
// 3) 아래 [내 정보 조회] 블록의 주석을 풀고 ____ 두 군데를 채운다.
// 4) 확인: 마이페이지 프로필의 칭호가 나오고, F12 → Network 탭에서 me 요청이 200 이면 성공
//    (진단을 5번 하면 "새내기 수험생" → "성실한 탐구자" 로 바로 바뀌어요)
// ─────────────────────────────────────────────────────────────────────────────

function Mypage() {
  const navigate = useNavigate();
  const userId = getUserId() || "게스트";

  const [statistics, setStatistics] = useState(null);
  const [historyPage, setHistoryPage] = useState(null); // PageResponse
  const [lastDiagnosis, setLastDiagnosis] = useState("");
  const [page, setPage] = useState(0); // 0부터 시작
  const [reloadKey, setReloadKey] = useState(0); // 삭제 후 다시 불러올 때 올림
  const [error, setError] = useState("");

  const [myInfo, setMyInfo] = useState(null); // 서버에서 불러온 내 정보

  // [내 정보 조회] 주석을 풀고 ____ 를 채우세요
  // useEffect(() => {
  //   ____()                                 // ① 내 정보를 불러오는 함수 이름
  //     .then((data) => ____(data))          // ② 받은 값을 myInfo 에 저장하는 함수 이름 (위 useState 참고)
  //     .catch(() => {}); // 실패해도 마이페이지의 나머지는 그대로 보여줌
  // }, []);

  // 통계 (삭제하면 다시 불러옴)
  useEffect(() => {
    let cancelled = false;
    getMyStatistics()
      .then((data) => !cancelled && setStatistics(data))
      .catch((e) => !cancelled && setError(getErrorMessage(e, "통계를 불러오지 못했어요.")));
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  // 과거 처방전 (페이지가 바뀌거나 삭제하면 다시 불러옴)
  useEffect(() => {
    let cancelled = false;
    getMyPrescriptions({ page, size: PAGE_SIZE })
      .then((data) => {
        if (cancelled) return;
        setHistoryPage(data);
        // 가장 최근 처방전 날짜는 첫 페이지의 첫 항목
        if (page === 0) setLastDiagnosis(data.content[0]?.createdAt ?? "");
      })
      .catch((e) => !cancelled && setError(getErrorMessage(e, "처방전 목록을 불러오지 못했어요.")));
    return () => {
      cancelled = true;
    };
  }, [page, reloadKey]);

  const handleDelete = async (prescriptionId) => {
    if (!window.confirm("이 처방전을 삭제할까요? 삭제하면 되돌릴 수 없어요.")) return;
    try {
      await deletePrescription(prescriptionId);
      // 현재 페이지의 마지막 한 건을 지웠다면 이전 페이지로 이동
      if (historyPage?.content.length === 1 && page > 0) setPage(page - 1);
      setError("");
      setReloadKey((key) => key + 1);
    } catch (e) {
      setError(getErrorMessage(e, "처방전을 삭제하지 못했어요."));
    }
  };

  const profile = toProfile({
    title: myInfo?.title ?? getUserTitle(), // 내 정보가 있으면 서버의 최신 칭호, 없으면 로그인 때 받은 칭호
    myInfo,
    lastDiagnosis: lastDiagnosis ? lastDiagnosis.slice(0, 10).replaceAll("-", ".") : "",
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "56px", width: "100%", minHeight: "100vh", background: "#141029" }}>
      <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", width: "100%", overflow: "hidden" }}>
        {/* 배경 블러 */}
        <div
          style={blur({
            left: "47.09%",
            right: "25%",
            top: "-160px",
            height: "384px",
            background: "rgba(255, 193, 116, 0.10)",
            filter: "blur(65px)",
          })}
        />
        <div
          style={blur({
            left: "-80px",
            top: "320px",
            width: "320px",
            height: "320px",
            background: "rgba(47, 58, 163, 0.20)",
            filter: "blur(55px)",
          })}
        />

        {/* 헤더 */}
        <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: "1376px", padding: "20px 40px 0" }}>
          <Header />
        </div>

        {/* 본문 */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "36px",
            width: "100%",
            maxWidth: "1376px",
            padding: "36px 40px 56px",
          }}
        >
          {error && (
            <div
              style={{
                alignSelf: "stretch",
                padding: "10px 16px",
                borderRadius: "8px",
                background: "rgba(251, 85, 65, 0.12)",
                color: "#FB5541",
                fontFamily: '"Liberation Serif"',
                fontSize: "13px",
                lineHeight: "18px",
              }}
            >
              {error}
            </div>
          )}

          <Mypage_Profile userId={userId} profile={profile} stats={toStats(statistics)} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: "24px", alignItems: "start" }}>
            <div style={{ gridColumn: "1 / span 7", display: "flex", flexDirection: "column", gap: "24px" }}>
              <Mypage_Troubles data={toTroubles(statistics)} />
              <Mypage_Arcana userId={userId} data={toArcana(statistics)} />
            </div>
            <div style={{ gridColumn: "8 / span 5" }}>
              <Mypage_History
                data={toHistory(historyPage, PAGE_SIZE)}
                onNewTalk={() => navigate("/check")}
                onDetail={(id) => navigate(`/prescription/${id}`)}
                onDelete={handleDelete}
                onPrev={() => setPage((p) => Math.max(p - 1, 0))}
                onNext={() => setPage((p) => p + 1)}
              />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Mypage;
