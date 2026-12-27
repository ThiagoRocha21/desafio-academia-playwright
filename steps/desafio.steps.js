import { expect } from "@playwright/test";
import { When } from "../support/bdd";
import { Desafio } from "../pages/Desafio.page";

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

