let te = document.getElementById('t-sobre')
let csobre = 0
function sobre() {
    csobre++
    if (csobre == 0) {
        te.innerText = 'Quando algo me incomoda, gosto de pensar sozinho e resolver no meu tempo. Nem tudo precisa ser falado na hora, às vezes o silêncio ajuda a entender melhor.'
    }
    if (csobre == 1) {
        te.innerText = 'Estou sempre buscando evoluir, tanto como pessoa quanto no que faço no dia a dia. Um passo de cada vez, sempre olhando pra frente.'
    }
    if (csobre == 2) {
        te.innerText = 'Sou alguém observador, que prefere ouvir antes de falar. Conversas sinceras e pessoas de verdade fazem muita diferença pra mim.'
    }
    if (csobre == 3) {
        te.innerText = 'Gosto de levar a vida com calma, sem pressa e sem forçar nada. Acredito que cada fase tem seu tempo e tento aproveitar o momento do jeito mais leve possível.'
        csobre = -1
    }
}



let aviso = document.getElementById('aviso')
aviso.addEventListener('animationend', ()=> {
    aviso.remove()
})

