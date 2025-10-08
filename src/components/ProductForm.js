import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, updateProduct, fetchProducts } from '../redux/actions/productActions';
import { useNavigate, useParams } from 'react-router-dom';


export default function ProductForm() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const { products } = useSelector(state => state.product);


    const [form, setForm] = useState({ title: '', price: '', category: '', image: '' });


    useEffect(() => { dispatch(fetchProducts()); }, [dispatch]);


    useEffect(() => {
        if (id && products.length) {
            const prod = products.find(p => String(p.id) === String(id));
            if (prod) setForm({ title: prod.title, price: prod.price, category: prod.category, image: prod.image });
        }
    }, [id, products]);


    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });


    const submit = (e) => {
        e.preventDefault();
        if (!form.title || !form.price || !form.category || !form.image) return alert('Please fill all fields');
        const payload = { ...form, price: Number(form.price) };
        if (id) dispatch(updateProduct(id, payload)).then(() => navigate('/'));
        else dispatch(addProduct(payload)).then(() => navigate('/'));
    };


    return (
        <div className="row justify-content-center">
            <div className="col-md-8">
                <h3>{id ? 'Edit' : 'Add'} Product</h3>
                <form onSubmit={submit}>
                    <div className="mb-3">
                        <label className="form-label">Title</label>
                        <input name="title" className="form-control" value={form.title} onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Price</label>
                        <input name="price" type="number" className="form-control" value={form.price} onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Category</label>
                        <input name="category" className="form-control" value={form.category} onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Image URL</label>
                        <input name="image" className="form-control" value={form.image} onChange={handleChange} />
                    </div>
                    <button className="btn btn-success">{id ? 'Update' : 'Add'} Product</button>
                </form>
            </div>
        </div>
    );
}