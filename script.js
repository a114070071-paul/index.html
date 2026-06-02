const btn = document.getElementById("contactBtn");
const message = document.getElementById("message");

btn.addEventListener("click", () => {
    message.innerHTML =
        "感謝您的瀏覽！歡迎透過 Email 或電話與我聯絡。<br><strong>電話：0971-866-091</strong>"; 
        // 💡 請把上面的 0912-345-678 替換成你真實的電話號碼喔！
});