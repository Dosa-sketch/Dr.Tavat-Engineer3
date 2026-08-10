import React from 'react'
import "./App_food.css";

function FoodItem2(props) {
    const { food } = props;
    return (
        <div className="food-item">
            <h4>{food.title}</h4>
            <img src={food.thumbnailUrl} />
        </div>
    )
}

export default FoodItem2
