# language: pt
@front-api
Funcionalidade: Massa de teste criada pela API
  Como QA
  Quero criar o usuário pela API e usar pela tela
  Para preparar os dados de forma rápida

  Cenário: Usuário criado pela API entra pela tela
    Dado que cadastrei um novo usuário pela API
    E que acesso a plataforma
    Quando faço login com o usuário criado
    Então vejo a saudação com o meu nome

  @desafio
  Cenário: Usuário logado pela api faz depósito de 100
    Dado que fiz login na api com os dados da .env
    E a resposta traz um token de acesso
    Quando eu solicito o depósito de R$100
    Então a API responde com o status 200