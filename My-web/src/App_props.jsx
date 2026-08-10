import React from 'react'
import Rec_prop from './components/Rec_prop';
import Rec_prop2 from './components/Rec_prop2';

function App_props() {
    
    const myname="Petchmunee Pattaranan";
    let email="67016901@rbac.ac.th";
    var phone ="0954184098";
    return (
        <div>
            {/* <h1 >name :<span style={{color:'red'}}> {myname}</span></h1>
            <h2>email : {email}</h2>
            <p >phone : {phone}</p> */}
            {/* <Rec_prop name={myname} email={email} tel={phone}/> */}
            <Rec_prop2 name={myname} email={email} tel={phone}/>
        </div>
    )
}

export default App_props