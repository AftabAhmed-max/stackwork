/* Stackwork logo for dark backgrounds: stepped bars + wordmark. */
export default function Logo() {
  return (
    <>
      <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true">
        <rect x="4"  y="8"  width="24" height="7" rx="3" fill="#FF6B35" />
        <rect x="8"  y="19" width="18" height="7" rx="3" fill="#FF6B35" fillOpacity="0.75" />
        <rect x="12" y="30" width="12" height="7" rx="3" fill="#FFFFFF" fillOpacity="0.5" />
      </svg>
      <span>
        <span className="logo-word">Stack<b>work</b></span>
        <span className="logo-tag">Digital Solutions</span>
      </span>
    </>
  )
}
