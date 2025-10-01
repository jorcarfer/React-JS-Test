//useEffect() función para traer elementos externos.

import { useEffect, useState } from "react"

const Clicker =()=>{

    const [click,setClick] = useState(0);

    useEffect(()=>{

        document.title = `Hiciste ${click} click`;

    },[click]) //Lista de dependencia
    //Si va vacío se muestra solo la primera vez
    // Si pongo la variable se hace cada vez que le doy click, solo se ejecuta cuando hay un cambio en la variable.
    // Si no lo pongo actualiza todo el tiempo pero gasta mucha memoria

return(

    <button onClick={()=> setClick(click + 1)}>Contador ({click})</button>
);

}

export default Clicker;