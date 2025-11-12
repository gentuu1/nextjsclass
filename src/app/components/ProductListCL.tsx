'use client'

import React from 'react'
import useSWR from 'swr'
import { Product } from '../utils/type'

// ?.  Null safe Operator
// SWR is a react hook/libary that works only in client component 

const fetcher = (url: string) => fetch(url).then((res)=> res.json())

const ProductListCL = () => {
    const response = useSWR<Product[]>(
        'https://fakestoreapi.com/products',
        fetcher
    )

    if(response.isLoading){
        return 'Product is Fetching'
    }
    if(response.error){
        return 'be like say you go try again o'
    }

  return (
    <div>
      {/* {response.data?.map((each)=> <div key={each.id}></div>)} */}

      {response.data && response.data.map((each)=> <div key={each.id}>{each.title}</div>)}
    </div>
  )
}

export default ProductListCL
