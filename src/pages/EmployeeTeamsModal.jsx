import { useEffect, useState } from "react";
import { getTeams } from "../api/teams";
import { updateEmployeeTeams } from "../api/employees";

export default function EmployeeTeamsModal({ employee, close, reload }) {
  const [teams, setTeams] = useState([]);
  const [selectedTeamIds, setSelectedTeamIds] = useState([]);

  // Load all teams + preselect employee's teams
  useEffect(() => {
    loadTeams();
    setSelectedTeamIds(employee.teams.map(t => t.id));
  }, []);

  const loadTeams = async () => {
    const t = await getTeams();
    setTeams(t);
  };

  const toggle = (teamId) => {
    setSelectedTeamIds(prev =>
      prev.includes(teamId)
        ? prev.filter(id => id !== teamId)
        : [...prev, teamId]
    );
  };

  const handleSubmit = async () => {
    await updateEmployeeTeams(employee.id, selectedTeamIds);

    // Refresh parent page (employee detail + team list)
    reload();

    close(); // close modal
  };

  return (
    <div className="modal">
      <h2>Assign Teams</h2>

      {teams.map(team => (
        <label key={team.id} style={{ display: "block" }}>
          <input
            type="checkbox"
            checked={selectedTeamIds.includes(team.id)}
            onChange={() => toggle(team.id)}
          />
          {team.name}
        </label>
      ))}

      <button onClick={handleSubmit}>Save</button>
      <button onClick={close}>Cancel</button>
    </div>
  );
}
