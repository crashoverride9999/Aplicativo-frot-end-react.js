import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  
  const [nome,setNomes] = useState([]);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
    .then(res =>{
      console.log(res.data)
      setNomes(res.data);
    })
  });
  
  return (
    <div>
    {
      nome.map(function(data){
        return(
        <div>
            <h2>{data.name} | {data.email}</h2>
        </div>
        )
      })
    }
    </div>
  );
}

export default App;