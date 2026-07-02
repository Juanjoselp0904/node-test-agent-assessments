function procesar(texto) {
  return texto.trim().toUpperCase();
}

class Contador {
  constructor() {
    this.valor = 0;
  }

  incrementar() {
    this.valor += 2;
    return this.valor;
  }
}

module.exports = { procesar, Contador };
