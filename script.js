let cart = [];

function checkLogin() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;
    if (user === "admin" && pass === "admin") { showMenu(); } 
    else { document.getElementById("error-msg").innerText = "Login Failed"; }
}

function showMenu() {
    var mainContent = document.getElementById("main-content");
    mainContent.style.maxWidth = "500px";
    mainContent.innerHTML = `
        <h3 style="text-align:center;">Main Menu</h3>
        <div class="menu-grid">
            <div class="menu-card" onclick="showSubPage('Order')">1. Order</div>
            <div class="menu-card" onclick="showSubPage('Stock')">2. Stock</div>
            <div class="menu-card" onclick="showSubPage('Waste MNG & ANA')">3. Waste MNG & ANA</div>
            <div class="menu-card" onclick="showSubPage('Journal')">4. Jedger</div>
        </div>
        <button onclick="location.reload()" style="background:#95a5a6; margin-top:20px;">Logout</button>
    `;
}

function showSubPage(title) {
    var mainContent = document.getElementById("main-content");
    if (title === 'Order') {
        mainContent.style.maxWidth = "1200px"; 
        mainContent.style.width = "100%";
        mainContent.style.padding = "5px";

        mainContent.innerHTML = `
            <style>
                /* ควบคุม Layout หลักให้เป็น 3 คอลัมน์ตลอดเวลา */
                .order-wrapper {
                    display: flex;
                    flex-direction: row;
                    gap: 10px;
                    align-items: flex-start;
                    justify-content: center;
                    width: 100%;
                    overflow-x: hidden; /* กันจอมือถือล้น */
                }

                /* คอลัมน์ที่ 1: หมวดหมู่ (ซ้าย) */
                .sidebar-cat {
                    flex: 0 0 120px; /* ล็อคความกว้างฝั่งซ้าย */
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                /* คอลัมน์ที่ 2: รายการอาหาร (กลาง) */
                .menu-content {
                    flex: 1; /* ยืดหยุ่นตามที่เหลือ */
                    border: 1px solid #eee;
                    border-radius: 15px;
                    padding: 10px;
                    background: #fff;
                    min-height: 400px;
                }

                /* คอลัมน์ที่ 3: ตะกร้า (ขวา) */
                .cart-section {
                    flex: 0 0 250px; /* ล็อคความกว้างฝั่งขวา */
                    border: 1px solid #eee;
                    border-radius: 15px;
                    padding: 10px;
                    background: #fff;
                    display: flex;
                    flex-direction: column;
                }

                /* ปรับแต่งการแสดงผลในมือถือ */
                @media (max-width: 768px) {
                    .sidebar-cat { flex: 0 0 80px; } /* ลดขนาดหมวดหมู่ในมือถือ */
                    .cart-section { flex: 0 0 140px; } /* ลดขนาดตะกร้าในมือถือ */
                    .sidebar-cat .menu-card { font-size: 11px; min-height: 40px !important; padding: 5px; }
                    .item-card { flex-direction: column; text-align: center; } /* รายการอาหารเรียงแนวตั้งในช่องกลาง */
                    .item-card img, .item-emoji { width: 40px !important; height: 40px !important; font-size: 20px !important; }
                    h2, h3, h4 { font-size: 12px !important; }
                    .total-text { font-size: 14px !important; }
                    button { padding: 5px !important; font-size: 10px !important; }
                }

                .item-card {
                    border: 1px solid #f9f9f9;
                    border-radius: 10px;
                    padding: 10px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 8px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.02);
                }
            </style>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; padding: 0 10px;">
                <h2 style="margin:0; font-size:1.2rem;">Order System</h2>
                <button onclick="showMenu()" style="width:auto; background:#e67e22; padding:5px 12px; margin:0; border-radius:5px;">ย้อนกลับ</button>
            </div>

            <div class="order-wrapper">
                <div class="sidebar-cat">
                    <div class="menu-card" onclick="showItems('pizza')">1. Pizza</div>
                    <div class="menu-card" onclick="showItems('steak')">2. Steak</div>
                    <div class="menu-card" onclick="showItems('pasta')">3. Pasta</div>
                    <div class="menu-card" onclick="showItems('salad')">4. Salad</div>
                    <div class="menu-card" onclick="showItems('drink')">5. Drink</div>
                </div>

                <div id="item-panel" class="menu-content">
                    <p style="text-align:center; color:#ccc; margin-top:50px; font-size:12px;">รายการ Pizza</p>
                </div>

                <div class="cart-section">
                    <h4 style="margin:0 0 10px 0; text-align:center; border-bottom:1px solid #eee; padding-bottom:5px; font-size:13px;">🛒 รายการที่เลือก</h4>
                    <div id="cart-display" style="flex-grow:1; max-height:200px; overflow-y:auto; font-size:11px;">
                        <p style="text-align:center; color:#ccc;">ว่างเปล่า</p>
                    </div>
                    <div style="border-top:1px solid #eee; padding-top:8px; margin-top:5px;">
                        <div style="display:flex; justify-content:space-between; font-weight:bold; margin-bottom:8px;">
                            <span class="total-text">รวมทั้งสิ้น:</span>
                            <span id="total-price" class="total-text" style="color:#d35400;">0.-</span>
                        </div>
                        <button onclick="clearCart()" style="background:#95a5a6; width:100%; margin-bottom:5px;">ล้างตะกร้า</button>
                        <button onclick="confirmOrder()" style="background:#2ecc71; width:100%;">ยืนยันออเดอร์</button>
                    </div>
                </div>
            </div>
        `;
    }
}

function showItems(category) {
    var panel = document.getElementById("item-panel");
    panel.innerHTML = `<h4 style="text-align:center; margin-top:0;">รายการ ${category.toUpperCase()}</h4>`;
    
    if (category === 'pizza') {
        panel.innerHTML += `
            <div class="item-card">
                <div class="item-emoji" style="background:#fff9e6; width:50px; height:50px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:25px;">🍕</div>
                <div style="flex:1;">
                    <h4 style="margin:0; font-size:13px;">ฮาวายเอี้ยน</h4>
                    <p style="margin:2px 0; font-size:10px; color:#666;">แฮม, สับปะรด, ซอสมะเขือเทศ, ชีส</p>
                    <span style="font-weight:bold; color:#e67e22; font-size:13px;">299.-</span>
                </div>
                <button onclick="addToCart('ฮาวายเอี้ยน', 299)" style="width:auto; padding:5px 10px; background:#2ecc71; border-radius:5px;">เลือก</button>
            </div>
        `;
    } else {
        panel.innerHTML += `<p style="text-align:center; color:#ccc; font-size:12px;">ไม่มีข้อมูล</p>`;
    }
}

function addToCart(name, price) {
    let item = cart.find(i => i.name === name);
    if (item) { item.quantity++; } else { cart.push({ name, price, quantity: 1 }); }
    updateCartUI();
}

function updateCartUI() {
    const display = document.getElementById("cart-display");
    const totalSpan = document.getElementById("total-price");
    if (cart.length === 0) {
        display.innerHTML = `<p style="text-align:center; color:#ccc;">ว่างเปล่า</p>`;
        totalSpan.innerText = "0.-";
        return;
    }
    let total = 0;
    let html = `<table style="width:100%; border-collapse:collapse;">`;
    cart.forEach(item => {
        total += item.price * item.quantity;
        html += `<tr style="border-bottom:1px solid #f9f9f9;">
            <td style="padding:5px 0;">${item.name}</td>
            <td style="text-align:center;">x${item.quantity}</td>
            <td style="text-align:right;">${item.price * item.quantity}.-</td>
        </tr>`;
    });
    display.innerHTML = html + `</table>`;
    totalSpan.innerText = total + ".-";
}

function clearCart() { if(confirm("ล้างตะกร้า?")) { cart = []; updateCartUI(); } }

function confirmOrder() { if(cart.length > 0) { alert("สั่งซื้อสำเร็จ!"); cart = []; updateCartUI(); } }
