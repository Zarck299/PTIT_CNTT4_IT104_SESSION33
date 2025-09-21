import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/store";
import { increment, decrement, removeFromCart } from "../store/reducer/reducerCart";
import { useState } from "react";
export default function ShoppingCart() {
    const cart = useSelector((state: RootState) => state.cart.cart);
    const dispatch = useDispatch();
    const [showModal, setShowModal] = useState(false);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const handleDeleteClick = (id: number) => {
        setDeleteId(id);
        setShowModal(true);
    };

    const confirmDelete = () => {
        if (deleteId !== null) {
            dispatch(removeFromCart({ id: deleteId }));
            alert("Delete cart successfully");
        }
        setShowModal(false);
    };
    return (
        <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
            <div className="panel panel-danger">
                <div className="panel-heading">
                    <h1 className="panel-title">Your Cart</h1>
                </div>
                <div className="panel-body">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>STT</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody id="my-cart-body">
                            {cart.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center">
                                        Empty product in your cart
                                    </td>
                                </tr>
                            ) : (
                                cart.map((item, index) => (
                                    <tr key={item.id}>
                                        <td>{index + 1}</td>
                                        <td>{item.title}</td>
                                        <td>{item.price} USD</td>
                                        <td>
                                            <button
                                                onClick={() => dispatch(decrement({ id: item.id }))}
                                            >
                                                -
                                            </button>
                                            {item.quantity}
                                            <button
                                                onClick={() => dispatch(increment({ id: item.id }))}
                                            >
                                                +
                                            </button>
                                        </td>
                                        <td>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleDeleteClick(item.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                        {cart.length > 0 && (
                            <tfoot id="my-cart-footer">
                                <tr>
                                    <td colSpan={4}>
                                        There are <b>{cart.length}</b> items in your shopping cart.
                                    </td>
                                    <td colSpan={2} className="total-price text-left">
                                        {cart.reduce((acc, item) => acc + item.price * item.quantity, 0)}{" "}
                                        USD
                                    </td>
                                </tr>
                            </tfoot>
                        )}
                    </table>
                </div>
            </div>
            {showModal && (
                <div className="modal fade in" style={{ display: "block" }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h4 className="modal-title">Confirm Delete</h4>
                            </div>
                            <div className="modal-body">
                                <p>Are you sure you want to delete this item?</p>
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-default" onClick={() => setShowModal(false)}>
                                    Cancel
                                </button>
                                <button className="btn btn-danger" onClick={confirmDelete}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
