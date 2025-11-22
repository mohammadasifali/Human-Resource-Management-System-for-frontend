import { useEffect, useState } from "react";
import { getTeams, deleteTeam } from "../api/teams";

export default function TeamsPage() {
  const [teams, setTeams] = useState([]);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const data = await getTeams();
    setTeams(data);
  };

  return (
    <div>
      <h2>Teams</h2>
      <button onClick={() => (window.location.href = "/teams/new")}>
        Add Team
      </button>

      {teams.map((team) => (
        <div className="card" key={team.id}>
          <h3>{team.name}</h3>

          <p>Employees: {team.employeeCount}</p>

          <button onClick={() => (window.location.href = `/teams/${team.id}`)}>
            View
          </button>

          <button onClick={() => deleteTeam(team.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
