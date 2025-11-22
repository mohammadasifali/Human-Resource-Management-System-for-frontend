import { useEffect, useState } from "react";
import { getEmployees } from "../api/employees";
import { assignTeam } from "../api/teams";

export default function AssignEmployeeForm({ teamId, employeeId, reload }) {
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    getEmployees().then(setEmployees);
  }, []);

  const handleAssign = async () => {
    await assignTeam(teamId, selected);
    reload();
  };

  return (
    <div>
      <select onChange={(e) => setSelected(e.target.value)}>
        <option value="">Select Employee</option>
        {employees.map((emp) => (
          <option key={emp.id} value={emp.id}>
            {emp.name}
          </option>
        ))}
      </select>

      <button onClick={handleAssign}>Assign</button>
    </div>
  );
}
