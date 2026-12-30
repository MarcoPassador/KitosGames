import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router'
import ItemDetail from './ItemDetail'
import { traerJuego } from '../../datos/tienda'

const ItemDetailContainer = () => {

    

    const [itemdet, setList] = useState({})

    const {gameId} = useParams()

    useEffect(()=>{
        
        traerJuego(gameId).then((juego) => setList(juego ?? {}))

    },[gameId])

    return (
      <div className='containerDetail'>
        <ItemDetail name ={itemdet.name} img={itemdet.img} prices={itemdet.price} detail={itemdet.detail} stock = {itemdet.stock} id ={itemdet.id}/>
      </div>
      
  )
}

export default ItemDetailContainer