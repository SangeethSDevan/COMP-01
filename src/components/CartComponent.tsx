import "./CartComponent.css"
interface items{
    id:number
    name:string,
    price:number,
    imgUrl:string
}
function CartComponent(props:{
    cart:items[],
    deleteFromCart:Function
}){
    let total=0;
    for(let i=0;i<props.cart.length;i++){
        total+=props.cart[i].price
    }
    return props.cart?
    <div>
        <p>Added items: {props.cart.length}</p>
        <ul>
            {props.cart.map((item)=><div className="cart-item">
                <p>{item.name} - ({item.price} Rs.)</p>
                <button onClick={()=>props.deleteFromCart(item.id)}>-</button>
            </div>)}
        </ul>
        <p>Total Price :{total}</p>
    </div>
    :
    <p>Cart is empty</p>
}
export default CartComponent