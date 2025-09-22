import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { Product } from '../interface/interface';

interface QuantityItem {
    id: number,
    quantity: number,
}

export default function Cart() {
    const dispatch = useDispatch()
    const result: Product[] = useSelector((data: any) => {
        console.log("cart", data);
        return data.cart
    })

    //Tạm lưu số lưuonjg
    const [quantities, setQuantities] = useState<QuantityItem[]>([]);

    const handleChangeQuantity = (id: number, value: number) => {
        setQuantities(prev => {
            const exist = prev.find(q => q.id === id)
            if (exist) {
                // Nếu đã có thì cập nhật lại quantity
                return prev.map(q => q.id === id ? { ...q, quantity: value } : q)
            } else {
                // Nếu chưa có thì thêm mới
                return [...prev, { id, quantity: value }]
            }
        })
    }

    const handleUpdate = (id: number) => {
        const quantityItem = quantities.find(q => q.id === id);
        if (!quantityItem) {
            alert("Vui lòng nhập số lượng trước khi update!");
            return;
        }

        if (quantityItem.quantity <= 0) {
            alert("Số lượng phải lớn hơn 0");
            return;
        }

        dispatch({
            type: "UPDATE",
            payload: {
                id,
                quantity: quantityItem.quantity
            }
        });
    }

    // ====================================================================================
    const handleDelete = (id: number) => {
        if (window.confirm("Bạn có chắc muốn xóa sản phẩm này không")) {
            dispatch({
                type: "DELETE",
                payload: id
            })
        }
    }

    return (
        <div>
            <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
                <div className="panel panel-danger">
                    <div className="panel-heading">
                        <h1 className="panel-title">Your Cart</h1>
                    </div>
                    <div className="panel-body">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th className='width="4%"'>STT</th>
                                    <th>Name</th>
                                    <th className='width="15%"'>Price</th>
                                    <th className='width="4%"'>Quantity</th>
                                    <th className='width="25%"'>Action</th>
                                </tr>
                            </thead>
                            <tbody id="my-cart-body">
                                {result.length === 0 ? (
                                    <tr>
                                        <td colSpan={5}>
                                            Empty product in your cart
                                        </td>
                                    </tr>
                                ) : (
                                    result.map((item: Product, index: number) => {
                                        return (
                                            <tr key={index}>
                                                <th scope="row">{index + 1}</th>
                                                <td>{item.name}</td>
                                                <td>{item.price} USD</td>
                                                <td>
                                                    <input
                                                        name="cart-item-quantity-1"
                                                        type="number"
                                                        value={quantities.find(q => q.id === item.id)?.quantity ?? item.quantity}
                                                        onChange={(e) => handleChangeQuantity(item.id, Number(e.target.value))}
                                                    />
                                                </td>
                                                <td>
                                                    <a
                                                        className="label label-info update-cart-item"
                                                        data-product=""
                                                        onClick={() => handleUpdate(item.id)}
                                                    >
                                                        Update
                                                    </a>
                                                    <a
                                                        className="label label-danger delete-cart-item"
                                                        data-product=""
                                                        onClick={() => handleDelete(item.id)}
                                                    >
                                                        Delete
                                                    </a>
                                                </td>
                                            </tr>
                                        )
                                    }
                                    )
                                )}
                            </tbody>
                            <tfoot id="my-cart-footer">
                                <tr>
                                    <td colSpan={4}>
                                        There are <b>{result.length}</b> items in your shopping cart.
                                    </td>
                                    <td colSpan={2} className="total-price text-left">
                                        {result.reduce((total: number, curr: Product) => {
                                            return total + curr.price * curr.quantity
                                        }, 0).toLocaleString()}{' '} USD

                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
                <div className="alert alert-success" role="alert" id="mnotification">
                    Add to cart successfully
                </div>
            </div>
        </div>
    )
}
