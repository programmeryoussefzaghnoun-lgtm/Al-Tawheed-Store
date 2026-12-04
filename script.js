// ======================================
// بيانات المنتجات التجريبية
// ======================================

const products = [
  {
    id: 1,
    name: "ساعة كلاسيكية ذهبية",
    price: 250,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700",
    description: "ساعة أنيقة بتصميم كلاسيكي مميز، مناسبة للاستخدام اليومي والمناسبات الخاصة. تجمع بين البساطة والفخامة."
  },
  {
    id: 2,
    name: "ساعة رجالية فضية",
    price: 320,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700",
    description: "ساعة بتصميم عصري أنيق، تمنح إطلالتك لمسة من التميز وتناسب مختلف الأوقات."
  },
  {
    id: 3,
    name: "ساعة جلد سوداء",
    price: 280,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700",
    description: "ساعة بحزام جلدي أنيق ومظهر راقٍ، اختيار مناسب لمحبي التصاميم الهادئة."
  },
  {
    id: 4,
    name: "ساعة فاخرة كلاسيكية",
    price: 450,
    image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=700",
    description: "تصميم فاخر يجمع بين الأناقة والتفاصيل الجميلة، لتكون إضافة مميزة إلى إطلالتك."
  },
  {
    id: 5,
    name: "ساعة رياضية سوداء",
    price: 190,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700",
    description: "ساعة بطابع رياضي وتصميم عملي، مناسبة للإطلالات اليومية ومحبي الحركة."
  },
  {
    id: 6,
    name: "ساعة معدنية أنيقة",
    price: 350,
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700",
    description: "ساعة معدنية بتفاصيل أنيقة ولمسة عصرية تناسب مختلف المناسبات."
  },
  {
    id: 7,
    name: "ساعة كلاسيكية بنية",
    price: 230,
    image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=700",
    description: "ساعة بحزام بني ومظهر كلاسيكي جميل، مناسبة لمحبي الأناقة البسيطة."
  },
  {
    id: 8,
    name: "ساعة رجالية فخمة",
    price: 520,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700",
    description: "ساعة بتصميم مميز يناسب الإطلالات الرسمية ويضيف لمسة من الفخامة."
  },
  {
    id: 9,
    name: "ساعة ذهبية أنيقة",
    price: 390,
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=700",
    description: "ساعة ذهبية المظهر بتصميم جذاب لمحبي التفاصيل الراقية."
  },
  {
    id: 10,
    name: "ساعة عصرية فضية",
    price: 310,
    image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=700",
    description: "ساعة عصرية بتصميم متوازن يناسب العمل والخروجات اليومية."
  },
  {
    id: 11,
    name: "ساعة جلد كلاسيكية",
    price: 270,
    image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=700",
    description: "ساعة بحزام جلدي أنيق وتفاصيل كلاسيكية لمحبي الذوق الهادئ."
  },
  {
    id: 12,
    name: "ساعة سوداء فاخرة",
    price: 480,
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=700",
    description: "ساعة سوداء بمظهر أنيق يناسب الإطلالات الرسمية والعصرية."
  },
  {
    id: 13,
    name: "ساعة يومية أنيقة",
    price: 210,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=700",
    description: "اختيار عملي وأنيق للاستخدام اليومي، بتصميم سهل التنسيق مع الملابس."
  },
  {
    id: 14,
    name: "ساعة معدنية فاخرة",
    price: 560,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700",
    description: "ساعة بتصميم معدني مميز لمحبي الساعات ذات الحضور القوي."
  },
  {
    id: 15,
    name: "ساعة كلاسيكية فضية",
    price: 340,
    image: "https://images.unsplash.com/photo-1509941943102-10c232535736?w=700",
    description: "ساعة كلاسيكية بتصميم بسيط وأنيق تناسب مختلف الأذواق."
  },
  {
    id: 16,
    name: "ساعة أنيقة مميزة",
    price: 420,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=700",
    description: "ساعة بتصميم عصري مميز تضيف لمسة أنيقة إلى مظهرك."
  }
];


// ======================================
// السلة
// ======================================

let cartCount = Number(localStorage.getItem("cartCount")) || 0;

function updateCartCount() {
  document.querySelectorAll("#cartCount").forEach(element => {
    element.textContent = cartCount;
  });
}

function addToCart(quantity = 1) {
  cartCount += quantity;

  localStorage.setItem("cartCount", cartCount);

  updateCartCount();

  alert("تمت إضافة المنتج إلى السلة بنجاح");
}

updateCartCount();


// ======================================
// القائمة المتنقلة
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });

}


// ======================================
// إنشاء بطاقة المنتج
// ======================================

function createProductCard(product) {

  return `
    <article class="product-card" data-name="${product.name}">

      <a
        class="product-image-link"
        href="product.html?id=${product.id}"
        aria-label="عرض ${product.name}"
      >

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

      </a>

      <div class="product-info">

        <h3>
          <a href="product.html?id=${product.id}">
            ${product.name}
          </a>
        </h3>

        <div class="product-price">
          ${product.price} ر.س
        </div>

        <div class="product-actions">

          <button
            class="add-cart"
            data-id="${product.id}"
          >
            أضف للسلة
            <i class="fa-solid fa-cart-shopping"></i>
          </button>

        </div>

      </div>

    </article>
  `;

}


// ======================================
// إضافة المنتجات إلى السلة
// ======================================

document.addEventListener("click", event => {

  const button = event.target.closest(".add-cart");

  if (!button) return;

  const productId = Number(button.dataset.id);

  const selectedProduct = products.find(
    product => product.id === productId
  );

  if (!selectedProduct) return;

  const quantityInput = document.getElementById("quantity");

  const quantity = quantityInput
    ? Math.max(
        1,
        Math.min(99, Number(quantityInput.value) || 1)
      )
    : 1;

  addToCart(quantity);

});


// ======================================
// الصفحة الرئيسية: عرض 4 منتجات فقط
// ======================================

const productsGrid = document.getElementById("productsGrid");

if (productsGrid) {

  const homeProducts = products.slice(0, 4);

  productsGrid.innerHTML = homeProducts
    .map(product => createProductCard(product))
    .join("");

}


// ======================================
// البحث من الصفحة الرئيسية
// ======================================

const homeSearch = document.getElementById("homeSearch");

if (homeSearch) {

  homeSearch.addEventListener("keydown", event => {

    if (event.key === "Enter") {

      const value = homeSearch.value.trim();

      window.location.href =
        "products.html?search=" + encodeURIComponent(value);

    }

  });

}


// ======================================
// صفحة جميع المنتجات
// ======================================

const allProductsGrid =
  document.getElementById("allProductsGrid");

if (allProductsGrid) {

  const searchInput =
    document.getElementById("productsSearch");

  const countText =
    document.getElementById("allProductsCount");

  function displayAllProducts(list) {

    allProductsGrid.innerHTML = list.length
      ? list.map(product => createProductCard(product)).join("")
      : `
        <div class="not-found">
          <h2>لم يتم العثور على منتجات</h2>
          <p>جرّب البحث باستخدام اسم آخر.</p>
        </div>
      `;

    countText.textContent =
      `عدد المنتجات: ${list.length}`;

  }

  function searchProducts(value) {

    const searchValue = value.trim().toLowerCase();

    const filteredProducts = products.filter(product =>
      product.name.toLowerCase().includes(searchValue)
    );

    displayAllProducts(filteredProducts);

  }

  // قراءة كلمة البحث القادمة من الصفحة الرئيسية

  const params = new URLSearchParams(window.location.search);

  const initialSearch = params.get("search") || "";

  searchInput.value = initialSearch;

  searchProducts(initialSearch);

  searchInput.addEventListener("input", () => {
    searchProducts(searchInput.value);
  });

}


// ======================================
// صفحة تفاصيل المنتج
// ======================================

const productDetails =
  document.getElementById("productDetails");

if (productDetails) {

  const params =
    new URLSearchParams(window.location.search);

  const productId =
    Number(params.get("id"));

  const product = products.find(
    item => item.id === productId
  );

  if (product) {

    document.title =
      `${product.name} | التوحيد للساعات`;

    productDetails.innerHTML = `

      <div class="product-detail-layout">

        <div class="detail-image">

          <img
            src="${product.image}"
            alt="${product.name}"
          >

        </div>

        <div class="detail-info">

          <span class="eyebrow">
            التوحيد للساعات
          </span>

          <h1>
            ${product.name}
          </h1>

          <div class="detail-price">
            ${product.price} ر.س
          </div>

          <p class="detail-description">
            ${product.description}
          </p>

          <label
            class="quantity-label"
            for="quantity"
          >
            الكمية
          </label>

          <input
            class="quantity-input"
            type="number"
            id="quantity"
            value="1"
            min="1"
            max="99"
          >

          <button
            class="gold-btn detail-add-cart"
            id="detailAddCart"
          >
            أضف إلى السلة

            <i class="fa-solid fa-cart-shopping"></i>
          </button>

        </div>

      </div>

    `;

    document
      .getElementById("detailAddCart")
      .addEventListener("click", () => {

        const quantity = Math.max(
          1,
          Math.min(
            99,
            Number(
              document.getElementById("quantity").value
            ) || 1
          )
        );

        addToCart(quantity);

      });

  } else {

    productDetails.innerHTML = `

      <div class="not-found">

        <h2>عذراً، المنتج غير موجود</h2>

        <p>
          ربما تم حذف المنتج أو أن الرابط غير صحيح.
        </p>

        <br>

        <a href="index.html" class="gold-btn">
          العودة إلى المتجر
        </a>

      </div>

    `;

  }

}


// ======================================
// السلايدر الرئيسي - ثلاث صور
// ======================================

const slides = document.querySelectorAll(".slide");

const sliderDots =
  document.querySelectorAll(".slider-dot");

if (slides.length > 0) {

  let currentSlide = 0;

  let sliderInterval;

  function showSlide(index) {

    currentSlide =
      (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {

      slide.classList.toggle(
        "active",
        i === currentSlide
      );

    });

    sliderDots.forEach((dot, i) => {

      dot.classList.toggle(
        "active",
        i === currentSlide
      );

    });

  }

  function startSlider() {

    clearInterval(sliderInterval);

    sliderInterval = setInterval(() => {

      showSlide(currentSlide + 1);

    }, 5000);

  }

  const nextButton =
    document.getElementById("nextSlide");

  const prevButton =
    document.getElementById("prevSlide");

  if (nextButton) {

    nextButton.addEventListener("click", () => {

      showSlide(currentSlide + 1);

      startSlider();

    });

  }

  if (prevButton) {

    prevButton.addEventListener("click", () => {

      showSlide(currentSlide - 1);

      startSlider();

    });

  }

  sliderDots.forEach(dot => {

    dot.addEventListener("click", () => {

      showSlide(Number(dot.dataset.slide));

      startSlider();

    });

  });

  showSlide(0);

  startSlider();

}