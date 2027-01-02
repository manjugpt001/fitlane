import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    validateEmail,
    validatePassword
} from '../../../shared/utils/validations';
import './Register.css';
import './Login.css';

export const Login = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [errors, setErrors] = useState({
        email: '',
        password: ''
    });

    const [successMessage, setSuccessMessage] = useState('');

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        setErrors(prev => ({ ...prev, [name]: '' }));
        setSuccessMessage('')
    }

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();


        const validationErrors = {
            email: validateEmail(formData.email),
            password: validatePassword(formData.password)
        };

        setErrors(validationErrors);

        if (validationErrors.email || validationErrors.password) {
            return;
        }


        const res = await fetch('http://localhost:5001/api/auth/login',
            {
                method: 'POST',
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                })
            })

        const data = await res.json()

        setSuccessMessage(data.message)

        if (res.ok) {
            navigate('/dashboard')
        }
    };

    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className="register-page login-page">
            <section className="register-card" aria-label="Log in to your account">
                <div className="register-intro">
                    <div className="brand-mark" aria-hidden="true">
                        <span>F</span>
                    </div>
                    <p className="eyebrow">FITNESS MANAGEMENT</p>
                    <h1>Keep your momentum going.</h1>
                    <p className="intro-copy">
                        Pick up where you left off and stay connected to every part of your fitness journey.
                    </p>
                    <div className="intro-stats" aria-label="Platform benefits">
                        <div>
                            <strong>01</strong>
                            <span>Track your progress</span>
                        </div>
                        <div>
                            <strong>02</strong>
                            <span>Stay consistent</span>
                        </div>
                    </div>
                </div>

                <div className="register-form-wrap">
                    <div className="form-heading">
                        <p className="form-kicker">WELCOME BACK</p>
                        <h2>Log in to Fitcore</h2>
                        <p>Continue your fitness journey in a few seconds.</p>
                    </div>

                    <form noValidate onSubmit={handleSubmit} className="register-form login-form">
                        <label htmlFor="login-email">Email address</label>
                        <div className="input-wrap">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                                <path d="m4 7 8 5 8-5M5 19h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
                            </svg>
                            <input id="login-email" name="email" type="email" value={formData.email} placeholder="you@example.com" autoComplete="email" required onChange={onChangeHandler} />

                        </div>
                        {errors.email && (<span className="text-xs text-red-700">{errors.email} </span>)}                        <label htmlFor="login-password">Password</label>
                        <div className="input-wrap login-password-wrap">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                                <rect x="5" y="10" width="14" height="11" rx="2" />
                                <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
                            </svg>
                            <input id="login-password" name="password" value={formData.password} type={showPassword ? 'text' : 'password'} placeholder="Enter your password" autoComplete="current-password" required onChange={onChangeHandler} />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword((visible) => !visible)}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                aria-pressed={showPassword}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                        {errors.password && (<span className="text-xs text-red-700">{errors.password} </span>)}


                        <button type="submit">Log in <span aria-hidden="true">→</span></button>
                    </form>

                    {successMessage && <p className="register-message" role="status">{successMessage}</p>}

                    <p className="login-prompt">
                        New to Fitcore? <Link to="/register">Create an account</Link>
                    </p>
                </div>
            </section>
        </main >
    );
};
