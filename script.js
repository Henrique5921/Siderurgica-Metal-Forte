// Variáveis e Constantes do Sistema
let temperaturaAtual = 0;
const LIMITE_MAXIMO = 1200;

// Mapeamento dos Elementos do DOM
const displayTemperatura = document.getElementById('temp-value');
const barraStatus = document.getElementById('status-bar');
const btnAumentar = document.getElementById('btn-increase');
const btnResfriamento = document.getElementById('btn-emergency');

/**
 * Função principal que atualiza a interface e aplica o intertravamento de segurança
 */
function atualizarPainel() {
    // 1. Atualiza o valor numérico na tela
    displayTemperatura.textContent = temperaturaAtual;

    // 2. Calcula a porcentagem para a barra de status (limitado a 100%)
    const porcentagem = (temperaturaAtual / LIMITE_MAXIMO) * 100;
    barraStatus.style.width = `${Math.min(porcentagem, 100)}%`;

    // 3. Lógica Condicional IF/ELSE para Cores e Intertravamento
    if (temperaturaAtual <= 800) {
        // Estado Operacional Seguro
        barraStatus.style.backgroundColor = '#2ecc71'; // Verde
        btnAumentar.disabled = false; // Permite aquecimento
    } 
    else if (temperaturaAtual > 800 && temperaturaAtual < LIMITE_MAXIMO) {
        // Estado de Alerta
        barraStatus.style.backgroundColor = '#f1c40f'; // Amarelo
        btnAumentar.disabled = false; // Ainda permite aquecimento
    } 
    else if (temperaturaAtual >= LIMITE_MAXIMO) {
        // Estado Crítico / Fadiga do Refratário
        barraStatus.style.backgroundColor = '#e74c3c'; // Vermelho
        btnAumentar.disabled = true; // BLOQUEIO DE SEGURANÇA (Intertravamento)
    }
}

// Evento: Aumentar Temperatura (Simula o operador acionando a resistência)
btnAumentar.addEventListener('click', function() {
    // Validação extra de segurança: impede incremento se já estiver no limite
    if (temperaturaAtual < LIMITE_MAXIMO) {
        temperaturaAtual += 100; // Incremento de 100°C por clique
        atualizarPainel();
    }
});

// Evento: Resfriamento de Emergência (Reset do sistema)
btnResfriamento.addEventListener('click', function() {
    temperaturaAtual = 0; // Retorna ao estado inicial
    atualizarPainel();
});

// Inicializa a IHM com os valores padrões
atualizarPainel();