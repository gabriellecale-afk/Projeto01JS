let filmes = [];

document.getElementById("btnCadastrar").addEventListener("click", cadastrarFilme);
document.getElementById("btnfiltroClassificacao").addEventListener("click", filtrarClassificacao);
document.getElementById("btnfiltroAno").addEventListener("click", filtrarAno);

function cadastrarFilme() {
    let titulo = document.getElementById("titulo").value;
    let ano = document.getElementById("ano").value;
    let classificacao = document.getElementById("classificacao").value;

    if (titulo === "" || ano === "" || classificacao === "") {
        alert("Preencha todos os campos!!!");
        return;
    }

    let filme = {
        titulo: titulo,
        ano: Number(ano),
        classificacao: classificacao
    };

    filmes.push(filme);
    limparCampos();
    exibirFilmes(filmes);
}

function exibirFilmes(lista) {
    let texto = lista.map(f =>
        `${f.titulo} (${f.ano}) - Classificação: ${f.classificacao}`
    ).join("<br>");
    //Join; Junta todos os itens de uma lista (Array) e os transforma em uma única frase (String)

    document.getElementById("listaFilmes").innerHTML = texto;
    //Document; Serve como a porta de entrada para manipular o conteúdo da página
    //GetElementeById; Ele vasculha o HTML e "pega" um elemento que tenha um ID específico
}

function filtrarClassificacao() {
    let filtro = document.getElementById("filtroClassificacao").value;
    let resultado = filmes.filter(f => f.classificacao === filtro);
    exibirFilmes(resultado);
}

function filtrarAno() {
    let filtro = Number(document.getElementById("filtroAno").value);
    let resultado = filmes.filter(f => f.ano === filtro);
    exibirFilmes(resultado);
    //Value; Uma propriedade usada para ler (ou mudar) o que o usuário digitou em um
}

function limparCampos() {
    document.getElementById("titulo").value = "";
    document.getElementById("ano").value = "";
    document.getElementById("classificacao").value = "";
}