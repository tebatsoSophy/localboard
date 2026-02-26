import { useState, type ChangeEvent, type FormEvent } from 'react';
import '../styles/register.css';
import { Grid} from '@mui/material';
import { Link } from 'react-router-dom';

type FormState = {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
};

type PasswordValidations = {
  minLength: boolean;
  uppercase: boolean;
  lowercase: boolean;
  number: boolean;
  specialChar: boolean;
};

function Register() {
  const [form, setForm] = useState<FormState>({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const [passwordValidations, setPasswordValidations] = useState<PasswordValidations>({
    minLength: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
    setSuccess("");

    if (name === "password") {
      setPasswordValidations({
        minLength: value.length >= 8, 
        uppercase: /[A-Z]/.test(value),
        lowercase: /[a-z]/.test(value),
        number: /[0-9]/.test(value),
        specialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value),
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    
    const isPasswordStrong = Object.values(passwordValidations).every(Boolean);
    if (!isPasswordStrong) {
      setError("Password does not meet all requirements");
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address");
      return;
    }
    
    setSuccess("Account created successfully!");
    
    console.log("Form data:", form);
    
    // Reset form after successful submission
    setTimeout(() => {
      setForm({
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
      });
      setSuccess("");
    }, 3000);
  };

  return (

      <Grid container className="signup-container"  sx={{ gap: 0 }}>
        {/* Left side - Register Form (White) */}
        <Grid size={6} className="register-form">
          <h1 className="register-title">Create Account</h1>
          
          {error && (
            <div className="error-message">
              <span>⚠️</span>
              {error}
            </div>
          )}
          
          {success && (
            <div className="success-message">
              <span>✓</span>
              {success}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="john@example.com"
                autoComplete="email"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Username</label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="john_doe"
                autoComplete="username"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Create a strong password"
              />
              
              <div className="password-validation">
                <p className="validation-title">Password Requirements:</p>
                <ul className="validation-list">
                  <li className={`validation-item ${passwordValidations.minLength ? 'validation-valid' : 'validation-invalid'}`}>
                    <span className="validation-icon">{passwordValidations.minLength ? '✓' : '○'}</span>
                    At least 8 characters
                  </li>
                  <li className={`validation-item ${passwordValidations.uppercase ? 'validation-valid' : 'validation-invalid'}`}>
                    <span className="validation-icon">{passwordValidations.uppercase ? '✓' : '○'}</span>
                    One uppercase letter (A-Z)
                  </li>
                  <li className={`validation-item ${passwordValidations.lowercase ? 'validation-valid' : 'validation-invalid'}`}>
                    <span className="validation-icon">{passwordValidations.lowercase ? '✓' : '○'}</span>
                    One lowercase letter (a-z)
                  </li>
                  <li className={`validation-item ${passwordValidations.number ? 'validation-valid' : 'validation-invalid'}`}>
                    <span className="validation-icon">{passwordValidations.number ? '✓' : '○'}</span>
                    One number (0-9)
                  </li>
                  <li className={`validation-item ${passwordValidations.specialChar ? 'validation-valid' : 'validation-invalid'}`}>
                    <span className="validation-icon">{passwordValidations.specialChar ? '✓' : '○'}</span>
                    One special character (!@#$%...)
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Re-enter your password"
              />
              {form.password && form.confirmPassword && form.password !== form.confirmPassword && (
                <p className="password-match-error">
                  <span>⚠️</span>
                  Passwords do not match
                </p>
              )}
            </div>
            
            <button type="submit" className="submit-button">
              Create Account
            </button>
          </form>
          
          <div >
            <p>By creating an account, you agree to our <a href="/terms" 
          >Privacy Policy</a></p>
          </div>


          <div className="arrow-container">
          <div className="arrow float-arrow">
            <svg className="arrow-icon" viewBox="0 0 24 24">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
            </svg>
            <span className="arrow-text">Welcome Back!</span>
          </div>
        </div>
        </Grid>

        {/* Right side - Login Info (Purple) */}
        <Grid size={6}>
          <div className="login-info">
            <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
              <h1>Welcome Back!</h1>
              <h2>Already have an account?</h2>
              <p>
                Sign in to access your personalized dashboard and continue managing your tasks efficiently.
              </p>
              <Link to="/login" >
                <button className="info-button">Sign In Now</button>
              </Link>
              <div >
                <p>✓ Access all features immediately</p>
                <p>✓ Sync across all your devices</p>
                <p>✓ Priority customer support</p>
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

  );
}

export default Register;