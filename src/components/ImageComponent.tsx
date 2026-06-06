import Card from "./Card"
import "./Hero.css"

interface items{
    id:number
    name:string,
    price:number,
    imgUrl:string
}
function ImageComponent(props:{
    cart:items[] | undefined,
    updateCart:Function
}){
    return props.cart?
    <div className="img-comp">
        {props.cart.map((item)=><Card item={item} key={item.id} onClick={props.updateCart}/>)}
    </div>:
    <p>No products available</p>
}
export default ImageComponent