import { Leaf } from "lucide-react";
import { styles } from "../styles/styles";

export default function Welcome({ setView }) {
  return (
    <div style={styles.centeredView}>
      <div style={{...styles.card, maxWidth:'480px', textAlign:'center'}}>

        <Leaf size={64} style={{color:'#15803d'}}/>

        <h1 style={{fontSize:'2.8rem'}}>AgriChain</h1>

        <p style={{color:'#64748b'}}>
          Transparent Farm-to-Fork Intelligence
        </p>

        <div style={{display:'flex',flexDirection:'column',gap:'1rem',marginTop:'2rem'}}>

          <button style={styles.btnPrimary} onClick={()=>setView("farmer")}>
            Farmer Dashboard
          </button>

          <button
            style={{...styles.btnPrimary,background:'#16a34a'}}
            onClick={()=>setView("warehouses")}
          >
            Warehouse Section
          </button>

          <button
            style={{...styles.btnPrimary,background:'#334151'}}
            onClick={()=>setView("consumer_scanner")}
          >
            Consumer Traceability
          </button>

        </div>

      </div>
    </div>
  );
}