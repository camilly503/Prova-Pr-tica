const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Classe HardwareEngine
class HardwareEngine {
    gerarDados() {
        return {
            cpu: Math.floor(Math.random() * 101), // 0 a 100%
            ram: Math.floor(Math.random() * 17),  // 0 a 16GB
            temperatura: Math.floor(Math.random() * (90 - 30 + 1)) + 30 // 30°C a 90°C
        };
    }
}

// Endpoint
app.get('/api/status', (req, res) => {
    const hardware = new HardwareEngine();
    res.json(hardware.gerarDados());
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});