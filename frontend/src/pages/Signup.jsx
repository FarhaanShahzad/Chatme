import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// ✅ Moved InputField outside to prevent re-render lag
const InputField = React.memo(function InputField({
  label,
  type,
  name,
  placeholder,
  required = true,
  accept,
  value,
  onChange,
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={type !== "file" ? value : undefined}
        onChange={onChange}
        required={required}
        accept={accept}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-gray-300 rounded-md 
                   focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 
                   transition duration-150 ease-in-out"
      />
    </div>
  );
});

function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    photo: null,
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // ✅ Live logging to console whenever user types
  useEffect(() => {
    console.log("Current form data:", formData);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
    setSuccess(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0] || null;
    setFormData((prev) => ({ ...prev, photo: file }));
    setError("");
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setSuccess(false);
  setIsSubmitting(true);

  const { name, email, password, confirmPassword } = formData;

  if (!name || !email || !password || !confirmPassword) {
    alert("All inputs are required to be filled");
    setIsSubmitting(false);
    return;
  }

  if (password !== confirmPassword) {
    setError("Passwords do not match.");
    setIsSubmitting(false);
    return;
  }

  if (password.length < 6) {
    setError("Password must be at least 6 characters.");
    setIsSubmitting(false);
    return;
  }

  try {
    const response = await fetch("http://localhost:8080/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const result = await response.json();
    console.log(result);

    if (response.ok) {
      setSuccess(true);
      alert("Account created successfully!");
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        photo: null,
      });
    } else {
      setError(result.message || "Signup failed. Please try again.");
    }
  } catch (err) {
    console.error(err);
    setError("Network error. Please check your connection.");
  }

  setIsSubmitting(false);
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Sign Up</h2>

        {error && <div className="p-2 mb-4 text-sm text-red-700 bg-red-100 rounded">{error}</div>}
        {success && (
          <div className="p-2 mb-4 text-sm text-green-700 bg-green-100 rounded">
            Account created successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="Full Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
          />
          <InputField
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Minimum 6 characters"
          />
          <InputField
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter password"
          />
          <InputField
            label="Profile Photo (Optional)"
            type="file"
            name="photo"
            required={false}
            accept="image/*"
            onChange={handleFileChange}
          />

          {formData.photo && (
            <p className="text-sm text-gray-500">
              Selected file: <span className="font-semibold">{formData.photo.name}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2 px-4 rounded-md shadow-md text-white text-sm font-medium transition duration-150 ease-in-out
              ${
                isSubmitting
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500"
              }`}
          >
            {isSubmitting ? "Registering..." : "Sign Up"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <p>Already have an account?</p>
          <Link to="/login" className="text-sm text-indigo-600 hover:text-indigo-500">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
