
const adviceList = [
    "Не бойся ошибаться — ошибки ведут к росту!",
    "Сделай сегодня хоть маленький шаг к своей мечте. 🚀",
    "Ты способен на большее, чем думаешь. 💪",
    "Отдых - это тоже часть продуктивности. 😌",
    "Повторяй: 'Я справлюсь'. И это сработает (наверно). ✨",
    "Начни с самого трудного дела - остальное покажется лёгким. ",
    "Цени процесс, а не только результат. 🎯",
    "Одна хорошая мысль в день меняет жизнь. 🧠",
    "Будь добрее к себе - это важнее, чем кажется. ❤️",
    "упал-вставай, встал-упай, упай-чокопай, не суди не гуди, не дубай вада будидабуди дабудай 😊",
    "Делай то, что делает тебя счастливым. 🎨",
    "Сегодня идеальный день, чтобы начать новое. 🌅",
    "Сравнивай себя только с собой вчерашним. 📈",
    "Маленькие победы ведут к большим успехам. 🏆",
    "SIX SEVEN6️⃣7️⃣"
];


const adviceTextElement = document.getElementById('adviceText');
const button = document.getElementById('getAdviceBtn');


function getRandomAdvice() {
    const randomIndex = Math.floor(Math.random() * adviceList.length);
    return adviceList[randomIndex];
}


function updateAdvice() {
    
    adviceTextElement.style.opacity = '0';
    
    setTimeout(() => {
        const newAdvice = getRandomAdvice();
        adviceTextElement.textContent = newAdvice;
        adviceTextElement.style.opacity = '1';
    }, 200);
}


button.addEventListener('click', updateAdvice);

