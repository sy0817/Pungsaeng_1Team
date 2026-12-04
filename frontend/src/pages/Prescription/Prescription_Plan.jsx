import { CheckCircleIcon } from "./Prescription_Icons";

const serif = { fontFamily: '"Liberation Serif"' };

function ActionItem({ title, tag, tagBg, tagColor, tagBold, description }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "2px",
        alignSelf: "stretch",
        padding: "17px",
        borderRadius: "8px",
        border: "1px solid rgba(83, 68, 52, 0.2)",
        background: "#201C36",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "4px 8px" }}>
        <span style={{ ...serif, color: "#E6DEFF", fontSize: "16px", lineHeight: "24px" }}>{title}</span>
        <span
          style={{
            ...serif,
            padding: "2px 4px",
            borderRadius: "4px",
            background: tagBg,
            color: tagColor,
            fontSize: "11px",
            fontWeight: tagBold ? 700 : 400,
            lineHeight: "16px",
            letterSpacing: "0.44px",
            whiteSpace: "nowrap",
          }}
        >
          {tag}
        </span>
      </div>
      <span style={{ ...serif, color: "#D8C3AD", fontSize: "12px", lineHeight: "18px", letterSpacing: "0.12px", paddingTop: "4px" }}>{description}</span>
    </div>
  );
}

// 우측 하단: 오늘의 실천 지침
function Prescription_Plan({ actions }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "16px",
        alignSelf: "stretch",
        padding: "25px",
        borderRadius: "12px",
        border: "1px solid rgba(83, 68, 52, 0.3)",
        background: "#1C1831",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "4px", alignSelf: "stretch", paddingBottom: "5px", borderBottom: "1px solid rgba(83, 68, 52, 0.2)" }}>
        <CheckCircleIcon />
        <span style={{ ...serif, color: "#FFC174", fontSize: "16px", lineHeight: "24px", whiteSpace: "nowrap" }}>
          {actions.length > 0 ? `오늘의 실천 지침 ${actions.length}가지` : "오늘의 실천 지침"}
        </span>
      </div>

      {/* 서버가 지침을 하나도 주지 않으면(해당 카드·고민 조합의 지침 데이터 없음) 안내 문구를 보여줌 */}
      {actions.length === 0 ? (
        <span style={{ ...serif, alignSelf: "stretch", padding: "12px 0", textAlign: "center", color: "#D8C3AD", fontSize: "13px", lineHeight: "20px", wordBreak: "keep-all" }}>
          이 카드와 고민 조합의 실천 지침은 아직 준비 중이에요. 왼쪽 "카드의 조언"을 먼저 실천해 보세요.
        </span>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignSelf: "stretch" }}>
          {actions.map((action) => (
            <ActionItem key={action.id} {...action} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Prescription_Plan;
