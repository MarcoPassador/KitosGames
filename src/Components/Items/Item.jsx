import { Link } from 'react-router'
import ItemCounter from './ItemCounter'

function Item ({name, price, img, stocks, id}) {


  

  return (
    <div className="itemDiv">
            <img src={img} alt="portada"/>
            <h3>{name}</h3>
            <p>$ {price}</p>
            
            <ItemCounter max={stocks} name={name} prices={price} id={id} img={img}/>


            <Link  className='detailLink' to={`/detalle/${id}`}><span>Ver más</span></Link>
            
    </div>
  )
}

export default Item