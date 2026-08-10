import React from 'react'
import Header from './components/Food_Header';
import FoodItem2 from './components/FoodItem2';
import "./components/App_food.css"
import foods from './data/foods';

function App_food_main() {
    const foodElement = foods.map((food, index) =>{
        return <FoodItem2 key={index} food={food}/>;
    })
    return (
        <div>
            <Header/>
            <div className="app-grid">{foodElement}</div>
        </div>
    )
}

export default App_food_main

