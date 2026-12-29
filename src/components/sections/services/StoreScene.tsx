/* ============================================
   STORE SCENE
   A customer adds a mug to the cart and pays, and the
   order lands in the owner's list. CSS only, decorative.
   ============================================ */
const Mug  = () => <svg viewBox="0 0 80 70"><path d="M20 18h34v28a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10z" fill="#FF6B35" /><path d="M54 25h5a8 8 0 0 1 0 17h-5" fill="none" stroke="#FF6B35" strokeWidth="5" /><path d="M20 28h34v7H20z" fill="#0D1B3E" /></svg>
const Lamp = () => <svg viewBox="0 0 80 70"><path d="M30 12h20l9 22H21z" fill="#3A5F8A" /><path d="M38 34h4v22h-4z" fill="#0D1B3E" /><rect x="27" y="55" width="26" height="5" rx="2.5" fill="#0D1B3E" /></svg>
const Bag  = () => <svg viewBox="0 0 80 70"><path d="M22 26h36l4 32H18z" fill="#B9502F" /><path d="M31 32v-9a9 9 0 0 1 18 0v9" fill="none" stroke="#0D1B3E" strokeWidth="4" strokeLinecap="round" /></svg>
const ITEMS = [['Clay mug', Mug], ['Desk lamp', Lamp], ['Tote bag', Bag]] as const

export default function StoreScene() {
  return (
    <div className="sc st" aria-hidden="true">
      <div className="sc-frame">
        <div className="sc-bar"><i /><i /><i /><span>yourshop.com</span></div>
        <div className="sc-page">
          <b className="st-name">Your Shop</b>
          <span className="st-cart"><svg viewBox="0 0 24 24"><path d="M5 8h14l1 12H4zM8.5 10V7a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg><i>1</i></span>
          {ITEMS.map(([name, Art]) => (
            <div key={name} className="st-item"><div><Art /></div><b>{name}</b><span>Add</span></div>
          ))}
          <div className="st-fly"><Mug /></div>
          <b className="sc-tap st-tap-add" />
          <div className="st-sheet">
            <b>Your cart</b>
            <p><span><Mug /></span>Clay mug</p>
            <div className="st-pay"><span>Pay now</span><span>Paid ✓</span></div>
            <b className="sc-tap st-tap-pay" />
          </div>
        </div>
      </div>
      <div className="st-orders">
        <b>Your orders</b>
        <ul>
          <li><span><Mug /></span>Clay mug<em>New, paid</em></li>
          <li><span><Lamp /></span>Desk lamp<em>Sent</em></li>
          <li><span><Bag /></span>Tote bag<em>Sent</em></li>
        </ul>
      </div>
      <p className="sc-say"><span>A customer picks something</span><span>They pay online</span><span>The order reaches you</span></p>
    </div>
  )
}
