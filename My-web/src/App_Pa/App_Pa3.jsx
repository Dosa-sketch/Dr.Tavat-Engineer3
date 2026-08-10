import React from 'react'
import './App_pa.css'

function App_Pa3() {
    const Address = "3/11 หมู่.3 ต.คึกคัก ";
    const Province = "พังงา";
    const Status = "โสด";
    const internal ={
        Header2:{
            backgroundColor:'#ED1A1A' ,
            color:'#DAEB23',
            height:35}
    }
    return (
        <div>
            <h1 style={{ color: '#168741'}}>Address : <span style={{ color: '#5AC483' }}>{Address}</span></h1>
            <h2 style={internal.Header2}>Province : {Province}</h2>
            <p className='External'><span className='txt1'>Status : {Status}</span></p>
        </div>
    )
}
export default App_Pa3
