

import ProductList from "@/app/components/ProductList"
import { Product } from "@/app/utils/type"

// asynchronous Functional Component. this can only work on server component not on client component
const ProductListS = async () => {
    const products: Product[] = await fetch('https://fakestoreapi.com/products')
        .then(res => res.json())

    return (
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-6 h-full bg-gray-50 overflow-y-auto`}>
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

        </div>
    )
}

export default ProductListS
