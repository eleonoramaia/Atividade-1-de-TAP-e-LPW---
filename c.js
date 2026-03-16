//c)Elaborar um programa para uma loja, o qual leia o preço de um produto e
//informe as opções de pagamento da loja. Calcule e informe o valor para
//pagamento à vista com 10% de desconto e o valor em 3x.

let precoProduto= Number(prompt("Preço do Produto: "))
let valoraVista= precoProduto*0.9
let parcela= precoProduto/3

alert("Preço: R$ "+ precoProduto+ "À Vista: R$ "+valoraVista+ " Ou 3x de: R$ "+parcela)