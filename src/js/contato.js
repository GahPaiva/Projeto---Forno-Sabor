
const formulario = document.getElementById("form-contato");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const assunto = document.getElementById("assunto").value;
    const mensagem = document.getElementById("mensagem").value;

    const telefone = "5511999999999";

    const texto = `
Olá! Meu nome é ${nome}.

E-mail: ${email}

Assunto: ${assunto}

Mensagem:
${mensagem}
    `;

    const link = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

    window.open(link, "_blank");
});
