import { useEffect, useState } from 'react';

const slides = [
  { icon: '📸', title: 'See items', text: 'Tap an image to learn price and how to order.' },
  { icon: '📞', title: 'Call to order', text: 'Tap the green "Call" button to ring the seller.' },
  { icon: '➕', title: 'Sell easily', text: 'Vendors tap the + button to add an item quickly.' }
];

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US'; // or change to local language if available
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

export default function TutorialModal({ open, onClose }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (open) {
      speak(slides[i].text);
    } else {
      window.speechSynthesis?.cancel();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, i]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <div className="text-center">
          <div className="text-4xl">{slides[i].icon}</div>
          <h3 className="text-xl font-bold mt-3">{slides[i].title}</h3>
          <p className="text-slate-700 mt-2">{slides[i].text}</p>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button onClick={() => { if (i>0) setI(i-1); }} className="px-3 py-2 border rounded">Back</button>
          <div className="space-x-2">
            {slides.map((_, idx) => (
              <button key={idx} className={`w-3 h-3 rounded-full ${idx===i ? 'bg-[var(--green-primary)]' : 'bg-slate-300'}`} onClick={()=>setI(idx)} />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => speak(slides[i].text)} className="px-3 py-2 border rounded">Listen</button>
            {i < slides.length - 1 ? (
              <button onClick={() => setI(i+1)} className="px-4 py-2 bg-[var(--green-primary)] text-white rounded">Next</button>
            ) : (
              <button onClick={() => onClose()} className="px-4 py-2 bg-[var(--green-primary)] text-white rounded">Done</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
