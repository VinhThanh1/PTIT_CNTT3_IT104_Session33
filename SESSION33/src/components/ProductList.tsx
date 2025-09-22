import React, { useState } from 'react'
import pizza from "../images/pizza.jpg"
import hamburger from "../images/Hamburger.jpg"
import bread from "../images/bread.jpg"
import cake from "../images/Cake.jpg"
import { useDispatch } from 'react-redux'

export const data = [
    {
        id: 1,
        name: "Pizza",
        images: pizza,
        description: "Pizza ảnh 1",
        quantity: 1,
        price: 25
    },
    {
        id: 2,
        name: "Hamburger",
        images: hamburger,
        description: "Hamburger ảnh 1",
        quantity: 1,
        price: 30
    },
    {
        id: 3,
        name: "Bread",
        images: bread,
        description: "Bread ảnh 1",
        quantity: 1,
        price: 35
    },
    {
        id: 4,
        name: "Cake",
        images: cake,
        description: "Cake ảnh 1",
        quantity: 1,
        price: 40
    },

]

export default function ProductList() {
    const dispatch = useDispatch()
    //state lưu quantity
    const [quantity, setQuantity] = useState<number>(1);
    // định nghĩa hàm onChange cho input
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuantity(Number(e.target.value))
    }
    // định nghĩa hàm onClick cho nút add to cart [10USD]
    const handleAddToCart = (product: any) => {
        //id và quantity
        const payload = {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity,
        }
        dispatch({
            type: "ADD",
            payload,
        });
    }
    //Dispatch yêu cầu ADD + payload {id sản phẩm...}


    return (
        <div>
            <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
                <div className="panel panel-primary">
                    <div className="panel-heading">
                        <h1 className="panel-title">List Products</h1>
                    </div>
                    <div className="panel-body" id="list-product">
                        {data.map((item: any, index: any) => {
                            return (
                                <div key={index}>
                                    <div className="media product">
                                        <div className="media-left">
                                            <a href="#">
                                                <img
                                                    className="media-object"
                                                    src={item.images}
                                                    alt=""
                                                />
                                            </a>
                                        </div>
                                        <div className="media-body">
                                            <h4 className="media-heading">{item.name}</h4>
                                            <p>
                                                {item.description}
                                            </p>
                                            <input
                                                name="quantity-product-1"
                                                type="number"
                                                defaultValue={item.quantity}
                                                onChange={handleChange}
                                            />
                                            <a data-product={item.id} className="price" onClick={()=>handleAddToCart(item)}>
                                                {item.price}USD{" "}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}


