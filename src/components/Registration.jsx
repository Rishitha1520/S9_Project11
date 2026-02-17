import React, { useState } from 'react';
import './Registration.css';

const Registration = () => {
  const [status, setStatus] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // 👁️ Show / Hide states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Username validation
  const validateUsername = (value) => {
    setStatus(value.length >= 8);
  };

  // Submit
  const btnsubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    alert('Form Submitted Successfully');
  };

  // Reset
  const btnreset = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setStatus(false);
  };

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <h2 className="form-title">Registration</h2>

        <form onSubmit={btnsubmit}>
          <table className="form-table">
            <tbody>

              {/* Username */}
              <tr>
                <td className="label-cell">
                  <label>Username</label>
                </td>
                <td className="input-cell">
                  <input
                    type="text"
                    placeholder="Enter at least 8 characters"
                    value={username}
                    onChange={(e) => {
                      const v = e.target.value;
                      setUsername(v);
                      validateUsername(v);
                    }}
                  />

                  {username && (
                    <div style={{ color: status ? 'green' : 'red' }}>
                      {status
                        ? 'Valid username'
                        : 'Username must be at least 8 characters'}
                    </div>
                  )}
                </td>
              </tr>

              {/* Email */}
              <tr>
                <td className="label-cell">
                  <label>Email</label>
                </td>
                <td className="input-cell">
                  <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </td>
              </tr>

              {/* Password */}
              <tr>
                <td className="label-cell">
                  <label>Password</label>
                </td>

                <td className="input-cell" style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <span
                    className="eye-icon"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </span>
                </td>
              </tr>

              {/* Confirm Password */}
              <tr>
                <td className="label-cell">
                  <label>Confirm Password</label>
                </td>

                <td className="input-cell" style={{ position: 'relative' }}>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                  />

                  <span
                    className="eye-icon"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? '🙈' : '👁️'}
                  </span>

                  {confirmPassword && (
                    <div
                      style={{
                        color:
                          password === confirmPassword
                            ? 'green'
                            : 'red',
                      }}
                    >
                      {password === confirmPassword
                        ? 'Passwords match'
                        : 'Passwords do not match'}
                    </div>
                  )}
                </td>
              </tr>

              {/* Buttons */}
              <tr>
                <td colSpan="2" style={{ textAlign: 'center' }}>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={!status || password !== confirmPassword}
                  >
                    Submit
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={btnreset}
                  >
                    Reset
                  </button>
                </td>
              </tr>

            </tbody>
          </table>
        </form>
      </div>
    </div>
  );
};

export default Registration;
