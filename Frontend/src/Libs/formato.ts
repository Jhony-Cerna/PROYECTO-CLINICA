export function Formato_Ceros(texto:string|number, cantidadDigito:number){
    let temp:string =''
    let newTexto:string = texto.toString()

    const cant:number = newTexto.length
    const cantidadCeros = cantidadDigito - cant

        for (var i = 0; i < cantidadCeros ; i++) {
            temp += '0'
        }

    return temp + newTexto
}