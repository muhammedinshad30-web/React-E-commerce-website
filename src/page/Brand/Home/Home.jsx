import React, {useState} from 'react'
import Product from './Product'

function Home() { 
    return ( 
        <div>
            <div>
                <video src="intro1.MP4" autoPlay muted loop ></video>              
            </div>
            <Product/>
        </div>  
    )
}

export default Home
