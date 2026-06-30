import { useState } from "react";

function EmployeeForm({ employees, setEmployees }) {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("IT");
  const [position, setPosition] = useState("");
  const [email, setEmail] = useState("");

  function addEmployee(event) {
    event.preventDefault();

    const newEmployee = {
      id: Date.now(),
      name,
      department,
      position,
      email,
    };

    setEmployees([...employees, newEmployee]);

    setName("");
    setDepartment("IT");
    setPosition("");
    setEmail("");
  }

  return (
    <form onSubmit={addEmployee}>
      <input
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <select
        value={department}
        onChange={(event) => setDepartment(event.target.value)}
      >
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
        <option value="Marketing">Marketing</option>
      </select>

      <input
        type="text"
        placeholder="Position"
        value={position}
        onChange={(event) => setPosition(event.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <button type="submit">
        Add Employee
      </button>
    </form>
  );
}

export default EmployeeForm;