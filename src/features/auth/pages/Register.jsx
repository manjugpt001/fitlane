import { useState } from "react";
import './Register.css';

export default function Register() {
    const [message, setMessage] = useState('');
    const [nameError, setNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [formData, setFormData] = useState(
        {
            name: '',
            email: ''
        }
    )

    const formHandler = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }))
        setMessage('');
        setNameError('');
        setEmailError('');
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            setNameError("Name is required")
            return;
        }

        if (!formData.email.trim()) {
            setEmailError("Email is required")
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            setEmailError("Please enter a valid email");
            return;
        }

        try {
            const res = await fetch('http://localhost:5001/api/auth/register', {
                method: 'post',
                headers: {
                    'content-type': 'application/json',
                },
                body: JSON.stringify(formData)
            })

            if (res.ok) {
                const data = await res.json();
                console.log(data)
                setMessage('Form Sumbmitted Successfuly')
                setFormData({
                    name: '',
                    email: ''
                })
            } else {
                setMessage('error')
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
                            <input id="register-name" name="name" type="text" placeholder="Enter your full name" value={formData.name} onChange={formHandler} required aria-invalid={Boolean(nameError)} aria-describedby={nameError ? 'register-name-error' : undefined} />
                        </div>
                        {nameError && <span id="register-name-error" className="text-red-700 text-xs" role="alert">{nameError}</span>}


                        <label htmlFor="register-email">Email address</label>
                        <div className="input-wrap">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                                <path d="m4 7 8 5 8-5M5 19h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
                            </svg>
                            <input id="register-email" name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={formHandler} required />
                        </div>
                        {emailError && <span id="register-email-error" className="text-red-700 text-xs" role="alert">{emailError}</span>}


                        <button type="submit">Create account <span aria-hidden="true">→</span></button>
                    </form>

                    {message && <p className="register-message" role="status">{message}</p>}
                    <p className="sign-in-prompt">Already a member? <span>Sign in</span></p>
                </div>
            </section>
        </main>
    );
}
