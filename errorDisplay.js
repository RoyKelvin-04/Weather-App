export const displayError = function displayError(error){
    const errorBox = document.querySelector('.errorBox');
    const errorMessage = document.querySelector('.custom-error-message');
    errorBox.classList.add('show');
    errorMessage.textContent = error;

    setTimeout(() => {
        errorBox.classList.remove('show');
    }, 1200);
}