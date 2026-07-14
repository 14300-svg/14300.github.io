// ตัวแปรเก็บข้อมูลสินค้าในตะกร้า
let cart = [];
let total = 0;

// ฟังก์ชันเปิด-ปิดแถบตะกร้าสินค้า
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    cartSidebar.classList.toggle('active');
}

// ฟังก์ชันเพิ่มสินค้าลงตะกร้า
function addToCart(name, price) {
    // เพิ่มสินค้าลงใน Array
    cart.push({ name: name, price: price });
    
    // อัปเดตแสดงผลตัวเลขตะกร้าและรายการสินค้า
    updateCartUI();
}

// ฟังก์ชันอัปเดตหน้าตาตะกร้าสินค้า
function updateCartUI() {
    // อัปเดตจำนวนชิ้นบนแถบเมนู
    document.getElementById('cart-count').innerText = cart.length;

    const cartItemsContainer = document.getElementById('cart-items');
    
    // ถ้าไม่มีสินค้าเลย
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#888;">ไม่มีสินค้าในตะกร้า</p>';
        total = 0;
        document.getElementById('total-price').innerText = total;
        return;
    }

    // ล้างค่าเก่าแล้ววาดรายการใหม่
    cartItemsContainer.innerHTML = '';
    total = 0;

    cart.forEach((item) => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <span>${item.name}</span>
            <span>${item.price} บาท</span>
        `;
        cartItemsContainer.appendChild(itemElement);
        total += item.price;
    });

    // อัปเดตราคารวม
    document.getElementById('total-price').innerText = total;
}

// ฟังก์ชันเมื่อกดปุ่มยืนยันการสั่งซื้อ
function checkout() {
    if (cart.length === 0) {
        alert('กรุณาเลือกพิซซ่าลงตะกร้าก่อนสั่งซื้อครับ 😊');
        return;
    }
    
    alert(`🎉 สั่งซื้อสำเร็จ! ยอดรวมทั้งหมดของคุณคือ ${total} บาท พิซซ่ากำลังไปส่งแล้วครับ!`);
    
    // ล้างตะกร้าหลังจากสั่งซื้อสำเร็จ
    cart = [];
    updateCartUI();
    toggleCart(); // ปิดหน้าต่างตะกร้า
}