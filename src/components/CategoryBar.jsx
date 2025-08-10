const categories = [
  { id:'vegs', label:'Veg', emoji:'🥦' },
  { id:'cloth', label:'Clothes', emoji:'👕' },
  { id:'phones', label:'Phones', emoji:'📱' },
  { id:'food', label:'Food', emoji:'🍞' },
  { id:'services', label:'Services', emoji:'🔧' }
]

export default function CategoryBar({onSelect}) {
  return (
    <div className="my-4">
      <div className="flex gap-3 overflow-x-auto pb-2">
        {categories.map(c => (
          <button key={c.id} onClick={()=>onSelect?.(c.id)} className="min-w-[72px] text-center bg-white rounded-lg p-3 shadow-sm">
            <div className="text-2xl mb-2">{c.emoji}</div>
            <div className="text-xs font-semibold text-slate-700">{c.label}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
