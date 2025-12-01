import React from 'react'

export function useSearch(search, newdata) {

    if (search !== "") {
        return newdata.filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
            || item.brand.toLowerCase().includes(search.toLowerCase())
        )
    } else {
        return newdata
    }

}


