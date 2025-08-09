import { NavLink, useNavigate } from "react-router-dom";
import { useTokenDispatch } from "../Providers/token.context";
import { TypeToken } from "../Hooks/token.hook";


export default function Navbar() {

  const tokenDispatch = useTokenDispatch()
  const navigate = useNavigate()

  const handleSignOut = ()=>{
    tokenDispatch({type:TypeToken.guardar, payload:''})
    navigate('/')
  }

  return (
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Navbar</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link" aria-current="page" to="/main">Inicio</NavLink>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Usuarios
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <NavLink className="dropdown-item" to="usuarios/pacientes">
                    <i className="fa-solid fa-bed"></i> Pacientes
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="usuarios/doctores">
                      <i className="fa-solid fa-user-doctor-hair"></i> Doctores
                    </NavLink>
                  </li>
                  <li><NavLink className="dropdown-item" to="usuarios/registro">Registrar</NavLink></li>
                </ul>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="#" onClick={ handleSignOut }>salir</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    
  )
}
