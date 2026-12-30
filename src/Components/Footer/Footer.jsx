import { Link } from 'react-router'

const Footer = () => {
  return (
    <footer>
        <div>
            <label>Copyright©</label>
        </div>
        <div>
            <Link to="/"><label>Volver al Inicio</label></Link>
        </div>
        <div>
            <a href='#'><label>Terminos y Condiciones</label></a>
        </div>
    </footer>
  )
}

export default Footer