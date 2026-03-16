//a) Elaborar um programa que leia um número. Calcule e informe os seus
//vizinhos, ou seja, o número anterior e posterior.

let numero = Number(prompt("Digite um número: "))
let antecessor = numero-1
let sucessor = numero+1

alert("Vizinhos: " +sucessor+ "e"+antecessor);