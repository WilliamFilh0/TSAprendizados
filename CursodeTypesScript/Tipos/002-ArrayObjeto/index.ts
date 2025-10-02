const pedido: String = "Pizza";
let numero: number = 10;

let deuBom: boolean = true;

deuBom = false;

//So recebe string e retorna string
const fun = (value: String): string => {
  return value.toUpperCase();
};

console.log(fun("Olá Mundo!"));

//tuplas
//So pode receber os tipos declarados e na ordem correta e so pode ter 3 itens
let array: [string, number, boolean] = ["Olá", 123, true];

//Pode receber qualquer tipo, mas apenas os tipos declarados e na quantidade que quiser
let array2: Array<string | number> = ["Olá", "Mundo", 5, 10, 15, 20];
/*
console.log(array2);
console.log(array);
*/

//Criando um objeto com tipagem
let obj1: { nome: string; sobrenome: string; idade: number; deuBom: boolean } =
  {
    nome: "Silva",
    sobrenome: "Souza",
    idade: 30,
    deuBom: true,
  };

//Criando um array de objetos com tipagem
let obj2: Array<{ nome: string; idade: number }> = [
  { nome: "Silva", idade: 30 },
  { nome: "Souza", idade: 25 },
];

console.log(obj1);
console.log(obj2);
