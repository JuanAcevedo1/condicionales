//Suponga que un individuo desea invertir su capital en un banco y desea
//saber cuánto dinero ganará después de un mes si el banco paga a razón de 2% mensual.// 

let capital = 1000000;

let interesMensual = 20;

let tiempo = 1;

let ganancia = 0;

let resultado = (capital * interesMensual) / 100;

if (interesMensual===2){
    ganancia = resultado * tiempo;
    console.log("el interes es del 2% mensual, la ganacia es" + ganancia); 
} else {
    ganancia=capital;
    console.log("si no se cumple el valor es igual al capital inical" + ganancia);

}
ganancia=capital*interesMensual*tiempo/100;
console.log("la ganancia obtenida de un mes es de " + ganancia);
console.log("el interes total de dinero despues de un mes es de " + (capital+ganancia));

//Leer un número e imprimir un mensaje en caso que sea par.//

let numero = 4;

if (numero % 2 === 0) {
    console.log("el numero es par");
} else {(numero % 2 !== 0) 

    console.log("el numero es impar");
}

//Elabore un algoritmo que lea un número y si este es mayor o igual a 10 devuelva el triple de este.//

let num1 = 10;
let triple = 0;
if (num1 >= 10) {
    triple = num1 * 3;
    console.log("el numero es mayor o igual a 10; el triple es " + triple);
}

    /* 4. Un proveedor de computadores ofrece descuento del 10%, si cuesta $1.000.000 o más. Determinar cuánto pagará, 
con IVA incluido (19%), un cliente si la compra cumple con esta condición.*/
let precioPC = 2480000;
let Porcentaje = 10;
let IVA = 19;
let precioFinal = 0;
let totalPagar = 0;
    if (precioPC >= 1000000) {
        let descuento = precioPC * Porcentaje / 100;
        precioFinal = precioPC - descuento;
        let IVAcalculo = precioFinal * IVA / 100;
        totalPagar = precioFinal + IVAcalculo;
        console.log("4. El precio final a pagar por la PC es: " + totalPagar);
    }
    else {
    let IVAcalculo = precioPC * IVA / 100;
        totalPagar = precioPC + IVAcalculo;
        console.log("4. El precio final a pagar por la PC es: " + totalPagar);
    }

 // 5. Realizar un algoritmo que lea dos números e imprima la suma de los 2, en caso que el primero sea mayor al segundo//

 let num1 = 18;
let num2 = 25;
let suma = 16;
    if (num1 > num2) {
        suma = num1 + num2;
        console.log("5. La suma de los dos números es: " + suma);
    }   
    else {
        console.log("5. El primer número no es mayor que el segundo, por eso no se realiza la suma.");
    }

    /* 6. En un almacén se hace un 20% de descuento a los clientes cuya compra sea superior a $100.000.
     ¿Cuánto deberá pagar cada cliente?*/
 let compra = 500000;
 let porcentaje = 20;
 let descuento = compra * porcentaje / 100;
 let valorPagar = 0;
    if (compra == 500000) {
        valorPagar = compra - descuento;
        console.log("6. El valor a pagar con el descuento es: $" + valorPagar);
    }  
    else{
        console.log("6. La compra no es de $500.000")
        console.log("6. El valor a pagar sin descuento es: $" + compra);
    }

    /* 7.Calcular el salario de un empleado, teniendo en cuenta que si el salario bruto
    es superior a $2.000.000, debe hacerse una retención del 10%.*/
  let salarioBruto = 300000;
  let retencion = 10;   
  let valorretencion = 0;
  let salarioNeto = 0;
    if (salarioBruto > 2000000) {
        valorretencion = salarioBruto * retencion / 100;
        salarioNeto = salarioBruto - valorretencion;
        console.log("7. El salario neto después de la retención es: $" + salarioNeto);
    }  
    else {
        console.log("7. El salario bruto no supera los $2.000.000, por lo tanto no hay retención.");
        console.log("7.1 El salario neto es: $" + salarioBruto);
    }   

    // 8. Leer un número e imprimir un mensaje en caso que sea múltiplo de 5.
let numeroMulti = 18;
    if (numeroMulti % 5 == 0) {
        console.log("8. El número ingresado " + numeroMulti + " es múltiplo de 5");
    }
    else {
        console.log("8. El número ingresado " + numeroMulti + " no es múltiplo de 5");
    }

    // 9. Leer la edad de una persona e imprimir un mensaje en caso que sea mayor de edad.  
let edad = 12;
    if (edad >= 18) {
        console.log("9.La persona es mayor de edad, porque tiene " + edad + " años.");
    }
    else {
        console.log("9. La persona es menor de edad, porque tiene " + edad + " años.");
    }

    /* 10. Un proveedor de computadores ofrece descuento del 10%, si cuesta $1.000.000 o más. 
    Determinar cuánto pagará, con IVA incluido (19%), un cliente cualquiera por la compra de una computadora.*/
let precioCompu = 1550000;
let descuentoCompu = 10;       
let IVACompu = 19;
let precioFinalCom = 0;
let totalPagarCom = 0;
    if (precioCompu >= 1000000) {
        let descuentoValor = precioCompu * descuentoCompu / 100;
        precioFinalCom = precioCompu - descuentoValor;
        let IVAcalculoCom = precioFinalCom * IVACompu / 100;
        totalPagarCom = precioFinalCom + IVAcalculoCom;
        console.log("10. El precio final a pagar por la computadora es: " + totalPagarCom);
    }
    else {
        let IVAcalculoCom = precioCompu * IVACompu / 100;
        totalPagarCom = precioCompu + IVAcalculoCom;
        console.log("10. El precio final a pagar por la computadora es: " + totalPagarCom);
    }
   /* 11. Hacer un algoritmo que imprima el nombre de un artículo, clave, precio original y su precio con descuento. 
    El descuento lo hace en base a la clave, si la clave es 01 el descuento es del 10% y si la clave es 02 el descuento es del 20% (solo existen dos claves).*/
let articulo = "Software";
let clave = '02'; 
let precioOrig = 300000;
let descuentoArt = 0;
let precioConDes = 0;
    if (clave == '01') {
        descuentoArt = precioOrig * 10 / 100;
        precioConDes = precioOrig - descuentoArt;
        console.log("11. Artículo: " + articulo + ", Clave: " + clave + ", Precio Original: $" + precioOrig + ", Precio con Descuento: $" + precioConDes);
    }
    else if (clave == '02') {
        descuentoArt = precioOrig * 20 / 100;
        precioConDes = precioOrig - descuentoArt;
        console.log("11. Artículo: " + articulo + ", Clave: " + clave + ", Precio Original: $" + precioOrig + ", Precio con Descuento: $" + precioConDes);
    }
    else {
        console.log("11. Clave no válida. No se aplica descuento.");
    }
    /* 12. Hacer un algoritmo que calcule el total a pagar por la compra de camisas. 
    Si se compran tres camisas o más se aplica un descuento del 20% sobre el total de la compra y si son menos de tres camisas un descuento del 10% */
let cantCamisas = 4;  
let valorCamisa = 70990;
let totalCompra = cantCamisas * valorCamisa;
let descCamisa = 0; 
    if (cantCamisas >= 3) {
        descCamisa = totalCompra * 20 / 100;
        totalCompra -= descCamisa;
        console.log("12. Total a pagar por " + cantCamisas + " camisas con descuento del 20%: $" + totalCompra);
    } 
    else {
        descCamisa = totalCompra * 10 / 100;
        totalCompra -= descCamisa;
        console.log("12. Total a pagar por " + cantCamisas + " camisas con descuento del 10%: $" + totalCompra);
    }







