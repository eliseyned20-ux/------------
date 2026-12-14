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