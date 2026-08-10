import React from 'react'
import "./FoodPost.css"
import '../data/foods.jsx'

function FoodPost(props) {
    const { food , onBgClick } = props;
    return (
        <div className="food-post">
            <div className="food-post-bg" onClick={onBgClick}/>
                <div className="food-post-content">
                    <img src={food.fullUrl} alt={food.title} />
            </div>
        </div>
    )
}

export default FoodPost
