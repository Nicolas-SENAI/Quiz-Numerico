// Declarações globais
let maxNum;
let tentativasRestantes;
let random;
let historico;

function startGame() {
    const dificuldade = document.getElementById('Dificuldade');
    if (!dificuldade.value || dificuldade.value === '...') {
        alert('Escolha a dificuldade!');
        return;
    }

    // Alterando valor de maxNum e tentativas baseado na dificuldade
    switch (parseInt(dificuldade.value)) {
        case 1: // Easy
            maxNum = 50;
            tentativasRestantes = 10;
            break;
        case 2: // Medium
            maxNum = 100;
            tentativasRestantes = 7;
            break;
        case 3: // Hard
            maxNum = 200;
            tentativasRestantes = 5;
            break;
    }
    document.getElementById('tentativas').textContent = tentativasRestantes;


    random = Math.floor(Math.random() * maxNum) + 1;

    // Atualizando min/max do input baseado na dificuldade
    const input = document.getElementById('respostaInput');
    input.min = '1';
    input.max = maxNum;
    input.placeholder = `Digite de 1 a ${maxNum}`;


    // Troca de telas
    document.getElementById('telaInicial').style.display = 'none';
    document.getElementById('telaJogo').style.display = 'block';


}

function verificarResposta() {
    const resposta = parseInt(document.getElementById('respostaInput').value);
    const feedback = document.getElementById('feedback');

    if (isNaN(resposta) || resposta < 1 || resposta > maxNum) {
        feedback.textContent = 'Número inválido!';
        feedback.className = 'text-danger mt-2 mb-0';
        feedback.style.display = 'block';
        return;
    }

    const novoItem = document.createElement('li');
    novoItem.textContent = resposta;
    lista.appendChild(novoItem);

    tentativasRestantes--;
    document.getElementById('tentativas').textContent = tentativasRestantes;

    const diferenca1 = Math.abs(random - resposta);
    const diferenca2 = Math.abs(resposta - random);

    const tolerancia = Math.ceil(maxNum * 0.15); // 15% do alcance do número

    if (resposta === random) {
        feedback.textContent = `🎉 Acertou! Era ${random}!`;
        feedback.className = 'text-success mt-2 mb-0';
    } else if (resposta < random && diferenca1 <= tolerancia || resposta > random && diferenca2 <= tolerancia) {
        feedback.textContent = `🔥 QUENTE!🔥`;
        feedback.className = 'text-danger mt-2 mb-0';
    } else {
        feedback.textContent = `❄️ FRIO! ❄️`;
        feedback.className = 'text-primary mt-2 mb-0';
    }

    feedback.style.display = 'block';
    document.getElementById('respostaInput').value = '';

    if (tentativasRestantes === 0 && resposta !== random) {
        setTimeout(() => alert(`Game Over! Era ${random}`), 500);
    }
}

function retornar() {

    // Volta pra tela inicial
    document.getElementById('telaInicial').style.display = 'block';
    document.getElementById('telaJogo').style.display = 'none';

    // Limpa o feedback
    const feedback = document.getElementById('feedback');
    feedback.textContent = '';
    feedback.style.display = 'none';

    // Limpa o histórico
    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    // Reseta o input
    document.getElementById('respostaInput').value = '';

    // Reseta a dificuldade
    document.getElementById('Dificuldade').selectedIndex = 0; // Volta pra "..."

    // Opcional: reseta pontuação
    document.getElementById('score').textContent = '0';

    console.log('Jogo resetado para novo desafio!');
}
