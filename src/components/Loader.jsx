export default function Loader({ label }) {
  return (
    <div className="loader-wrap">
      <div style={{textAlign:"center"}}>
        <div className="loader" />
        {label && <p style={{marginTop:12,color:"var(--muted)",fontSize:14}}>{label}</p>}
      </div>
    </div>
  );
}
