export const getTeams = async () =>
  fetch("/api/teams").then((r) => r.json());

export const getTeam = async (id) =>
  fetch(`/api/teams/${id}`).then((r) => r.json());

export const deleteTeam = async (id) =>
  fetch(`/api/teams/${id}`, { method: "DELETE" });

export const assignTeam = async (teamId, employeeId) =>
  fetch(`/api/teams/${teamId}/assign`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ employeeId })
  });

export const unassignTeam = async (teamId, employeeId) =>
  fetch(`/api/teams/${teamId}/unassign`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ employeeId })
  });
