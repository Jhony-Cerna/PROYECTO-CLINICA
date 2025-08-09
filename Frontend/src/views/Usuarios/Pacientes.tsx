import { Fragment, useEffect, useState } from "react"
import { toastConfig, valueDefault } from "../../configs/valueDefault"
import type { IHook } from "../../models/Hook.model"
import { useTokenValue } from "../../Providers/token.context"
import usuarioCtrl from "../../controllers/usuario.ctrl"
import type { IPaciente } from "../../models/user.model"
import { toast, ToastContainer } from "react-toastify"
import { Formato_Ceros } from "../../Libs/formato"
import Modal from "../../Components/Modal"


export default function Pacientes() {

  const [ token , setToken ] = useState<string>(valueDefault.token)
  const tokenValue:IHook = useTokenValue()

  const [ isLoading , setIsLoading ] = useState<boolean>(false)

  const [ pacientes, setPacientes ] = useState<IPaciente[]>([valueDefault.paciente])
  const [ paciente, setPaciente ] = useState<IPaciente>(valueDefault.paciente)
  const [ dni, setDni ] = useState<string>('')


  const [ isOpenModal, setIsOpenModal ] = useState<boolean>(false)
  const [ isOpenDeleteModal, setIsOpenDeleteModal ] = useState<boolean>(false)

  useEffect(()=>{

      const frm = ()=>{

      if(!tokenValue.isLoading){
          setToken(tokenValue.datos)
      }
      
      }

      frm()

  },[tokenValue])


  const handleInput = ({target}:React.ChangeEvent<HTMLInputElement>)=>{

    if(target.name === 'dni')
      setDni(target.value)

    if(target.name === 'email'){
      setPaciente({ ...paciente, email: target.value})
    }

    if(target.name === 'lastname'){
      setPaciente({ ...paciente, lastname: target.value})
    }

    if(target.name === 'firstname'){
      setPaciente({ ...paciente, firstname: target.value})
    }

    if(target.name === 'telefono'){

      const description = paciente.description

      const newDescription = { ...description , telefono: target.value}


      setPaciente({ ...paciente, description: newDescription})
    }

    if(target.name === 'tipo'){

      const description = paciente.description

      const newDescription = { ...description , tipo: target.value}


      setPaciente({ ...paciente, description: newDescription})
    }

  }

  const handleBuscar = async()=>{


    if( !(dni.length >= 1 && dni.length <=8 )){
      toast.error('Ingrese un DNI valido.')
      return
    }

    setIsLoading(true)

    const { datos:pacientes, mensaje ,registros } = await usuarioCtrl.FiltroxUsuario(token, {dni:Formato_Ceros(dni, 8) , category_pk1:3})

    if(mensaje !== ''){
      toast.error(mensaje, toastConfig.error)
      setIsLoading(false)
      return
    }

   
    if(registros === 0 ){
      toast.info('No se encontro ningun paciente.', toastConfig.info)
      setPacientes([valueDefault.paciente])
      setIsLoading(false)
      return
    }

    setPacientes(pacientes)

    setIsLoading(false)

  }

  const handleEdit = (paciente:IPaciente)=>{

    setIsOpenModal(true)
    setPaciente(paciente)

  }

  const handleGuardar = async(event:React.FormEvent<HTMLFormElement>)=>{

    event.preventDefault()

    /**Guardar */
    await usuarioCtrl.Guardar(token, paciente)
    toast.info('se actualizo el usuario', toastConfig.info)

    setIsOpenModal(false)

  }


  const handleBorrar = (paciente:IPaciente)=>{

    setIsOpenDeleteModal(true)
    setPaciente(paciente)
  }

  const handleDelete = async(event:React.FormEvent<HTMLFormElement>)=>{

    event.preventDefault()

    /**Borrar */
    await usuarioCtrl.Delete(token, paciente)
    toast.info('se elimino el usuario', toastConfig.info)

    setIsOpenDeleteModal(false)


  }

  const tbody = ()=>{
    

    if(pacientes[0].pk1 === 0) return (
      <tr>
        <td align="center" colSpan={6}> Paciente no encontrado</td>
      </tr>
    )

    return pacientes.map((paciente:IPaciente, i:number) => {
      return(
        <tr key={'tabla-pacientes' + i}> 
          <td align="center">{ i+1 }</td>
          <td align="left">{ paciente.lastname }</td>
          <td align="left">{ paciente.firstname }</td>
          <td align="center">{ paciente.description?.tipo }</td>
          <td align="center">{ paciente.description?.telefono }</td>
          <td align="center">
            {
              paciente.status ?
                <Fragment>
                  <button   className="btn btn-sm btn-outline-warning "
                            onClick={ ()=> handleEdit(paciente) }
                  
                  >
                    <i className="fa fa-pencil"></i>
                  </button>
                  {' | '}
                  <button   className="btn btn-sm btn-outline-danger "
                            onClick={ ()=> handleBorrar(paciente) }
                  
                  >
                    <i className="fa fa-trash"></i>
                  </button>
                </Fragment>
              :
                <button className="btn btn-sm btn-outline-success">
                  habilitar
                </button>


            }
          </td>
        </tr>
      )
    })

  }


  return (
      <div>
        <ToastContainer />
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <i className="fa-solid fa-bed"></i> Pacientes
            </div>
            <div className="card-body">
              lista de pacientes
              <hr />

              <div className="row justify-content-center">
                <div className="col-xl-4 col-lg-4 col-md-6 col-sm-12 col-12">
                  <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon1">DNI</span>
                    <input  type="text" 
                            name="dni"
                            className="form-control" 
                            placeholder="documento de identidad"  
                            onChange={ handleInput}
                            value={dni}
                            />
                    <button className="btn btn-sm btn-outline-primary" 
                            onClick={ handleBuscar }
                    >
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                  </div>
                </div>
              </div>


              <table className="table table-bordered table-hover table-sm">
                <thead className='bg-primary text-white fw-bold'>
                  <tr>
                    <td align="center">N</td>
                    <td align="center">Apellido</td>
                    <td align="center">Nombre</td>
                    <td align="center">Descripción</td>
                    <td align="center">Telefono</td>
                    <td></td>
                  </tr>
                </thead>
                <tbody>
                  { 
                    !isLoading ?
                      tbody() 
                    :
                      <tr>
                        <td align="center" colSpan={6}>
                          <i className="fa-solid fa-spinner fa-spin"></i>
                        </td>
                      </tr>  
                  }

                </tbody>
              </table>
            </div>
          </div>

        </div>
        
        {/** */}
        <Modal 
              open={ isOpenModal }
              title="Paciente"
              iconTitle="fa-solid fa-bed"
              idModal="paciente"
              size="md"
              key={'modal-update'}
        >
          <form onSubmit={ handleGuardar }>
            <div className="modal-body">
              <div className="row justify-content-center">
                <div className="col-11">
                  <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon1">Email</span>
                    <input  type="text" 
                            name="email" 
                            className="form-control" 
                            placeholder="email"  
                            value={ paciente.email } 
                            onChange={ handleInput }
                    />
                  </div>
                  <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon1">Apellidos</span>
                    <input  type="text" 
                            name="lastname" 
                            className="form-control" 
                            placeholder="apellidos"  
                            value={ paciente.lastname } 
                            onChange={ handleInput }
                    />
                  </div>
                  <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon1">Nombre</span>
                    <input type="text" name="firstname" className="form-control" placeholder="email"  value={ paciente.firstname } />
                  </div>

                  <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon1">Telefono</span>
                    <input type="text" name="telefono" className="form-control" placeholder="email"  value={ paciente.description?.telefono } />
                  </div>

                  <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon1">Tipo de sangre</span>
                    <input type="text" name="tipo" className="form-control" placeholder="email"  value={ paciente.description.tipo } />
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer justify-content-around">
              
              <button type="submit" className="btn btn-sm btn-outline-primary">
                <i className="fa fa-save"></i>
              </button>
              <button className="btn btn-danger btn-sm" onClick={ ()=> setIsOpenModal(false)}>
                cerrar
              </button>
                
            </div>
          </form>
        </Modal>
        
        {/** */}
        <Modal
              open={ isOpenDeleteModal }
              title="Paciente"
              iconTitle="fa-solid fa-bed"
              background="bg-danger"
              idModal="paciente"
              size="md"
              key={'modal-delete'}
        >
          <form onSubmit={ handleDelete }>
            <div className="modal-body">
                confirmar si se elimina el paciente { paciente.lastname + ', '  + paciente.firstname } 
            </div>
            <div className="modal-footer justify-content-around">
                
                <button type="submit" className="btn btn-sm btn-outline-danger">
                  <i className="fa fa-trash"></i>
                </button>
                <button className="btn btn-danger btn-sm" onClick={ ()=> setIsOpenDeleteModal(false)}>
                  cerrar
                </button>
                  
            </div>
          </form>  
        </Modal>
        
      </div>
    )
}
