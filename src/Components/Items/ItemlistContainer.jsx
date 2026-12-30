import { useEffect, useState } from "react"
import Item from "./Item"
import banner from "../img/banner.jpg"
import { useParams } from "react-router"
import { traerJuegos } from "../../datos/tienda"




function ItemlistContainer  () {

    const [itemlist, setItem] = useState ([])

    const {gameCat} = useParams()

    useEffect(()=>{
        
        let vigente = true

        traerJuegos(gameCat).then((juegos) => vigente && setItem(juegos))

        return () => {
            vigente = false
        }

    },[gameCat])


    return(
        <div className="listContainer">
            <img className='bannerimg' src={banner} alt="banner"/>
            {
                itemlist.map((item)=><Item key={item.id} name={item.name} price={item.price} img={item.img} stocks={item.stock} id={item.id} />)
            }
        </div>
    )
}

export default ItemlistContainer