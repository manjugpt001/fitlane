import { useState } from "react";
import './Register.css';
import { RegisterRequest } from '../../../types/authTypes';
import { validateAdmin } from "../../../validators/adminValidation";

export default function Register() {
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState(
        {
            name: '',
            email: '',
            password: ''
        }
    )

    const formHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }))
        setMessage('');
        setErrors(prev => ({ ...prev, [name]: '' }));
    }

    const submitHandler = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const payload: RegisterRequest = {
            name: formData.name,
            email: formData.email,
            password: formData.password
        };

        const validationError = validateAdmin(formData);

        if (validationError) {
            setErrors({
                [validationError.field]: validationError.message
            });
            return;
        }

        try {
            const res = await fetch('http://localhost:5001/api/auth/register', {
                method: 'post',
                headers: {
                    'content-type': 'application/json',
                },
                body: JSON.stringify(payload)
            })

            const data = await res.json();

            if (res.ok) {
                setMessage('Form Sumbmitted Successfuly')
                setFormData({
                    name: '',
                    email: '',
                    password: ''
                });

            } else {
                setMessage(data.message)
            }

        } catch (err) {
            setMessage('neword error please try again')
        }
    }

    return (
        <main className="register-page">
            <section className="register-card" aria-label="Create your account">
                <div className="register-intro">
                    <div className="brand-mark" aria-hidden="true">
                        <span>F</span>
                    </div>
                    <p className="eyebrow">FITNESS MANAGEMENT</p>
                    <h1>Build a stronger routine.</h1>
                    <p className="intro-copy">
                        Join your gym community and keep every part of your fitness journey in one place.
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
                        <p className="form-kicker">WELCOME TO FITCORE</p>
                        <h2>Create your account</h2>
                        <p>Start your membership in less than a minute.</p>
                    </div>

                    <form onSubmit={submitHandler} className="register-form" noValidate>
                        <label htmlFor="register-name">Full name</label>
                        <div className="input-wrap">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                                <path d="M20 21a8 8 0 0 0-16 0M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                            </svg>
                            <input id="register-name" name="name" type="text" placeholder="Enter your full name" value={formData.name} onChange={formHandler} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'register-name-error' : undefined} />
                        </div>
                        {errors.name && <span id="register-name-error" className="text-red-700 text-xs" role="alert">{errors.name}</span>}


                        <label htmlFor="register-email">Email address</label>
                        <div className="input-wrap">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                                <path d="m4 7 8 5 8-5M5 19h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
                            </svg>
                            <input id="register-email" name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={formHandler} required />
                        </div>
                        {errors.email && <span id="register-email-error" className="text-red-700 text-xs" role="alert">{errors.email}</span>}
                        <label htmlFor="register-password">Password</label>
                        <div className="input-wrap">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                                <rect x="5" y="10" width="14" height="11" rx="2" />
                                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                                <path d="M12 14v3" />
                            </svg>
                            <input
                                id="register-password"
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={formHandler}
                                autoComplete="new-password"
                                required
                            />
                        </div>
                        {errors.password && <span id="register-password-error" className="text-red-700 text-xs" role="alert">{errors.password}</span>}


                        <button type="submit">Create account <span aria-hidden="true">→</span></button>
                    </form>

                    {message && <p className="register-message" role="status">{message}</p>}
                    <p className="sign-in-prompt">Already a member? <span>Sign in</span></p>
                </div>
            </section>
        </main>
    );
}
