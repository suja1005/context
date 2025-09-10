import { useCart } from "../contexts/CartContext";

//If we give the variable name in capital we instruct the other developer never ever change inside the code
const PRODUCTS = [
    {id:1,name:"Laptop"},
    {id:2,name:"Mouse"},
    {id:3,name:"USB C Type"},
    {id:4,name:"Notebook"}
];

export default function Products(){
    const {addCart} =useCart(); //call the addcart from the cartContext
    return(
        <div>
            <h3>Products</h3>
        {PRODUCTS.map((P) =>(  
            <div key={P.id} style={{marginBottom:'8px'}}>
                {P.name}{"  "}
                <button onClick={() =>addCart(P)}>Add Cart</button>

            </div>
        ))
    }
        </div>
    );
}