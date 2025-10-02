//:? O Optional é utilizado quando um parâmetro de uma função não é obrigatório

const fn = (nome: string, idade?: number) => {
  if (!idade) {
    return `nome : ${nome}, "idade" sem valor definido `;
  }

  return `nome : ${nome}, "idade" ${idade}  `;
};
console.log(fn("William", 30));
console.log(fn("William"));

const pessoa: { nome: string; idade?: number } = { nome: "William" };
