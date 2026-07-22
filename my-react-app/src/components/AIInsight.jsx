import { Sparkles } from "lucide-react";

export default function AIInsights({ aiData }) {

  if(!aiData) return null;

  return (
    <div style={{
      background:'#f0fdf4',
      border:'1px solid #bbf7d0',
      borderRadius:'1rem',
      padding:'2rem'
    }}>

      <h4 style={{display:'flex',alignItems:'center',gap:'8px'}}>
        <Sparkles size={22}/> AI Insight Report
      </h4>

      <p><strong>Analysis:</strong> {aiData.summary}</p>

      <p>{aiData.priceExplanation}</p>

      <ul>
        {aiData.recommendations?.map((rec,i)=>(
          <li key={i}>{rec}</li>
        ))}
      </ul>

    </div>
  );
}