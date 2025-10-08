import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import PrivateRoute from './components/PrivateRoute';


function App() {
return (
<Router>
<Navbar />
<div className="container mt-4">
<Routes>
<Route path="/login" element={<Login />} />
<Route path="/" element={<PrivateRoute><ProductList /></PrivateRoute>} />
<Route path="/add" element={<PrivateRoute><ProductForm /></PrivateRoute>} />
<Route path="/edit/:id" element={<PrivateRoute><ProductForm /></PrivateRoute>} />
<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
</div>
</Router>
);
}

export default App;