/* ============================================================
   بيانات العميل / CLIENT DETAILS — عدّل هنا فقط / EDIT HERE ONLY
   استبدل رقم واتساب والعنوان النموذجيين ببيانات المقهى الحقيقية.
   Replace the sample WhatsApp number and address with the café's real details.
   رقم واتساب بصيغة دولية دون + أو مسافات، مثال: 9665xxxxxxxx
============================================================ */
const CAFE = {
  whatsapp: "966500000000",
  address: { en: "123 Coffee Street, Riyadh", ar: "123 شارع القهوة، الرياض" },
  currency: "$"
};

/* القائمة / MENU — عدّل الأصناف والأسعار هنا / Edit items & prices here */
const MENU = [
  {cat:"hot", price:5.50, img:"photo-1461023058943-07fcbe16d735", en:["Vanilla Latte","Espresso, steamed milk & vanilla."], ar:["لاتيه الفانيليا","إسبريسو وحليب مبخر وفانيليا."]},
  {cat:"hot", price:4.75, img:"photo-1509042239860-f550ce710b93", en:["Classic Cappuccino","Rich espresso with silky foam."], ar:["كابتشينو كلاسيكي","إسبريسو غني برغوة حريرية."]},
  {cat:"hot", price:6.00, img:"photo-1541167760496-1628856ab772", en:["Spanish Latte","Sweet, smooth and comforting."], ar:["لاتيه إسباني","حلو وناعم ومريح."]},
  {cat:"hot", price:4.25, img:"photo-1514432324607-a09d9b4aefdd", en:["Turkish Coffee","Slow-brewed, bold and traditional."], ar:["قهوة تركية","تُحضّر على مهل، قوية وأصيلة."]},
  {cat:"cold", price:4.00, img:"photo-1517701550927-30cf4ba1dba5", en:["Iced Americano","Bold espresso served over ice."], ar:["أمريكانو مثلج","إسبريسو قوي يقدم على الثلج."]},
  {cat:"cold", price:6.25, img:"photo-1578314675249-a6910f80cc4e", en:["Iced Spanish Latte","Creamy sweetness over ice."], ar:["لاتيه إسباني مثلج","حلاوة كريمية على الثلج."]},
  {cat:"cold", price:5.25, img:"photo-1461023058943-07fcbe16d735", en:["Cold Brew","18-hour steep, naturally sweet."], ar:["كولد برو","نقع 18 ساعة، حلاوة طبيعية."]},
  {cat:"cold", price:6.50, img:"photo-1536256263959-770b48d82b0a", en:["Matcha Latte","Ceremonial matcha with milk."], ar:["لاتيه الماتشا","ماتشا فاخرة مع الحليب."]},
  {cat:"food", price:3.50, img:"photo-1484723091739-30a097e8f929", en:["Fresh Pastry","Freshly baked morning favorite."], ar:["معجنات طازجة","مخبوزة طازجة كل صباح."]},
  {cat:"food", price:5.75, img:"photo-1533134242443-d4fd215305ad", en:["Cheesecake Slice","Baked cheesecake, berry topping."], ar:["قطعة تشيز كيك","تشيز كيك مخبوز بصوص التوت."]},
  {cat:"food", price:7.50, img:"photo-1541519227354-08fa5d50c44d", en:["Avocado Toast","Sourdough, avocado, chili flakes."], ar:["توست الأفوكادو","خبز ريفي وأفوكادو ورشة فلفل."]},
  {cat:"food", price:9.00, img:"photo-1533089860892-a7c6f0a88666", en:["Breakfast Plate","Eggs, cheese, olives & warm bread."], ar:["طبق الفطور","بيض وجبن وزيتون وخبز دافئ."]}
];

const T = {
  en: {
    title:"Brew Haven Café | Specialty Coffee", navMenu:"Menu", navStory:"Our Story", navReviews:"Reviews", navVisit:"Visit Us",
    orderWa:"Order on WhatsApp", eyebrow:"A LITTLE MOMENT OF BLISS", h1:"Coffee is our love language.",
    lead:"Crafted with passion, served with warmth. Discover your new favorite coffee experience and order in one tap on WhatsApp.",
    discover:"Discover our menu", badge1:"⭐ 4.9 customer rating", badge2:"☕ Specialty beans", badge3:"🛵 Fast ordering",
    storyEyebrow:"GOOD COFFEE. GOOD COMPANY.", storyH:"More than coffee. A feeling.",
    storyP:"At Brew Haven, we believe the best moments happen over a great cup of coffee. From carefully selected beans to every handcrafted cup, we put love into everything we serve.",
    stat1:"Established", stat2:"Menu items", stat3:"Our rating",
    menuEyebrow:"MADE TO MAKE YOU SMILE", menuH:"Our Menu",
    menuP:"A little something for every coffee lover. Add to your cart and send your order on WhatsApp.",
    tabAll:"All", tabHot:"Hot", tabCold:"Cold", tabFood:"Sweets & Breakfast", add:"Add", added:"Added ✓",
    galEyebrow:"A GLIMPSE INTO OUR WORLD", galH:"Moments at Brew Haven",
    revEyebrow:"WHAT OUR GUESTS SAY", revH:"Customer Reviews",
    revNote:"Sample reviews for demonstration, replaced with the café’s real reviews.",
    visitEyebrow:"WE'D LOVE TO SEE YOU", visitH:"Your table is waiting.", hours:"Opening Hours",
    hoursVal:"Monday – Friday: 7 AM – 8 PM<br>Saturday – Sunday: 8 AM – 9 PM",
    address:"Address", directions:"Get Directions", cart:"Your Order", total:"Total",
    send:"Send Order on WhatsApp", empty:"Your cart is empty. Add something delicious from the menu.",
    foot:"Brew Haven — Coffee, crafted with love.",
    waHello:"Hello Brew Haven, I would like to ask about ordering.",
    orderHello:"Hello Brew Haven, I would like to order:"
  },
  ar: {
    title:"Brew Haven | مقهى القهوة المختصة", navMenu:"القائمة", navStory:"قصتنا", navReviews:"آراء العملاء", navVisit:"زورونا",
    orderWa:"اطلب عبر واتساب", eyebrow:"لحظة صغيرة من السعادة", h1:"القهوة هي لغة حبنا.",
    lead:"تُصنع بشغف وتُقدّم بدفء. اكتشف تجربة قهوتك المفضلة الجديدة، واطلب بضغطة واحدة عبر واتساب.",
    discover:"اكتشف القائمة", badge1:"⭐ 4.9 تقييم العملاء", badge2:"☕ حبوب مختصة", badge3:"🛵 طلب سريع",
    storyEyebrow:"قهوة جيدة. صحبة أجمل.", storyH:"أكثر من قهوة… إنه شعور.",
    storyP:"في Brew Haven نؤمن أن أجمل اللحظات تحدث حول فنجان قهوة رائع. من حبوب مختارة بعناية إلى كل كوب يُصنع بحب، نضع شغفنا في كل ما نقدمه.",
    stat1:"منذ", stat2:"صنفًا", stat3:"تقييمنا",
    menuEyebrow:"صُنع ليُسعدك", menuH:"قائمتنا",
    menuP:"شيء لذيذ لكل محب للقهوة. أضف إلى السلة وأرسل طلبك عبر واتساب.",
    tabAll:"الكل", tabHot:"ساخن", tabCold:"بارد", tabFood:"حلويات وفطور", add:"أضف", added:"أُضيف ✓",
    galEyebrow:"لمحة من عالمنا", galH:"لحظات في Brew Haven",
    revEyebrow:"ماذا يقول ضيوفنا", revH:"آراء العملاء",
    revNote:"آراء نموذجية للعرض فقط، تُستبدل بآراء عملاء المقهى الحقيقية.",
    visitEyebrow:"يسعدنا رؤيتك", visitH:"طاولتك بانتظارك.", hours:"ساعات العمل",
    hoursVal:"الاثنين – الجمعة: 7 صباحًا – 8 مساءً<br>السبت – الأحد: 8 صباحًا – 9 مساءً",
    address:"العنوان", directions:"احصل على الاتجاهات", cart:"سلة الطلب", total:"المجموع",
    send:"إرسال الطلب عبر واتساب", empty:"سلتك فارغة. أضف شيئًا لذيذًا من القائمة.",
    foot:"Brew Haven — قهوة تُصنع بحب.",
    waHello:"مرحبًا Brew Haven، أريد الاستفسار عن الطلب.",
    orderHello:"مرحبًا Brew Haven، أريد طلب:"
  }
};

const REVIEWS = {
  en: [["The best Spanish latte in town, and a calm place to work.","Sarah"],["Fast service and excellent coffee. My daily morning spot.","Mohammed"],["Warm atmosphere and kind staff. Highly recommended.","Layla"]],
  ar: [["أفضل لاتيه إسباني جربته في المدينة، والمكان هادئ ومناسب للعمل.","سارة"],["خدمة سريعة وقهوة ممتازة. صار مكاني الصباحي كل يوم.","محمد"],["أجواء دافئة وفريق لطيف. أنصح به بقوة.","ليلى"]]
};

let lang = localStorage.getItem("brewHavenLang") || "en";
let activeCat = "all";
const cart = new Map();
const money = n => CAFE.currency + n.toFixed(2);
const $ = s => document.querySelector(s);

function renderMenu() {
  const grid = $("#menuGrid");
  grid.innerHTML = "";
  MENU.forEach((item, i) => {
    if (activeCat !== "all" && item.cat !== activeCat) return;
    const [name, desc] = item[lang];
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML =
      '<img loading="lazy" src="https://images.unsplash.com/' + item.img + '?w=700&q=80" alt="' + name + '">' +
      '<div class="card-body"><h3>' + name + "</h3><p>" + desc + "</p>" +
      '<div class="card-foot"><span class="price">' + money(item.price) + '</span>' +
      '<button class="add" data-add="' + i + '">' + T[lang].add + "</button></div></div>";
    grid.appendChild(card);
  });
  grid.querySelectorAll("[data-add]").forEach(btn => btn.onclick = () => {
    const i = +btn.dataset.add;
    cart.set(i, (cart.get(i) || 0) + 1);
    renderCart();
    btn.textContent = T[lang].added;
    setTimeout(() => btn.textContent = T[lang].add, 1200);
  });
}

function renderReviews() {
  $("#reviewsGrid").innerHTML = REVIEWS[lang].map(r =>
    '<div class="review"><div class="stars">★★★★★</div><p>“' + r[0] + '”</p><b>' + r[1] + "</b></div>"
  ).join("");
}

function renderCart() {
  let total = 0, count = 0;
  const box = $("#cartItems");
  box.innerHTML = cart.size === 0 ? '<p class="empty">' + T[lang].empty + "</p>" : "";
  cart.forEach((qty, i) => {
    const item = MENU[i];
    total += item.price * qty; count += qty;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML =
      "<div><b>" + item[lang][0] + "</b><br><span>" + money(item.price) + "</span></div>" +
      '<div class="qty"><button data-dec="' + i + '" aria-label="decrease">−</button><b>' + qty + '</b><button data-inc="' + i + '" aria-label="increase">+</button></div>';
    box.appendChild(row);
  });
  $("#cartTotal").textContent = money(total);
  $("#cartCount").textContent = count;
  box.querySelectorAll("[data-inc]").forEach(b => b.onclick = () => { cart.set(+b.dataset.inc, cart.get(+b.dataset.inc) + 1); renderCart(); });
  box.querySelectorAll("[data-dec]").forEach(b => b.onclick = () => {
    const i = +b.dataset.dec, q = cart.get(i) - 1;
    if (q <= 0) cart.delete(i); else cart.set(i, q);
    renderCart();
  });
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = T[lang].title;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (T[lang][key]) el.innerHTML = T[lang][key];
  });
  $("#langToggle").textContent = lang === "ar" ? "English" : "العربية";
  $("#addressText").textContent = CAFE.address[lang];
  document.querySelectorAll("[data-whatsapp-link]").forEach(el => {
    el.href = "https://wa.me/" + CAFE.whatsapp + "?text=" + encodeURIComponent(T[lang].waHello);
  });
  localStorage.setItem("brewHavenLang", lang);
  renderMenu(); renderReviews(); renderCart();
}

$("#langToggle").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; applyLang(); });

document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  activeCat = tab.dataset.cat;
  renderMenu();
}));

const drawer = $("#cartDrawer");
$("#openCart").addEventListener("click", () => drawer.classList.add("open"));
$("#closeCart").addEventListener("click", () => drawer.classList.remove("open"));
drawer.querySelector(".scrim").addEventListener("click", () => drawer.classList.remove("open"));

$("#sendOrder").addEventListener("click", () => {
  if (cart.size === 0) return;
  let total = 0;
  const lines = [T[lang].orderHello];
  cart.forEach((qty, i) => {
    total += MENU[i].price * qty;
    lines.push("• " + MENU[i][lang][0] + " × " + qty + " — " + money(MENU[i].price * qty));
  });
  lines.push(T[lang].total + ": " + money(total));
  window.open("https://wa.me/" + CAFE.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
});

applyLang();
