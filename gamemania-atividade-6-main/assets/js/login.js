document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("loginForm");
    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");

    emailInput.focus();

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email.toLowerCase());
    }

    function showToast(message) {
        let toast = document.createElement("div");
        toast.className = "gm-toast";
        toast.textContent = message;

        Object.assign(toast.style, {
            position: "fixed",
            right: "18px",
            bottom: "60px",
            background: "rgba(0,0,0,0.75)",
            color: "#fff",
            padding: "10px 14px",
            borderRadius: "10px",
            zIndex: "99999",
            boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
            fontSize: "14px"
        });

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transition = "opacity .3s ease";
            setTimeout(() => toast.remove(), 350);
        }, 2000);
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (!validateEmail(email)) {
            showToast("Por favor, insira um e-mail válido.");
            emailInput.focus();
            return;
        }

        if (password.length < 6) {
            showToast("A senha deve ter pelo menos 6 caracteres.");
            passwordInput.focus();
            return;
        }

        showToast("Login realizado com sucesso!");

        setTimeout(() => {
            window.location.href = "gamemania.html";
        }, 1200);
    });
});
