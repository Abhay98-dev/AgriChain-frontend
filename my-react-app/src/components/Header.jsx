import { Leaf } from "lucide-react";
import { styles } from "../styles/styles";

export default function Header({ view, setView, resetApp }) {
  return (
    <header style={styles.header}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#15803d', fontWeight: '900', fontSize: '1.8rem' }}>
        <Leaf size={32}/>
        <span>AgriChain</span>
      </div>

      {view !== 'welcome' && (
        <button
          onClick={()=>{
            resetApp();
            setView("welcome");
          }}
          style={{
            background:'#f0fdf4',
            border:'1px solid #bbf7d0',
            padding:'0.6rem 1.2rem',
            borderRadius:'0.6rem',
            cursor:'pointer',
            color:'#15803d',
            fontWeight:'bold'
          }}
        >
          Logout
        </button>
      )}
    </header>
  );
}