import { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router";
import { CartContext } from "../Context/CartContext";


const CartWidget = () =>{
    const {cart} = useContext(CartContext)


    return(
          
        cart.length === 0?
        <>
        
        </>:
        <>
            <div>
                <Link to="/carrito" className="cartIcon"><span className="cartnum">{cart.length}</span><FontAwesomeIcon icon={faCartShopping} size="3x"/> </Link>
            </div>
        </>

    )
}

export default CartWidget