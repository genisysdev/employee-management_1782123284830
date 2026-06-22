import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EmployeeList from './components/EmployeeList';

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: '', position: '', department: '', email: '' });
  const [editingId, setEditingId] = useState(null); // ✅ for tracking edit mode

  const fetchEmployees = async () => {
    const res = await axios.get('http://localhost:5000/api/employees');
    setEmployees(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      // ✅ UPDATE
      await axios.put(`http://localhost:5000/api/employees/${editingId}`, form);
    } else {
      // ✅ CREATE
      await axios.post('http://localhost:5000/api/employees', form);
    }

    setForm({ name: '', position: '', department: '', email: '' });
    setEditingId(null);
    fetchEmployees();
  };

  const handleEdit = (employee) => {
    setForm(employee);
    setEditingId(employee._id);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Management System</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Position" value={form.position} onChange={e => setForm({ ...form, position: e.target.value })} required />
        <input placeholder="Department" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} required />
        <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />

        <button type="submit">{editingId ? "Update Employee" : "Add Employee"}</button>
        {editingId && <button type="button" onClick={() => {
          setEditingId(null);
          setForm({ name: '', position: '', department: '', email: '' });
        }}>Cancel</button>}
      </form>

      <EmployeeList
        employees={employees}
        fetchEmployees={fetchEmployees}
        onEdit={handleEdit}
      />
    </div>
  );
}

export default App;
