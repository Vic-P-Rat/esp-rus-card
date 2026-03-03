// Данные для карточек (примеры)
const cardsData = [
    { spanish: "Hola", russian: "Привет" },
    { spanish: "Adiós", russian: "До свидания" },
    { spanish: "Gracias", russian: "Спасибо" },
    { spanish: "Perro", russian: "Собака" },
    { spanish: "Hola", russian: "Привет" },
    { spanish: "Adiós", russian: "Пока" },
    { spanish: "Sí", russian: "Да" },
    { spanish: "No", russian: "Нет" },
    { spanish: "Por favor", russian: "Пожалуйста" },
    { spanish: "De nada", russian: "Пожалуйста (ответ на благодарность)" },
    { spanish: "Buenos días", russian: "Доброе утро" },
    { spanish: "Buenas tardes", russian: "Добрый день" },
    { spanish: "Buenas noches", russian: "Доброй ночи" },
    { spanish: "Perdón", russian: "Прости" },
    { spanish: "Lo siento", russian: "Мне жаль" },
    { spanish: "Salud", russian: "Будь здоров" },
    { spanish: "¿Cómo estás?", russian: "Как дела?" },
    { spanish: "Estoy bien", russian: "У меня хорошо" },
    { spanish: "Me llamo...", russian: "Меня зовут..." },
    { spanish: "Encantado/a", russian: "Рад/рада знакомству" },
    { spanish: "Un momento", russian: "Минутку" },
    { spanish: "Esperaré", russian: "Подожду" },
    { spanish: "Claro", russian: "Конечно" },
    { spanish: "Necesito ayuda", russian: "Мне нужна помощь" },
    { spanish: "No entiendo", russian: "Я не понимаю" },
    { spanish: "Repita por favor", russian: "Повторите, пожалуйста" },
    { spanish: "Dónde está el baño?", russian: "Где туалет?" },
    { spanish: "Está lejos", russian: "Это далеко" },
    { spanish: "Poco", russian: "Немного" },
    { spanish: "Mucho", russian: "Много" },
    { spanish: "Mañana", russian: "Завтра" },
    { spanish: "Hoy", russian: "Сегодня" },
    { spanish: "Ayer", russian: "Вчера" },
    { spanish: "Siempre", russian: "Всегда" },
    { spanish: "Nunca", russian: "Никогда" },
    { spanish: "Amigo", russian: "Друг" },
    { spanish: "Novia", russian: "Девушка" },
    { spanish: "Chico", russian: "Парень" },
    { spanish: "Trabajo", russian: "Работа" },
    { spanish: "Comida", russian: "Еда" },
    { spanish: "Agua", russian: "Вода" },
    { spanish: "Juego", russian: "Игра" },
    { spanish: "Libro", russian: "Книга" },
    { spanish: "Calle", russian: "Улица" },
    { spanish: "Ciudad", russian: "Город" },
    { spanish: "Mar", russian: "Море" },
    { spanish: "Montana", russian: "Гора" },
    { spanish: "Playa", russian: "Пляж" },
    { spanish: "Sol", russian: "Солнце" },
    { spanish: "Luna", russian: "Луна" },
    { spanish: "Noche", russian: "Ночь" },
    { spanish: "Tarde", russian: "Вечер" },
    { spanish: "Tiempo", russian: "Время" },
    { spanish: "Vino", russian: "Вино" },
    { spanish: "Queso", russian: "Сыр" },
    { spanish: "Fruta", russian: "Фрукт" },
    { spanish: "Verano", russian: "Лето" },
    { spanish: "Invierno", russian: "Зима" },
    { spanish: "Otoño", russian: "Осень" },
    { spanish: "Primavera", russian: "Весна" }
    // Здесь добавьте оставшиеся 297 карточек
];

// Текущий индекс карты
let currentIndex = null;

// Функция для показа случайной карточки
function showRandomCard() {
    let randomIndex = Math.floor(Math.random() * cardsData.length);
    while(randomIndex === currentIndex && cardsData.length > 1){
        randomIndex = Math.floor(Math.random() * cardsData.length);
    }
    currentIndex = randomIndex;
    document.getElementById("spanish-word").textContent = cardsData[currentIndex].spanish;
    document.getElementById("russian-translation").textContent = cardsData[currentIndex].russian;
}

// Запуск первой случайной карточки при загрузке страницы
window.onload = () => {
    showRandomCard();
};

// Клик на кнопку "Посмотреть"
document.getElementById("show-btn").addEventListener("click", function(){
    const flashCard = document.getElementById("flash-card");
    flashCard.classList.toggle("flip");
});

// Клик на кнопку "Далее"
document.getElementById("next-btn").addEventListener("click", function(){
    const flashCard = document.getElementById("flash-card");
    flashCard.classList.remove("flip");
    showRandomCard();
});

