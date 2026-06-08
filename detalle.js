function cargar() {
    for (let i = 0; i < productos.length; i = i + 1) {
        let parrafo = document.createElement("div")
        parrafo.id= "boxproducto"
        parrafo.innerHTML= <h2 id="nombre">${productos[i].nombre}</h2>
                           <img src="${productos[i].imagen}" alt="" id="" width="200">
                           <p id="detalle">${productos[i].descripcion}</p>
                           <h3 id="precio">$ {productos[i].precio}</h3>
                           <p id="stock">${productos[i].stock}</p>
                           <div>
                           <button
                           </div>
                           
    }                      
    
 }