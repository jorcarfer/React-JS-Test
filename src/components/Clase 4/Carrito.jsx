import { useState } from "react";

const Carrito = () =>{

    const ListaProductos =[

        {id:1, nombre: "Papas", precio: 1500},
        {id:2, nombre: "Tomates", precio: 2500},
        {id:3, nombre: "Lechuga", precio: 1500}
    ];

    const [carrito, setCarrito] = useState([]);    

    const agregarCarrito=(producto)=>{
        setCarrito([...carrito, producto]);
    }

    const vaciarCarrito= () =>{

        setCarrito([]);
    }

    const eliminarCarrito=(id)=>{
        setCarrito([...carrito,id-1]);
    }

    return(

        <div>
            <h2>Productos</h2>
            <ul>
                {ListaProductos.map(producto =>

                    <li key={producto.id}>
                        {producto.nombre}:
                        {producto.precio}$
                        <button onClick={() => agregarCarrito(producto)}>Agregar Producto</button>

                    </li>


                )}
            </ul>
            <hr></hr>
            <h2>Carrito</h2>
                {carrito.map(producto =>
                    <p>
                        {producto.nombre}:
                        {producto.precio}$
                        <button onClick={() => eliminarCarrito(producto.id)}>Eliminar Producto</button>
                    </p>
                )}
            <button onClick={()=> vaciarCarrito()}>Vaciar Carrito</button>  
        </div>

    );
}

export default Carrito;