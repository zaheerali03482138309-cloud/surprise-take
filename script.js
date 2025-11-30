// Button aur message container ko select karein
const button = document.getElementById('surpriseButton');
const messageContainer = document.getElementById('messageContainer');

// Button par click hone ka intezaar karein
button.addEventListener('click', function() {
    // Button ko chupa dein taa-ke dobara click na ho
    button.style.display = 'none';
    
    // Aap user ko bata sakte hain ke intezaar karein
    alert('Aapka surprise 10 seconds mein aayega. Intezaar kijiye!');

    // 10,000 milliseconds = 10 seconds
    setTimeout(() => {
        // Message container se 'hidden' class hata dein
        messageContainer.classList.remove('hidden');
        
        // Optional: Message ko center mein laane ke liye kuch aur styling
        messageContainer.style.textAlign = 'center';
        
    }, 10000); // 10 seconds ka delay
});