document.addEventListener('DOMContentLoaded', () => {
    // VARIÁVEIS DO FORMULÁRIO 
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-mensagem');
    const successModal = document.getElementById('modal-sucesso');
    const closeModalButton = document.getElementById('fechar-modal');

    if (successModal) {
        successModal.style.display = 'none';
    }

    if (!contactForm) return; 

    // Função auxiliar para validar e-mail
    const validateEmail = (email) => {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };

    // --- LÓGICA DE ENVIO E VALIDAÇÃO ---
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio real do formulário

        // Captura os valores dos campos
        const name = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('mensagem').value.trim();
        
        formMessage.style.display = 'none'; // Esconde a mensagem anterior
        let isValid = true;
        let errorMessage = '';

        // Validação de preenchimento
        if (!name || !email || !message) {
            isValid = false;
            errorMessage = 'Por favor, preencha todos os campos.';
        } 
        
        // Validação de e-mail (só se todos os campos estiverem preenchidos)
        if (isValid && !validateEmail(email)) {
            isValid = false;
            errorMessage = 'Insira um endereço de e-mail válido.';
        }
        
        if (isValid) {
            // SIMULAÇÃO DE SUCESSO
            formMessage.style.display = 'block';
            formMessage.style.color = 'green';
            formMessage.textContent = 'Enviando...';

            // Simula um atraso de 1 segundo para o "envio"
            setTimeout(() => {
                contactForm.reset(); 
                formMessage.style.display = 'none';
                
                // Exibe a modal de sucesso
                if (successModal) {
                    successModal.style.display = 'flex'; 
                } else {
                    alert("Mensagem enviada com sucesso!");
                }

            }, 1000);

        } else {
            // Exibe o erro
            formMessage.style.display = 'block';
            formMessage.style.color = 'red';
            formMessage.textContent = errorMessage;
        }
    });

    // --- FECHAR MODAL---
    if (closeModalButton) {
        closeModalButton.addEventListener('click', () => {
            successModal.style.display = 'none';
        });
    }
});