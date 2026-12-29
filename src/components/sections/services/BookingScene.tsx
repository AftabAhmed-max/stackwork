/* ============================================
   BOOKING SCENE
   A customer picks a time on a phone, the request
   flies to the owner's calendar, the owner approves
   it, and both sides are set. CSS only, decorative.
   ============================================ */
const TIMES = ['4:00', '4:30', '5:00', '5:30', '6:00', '6:30']
const DAYS  = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
/* Bookings already in the calendar: column, row */
const BUSY  = ['0-1', '1-0', '1-3', '2-1', '3-0', '4-2']

export default function BookingScene() {
  return (
    <div className="sc bk" aria-hidden="true">
      <div className="bk-phone">
        <b>Pick a time</b>
        <small>Thursday</small>
        <div className="bk-times">{TIMES.map((t) => <span key={t}>{t}</span>)}</div>
        <div className="bk-book"><span>Book</span><span>Booked ✓</span></div>
        <b className="sc-tap bk-tap-time" />
        <b className="sc-tap bk-tap-book" />
      </div>
      <div className="bk-cal">
        <b>Your calendar</b>
        <div className="bk-days">{DAYS.map((d) => <small key={d}>{d}</small>)}</div>
        <div className="bk-grid">
          {[0, 1, 2, 3].flatMap((r) => DAYS.map((d, c) => <i key={`${c}-${r}`} data-busy={BUSY.includes(`${c}-${r}`)} />))}
        </div>
      </div>
      <div className="bk-ticket"><span>Sara</span></div>
      <div className="bk-ask"><b>Sara, 5:30?</b><span>Approve</span><b className="sc-tap bk-tap-ok" /></div>
      <p className="sc-say"><span>A customer picks a time</span><span>You approve it</span><span>Both of you are set</span></p>
    </div>
  )
}
