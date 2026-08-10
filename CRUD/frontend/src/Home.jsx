import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
    const [data, setData] = useState([]);
    useEffect(() => {
        axios
            .get("http://localhost:8081")
            .then((res) => setData(res.data))
            .catch((err) => console.log(err));
    });

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-primary">
            <div className="w-80 bg-white rounded p-3">
                <h2>Student List</h2>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((student, index) => {
                            return (
                                <tr key={index}>
                                    <td>{student.id}</td>
                                    <td>{student.name}</td>
                                    <td>{student.email}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Home;