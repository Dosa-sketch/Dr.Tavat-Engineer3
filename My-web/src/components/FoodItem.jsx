import React from 'react'
import './App_food.css'

function FoodItem(props) {
    const {title,thumbnailUrl}=props;
    return (
        <div className="food-item">
            <img src={thumbnailUrl} />
            <h3>{title}</h3>
        </div>
    )
}

export default FoodItem
