import ProductListS from "@/app/components/ProductListS"
import { Suspense } from "react"
import Loading from './loading'
import styles from './products.module.css'
import Image from "next/image"

// a

const Page = () => {
  return (
    <div>
      <Image 
      src={'/unsplash.jpg'}
      alt="Alt"
      width={200}
      height={200}
      />
        {/* this only works for asynchronous functional component and typically on the server component */}
      <Suspense fallback={<Loading/>} >
        <ProductListS />
      </Suspense>

      <div>

      </div>


      {/* or */}


      
      {/* <ProductListS /> */}


    </div>
  )
}

export default Page
