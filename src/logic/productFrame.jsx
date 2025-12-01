import React from 'react'
import { NavLink } from 'react-router-dom'

export function useFrame(sarch, set) {
  function deteal(a) {
    set(a)
  }

  return (
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5 gap-y-10 p-4 md:p-8 '>
      
      {sarch.map((item) => (
        <div key={item.id} className='bg-white rounded-lg shadow-md p-3 hover:shadow-lg transition-shadow'>
          <NavLink to={`/deteals/${item.id}`}>
            
            {/* Image */}
            <div className='w-full aspect-square overflow-hidden rounded-md'>
              <img 
                src={item.image} 
                alt="shoes" 
                className='w-full h-full object-cover hover:scale-105 transition-transform duration-300'
              />
            </div>

            {/* Content */}
            <div className='mt-3'>
              <p className='text-sm font-semibold text-gray-800'>{item.brand}</p>
              <p className='text-xs text-gray-600 mt-1'>{item.name}</p>
              
              {/* <button 
                onClick={(e) => {
                  e.preventDefault()
                  deteal(item)
                }}
                className='w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded mt-3 transition-colors'
              >
                VIEW
              </button> */}
            </div>
            
          </NavLink>
        </div>
      ))}

    </div>
  )
}