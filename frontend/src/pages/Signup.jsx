import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    photo: null,
  });

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess(false);
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, photo: e.target.files[0] || null });
    setError('');
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      setIsSubmitting(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      setIsSubmitting(false);
      return;
    }

    setTimeout(() => {
      console.log('Form Data:', formData);
      setIsSubmitting(false);
      setSuccess(true);
    }, 1500);
  };

  const InputField = ({ label, type, name, placeholder, required = true, accept }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={type !== 'file' ? formData[name] : undefined}
        onChange={type === 'file' ? handleFileChange : handleChange}
        required={required}
        accept={accept}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
      />
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Sign Up</h2>

        {error && <div className="p-2 mb-4 text-sm text-red-700 bg-red-100 rounded">{error}</div>}
        {success && <div className="p-2 mb-4 text-sm text-green-700 bg-green-100 rounded">Account created successfully!</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField label="Full Name" type="text" name="name" placeholder="John Doe" />
          <InputField label="Email Address" type="email" name="email" placeholder="you@example.com" />
          <InputField label="Password" type="password" name="password" placeholder="Minimum 6 characters" />
          <InputField label="Confirm Password" type="password" name="confirmPassword" placeholder="Re-enter password" />
          <InputField label="Profile Photo (Optional)" type="file" name="photo" required={false} accept="image/*" />

          {formData.photo && (
            <p className="text-sm text-gray-500">
              Selected file: <span className="font-semibold">{formData.photo.name}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2 px-4 rounded-md shadow-md text-white text-sm font-medium transition duration-150 ease-in-out
              ${isSubmitting ? 'bg-gray-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500'}
            `}
          >
            {isSubmitting ? 'Registering...' : 'Sign Up'}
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
