function validaProc(){

    let continuar = true;

    while (continuar) {
    
        let peso = parseFloat(prompt("Digite seu peso (em kg):"));
        console.log("Peso: " + peso);
        let altura = parseFloat(prompt("Digite sua altura (em metros):"));
        console.log("Altura: " + altura);

        imc = peso / (altura * altura)

        console.log("Seu IMC é: " + imc.toFixed(2));

        continuar = confirm("Deseja calcular novamente?");
    }

    console.log("Programa encerrado!");
}