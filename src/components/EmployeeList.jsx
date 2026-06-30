import EmployeeCard from "./EmployeeCard";

function EmployeeList({
  employees,
  setEmployees,
  search,
  department,
}) {
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = employee.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" ||
      employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  return (
    <div>
      {filteredEmployees.length > 0 ? (
        filteredEmployees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            employees={employees}
            setEmployees={setEmployees}
          />
        ))
      ) : (
        <p>No employees found.</p>
      )}
    </div>
  );
}

export default EmployeeList;