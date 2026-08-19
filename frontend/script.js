const API_URL = 'http://localhost:8080/api/idols';

const form = document.getElementById('idolForm');
const idolIdInput = document.getElementById('idolId');
const nomePalcoInput = document.getElementById('nomePalco');
const agenciaInput = document.getElementById('agencia');
const posicaoInput = document.getElementById('posicao');
const idadeInput = document.getElementById('idade');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');
const btnMostrarMais = document.getElementById('btnMostrarMais');
const lista = document.getElementById('listaIdols');
const msg = document.getElementById('mensagem');

let todosIdols = [];
let mostrandoTodos = false;

window.onload = carregarIdols;

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';

    const id = idolIdInput.value;
    const nomePalco = nomePalcoInput.value.trim();
    const agencia = agenciaInput.value;
    const posicaoPrincipal = posicaoInput.value;
    const idade = parseInt(idadeInput.value);

    // Regra 1: Validação de idade mínima (14 anos)
    if (idade < 14) {
        exibirMensagem('A idade mínima para cadastro é 14 anos.', 'error');
        return;
    }

    // Regra 2: Validação da posição Visual (mínimo 16 anos)
    if (posicaoPrincipal === 'VISUAL' && idade < 16) {
        exibirMensagem('Idols com a posição "Visual" devem ter no mínimo 16 anos.', 'error');
        return;
    }

    const idolData = { nomePalco, agencia, posicaoPrincipal, idade };

    try {
        let response;
        if (id) {
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(idolData)
            });
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(idolData)
            });
        }

        if (response.ok) {
            exibirMensagem(id ? 'Idol atualizado com sucesso! ✨' : 'Idol cadastrado com sucesso! 🎵', 'success');
            resetarFormulario();
            carregarIdols();
        } else {
            // Exibe a mensagem de erro retornada pela API (ex: duplicidade de nome)
            const erroTexto = await response.text();
            exibirMensagem(erroTexto || 'Erro ao processar requisição.', 'error');
        }
    } catch (error) {
        console.error('Erro:', error);
        exibirMensagem('Erro ao conectar com o servidor.', 'error');
    }
});

btnCancelar.addEventListener('click', resetarFormulario);

btnMostrarMais.addEventListener('click', () => {
    mostrandoTodos = !mostrandoTodos;
    renderizarLista();
});

async function carregarIdols() {
    try {
        const response = await fetch(API_URL);
        todosIdols = await response.json();
        renderizarLista();
    } catch (error) {
        console.error('Erro ao buscar lista:', error);
    }
}

function renderizarLista() {
    lista.innerHTML = '';

    if (todosIdols.length > 3) {
        btnMostrarMais.style.display = 'block';
        btnMostrarMais.textContent = mostrandoTodos ? 'Mostrar menos' : 'Mostrar mais';
    } else {
        btnMostrarMais.style.display = 'none';
    }

    const idolsParaExibir = mostrandoTodos ? todosIdols : todosIdols.slice(0, 3);

    idolsParaExibir.forEach(idol => {
        const li = document.createElement('li');
        
        li.innerHTML = `
            <div class="idol-info">
                <strong>${idol.nomePalco}</strong> (${idol.idade} anos)<br>
                <small><em>Agência:</em> ${idol.agencia} | <em>Posição:</em> ${idol.posicaoPrincipal}</small>
            </div>
            <div class="idol-acoes">
                <button class="btn-editar" onclick="prepararEdicao(${idol.id})">Editar</button>
                <button class="btn-excluir" onclick="deletarIdol(${idol.id})">Excluir</button>
            </div>
        `;
        
        lista.appendChild(li);
    });
}

function prepararEdicao(id) {
    const idol = todosIdols.find(i => i.id === id);
    if (!idol) return;

    idolIdInput.value = idol.id;
    nomePalcoInput.value = idol.nomePalco;
    agenciaInput.value = idol.agencia;
    posicaoInput.value = idol.posicaoPrincipal;
    idadeInput.value = idol.idade;

    btnSalvar.textContent = 'Salvar Alterações';
    btnCancelar.style.display = 'block';
    form.scrollIntoView({ behavior: 'smooth' });
}

async function deletarIdol(id) {
    if (!confirm('Tem certeza que deseja excluir este Idol?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            exibirMensagem('Idol excluído com sucesso!', 'success');
            if (idolIdInput.value == id) {
                resetarFormulario();
            }
            carregarIdols();
        } else {
            exibirMensagem('Erro ao excluir Idol.', 'error');
        }
    } catch (error) {
        console.error('Erro ao excluir:', error);
        exibirMensagem('Erro ao conectar com o servidor.', 'error');
    }
}

function resetarFormulario() {
    idolIdInput.value = '';
    form.reset();
    btnSalvar.textContent = 'Cadastrar Idol';
    btnCancelar.style.display = 'none';
}

function exibirMensagem(texto, tipo) {
    msg.textContent = texto;
    msg.className = `msg ${tipo}`;
    setTimeout(() => msg.textContent = '', 5000);
}