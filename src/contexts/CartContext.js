import { createContext, useContext, useState } from "react";
//create a box
const CartContext = createContext();
//provider Function to store and share to other components
export function CartProvider({children}){
    //global state
    const[cart,setCart] = useState([]);

    //function to add producrs in cart
    function addCart(product){
        setCart((prevCart) =>{
            const alreadyInCart = prevCart.some((item) => item.id ===product.id);
            if(alreadyInCart) return prevCart;
            return[...prevCart,product]
        })
    }
    //remove function
    function removeFromCart(id){
        setCart((prevCart) => prevCart.filter((item) =>item.id !== id));
    }
    return(
        <CartContext.Provider value={{cart,addCart,removeFromCart}}>
            {children}
        </CartContext.Provider>

    );
}
export function useCart(){
    return useContext(CartContext);
}