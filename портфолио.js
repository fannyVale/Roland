const BOT_TOKEN = "8537423645:AAFIghBAU-UKP5t9UZl_wVLrIX4bo9t4f4U";

const CHAT_ID = "6339768842";
document.getElementById("telegramForm").addEventListener("submit", async (e) => {
e.preventDefault();

const form = e.target;
const data = new FormData(form);

const message = `
Имя: ${data.get("name")}
телефон: ${data.get("phone")}
Доп.Инфор: ${data.get("description")}
Сумма: ${data.get("amount")} ₽
`;

const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`

const response = await fetch(url, {
    method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: 'HTML'
        })
})
if (response.ok) {
    alert("ok")
}else {
    alert("not")
    console.error(await response.text)
}
});
