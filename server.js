const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Certifique-se de que index.html, chat.html e style.css estejam dentro da pasta "public"
app.use(express.static('public'));

const historicoMensagens = [];

io.on('connection', (socket) => {
    console.log('Usuário conectado:', socket.id);

    socket.on('entrar', (nome) => {
        socket.nome = nome;
        
        // Envia o histórico para quem acabou de entrar
        socket.emit('historico', historicoMensagens);
        
        // Avisa os outros usuários
        socket.broadcast.emit('usuario entrou', nome);
    });

    // Evento ajustado para 'chat message'
    socket.on('chat message', (texto) => {
        if (!socket.nome || !texto.trim()) {
            return;
        }

        const dadosMensagem = {
            nome: socket.nome,
            mensagem: texto, // Propriedade ajustada para 'mensagem'
            horario: new Date().toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit'
            })
        };

        historicoMensagens.push(dadosMensagem);

        // Evento ajustado para 'chat message'
        io.emit('chat message', dadosMensagem);
    });

    socket.on('disconnect', () => {
        if (socket.nome) {
            io.emit('usuario saiu', socket.nome);
        }
    });
});

server.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});