import { useEffect, useState } from "react";

const Productos =()=>{
   const[producto,setproducto]=useState([]);

   useEffect(()=>{
    fetch('url')
        .then(respuesta=>respuesta.json())
        .then(datos=>setproducto(datos))
        .catch(error=>console.log(error))

   }),[];


    return(
        <>
        <ul>
        <h2>Productos</h2>
        {producto.map(producto=>(
            <li>{}</li>
        ))}
        </ul>
        </>
    );
}

export default Productos;