import React, { useContext } from 'react'
import { useFetch } from '../../../contexte/useFetch'
import NaveBar from '../../../Components/NaveBar'
import { useSearch } from '../../../logic/search'
import { useFrame } from '../../../logic/productFrame'
import { UserContext } from '../../../contexte/userContext'


function NewBalance() {
    // fetch to product data from useFetch component
    const {brandData} = useFetch("New Balance")
    
    //  search method
    const {search} = useContext(UserContext)
    const searchData = useSearch(search, brandData)

    return (
        <div>
            <NaveBar/><br />
            <div>
                <img src="newbalance.jpg" alt="" className=' w-full mt-16' />
            </div>
            {useFrame(searchData)}
        </div>
    )
}

export default NewBalance
