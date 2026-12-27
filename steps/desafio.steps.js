import { expect } from "@playwright/test";
import { When, Given } from "../support/bdd";
import { Desafio } from "../pages/Desafio.page";
import { UsuariosApi } from "../api/UsuariosApi";
import { ContaApi } from "../api/ContaApi";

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

When('entro no módulo de fluxo bancário', async ({page}) => {
    const desafio = new Desafio(page);
    await desafio.acessarModuloFluxoBancario();
})

When('preencho o campo com o valor de {string}', async ({page}, valor) => {
    const desafio = new Desafio(page);
    await desafio.depositarValor(valor);
})

When('aperto o botão adicionar saldo', async ({page}) => {
    const desafio = new Desafio(page);
    await desafio.apertarBotaoAdicionarSaldo();
})

