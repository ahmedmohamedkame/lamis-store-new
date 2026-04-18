import React, { useEffect, useMemo, useState } from "react";
import {
  ShoppingCart,
  Search,
  Heart,
  UserCircle2,
  Trash2,
  Plus,
  Minus,
  LayoutDashboard,
  Package,
  ClipboardList,
  Edit,
  X,
} from "lucide-react";

const logo = null;

const productImage = {
  notebook:
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
  pen:
    "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=900&q=80",
  colors:
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
  calculator:
    "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=900&q=80",
  english:
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80",
  novel:
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
  spiral:
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
  ruler:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  folder:
    "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=900&q=80",
  case:
    "https://images.unsplash.com/photo-1588072432903-843af37f03ed?auto=format&fit=crop&w=900&q=80",
  printerPaper:
    "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=900&q=80",
  stapler:
    "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
  dictionary:
    "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80",
  math:
    "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=900&q=80",
  science:
    "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
  kids:
    "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=80",
  board:
    "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=80",
  sticky:
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",
  bag:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
};

const categories = [
  "الكل",
  "كتب دراسية",
  "روايات",
  "أدوات مكتبية",
  "رسم وألوان",
  "هندسي",
  "أطفال",
  "مستلزمات الجامعة",
  "أجهزة تعليمية",
];

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "5806";

const seedProducts = [
  { id: 1, title: "كتاب عربي أولى ابتدائي", category: "كتب دراسية", price: 95, stock: 20, image: productImage.notebook, description: "منهج كامل مع تدريبات مبسطة.", featured: true },
  { id: 2, title: "كتاب رياضيات أولى إعدادي", category: "كتب دراسية", price: 120, stock: 15, image: productImage.math, description: "شرح مبسط وتمارين متنوعة.", featured: true },
  { id: 3, title: "كتاب إنجليزي ثانوي", category: "كتب دراسية", price: 140, stock: 10, image: productImage.english, description: "قواعد ومحادثة ومراجعة شاملة.", featured: true },
  { id: 4, title: "رواية عربية حديثة", category: "روايات", price: 150, stock: 18, image: productImage.novel, description: "رواية ممتعة لعشاق القراءة.", featured: true },
  { id: 5, title: "رواية إنجليزية مبسطة", category: "روايات", price: 155, stock: 11, image: productImage.novel, description: "مناسبة لتقوية اللغة الإنجليزية.", featured: false },
  { id: 6, title: "قلم جاف أزرق", category: "أدوات مكتبية", price: 10, stock: 120, image: productImage.pen, description: "قلم ناعم للاستخدام اليومي.", featured: true },
  { id: 7, title: "قلم رصاص HB", category: "أدوات مكتبية", price: 8, stock: 140, image: productImage.pen, description: "مناسب للكتابة والرسم.", featured: false },
  { id: 8, title: "دفتر 100 ورقة", category: "أدوات مكتبية", price: 35, stock: 60, image: productImage.spiral, description: "دفتر عملي للمذاكرة والمحاضرات.", featured: true },
  { id: 9, title: "ورق تصوير A4", category: "أدوات مكتبية", price: 210, stock: 22, image: productImage.printerPaper, description: "500 ورقة للطباعة والاستخدام المكتبي.", featured: true },
  { id: 10, title: "ألوان خشب 24 لون", category: "رسم وألوان", price: 85, stock: 40, image: productImage.colors, description: "ألوان زاهية للرسم والتلوين.", featured: true },
  { id: 11, title: "ألوان مائية", category: "رسم وألوان", price: 70, stock: 25, image: productImage.colors, description: "مجموعة مناسبة للأطفال والهواة.", featured: false },
  { id: 12, title: "كراسة رسم A3", category: "رسم وألوان", price: 115, stock: 18, image: productImage.board, description: "ورق سميك ومناسب للفنانين.", featured: false },
  { id: 13, title: "مجموعة مساطر هندسية", category: "هندسي", price: 55, stock: 35, image: productImage.ruler, description: "طقم هندسي كامل للمدرسة والجامعة.", featured: false },
  { id: 14, title: "آلة حاسبة Casio fx-991ES Plus", category: "هندسي", price: 570, stock: 10, image: productImage.calculator, description: "آلة حاسبة علمية للثانوي والجامعة.", featured: true },
  { id: 15, title: "قصة أطفال مصورة", category: "أطفال", price: 60, stock: 30, image: productImage.kids, description: "قصص ممتعة وملونة للأطفال.", featured: true },
  { id: 16, title: "كتاب تنمية مهارات الأطفال", category: "أطفال", price: 110, stock: 23, image: productImage.kids, description: "أنشطة وتمارين لتنمية التركيز.", featured: false },
  { id: 17, title: "سبورة صغيرة مع قلم", category: "أجهزة تعليمية", price: 175, stock: 13, image: productImage.board, description: "مناسبة للمذاكرة والشرح في المنزل.", featured: false },
  { id: 18, title: "قاموس عربي إنجليزي", category: "كتب دراسية", price: 180, stock: 14, image: productImage.dictionary, description: "مرجع عملي للطلاب.", featured: false },
  { id: 19, title: "ملف حفظ أوراق A4", category: "مستلزمات الجامعة", price: 45, stock: 32, image: productImage.folder, description: "ملف أنيق لحفظ الملخصات.", featured: false },
  { id: 20, title: "حقيبة جامعة عملية", category: "مستلزمات الجامعة", price: 350, stock: 14, image: productImage.bag, description: "حقيبة مريحة وعملية.", featured: true },
];

const moreProducts = Array.from({ length: 80 }).map((_, i) => {
  const cat = ["كتب دراسية", "روايات", "أدوات مكتبية", "رسم وألوان", "هندسي", "أطفال", "مستلزمات الجامعة", "أجهزة تعليمية"][i % 8];
  const imgs = Object.values(productImage);
  return {
    id: 100 + i,
    title: `منتج احترافي ${i + 1}`,
    category: cat,
    price: 25 + i * 3,
    stock: 8 + (i % 18),
    image: imgs[i % imgs.length],
    description: "منتج فعلي بجودة عالية مناسب للبيع اليومي داخل المتجر.",
    featured: i % 4 === 0,
  };
});

const initialProducts = [...seedProducts, ...moreProducts];

const initialOrders = [
  { id: "ORD-1001", customer: "سارة محمد", phone: "01001234567", total: 150, status: "جديد", items: 2 },
  { id: "ORD-1002", customer: "أحمد خالد", phone: "01009998877", total: 120, status: "تم التأكيد", items: 1 },
];

function formatPrice(price) {
  return `${price} جنيه`;
}

function ProductCard({ product, addToCart, toggleFavorite, favorites }) {
  return (
    <div className="overflow-hidden rounded-[28px] border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <img src={product.image} alt={product.title} className="h-full w-full object-cover transition duration-300 hover:scale-105" />
        <button
          onClick={() => toggleFavorite(product.id)}
          className="absolute left-4 top-4 rounded-full bg-white/90 p-3 shadow-sm"
        >
          <Heart className={`h-5 w-5 ${favorites.includes(product.id) ? "fill-pink-600 text-pink-600" : "text-slate-500"}`} />
        </button>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-600">{product.category}</span>
          <span className="text-lg font-bold text-pink-600">{formatPrice(product.price)}</span>
        </div>
        <h4 className="mt-4 text-2xl font-bold">{product.title}</h4>
        <p className="mt-2 min-h-[56px] text-slate-600">{product.description}</p>
        <div className="mt-2 text-sm text-slate-500">المتوفر في المخزون: {product.stock}</div>
        <div className="mt-5 flex gap-3">
          <button
            onClick={() => addToCart(product.id)}
            className="flex-1 rounded-2xl bg-pink-600 px-4 py-4 text-lg font-semibold text-white"
          >
            أضيفي للسلة
          </button>
          <button className="rounded-2xl bg-slate-100 px-4">
            <Package className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function LamisStoreCleanRebuild() {
  const [mode, setMode] = useState("store");
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("lamis_products");
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("lamis_orders");
    return saved ? JSON.parse(saved) : initialOrders;
  });
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("lamis_cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [showCart, setShowCart] = useState(false);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [adminForm, setAdminForm] = useState({ username: "admin", password: "" });
  const [newProduct, setNewProduct] = useState({
    title: "",
    category: "كتب دراسية",
    price: "",
    stock: "",
    image: productImage.notebook,
    description: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [checkoutForm, setCheckoutForm] = useState({
    name: "",
    phone: "",
    address: "",
    paymentMethod: "الدفع عند الاستلام",
  });
  const [discountCode, setDiscountCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [shippingMode, setShippingMode] = useState("normal");

  const whatsappNumber = "201092444003";
  const paymentMethods = ["الدفع عند الاستلام", "تحويل بنكي", "فودافون كاش"];

  useEffect(() => {
    localStorage.setItem("lamis_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("lamis_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("lamis_cart", JSON.stringify(cart));
  }, [cart]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === "الكل" || product.category === selectedCategory;
      const q = search.trim();
      const matchesSearch =
        !q ||
        product.title.includes(q) ||
        product.description.includes(q) ||
        product.category.includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, search]);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 12);

  const groupedProducts = useMemo(() => {
    const groups = {};
    filteredProducts.forEach((product) => {
      if (!groups[product.category]) groups[product.category] = [];
      groups[product.category].push(product);
    });
    return groups;
  }, [filteredProducts]);

  const cartItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = cartTotal === 0 ? 0 : shippingMode === "free" ? 0 : 65;
  const discountValue = Math.round((cartTotal * discountPercent) / 100);
  const finalTotal = cartTotal - discountValue + shipping;

  function addToCart(productId) {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === productId);
      if (exists) {
        return prev.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: productId, quantity: 1 }];
    });
  }

  function updateCartQuantity(productId, change) {
    setCart((prev) =>
      prev
        .map((item) => (item.id === productId ? { ...item, quantity: item.quantity + change } : item))
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }

  function toggleFavorite(productId) {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }

  function handleAdminLogin(e) {
    e.preventDefault();
    if (adminForm.username === ADMIN_USERNAME && adminForm.password === ADMIN_PASSWORD) {
      setAdminLoggedIn(true);
    } else {
      alert("اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  }

  function resetProductForm() {
    setNewProduct({
      title: "",
      category: "كتب دراسية",
      price: "",
      stock: "",
      image: productImage.notebook,
      description: "",
    });
    setEditingId(null);
  }

  function handleAddOrUpdateProduct(e) {
    e.preventDefault();
    if (!newProduct.title || !newProduct.price || !newProduct.stock || !newProduct.description) return;

    const prepared = {
      id: editingId ?? Date.now(),
      title: newProduct.title,
      category: newProduct.category,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
      image: newProduct.image || productImage.notebook,
      description: newProduct.description,
      featured: false,
    };

    if (editingId) {
      setProducts((prev) => prev.map((item) => (item.id === editingId ? { ...item, ...prepared } : item)));
    } else {
      setProducts((prev) => [prepared, ...prev]);
    }

    resetProductForm();
  }

  function handleEditProduct(product) {
    setEditingId(product.id);
    setNewProduct({
      title: product.title,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      image: product.image,
      description: product.description,
    });
  }

  function handleDeleteProduct(id) {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    setCart((prev) => prev.filter((item) => item.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
  }

  function updateOrderStatus(orderId, status) {
    setOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, status } : order)));
  }

  function applyDiscountCode() {
    const code = discountCode.trim().toUpperCase();
    if (!code) {
      setDiscountPercent(0);
      return;
    }
    if (code === "LAMIS10") setDiscountPercent(10);
    else if (code === "LAMIS15") setDiscountPercent(15);
    else if (code === "LAMIS20") setDiscountPercent(20);
    else {
      setDiscountPercent(0);
      alert("كود الخصم غير صحيح");
    }
  }

  function generateWhatsAppLink() {
    if (!checkoutForm.name || !checkoutForm.phone || !checkoutForm.address || cartItems.length === 0) {
      return "#";
    }

    const itemsText = cartItems
      .map((item, index) => `${index + 1}- ${item.title} × ${item.quantity} = ${formatPrice(item.price * item.quantity)}`)
      .join("\n");

    const message = `طلب جديد من Lamis Store

الاسم: ${checkoutForm.name}
رقم الهاتف: ${checkoutForm.phone}
العنوان: ${checkoutForm.address}
طريقة الدفع: ${checkoutForm.paymentMethod}
كود الخصم: ${discountCode || "لا يوجد"}
نسبة الخصم: ${discountPercent}%
نوع الشحن: ${shippingMode === "free" ? "مجاني" : "عادي"}

المنتجات:
${itemsText}

الإجمالي: ${formatPrice(cartTotal)}
قيمة الخصم: ${formatPrice(discountValue)}
الشحن: ${shipping === 0 ? "مجاني" : formatPrice(shipping)}
الإجمالي النهائي: ${formatPrice(finalTotal)}`;

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function openWhatsAppOrder() {
    const link = generateWhatsAppLink();
    if (link === "#") {
      alert("من فضلك املي الاسم ورقم الهاتف والعنوان، وتأكد إن السلة فيها منتجات");
      return;
    }
    window.open(link, "_blank");
  }

  function placeLocalOrder() {
    if (!checkoutForm.name || !checkoutForm.phone || !checkoutForm.address || cartItems.length === 0) {
      alert("من فضلك املي بيانات الطلب كاملة الأول");
      return;
    }

    const newOrder = {
      id: `ORD-${Date.now()}`,
      customer: checkoutForm.name,
      phone: checkoutForm.phone,
      total: finalTotal,
      status: "جديد",
      items: cartCount,
      discountCode,
      discountPercent,
      shippingMode,
      paymentMethod: checkoutForm.paymentMethod,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setCheckoutForm({ name: "", phone: "", address: "", paymentMethod: "الدفع عند الاستلام" });
    setDiscountCode("");
    setDiscountPercent(0);
    setShippingMode("normal");
    alert("تم تسجيل الطلب داخل لوحة الأدمن بنجاح");
  }

  if (mode === "admin") {
    return (
      <div className="min-h-screen bg-slate-50" dir="rtl">
        <header className="sticky top-0 z-20 border-b bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
            <div>
              <h1 className="text-3xl font-bold text-pink-600">لوحة تحكم Lamis Store</h1>
              <p className="mt-1 text-sm text-slate-500">إدارة المنتجات والطلبات والمخزون</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setMode("store")} className="rounded-2xl border px-4 py-2 text-sm font-medium">
                عرض المتجر
              </button>
              {adminLoggedIn && (
                <button
                  onClick={() => setAdminLoggedIn(false)}
                  className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
                >
                  تسجيل خروج
                </button>
              )}
            </div>
          </div>
        </header>

        {!adminLoggedIn ? (
          <div className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center px-6 py-12">
            <div className="w-full rounded-[32px] border bg-white p-8 shadow-sm">
              <div className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-pink-100">
                  <UserCircle2 className="h-9 w-9 text-pink-600" />
                </div>
                <h2 className="mt-5 text-3xl font-bold text-slate-900">دخول الأدمن</h2>
              </div>
              <form onSubmit={handleAdminLogin} className="mt-8 space-y-4">
                <input
                  value={adminForm.username}
                  onChange={(e) => setAdminForm({ ...adminForm, username: e.target.value })}
                  className="w-full rounded-2xl border px-4 py-4 text-right outline-none"
                  placeholder="اسم المستخدم"
                />
                <input
                  type="password"
                  value={adminForm.password}
                  onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                  className="w-full rounded-2xl border px-4 py-4 text-right outline-none"
                  placeholder="كلمة المرور"
                />
                <button className="w-full rounded-2xl bg-pink-600 px-4 py-4 text-lg font-semibold text-white">
                  دخول
                </button>
              </form>
            </div>
          </div>
        ) : (
          <main className="mx-auto max-w-7xl px-6 py-8">
            <div className="grid gap-6 lg:grid-cols-[1.1fr,2fr]">
              <section className="rounded-[32px] border bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                  <Package className="h-6 w-6 text-pink-600" />
                  <h3 className="text-2xl font-bold">{editingId ? "تعديل منتج" : "إضافة منتج جديد"}</h3>
                </div>
                <form onSubmit={handleAddOrUpdateProduct} className="space-y-4">
                  <input
                    value={newProduct.title}
                    onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                    className="w-full rounded-2xl border px-4 py-4 outline-none"
                    placeholder="اسم المنتج"
                  />
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="w-full rounded-2xl border px-4 py-4 outline-none"
                  >
                    {categories.filter((c) => c !== "الكل").map((cat) => (
                      <option key={cat}>{cat}</option>
                    ))}
                  </select>
                  <div className="grid gap-4 md:grid-cols-2">
                    <input
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                      className="w-full rounded-2xl border px-4 py-4 outline-none"
                      placeholder="السعر"
                    />
                    <input
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                      className="w-full rounded-2xl border px-4 py-4 outline-none"
                      placeholder="المخزون"
                    />
                  </div>
                  <input
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                    className="w-full rounded-2xl border px-4 py-4 outline-none"
                    placeholder="رابط الصورة"
                  />
                  <textarea
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    className="min-h-36 w-full rounded-2xl border px-4 py-4 outline-none"
                    placeholder="وصف المنتج"
                  />
                  <div className="flex gap-3">
                    <button className="flex-1 rounded-2xl bg-pink-600 px-4 py-4 text-lg font-semibold text-white">
                      {editingId ? "حفظ التعديلات" : "إضافة المنتج"}
                    </button>
                    {editingId && (
                      <button type="button" onClick={resetProductForm} className="rounded-2xl border px-4 py-4 font-medium">
                        إلغاء
                      </button>
                    )}
                  </div>
                </form>
              </section>

              <section className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-[28px] border bg-white p-5 shadow-sm">
                    <div className="text-sm text-slate-500">عدد المنتجات</div>
                    <div className="mt-2 text-4xl font-bold text-slate-900">{products.length}</div>
                  </div>
                  <div className="rounded-[28px] border bg-white p-5 shadow-sm">
                    <div className="text-sm text-slate-500">عدد الطلبات</div>
                    <div className="mt-2 text-4xl font-bold text-slate-900">{orders.length}</div>
                  </div>
                  <div className="rounded-[28px] border bg-white p-5 shadow-sm">
                    <div className="text-sm text-slate-500">عدد المفضلة</div>
                    <div className="mt-2 text-4xl font-bold text-slate-900">{favorites.length}</div>
                  </div>
                </div>

                <div className="rounded-[32px] border bg-white p-6 shadow-sm">
                  <div className="mb-5 flex items-center gap-3">
                    <LayoutDashboard className="h-6 w-6 text-pink-600" />
                    <h3 className="text-2xl font-bold">إدارة المنتجات</h3>
                  </div>
                  <div className="overflow-hidden rounded-3xl border">
                    <table className="w-full text-right">
                      <thead className="bg-slate-50 text-sm text-slate-500">
                        <tr>
                          <th className="px-4 py-4">المنتج</th>
                          <th className="px-4 py-4">القسم</th>
                          <th className="px-4 py-4">السعر</th>
                          <th className="px-4 py-4">المخزون</th>
                          <th className="px-4 py-4">إجراءات</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map((product) => (
                          <tr key={product.id} className="border-t">
                            <td className="px-4 py-4">
                              <div className="flex items-center gap-3">
                                <img src={product.image} alt={product.title} className="h-14 w-14 rounded-2xl object-cover" />
                                <div>
                                  <div className="font-bold">{product.title}</div>
                                  <div className="text-sm text-slate-500">{product.description}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-4">{product.category}</td>
                            <td className="px-4 py-4">{formatPrice(product.price)}</td>
                            <td className="px-4 py-4">{product.stock}</td>
                            <td className="px-4 py-4">
                              <div className="flex gap-2">
                                <button onClick={() => handleEditProduct(product)} className="rounded-xl bg-slate-100 p-3">
                                  <Edit className="h-4 w-4" />
                                </button>
                                <button onClick={() => handleDeleteProduct(product.id)} className="rounded-xl bg-rose-100 p-3 text-rose-600">
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="rounded-[32px] border bg-white p-6 shadow-sm">
                  <div className="mb-5 flex items-center gap-3">
                    <ClipboardList className="h-6 w-6 text-pink-600" />
                    <h3 className="text-2xl font-bold">إدارة الطلبات</h3>
                  </div>
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="rounded-2xl border p-4">
                        <div className="grid gap-3 md:grid-cols-4 md:items-center">
                          <div>
                            <div className="font-bold">{order.id}</div>
                            <div className="text-sm text-slate-500">
                              {order.customer} - {order.phone}
                            </div>
                          </div>
                          <div className="text-sm">عدد المنتجات: {order.items}</div>
                          <div className="font-semibold">الإجمالي: {formatPrice(order.total)}</div>
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className="rounded-xl border px-3 py-3 outline-none"
                          >
                            <option>جديد</option>
                            <option>تم التأكيد</option>
                            <option>قيد الشحن</option>
                            <option>تم التسليم</option>
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </main>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-slate-50" dir="rtl">
      <header className="sticky top-0 z-20 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-fuchsia-600 text-lg font-bold text-white shadow-sm">
              LS
            </div>
            <div>
              <h1 className="text-4xl font-bold text-pink-600">Lamis Store</h1>
              <p className="mt-1 text-sm text-slate-500">متجر متكامل للكتب والأدوات المكتبية لكل المراحل</p>
            </div>
          </div>

          <div className="hidden flex-1 justify-center lg:flex">
            <div className="relative w-full max-w-xl">
              <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full border px-5 py-4 pr-12 outline-none"
                placeholder="ابحثي عن كتاب أو أداة مكتبية..."
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setMode("admin")} className="rounded-2xl border px-4 py-3 text-sm font-medium">
              دخول الأدمن
            </button>
            <button onClick={() => setShowCart(true)} className="relative rounded-2xl bg-pink-600 px-4 py-3 text-white">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <section className="grid items-center gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <div>
            <div className="mb-4 flex flex-wrap gap-3">
              <span className="inline-flex rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-600">
                متجر متكامل للكتب والأدوات المكتبية
              </span>
              <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                شحن 65 جنيه
              </span>
              <span className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">
                أكواد خصم متاحة
              </span>
            </div>

            <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
              كل احتياجاتك الدراسية والمكتبية في مكان واحد
              <span className="block text-pink-600">مع Lamis Store</span>
            </h2>

            <p className="mt-6 text-xl leading-9 text-slate-600">
              اكتشف تشكيلة كبيرة من الكتب، الأدوات المكتبية، منتجات الرسم، الحقائب، والمستلزمات التعليمية،
              مع تجربة شراء سهلة وسريعة وإدارة طلبات احترافية.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#products" className="rounded-2xl bg-pink-600 px-6 py-4 text-lg font-semibold text-white shadow-sm">
                ابدئي التسوق
              </a>
              <button onClick={() => setShowCart(true)} className="rounded-2xl border bg-white px-6 py-4 text-lg font-semibold text-slate-800">
                عرض السلة
              </button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border bg-white p-5 shadow-sm">
                <div className="text-sm text-slate-500">إجمالي المنتجات</div>
                <div className="mt-2 text-3xl font-bold text-slate-900">{products.length}+</div>
              </div>
              <div className="rounded-3xl border bg-white p-5 shadow-sm">
                <div className="text-sm text-slate-500">أقسام المتجر</div>
                <div className="mt-2 text-3xl font-bold text-slate-900">{categories.length - 1}</div>
              </div>
              <div className="rounded-3xl border bg-white p-5 shadow-sm">
                <div className="text-sm text-slate-500">طرق الدفع</div>
                <div className="mt-2 text-3xl font-bold text-slate-900">3</div>
              </div>
            </div>
          </div>

          <div className="rounded-[36px] border bg-white p-6 shadow-sm">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl bg-pink-50 p-5">
                <div className="text-3xl">📚</div>
                <h3 className="mt-3 text-xl font-bold">كتب دراسية وروايات</h3>
                <p className="mt-2 text-slate-600">كتب مناسبة لكل المراحل ومحتوى متنوع للقراءة.</p>
              </div>
              <div className="rounded-3xl bg-violet-50 p-5">
                <div className="text-3xl">✏️</div>
                <h3 className="mt-3 text-xl font-bold">أدوات مكتبية</h3>
                <p className="mt-2 text-slate-600">كل المستلزمات اليومية للمدرسة والجامعة والعمل.</p>
              </div>
              <div className="rounded-3xl bg-amber-50 p-5">
                <div className="text-3xl">🎨</div>
                <h3 className="mt-3 text-xl font-bold">رسم وتلوين</h3>
                <p className="mt-2 text-slate-600">منتجات للرسم، التلوين، والهوايات التعليمية.</p>
              </div>
              <div className="rounded-3xl bg-rose-50 p-5">
                <div className="text-3xl">🎒</div>
                <h3 className="mt-3 text-xl font-bold">حقائب ومستلزمات</h3>
                <p className="mt-2 text-slate-600">حقائب ومنتجات إضافية تكمل تجربة الشراء.</p>
              </div>
              <div className="rounded-3xl bg-emerald-50 p-5 md:col-span-2">
                <div className="text-3xl">💳</div>
                <h3 className="mt-3 text-xl font-bold">جاهز للبيع فعليًا</h3>
                <p className="mt-2 text-slate-600">
                  استقبال الطلبات عبر واتساب، حفظ الطلبات داخل لوحة الأدمن، شحن ثابت 65 جنيه، وطريقة دفع يختارها العميل.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-3xl font-bold">تصفح الأقسام</h3>
              <p className="mt-2 text-sm text-slate-500">اختار القسم اللي تحب تشوفه أو اترك الكل لعرض المتجر بالكامل.</p>
            </div>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
              {categories.length - 1} أقسام رئيسية
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-3xl p-5 text-right font-bold shadow-sm transition ${
                  selectedCategory === category
                    ? "bg-pink-600 text-white"
                    : "border bg-white text-slate-800 hover:border-pink-200 hover:shadow"
                }`}
              >
                <div className="text-lg">{category}</div>
                <div className={`mt-2 text-sm ${selectedCategory === category ? "text-white/80" : "text-slate-500"}`}>
                  عرض المنتجات المتاحة داخل هذا القسم
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="pb-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="text-3xl font-bold">مختارات مميزة</h3>
            <span className="rounded-full bg-pink-50 px-4 py-2 text-sm font-semibold text-pink-600">
              {featuredProducts.length} منتج مميز
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
                toggleFavorite={toggleFavorite}
                favorites={favorites}
              />
            ))}
          </div>
        </section>

        <section id="products" className="pb-10">
          <div className="mb-6">
            <h3 className="text-3xl font-bold">كل المنتجات</h3>
            <p className="mt-2 text-sm text-slate-500">إجمالي المنتجات المعروضة الآن: {filteredProducts.length}</p>
          </div>

          {Object.entries(groupedProducts).map(([cat, catProducts]) => (
            <div key={cat} className="mb-12">
              <div className="mb-5 flex items-center justify-between gap-4 border-b pb-3">
                <div>
                  <h3 className="text-3xl font-bold">{cat}</h3>
                  <p className="mt-2 text-sm text-slate-500">منتجات مختارة ومنظمة داخل قسم {cat}</p>
                </div>
                <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                  {catProducts.length} منتج
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {catProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                    toggleFavorite={toggleFavorite}
                    favorites={favorites}
                  />
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>

      {showCart && (
        <div className="fixed inset-0 z-30 bg-slate-900/40">
          <div className="mr-auto h-full w-full max-w-xl overflow-auto bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-bold">سلة الشراء</h3>
              <button onClick={() => setShowCart(false)} className="rounded-2xl bg-slate-100 p-4">
                <X className="h-5 w-5" />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="py-24 text-center text-lg text-slate-500">السلة فارغة حاليًا</div>
            ) : (
              <div className="mt-6 space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="rounded-[28px] border p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.title} className="h-16 w-16 rounded-2xl object-cover" />
                        <div>
                          <div className="text-xl font-bold">{item.title}</div>
                          <div className="text-sm text-slate-500">{formatPrice(item.price)}</div>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-rose-600">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button onClick={() => updateCartQuantity(item.id, -1)} className="rounded-2xl bg-slate-100 p-3">
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-xl font-bold">{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item.id, 1)} className="rounded-2xl bg-slate-100 p-3">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="text-lg font-bold text-pink-600">{formatPrice(item.price * item.quantity)}</div>
                    </div>
                  </div>
                ))}

                <div className="rounded-[28px] border p-5">
                  <div className="flex items-center justify-between py-2"><span>الإجمالي</span><span>{formatPrice(cartTotal)}</span></div>
                  <div className="flex items-center justify-between py-2">
                    <span>قيمة الخصم</span>
                    <span>{discountPercent > 0 ? `${discountPercent}% - ${formatPrice(discountValue)}` : "لا يوجد"}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span>الشحن</span>
                    <span>{shipping === 0 ? "مجاني" : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 text-xl font-bold">
                    <span>الإجمالي النهائي</span>
                    <span>{formatPrice(finalTotal)}</span>
                  </div>

                  <div className="mt-5 space-y-3">
                    <input
                      className="w-full rounded-2xl border px-4 py-4 outline-none"
                      placeholder="الاسم الكامل"
                      value={checkoutForm.name}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                    />
                    <input
                      className="w-full rounded-2xl border px-4 py-4 outline-none"
                      placeholder="رقم الهاتف"
                      value={checkoutForm.phone}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                    />
                    <textarea
                      className="min-h-28 w-full rounded-2xl border px-4 py-4 outline-none"
                      placeholder="العنوان بالتفصيل"
                      value={checkoutForm.address}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                    />
                    <div className="rounded-2xl border p-3">
                      <label className="mb-2 block text-sm font-semibold text-slate-700">طريقة الدفع</label>
                      <select
                        className="w-full rounded-2xl border px-4 py-4 outline-none"
                        value={checkoutForm.paymentMethod}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, paymentMethod: e.target.value })}
                      >
                        {paymentMethods.map((method) => (
                          <option key={method}>{method}</option>
                        ))}
                      </select>
                    </div>
                    <div className="rounded-2xl border p-3">
                      <label className="mb-2 block text-sm font-semibold text-slate-700">كود الخصم</label>
                      <div className="grid gap-3 md:grid-cols-[1fr,auto]">
                        <input
                          className="w-full rounded-2xl border px-4 py-4 outline-none"
                          placeholder="مثال: LAMIS10"
                          value={discountCode}
                          onChange={(e) => setDiscountCode(e.target.value)}
                        />
                        <button
                          onClick={applyDiscountCode}
                          type="button"
                          className="rounded-2xl bg-slate-900 px-5 py-4 font-semibold text-white"
                        >
                          تطبيق الكود
                        </button>
                      </div>
                      <p className="mt-2 text-xs text-slate-500">الأكواد المتاحة: LAMIS10 - LAMIS15 - LAMIS20</p>
                    </div>
                    <div className="rounded-2xl border p-3">
                      <label className="mb-2 block text-sm font-semibold text-slate-700">نوع الشحن</label>
                      <select
                        className="w-full rounded-2xl border px-4 py-4 outline-none"
                        value={shippingMode}
                        onChange={(e) => setShippingMode(e.target.value)}
                      >
                        <option value="normal">شحن عادي - 65 جنيه</option>
                        <option value="free">شحن مجاني</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <button onClick={placeLocalOrder} className="w-full rounded-2xl bg-slate-900 px-4 py-4 text-lg font-semibold text-white">
                      تأكيد الطلب
                    </button>
                    <button onClick={openWhatsAppOrder} className="w-full rounded-2xl bg-pink-600 px-4 py-4 text-lg font-semibold text-white">
                      إرسال الطلب على واتساب
                    </button>
                    <button onClick={() => setShowCart(false)} className="w-full rounded-2xl border px-4 py-4 text-lg font-semibold">
                      متابعة التسوق
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
