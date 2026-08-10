import React, { useState } from 'react'
import Header from './components/Food_Header';
import FoodItem2 from './components/FoodItem2';
import "./components/App_food.css"
import foods from './data/foods';
import FoodPost from './components/FoodPost';

function App_food_main3() {
    const [selectedFoods, setSelectedFoods] = useState(null);

    function onFoodOpenClick(){
        setSelectedFoods(foods[0]);
    }
    
    function onFoodCloseClick(){
        setSelectedFoods(null);
    }

    const foodElement = foods.map((food, index) =>{
        return <FoodItem2 key={index} food={food}/>;
    })

    let foodPost = null ;
    if(!!selectedFoods){
        foodPost = <FoodPost food={selectedFoods} onBgClick={onFoodCloseClick}/>;
    }

    return (
        <div>
            <Header/>
            <button onClick={onFoodOpenClick}>แสดงภาพ</button>
            <div className="app-grid">{foodElement}</div>
            {foodPost}
        </div>
    )
}

export default App_food_main3

