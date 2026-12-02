const BASE_URL= "https://strapi.kitek-pg.ru"
const API_URL = `${BASE_URL}/api/fashions?populate=*`
const API_TOKEN = "9be66a01d3a0f46bb8c8fda0ae09c8c69101fcb9ef15bed4c4d3dc66a4a4b5961064115051bfc8e7852c15553704646d6d9d484dae2ca602d7554755c29191fd508bc3cf554791fc61d960cb856191b40a252bc917969f926472d07f0ff41f4e525dae9047af2e2e8c7521160943d959dca4339c43367687e324ec2abccf04e6"
const statusE1 = document.querySelector("#status")
const cardsE1 = document.querySelector("#cards")

function createCard(item) {
    return `
    <article class="card">
                    <img
                        class="card__image"
                        src="https://via.placeholder.com/300x200"
                        alt="Название" />
                    <div class="card__body">
                        <h2 class="card__title">${item.title}</h2>
                        <p class="card__text">Короткое описание записи.</p>
                        <div class="card__footer">
                            <span class="card__price">1200 ₽</span>
                            <span class="badge badge--yes">В наличии</span>
    `
}
console.log(statusE1, cardsE1)
async function loadFashion() {
    try {
        statusE1.textContent = 'Загрузка'
       const res = await fetch(API_URL, {
    headers: {
        Authorization: `Bearer ${API_TOKEN}`
    },
}) 
    if (!res.ok) {
throw new Error(`Ошибка запроса: ${res.status}`);
    }

const data = await res.json()
console.log(data)

cardsE1.innerHTML = data.data.map(createCard).join("")
statusE1.textContent=""
    }
    catch (error) {
console.error(error)
statusE1.textContent = `Не удалось загрузить данные: ${error.message}`
    }
}  
loadFashion()