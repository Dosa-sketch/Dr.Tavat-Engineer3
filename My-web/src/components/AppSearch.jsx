import React from 'react'
import './App_food.css';
function AppSearch(props) {
    const { value, onValueChange } = props;

    return (
        <div className="app-search">
            <input
                className="app_search-input"
                type="text"
                placeholder="ค้นหาข้อความ"
                value={value}
                onChange={(event) => {
                    onValueChange(event.target.value);
                }}
            />
        </div>
    );
}

export default AppSearch
