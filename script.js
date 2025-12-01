const CORRECT_PASSWORD = "06062025";
let noClickCount = 0;
const messages = [
    "Yanlış cevap, bir daha dene. 😉",
    "Cevabın kabul edilmedi! Try again... 🥺",
    "beni çok seviyorsunn kabul ettt? 😊"
];

const loginPage = document.getElementById('login-page');
const contentPage = document.getElementById('content-page');
const questionText = document.getElementById('question');
const yesButton = document.getElementById('yes-button');
const noButton = document.getElementById('no-button');
const mainContent = document.getElementById('main-content');

// --- Şifre Kontrolü ---
function checkPassword() {
    const enteredPassword = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    if (enteredPassword === CORRECT_PASSWORD) {
        loginPage.style.display = 'none';
        contentPage.style.display = 'block';
    } else {
        errorMessage.textContent = "Hatalı şifre. İpucunu tekrar oku! 👀";
    }
}

// --- EVET/HAYIR Butonları ---

// HAYIR Butonu Mantığı
noButton.addEventListener('click', () => {
    if (noClickCount < messages.length) {
        questionText.textContent = messages[noClickCount];
        noClickCount++;
    } else {
        // 4. tıklamadan sonra butonu kaçırma
        noButton.style.position = 'absolute';
        // Butonu rastgele bir yere hareket ettir, tıklamayı zorlaştır
        noButton.style.transform = `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px)`;
        noButton.style.transition = 'transform 0.1s ease'; 
    }
});

// EVET Butonu Mantığı
yesButton.addEventListener('click', () => {
    // Mesajı değiştir
    questionText.textContent = "Beni çok sevdiğini biliyordum sevgilimmm! 🥰";
    
    // Butonları gizle
    yesButton.style.display = 'none';
    noButton.style.display = 'none';

    // Ana içeriği göster
    mainContent.style.display = 'block';
});