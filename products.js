/* ==========================================================================
   بيانات الموقع — كل حاجة عن الأقسام والمنتجات بتتعدل من الملف ده بس.

   عايز تضيف قسم؟ زوّد سطر في categories (id + الاسم بالإنجليزي والعربي +
   صورة الغلاف + الترتيب).
   عايز تضيف استيكر؟ زوّد سطر في stickers وحط الصورة في فولدر stickers،
   وحط في category نفس الـ id بتاع القسم.

   السعر: رقم (مثال 10)، أو "" (فاضي) لو السعر لسه مش محدد —
   في الحالة دي الكارت بيكتب "Price on request" والرسالة بتسأل عن السعر.
   دلوقتي كل الأسعار "" لحد ما تحددها بنفسك.

   الغلاف cover: لو سيبته "" الصفحة بتاخد أول صورة استيكر في القسم.
   قسم من غير استيكرات بيظهر بعلامة «قريبًا» وبيشتغل عادي أول ما تحط فيه استيكر.
   ========================================================================== */
window.CATALOG = {
  shopName: "3mo Stickers",
  whatsapp: "201030421694",

  categories: [
    { id: "cars",    name: "Cars",    nameAr: "عربيات",   cover: "stickers/bmw-m.jpg",       order: 1 },
    { id: "girls",   name: "Girls",   nameAr: "بنات",     cover: "stickers/cat-girls.svg",   order: 2 },
    { id: "laptops", name: "Laptops", nameAr: "لابتوب",   cover: "stickers/laptop-skin.jpg", order: 3 },
    { id: "logos",   name: "Logos",   nameAr: "لوجوهات",  cover: "stickers/cat-logos.svg",   order: 4 },
    { id: "street",  name: "Street",  nameAr: "ستريت",    cover: "stickers/spiderman.jpg",   order: 5 }
  ],

  stickers: [
    { name: "BMW M Logo", nameAr: "لوجو BMW M", price: "", category: "cars", image: "stickers/bmw-m.jpg" },
    { name: "Physics Formulas Skin", nameAr: "سكين لابتوب بالمعادلات", price: "", category: "laptops", image: "stickers/laptop-skin.jpg" },
    { name: "Lightning Star", nameAr: "نجمة البرق", price: "", category: "street", image: "stickers/star.jpg" },
    { name: "Spider-Man Travel Pack", nameAr: "سبايدرمان مع استيكرات السفر", price: "", category: "street", image: "stickers/spiderman.jpg" },
    { name: "Sneaker Boxes", nameAr: "برج علب الجزمة", price: "", category: "street", image: "stickers/sneakers.jpg" },
    { name: "Black Lightning", nameAr: "برق أسود", price: "", category: "street", image: "stickers/lightning.jpg" }
  ]
};
