import React, { useState } from 'react'
import Header from './components/Food_Header';
import "./components/App_food.css"
import foods from './data/foods';
import FoodPost from './components/FoodPost';
import FoodItem3 from './components/FoodItem3';
import AppSearch from './components/AppSearch';

function App_food_main4() {
    const [selectedFoods, setSelectedFoods] = useState(null);
    const [searchText, setSearchText] = useState("");

    function onFoodOpenClick(theFood) {
        setSelectedFoods(theFood);
    }

    function onFoodCloseClick() {
        setSelectedFoods(null);
    }

    const filteredFoods = foods.filter((food) => {
        return food.title.includes(searchText);
    });

    const foodElement = filteredFoods.map((food, index) => {
        return <FoodItem3 key={index} food={food} onFoodClick={onFoodOpenClick} />;
    })

    let foodPost = null;
    if (!!selectedFoods) {
        foodPost = <FoodPost food={selectedFoods} onBgClick={onFoodCloseClick} />;
    }

    return (
        <div>
            <Header />
            <section>
                <div className="app-container">
                    <AppSearch value={searchText} onValueChange={setSearchText} />
                    <div className="app-grid">{foodElement}</div>
                </div>
            </section>
            {foodPost}
        </div>
    )
}

export default App_food_main4

