movimientos=[
    {numeroCuenta:"02234567",monto:10.24,tipo:"D"},
    {numeroCuenta:"02345211",monto:45.90,tipo:"D"},
    {numeroCuenta:"02234567",monto:65.23,tipo:"C"},
    {numeroCuenta:"02345211",monto:65.23,tipo:"C"},
    {numeroCuenta:"02345211",monto:12.0,tipo:"D"},
]

cargar=function(){
    mostrarComponente("divMovimientos");
    ocultarComponente("divCuentas");
    ocultarComponente("divTransacciones");
    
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





