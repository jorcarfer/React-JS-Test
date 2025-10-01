// HOOKS useState

import { useState } from "react";

const BotonEst =()=>{

    const[contador,setContador]=useState(0); 
    //Usestate funcion const [variable,funcion setNombre]

    return(
    //Dentro de OnClick llamo a la funcion ()=>setFuncion (que quiero que haga)
    <>
    <button onClick={()=>setContador (contador + 1)}>Boton Estado {contador}</button> 
    
    <button onClick={()=>setContador (contador - 1)}>Boton Decrementar {contador}</button> 
    
    <button onClick={()=>setContador (0)}>Boton Reiniciar {contador}</button> 

   </>
)


};

export default BotonEst;