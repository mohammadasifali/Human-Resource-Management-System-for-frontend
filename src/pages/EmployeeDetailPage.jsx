import { useEffect, useState } from "react";
import { getEmployee } from "../api/employees";
import { assignTeam, unassignTeam } from "../api/teams";

export default function EmployeeDetailPage({ id }) {
  const [employee, setEmployee] = useState(null);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const data = await getEmployee(id);
    setEmployee(data);
  };

  if (!employee) return <p>Loading...</p>;

  return (
    <div>
      <h2>{employee.name}</h2>
      <p>{employee.email}</p>

      <h3>Teams</h3>
      {employee.teams.map((team) => (
        <div key={team.id}>
          <p>{team.name}</p>
          <button onClick={() => unassignTeam(team.id, employee.id)}>
            Unassign
          </button>
        </div>
      ))}

      <h3>Assign to Team</h3>
      <AssignEmployeeForm employeeId={employee.id} reload={load} />
    </div>
  );
}
