const label = (value) => String(value || "").replaceAll("_", " ");

export default function QualityDetails({ quality, compact = false }) {
  if (!quality) return <p className="muted" style={{ margin: 0 }}>Quality assessment pending.</p>;
  const needsAttention = ["FAILED", "NEEDS_REVIEW"].includes(quality.inspectionResult);
  return <div style={{ display: "grid", gap: 8 }}>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {quality.grade && <span className="pill">Grade: {quality.grade}</span>}
      {quality.inspectionResult && <span className={needsAttention ? "warning" : "pill"}>Inspection: {label(quality.inspectionResult)}</span>}
    </div>
    {!compact && <p style={{ margin: 0 }}>Moisture: {quality.moistureLevel ?? "-"}% | Size: {quality.size || "-"} | Color: {quality.color || "-"} | Damage: {quality.damagePercentage ?? "-"}%</p>}
    {quality.inspectedAt && <small className="muted">Inspected {new Date(quality.inspectedAt).toLocaleString()}{quality.inspectedBy ? ` by ${quality.inspectedBy.name || quality.inspectedBy}` : ""}</small>}
    {quality.images?.length > 0 && <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{quality.images.map((image, index) => <a key={`${image}-${index}`} href={image} target="_blank" rel="noreferrer">Quality image {index + 1}</a>)}</div>}
  </div>;
}
