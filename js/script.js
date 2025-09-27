// ========================
// فتح/إغلاق القائمة
// ========================
const navToggle = document.querySelector("#nav-toggle");
const navMenu = document.querySelector("nav ul");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

// ========================
// وضع ليلي/نهاري
// ========================
const modeBtn = document.querySelector("#mode-btn");

if (modeBtn) {
  modeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // يغيّر نص الزر على حسب الوضع
    if (document.body.classList.contains("dark")) {
      modeBtn.textContent = "☀️ وضع نهاري";
    } else {
      modeBtn.textContent = "🌙 وضع ليلي";
    }
  });
}

// ========================
// إضافة إلى السلة
// ========================
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    const productName = btn.dataset.name;
    const productPrice = parseInt(btn.dataset.price);

    // JSON.parse يحول البيانات الى مصفوفة او جافاسكربت
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // إضافة المنتج
    cart.push({ name: productName, price: productPrice });

    // حفظ المصفوفة في LocalStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // تحديث عرض العداد
    const cartBox = document.querySelector("#cart-box");
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    if (cartBox) {
      cartBox.textContent = `عدد المنتجات : ${cart.length} | الإجمالي : ${total} ريال`;
    }

    alert(`${productName} تمت إضافته بنجاح`);
  });
});

// ========================
// عرض السلة (في صفحة المشتريات)
// ========================
document.addEventListener("DOMContentLoaded", () => {
  const cartItems = document.getElementById("cart-items");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cartItems) {
    if (cart.length === 0) {
      cartItems.innerHTML = "<p>لا يوجد مشتريات حالبا</p>";
    } else {
      let total = 0;
      cartItems.innerHTML = "<ul>" + cart.map(item => {
        total += item.price;
        return `<li>اسم المنتج: ${item.name} - السعر: ${item.price} ريال</li>`;
      }).join("") + "</ul>";

      cartItems.innerHTML += `<p><strong>الإجمالي: ${total} ريال</strong></p>`;
    }
  }
});


const clearBtn = document.getElementById("clear-cart");

clearBtn.addEventListener("click", () => {
  // مسح السلة
  localStorage.removeItem("cart");

  // تحديث العرض
  const cartBox = document.querySelector("#cart-box");
  if (cartBox) cartBox.textContent = "السلة فارغة الآن";

  const cartItems = document.getElementById("cart-items");
  if (cartItems) cartItems.innerHTML = "<p>مافيش منتجات في السلة حالياً</p>";

  alert("تم مسح جميع المنتجات من السلة!");
});

