setTimeout(() => {
    const alerta = document.querySelector(".alert");
    if (alerta) {
        alerta.classList.add("fade");
        setTimeout(() => alerta.remove(), 1000);
    }
}, 4000);