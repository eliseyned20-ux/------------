function toggleAnswer(answerId) {
    const answer = document.getElementById(answerId);

    if (!answer) {
        return;
    }

    const isHidden = answer.hidden;
    answer.hidden = !isHidden;

    const button = document.querySelector(`button[onclick="toggleAnswer('${answerId}')"]`);

    if (button) {
        button.textContent = isHidden ? "Сховати відповідь" : "Показати відповідь";
    }
}
function sharePage() {
    const shareData = {
        title: document.title,
        text: document.querySelector('meta[name="description"]')?.content || '',
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(shareData).catch(() => {});
        return;
    }

    if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('Посилання скопійовано');
        });
    } else {
        prompt('Скопіюйте посилання:', window.location.href);
    }
}

const ticketForm = document.getElementById("ticket-form");

if (ticketForm) {
    ticketForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const confirmation = document.getElementById("confirmation-message");
        if (confirmation) {
            confirmation.style.display = "block";
            confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    });
}