function EmployeeCard({ employee, employees, setEmployees }) {
  function deleteEmployee(id) {
    const updatedEmployees = employees.filter((emp) => emp.id !== id);
    setEmployees(updatedEmployees);
  }

  return (
    <div className="employee-card">
      <h3>{employee.name}</h3>

      <p>
        <strong>Department:</strong> {employee.department}
      </p>

      <p>
        <strong>Position:</strong> {employee.position}
      </p>

      <p>
        <strong>Email:</strong> {employee.email}
      </p>

      <button onClick={() => deleteEmployee(employee.id)}>
        Delete
      </button>
    </div>
  );
}

export default EmployeeCard;