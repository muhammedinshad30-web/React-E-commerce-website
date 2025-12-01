import React, {useContext} from 'react'
import NaveBar from '../../../Components/NaveBar';
import { useSearch } from '../../../logic/search';
import { useFrame } from '../../../logic/productFrame';
import { UserContext } from '../../../contexte/userContext';
import { useFetch } from '../../../contexte/useFetch';


function Adidas() {
  // fetch to product data from useFetch component
  const {brandData} = useFetch("Adidas")
  
  // search method
  const {search} = useContext(UserContext)
  const searchData = useSearch(search, brandData)
  
  return (
    <div>
      <NaveBar/><br />
      <div>
        <img src="adidas.png" alt="" className=' w-full mt-16'/>
      </div>
      {useFrame(searchData)}
    </div>
  )
}

export default Adidas
