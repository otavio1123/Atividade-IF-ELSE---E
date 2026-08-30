let usuario = prompt("Digite o nome de usuário:");
let senha = prompt("Digite a senha:");

if (usuario === "admin" && senha === "1234") {
    alert("Login bem-sucedido!");
} else if (usuario === "admin" && senha !== "1234") {
    alert("Senha incorreta!");
} else {
    alert("Usuário não encontrado!");
}
