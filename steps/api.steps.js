import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { ContaApi } from '../api/ContaApi.js';
import { gerarUsuario } from '../support/dados.js';

Given('que cadastrei um novo usuário pela API', async ({ request, ctx }) => {
  ctx.usuario = gerarUsuario();
  const usuariosApi = new UsuariosApi(request);
  const resposta = await usuariosApi.cadastrar(ctx.usuario);
  expect(resposta.status()).toBe(201);
});

//desafio
Given('que fiz login na api com os dados da .env', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  const response = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
  const body = await response.json()
  expect(response.status()).toBe(200);
  ctx.token = body.accessToken;
});

When('eu solicito o depósito de {float}', async ({ request, ctx }, valor) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.depositar(ctx.token, valor);
  ctx.body = await ctx.resposta.json();
});
// 

When('cadastro um novo usuário pela API', async ({ request, ctx }) => {
  ctx.usuario = gerarUsuario();
  const usuariosApi = new UsuariosApi(request);
  ctx.resposta = await usuariosApi.cadastrar(ctx.usuario);
  ctx.corpo = await ctx.resposta.json();
});

When('cadastro o mesmo usuário novamente pela API', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  ctx.resposta = await usuariosApi.cadastrar(ctx.usuario);
  ctx.corpo = await ctx.resposta.json();
});

When('faço login pela API', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  ctx.resposta = await usuariosApi.login(ctx.usuario.email, ctx.usuario.senha);
  ctx.corpo = await ctx.resposta.json();
  ctx.token = ctx.corpo.accessToken;
});

When('consulto a minha conta pela API', async ({ request, ctx }) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.consultar(ctx.token);
  ctx.corpo = await ctx.resposta.json();
});

When('consulto a conta pela API sem token', async ({ request, ctx }) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.consultarSemToken();
  ctx.corpo = await ctx.resposta.json();
});

//desafio
Then('responde com a mensagem {string}', async ({ ctx }, mensagem) => {
  expect(ctx.body.message).toBe(mensagem)
});

Then('a API responde com o status {int}', async ({ ctx }, status) => {
  expect(ctx.resposta.status()).toBe(status);
});

Then('a resposta traz um token de acesso', async ({ ctx }) => {
  expect(ctx.token).toBeTruthy();
});
//

Then('a resposta traz a mensagem {string}', async ({ ctx }, mensagem) => {
  expect(ctx.corpo.message).toBe(mensagem);
});

Then('o saldo da conta é {int}', async ({ ctx }, saldo) => {
  expect(ctx.corpo.account.balance).toBe(saldo);
});
