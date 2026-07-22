import { useState } from "react";
import { apiRequest } from "../../config/api";

const initialForm = {
  name: "", email: "", password: "", phone: "", businessName: "",
  city: "", state: "", pincode: "", latitude: "", longitude: "",
};

export default function Register() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const captureLocation = () => navigator.geolocation.getCurrentPosition(
    ({ coords }) => setForm((current) => ({ ...current, latitude: coords.latitude.toFixed(6), longitude: coords.longitude.toFixed(6) })),
    () => alert("Location access is required to register a farm account."),
  );

  const handleRegister = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await apiRequest("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: form.name, email: form.email, password: form.password,
          location: { city: form.city, state: form.state, pincode: form.pincode, latitude: Number(form.latitude), longitude: Number(form.longitude) },
          contactInfo: { phone: form.phone, businessName: form.businessName },
        }),
      });
      alert("Registered successfully. Please log in.");
      setForm(initialForm);
    } catch (error) { alert(error.message); }
    finally { setLoading(false); }
  };

  return <form onSubmit={handleRegister} style={{ display: "grid", gap: 10 }}>
    <input name="name" value={form.name} placeholder="Full name" required onChange={update} />
    <input name="email" type="email" value={form.email} placeholder="Email" required onChange={update} />
    <input name="password" type="password" value={form.password} placeholder="Password" minLength="6" required onChange={update} />
    <input name="phone" value={form.phone} placeholder="Phone" required onChange={update} />
    <input name="businessName" value={form.businessName} placeholder="Farm / business name" required onChange={update} />
    <input name="city" value={form.city} placeholder="City" required onChange={update} />
    <input name="state" value={form.state} placeholder="State" required onChange={update} />
    <input name="pincode" value={form.pincode} placeholder="Pincode" required onChange={update} />
    <div style={{ display: "flex", gap: 8 }}>
      <input name="latitude" type="number" step="any" value={form.latitude} placeholder="Latitude" required onChange={update} />
      <input name="longitude" type="number" step="any" value={form.longitude} placeholder="Longitude" required onChange={update} />
    </div>
    <button type="button" onClick={captureLocation}>Use my current location</button>
    <button type="submit" disabled={loading}>{loading ? "Registering..." : "Register"}</button>
  </form>;
}
