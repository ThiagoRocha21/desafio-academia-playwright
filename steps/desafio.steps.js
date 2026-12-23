import { expect } from "@playwright/test";
import { Then, When, Given } from "../support/bdd";
import { Desafio } from "../pages/Desafio.page";
import { LoginPage } from "../pages/LoginPage";

When('clico no módulo de fluxo bancário', async ({page}) => {
    const desafio = new Desafio(page);
    await desafio.acessarModuloFluxoBancario();
})

When('preencho o campo com o valor de R$100', async ({page}) => {
    const desafio = new Desafio(page);
    await desafio.depositarValor();
})

When('aperto o botão adicionar saldo', async ({page}) => {
    const desafio = new Desafio(page);
    await desafio.apertarBotaoAdicionarSaldo();
})

