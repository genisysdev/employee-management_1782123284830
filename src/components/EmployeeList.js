import React from 'react';
import axios from 'axios';

function EmployeeList({ employees, fetchEmployees, onEdit }) {
  const deleteEmployee = async (id) => {
    await axios.delete(`http://localhost:5000/api/employees/${id}`);
    fetchEmployees();
  };

  return (
    <div>
      <h3>Employee List</h3>
      <ul>
        {employees.map(emp => (
          <li key={emp._id}>
            {emp.name} - {emp.position} - {emp.department} - {emp.email}
            <button onClick={() => onEdit(emp)}>Edit</button>
            <button onClick={() => deleteEmployee(emp._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EmployeeList;
