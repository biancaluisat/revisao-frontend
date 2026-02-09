const pessoa = {
    nome: "Bianca",
    idade: 17,
    apresentar: function() {
        setTimeout(() => {
            console.log("Olá, meu nome é " + this.nome + " e tenho " + this.idade + " anos");
        }, 1000);
    }
};

pessoa.apresentar();

const pessoa_2 = {
    nome: "Bianca",
    falar() {
        console.log("Meu nome é " + this.nome);
    }
}

pessoa_2.falar()