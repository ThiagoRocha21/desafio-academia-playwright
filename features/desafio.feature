#language: pt
@desafio
Funcionalidade: transferências bancárias
    Como visitante da plataforma 
    Quero acessar o fluxo bancário
    Para testar as funcionalidades

    Contexto:
        Dado que acesso a plataforma
        E faço login com o meu usuário do arquivo .env
        E entro no módulo de fluxo bancário

    Cenário: Depósito de dinheiro
        Quando preencho o campo com o valor de R$100
        E aperto o botão adicionar saldo 
        Então vejo a mensagem "Saldo adicionado com sucesso."
        