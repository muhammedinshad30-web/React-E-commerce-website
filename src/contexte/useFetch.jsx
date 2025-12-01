import React, { useState, useEffect } from 'react'
import axios from 'axios';

export function useFetch(filterData) {
    const [jsonData,setJsonData] = useState([])
    const [brandData,setBrandData] = useState([])
    const [userData,setUserData] = useState([])
   
    
     
   useEffect(() => {
        axios("http://localhost:3000/products")
            .then((data) =>{ 
                setJsonData(data.data);
                setBrandData(data.data.filter((item)=>item.brand === filterData))
            })
            .catch((erorr)=>{
                console.log("product fetch data erro: ",erorr.message)
            })
    }, [])
    
    useEffect(() => {
        axios("http://localhost:3000/userdata")
            .then((data) =>{ 
                setUserData(data.data);
            })
            .catch((erorr)=>{
                console.log("user fetch data erro: ",erorr.message)
            })
    }, [])

    return {jsonData,brandData,userData,setBrandData}
}

