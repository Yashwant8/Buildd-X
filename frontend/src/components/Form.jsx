import React, {useState} from 'react';
import axios from 'axios';

export default function Form(){
  const [form, setForm] = useState({name:'', joining_date:'', duration:'1 month', contact_no:'', batch:'Morning', payment_mode:'Cash'});
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    // simple validation
    if (!form.name || !form.joining_date || !form.contact_no) { setMsg('Please fill required fields'); return; }
    try {
      await axios.post('http://localhost:5000/api/members', form);
      setMsg('Submitted successfully');
      setForm({name:'', joining_date:'', duration:'1 month', contact_no:'', batch:'Morning', payment_mode:'Cash'});
    } catch (err) {
      setMsg('Submission failed');
    }
  };

  return (
    <div className="max-w-xl bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Membership Form</h2>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label className="block text-sm">Name</label>
          <input value={form.name} onChange={e=>setForm({...form, name: e.target.value})} className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm">Date of Joining</label>
          <input type="date" value={form.joining_date} onChange={e=>setForm({...form, joining_date: e.target.value})} className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block text-sm">Duration</label>
          <select value={form.duration} onChange={e=>setForm({...form, duration: e.target.value})} className="w-full border p-2 rounded">
            <option>1 day</option><option>1 month</option><option>3 months</option><option>6 months</option><option>1 year</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Contact No.</label>
          <input type="tel" value={form.contact_no} onChange={e=>setForm({...form, contact_no: e.target.value})} className="w-full border p-2 rounded" required />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm">Batch</label>
            <select value={form.batch} onChange={e=>setForm({...form, batch: e.target.value})} className="w-full border p-2 rounded">
              <option>Morning</option><option>Evening</option>
            </select>
          </div>
          <div>
            <label className="block text-sm">Mode of Payment</label>
            <select value={form.payment_mode} onChange={e=>setForm({...form, payment_mode: e.target.value})} className="w-full border p-2 rounded">
              <option>Cash</option><option>Online</option>
            </select>
          </div>
        </div>
        <div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Submit</button>
        </div>
        {msg && <div className="text-sm mt-2">{msg}</div>}
      </form>
    </div>
  );
}
