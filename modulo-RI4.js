class Cliente {
    #cpf
    constructor(nome, cpf){
        this.nome = nome
        this.enderecos = new Set()
        this.telefones = new Set()
        this.#cpf = cpf
    }

    get pegarCpf(){
        return this.#cpf
    }

    get pegarNomeMaiusculo(){
        return this.nome.toUpperCase()
    }

    get pegarNomeMinusculo(){
        return this.nome.toLowerCase()
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    pegarTelefone(){
        let detalhesTelefone = ''
        for (const telefone of this.telefones){
            detalhesTelefone += `DDD: ${telefone.ddd} número: ${telefone.numero}\n`
        }
        return detalhesTelefone
    }

    adicionarEndereco(endereco){
        this.enderecos.add(endereco)
    }

    pegarEnderecos(){
        let detalhesEnderecos = ''
        for (const endereco of this.enderecos){
            detalhesEnderecos += `Estado: ${endereco.estado} Cidade: ${endereco.cidade} rua: ${endereco.rua} numero: ${endereco.numero}`
        }
        return detalhesEnderecos.trim()
    }
}

class Telefone {
    constructor(ddd, numero){
        this.ddd = ddd
        this.numero = numero
    }
}

class Endereco{
    constructor(estado, cidade, rua, numero){
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }

    get pegarEstadoMaiusculo(){
        return this.estado.toUpperCase()
    }

    get pegarEstadoMinusculo(){
        return this.estado.toLowerCase()
    }

    get pegarCidadeMaiusculo(){
        return this.cidade.toUpperCase()
    }

    get pegarCidadeMinusculo(){
        return this.cidade.toLowerCase()
    }

    get pegarRuaMaiusculo(){
        return this.rua.toUpperCase()
    }

    get pegarRuaMinusculo(){
        return this.rua.toLowerCase()
    }
}

class Empresa{
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj){
        this.enderecos = new Set()
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    get pegarCnpj(){
        return this.#cnpj
    }

    get pegarRazaoMaiusculo(){
        return this.razaoSocial.toUpperCase()
    }

    get pegarRazaoMinusculo(){
        return this.razaoSocial.toLowerCase()
    }

    get pegarNomeFanMaiusculo(){
        return this.nomeFantasia.toUpperCase()
    }

    get pegarNomeFanMinusculo(){
        return this.nomeFantasia.toLowerCase()
    }

    adicionarCliente(cliente) {
        this.clientes.add(cliente);
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    pegarTelefone(){
        let detalhesTelefone = ''
        for (const telefone of this.telefones){
            detalhesTelefone += `DDD: ${telefone.ddd} número: ${telefone.numero} `
        }
        return detalhesTelefone.trim()
    }

    adicionarEndereco(endereco){
        this.enderecos.add(endereco)
    }

    pegarEnderecos(){
        let detalhesEnderecos = ''
        for (const endereco of this.enderecos){
            detalhesEnderecos += `Estado: ${endereco.estado} Cidade: ${endereco.cidade} rua: ${endereco.rua} numero: ${endereco.numero}`
        }
        return detalhesEnderecos
    }

    detalhe() {
        let detalhesClientes = ''

        for (const cliente of this.clientes) {
            detalhesClientes += `Nome: ${cliente.nome}\n${cliente.pegarEnderecos()}\n${cliente.pegarTelefone()}\n`
        }

return `
Razão Social: ${this.razaoSocial}
Nome Fantasia: ${this.nomeFantasia}
-----------------------------------
${detalhesClientes}
`
    }
}

export {Cliente, Telefone, Endereco, Empresa}