let produtos = [{id: 1 ,nome: "camisa", categoria: "moda", quantidade: 2, preco: 48}];

let proximoId = 2
let tabelaProdutos = document.getElementById("tabelaProdutos")


function cadastrarProduto(){
    let nome = document.getElementById("nome")
    let categoria = document.getElementById("categoria")
    let quantidade = document.getElementById("quantidade")
    let moda = document.getElementById("moda")
    let preco = document.getElementById("preco")

    let novoProduto = {
        id: proximoId++,
        nome,
        categoria,
        quantidade,
        moda,
        preco
    }

    produtos.push(novoProduto)
    mostrarProduto()
}

function mostrarProduto(){
 tabelaProdutos.innerHTML = ``;

 for(let produto of produtos){
    tabelaProdutos.innerHTML += `
    <li>
    <div><p>${produto.nome}</p></div>
                <div><p>${produto.categoria}</p></div>
                <div><p>${produto.quantidade}</p></div>
                <div><p>${produto.preco}</p></div>
                
                <div class="acoes">
                    <button onclick="deletar(${produto.id})">deletar</button>
                    <button onclick="editar(${produto.id})">editar</button>
                </div>
    </li>
    `
 }

}

mostrarProduto()