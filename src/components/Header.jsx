import { Link, useNavigate } from "react-router-dom";

function SearchIcon(){ return (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M21 21l-4.35-4.35" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
    <circle cx="11" cy="11" r="5" stroke="white" strokeWidth="1.6" />
  </svg>
)}

export default function Header(){
  const nav = useNavigate();

  return (
    <header className="bg-[var(--green-primary)] text-white">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-md p-1">
            {/* simple logo: tree/market mark */}
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
              <rect width="24" height="24" rx="5" fill="#fff"/>
              <path d="M12 6c1.5 0 3 1 3 3 0 1.66-1.34 3-3 3s-3-1.34-3-3c0-2 1-3 3-3z" fill="#006a4e"/>
              <path d="M6 18c2-2 4-2 6-2s4 0 6 2v2H6v-2z" fill="#0f5132"/>
            </svg>
          </div>

          <div>
            <div className="h-5 w-40 font-bold">Pekin Market</div>
            <div className="text-xs text-white/80">Local goods • One tap to order</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 rounded-md hover:bg-white/10" onClick={()=>nav('/list')}>
            <SearchIcon />
          </button>

          <Link to="/add" className="bg-white/10 px-3 py-2 rounded-md text-white font-semibold hover:bg-white/20">Sell</Link>
        </div>
      </div>
    </header>
  )
}
