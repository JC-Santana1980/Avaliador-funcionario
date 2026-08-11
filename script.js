function avaliarFuncionario(){
    let nome = document.getElementById("nome").value
    let anos = Number(document.getElementById("anos").value)
    let salario = Number(document.getElementById("salario").value) 
    
    let nivel;
    let bonus;
    let pagamento;

    if (anos < 2) {
        nivel = "Junior";
    }else if(anos <=5){
        nivel = "Pleno";
    }else{
        nivel = "Senior"
    }
    
    // Verificacao de salario
    if (salario > 2500) {
        bonus = 300;
    }else{
        bonus = 0;
    }
     
    
    pagamento = salario + bonus;


    document.getElementById("resultado").innerHTML = `
    <h2>Resultado </h2>
    <p>Funcionario:  ${nome}</p>
    <p>Nivel:  ${nivel}</p>
    <p>Salario:  ${salario.toFixed(2)}</p>
    <p>Bonus:  ${bonus.toFixed(2)}</p>
    <p>Pagamento:  ${pagamento.toFixed(2)}</p>
    `
 }