import ProductListS from "@/app/components/ProductListS"
import { Suspense } from "react"
import Loading from './loading'

// a

const Page = () => {
  return (
    <div>
        {/* this only works for asynchronous functional component and typically on the server component */}
      <Suspense fallback={<Loading/>} >
        <ProductListS />
      </Suspense>


      {/* or */}


      
      {/* <ProductListS /> */}


    </div>
  )
}

export default Page
