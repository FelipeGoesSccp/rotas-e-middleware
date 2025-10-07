const os = require('os');

function exibirInfoSistema() {
    console.log('=== INFORMAÇÕES DO SISTEMA ===');

    // TODO: Exiba a versão do Node.js
    console.log(process.version);

    // TODO: Exiba o sistema operacional
    console.log(os.platform());

    // TODO: Exiba a arquitetura
    console.log(os.arch());

    // TODO: Exiba a quantidade de memória total
    console.log(os.totalmem());

    // TODO: Exiba a quantidade de memória livre
    console.log(os.freemem());

    // TODO: Exiba o diretório atual
    console.log(process.cwd());
}

exibirInfoSistema();
