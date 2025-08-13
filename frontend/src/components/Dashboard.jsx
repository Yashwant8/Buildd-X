import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function Dashboard({token, onLogout}){
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const load = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/members', { headers: { Authorization: 'Bearer ' + token } });
      setRows(res.data);
    } catch (err) {
      console.error(err);
      onLogout();
    }
  };
  useEffect(()=>{ load(); }, []);

  const startEdit = (r) => { setEditing(r.sno); setForm(r); };
  const save = async () => {
    try {
      await axios.put('http://localhost:5000/api/members/' + form.sno, form, { headers: { Authorization: 'Bearer ' + token } });
      setEditing(null); load();
    } catch (err) { console.error(err); }
  };

  return (
    <div className="mt-6 bg-white p-4 rounded shadow">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-semibold">Admin Dashboard</h2>
        <div><button onClick={onLogout} className="px-3 py-1 border rounded">Logout</button></div>
      </div>
      <table className="w-full table-auto border-collapse">
        <thead><tr className="text-left"><th className="p-2">Sno</th><th>Name</th><th>Joining</th><th>Duration</th><th>Contact</th><th>Batch</th><th>Payment</th><th>Days Left</th><th>Action</th></tr></thead>
        <tbody>
          {rows.map(r=> (
            <tr key={r.sno} className="border-t">
              <td className="p-2">{r.sno}</td>
              <td className="p-2">{editing===r.sno ? <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} /> : r.name}</td>
              <td className="p-2">{editing===r.sno ? <input type='date' value={form.joining_date.slice(0,10)} onChange={e=>setForm({...form, joining_date:e.target.value})} /> : r.joining_date.slice(0,10)}</td>
              <td className="p-2">{editing===r.sno ? <select value={form.duration} onChange={e=>setForm({...form, duration:e.target.value})}><option>1 day</option><option>1 month</option><option>3 months</option><option>6 months</option><option>1 year</option></select> : r.duration}</td>
              <td className="p-2">{editing===r.sno ? <input value={form.contact_no} onChange={e=>setForm({...form, contact_no:e.target.value})} /> : r.contact_no}</td>
              <td className="p-2">{editing===r.sno ? <select value={form.batch} onChange={e=>setForm({...form, batch:e.target.value})}><option>Morning</option><option>Evening</option></select> : r.batch}</td>
              <td className="p-2">{editing===r.sno ? <select value={form.payment_mode} onChange={e=>setForm({...form, payment_mode:e.target.value})}><option>Cash</option><option>Online</option></select> : r.payment_mode}</td>
              <td className="p-2">{r.days_left}</td>
              <td className="p-2">
                {editing===r.sno ? <><button onClick={save} className="mr-2 px-2 py-1 bg-blue-600 text-white rounded">Save</button><button onClick={()=>setEditing(null)} className="px-2 py-1 border rounded">Cancel</button></> : <button onClick={()=>startEdit(r)} className="px-2 py-1 border rounded">Edit</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
