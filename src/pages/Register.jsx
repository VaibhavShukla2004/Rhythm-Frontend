import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    age: "",
    securityAnswer: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", {
        ...form,
        age: Number(form.age) // ensure number
      });

      navigate("/login");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-2xl mb-4">Register</h2>

        <input
          name="name"
          placeholder="Name"
          className="w-full mb-3 p-2 border rounded"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          className="w-full mb-3 p-2 border rounded"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border rounded"
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          className="w-full mb-3 p-2 border rounded"
          onChange={handleChange}
        />

        <input
          name="securityAnswer"
          placeholder="Security Answer"
          className="w-full mb-4 p-2 border rounded"
          onChange={handleChange}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-gray-700 text-white py-2 rounded"
        >
          Register
        </button>
      </div>
    </div>
  );
}