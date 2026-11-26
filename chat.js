const socket = io();


const loginScreen = document.getElementById('login-screen');
const chatScreen = document.getElementById('chat-screen');


const loginForm = document.getElementById('login-form');
const messageForm = document.getElementById('message-form');


const nomeInput = document.getElementById('nome');
const mensagemInput = document.getElementById('mensagem');


const mensagens = document.getElementById('mensagens');
const usuarioAtual = document.getElementById('usuario-atual');


let meuNome = '';


// CONEXÃO COM O SERVIDOR


socket.on('connect', () => {
    console.log('Conectado ao servidor!');
});


// ENTRAR NO CHAT


loginForm.addEventListener('submit', (e) => {
    e.preventDefault();


    meuNome = nomeInput.value.trim();


    if (meuNome === '') {
        alert('Digite seu nome!');
        return;
    }


    socket.emit('entrar', meuNome);


    usuarioAtual.textContent = meuNome;


    loginScreen.style.display = 'none';
    chatScreen.style.display = 'flex';


    mensagemInput.focus();
});


// ENVIAR MENSAGEM


messageForm.addEventListener('submit', (e) => {
    e.preventDefault();


    const texto = mensagemInput.value.trim();


    if (texto === '') {
        return;
    }


    socket.emit('mensagem', texto);


    mensagemInput.value = '';
    mensagemInput.focus();
});


// RECEBER MENSAGEM


socket.on('mensagem recebida', (dados) => {


    const boasVindas = mensagens.querySelector('.boas-vindas');


    if (boasVindas) {
        boasVindas.remove();
    }


    const mensagem = document.createElement('div');


    mensagem.classList.add('mensagem');


    if (dados.nome === meuNome) {
        mensagem.classList.add('minha');
    }


    const nome = document.createElement('strong');
    nome.textContent = dados.nome;


    const texto = document.createElement('div');
    texto.textContent = dados.texto;


    const horario = document.createElement('span');
    horario.classList.add('horario');
    horario.textContent = dados.horario;


    mensagem.appendChild(nome);
    mensagem.appendChild(texto);
    mensagem.appendChild(horario);


    mensagens.appendChild(mensagem);


    mensagens.scrollTop = mensagens.scrollHeight;
});