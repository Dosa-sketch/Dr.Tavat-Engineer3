// const express = require('express');//เรียก express มาใช้งาน
// const app = express();
import express from 'express'; //เรียก express มาใช้งาน
import cors from 'cors';//เรียก cors มาใช้งาน
import mysql from 'mysql'; //เรียก mysql มาใช้งาน

const app = express(); //สร้างตัวแปร app เพื่อใช้งาน express
app.use(cors());//ใช่งาน cors
app.use(express.json());//ใช้งาน express json

//เชื่อมต่อฐานข้อมูล mysql
const db = mysql.createConnection({
    host: "localhost",
    user:"root",
    password:"67016901",
    database:"crud",
})

app.get("/", (req,res)=>{
    const sql = "SELECT * FROM student";
    db.query(sql,(err,result) => {
        if (err)return res.json({ Message :"Error inside server"});
        return res.json(result);
    })
})
app.listen(8081, () => {
    console.log('Server is running on port 8081')
});
