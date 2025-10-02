//Serve pra criar mapas de valores que são repetidos no codigo como em uma variavel global
enum Mes {
  Janeiro = "Janeiro",
  Fevereiro = "Fevereiro",
  Marco = "Marco",
  Abril = "Abril",
  Maio = "Maio",
}

console.log(Mes.Janeiro);

const pessoa: { nome: String; mesNascimento: String } = {
  nome: "William",
  mesNascimento: Mes.Marco,
};

if (pessoa.mesNascimento === Mes.Marco) {
  console.log(pessoa);
}
