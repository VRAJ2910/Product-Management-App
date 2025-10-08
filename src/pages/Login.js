import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();


    const submit = async (e) => {
        e.preventDefault();
        // Simple auth against json-server users endpoint
        try {
            const res = await fetch('http://localhost:5000/users?username=' + encodeURIComponent(username));
            const data = await res.json();
            if (data.length && data[0].password === password) {
                localStorage.setItem('auth', JSON.stringify({ username }));
                navigate('/');
            } else {
                alert('Invalid credentials');
            }
        } catch (err) {
            alert('Server error');
            console.error(err);
        }
    };


    return (
        <div className="row justify-content-center">
            <div className="col-md-6">
                <h3>Sign In</h3>
                <form onSubmit={submit}>
                    <div className="mb-3">
                        <label className="form-label">Username</label>
                        <input className="form-control" value={username} onChange={e => setUsername(e.target.value)} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} required />
                    </div>
                    <button className="btn btn-primary">Sign In</button>
                </form>
            </div>
        </div>
    );
}