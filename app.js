// 1. Objeto Pessoa com método apresentar
const pessoa = {
    nome: "Carlos Silva",
    idade: 28,
    apresentar: function() {
        return `Olá, meu nome é ${this.nome} e eu tenho ${this.idade} anos.`;
    }
};

// 2. Objeto Carro com método ligar
const carro = {
    marca: "Toyota",
    modelo: "Corolla",
    ligar: function() {
        console.log("Carro ligado");
    }
};

// 3. Objeto Loja com lista de produtos
const loja = {
    nome: "Tech Store",
    produtos: {
        "Notebook": 3500,
        "Mouse": 120,
        "Teclado": 250,
        "Monitor": 1100
    }
};

// --- TESTES ---

console.log("--- Teste Pessoa ---");
console.log(pessoa.apresentar());

console.log("\n--- Teste Carro ---");
carro.ligar();

console.log("\n--- Teste Loja (Listando Produtos) ---");
// Usando Object.entries para listar chave e valor
for (const [produto, preco] of Object.entries(loja.produtos)) {
    console.log(`${produto}: R$ ${preco}`);
}