import { useState } from "react";
import "./App.css";

import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import SearchBar from "./components/SearchBar";
import FilterDepartment from "./components/FilterDepartment";

import employeesData from "./data/employees";

function App() {
  const [employees, setEmployees] = useState(employeesData);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  return (
    <div className="app">
      <h1>Employee Directory</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <FilterDepartment
        department={department}
        setDepartment={setDepartment}
      />

      <EmployeeForm
        employees={employees}
        setEmployees={setEmployees}
      />

      <EmployeeList
        employees={employees}
        setEmployees={setEmployees}
        search={search}
        department={department}
      />
    </div>
  );
}

export default App;