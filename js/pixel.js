class ItemMagico {
    constructor(id, nome, tipo, raridade, poder,preço,ativo){
        this.id = id;
        this.nome = nome;
        this.tipo = tipo;
        this.raridade = raridade;
        this.preço = preço;
        this.ativo = ativo;
        this.mensagem = this.mensagem;
    }
    ativar(){
        this.ativo = true;
    }
    getPrecoFormatado(){
        let formatter = Intl.NumberFormat.("pt-BR")
              
    }
       return =` ${this.nome} [${this.tipo}]  
Raridade: ${this.raridade} | Poder: ${this.poder}  
Preço: ${this.getPrecoFormatado()} | Ativo: ${this.ativo ? "Sim" : "Não"}`;
}


const itens = [
  new ItemMagico(1, "Espada do Destino", "Arma", "Épico", 85, 120.50),
  new ItemMagico(2, "Elmo da Bravura", "Armadura", "Raro", 60, 75.00),
  new ItemMagico(3, "Poção de Cura Superior", "Poção", "Incomum", 25, 20.90),
  new ItemMagico(4, "Arco dos Ventos", "Arma", "Lendário", 95, 210.00),
  new ItemMagico(5, "Escudo do Guardião", "Armadura", "Raro", 70, 95.75),
  new ItemMagico(6, "Poção de Mana Antiga", "Poção", "Comum", 15, 10.00),
  new ItemMagico(7, "Machado do Berserker", "Arma", "Épico", 88, 130.00),
  new ItemMagico(8, "Armadura de Cristal", "Armadura", "Lendário", 100, 250.00),
  new ItemMagico(9, "Poção de Invisibilidade", "Poção", "Raro", 40, 45.50),
  new ItemMagico(10, "Anel do Tempo", "Acessório", "Épico", 78, 160.00)
]

tentarMelhorar() {
        const chanceSucesso = 0.5; 
        const sucesso = Math.random() < chanceSucesso; 
        let feedback = {};
        
        const indiceAtual = ItemMagico.HIERARQUIA_RARIDADE.indexOf(this.raridade);

        
        if (this.raridade === "Lendário") {
            feedback.status = "erro";
            feedback.mensagem = `❌ ${this.nome} item atingiu seu limite máximo,não pode ser melhorado.`;
            return feedback;
        }

        if (sucesso) {
            this.raridade = ItemMagico.HIERARQUIA_RARIDADE[indiceAtual + 1];
            this.poder *= 1.20; 
            this.preco *= 1.50; 
            feedback.status = "sucesso";
            feedback.mensagem = `✔ Melhoria Concluída! ${this.nome} agora é ${this.raridade}. Novo Poder: ${this.poder.toFixed(0)}. Novo Preço: ${this.getPrecoFormatado()}.`;

        } else {
            feedback.status = "falha";
            feedback.mensagem = `Melhoria FALHOU. Tente novamente!`;
        }
        
        return feedback;
    }

