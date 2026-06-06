import "./Card.css"
interface items{
    id:number
    name:string,
    price:number,
    imgUrl:string
}
function Card(props:{
    item:items,
    onClick:Function
}){
    return <div className="card">
        <img src={props.item.imgUrl} alt="No Image" className="card_img"/>
        <div className="text">
            <p className="name">{props.item.name}</p>
            <p>{props.item.price} Rs.</p>
        </div>
        <button onClick={()=>props.onClick(props.item.id)}>+</button>
    </div>
}
export default Card