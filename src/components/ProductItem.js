import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteProduct } from '../redux/actions/productActions';
import { useNavigate } from 'react-router-dom';

export default function ProductItem({ product }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleDelete = () => {
        if (window.confirm('Delete this product?')) dispatch(deleteProduct(product.id));
    };

    const handleEdit = () => navigate(`/edit/${product.id}`);

    return (
        <div className="card mb-3">
            <img
                src={product.image}
                alt={product.title}
                style={{
                    height: '500px',
                    width: '100%',
                    objectFit: 'content'
                }}
            />
            <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">₹{product.price}</p>
                <p className="card-text"><small className="text-muted">{product.category}</small></p>
                <button className="btn btn-sm btn-primary me-2" onClick={handleEdit}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={handleDelete}>Delete</button>
            </div>
        </div>
    );
}
