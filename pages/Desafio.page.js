export class Desafio{
    constructor(page){
        this.botaoFluxoBancario = page.getByTestId('module-btn-banking') //trocar isso por um mapeamento sem data test id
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