import React, { useState } from 'react'
import { ProductsInfo } from '../Routing/Products_info';
const AllProduct = () => {
    const [items, setItems] = useState(ProductsInfo);
    return (
        <div>
            {items.map((product) => {
                return <SingleProduct key={product.id} product={product} />
            })}
        </div>
    )
}
const SingleProduct = ({ product }) => {
    return (
        <div>
            <h3>{product.name}</h3>
            <img src={product.image} alt="NA" width="200px" height="150px" />
            <h3>{product.price}</h3>
        </div>
    )
}
export default AllProduct;
