function ValidarLogin(event) {
    // evitar o envio padrão do formulário
    event.preventDefault()

    // definir login e senha de entrada do formulário
    const usuarioValido = "admin"
    const senhaValida = "12345"
    
    // constantes que iram receber o login e senha que será verificado
    const usuarioInput = document.getElementById("usuario").value
    const senhaInput = document.getElementById("password").value
    const mensagemErro = document.getElementById("mensagem-erro")
    mensagemErro.textContent = ""

    // verificação de login
    if (usuarioInput === usuarioValido && senhaInput === senhaValida){
        alert("Login realizado com sucesso! Redirecionando...")
        window.location.href = "agendamento.html"
    }else{
        mensagemErro.textContent = "Usuário ou senha inválidos Inválidas"
        document.getElementById("usuario").value = ""
        document.getElementById("password").value = ""
        document.getElementById("usuario").focus()    
    }

}function Agendar(event) {

    event.preventDefault()

    if (document.getElementById("FormAgendamento").checkValidity()){
    
    const nome = document.getElementById("nome").value
    const email = document.getElementById("email").value
    const telefone = document.getElementById("telefone").value
    const idade = document.getElementById("idade").value
    const dataconsulta = document.getElementById("data").value
    const horario = document.getElementById("hora").value
    const especialidade = document.getElementById("especialidade").value
    const medico = document.getElementById("medico").value
    const sintomas = document.getElementById("sintomas").value
    
    const convenio = document.querySelector("input[name='convenio']:checked")?.value
    
    const servicosselect = document.querySelectorAll("input[name='servico']:checked")
    const servicos = Array.from(servicosselect).map(i => i.value)
    
    const paciente = {
        nome,
        email,
        telefone,
        idade,
        dataconsulta,
        horario,
        especialidade,
        convenio,
        servicos,
        medico,
        sintomas
    }

    localStorage.setItem("paciente_agendado", JSON.stringify(paciente))
    alert("Consulta Agendada com Sucesso!")
    console.log(paciente)
      
    document.getElementById("FormAgendamento").reset()
    window.location.replace("index.html")
    document.getElementById("usuario").focus()

} else {
    document.getElementById("FormAgendamento").reportValidity()
}
}