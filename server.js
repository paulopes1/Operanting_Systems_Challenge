// Importa bibliotecas
const express = require('express');
const fs = require('fs');
const path = require('path');
const helmet = require('helmet');

// Caminhos dos arquivos de log (ajustados para Windows)
const LOG_DIR = 'C:\\logs\\xp';
const ACCESS_LOG = path.join(LOG_DIR, 'xp_access.log');
const OP_LOG = path.join(LOG_DIR, 'xp_operation.log');

// Cria a aplicação Express
const app = express();
app.use(helmet());            // segurança básica
app.use(express.json());      // permite receber JSON no body

// Endpoint para registrar logs de ACESSO
app.post('/logs/access', (req, res) => {
  const data = {
    ts: new Date().toISOString(), // timestamp
    type: 'access',
    body: req.body                // conteúdo enviado pelo cliente
  };

  // Adiciona a linha no arquivo
  fs.appendFileSync(ACCESS_LOG, JSON.stringify(data) + '\n');
  res.json({ ok: true });
});

// Endpoint para registrar logs de OPERAÇÃO
app.post('/logs/operation', (req, res) => {
  const data = {
    ts: new Date().toISOString(),
    type: 'operation',
    body: req.body
  };

  fs.appendFileSync(OP_LOG, JSON.stringify(data) + '\n');
  res.json({ ok: true });
});

// Inicia o servidor na porta 3001
app.listen(3001, () => console.log('XP Logging Service rodando na porta 3001'));
