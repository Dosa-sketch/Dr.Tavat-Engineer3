import React from 'react'
import './App_pa.css'

function App_Pa1() {
    const name = "ภัทรนันท์ เพ็ชรมุณี";
    const nickname = "Tiger";
    const sport = "E-sport";
    const internal ={
        Header2:{
            backgroundColor:'#9753E0 ' , 
            color:'#DAEB23',
            height:35}
    }
    return (
        <div >
            <h1 style={{ color: '#6E1F94'}}>Name : <span style={{ color: '#B974DB' }}>{name}</span></h1>
            <h2 style={internal.Header2}>{nickname}</h2>
            <p className='External'><span className='txt1'>Favorite sport : {sport}</span></p>
        </div>
    )
}
export default App_Pa1
