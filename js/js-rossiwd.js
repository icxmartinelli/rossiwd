// Protegendo o e-mail
/* document.addEventListener("DOMContentLoaded", function () {
    const user = "suporte";
    const domain = "rossiwd.com.br";
    const email = user + "@" + domain;
}); */

// Gerando link do WhatsApp
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("btnEnviar").addEventListener("click", function formContinuar() {

        // Captura os valores dos campos
        let nome = document.getElementById("cname").value;
        let email = document.getElementById("cemail").value;
        let telefone = document.getElementById("cphone").value;
        let mensagem = document.getElementById("cmessage").value;
        let origem = "Página Inicial rossiwd.com.br";

        // Seleciona os elementos do modal
        let modalTitulo = document.querySelector("#modalContinuar .modal-title");
        let modalMensagem = document.querySelector("#modalContinuar .modal-body p");
        //let modal = new bootstrap.Modal(document.querySelectorAll("modalContinuar")); // Instancia o modal

        if (nome === "" || (telefone === "" && email === "") || mensagem === "") {
            modalTitulo.textContent = "Atenção";
            modalMensagem.textContent = "Por favor, preencha os campos para continuar! Nome, mensagem e telefone ou e-mail são obrigatórios.";
            modal.show();
        } else {
            // Número de WhatsApp para onde será enviado
            let numeroWhatsApp = "+55 17 98135-8874";
            numeroWhatsApp = numeroWhatsApp.replace(" ", "");
            numeroWhatsApp = numeroWhatsApp.replace("+", "");
            numeroWhatsApp = numeroWhatsApp.replace("-", "");

            mensagem = mensagem.replace(/\n/g, "%0D%0A");

            // Formatar mensagem
            let texto = `*Nome:* ${nome}`;
            texto = texto + `%0D%0A*E-mail:* ${email}`;
            texto = texto + `%0D%0A*Telefone:* ${telefone}`;
            texto = texto + `%0D%0A*Mensagem:* ${mensagem}`;

            // Criar link para WhatsApp
            let url = `https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${texto}`;

            window.open(url, "_blank");

            modalTitulo.textContent = "Quase lá!";
            modalMensagem.textContent = "Agradecemos o contato! Por favor, verifique a nova aba do WhatsApp para iniciar a conversa.";
            modal.show();
        }
    });
});

// Protegendo o e-mail e WhatsApp
document.addEventListener("DOMContentLoaded", function () {
    // Construir e-mail
    const user = "suporte";
    const domain = "rossiwd.com.br";
    const email = user + "@" + domain;

    // Aplicar em TODOS os links de e-mail
    const emailLinks = document.querySelectorAll('a[name="email-escondido"]');
    emailLinks.forEach(link => {
        link.href = "mailto:" + email;
        if (!link.querySelector('i')) { link.textContent = email; }
    });

    // Aplicar em textos de e-mail (sem link)
    const emailTexts = document.querySelectorAll('[data-email-placeholder]');
    emailTexts.forEach(element => {
        element.textContent = email;
    });

    // WhatsApp
    const whatsapp1 = "+55 17 98135-8874";
    const whatsapp2 = "+55 17 99165-3852";

    // Aplicar links de WhatsApp
    const whatsappLinks = document.querySelectorAll('[data-whatsapp="1"]');
    whatsappLinks.forEach(link => {
        const numero = whatsapp1.replace(/\D/g, ''); // Remove tudo que não é número
        link.href = "https://wa.me/" + numero;
        if (!link.querySelector('i')) { // Se não tiver ícone, adiciona o número
            link.textContent = whatsapp1;
        }
    });

    const whatsappLinks2 = document.querySelectorAll('[data-whatsapp="2"]');
    whatsappLinks2.forEach(link => {
        const numero = whatsapp2.replace(/\D/g, '');
        link.href = "https://wa.me/" + numero;
        if (!link.querySelector('i')) {
            link.textContent = whatsapp2;
        }
    });

    const telefone = "+55 17 99165-3852";

    const telefoneLinks = document.querySelectorAll('[data-phone="1"]');
    telefoneLinks.forEach(link => {
        const numero = telefone.replace(/\D/g, '');
        link.href = "tel:" + numero;
        link.textContent = telefone;
    });

    const phoneTexts = document.querySelectorAll('[data-phone-placeholder]');
    phoneTexts.forEach(element => {
        element.textContent = telefone;
    });
});
