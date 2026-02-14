// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
  // Create floating hearts
  createFloatingHearts();
  
  // Create rose petals
  createRosePetals();
});

// Function to create floating hearts
function createFloatingHearts() {
  const container = document.getElementById('heartsContainer');
  const hearts = ['❤️', '💕', '💖', '💗', '🧡'];
  
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.left = Math.random() * 100 + '%';
      heart.style.animationDuration = (6 + Math.random() * 4) + 's';
      heart.style.animationDelay = Math.random() * 5 + 's';
      container.appendChild(heart);
      
      // Remove and recreate after animation
      setTimeout(() => {
        heart.remove();
        createFloatingHearts();
      }, 10000);
    }, i * 500);
  }
}

// Function to create rose petals
function createRosePetals() {
  const container = document.getElementById('petalsContainer');
  const petals = ['🌹', '🌸', '💐', '🌺'];
  
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const petal = document.createElement('div');
      petal.className = 'petal';
      petal.innerHTML = petals[Math.floor(Math.random() * petals.length)];
      petal.style.left = Math.random() * 100 + '%';
      petal.style.animationDuration = (8 + Math.random() * 4) + 's';
      petal.style.animationDelay = Math.random() * 3 + 's';
      container.appendChild(petal);
      
      setTimeout(() => {
        petal.remove();
        createRosePetals();
      }, 12000);
    }, i * 600);
  }
}

// Function to show love letter
function showLoveLetter() {
  const name = document.getElementById('partnerName').value.trim();
  const loveLetter = document.getElementById('loveLetter');
  const loveLetterSection = document.getElementById('loveLetterSection');
  const buttonSection = document.getElementById('buttonSection');
  const message = document.getElementById('message');
  
  if (name) {
    loveLetter.innerHTML = `Dear <strong>${name}</strong> tersayang,<br><br>
    Di hari Valentine yang istimewa ini, aku ingin mengingatkanmu betapa spesialnya kamu bagiku. 
    Setiap hari bersamamu adalah anugerah yang indah. Senyummu membuat hariku bersinar, 
    tawamu adalah musik favoritku, dan kehadiranmu adalah hadiah terindah dalam hidupku.<br><br>
    Aku mencintaimu lebih dari semua kata-kata yang bisa aku ungkapkan. 
    Kamu adalah segalanya bagiku! 💖`;
  }
  
  loveLetterSection.classList.remove('hidden');
  buttonSection.classList.add('hidden');
  message.innerHTML = 'Bacalah surat cinta ini dengan penuh cinta... 💕';
}

// Function when user says YES
function sayYes() {
  const resultSection = document.getElementById('resultSection');
  resultSection.className = 'result result-yes';
  resultSection.innerHTML = `
    <h2>YAY! 🎉</h2>
    <p>Kami resmi menjadi pasangan Valentine! 💕✨</p>
    <p style="margin-top: 15px;">Terima kasih telah menjadi orang spesial dalam hidupku! ❤️</p>
  `;
  resultSection.classList.remove('hidden');
  
  // Celebration effect
  celebrate();
}

// Function when user says NO
function sayNo() {
  const resultSection = document.getElementById('resultSection');
  resultSection.className = 'result result-no';
  resultSection.innerHTML = `
    <p>Tidak apa-apa! Aku akan terus berusaha sampai kamu mau! 💪😊</p>
    <p style="margin-top: 10px;">Jangan lupa, aku selalu mencintaimu! ❤️</p>
  `;
  resultSection.classList.remove('hidden');
}

// Celebration effect
function celebrate() {
  const container = document.getElementById('heartsContainer');
  const emojis = ['🎉', '🎊', '💕', '✨', '❤️', '💖'];
  
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const emoji = document.createElement('div');
      emoji.style.position = 'absolute';
      emoji.style.fontSize = '30px';
      emoji.style.left = Math.random() * 100 + '%';
      emoji.style.top = '50%';
      emoji.style.animation = 'floatUp 3s ease-out forwards';
      emoji.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
      container.appendChild(emoji);
      
      setTimeout(() => {
        emoji.remove();
      }, 3000);
    }, i * 100);
  }
}
