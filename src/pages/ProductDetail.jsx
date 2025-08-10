import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function ProductDetail(){
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    async function load(){
      if(!id) return;
      const d = doc(db,'products',id);
      const snap = await getDoc(d);
      setP(snap.exists()? snap.data() : null);
      setLoading(false);
    }
    load();
  },[id]);

  if(loading) return <div className="text-center py-12">Loading…</div>;
  if(!p) return <div className="text-center py-12">Not found</div>;

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow overflow-hidden">
      <div className="h-64 bg-slate-100">
        {p.imageUrl && <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />}
      </div>

      <div className="p-4">
        <h2 className="text-2xl font-bold mb-2">{p.name}</h2>
        <div className="text-lg font-semibold text-[var(--green-primary)] mb-3">₵{p.price}</div>
        <p className="text-slate-700 mb-4">{p.description || 'No description'}</p>
        <div className="flex gap-3">
          {p.phone ? (
            <a href={`tel:${p.phone}`} className="btn bg-[var(--green-primary)] text-white w-full">Call to Order</a>
          ) : (
            <button disabled className="btn bg-slate-200 w-full text-slate-500">No phone listed</button>
          )}
        </div>
      </div>
    </div>
  )
}
