const pedido = (pedido: String | Number) => {
  return `O pedido é ${pedido}`;
};
console.log(pedido(123));
console.log(pedido("123"));
