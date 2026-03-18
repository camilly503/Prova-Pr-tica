// Classe base
class ComponenteMonitor {
    constructor(id) {
        this.element = document.getElementById(id);
    }
}

// Classe filha (herança)
class CardHardware extends ComponenteMonitor {
    atualizarInterface(valor, tipo) {
        const p = this.element.querySelector("p");

        if (tipo === "cpu") {
            p.textContent = valor + "%";
        } else if (tipo === "ram") {
            p.textContent = valor + " GB";
        } else if (tipo === "temp") {
            p.textContent = valor + "°C";
        }

        // lógica de alerta
        this.element.classList.remove("alerta-critico");

        if (
            (tipo === "cpu" && valor > 90) ||
            (tipo === "temp" && valor > 75)
        ) {
            this.element.classList.add("alerta-critico");
        }
    }
}

// Instanciando os cards
const cpuCard = new CardHardware("cpu");
const ramCard = new CardHardware("ram");
const tempCard = new CardHardware("temp");

// Fetch a cada 2 segundos
async function buscarDados() {
    const resposta = await fetch("/api/status");
    const dados = await resposta.json();

    cpuCard.atualizarInterface(dados.cpu, "cpu");
    ramCard.atualizarInterface(dados.ram, "ram");
    tempCard.atualizarInterface(dados.temperatura, "temp");
}

// Atualização contínua
setInterval(buscarDados, 2000);
buscarDados();