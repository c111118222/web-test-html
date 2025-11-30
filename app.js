// 商品資料（範例）——名稱 / 價格 / 簡短描述
const products = [
    { name: "紅蓮:暗影 蓮花", price: 3580, img:"guren.png" },
    { name: "灰姑娘 水晶公主", price: 3580, img:"cinderella.png" },
    { name: "神罰 初次的愛戀", price: 3580, img:"modernia.png" },
    { name: "DORO", price: 1580, img:"DORO.png" },
    { name: "阿妮斯 睡衣", price: 3280, img:"anis.png" },
    { name: "毒蛇 睡衣", price: 3280, img:"viper.png" }
];

const productList = document.getElementById("productList");

// 將商品渲染成 Bootstrap 卡片
function renderProducts(list) {
    productList.innerHTML = "";
    list.forEach(function (p, index) {
        const col = document.createElement("div");
        col.className = "col-md-4";

        col.innerHTML = `
    <div class="card h-100 product-card shadow-sm border-0">
        <img src="images/${p.img}" class="card-img-top" alt="${p.name}">
        <div class="card-body">
            <h5 class="card-title mb-1">${p.name}</h5>
            <p class="card-text fw-semibold mb-3">NT$ ${p.price}</p>
            <button class="btn btn-dark mt-auto add-to-cart" data-index="${index}">
                加入購物車
            </button>
        </div>
    </div>
`;
        productList.appendChild(col);
    });

    // 為每個「加入購物車」按鈕綁定事件
    document.querySelectorAll(".add-to-cart").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const index = Number(this.dataset.index);
            addToCart(index);
        });
    });
}

renderProducts(products);

// -------------------- 購物車邏輯 --------------------
let cart = [];

const cartItemsBody = document.getElementById("cartItems");
const cartTotalSpan = document.getElementById("cartTotal");
const cartCountSpan = document.getElementById("cartCount");
const clearCartBtn = document.getElementById("clearCart");

// 新增商品到購物車
function addToCart(productIndex) {
    const product = products[productIndex];
    const existing = cart.find(item => item.name === product.name);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    renderCart();
}

// 渲染購物車內容
function renderCart() {
    cartItemsBody.innerHTML = "";

    if (cart.length === 0) {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td colspan="4" class="text-center text-muted py-3">
                目前購物車是空的，先去上面選幾樣想買的商品吧！
            </td>
        `;
        cartItemsBody.appendChild(row);
        cartTotalSpan.textContent = "NT$ 0";
        cartCountSpan.textContent = "0";
        return;
    }

    let total = 0;
    let count = 0;

    cart.forEach(function (item, idx) {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        count += item.quantity;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>NT$ ${item.price.toLocaleString("zh-TW")}</td>
            <td>
                <div class="d-flex align-items-center gap-2">
                    <button type="button" class="btn btn-sm btn-outline-secondary"
                            data-action="minus" data-index="${idx}">-</button>
                    <span>${item.quantity}</span>
                    <button type="button" class="btn btn-sm btn-outline-secondary"
                            data-action="plus" data-index="${idx}">+</button>
                </div>
            </td>
            <td>NT$ ${subtotal.toLocaleString("zh-TW")}</td>
        `;
        cartItemsBody.appendChild(row);
    });

    cartTotalSpan.textContent = "NT$ " + total.toLocaleString("zh-TW");
    cartCountSpan.textContent = String(count);

    // 綁定 + / - 按鈕
    cartItemsBody.querySelectorAll("button").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const action = this.dataset.action;
            const index = Number(this.dataset.index);
            if (action === "plus") {
                cart[index].quantity += 1;
            } else if (action === "minus") {
                cart[index].quantity -= 1;
                if (cart[index].quantity <= 0) {
                    cart.splice(index, 1);
                }
            }
            renderCart();
        });
    });
}

// 清空購物車
clearCartBtn.addEventListener("click", function () {
    cart = [];
    renderCart();
});

// 一開始先渲染空購物車
renderCart();

// -------------------- 訂單表單驗證 --------------------
const orderForm = document.getElementById("orderForm");
const orderResult = document.getElementById("orderResult");

orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const payment = document.getElementById("paymentMethod").value;
    const address = document.getElementById("customerAddress").value.trim();
    const agree = document.getElementById("agree").checked;

    // 簡單必填檢查
    if (!name || !phone || !email || !payment || !address || !agree) {
        orderResult.textContent = "請確認所有必填欄位都已填寫，並勾選同意條款。";
        orderResult.classList.remove("text-success");
        orderResult.classList.add("text-danger");
        return;
    }

    if (cart.length === 0) {
        orderResult.textContent = "購物車目前是空的，請先選擇至少一樣商品再送出訂購資訊。";
        orderResult.classList.remove("text-success");
        orderResult.classList.add("text-danger");
        return;
    }

    // 簡單顯示成功訊息（實際專題可改成送到後端）
    orderResult.textContent = `謝謝 ${name} 的訂購！我們將以 ${email} 或 ${phone} 與您聯繫，確認付款與出貨細節。`;
    orderResult.classList.remove("text-danger");
    orderResult.classList.add("text-success");

    // 如果只是 demo，可以選擇清空表單與購物車
    // orderForm.reset();
    // cart = [];
    // renderCart();
});
