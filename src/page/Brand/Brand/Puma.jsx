import React from 'react'
import {useContext} from 'react'
import { useFetch } from '../../../contexte/useFetch'
import NaveBar from '../../../Components/NaveBar'
import { useSearch } from '../../../logic/search'
import { useFrame } from '../../../logic/productFrame'
import { UserContext } from '../../../contexte/userContext'



function Puma() {
    // fetch to product data from useFetch component
    const {brandData} = useFetch("puma")
    
    //  search method
    const {search} = useContext(UserContext)
    const searchData = useSearch(search, brandData)

    return (
        <div>
            <NaveBar/> <br />
            <div>
                <img src="puma.png" alt="" className=' w-full mt-16' />
            </div>
            {useFrame(searchData)}
        </div>
    )
}

export default Puma
