import { FETCH_PRODUCTS, ADD_PRODUCT, UPDATE_PRODUCT, DELETE_PRODUCT, SET_LOADING } from '../types';


const API = 'http://localhost:5000/products';


export const setLoading = (loading) => ({ type: SET_LOADING, payload: loading });


export const fetchProducts = () => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const res = await fetch(API);
        const data = await res.json();
        dispatch({ type: FETCH_PRODUCTS, payload: data });
    } catch (err) {
        console.error(err);
    } finally {
        dispatch(setLoading(false));
    }
};


export const addProduct = (product) => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(product) });
        const data = await res.json();
        dispatch({ type: ADD_PRODUCT, payload: data });
    } catch (err) { console.error(err); } finally { dispatch(setLoading(false)); }
};


export const updateProduct = (id, product) => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        const res = await fetch(`${API}/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(product) });
        const data = await res.json();
        dispatch({ type: UPDATE_PRODUCT, payload: data });
    } catch (err) { console.error(err); } finally { dispatch(setLoading(false)); }
};


export const deleteProduct = (id) => async (dispatch) => {
    dispatch(setLoading(true));
    try {
        await fetch(`${API}/${id}`, { method: 'DELETE' });
        dispatch({ type: DELETE_PRODUCT, payload: id });
    } catch (err) { console.error(err); } finally { dispatch(setLoading(false)); }
};