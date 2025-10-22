//EXAMEN JAVASCRIPT:

//EJERCICIO 1, 5 y 7: (cambiar a una baseUrl mala para ver el recargar la petición)
function peticionConReintento(baseUrl = "https://fakestoreapi.com/products", intentos = 3){

  //EJERCICIO 7
  // let control = false;
  //   //las dos cosas se hacen al mismo tiempo (es como un contrareloj):
  // setTimeout(() => { 
  //   control = true;
  //   console.warn("La petición no se hace tarda mucho...");
  //   //Hago que muestre el mensaje de manera no intrusiva:
  //   setTimeout(() => {
  //     mensaje.innerHTML = `<p style="color:red;">${err}</p>`;
  //     setTimeout(() => {
  //       mensaje.innerHTML = "";
  //     }, 2000);
  //   }, 1000);
  // }, 3000)

    //EJERCICIO 1
  const contenedor = document.getElementById("resultado"); 
  const tabla = document.getElementById("tabla");
  const body = document.getElementById("body");
  const mensaje = document.getElementById("mensaje");
  mensaje.innerHTML = ""; 
  contenedor.innerHTML = ""; 
  tabla.style.display = "none"; //ocultarla al principio (para que no moleste)
  
  //PETICION:
  return fetch(baseUrl)
    .then(res => res.ok ? res.json() : Promise.reject("Error al obtener productos"))
    .then(data => {
      mensaje.innerHTML = "<h5>Seleccionar Categoría:</h5>";
      // Crear select dentro del contenedor
      const label = document.createElement("span");
      label.textContent = "Selecciona una categoria: "; //Opcional
      const select = document.createElement("select");
      mensaje.append(label, select);

      // Llenar select con categorías
      select.innerHTML = `<option selected disabled>Selecciona una categoría...</option>`; //opción por defecto
      const categorias = [];
      data.forEach(r => {
        const opt = document.createElement("option");
        if (!categorias.includes(r.category)){
            categorias.push(r.category);
            opt.value = opt.textContent = r.category; //creo opción, meto la categoría y lo meto en el select
            select.appendChild(opt);
        }
      });

      // Mostrar categorias
      select.addEventListener("change", () => {
        body.innerHTML = ""; //para vaciar el body y volver a pintar la tabla (que no se concatenen los eventos)
        let i = 1;
        
        //Meto las categorias en la tabla:
        data.forEach(producto => {
            
            if (producto.category === select.value) {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                <th scope="row">${i++}</th>
                <td>${producto.title}</td>
                <td>${producto.price}</td>
                <td><img src="${producto.image}" alt="Bandera de ${producto.title}" width="50" class="img-fluid rounded"></td>
                `;
                body.appendChild(tr);
            }
        });

        tabla.style.display = i > 1 ? "table" : "none"; //ternario para ver la tabla si tiene al menos un elemento.
      
        
      
      });

      //EJERCICIO 8:
      function ejecutarConRetraso(callback) {
        const p = document.createElement("span");
        setTimeout(() => {
          p.innerHTML = "Productos cargados correctamente (mensaje mostrado con retraso)";
          mensaje.appendChild(p);
          setTimeout(() => {
            p.innerHTML = "";
          }, 3000);
        }, 1000);
      }

      ejecutarConRetraso();

    })
    .catch(err => {
      //EJERCICIO 5:
      const mensajePantalla = document.getElementById("mensaje");
        if(intentos > 0){
            console.log("Intento siguiente...");
            return new Promise(resolve => setTimeout(resolve, 1000)).then(() => {
                mensajePantalla.innerHTML = `Intentándo la petición por ${intentos} vez...`;
                peticionConReintento(baseUrl, intentos-1)
            })
        }
        else{
            console.log("No puedo intentarlo mas");
            //Hago que muestre el mensaje de manera no intrusiva:
            setTimeout(() => {
              mensaje.innerHTML = `<p style="color:red;">${err}</p>`;
              setTimeout(() => {
                mensaje.innerHTML = "";
              }, 2000);
            }, 1000);
            return null;
        }
  });

    
}

//EJERCICIO 2: 
function ejercicio2(){
  const baseUrl = "https://fakestoreapi.com/products";
  const buscador = document.getElementById("buscador"); 
  const tabla = document.getElementById("tabla");
  const body = document.getElementById("body");
  mensaje.innerHTML = ""; 
  tabla.style.display = "none"; //ocultarla al principio (para que no moleste)
  

  //PETICION:
  fetch(baseUrl)
    .then(res => res.ok ? res.json() : Promise.reject("Error al obtener productos"))
    .then(data => {

      // Mostrar productos de la región
      buscador.addEventListener("input", () => {
        body.innerHTML = ""; //para vaciar el body y volver a pintar la tabla (que no se concatenen los eventos)
        let i = 1;

        //Filtrar los datos por el valor de la busqueda (comparando todo en minuscula):
        const filtrados = data.filter(objetoFiltrado =>  //filtro la data con el .includes()
          objetoFiltrado.title.toLowerCase().includes(buscador.value.toLowerCase())
        );

        //Meto los paises en la tabla:
        filtrados.forEach(producto => {
            //busca si es exactamente IGUAL:
            const tr = document.createElement("tr");
            tr.innerHTML = `
              <th scope="row">${i++}</th>
              <td>${producto.title}</td>
              <td>${producto.price}</td>
              <td><img src="${producto.image}" alt="Bandera de ${producto.title}" width="50" class="img-fluid rounded"></td>
            `;
            body.appendChild(tr);
        });

        tabla.style.display = i > 1 ? "table" : "none"; //ternario para ver la tabla si tiene al menos un elemento.
      });
    })
    .catch(err => {
      contenedor.innerHTML = `<p style="color:red;">${err}</p>`;
    });
}

//EJERCICIO 3: 
function ejercicio3(){
  const baseUrl = "https://fakestoreapi.com/products";
  const contenedor = document.getElementById("resultado"); 
  const tabla = document.getElementById("tabla");
  const body = document.getElementById("body");
  mensaje.innerHTML = ""; 

  contenedor.innerHTML = "<h5>Los productos más caros y baratos son:</h5>";

  //PETICION:
  fetch(baseUrl)
    .then(res => res.ok ? res.json() : Promise.reject("Error al obtener productos"))
    .then(data => {
      
        // Crear label con el resultado.
        const label1 = document.createElement("span");
        const label2 = document.createElement("span");

        //recorrer la data (prductos) e ir comparando los precios para quedarse con el mas alto:
        var precioMasAlto = 0;
        var productoPrecioMasAlto;

        var precioMasBajo = 100000000;
        var productoPrecioMasBajo;

        data.filter(item => {
            if(item.price > precioMasAlto){
                precioMasAlto = item.price;
                productoPrecioMasAlto = item;
            }

            if(item.price < precioMasAlto){
                precioMasBajo = item.price;
                productoPrecioMasBajo = item;
            }
        })

        label1.innerHTML = `<p>Más alto: <strong>${productoPrecioMasAlto.title}</strong> | PRECIO: <strong>${productoPrecioMasAlto.price}</strong></p>`;

        label2.innerHTML = `<p>Más bajo: <strong>${productoPrecioMasBajo.title}</strong> | PRECIO: <strong>${productoPrecioMasBajo.price}</strong></p>`;
        
        contenedor.append(label1);
        contenedor.append(label2);

        //tabla.style.display = i > 1 ? "table" : "none"; //ternario para ver la tabla si tiene al menos un elemento.
      
    })
    .catch(err => {
      contenedor.innerHTML = `<p style="color:red;">${err}</p>`;
    });
}

//EJERCICIO 4: 
function ejercicio4(){
      const baseUrl1 = "https://fakestoreapi.com/products?category=electronics";
      const baseUrl2 = "https://fakestoreapi.com/products?category=jewelery";
      const contenedor = document.getElementById("resultado"); 
      const body = document.getElementById("body");
      const p = document.getElementById("mensaje");
      p.innerHTML = "";
      contenedor.innerHTML = "";
      p.innerHTML = "Lo siento, no me ha dado tiempo a hacer esta opción :(";

      // let endPoints = [baseUrl1,baseUrl2];

      // function getFetch(endPoints){
      //     return Promise.all(endPoints.map((elemento) => {
      //         return fetch(elemento).then((response) => {
      //             if (!response.ok) console.error(response.status)
      //                 return response.json()
      //         })
      //     }))
      // }

      // getFetch(endPoints).then((data) => {
      //     console.log(data)
      // }).catch((err) => console.error("Error 2"))



      // function getFetch(endPoints) {
      //     const promesas = endPoints.map((elemento) => {
      //         return Promise.all(fetch(elemento).then((response) => {
      //                 if (!response.ok) throw new Error("Error 1")
      //                 return response.json()
      //             })
      //         )
      //     })
      // }

      
}
