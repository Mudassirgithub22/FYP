import React from 'react';
import './Cart.css';
import { Link } from 'react-router-dom';



function Cart(){
    return(
        <>
        <div id="checkout-modal" className="modal">
    <div className="modal-content">
        <span className="close-button">&times;</span>
        <h2>Checkout</h2>
        <p>Customer Name: <span id="customer-name"></span></p>
        <p>Total: <span id="checkout-total"></span></p>
        <label for="payment-method">Select Payment Method:</label>
        <select id="payment-method">
            <option value="credit-card">Credit Card</option>
            <option value="paypal">Paypal</option>
            <option value="bank-transfer">Bank Transfer</option>
        </select>
        <button id="submit-order-button">Submit Order</button>
    </div>
</div>

{/* <!-- modal ends --> */}


    {/* <!-- cart starts here --> */}
    <section id="cart" className="section-p1">
        <ul id="cart-items"></ul>


         <table width="100%">
            <thead>
                <tr>
                    <td>Remove</td>
                    <td>Images</td>
                    <td>Product</td>
                    <td>Price</td>
                    <td>Quantity</td>
                    <td>Subtotal</td>
                </tr>
            </thead>
            <tbody id="pcart">
             
            
            </tbody>
        </table> 


    </section>


    <section id="checkout">
        <div id="subtotal">
            <h1>Cart Totals</h1>
            <table>
                <tr>
                    <td>Cart Subtotal</td>
                    <td>$<span id="cart_subtotal">0.00</span></td>
                </tr>
                <tr>
                    <td>Shipping</td>
                    <td>Free</td>
                </tr>
                <tr>
                    <td><strong>Total</strong></td>
                    <td><strong>$<span id="cart-total">0.00</span></strong></td>
                </tr>
            </table>
            <Link to="conform_order.html" className="btn" id="checkout-btn">Proceed to check out</Link>
        </div>
    </section>
        </>
    )
}
export default  Cart;