export function Brand({ compact = false }) {
  return <div className={`brand ${compact ? "brand--compact" : ""}`} role="img" aria-label="ClimbUp，面向山峰不断成长">
    <span className="brand__mark"><img src="/assets/climbup-logo-mark.png" alt="" /></span>
    {compact ? null : <span className="brand__name">ClimbUp</span>}
  </div>;
}
