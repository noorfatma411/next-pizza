import React from 'react';
import { useSelector } from 'react-redux';
import JsonData from '../data/data.json';
import MenuItem from './MenuItem';

function Menu() {
    
    const searchItem = useSelector((state) => state.cart.searchItem);

    const filteredPizzas = JsonData.data.filter((pizza) =>
        pizza.name.toLowerCase().includes(searchItem.toLowerCase())
    );

    return (
        <div className="flex gap-4 p-15 ">
            <div className="w-full grid gap-4">
                {filteredPizzas.map((pizza) => (
                    <MenuItem key={pizza.id}
                        pizza={pizza}
                    />
                ))}
            </div>
            
        </div>
    );
}

export default Menu;
