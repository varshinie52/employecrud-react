function FilterDepartment({ department, setDepartment }) {
  return (
    <div>
      <select
        value={department}
        onChange={(event) => setDepartment(event.target.value)}
      >
        <option value="All">All Departments</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
        <option value="Marketing">Marketing</option>
      </select>
    </div>
  );
}

export default FilterDepartment;