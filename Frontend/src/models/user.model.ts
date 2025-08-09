export interface IUser{
    pk1:number 
    email: string 
    password: string 
    firstname: string 
    lastname: string 
    category_pk1:number  
    dni:string
    status: boolean
}

interface IDescriptionPaciente{
    tipo:string
    telefono:string
}

interface IDescriptionDoctor{
    especialidad:number
    telefono:string
}

export interface IPaciente extends IUser{
    description: IDescriptionPaciente
}

export interface IDoctor extends IUser{
    description: IDescriptionDoctor
}

