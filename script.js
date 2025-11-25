function fazerLogin() {
    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;
    const mensagemErro = document.getElementById("mensagemErro");

    if (usuario === "admin" && senha === "123") {
        alert("Login bem-sucedido!");
        window.location.href = "galeria.html";
    } else {
        mensagemErro.textContent = "Usuário ou senha !";
    }
}