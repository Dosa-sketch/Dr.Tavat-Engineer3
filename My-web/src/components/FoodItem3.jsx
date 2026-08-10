import React from 'react'
import './App_food.css'
import '../data/foods.jsx'

function FoodItem3(props) {
    const {food ,onFoodClick }=props;
    return (
        <div className="food-item">
            <img src={food.thumbnailUrl}
            onClick={() => {
                onFoodClick(food);
            }}
            />
            <h3>{food.title}</h3>
        </div>
    )
}

export default FoodItem3
