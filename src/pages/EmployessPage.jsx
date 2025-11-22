import { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../api/employees";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  const handleDelete = async (id) => {
    await deleteEmployee(id);
    load();
  };

  return (
    <div>
      <h2>Employees</h2>
      <button onClick={() => (window.location.href = "/employees/new")}>
        Add Employee
      </button>

      {employees.map((emp) => (
        <div className="card" key={emp.id}>
          <h3>{emp.name}</h3>
          <p>{emp.email}</p>

          <button onClick={() => (window.location.href = `/employees/${emp.id}`)}>
            View
          </button>

          <button onClick={() => handleDelete(emp.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
