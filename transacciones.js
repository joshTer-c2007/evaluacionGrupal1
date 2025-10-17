cuentas = [
    { numeroCuenta: "02234567", cedula: "1714616123", nombre: "Juan", apellido: "Perez", saldo: 0.0 },
    { numeroCuenta: "02345211", cedula: "1281238233", nombre: "Felipe", apellido: "Caicedo", saldo: 0.0 }
]

cargar = function () {
    mostrarComponente("divTransacciones");
    ocultarComponente("divCuentas");
    ocultarComponente("divMovimientos");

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