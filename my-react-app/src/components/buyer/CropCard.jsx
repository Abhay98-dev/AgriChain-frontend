import { useState } from "react";
import { apiRequest } from "../../config/api";
import QualityDetails from "../QualityDetails";

export default function CropCard({ crop, onPurchased }) {
  const [price, setPrice] = useState(String(crop.expectedPrice || ""));
  const [buying, setBuying] = useState(false);
  const purchasable = ["IN_TRANSIT", "STORED", "AT_WAREHOUSE"].includes(crop.status);
  const unavailable = crop.status === "SOLD" || !purchasable;
  const buy = async () => { const finalAgreedPrice = Number(price); if (!finalAgreedPrice || finalAgreedPrice <= 0) return alert("Enter a valid agreed price."); setBuying(true); try { await apiRequest("/api/buyer/purchase", { method: "POST", body: JSON.stringify({ batchId: crop.batchId, finalAgreedPrice }) }); alert("Purchase successful."); onPurchased(); } catch (error) { alert(error.message); } finally { setBuying(false); } };
  const riskColor = crop.riskLevel === "HIGH" ? "#b91c1c" : crop.riskLevel === "MEDIUM" ? "#b45309" : "#166534";
  return <article className="crop-card"><div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}><h3>{crop.cropType}</h3><span className="pill" style={{ color: riskColor }}>Risk: {crop.riskLevel || "-"}</span></div><p><b>{crop.quantity} {crop.unit || "kg"}</b> | {crop.warehouseName || crop.warehouse?.name || "Warehouse pending"}</p><p>Status: <b>{crop.status || "-"}</b></p><QualityDetails quality={crop.quality} /><div style={{ background: "#f0fdf4", borderRadius: 8, padding: 12 }}><small className="muted">EXPECTED PRICE</small><div style={{ fontWeight: 800, fontSize: 22, color: "#166534" }}>Rs {Number(crop.expectedPrice || 0).toLocaleString("en-IN")}</div></div><p>Distance: {crop.distanceFromBuyerKm ?? "-"} km | Delivery: {crop.estimatedDeliveryHours ?? "-"} hours</p><p>Sell by: {crop.sellByDate ? new Date(crop.sellByDate).toLocaleDateString() : "-"}</p>{crop.spoilageWarning?.warning && <p className="warning">May spoil before delivery</p>}<label>Final agreed price<input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} /></label><button disabled={buying || unavailable} title={unavailable ? (crop.status === "SOLD" ? "This batch has already been sold" : "This batch is not ready for purchase") : "Purchase batch"} onClick={buy}>{buying ? "Purchasing..." : crop.status === "SOLD" ? "Sold" : "Buy batch"}</button></article>;
}
