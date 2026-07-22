import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../../config/api";
import CropCard from "./CropCard";

export default function Marketplace() {
  const [crops, setCrops] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const load = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const [marketplace, orderData] = await Promise.all([
        apiRequest(`/api/buyer/marketplace?buyerId=${encodeURIComponent(user.id)}`),
        apiRequest(`/api/buyer/orders/${encodeURIComponent(user.id)}`),
      ]);
      setCrops(marketplace.batches || []); setOrders(orderData.orders || []);
    } catch (error) { alert(error.message); } finally { setLoading(false); }
  }, [user?.id]);
  useEffect(() => { load(); }, [load]);
  if (!user?.id) return <p>Your session is incomplete. Please log in again.</p>;
  return <div><div className="page-title"><div><p className="eyebrow">BUY DIRECTLY FROM THE SUPPLY CHAIN</p><h2>Buyer Marketplace</h2><p className="muted">Available batches are already in transit or safely held at a warehouse.</p></div><button onClick={load} disabled={loading}>Refresh listings</button></div>{loading ? <div className="panel">Loading marketplace...</div> : <><div className="market-grid">{crops.length ? crops.map((crop) => <CropCard key={crop.batchId} crop={crop} onPurchased={load} />) : <div className="panel">No crops are currently available.</div>}</div><section className="panel" style={{ marginTop: 28 }}><p className="eyebrow">PURCHASE HISTORY</p><h3 style={{ marginTop: 0 }}>My orders</h3>{orders.length ? <ul style={{ display: "grid", gap: 10, paddingLeft: 20 }}>{orders.map((order) => <li key={order.batchId}><b>{order.cropType}</b> — {order.quantity} units — ₹{Number(order.finalPrice || 0).toLocaleString("en-IN")} <span className="muted">({new Date(order.purchasedAt).toLocaleString()})</span></li>)}</ul> : <p className="muted">You have not purchased any batches yet.</p>}</section></>}</div>;
}
