
        const senhaCofre = [7, 7, 7];
        let cofreAberto = false;

        function executarAcao(acao) {

            let tela = document.getElementById("mensagem");

            switch (acao) {

                case "jogar":

                    let palpite = [];

                    for (let i = 0; i < 3; i++) {
                        let valor = document.getElementById("num" + i).value;
                        palpite[i] = Number(valor);
                    }

                    let acertos = 0;

                    for (let i = 0; i < 3; i++) {
                        if (palpite[i] === senhaCofre[i]) {
                            acertos++;
                        }
                    }

                    if (
                        document.getElementById("num0").value === "" ||
                        document.getElementById("num1").value === "" ||
                        document.getElementById("num2").value === ""
                    ) {
                        tela.innerHTML = "Preencha os três números!";
                        tela.style.color = "orange";
                        break;
                    }

                    if (acertos === 3) {
                        cofreAberto = true;
                    } else {
                        cofreAberto = false;
                    }

                    if (cofreAberto === true) {
                        tela.innerHTML = "Parabéns! Cofre aberto!";
                        tela.style.color = "lightgreen";
                    } else {
                        tela.innerHTML = "Senha incorreta! Você acertou " + acertos + " números.";
                        tela.style.color = "red";
                    }

                    break;

                case "dica":

                    if (senhaCofre[0] % 2 === 0) {
                        tela.innerHTML = "Dica: O primeiro número é PAR!";
                    } else {
                        tela.innerHTML = "Dica: O primeiro número é ÍMPAR!";
                    }

                    tela.style.color = "lightblue";

                    break;

                case "limpar":

                    for (let i = 0; i < 3; i++) {
                        document.getElementById("num" + i).value = "";
                    }

                    cofreAberto = false;
                    tela.innerHTML = "Aguardando tentativa...";
                    tela.style.color = "white";

                    break;
            }
        }
