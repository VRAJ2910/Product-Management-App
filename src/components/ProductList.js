import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/actions/productActions';
import ProductItem from './ProductItem';


export default function ProductList() {
    const dispatch = useDispatch();
    const { products, loading } = useSelector(state => state.product);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('none');


    useEffect(() => { dispatch(fetchProducts()); }, [dispatch]);


    const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))]


    const filtered = products
        .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
        .filter(p => category === 'all' ? true : p.category === category)
        .sort((a, b) => {
            if (sort === 'low') return a.price - b.price;
            if (sort === 'high') return b.price - a.price;
            return 0;
        });


    return (
        <div>
            <h3>Products</h3>
            <div className="row mb-3">
                <div className="col-md-4"><input className="form-control" placeholder="Search" value={search} onChange={e => setSearch(e.target.value)} /></div>
                <div className="col-md-3">
                    <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div className="col-md-3">
                    <select className="form-select" value={sort} onChange={e => setSort(e.target.value)}>
                        <option value="none">Sort</option>
                        <option value="low">Price: Low to High</option>
                        <option value="high">Price: High to Low</option>
                    </select>
                </div>
            </div>


            {loading ? <p>Loading...</p> : (
                <div className="row">
                    {filtered.map(p => (
                        <div className="col-md-4" key={p.id}>
                            <ProductItem product={p} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}