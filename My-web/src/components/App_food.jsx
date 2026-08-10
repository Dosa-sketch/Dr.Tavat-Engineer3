import React from 'react'
import Header from './Food_Header'
import './App_food.css'
import FoodItem from './FoodItem'

function App_food() {
    return (
        <div>
            <Header/>
            <div className="app-grid">
                <FoodItem title="Food Item 1" thumbnailUrl="/img/g-1-sm.jpg"/>
                <FoodItem title="Food Item 2" thumbnailUrl="/img/g-2-sm.jpg"/>
                <FoodItem title="Food Item 3" thumbnailUrl="/img/g-3-sm.jpg"/>
                <FoodItem title="Food Item 4" thumbnailUrl="/img/g-4-sm.jpg"/>
            </div>
        </div>
    )
}

export default App_food
