import { useState } from "react";
import { studentRegister } from "../API/Api";

export default function RegisterForm({ onRegisterSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    program: "",
    session: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const res = await studentRegister(form);
      setSuccess(res.message || "Registered successfully");
      onRegisterSuccess(); // callback to parent
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className="border p-2 w-full rounded" required />
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border p-2 w-full rounded" required />
      <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} className="border p-2 w-full rounded" required />
      <input type="text" name="program" placeholder="Program" value={form.program} onChange={handleChange} className="border p-2 w-full rounded" required />
      <input type="text" name="session" placeholder="Session" value={form.session} onChange={handleChange} className="border p-2 w-full rounded" required />
      <button className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700">Register</button>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      {success && <p className="text-green-500 text-sm">{success}</p>}
    </form>
  );
}
