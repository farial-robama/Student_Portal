export default function StudentInfo({ user }) {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Your Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Program:</strong> {user.program}</p>
        <p><strong>Session:</strong> {user.session}</p>
      </div>
    </div>
  );
}
