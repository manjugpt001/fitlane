import { useState } from "react";

export default function Register() {
    const [message, setMessage] = useState('');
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
    }

    const submitHandler = async (e) => {
        e.preventDefault();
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
        <>
            <form onSubmit={submitHandler}>
                <h1>Register</h1>
                <input name="name" type="text" value={formData.name} onChange={formHandler} />
                <input name="email" type="email" value={formData.email} onChange={formHandler} />
                <button type="submit">Submit</button>
            </form>
            {message && <p>{message}</p>}
        </>
    );
}