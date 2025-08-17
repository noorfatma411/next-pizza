import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPizzas } from '../redux/pizzaSlice';
import MenuItem from './MenuItem';

function Menu() {
    const dispatch = useDispatch();

    const { items: pizzas, loading, error } = useSelector((state) => state.pizzas);

    const searchItem = useSelector((state) => state.cart.searchItem);

    useEffect(() => {
        dispatch(fetchPizzas());
    }, [dispatch]);


    const filteredPizzas = pizzas.filter((pizza) =>
        pizza.name.toLowerCase().includes(searchItem.toLowerCase())
    );

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="flex gap-4 p-15">
            <div className="w-full grid gap-4">
                {filteredPizzas.map((pizza) => (
                    <MenuItem key={pizza.id} pizza={pizza} />
                ))}
            </div>
        </div>
    );
}

export default Menu;
