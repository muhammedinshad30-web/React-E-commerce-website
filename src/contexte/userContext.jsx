import React, { createContext, useState } from 'react';

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [order, setOrder] = useState(["heloo"]);
  const [search, setSearch] = useState("");
  const [product,setProduct] = useState([]);
  const [cartData,setCartData] = useState([])
  const [buyData,setBuyData] = useState([])
  const [button,setButton] =useState("")
  
  return (
    <UserContext.Provider value={{
       order, setOrder, 
       search, setSearch, 
       product, setProduct, 
       cartData, setCartData, 
       buyData, setBuyData,
       button, setButton
        }}>
      {children}
    </UserContext.Provider>
  );
}
