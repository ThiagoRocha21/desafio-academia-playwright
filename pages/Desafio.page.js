export class Desafio{
    constructor(page){
        this.botaoFluxoBancario = page.locator('.module-card').filter({hasText: 'Banco QA'}).getByRole('button', {name: 'Acessar'})
        this.campoDeposito = page.getByLabel('Valor do depósito');
        this.botaoAdicionarSaldo = page.getByRole('Button', {name: 'Adicionar saldo'});
    }

    async acessarModuloFluxoBancario(){
        await this.botaoFluxoBancario.click();
    }

    async depositarValor(valor){
        await this.campoDeposito.fill(valor)
    }

    async apertarBotaoAdicionarSaldo(){
        await this.botaoAdicionarSaldo.click()
    }
}