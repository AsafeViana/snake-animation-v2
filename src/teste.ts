function apresentarMensagem(nome: string): string {
    return `Olá, ${nome}! Nossa cobrinha está evoluindo.`;
}

const mensagem = apresentarMensagem("Desenvolvedor");

console.log(mensagem);