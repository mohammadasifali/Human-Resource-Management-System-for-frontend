import { useEffect, useState } from "react";
import { getTeam, unassignTeam } from "../api/teams";

export default function TeamDetailPage({ id }) {
  const [team, setTeam] = useState(null);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const data = await getTeam(id);
    setTeam(data);
  };

  if (!team) return <p>Loading...</p>;

  return (
    <div>
      <h2>{team.name}</h2>
      <p>{team.description}</p>

      <h3>Assigned Employees</h3>
      {team.employees.map((emp) => (
        <div key={emp.id}>
          <p>{emp.name}</p>
          <button onClick={() => unassignTeam(team.id, emp.id)}>Unassign</button>
        </div>
      ))}

      <h3>Assign Employees</h3>
      <AssignEmployeeForm teamId={team.id} reload={load} />
    </div>
  );
}
