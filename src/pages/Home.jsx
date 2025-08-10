import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query, where } from "firebase/firestore";
import { db } from "../firebase";
import ProductCard from "../components/ProductCard";
import CategoryBar from "../components/CategoryBar";
import TutorialModal from "../components/TutorialModal";

export default function Home(){
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tutorialOpen, setTutorialOpen] = useState(false);

  useEffect(()=>{
    async function load(){ 
      setLoading(true);
      const col = collection(db,'products');
      let q;
      if(filter) q = query(col, where('category','==',filter), orderBy('createdAt','desc'));
      else q = query(col, orderBy('createdAt','desc'));
      const snap = await getDocs(q);
      const arr = snap.docs.map(d=>({ id:d.id, ...d.data() }));
      setProducts(arr);
      setLoading(false);
    }
    load();
  },[filter]);

  return (
    <>
      {/* Hero / Splash */}
      <div className="bg-white rounded-xl p-4 shadow-sm mb-4 flex gap-4 items-center">
        <div className="w-1/3 sm:w-1/4">
          <img src="/assets/local-market.jpg" alt="local market" className="rounded-lg object-cover w-full h-28" />
        </div>
        <div className="w-2/3">
          <h1 className="h1">Pekin Market</h1>
          <p className="text-slate-700 mt-1">Local goods from nearby vendors — tap to call and order.</p>
          <div className="mt-3 flex gap-2">
            <button onClick={()=>setTutorialOpen(true)} className="btn bg-[var(--green-primary)] text-white">How it works</button>
            <a href="/add" className="btn border">Sell an item</a>
          </div>
        </div>
      </div>

      <CategoryBar onSelect={(id)=> setFilter(id)} />

      <section>
        {loading ? <div className="text-center py-12">Loading…</div> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.length===0 ? <div className="p-6 bg-white rounded">No products yet — ask vendors to add.</div>
            : products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      <TutorialModal open={tutorialOpen} onClose={()=>setTutorialOpen(false)} />
    </>
  )
}
