// Krátké zmáčknutí tlačítka po kliknutí na stažení
document.addEventListener("DOMContentLoaded", () => {
    const downloadBtn = document.querySelector(".btn-download");

    if (downloadBtn) {
        downloadBtn.addEventListener("click", () => {
            downloadBtn.style.transform = "scale(0.97)";
            setTimeout(() => {
                downloadBtn.style.transform = "";
            }, 150);
        });
    }
});
