import { Route, Routes } from "react-router-dom"
import { Fragment } from "react/jsx-runtime"
import Home from "./views/Home"

import Layout from "./views/Layout"
import Principal from "./views/Principal"
import Usuarios from "./views/Usuarios/Usuarios"
import Pacientes from "./views/Usuarios/Pacientes"
import Doctores from "./views/Usuarios/Doctores"
import Registro from "./views/Usuarios/Registro"
import RouterProtect from "./Components/RouterProtect"


function App() {
  

  return (
    <Fragment>
      <Routes>
        <Route index element={<Home />} />

        <Route path="main" element={
                                      <RouterProtect>
                                        <Layout />
                                      </RouterProtect> 
                                        
                                    } >
          <Route index element={ <Principal />} />

          <Route path="usuarios" element={ <Usuarios />} >
            <Route path="pacientes" element={ <Pacientes />} />
            <Route path="doctores"  element={ <Doctores />} />
            <Route path="registro"  element={ <Registro />} />
          </Route>

        </Route>

      </Routes>
    </Fragment>
  )
}

export default App
