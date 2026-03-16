//b) Elaborar um programa para uma pizzaria, o qual leia o valor total de
//uma conta e quantos clientes vão pagá-la. Calcule e informe o valor a ser
//pago por cliente.

let valorTotal= Number(prompt("Valor Total da compra: "))
let numeroClientes = Number(prompt("Número de clientes: "))
let valorCliente = valorTotal/numeroClientes

alert("Valor a ser pago por clientes: "+valorCliente);
