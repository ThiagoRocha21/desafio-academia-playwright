export class Desafio{
    constructor(page){
        this.botaoFluxoBancario = page.getByTestId('module-btn-banking');
        this.campoDeposito = page.getByTestId('deposit-amount');
        this.botaoAdicionarSaldo = page.getByTestId('deposit-submit');
    }

    async acessarModuloFluxoBancario(){
        await this.botaoFluxoBancario.click();
    }

    async depositarValor(){
        await this.campoDeposito.fill("100")
    }

    async apertarBotaoAdicionarSaldo(){
        await this.botaoAdicionarSaldo.click()
    }



}