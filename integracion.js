cuentas=[
    {numeroCuenta:"02234567", cedula:"1714616123",nombre:"Juan",apellido:"Perez",saldo:0.0},
    {numeroCuenta:"02345211",cedula:"1281238233",nombre:"Felipe",apellido:"Caicedo",saldo:0.0}
]

movimientos=[
    {numeroCuenta:"02234567",monto:10.24,tipo:"D"},
    {numeroCuenta:"02345211",monto:45.90,tipo:"D"},
    {numeroCuenta:"02234567",monto:65.23,tipo:"C"},
    {numeroCuenta:"02345211",monto:65.23,tipo:"C"},
    {numeroCuenta:"02345211",monto:12.0,tipo:"D"},
]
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

filtrarMovimientos=function(numeroCuenta){
    let movimientosCuenta=[];
    for(let i=0;i<movimientos.length;i++){
        let mov=movimientos[i];
        if(mov.numeroCuenta==numeroCuenta){
            movimientosCuenta.push(mov);
        }
    }
    mostrarMovimientos(movimientosCuenta);
}

mostrarMovimientos=function(misMovimientos){
    let cmpTabla=document.getElementById("tablaMovimientos");
    let contenidoTabla="<table><tr>"+
    "<th>NUMERO CUENTA</th>"+
    "<th>MONTO</th>"+
    "<th>TIPO</th>"
    for(let i=0;i<misMovimientos.length;i++){
        let mov=misMovimientos[i];
        let montoMostrar=mov.tipo=="D"?mov.monto*-1:mov.monto;
        contenidoTabla+=
        "<tr><td>"+montoMostrar.numeroCuenta+"</td>"+
        "<td>"+montoMostrar.monto+"</td>"+
        "<td>"+montoMostrar.tipo+"</td>"+
        "</tr>";
    }
    contenidoTabla+="</table>";
    cmpTabla,innerHTML=contenidoTabla;
}
buscarCuenta = function (numeroCuenta) {
    for (let i = 0; i < cuentas.length; i++) {
        if (cuentas[i].numeroCuenta == numeroCuenta) {
            return cuentas[i];
        }
    }
    return null;
}

ejecutarBusqueda = function () {
    let numeroCuenta = recuperarTexto("txtNumeroCuenta");
    let cuenta = buscarCuenta(numeroCuenta);
    if (cuenta != null) {
        mostrarTexto("lblNombre", cuenta.nombre + " " + cuenta.apellido);
        mostrarTexto("lblCedula", cuenta.cedula);
        mostrarTexto("lblSaldo", "Saldo: " + cuenta.saldo);
    } else {
        alert("Cuenta no encontrada");
    }
}

depositar = function (numeroCuenta, monto) {
    let cuentaAfectada;
    cuentaAfectada = buscarCuenta(numeroCuenta);
    if (cuentaAfectada != null) {
        cuentaAfectada.saldo += monto;
        movimientos.push({
            numeroCuenta: numeroCuenta,
            monto: monto,
            tipo: "C" //credito
        });
    }
}

ejecutarDeposito = function () {
    let numeroCuenta = recuperarTexto("txtNumeroCuenta");
    let monto = recuperarFloat("txtMonto");
    if (isNaN(monto) || monto <= 0) {
        alert("ingrese un monto valido");
        return;
    }
    depositar(numeroCuenta, monto);
    alert("TRANSACCION EXITOSA");
    let cuenta = buscarCuenta(numeroCuenta);
    if (cuenta != null) {
        mostrarTexto("lblSaldo", "SALDO " + cuenta.saldo);
    }
}


retirar = function (numeroCuenta, monto) {
    let cuentaAfectada;
    cuentaAfectada = buscarCuenta(numeroCuenta);
    if (cuentaAfectada.saldo >= monto) {
        cuentaAfectada.saldo -= monto;
        movimientos.push({
            numeroCuenta: numeroCuenta,
            monto: monto,
            tipo: "D" //debito
        });
        alert("TRANSACCION EXITOSA");
        mostrarTexto("lblSaldo","SALDO: "+cuentaAfectada.saldo)
    }else{
        alert("SALDO INSUFICIENTE");
    }
}






