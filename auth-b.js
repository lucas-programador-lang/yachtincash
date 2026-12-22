// Barra de força e aviso de senhas no cadastro (apenas visual)
(function () {
    const a = document.getElementById('regPass'), b = document.getElementById('regPass2');
    if (!a || !b) return;
    const barra = document.querySelector('.forca i'), aviso = document.getElementById('avisoSenha');
    function atualizar() {
        const s = a.value;
        const n = [s.length >= 8, /[0-9]/.test(s), /[A-Z]/.test(s), /[^A-Za-z0-9]/.test(s)].filter(Boolean).length;
        barra.style.width = n * 25 + '%';
        aviso.textContent = !b.value ? 'Use letras maiúsculas, números e símbolos.'
            : s === b.value ? 'As senhas conferem.' : 'As senhas ainda não são iguais.';
    }
    a.addEventListener('input', atualizar);
    b.addEventListener('input', atualizar);
})();
