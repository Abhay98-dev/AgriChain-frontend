import { useEffect, useState } from "react";
import { CheckCircle2, Clipboard, MapPin, PackagePlus, RefreshCw, Truck } from "lucide-react";
import { apiRequest } from "../../config/api";
import AIInsights from "../AIInsight";
import QualityDetails from "../QualityDetails";

const emptyForm = { cropType: "Tomato", quantity: "", unit: "kg", harvestDate: "", spoilageRisk: "medium", village: "", district: "", state: "", latitude: "", longitude: "", grade: "", moistureLevel: "", size: "", color: "", damagePercentage: "", images: "" };
const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;
const card = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 22, boxShadow: "0 6px 20px rgba(15, 23, 42, .05)" };
const input = { width: "100%", boxSizing: "border-box", border: "1px solid #cbd5e1", borderRadius: 8, padding: "10px 12px", background: "#f8fafc" };
const primaryButton = { border: 0, borderRadius: 8, padding: "11px 14px", background: "#166534", color: "white", cursor: "pointer", fontWeight: 700 };

export default function FarmerDashboard() {
  const [form, setForm] = useState(emptyForm);
  const [batches, setBatches] = useState([]);
  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState("");

  const loadBatches = async () => {
    try { const data = await apiRequest("/api/farmer/crop-batch"); setBatches(data.batches || []); }
    catch (error) { alert(error.message); }
  };
  useEffect(() => { loadBatches(); }, []);
  const copyBatchId = async (batchId) => {
    try { await navigator.clipboard.writeText(batchId); setCopiedId(batchId); setTimeout(() => setCopiedId(""), 1800); }
    catch { alert(`Batch ID: ${batchId}`); }
  };
  const useLocation = () => navigator.geolocation.getCurrentPosition(
    ({ coords }) => setForm((current) => ({ ...current, latitude: coords.latitude.toFixed(6), longitude: coords.longitude.toFixed(6) })),
    () => alert("Please allow location access or enter coordinates manually."),
  );
  const createBatch = async (event) => {
    event.preventDefault(); setLoading(true);
    try {
      const data = await apiRequest("/api/farmer/crop-batch", { method: "POST", body: JSON.stringify({
        cropType: form.cropType, quantity: Number(form.quantity), unit: form.unit, harvestDate: form.harvestDate, spoilageRisk: form.spoilageRisk,
        location: { village: form.village, district: form.district, state: form.state, latitude: Number(form.latitude), longitude: Number(form.longitude) },
        quality: { grade: form.grade || undefined, moistureLevel: form.moistureLevel === "" ? undefined : Number(form.moistureLevel), size: form.size || undefined, color: form.color || undefined, damagePercentage: form.damagePercentage === "" ? undefined : Number(form.damagePercentage), images: form.images.split(",").map((url) => url.trim()).filter(Boolean), inspectionResult: "PENDING" },
      }) });
      setOffer({ ...data, status: "OFFERED" }); setForm(emptyForm); await loadBatches();
    } catch (error) { alert(error.message); } finally { setLoading(false); }
  };
  const actOnOffer = async (batchId, action) => {
    setLoading(true);
    try {
      await apiRequest("/api/farmer/crop-batch/accept-or-reject", { method: "POST", body: JSON.stringify({ batchId, action }) });
      if (action === "ACCEPT") setOffer((current) => current?.batchId === batchId ? { ...current, status: "ACCEPTED" } : current);
      else setOffer(null);
      await loadBatches();
    } catch (error) { alert(error.message); } finally { setLoading(false); }
  };
  const startLogistics = async (batchId) => {
    setLoading(true);
    try { const data = await apiRequest("/api/farmer/crop-batch/initiate-logistics", { method: "POST", body: JSON.stringify({ batchId }) }); alert(`Logistics started: ${data.warehouseSelected}. Pickup window is assigned.`); await loadBatches(); }
    catch (error) { alert(error.message); } finally { setLoading(false); }
  };
  const set = (name) => (event) => setForm({ ...form, [name]: event.target.value });

  return <div style={{ display: "grid", gap: 24, color: "#0f172a" }}>
    <section style={{ background: "linear-gradient(120deg, #14532d, #15803d)", color: "white", padding: "28px 30px", borderRadius: 18 }}><p style={{ margin: 0, opacity: .8, fontWeight: 700, letterSpacing: 1 }}>FARMER PORTAL</p><h2 style={{ margin: "6px 0", fontSize: 30 }}>Manage your crop, from harvest to sale.</h2><p style={{ margin: 0, opacity: .9 }}>Get AI-backed offers, accept with confidence, and track logistics from one place.</p></section>
    <div style={{ display: "grid", gridTemplateColumns: "minmax(330px, .95fr) minmax(330px, 1.05fr)", gap: 24 }}>
      <form onSubmit={createBatch} style={{ ...card, display: "grid", gap: 12 }}>
        <div><p style={{ color: "#15803d", fontWeight: 700, margin: 0 }}>STEP 1</p><h3 style={{ margin: "5px 0" }}><PackagePlus size={20} style={{ verticalAlign: "middle", marginRight: 7 }} />Register crop batch</h3><p style={{ color: "#64748b", margin: 0 }}>Accurate location helps us select logistics.</p></div>
        <label>Crop type<select style={input} value={form.cropType} onChange={set("cropType")}><option>Tomato</option><option>Wheat</option><option>Onion</option></select></label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><label>Quantity<input style={input} type="number" min="0.01" step="any" required value={form.quantity} onChange={set("quantity")} /></label><label>Unit<select style={input} value={form.unit} onChange={set("unit")}><option value="kg">kg</option><option value="quintal">quintal</option></select></label></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><label>Harvest date<input style={input} type="date" max={new Date().toISOString().slice(0, 10)} required value={form.harvestDate} onChange={set("harvestDate")} /></label><label>Spoilage risk<select style={input} value={form.spoilageRisk} onChange={set("spoilageRisk")}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label></div>
        <label>Village<input style={input} required value={form.village} onChange={set("village")} /></label><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><label>District<input style={input} required value={form.district} onChange={set("district")} /></label><label>State<input style={input} required value={form.state} onChange={set("state")} /></label></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><input style={input} type="number" step="any" required placeholder="Latitude" value={form.latitude} onChange={set("latitude")} /><input style={input} type="number" step="any" required placeholder="Longitude" value={form.longitude} onChange={set("longitude")} /></div>
        <fieldset style={{ border: "1px solid #dbe5dd", borderRadius: 8, padding: 12, display: "grid", gap: 10 }}><legend>Basic quality (optional)</legend><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><label>Grade<select style={input} value={form.grade} onChange={set("grade")}><option value="">Not assessed</option><option>A</option><option>B</option><option>C</option></select></label><label>Moisture %<input style={input} type="number" min="0" max="100" value={form.moistureLevel} onChange={set("moistureLevel")} /></label></div><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><label>Size<input style={input} value={form.size} onChange={set("size")} /></label><label>Color<input style={input} value={form.color} onChange={set("color")} /></label></div><label>Damage %<input style={input} type="number" min="0" max="100" value={form.damagePercentage} onChange={set("damagePercentage")} /></label><label>Image URLs (comma separated)<input style={input} value={form.images} onChange={set("images")} /></label></fieldset>
        <button type="button" onClick={useLocation} style={{ ...primaryButton, background: "#ecfdf5", color: "#166534", border: "1px solid #bbf7d0" }}><MapPin size={17} style={{ verticalAlign: "middle", marginRight: 6 }} />Use current location</button><button disabled={loading} style={primaryButton}>{loading ? "Working..." : "Get AI valuation"}</button>
      </form>
      <section style={card}><p style={{ color: "#15803d", fontWeight: 700, margin: 0 }}>STEP 2</p><h3 style={{ margin: "5px 0 15px" }}>Your AI price offer</h3>
        {!offer ? <div style={{ display: "grid", placeItems: "center", minHeight: 260, textAlign: "center", color: "#64748b" }}><PackagePlus size={44} color="#86efac" /><p>Submit a crop batch to receive your pricing and quality assessment here.</p></div> : <>{offer.status === "ACCEPTED" ? <div style={{ background: "#ecfdf5", border: "1px solid #86efac", borderRadius: 12, padding: 16, marginBottom: 16 }}><CheckCircle2 size={22} color="#15803d" style={{ verticalAlign: "middle", marginRight: 8 }} /><b style={{ color: "#166534" }}>Offer accepted — your crop is ready for logistics.</b><p style={{ margin: "12px 0 6px", color: "#166534" }}>Save this Batch ID to trace your crop at any time:</p><BatchId batchId={offer.batchId} copiedId={copiedId} onCopy={copyBatchId} /></div> : null}<div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", borderBottom: "1px solid #e2e8f0", paddingBottom: 14 }}><div><small style={{ color: "#64748b" }}>Your farmer price</small><h2 style={{ margin: "2px 0", color: "#166534", fontSize: 31 }}>{money(offer.offer?.finalFarmerPrice)}</h2></div><span style={{ background: "#f0fdf4", color: "#166534", padding: "6px 10px", borderRadius: 100, fontWeight: 700 }}>{Math.round((offer.offer?.confidence || 0) * 100)}% confidence</span></div><p>Expected market value: <b>{money(offer.offer?.expectedSellingPrice)}</b></p><AIInsights aiData={offer.aiInsight} />{offer.status === "OFFERED" && <div style={{ display: "flex", gap: 10, marginTop: 14 }}><button disabled={loading} style={{ ...primaryButton, flex: 1 }} onClick={() => actOnOffer(offer.batchId, "ACCEPT")}>Accept offer</button><button disabled={loading} style={{ ...primaryButton, flex: 1, background: "#fff", color: "#b91c1c", border: "1px solid #fecaca" }} onClick={() => actOnOffer(offer.batchId, "REJECT")}>Reject</button></div>}{offer.status === "ACCEPTED" && <button disabled={loading} style={{ ...primaryButton, marginTop: 14, width: "100%" }} onClick={() => startLogistics(offer.batchId)}><Truck size={18} style={{ verticalAlign: "middle", marginRight: 7 }} />Initiate logistics</button>}</>}
      </section>
    </div>
    <section style={card}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}><div><h3 style={{ margin: 0 }}>My crop batches</h3><p style={{ margin: "5px 0 0", color: "#64748b" }}>Every crop’s status and Batch ID, ready to trace.</p></div><button onClick={loadBatches} style={{ ...primaryButton, background: "#f1f5f9", color: "#334155" }}><RefreshCw size={16} style={{ verticalAlign: "middle", marginRight: 5 }} />Refresh</button></div><div style={{ display: "grid", gap: 12, marginTop: 18 }}>{batches.length === 0 ? <p style={{ color: "#64748b" }}>No batches yet.</p> : batches.map((batch) => <article key={batch.batchId} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, display: "grid", gap: 10 }}><div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}><strong>{batch.cropType} · {batch.quantity} {batch.unit}</strong><span style={{ background: "#f0fdf4", color: "#166534", borderRadius: 100, padding: "4px 10px", fontWeight: 700, fontSize: 13 }}>{batch.status}</span></div><BatchId batchId={batch.batchId} copiedId={copiedId} onCopy={copyBatchId} /><p style={{ margin: 0, color: "#475569" }}>Offer: {money(batch.offer?.finalFarmerPrice)} · Shelf life: {batch.shelfLifeDays ?? "—"} days · Demand: {batch.demandScore ?? "—"}</p><QualityDetails quality={batch.quality} />{batch.status === "OFFERED" && <span style={{ display: "flex", gap: 8 }}><button disabled={loading} style={primaryButton} onClick={() => actOnOffer(batch.batchId, "ACCEPT")}>Accept</button><button disabled={loading} style={{ ...primaryButton, background: "#fff", color: "#b91c1c", border: "1px solid #fecaca" }} onClick={() => actOnOffer(batch.batchId, "REJECT")}>Reject</button></span>}{batch.status === "ACCEPTED" && <button disabled={loading} style={{ ...primaryButton, width: "fit-content" }} onClick={() => startLogistics(batch.batchId)}><Truck size={17} style={{ verticalAlign: "middle", marginRight: 5 }} />Initiate logistics</button>}{batch.logistics && <p style={{ margin: 0, color: "#475569" }}>Warehouse: {batch.warehouse?.name || batch.warehouse?.warehouseName || "Assigned"} · {batch.logistics.estimatedDistanceKm} km</p>}</article>)}</div></section>
  </div>;
}

function BatchId({ batchId, copiedId, onCopy }) {
  return <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}><span style={{ color: "#64748b", fontSize: 13, fontWeight: 700 }}>BATCH ID</span><code style={{ background: "#f1f5f9", borderRadius: 6, padding: "5px 8px", overflowWrap: "anywhere" }}>{batchId}</code><button type="button" onClick={() => onCopy(batchId)} style={{ border: 0, background: "transparent", color: "#166534", cursor: "pointer", fontWeight: 700 }}>{copiedId === batchId ? "Copied" : <><Clipboard size={15} style={{ verticalAlign: "middle", marginRight: 4 }} />Copy</>}</button></div>;
}
