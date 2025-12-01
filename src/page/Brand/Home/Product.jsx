import React, {useContext} from 'react'
import { useSearch } from '../../../logic/search'
import { useFrame } from '../../../logic/productFrame'
import { UserContext } from '../../../contexte/userContext'
import { useFetch } from '../../../contexte/useFetch'


function Product(){   
    let {search,setProduct}=useContext(UserContext)
//  fetch data from usefetch
    const {jsonData} = useFetch()

//  search method
    const searchData = useSearch(search, jsonData)
    return (
        <div>
           {useFrame(searchData,setProduct)}
        </div>
    )
}

export default Product
