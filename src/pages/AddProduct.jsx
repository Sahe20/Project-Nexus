import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { formatPhone, isValidPhone } from "../utils/phone";

export default function AddProduct(){
  const [form, setForm] = useState({ name:'', price:'', phone:'', description:'', imageUrl:'', category:'' });
  const [message, setMessage] = useState('');
  const nav = useNavigate();

  const onChange = (e)=> {
    const { name, value } = e.target;
    // format phone on the fly (but keep raw in state)
    if(name === 'phone') {
      setForm({...form, phone: value});
    } else setForm({...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!isValidPhone(form.phone)) {
      setMessage('Phone number seems invalid');
      return;
    }
    setMessage('Saving…');
    try{
      await addDoc(collection(db,'products'), { 
        ...form,
        phone: formatPhone(form.phone),
        price: Number(form.price || 0),
        createdAt: serverTimestamp()
      });
      setMessage('Saved');
      nav('/');
    } catch(err){
      setMessage('Failed to save');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl p-6 shadow">
      <h3 className="font-bold text-lg mb-3">Add product</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="name" value={form.name} onChange={onChange} placeholder="Name" required className="w-full p-2 border rounded"/>
        <input name="price" value={form.price} onChange={onChange} placeholder="Price" required className="w-full p-2 border rounded"/>
        <input name="phone" value={form.phone} onChange={onChange} placeholder="Phone e.g. +23177123456" className="w-full p-2 border rounded"/>
        <input name="imageUrl" value={form.imageUrl} onChange={onChange} placeholder="Image URL (optional)" className="w-full p-2 border rounded"/>
        <select name="category" value={form.category} onChange={onChange} className="w-full p-2 border rounded">
          <option value="">Select category</option>
          <option value="vegs">Veg</option>
          <option value="cloth">Clothes</option>
          <option value="phones">Phones</option>
          <option value="food">Food</option>
          <option value="services">Services</option>
        </select>

        <textarea name="description" value={form.description} onChange={onChange} placeholder="Short description" className="w-full p-2 border rounded"/>

        <div className="flex gap-2">
          <button className="btn bg-[var(--green-primary)] text-white w-full">Save</button>
          <button type="button" onClick={()=>nav('/')} className="btn border w-full">Cancel</button>
        </div>

        <div className="text-sm text-slate-600 mt-2">{message}</div>
      </form>
    </div>
  )
}
