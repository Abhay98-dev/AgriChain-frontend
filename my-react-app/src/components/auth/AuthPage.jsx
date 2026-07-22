import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

export default function AuthPage({ setIsAuthenticated, setUser }) {
  const [mode, setMode] = useState("login");
  return <div className="auth-layout"><section className="auth-hero"><p className="eyebrow" style={{ color: "#bbf7d0" }}>FARM TO MARKET, MADE CLEAR</p><h1>Every harvest deserves a fair path forward.</h1><p style={{ fontSize: 18, maxWidth: 470, opacity: .9 }}>AI-supported crop offers, simple logistics, transparent buyer access, and end-to-end traceability.</p></section><main className="auth-card-wrap"><div className="auth-card"><p className="eyebrow">WELCOME TO AGRICHAIN</p><h2 style={{ marginTop: 0 }}>{mode === "login" ? "Welcome back" : "Create your account"}</h2><p className="muted">{mode === "login" ? "Sign in to manage your crops and orders." : "Start bringing your harvest to market."}</p>{mode === "login" ? <Login setIsAuthenticated={setIsAuthenticated} setUser={setUser} /> : <Register />}<p className="auth-switch">{mode === "login" ? "New to AgriChain? " : "Already registered? "}<button className="link-button" onClick={() => setMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "Create an account" : "Sign in"}</button></p></div></main></div>;
}
