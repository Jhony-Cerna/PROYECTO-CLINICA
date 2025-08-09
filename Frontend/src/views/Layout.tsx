import React, { useEffect } from 'react'
import { useIdleTimer } from 'react-idle-timer'
import Navbar from '../Components/Navbar'
import { Outlet, useNavigate } from 'react-router-dom'
import { useTokenDispatch, useTokenValue } from '../Providers/token.context'
import { TypeToken } from '../Hooks/token.hook'

import io from 'socket.io-client'
import type { IHook } from '../models/Hook.model'
import { toast, ToastContainer } from 'react-toastify'
import { toastConfig } from '../configs/valueDefault'

const socket = io()

export default function Layout():React.ReactElement  {

    const navigate = useNavigate()
    const tokenDispatch = useTokenDispatch()

    const tokenValue:IHook = useTokenValue()

    useEffect(()=>{

        const frm = ()=>{

            socket.on('message', (data)=>{

                toast.info('usuario conectado', toastConfig.info)
            })
        }

        frm()

    },[])

    useEffect(()=>{

        const frm = ()=>{

            if(!tokenValue.isLoading){
                const token = tokenValue.datos

                if(token !== ''){
                    socket.emit('message', 'ingreso usuario')
                }


            }
        }

        frm()

    },[tokenValue])


    const onIdle = () => {
        tokenDispatch({ type:TypeToken.guardar, payload:''})
        navigate('/')
        
    }

    const onActive = () => {
        console.log('User is active')        
    }

    useIdleTimer({
        timeout: 1000 * 60 * 60, // tiempoSegundo  cantSegundo cant Minutos = 1hora
        onIdle,
        onActive,
        debounce: 500, // Debounce onActive events
        events:['mousemove','keypress','wheel']
    })

    

    return (
        <div>
            <ToastContainer />
            <Navbar />
            <Outlet />
        </div>
    )
}

