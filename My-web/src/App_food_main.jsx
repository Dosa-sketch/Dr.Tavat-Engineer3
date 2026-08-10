import React from 'react'
import Header from './components/Food_Header';
import FoodItem2 from './components/FoodItem2';
import "./components/App_food.css"
const foods = [
    {
        title: "Menu 1",
        thumbnailUrl:"/img/g-1-sm.jpg",
    },
    {
        title: "Menu 2",
        thumbnailUrl:"/img/g-2-sm.jpg",
    },
    {
        title: "Menu 3",
        thumbnailUrl:"/img/g-3-sm.jpg",
    },
    {
        title: "Menu 4",
        thumbnailUrl:"/img/g-4-sm.jpg",
    },
];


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

