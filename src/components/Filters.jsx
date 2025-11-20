export default function Filters({ filters, setFilters }) {
  return (
    <div className="flex gap-3">
      <input
        placeholder="Team (e.g. ML)"
        value={filters.team}
        onChange={(e) => setFilters({ ...filters, team: e.target.value })}
        className="px-3 py-2 border rounded"
      />

      <input
        placeholder="Location"
        value={filters.location}
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        className="px-3 py-2 border rounded"
      />

      <select
        value={filters.remote}
        onChange={(e) => setFilters({ ...filters, remote: e.target.value })}
        className="px-3 py-2 border rounded"
      >
        <option value="">Any</option>
        <option value="true">Remote</option>
        <option value="false">On-site</option>
      </select>
    </div>
  );
}
