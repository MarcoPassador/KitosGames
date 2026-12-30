import { useContext, useState } from 'react'
import { Link } from 'react-router'
import { crearOrden } from '../../datos/tienda'
import { CartContext } from '../Context/CartContext'
import swal from 'sweetalert'

const Checkout = () => {

    
    const {cart, limpiarCarrito} = useContext(CartContext)

    const totalprice = cart.reduce((total, item) => total + item.subtot, 0)

    

    const [datos, setDatos] = useState({
        nombre: "",
        apellido:"",
        email:""
})

const generarOrden = async () =>{

    const orden = {
        comprador: {datos},
        item: cart,
        total: totalprice
    }

    const idOrden = await crearOrden(orden)
    

    swal({
        title:`Gracias con comprar con nosotros, ${datos.nombre}, tu id de orden es ${idOrden}`,
        icon:"success",
        button:"Ok"
      })

      limpiarCarrito()
        
    
    
}

    const enviarDatos = (e) =>{
        e.preventDefault()

        if (datos.nombre.length < 2){
            alert("Nombre invalido")
            return
        }

        if (datos.apellido.length < 2){
            alert("Apellido invalido")
            return
        }

        if(datos.email.length < 5){
            alert("Email invalido")
            return
        }

        generarOrden()


        
}
    

    const inputChange = (e) => {
        setDatos({
            ...datos,
            [e.target.name]: e.target.value
        })

    }




  return (
    <div className='divCheck'>
        <h2>Checkout</h2>

        {
            cart.length === 0 ?
            <>
                <div className="divFormA">
                    <h2>Su carrito de compras esta vacio</h2>
                    <Link to="/"><button  className='counterCart'>Volver a comprar</button></Link>
                </div>
            
            </>:
            <>
                    <div className='divForm'>
                    <h3 className='tituCheck'>Ingrese sus datos</h3>
                    <form action="" className="formCheck" onSubmit={enviarDatos}>
                        <div className="inputCheck">
                            {/* <label>Nombre</label> */}
                            <input type="text" name='nombre' placeholder="Ingresar nombre" className="inputsCheck" value={datos.nombre} onChange={inputChange}/>
                        </div>
                        <div className="inputCheck">
                            {/* <label>Apellido</label> */}
                            <input type="text" name="apellido" placeholder="Ingresar apellido" className="inputsCheck" value={datos.apellido} onChange={inputChange}/>
                        </div>
                        <div className="inputCheck">
                            {/* <label>Email</label> */}
                            <input type="email" name="email" placeholder="Ingresar email" className="inputsCheck" value={datos.email} onChange={inputChange}/>
                        </div>
                            <input type="submit" value="Finalizar" className="btnCheck" id="btnCheck"/>
                    </form>
                    <div className="divResu">
                        <h3>Su resumen de compra:</h3>
                        {cart.map((el)=>
                                <div className='resuCheck' key={el.id}>
                                    <label><b>Nombre :</b>{el.name}</label>
                                    <label><b>Cantidad: </b>{el.count}</label>
                                    <label><b>Subtotal: </b>$ {el.subtot}</label>
                                </div>
                        )}
                    </div>
                </div>
            
            
            
            </>

        }
        

        
    </div>
  )
}

export default Checkout