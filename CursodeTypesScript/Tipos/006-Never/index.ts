const error = (): never => {
  throw new Error("Erro qualquer");
};

//O Never é utilizado quando a função nunca retorna um valor
//Exemplo 1: Função que sempre lança um erro
//Exemplo 2: Função que possui um loop infinito

/*
const loop = (): never => {
  while (true) {
    console.log("loop infinito");
  }
};
*/

const validate = (value: any) => {
  if (typeof value === "string") {
    return console.log("É uma string");
  } else if (typeof value === "number") {
    return console.log("É um numero");
  }

  console.log(error());
};

validate(true);
