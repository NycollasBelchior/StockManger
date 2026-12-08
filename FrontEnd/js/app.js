let produtos = [{ id: 1, nome: "camisa", categoria: "moda", quantidade: 2, preco: 48 }];

let proximoId = 2
let tabelaProdutos = document.getElementById("tabelaProdutos")
let cadastrarProduto = document.getElementById("cadastrarProduto")

let editando = false;
let idEditando = null;

cadastrarProduto.addEventListener("click", function () {

    let nome = document.getElementById("nome").value;
    let categoria = document.getElementById("categoria").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let preco = Number(document.getElementById("preco").value);

    if (editando) {

        let produtoEncontrado = produtos.find((produto) =>
            produto.id === idEditando
        );

        produtoEncontrado.nome = nome;
        produtoEncontrado.categoria = categoria;
        produtoEncontrado.quantidade = quantidade;
        produtoEncontrado.preco = preco;

        editando = false;
        idEditando = null;

        cadastrarProduto.textContent = "Cadastrar";

    } else {
        let novoProduto = {
            id: proximoId++,
            nome,
            categoria,
            quantidade,
            preco
        };

        produtos.push(novoProduto);
    }

    document.getElementById("nome").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";

    mostrarProduto();
});


function mostrarProduto() {
    tabelaProdutos.innerHTML = ``;

    for (let produto of produtos) {
        tabelaProdutos.innerHTML += `
    <li>
                <div><p>${produto.nome}</p></div>
                <div><p>${produto.categoria}</p></div>
                <div><p>${produto.quantidade}</p></div>
                <div><p>R$ ${Number(produto.preco).toFixed(2)}</p></div>
                
                <div class="acoes">
                    <button onclick="deletar(${produto.id})">deletar</button>
                    <button onclick="editar(${produto.id})">editar</button>
                </div>
    </li>
    `
    }

}

function deletar(id) {
    produtos = produtos.filter((produto) =>
        produto.id !== id)
    mostrarProduto()
}


function editar(id) {

    let produtoEncontrado = produtos.find((produto) =>
        produto.id === id
    );

    if (!produtoEncontrado) {
        alert("Produto não encontrado!");
        return;
    }

    editando = true;
    idEditando = id;

    document.getElementById("nome").value = produtoEncontrado.nome;
    document.getElementById("categoria").value = produtoEncontrado.categoria;
    document.getElementById("quantidade").value = produtoEncontrado.quantidade;
    document.getElementById("preco").value = produtoEncontrado.preco;

    if (editando) {
        cadastrarProduto.textContent = "Salvar";
    }


    mostrarProduto()
}

mostrarProduto()