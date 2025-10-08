import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate();
    const isAuth = !!localStorage.getItem('auth');

    const logout = () => {
        localStorage.removeItem('auth');
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <img 
                        src="https://cdn.dribbble.com/userupload/14653856/file/original-f7d73ab86bf30c427b1330b1d1f248a0.jpg?resize=400x0" 
                        alt="Logo" 
                        className="me-2" 
                        style={{ height: '35px', width: '35px', objectFit: 'cover', borderRadius: '5px' }} 
                    />
                    Product App
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="nav">
                    <ul className="navbar-nav me-auto">
                        {isAuth && (
                            <>
                                <li className="nav-item"><Link className="nav-link" to="/">Products</Link></li>
                                <li className="nav-item"><Link className="nav-link" to="/add">Add Product</Link></li>
                            </>
                        )}
                    </ul>
                    <ul className="navbar-nav ms-auto">
                        {!isAuth ? (
                            <li className="nav-item"><Link className="nav-link" to="/login">Sign In</Link></li>
                        ) : (
                            <li className="nav-item"><button className="btn btn-outline-light" onClick={logout}>Sign Out</button></li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}
