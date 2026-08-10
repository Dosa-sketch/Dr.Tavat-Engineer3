import React from 'react'
import './App_pa.css'

function App_Pa2() {
    const Number = "095-418-4098";
    const Email = "soda032549@gmail.com";
    const ID = "pattarananpetchmunee";
    const internal ={
        Header2:{
            backgroundColor:'#ED1A1A' ,
            color:'#DAEB23',
            height:35}
    }
    return (
        <div>
            <h1 style={{ color: 'red'}}>Phone : <span style={{ color: 'orange' }}>{Number}</span></h1>
            <h2 style={internal.Header2}>Email : {Email}</h2>
            <p className='External3'><span className='txt1'>Id-Line: {ID}</span></p>
        </div>
    )
}

export default App_Pa2
