// ===== QUANDO A PÁGINA CARREGAR =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 TechServices carregado com sucesso!');
    
    // ===== MENU MOBILE =====
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('open');
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
    
    // Fechar menu ao clicar fora
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav__wrapper') && navMenu.classList.contains('open')) {
            navMenu.classList.remove('open');
            const icon = menuToggle?.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
    
    // ===== CONTADOR DE CARACTERES =====
    const descricao = document.getElementById('descricao');
    const contador = document.getElementById('contador');
    
    if (descricao) {
        descricao.addEventListener('input', function() {
            const length = this.value.length;
            contador.innerHTML = `<i class="fas fa-font"></i> ${length}/1000 caracteres`;
            
            if (length > 900) {
                contador.style.color = '#FF6B6B';
            } else if (length > 700) {
                contador.style.color = '#FFB800';
            } else {
                contador.style.color = '#94A3B8';
            }
        });
    }
    
    // ===== BARRA DE PROGRESSO =====
    const form = document.getElementById('formSuporte');
    const progressBar = document.querySelector('.form__progress-bar');
    const progressLabel = document.getElementById('progressLabel');
    
    function atualizarProgresso() {
        const campos = {
            titulo: document.getElementById('titulo').value.trim(),
            categoria: document.getElementById('categoria').value,
            descricao: document.getElementById('descricao').value.trim().length >= 20,
            nome: document.getElementById('nome').value.trim(),
            email: document.getElementById('email').value.trim()
        };
        
        let preenchidos = 0;
        if (campos.titulo) preenchidos++;
        if (campos.categoria) preenchidos++;
        if (campos.descricao) preenchidos++;
        if (campos.nome) preenchidos++;
        if (campos.email) preenchidos++;
        
        const porcentagem = Math.round((preenchidos / 5) * 100);
        progressBar.style.setProperty('width', porcentagem + '%');
        progressLabel.textContent = porcentagem + '% completo';
        
        // Mudar cor conforme progresso
        if (porcentagem === 100) {
            progressLabel.style.color = '#00C9A7';
        } else if (porcentagem > 50) {
            progressLabel.style.color = '#FFB800';
        } else {
            progressLabel.style.color = '#94A3B8';
        }
    }
    
    // Atualizar progresso ao digitar
    document.querySelectorAll('#formSuporte input, #formSuporte select, #formSuporte textarea')
        .forEach(campo => {
            campo.addEventListener('input', atualizarProgresso);
            campo.addEventListener('change', atualizarProgresso);
        });
    
    // ===== VALIDAÇÃO =====
    function validarCampo(campo) {
        const erroElement = document.getElementById(`erro${campo.id.charAt(0).toUpperCase() + campo.id.slice(1)}`);
        
        campo.classList.remove('error');
        if (erroElement) {
            erroElement.classList.remove('visible');
            erroElement.textContent = '';
        }
        
        let valido = true;
        let mensagem = '';
        
        if (campo.hasAttribute('required') && !campo.value.trim()) {
            valido = false;
            mensagem = '⚠️ Este campo é obrigatório.';
        } else if (campo.id === 'email' && campo.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(campo.value.trim())) {
                valido = false;
                mensagem = '⚠️ Digite um e-mail válido.';
            }
        } else if (campo.id === 'titulo' && campo.value.trim() && campo.value.trim().length < 5) {
            valido = false;
            mensagem = '⚠️ O título deve ter pelo menos 5 caracteres.';
        } else if (campo.id === 'descricao' && campo.value.trim() && campo.value.trim().length < 20) {
            valido = false;
            mensagem = '⚠️ A descrição deve ter pelo menos 20 caracteres.';
        }
        
        if (!valido) {
            campo.classList.add('error');
            if (erroElement) {
                erroElement.textContent = mensagem;
                erroElement.classList.add('visible');
            }
        }
        
        return valido;
    }
    
    // Validar ao sair do campo
    document.querySelectorAll('#formSuporte input, #formSuporte select, #formSuporte textarea')
        .forEach(campo => {
            campo.addEventListener('blur', function() {
                validarCampo(this);
            });
            
            campo.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validarCampo(this);
                }
            });
        });
    
    // ===== MÁSCARA TELEFONE =====
    const telefone = document.getElementById('telefone');
    if (telefone) {
        telefone.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value.length <= 2) {
                    value = `(${value}`;
                } else if (value.length <= 7) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
                } else {
                    value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
                }
            }
            this.value = value;
        });
    }
    
    // ===== ENVIO DO FORMULÁRIO =====
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let tudoValido = true;
            
            // Validar todos os campos
            const campos = this.querySelectorAll('[required]');
            campos.forEach(campo => {
                if (!validarCampo(campo)) {
                    tudoValido = false;
                }
            });
            
            if (tudoValido) {
                // Efeito de loading
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
                submitBtn.disabled = true;
                
                // Simular envio
                setTimeout(() => {
                    // Mensagem de sucesso
                    const successHTML = `
                        <div class="form__success" style="
                            background: linear-gradient(135deg, #00C9A7, #00A889);
                            color: white;
                            padding: 20px 24px;
                            border-radius: 12px;
                            margin-bottom: 24px;
                            display: flex;
                            align-items: center;
                            gap: 16px;
                            animation: slideDown 0.5s ease;
                        ">
                            <i class="fas fa-check-circle" style="font-size: 2rem;"></i>
                            <div>
                                <strong style="font-size: 1.1rem;">Chamado enviado com sucesso!</strong>
                                <p style="margin: 0; opacity: 0.9; font-size: 0.9rem;">
                                    Número do chamado: #${Math.floor(Math.random() * 10000)}
                                </p>
                            </div>
                        </div>
                    `;
                    
                    const formHeader = document.querySelector('.form__header');
                    const existingSuccess = document.querySelector('.form__success');
                    if (existingSuccess) existingSuccess.remove();
                    formHeader.insertAdjacentHTML('afterend', successHTML);
                    
                  
                    form.reset();
                    progressBar.style.setProperty('width', '0%');
                    progressLabel.textContent = '0% completo';
                    contador.innerHTML = '<i class="fas fa-font"></i> 0/1000 caracteres';
                    
                    
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                   
                    document.querySelector('.chamado-form').scrollIntoView({ behavior: 'smooth' });
                    
                   
                    setTimeout(() => {
                        const success = document.querySelector('.form__success');
                        if (success) {
                            success.style.transition = 'all 0.5s ease';
                            success.style.opacity = '0';
                            success.style.transform = 'translateY(-20px)';
                            setTimeout(() => success.remove(), 500);
                        }
                    }, 5000);
                    
                }, 2000);
            } else {
            
                const firstError = this.querySelector('.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    firstError.focus();
                }
            }
        });
    }
    
  
    const cards = document.querySelectorAll('.stat-card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, observerOptions);
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});


const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);