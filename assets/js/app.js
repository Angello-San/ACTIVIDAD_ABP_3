//Proyecto Bienvenida
console.log("Bienvenidos a consola...")
console.log("Inicializando el proyecto en 5 segundos...")
//Variable Global
let usuarios = [];
//INICIAR PROGRAMA
function iniciar(){
    setTimeout(menuOpciones , 5000);
}
//MENU PRINCIPAL
function menuOpciones(){
    let opcionPrincipal = "";
    while(opcionPrincipal !== "3"){
        opcionPrincipal = prompt(`
            Por favor, elija una opción
            1.Operaciones matemáticas
            2.Control de Usuarios
            3.Salir
            `);
        switch(opcionPrincipal){
            case "1":
                menuOperaciones();
                break;
            case "2":
                menuUsuarios();
                break;
            case "3":
                alert("Usted ha salido del programa");
                return;
            default:
                alert("Opción no valida");
        }
    }   
}
//MENU OPERACIONES MATEMATICAS
function menuOperaciones(){
    let opcion = "";
    while(opcion !== "5"){
        opcion = prompt(`
            Por  favor, elija una opción
            1. Sumar dos números
            2. Restar dos números
            3. Dividir dos números
            4. Multiplicar dos números
            5. Atras
            `);
        switch(opcion){
            case "1":{
                let a = prompt("Por favor, ingrese el primer número para sumar");
                let b = prompt("Por favor, ingrese el segundo número para sumar");
                let respuesta = sumarNumeros(a , b);
                mostrarResultados(respuesta);
                break;
            }
            case "2":{
                let a = prompt("Por favor, ingrese el primer número para restar");
                let b = prompt("Por favor, ingrese el segundo número para restar");
                let respuesta = restarNumeros(a , b);
                mostrarResultados(respuesta);
                break;
            }
            case "3":{
                let a = prompt("Por favor, ingrese el primer número para dividir");
                let b = prompt("Por favor, ingrese el segundo número para dividir");
                let respuesta = dividirNumeros(a , b);
                mostrarResultados(respuesta);
                break;
            }
            case "4":{
                let a = prompt("Por favor, ingrese el primer número para multiplicar");
                let b = prompt("Por favor, ingrese el segundo número para multiplicar");
                let respuesta = multiplicarNumeros(a , b);
                mostrarResultados(respuesta);
                break;
            }
            case "5":

                break;
                
            default:
                alert("Opción no valida");
        }
    }
}
//MENU USUARIOS
function menuUsuarios(){
    let opcion = "";
    while(opcion !== "5"){
        opcion = prompt(`
            Por favor, elija una opción
            1. Registrar usuario
            2. Mostrar usuarios
            3. Modificar usuarios
            4. Número de usuarios registrados
            5. Atras
            `);
        switch(opcion){
            case "1":{
                datosUsuario();
                break;
            }
            case "2":{
                mostrarUsuarios();
                break;
            }
            case "3":{
                modificarUsuario();
                break;
            }
            case "4":
                contadorUsuarios();
                break;
            case "5":

                break;
                
            default:
                alert("Opción no valida");
        }
    }
}

//PARA REGISTRAR USUARIO
function crearUsuario(nombre, ciudad){
    return{
        nombre,
        ciudad,
        registrar(){
            usuarios.push({nombre : this.nombre , ciudad: this.ciudad});
        },
        presentarse(){
            return `Hola, mi nombre es ${this.nombre}, vivo en ${this.ciudad}`;
        }
    };
}
//PARA REGRISTRAR USUARIO Y CIUDAD
function datosUsuario(){
    let nombreUsuario = prompt("Ingrese su Usuario");
    if(nombreUsuario === null){
        mostrarResultados("Programa Cancelado por el usuario...")
        console.warn("Has cancelado la ejecución del programa.")
    } else {
        while(nombreUsuario.trim() === ""){
            nombreUsuario = prompt("Ingrese su Usuario para continuar");
        }
        for(let i = 0; i < usuarios.length; i++){
            if(usuarios[i].nombre === nombreUsuario){
                return alert(`El usuario : ${nombreUsuario} ya se encuentra registrado.`);
            }
        }
        let ciudadUsuario = prompt("Ingrese la ciudad/comuna en que vives actualmente");
        if (ciudadUsuario === null || ciudadUsuario.trim() === "") {
            ciudadUsuario = "No especificada";
        }
        const nuevoUsuario = crearUsuario(nombreUsuario, ciudadUsuario);
        nuevoUsuario.registrar();
        mostrarResultados(nuevoUsuario.presentarse());

    }
}
//PARA MOSTRAR USUARIOS EN EL ARREGLO
function mostrarUsuarios(){
    if(usuarios.length === 0){
        mostrarResultados("No hay ningún usuario registrado")
        return;
    }
    let mensaje = "";
    for(let i = 0; i < usuarios.length; i++) {
        mensaje += `Usuario Registrado: ${usuarios[i].nombre} Ciudad/Comuna: ${usuarios[i].ciudad}\n`;
    }
    mostrarResultados(mensaje);
}
//MODIFICACION DE USUARIO USANDO MAP, para transformar los elementos del array y crear uno nuevo con los resusltados sin modificar el original
function modificarUsuario(){
    if(usuarios.length === 0){
        mostrarResultados("Primero Registre un usuario")
        return;
    }
    let buscar = prompt("Ingrese el usuario a modificar")
    if(buscar.trim() === ""){
        mostrarResultados("Ingrese un usuario valido");
        return;
    }
    let nuevaCiudad = prompt(`Ingrese la nueva ciudad/comuna del usuario: ${buscar}`);
    if(nuevaCiudad.trim() === ""){
        mostrarResultados("Ingrese una ciudad valida")
        return;
    }
    let encontrado = false;
    let modUsuario = usuarios.map(usuario => {
        if(usuario.nombre === buscar){
            encontrado = true;
            return{
                ...usuario,
                ciudad: nuevaCiudad
            };
        }
        return usuario;
    })
    if(encontrado){
        usuarios = modUsuario;
        mostrarResultados(`Ciudad/comuna modificada para el usuario: ${buscar}`);
        console.log(usuarios);
    } else {
        mostrarResultados("Usuario no encontrado");
    }
}
//PARA CONTAR LA CANTIDAD DE USUARIOS REGISTRADOS
function contadorUsuarios(){
    if(usuarios.length === 0){
        mostrarResultados("No se encontraron usuarios registrados")
        return;
    }
    let contador = 0;
    usuarios.forEach(()=> { contador++;});
    mostrarResultados(`Total de usuarios registrados : ${usuarios.length}`);
}
//SUMAR 2 NUMEROS
function sumarNumeros (a, b) {
    if (a === null || b === null) return "Operación cancelada"; 
    let num1 = parseFloat(a);
    let num2 = parseFloat(b);
    if(isNaN(num1) || isNaN(num2)) return "Por favor ingrese números válidos";
    return `Resultado de la Suma: ${num1 + num2}`;
}
//RESTAR 2 NUMEROS
function restarNumeros (a , b){
    let num1 = Number(a);
    let num2 = Number(b);
    if(isNaN(num1) || isNaN(num2)){
        return "Por favor ingrese números válidos";
    }
    return `Resultado de la Resta : ${num1 - num2}`;
}
//DIVIDIR 2 NUMEROS
function dividirNumeros (a , b){
    let num1 = Number(a);
    let num2 = Number(b);
    if(isNaN(num1) || isNaN(num2)){
        return "Por favor ingrese números válidos";
    }
    if(num2 === 0){
        return "No se puede dividir por 0"
    }
    let respuesta = Math.floor(num1 / num2);;
    return `Resultado de la Divison : ${respuesta}`;
}
//MULTIPLICAR 2 NUMEROS
function multiplicarNumeros(a , b){
    let num1 = Number(a);
    let num2 = Number(b);
    if(isNaN(num1) || isNaN(num2)){
        return "Por favor ingrese números válidos";
    }
    return `Resultado de la Multiplicación : ${num1 * num2}`;
}
//PARA MOSTRAR MENSAJES EN CONSOLA Y ALERT
function mostrarResultados(texto){
    console.log(texto);
    alert(texto);
}
//PARA INICIALIZAR EL PROGRAMA
iniciar();