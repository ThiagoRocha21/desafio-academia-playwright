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
  ctx.resposta = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
  ctx.corpo = await ctx.resposta.json();
  expect(ctx.resposta.status()).toBe(200);
});

When('eu solicito o depósito de R$100', async ({ request, ctx }) => {
  const contaApi = new ContaApi(request);
  ctx.requestDeposito = await contaApi.depositar(ctx.corpo.accessToken, 100);
  expect(ctx.requestDeposito.status()).toBe(201);
});

When('eu solicito o depósito de -R$100', async ({ request, ctx }) => {
  const contaApi = new ContaApi(request);
  ctx.requestDepositoNegativo = await contaApi.depositar(ctx.corpo.accessToken, -100);
  expect(ctx.requestDepositoNegativo.status()).toBe(400);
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

When('eu solicito o depósito com um valor negativo', async ({ request, ctx }) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.consultarSemToken();
  ctx.corpo = await ctx.resposta.json();
});

//desafio
Then('a API responde com o status {int}', async ({ ctx }, status) => {
  expect(ctx.resposta.status()).toBe(status);
});

Then('a resposta traz um token de acesso', async ({ ctx }) => {
  expect(ctx.corpo.accessToken).toBeTruthy();
});
//

Then('a resposta traz a mensagem {string}', async ({ ctx }, mensagem) => {
  expect(ctx.corpo.message).toBe(mensagem);
});

Then('o saldo da conta é {int}', async ({ ctx }, saldo) => {
  expect(ctx.corpo.account.balance).toBe(saldo);
});
