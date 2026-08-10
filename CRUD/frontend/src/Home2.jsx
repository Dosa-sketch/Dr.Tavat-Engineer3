import React, { useEffect, useState } from "react"
import axios from "axios";


function Home2() {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:8081")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));

  });

  return (
    <div>
      {data.map((student, index) => {
        return (
          <div key={index}>
            <p>{student.id} {student.name} {student.email}</p>

          </div>
        );
      })}
    </div>
  )
}

export default Home2
