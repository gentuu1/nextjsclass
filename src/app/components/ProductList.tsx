"use client"
import axios from "axios"
import { useEffect, useState } from "react"


interface Product {
    title : string
    price: number
    image: string
}

const ProductList = () => {
    const [products, setproducts] = useState <Product[]>([])
    const [showmore, setshowmore] = useState(false)
   useEffect(()=>{
    const fetchproducts = async()=>{
        

        let res = await axios.get('https://fakestoreapi.com/products')
        setproducts(res.data)
    }
    fetchproducts()
   }, [])

   const showMo =()=>{
    if (showmore == false) {
        setshowmore(true)
    }
    else{
        setshowmore(false)
    }
   }

  return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-6 h-full bg-gray-50 ${showmore ? 'overflow-y-auto' : 'overflow-hidden'}`}>
          {products.map((product, index) => (
              <div
                  key={index}
                  className="border border-gray-200 rounded-lg shadow-sm bg-white p-4 flex flex-col items-center hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
              >
                  <img
                      src={product.image}
                      alt=""
                      className="h-40 w-40 object-contain mb-4"
                  />
                  <p className="text-gray-800 font-semibold text-center line-clamp-2">
                      {product.title}
                  </p>
                  <p className="text-green-600 font-bold mt-2">${product.price}</p>
              </div>
          ))}

          <button onClick={()=>showMo()} className="py-3 px-4 bg-black text-white absolute bottom-10 right-30 text-2xl rounded-lg hover:scale-[1.02] transition-all duration-300">{showmore? 'Show less' :'Show more'}</button>
      </div>

  )
}

export default ProductList
