import React from 'react'

function App_useState() {
    const [myName, setMyName] = useState("Dr.Pattaranan");
    setTimeout(() => {
        setMyName("Love Thailand");
    },3000);
    return (
        <div>
            <h1>useState</h1>
            <h1>State : {myName}</h1>
        </div>
    )
}

export default App_useState
