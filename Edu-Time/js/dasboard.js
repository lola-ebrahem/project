const countdownElement = document.getElementById('countdown');
const examDate = new Date('2025-02-10T09:00:00').getTime();

const interval = setInterval(function() {
    const now = new Date().getTime();
    const distance = examDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownElement.innerHTML = `${days} يوم و ${hours} ساعة و ${minutes} دقيقة و ${seconds} ثانية`;
    if (distance < 0) {
        clearInterval(interval);
        countdownElement.innerHTML = "تم الاختبار!";
    }
}, 1000);