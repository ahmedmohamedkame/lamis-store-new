import React, { useEffect, useMemo, useState } from "react";
import { ShoppingCart, Search, Heart, UserCircle2, Trash2, Plus, Minus, LayoutDashboard, Package, ClipboardList, Edit, X } from "lucide-react";

const logo = null;
const initialProducts = [
  { id: 1, title: "دفتر جامبو Mintra A4 (200 ورقة)", category: "أدوات مكتبية", price: 255, stock: 20, image: "📘", description: "دفتر جامبو بجودة عالية مناسب للثانوي والجامعة.", featured: true },
  { id: 2, title: "قلم جيل M&G 0.5 مم", category: "أدوات مكتبية", price: 40, stock: 50, image: "🖊️", description: "قلم ناعم للكتابة اليومية والمذاكرة.", featured: true },
  { id: 3, title: "ألوان خشبية Faber-Castell (24 لون)", category: "أدوات مكتبية", price: 245, stock: 15, image: "🎨", description: "ألوان أصلية مناسبة للرسم والدراسة.", featured: true },
  { id: 4, title: "آلة حاسبة Casio fx-991ES Plus", category: "أدوات مكتبية", price: 570, stock: 10, image: "🧮", description: "آلة حاسبة علمية للثانوي والجامعة.", featured: true },
  { id: 5, title: "كتاب تأسيس لغة إنجليزية", category: "كتب", price: 120, stock: 25, image: "📚", description: "كتاب مبسط لتقوية أساسيات اللغة الإنجليزية.", featured: false },
  { id: 6, title: "رواية عربية حديثة", category: "كتب", price: 150, stock: 12, image: "📖", description: "رواية ممتعة للقراءة في أوقات الفراغ.", featured: false },
];

const initialOrders = [
  { id: "ORD-1001", customer: "سارة محمد", phone: "01001234567", total: 150, status: "جديد", items: 2 },
  { id: "ORD-1002", customer: "أحمد خالد", phone: "01009998877", total: 120, status: "تم التأكيد", items: 1 },
];

const categories = ["الكل", "كتب", "أدوات مكتبية"];
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "5806";

function formatPrice(price) {
  return `${price} جنيه`;
}

export default function App() {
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
  const [newProduct, setNewProduct] = useState({ title: "", category: "كتب", price: "", stock: "", image: "📘", description: "" });
  const [editingId, setEditingId] = useState(null);
  const [checkoutForm, setCheckoutForm] = useState({ name: "", phone: "", address: "" });
  const whatsappNumber = "201092444003";

  useEffect(() => { localStorage.setItem("lamis_products", JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem("lamis_orders", JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem("lamis_cart", JSON.stringify(cart)); }, [cart]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === "الكل" || product.category === selectedCategory;
      const q = search.trim();
      const matchesSearch = !q || product.title.includes(q) || product.description.includes(q) || product.category.includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, search]);

  const featuredProducts = products.filter((p) => p.featured);
  const cartItems = cart.map((item) => {
    const product = products.find((p) => p.id === item.id);
    return { ...product, quantity: item.quantity };
  });
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = cartTotal === 0 ? 0 : 65;
  const finalTotal = cartTotal + shipping;

  function addToCart(productId) {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === productId);
      if (exists) return prev.map((item) => item.id === productId ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { id: productId, quantity: 1 }];
    });
  }

  function updateCartQuantity(productId, change) {
    setCart((prev) => prev.map((item) => item.id === productId ? { ...item, quantity: item.quantity + change } : item).filter((item) => item.quantity > 0));
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }

  function toggleFavorite(productId) {
    setFavorites((prev) => prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]);
  }

  function handleAdminLogin(e) {
    e.preventDefault();
    if (adminForm.username === ADMIN_USERNAME && adminForm.password === ADMIN_PASSWORD) setAdminLoggedIn(true);
    else alert("اسم المستخدم أو كلمة المرور غير صحيحة");
  }

  function resetProductForm() {
    setNewProduct({ title: "", category: "كتب", price: "", stock: "", image: "📘", description: "" });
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
      image: newProduct.image || "📘",
      description: newProduct.description,
      featured: false,
    };

    if (editingId) setProducts((prev) => prev.map((item) => item.id === editingId ? { ...item, ...prepared } : item));
    else setProducts((prev) => [prepared, ...prev]);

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
    setOrders((prev) => prev.map((order) => order.id === orderId ? { ...order, status } : order));
  }

  function generateWhatsAppLink() {
    if (!checkoutForm.name || !checkoutForm.phone || !checkoutForm.address || cartItems.length === 0) return "#";
    const itemsText = cartItems.map((item, index) => `${index + 1}- ${item.title} × ${item.quantity} = ${formatPrice(item.price * item.quantity)}`).join("\n");
    const message = `طلب جديد من Lamis Store\n\nالاسم: ${checkoutForm.name}\nرقم الهاتف: ${checkoutForm.phone}\nالعنوان: ${checkoutForm.address}\n\nالمنتجات:\n${itemsText}\n\nالإجمالي: ${formatPrice(cartTotal)}\nالشحن: ${shipping === 0 ? "مجاني" : formatPrice(shipping)}\nالإجمالي النهائي: ${formatPrice(finalTotal)}`;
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
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setCheckoutForm({ name: "", phone: "", address: "" });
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
              <button onClick={() => setMode("store")} className="rounded-2xl border px-4 py-2 text-sm font-medium">عرض المتجر</button>
              {adminLoggedIn && <button onClick={() => setAdminLoggedIn(false)} className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white">تسجيل خروج</button>}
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
                <p className="mt-2 text-sm text-slate-500">يرجى إدخال بيانات الدخول للوصول إلى لوحة التحكم</p>
              </div>
              <form onSubmit={handleAdminLogin} className="mt-8 space-y-4">
                <input value={adminForm.username} onChange={(e) => setAdminForm({ ...adminForm, username: e.target.value })} className="w-full rounded-2xl border px-4 py-4 text-right outline-none" placeholder="اسم المستخدم" autoComplete="username" />
                <input type="password" value={adminForm.password} onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })} className="w-full rounded-2xl border px-4 py-4 text-right outline-none" placeholder="كلمة المرور" autoComplete="current-password" />
                <button className="w-full rounded-2xl bg-pink-600 px-4 py-4 text-lg font-semibold text-white">دخول</button>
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
                  <input value={newProduct.title} onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })} className="w-full rounded-2xl border px-4 py-4 outline-none" placeholder="اسم المنتج" />
                  <select value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} className="w-full rounded-2xl border px-4 py-4 outline-none">
                    {categories.filter((c) => c !== "الكل").map((cat) => <option key={cat}>{cat}</option>)}
                  </select>
                  <div className="grid gap-4 md:grid-cols-2">
                    <input value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} className="w-full rounded-2xl border px-4 py-4 outline-none" placeholder="السعر" />
                    <input value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} className="w-full rounded-2xl border px-4 py-4 outline-none" placeholder="المخزون" />
                  </div>
                  <input value={newProduct.image} onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })} className="w-full rounded-2xl border px-4 py-4 outline-none" placeholder="إيموجي المنتج" />
                  <textarea value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} className="min-h-36 w-full rounded-2xl border px-4 py-4 outline-none" placeholder="وصف المنتج" />
                  <div className="flex gap-3">
                    <button className="flex-1 rounded-2xl bg-pink-600 px-4 py-4 text-lg font-semibold text-white">{editingId ? "حفظ التعديلات" : "إضافة المنتج"}</button>
                    {editingId && <button type="button" onClick={resetProductForm} className="rounded-2xl border px-4 py-4 font-medium">إلغاء</button>}
                  </div>
                </form>
              </section>

              <section className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-[28px] border bg-white p-5 shadow-sm"><div className="text-sm text-slate-500">عدد المنتجات</div><div className="mt-2 text-4xl font-bold text-slate-900">{products.length}</div></div>
                  <div className="rounded-[28px] border bg-white p-5 shadow-sm"><div className="text-sm text-slate-500">عدد الطلبات</div><div className="mt-2 text-4xl font-bold text-slate-900">{orders.length}</div></div>
                  <div className="rounded-[28px] border bg-white p-5 shadow-sm"><div className="text-sm text-slate-500">عدد المفضلة</div><div className="mt-2 text-4xl font-bold text-slate-900">{favorites.length}</div></div>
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
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-50 text-2xl">{product.image}</div>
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
                                <button onClick={() => handleEditProduct(product)} className="rounded-xl bg-slate-100 p-3"><Edit className="h-4 w-4" /></button>
                                <button onClick={() => handleDeleteProduct(product.id)} className="rounded-xl bg-rose-100 p-3 text-rose-600"><Trash2 className="h-4 w-4" /></button>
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
                            <div className="text-sm text-slate-500">{order.customer} - {order.phone}</div>
                          </div>
                          <div className="text-sm">عدد المنتجات: {order.items}</div>
                          <div className="font-semibold">الإجمالي: {formatPrice(order.total)}</div>
                          <select value={order.status} onChange={(e) => updateOrderStatus(order.id, e.target.value)} className="rounded-xl border px-3 py-3 outline-none">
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
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-fuchsia-600 text-lg font-bold text-white shadow-sm">LS</div>
            <div>
              <h1 className="text-4xl font-bold text-pink-600">Lamis Store</h1>
              <p className="mt-1 text-sm text-slate-500">متجر متكامل للكتب والأدوات المكتبية لكل المراحل</p>
            </div>
          </div>

          <div className="hidden flex-1 justify-center lg:flex">
            <div className="relative w-full max-w-xl">
              <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-full border px-5 py-4 pr-12 outline-none" placeholder="ابحثي عن كتاب أو أداة مكتبية..." />
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setMode("admin")} className="rounded-2xl border px-4 py-3 text-sm font-medium">دخول الأدمن</button>
            <button onClick={() => setShowCart(true)} className="relative rounded-2xl bg-pink-600 px-4 py-3 text-white">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && <span className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs text-white">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-600">كتب وأدوات مكتبية لكل المراحل</span>
            <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">كل احتياجاتك الدراسية والمكتبية في مكان واحد<span className="block text-pink-600">مع Lamis Store</span></h2>
            <p className="mt-6 text-xl leading-9 text-slate-600">نوفر لك الكتب والأدوات المكتبية والمستلزمات الدراسية لكل المراحل، مع تجربة تسوق سهلة وسريعة ولوحة تحكم متكاملة لإدارة المنتجات والطلبات.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#products" className="rounded-2xl bg-pink-600 px-6 py-4 text-lg font-semibold text-white">ابدئي التسوق</a>
              <button onClick={() => setMode("admin")} className="rounded-2xl border px-6 py-4 text-lg font-semibold">لوحة التحكم</button>
            </div>
          </div>

          <div className="rounded-[36px] border bg-white p-6 shadow-sm">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl bg-pink-50 p-5">
                <div className="text-3xl">📚</div>
                <h3 className="mt-3 text-xl font-bold">كتب دراسية</h3>
                <p className="mt-2 text-slate-600">كتب ومراجع مناسبة لمختلف المراحل.</p>
              </div>
              <div className="rounded-3xl bg-violet-50 p-5">
                <div className="text-3xl">✏️</div>
                <h3 className="mt-3 text-xl font-bold">أدوات مكتبية</h3>
                <p className="mt-2 text-slate-600">كل احتياجات الدراسة والعمل في مكان واحد.</p>
              </div>
              <div className="rounded-3xl bg-amber-50 p-5">
                <div className="text-3xl">🛒</div>
                <h3 className="mt-3 text-xl font-bold">سلة ذكية</h3>
                <p className="mt-2 text-slate-600">إضافة، حذف، وتعديل الكميات بسهولة.</p>
              </div>
              <div className="rounded-3xl bg-rose-50 p-5">
                <div className="text-3xl">📦</div>
                <h3 className="mt-3 text-xl font-bold">إدارة طلبات</h3>
                <p className="mt-2 text-slate-600">متابعة الطلبات من لوحة الأدمن مباشرة.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button key={category} onClick={() => setSelectedCategory(category)} className={`rounded-full px-5 py-3 text-sm font-semibold transition ${selectedCategory === category ? "bg-pink-600 text-white" : "border bg-white text-slate-700"}`}>
                {category}
              </button>
            ))}
          </div>
        </section>

        <section className="pb-8">
          <h3 className="mb-5 text-3xl font-bold">مختارات مميزة</h3>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <div key={product.id} className="rounded-[28px] border bg-white p-5 shadow-sm">
                <div className="text-5xl">{product.image}</div>
                <h4 className="mt-4 text-xl font-bold">{product.title}</h4>
                <p className="mt-1 text-sm text-slate-500">{product.category}</p>
                <div className="mt-3 text-lg font-bold text-pink-600">{formatPrice(product.price)}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="products" className="pb-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="text-3xl font-bold">كل المنتجات</h3>
            <div className="relative w-full max-w-sm lg:hidden">
              <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-full border px-5 py-4 pr-12 outline-none" placeholder="ابحثي..." />
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <div key={product.id} className="overflow-hidden rounded-[32px] border bg-white shadow-sm">
                <div className="relative flex h-56 items-center justify-center bg-gradient-to-br from-pink-200 to-violet-200 text-7xl">
                  {product.image}
                  <button onClick={() => toggleFavorite(product.id)} className="absolute left-4 top-4 rounded-full bg-white/90 p-3">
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
                    <button onClick={() => addToCart(product.id)} className="flex-1 rounded-2xl bg-pink-600 px-4 py-4 text-lg font-semibold text-white">أضيفي للسلة</button>
                    <button className="rounded-2xl bg-slate-100 px-4"><Package className="h-5 w-5" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {showCart && (
        <div className="fixed inset-0 z-30 bg-slate-900/40">
          <div className="mr-auto h-full w-full max-w-xl overflow-auto bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-bold">سلة الشراء</h3>
              <button onClick={() => setShowCart(false)} className="rounded-2xl bg-slate-100 p-4"><X className="h-5 w-5" /></button>
            </div>

            {cartItems.length === 0 ? (
              <div className="py-24 text-center text-lg text-slate-500">السلة فارغة حاليًا</div>
            ) : (
              <div className="mt-6 space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="rounded-[28px] border p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-50 text-3xl">{item.image}</div>
                        <div>
                          <div className="text-xl font-bold">{item.title}</div>
                          <div className="text-sm text-slate-500">{formatPrice(item.price)}</div>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-rose-600"><Trash2 className="h-5 w-5" /></button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button onClick={() => updateCartQuantity(item.id, -1)} className="rounded-2xl bg-slate-100 p-3"><Minus className="h-4 w-4" /></button>
                        <span className="w-8 text-center text-xl font-bold">{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item.id, 1)} className="rounded-2xl bg-slate-100 p-3"><Plus className="h-4 w-4" /></button>
                      </div>
                      <div className="text-lg font-bold text-pink-600">{formatPrice(item.price * item.quantity)}</div>
                    </div>
                  </div>
                ))}

                <div className="rounded-[28px] border p-5">
                  <div className="flex items-center justify-between py-2"><span>الإجمالي</span><span>{formatPrice(cartTotal)}</span></div>
                  <div className="flex items-center justify-between py-2"><span>الشحن</span><span>{shipping === 0 ? "مجاني" : formatPrice(shipping)}</span></div>
                  <div className="flex items-center justify-between py-2 text-xl font-bold"><span>الإجمالي النهائي</span><span>{formatPrice(finalTotal)}</span></div>

                  <div className="mt-5 space-y-3">
                    <input className="w-full rounded-2xl border px-4 py-4 outline-none" placeholder="الاسم الكامل" value={checkoutForm.name} onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })} />
                    <input className="w-full rounded-2xl border px-4 py-4 outline-none" placeholder="رقم الهاتف" value={checkoutForm.phone} onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })} />
                    <textarea className="min-h-28 w-full rounded-2xl border px-4 py-4 outline-none" placeholder="العنوان بالتفصيل" value={checkoutForm.address} onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })} />
                  </div>

                  <div className="mt-5 space-y-3">
                    <button onClick={placeLocalOrder} className="w-full rounded-2xl bg-slate-900 px-4 py-4 text-lg font-semibold text-white">تأكيد الطلب</button>
                    <button onClick={openWhatsAppOrder} className="w-full rounded-2xl bg-pink-600 px-4 py-4 text-lg font-semibold text-white">إرسال الطلب على واتساب</button>
                    <button onClick={() => setShowCart(false)} className="w-full rounded-2xl border px-4 py-4 text-lg font-semibold">متابعة التسوق</button>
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
