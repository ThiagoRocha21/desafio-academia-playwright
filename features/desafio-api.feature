#language: pt
Funcionalidade: Fluxo bancário pela API da plataforma Testa aí QA
    Como QA
    Quero testar o fluxo bancário diretamente da API
    Para validar o depósito rapidamente 

    @desafio
    Cenário: Usuário logado pela api faz depósito de 100
        Dado que fiz login na api com os dados da .env
        E a resposta traz um token de acesso
        Quando eu solicito o depósito de R$100
        Então a API responde com o status 200
    @desafio
    Cenário: Usuário logado pela api faz depósito com valor negativo
        Dado que fiz login na api com os dados da .env
        E a resposta traz um token de acesso
        Quando eu solicito o depósito de -R$100
        Então a API responde com o status 400
        
    