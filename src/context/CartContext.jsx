import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";


export const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
    //const [cartItem, setCartItem] = useState([]); in a starting 
    // ✅ initialize cart directly from localStorage
  const [cartItem, setCartItem] = useState(() => {
    const storedCart = localStorage.getItem("cartItem");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  // ✅ keep localStorage in sync whenever cart changes
  useEffect(() => {
    localStorage.setItem("cartItem", JSON.stringify(cartItem));
  }, [cartItem]);


    const addToCart = (product) => {          //starting m 1 line
        const itemInCart = cartItem.find((item) => item.id === product.id) //line 12--24 tak same product 2baar add krne pr quantity 2 dikhane ke liye h
        if (itemInCart) {
            //increase quantity if already in cart
            const updateCart = cartItem.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            );
            setCartItem(updateCart)
            toast.success('Product Quantity increased')
        } else {
            //add new item  with quantity 1
            setCartItem([...cartItem, { ...product, quantity: 1 }])
            toast.success('Product is add to Cart')
        }
        //setCartItem([...cartItem, product]) //starting 2 line addToCart m sirf 2 line thi
    }

    
    const updateQuantity =(cartItem, productId, action)=>{   //+and - ke button dabane pr cart mai item increase and decrease
        setCartItem(
            cartItem.map(item =>{
            if(item.id === productId){
                let newUnit =item.quantity;
                if(action ==='increase'){
                    newUnit = newUnit + 1 ;
                    toast.success('Quantity is increased')
                }else if(action === 'decrease'){
                    newUnit = newUnit - 1
                    toast.success('Quantity is decreased')
                }
                 return newUnit > 0 ? {...item, quantity: newUnit} : null
            }
            return item ;
        }).filter(item => item != null)   //remove the quantity 0
        )
    }


    const deleteItem =(productId) =>{
        setCartItem(cartItem.filter(item => item.id !==productId))
        toast.success('Product is deleted from cart')
    }


    return <CartContext.Provider value={{ cartItem, setCartItem, addToCart, updateQuantity, deleteItem }}>
        {children}
    </CartContext.Provider>
}


export const useCart = () => useContext(CartContext) 