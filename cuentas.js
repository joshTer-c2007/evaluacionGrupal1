cuentas=[
    {numeroCuenta:"02234567", cedula:"1714616123",nombre:"Juan",apellido:"Perez",saldo:0.0},
    {numeroCuenta:"02345211",cedula:"1281238233",nombre:"Felipe",apellido:"Caicedo",saldo:0.0}
]

cargar=function(){
    mostrarComponente("divCuentas");
    ocultarComponente("divMovimientos");
    ocultarComponente("divTransacciones");
    
}

mostrarCuentas=function(){
    let cmpTabla=document.getElementById("inferior");
    let contenidoTabla="<table><tr>"+
    "<th>NUMERO DE CUENTA</th>"+
    "<th>NOMBRE</th>"+
    "<th>SALDO</th>"+
    "</tr>";
    let elementoCuenta;
    for(let i=0;i<cuentas.length;i++){
        elementoCuenta=cuentas[i];
        contenidoTabla+=
        "<tr><td>"+elementoCuenta.numeroCuenta+"</td>"+
        "<td>"+elementoCuenta.nombre+"</td>"+
        "<td>"+elementoCuenta.saldo+"</td>"+
        "</tr>";
    }
    contenidoTabla+="</table>";
    cmpTabla.innerHTML=contenidoTabla;
}


buscarCuenta=function(numeroCuenta){
    let elementoCuenta;
    let cuentaEncontrada;
    for(i=0;i<cuentas.length;i++){
        elementoCuenta=cuentas[i];
        if(elementoCuenta.numeroCuenta==numeroCuenta){
            cuentaEncontrada=elementoCuenta;
        }
    }
    return cuentaEncontrada;

}

agregarCuenta=function(cuenta){
    let resultado;
    resultado=buscarCuenta(cuenta.numeroCuenta);
    if(resultado==null){
        empleados.push(cuentas);
        alert("Cuenta agregada exitosamente");
    }else{
        alert("Ya existe una cuenta con los mismos datos: "+cuenta.numeroCuenta);
    }
}


agregar=function(){
    let valorCuenta=recuperarTexto("caja1");
    let valorNombre=recuperarTexto("caja2");
    let valorSaldo=recuperarTexto("caja3");
    let datosCuenta={};
    datosCuenta.numeroCuenta=valorCuenta;
    datosCuenta.nombre=valorNombre;
    datosCuenta.saldo=valorSaldo;
    agregarCuenta(datosCuenta);
    mostrarCuentas();
}

