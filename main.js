const urlBase = 'https://fakestoreapi.com/products';
function peticionBase() {
    return fetch(urlBase).then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
    }).catch(error => console.log(error))
}

let resultados = [];
let categorias = new Array();

//Ejercicio 1
function productosCategoria() {
    //Vaciamos el body de los botones para mostrar el formulario
    document.body.innerHTML = '';
    //Creamos la estructura del formulario
    let buttonSubmit = document.createElement('button');
    buttonSubmit.type = 'submit';
    buttonSubmit.textContent = 'Buscar';
    let form = document.createElement('form');
    form.appendChild(buttonSubmit);
    let select = document.createElement('select');
    //Petición de datos y añadimos un string concatenado con las opciones del select
    peticionBase().then((datos) => {
        let opciones = '';
        let exito = document.createElement('h3');
        datos.forEach((producto) => {
            if (!categorias.includes(producto['category'].toLowerCase())) {
                categorias.push(producto['category'].toLowerCase());
            }
            resultados.push(producto); //Lo añadimos al array los productos para no volver ha hacer otra petición
        });
        exito.textContent = 'Productos cargados correctamente (mensaje mostrado con retraso)';
        exito.style.textAlign = 'center';
        let callback = document.body.appendChild(exito)
        ejecutarConRetraso(callback);
        categorias.forEach(categoria => opciones += `<option>${categoria}</option>`)
        select.innerHTML = opciones;
        form.appendChild(select);
        document.body.appendChild(form);
        //Event listener para que espere a que el usuario seleccione un valor
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            mostrarProductosCategoria(select.value);
        })
    }).catch(error => console.log(`Ha ocurrido un error: ${error}`));
}

function aniadirABody(elemento){
    document.body.appendChild(elemento);
}

//Ejercicio 3
function mostrarProductosCategoria(categoria) {
    let productosCategoria = []
    //Vaciamos el body
    document.body.innerHTML = '';
    //Creamos la tabla con el tr y tds principales
    let titulo = document.createElement('h2');
    titulo.textContent = `Productos de la categoría ${categoria}`;
    document.body.appendChild(titulo);
    let tablaPrincipal = document.createElement('table');
    tablaPrincipal.border = 1;
    tablaPrincipal.classList = 'table table-striped table-bordered table-hover table-primary';
    document.body.appendChild(tablaPrincipal);
    let trPrincipal = document.createElement('tr');
    tablaPrincipal.appendChild(trPrincipal);
    let tdPrincipal1 = document.createElement('td');
    tdPrincipal1.textContent = 'Nombre';
    let tdPrincipal2 = document.createElement('td');
    tdPrincipal2.textContent = 'Precio';
    let tdPrincipal3 = document.createElement('td');
    tdPrincipal3.textContent = 'Imagen';
    tdPrincipal1.style.fontWeight = 'bold';
    tdPrincipal2.style.fontWeight = 'bold';
    tdPrincipal3.style.fontWeight = 'bold';
    trPrincipal.appendChild(tdPrincipal1);
    trPrincipal.appendChild(tdPrincipal2);
    trPrincipal.appendChild(tdPrincipal3);
    //Bucle para crear la tabla
    resultados.forEach(producto => {
        if (producto['category'].toLowerCase() == categoria.toLowerCase()) {
            let tr = document.createElement('tr');
            tablaPrincipal.appendChild(tr);
            let td1 = document.createElement('td')
            td1.textContent = producto['title'];
            let td2 = document.createElement('td')
            td2.textContent = producto['price'] + "€";
            let td3 = document.createElement('td')
            let imgProducto = document.createElement('img');
            imgProducto.src = producto['image'];
            imgProducto.style = 'width: 100px;'
            td3.appendChild(imgProducto);
            tr.appendChild(td1);
            tr.appendChild(td2);
            tr.appendChild(td3);
            productosCategoria.push(producto);
        }
    })
    //Buscamos el producto de mayor y menor precio
    let productoMayor;
    let productoMenor;
    productosCategoria.forEach(producto => {
        if (productoMayor == null || productoMenor == null) {
            productoMayor = producto;
            productoMenor = producto;
        }
        if (producto['price'] > productoMayor['price']) productoMayor = producto;
        if (producto['price'] < productoMenor['price']) productoMenor = producto;;
    })
    let tituloProductoMayor = document.createElement('h3');
    tituloProductoMayor.textContent = `Producto de mayor precio de la busqueda: ${productoMayor['title']} - ${productoMayor['price']}`
    document.body.appendChild(tituloProductoMayor);
    let tituloProductoMenor = document.createElement('h3');
    tituloProductoMenor.textContent = `Producto de mayor precio de la busqueda: ${productoMenor['title']} - ${productoMenor['price']}`
    document.body.appendChild(tituloProductoMenor);
    let input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Introduce el producto';
    let buttonSubmit = document.createElement('button');
    buttonSubmit.type = 'submit';
    buttonSubmit.textContent = 'Buscar';
    let form = document.createElement('form');
    form.appendChild(buttonSubmit);
    form.appendChild(input);
    document.body.appendChild(form);
    let h3productoBuscado = document.createElement('h3')
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        let busqueda = [];
        resultados.forEach((producto) => {
            if (producto['title'].includes(input.value.toLowerCase())) busqueda.push(producto);
        })
        let resultadoTexto = '';
        busqueda.forEach(producto => {
            resultadoTexto += `${producto['name']}`;
        })
        h3productoBuscado.textContent = resultadoTexto;

    })
    document.body.appendChild(h3productoBuscado);
    let botonVolver = document.createElement('button');
    botonVolver.textContent = 'Volver al menú';
    botonVolver.style = 'margin-left: 900px;';
    botonVolver.onclick = restaurarPagina;
    document.body.appendChild(botonVolver);
}

//Ejercicio 4
function peticionCategoria(categoria) {
    let resultadoIndividual = [];
    peticionBase().then(datos => {
        datos.forEach(producto => {
            if (producto['category'].toLowerCase() == categoria.toLowerCase()) resultadoIndividual.push(producto);
        })
        return resultadoIndividual;
    }).catch(error => console.log(`Ha ocurrido un error: ${error}`));
}

function cargarDosCategorias() {
    let categoria1 = "men's clothing";
    let categoria2 = "jewelery";
    let datos1 = peticionBase()
    peticionBase().then(datos => {
        datos.forEach(producto => {
            if (producto['category'].toLowerCase() == categoria2.toLowerCase()) resultados.push(producto);
        })
    }).catch(error => console.log(`Ha ocurrido un error: ${error}`));
    console.log(`Numero `);
}

function buscarPorTermino(event) {
    event.preventDefault();
}

/*Ejercicio 5*/
let exito = false;
let intentos = 3;


function peticionConReintento(url, intentos) {
let h2 = document.createElement('h2');
setTimeout(() => {
    for (let index = 0; index < intentos; index++) {
            fetch(url).then((response) => {
                if (!response.ok) {
                    console.log(`Intentando la petición ${index + 1} de ${intentos}`)
                } else {
                    index = 3
                    exito = true;
                    return response.json()
                }
            }).then((datos) => {
                if (exito) console.log(datos)
                else{
            
            h2.style.color = 'red';
            h2.textContent = 'No se pudo realizar la peticion'
            }
        }).catch(error => console.log(`Ha ocurrido un error: ${error}`));
    }
}, 1000);
    document.body.appendChild(h2);
}

//Ejercicio 8
function ejecutarConRetraso(callback) {
    setTimeout(callback, 2000);
}

peticionConReintento('https://fakestoreapi.com/product', 3)

function restaurarPagina() {
    window.location.reload();
}