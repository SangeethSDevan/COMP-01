import { useState } from "react"
import CountComponent from "./CountComponent"
import "./Hero.css"
import CartComponent from "./CartComponent"
import ImageComponent from "./ImageComponent"

interface items{
    id:number
    name:string,
    price:number,
    imgUrl:string
}

function Hero(){
    const [items,setItems]=useState<items[]>([
        {
            id:1,
            name:"Vaccum cleaner",
            price:999,
            imgUrl:"https://imgs.search.brave.com/ec31KMKE8p427mSCX1gvn-2ammMGyNU0k-O2rlQP0W8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWdz/LnNlYXJjaC5icmF2/ZS5jb20vZ2NzSTdo/dUF2MG5KbE9fY1NX/OGFzaFpibHU5cWV4/bjVtM3kwVnBTWjZH/TS9yczpmaXQ6NTAw/OjA6MDowL2c6Y2Uv/YUhSMGNITTZMeTlq/YzNNdC9kSEpwWTJ0/ekxtTnZiUzkzL2ND/MWpiMjUwWlc1MEwz/VncvYkc5aFpITXZN/akF4T0M4eC9NUzlu/Y21sa0xXTnZiSFZ0/L2JpMXliM2N1YzNa/bg"
        },
        {
            id:2,
            name:"Mobile phone",
            price:100000,
            imgUrl:"https://imgs.search.brave.com/ec31KMKE8p427mSCX1gvn-2ammMGyNU0k-O2rlQP0W8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWdz/LnNlYXJjaC5icmF2/ZS5jb20vZ2NzSTdo/dUF2MG5KbE9fY1NX/OGFzaFpibHU5cWV4/bjVtM3kwVnBTWjZH/TS9yczpmaXQ6NTAw/OjA6MDowL2c6Y2Uv/YUhSMGNITTZMeTlq/YzNNdC9kSEpwWTJ0/ekxtTnZiUzkzL2ND/MWpiMjUwWlc1MEwz/VncvYkc5aFpITXZN/akF4T0M4eC9NUzlu/Y21sa0xXTnZiSFZ0/L2JpMXliM2N1YzNa/bg"
        },
        {
            id:3,
            name:"Mobile Tablet",
            price:10000,
            imgUrl:"https://imgs.search.brave.com/ec31KMKE8p427mSCX1gvn-2ammMGyNU0k-O2rlQP0W8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWdz/LnNlYXJjaC5icmF2/ZS5jb20vZ2NzSTdo/dUF2MG5KbE9fY1NX/OGFzaFpibHU5cWV4/bjVtM3kwVnBTWjZH/TS9yczpmaXQ6NTAw/OjA6MDowL2c6Y2Uv/YUhSMGNITTZMeTlq/YzNNdC9kSEpwWTJ0/ekxtTnZiUzkzL2ND/MWpiMjUwWlc1MEwz/VncvYkc5aFpITXZN/akF4T0M4eC9NUzlu/Y21sa0xXTnZiSFZ0/L2JpMXliM2N1YzNa/bg"
        }
    ])
    const [cart,setCart]=useState<items[]>([])


    function updateCart(id:number){
        let productIndex=-1;
        for(let i=0;i<items.length;i++){
            if(items[i].id==id){
                productIndex=i;
            }
        }
        setCart((cart)=>[...cart,items[productIndex]])
        const remainingItems=items.filter((item)=>item.id!=id)
        setItems([...remainingItems])
    }

    function deleteFromCart(id:number){
        let productIndex=-1;
        for(let i=0;i<cart.length;i++){
            if(cart[i].id==id){
                productIndex=i;
            }
        }
        setItems((items)=>[...items,cart[productIndex]])
        const remainingItems=cart.filter((item)=>item.id!=id)
        setCart([...remainingItems])
    }

    return <div className="hero_section">
        <div className="hero_image">
            <CountComponent count={items&&items.length || 0}/>
        </div>
        <div className="hero_body">
            <ImageComponent cart={items} updateCart={updateCart}/>
        </div>
        <div className="hero_cart">
            <CartComponent cart={cart} deleteFromCart={deleteFromCart}/>
        </div>
    </div>
}
export default Hero