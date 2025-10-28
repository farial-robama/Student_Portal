export default function ProgramsList({ programs }) {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Available Programs</h2>
      {programs.length === 0 ? (
        <p className="text-gray-500">No programs available.</p>
      ) : (
        <ul className="list-disc pl-5 space-y-1">
          {programs.map((p) => (
            <li key={p.id}>{p.program_name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
