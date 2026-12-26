export class ContaApi {
  constructor(request) {
    this.request = request;
  }

  async consultar(token) {
    return await this.request.get('/api/banking/account', {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async depositar(token, amount = 100){
    return await this.request.post('/api/banking/deposits', {
      headers: { Authorization: `Bearer ${token}`},
      data: {
        "amount": amount,
        "description": "Depósito para testes"
      }
    })
  }

  async consultarSemToken() {
    return await this.request.get('/api/banking/account');
  }
}
