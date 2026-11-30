/* Persian (fa) language support.
   - English is the source language. When Persian is selected, every piece of text that appears
     on the page (static HTML and text built by the other scripts) is translated by a small
     DOM observer, so the other files stay in English.
   - To fix or add a translation, edit the DICT / PATTERNS tables below.
   The choice is saved in localStorage ("lang") and switching reloads the page. */
(function () {
  "use strict";

  var KEY = "lang";
  var lang = "en";
  try {
    lang = localStorage.getItem(KEY) || ((navigator.language || "").toLowerCase().indexOf("fa") === 0 ? "fa" : "en");
  } catch (e) {}
  if (lang !== "fa") lang = "en";
  var isFa = lang === "fa";

  var root = document.documentElement;
  root.setAttribute("lang", lang);
  root.setAttribute("dir", isFa ? "rtl" : "ltr");

  if (isFa) {
    var font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap";
    document.head.appendChild(font);
  }

  // ---------- Exact-match dictionary (English -> Persian) ----------
  var DICT = {
    // Page shell
    "Warehouse Inventory Dashboard": "داشبورد موجودی انبار",
    "Skip to content": "پرش به محتوا",
    "Main navigation": "ناوبری اصلی",
    "Warehouse": "انبار",
    "Inventory System": "سامانه‌ی موجودی",
    "Overview": "نمای کلی",
    "Dashboard": "داشبورد",
    "Inventory": "موجودی",
    "Categories": "دسته‌ها",
    "Warehouse Locations": "محل‌های انبار",
    "Operations": "عملیات",
    "Stock Alerts": "هشدارهای موجودی",
    "Reports": "گزارش‌ها",
    "Settings": "تنظیمات",
    "Collapse sidebar": "جمع‌کردن منو",
    "Collapse": "جمع‌کردن",
    "Open navigation": "باز کردن منو",
    "Search inventory": "جستجوی موجودی",
    "Search items, categories, zones...": "جستجوی کالا، دسته، منطقه...",
    "Sign in": "ورود",
    "Sign out": "خروج",
    "Toggle dark mode": "تغییر حالت تیره",
    "Notifications": "اعلان‌ها",
    "Stock alerts": "هشدارهای موجودی",
    "View all stock alerts": "مشاهده‌ی همه‌ی هشدارها",
    "Account menu": "منوی حساب",
    "Warehouse Manager": "مدیر انبار",
    "Operations team": "تیم عملیات",
    "Viewer (read only)": "بازدیدکننده (فقط مشاهده)",
    "Administrator": "مدیر",
    "Admin login": "ورود مدیر",
    "Dismiss notification": "بستن اعلان",
    "Quick navigation": "ناوبری سریع",
    "Alerts": "هشدارها",
    "Close": "بستن",
    "Cancel": "انصراف",
    "Confirm": "تأیید",
    "Are you sure?": "مطمئن هستید؟",

    // Dashboard
    "Warehouse Overview": "نمای کلی انبار",
    "Export": "خروجی",
    "Add item": "افزودن کالا",
    "Inventory by Category": "موجودی بر اساس دسته",
    "Share of stock across categories": "سهم هر دسته از کل موجودی",
    "Measure": "معیار",
    "Units": "واحد",
    "Items": "کالا",
    "units": "واحد",
    "Inventory distribution by category": "توزیع موجودی بر اساس دسته",
    "Total units": "کل واحدها",
    "Total items": "کل کالاها",
    "Chart": "نمودار",
    "Choose chart type": "انتخاب نوع نمودار",
    "Stock per category": "موجودی هر دسته",
    "Stock per zone": "موجودی هر منطقه",
    "Items per category": "تعداد کالا در هر دسته",
    "Items per zone": "تعداد کالا در هر منطقه",
    "Items per storage location": "تعداد کالا در هر محل نگهداری",
    "Orders last month per category": "سفارش‌های ماه گذشته به تفکیک دسته",
    "Stock Quantity per Category": "مقدار موجودی هر دسته",
    "Stock Quantity per Zone": "مقدار موجودی هر منطقه",
    "Items per Category": "تعداد کالا در هر دسته",
    "Items per Zone": "تعداد کالا در هر منطقه",
    "Items per Storage Location": "تعداد کالا در هر محل نگهداری",
    "Total Orders Last Month per Category": "سفارش‌های ماه گذشته به تفکیک دسته",
    "Stock levels overview": "نمای کلی سطح موجودی",
    "Units in Stock": "واحد موجود",
    "Number of Items": "تعداد کالا",
    "Total Orders (last month)": "کل سفارش‌ها (ماه گذشته)",
    "Total Orders Last Month": "کل سفارش‌های ماه گذشته",
    "Storage Location ID": "شناسه‌ی محل نگهداری",
    "No data to chart.": "داده‌ای برای نمودار وجود ندارد.",
    "Unknown": "نامشخص",
    "Inventory Activity Over Time": "روند موجودی در طول زمان",
    "Projected units on hand from current stock and average daily demand": "پیش‌بینی موجودی بر اساس موجودی فعلی و میانگین تقاضای روزانه",
    "Projection range": "بازه‌ی پیش‌بینی",
    "7D": "۷ روز",
    "14D": "۱۴ روز",
    "30D": "۳۰ روز",
    "Today": "امروز",
    "Total Products": "کل محصولات",
    "Total Stock Quantity": "کل موجودی",
    "Low Stock Items": "کالاهای کم‌موجودی",
    "Out of Stock Items": "کالاهای ناموجود",
    "Total Categories": "کل دسته‌ها",
    "Every product has units on hand": "همه‌ی کالاها موجودی دارند",
    "Low Stock Warning": "هشدار موجودی کم",
    "at or below reorder point": "در نقطه‌ی سفارش مجدد یا کمتر",
    "View all": "مشاهده‌ی همه",
    "Recent Activity": "فعالیت‌های اخیر",
    "Latest changes to the inventory": "آخرین تغییرات موجودی",
    "Loading items...": "در حال بارگذاری...",
    "Reorder now": "همین حالا سفارش دهید",
    "Restock": "تأمین مجدد",
    "Stock levels are healthy": "سطح موجودی مناسب است",
    "No items are at or below their reorder point.": "هیچ کالایی در نقطه‌ی سفارش مجدد یا کمتر از آن نیست.",
    "No activity yet": "هنوز فعالیتی ثبت نشده",
    "Edits, additions and deletions you make will appear here.": "ویرایش‌ها، افزودن‌ها و حذف‌های شما اینجا نمایش داده می‌شوند.",
    "Just now": "هم‌اکنون",
    "Restored the original inventory data": "داده‌ی اصلی موجودی بازگردانده شد",

    // Inventory list
    "Inventory list": "فهرست موجودی",
    "Search by item, category, zone, or location...": "جستجو بر اساس کالا، دسته، منطقه یا محل...",
    "Search warehouse inventory": "جستجوی موجودی انبار",
    "Filter by category": "فیلتر بر اساس دسته",
    "Filter by warehouse zone": "فیلتر بر اساس منطقه‌ی انبار",
    "Filter by stock status": "فیلتر بر اساس وضعیت موجودی",
    "All categories": "همه‌ی دسته‌ها",
    "All zones": "همه‌ی مناطق",
    "All statuses": "همه‌ی وضعیت‌ها",
    "In Stock": "موجود",
    "Low Stock": "موجودی کم",
    "Out of Stock": "ناموجود",
    "No Stock Data": "بدون داده‌ی موجودی",
    "Clear": "پاک‌کردن",
    "Clear filters": "پاک‌کردن فیلترها",
    "No matching inventory items found": "کالایی مطابق جستجو پیدا نشد",
    "Your inventory is empty": "موجودی شما خالی است",
    "Try a different search term or clear the filters.": "عبارت دیگری را جستجو کنید یا فیلترها را پاک کنید.",
    "Add an item or restore the original data in Settings.": "یک کالا اضافه کنید یا داده‌ی اصلی را در تنظیمات بازگردانید.",
    "Product": "محصول",
    "Category": "دسته",
    "Quantity": "مقدار",
    "Zone": "منطقه",
    "Location": "محل",
    "Daily Demand": "تقاضای روزانه",
    "Unit Price": "قیمت واحد",
    "Orders (Last Month)": "سفارش‌ها (ماه گذشته)",
    "KPI Score": "امتیاز KPI",
    "Status": "وضعیت",
    "Actions": "عملیات",
    "Showing": "نمایش",
    "of": "از",
    "Rows": "ردیف",
    "Rows per page": "ردیف در هر صفحه",
    "Pagination": "صفحه‌بندی",
    "Previous page": "صفحه‌ی قبل",
    "Next page": "صفحه‌ی بعد",
    "View details": "مشاهده‌ی جزئیات",
    "Edit": "ویرایش",
    "Delete": "حذف",
    "/ unit": "/ واحد",
    "Value": "ارزش",
    "Orders / mo": "سفارش / ماه",

    // Categories, locations, alerts, reports
    "Stock, value and demand for each product category. Select a category to see its items.": "موجودی، ارزش و تقاضای هر دسته‌ی کالا. برای دیدن کالاهای هر دسته روی آن کلیک کنید.",
    "Zones and storage locations across the warehouse floor.": "منطقه‌ها و محل‌های نگهداری در سراسر انبار.",
    "Storage Location Map": "نقشه‌ی محل‌های نگهداری",
    "· darker tiles hold more units, orange outline means low stock": "· کاشی تیره‌تر یعنی واحد بیشتر، حاشیه‌ی نارنجی یعنی موجودی کم",
    "Items at or below their reorder point, sorted by urgency.": "کالاهایی که در نقطه‌ی سفارش مجدد یا پایین‌تر هستند، به ترتیب فوریت.",
    "Items needing reorder": "کالاهای نیازمند سفارش مجدد",
    "Items without stock data": "کالاهای بدون داده‌ی موجودی",
    "These items are missing a quantity in the source dataset.": "برای این کالاها در داده‌ی اصلی مقداری ثبت نشده است.",
    "Every item has stock data.": "همه‌ی کالاها داده‌ی موجودی دارند.",
    "Add stock data": "افزودن داده‌ی موجودی",
    "No categories": "دسته‌ای وجود ندارد",
    "Add inventory items to see categories.": "برای دیدن دسته‌ها، کالا اضافه کنید.",
    "No stock alerts": "هشداری وجود ندارد",
    "Every item with stock data is above its reorder point.": "همه‌ی کالاهای دارای داده‌ی موجودی بالاتر از نقطه‌ی سفارش مجدد هستند.",
    "Healthy": "مناسب",
    "at or below reorder point ": "در نقطه‌ی سفارش مجدد یا کمتر",
    "run out before a reorder could arrive": "پیش از رسیدن سفارش مجدد تمام می‌شوند",
    "without stock data": "بدون داده‌ی موجودی",
    "Summaries of stock, value and demand.": "خلاصه‌ی موجودی، ارزش و تقاضا.",
    "Export full inventory (CSV)": "خروجی کل موجودی (CSV)",
    "By category": "بر اساس دسته",
    "By zone": "بر اساس منطقه",
    "Products": "محصولات",
    "Stock value": "ارزش موجودی",
    "Orders (last month)": "سفارش‌ها (ماه گذشته)",
    "Avg KPI": "میانگین KPI",
    "Low stock": "موجودی کم",
    "Total": "جمع",

    // Settings
    "Preferences are saved in this browser.": "تنظیمات در همین مرورگر ذخیره می‌شوند.",
    "Theme": "تم",
    "Choose between the light and dark theme.": "تم روشن یا تیره را انتخاب کنید.",
    "Choose theme": "انتخاب تم",
    "Light": "روشن",
    "Dark": "تیره",
    "How many items the inventory list shows at once.": "تعداد کالاهایی که فهرست موجودی در هر صفحه نشان می‌دهد.",
    "Inventory data": "داده‌ی موجودی",
    "Restore original data": "بازگرداندن داده‌ی اصلی",
    "You are viewing the original inventory data.": "در حال مشاهده‌ی داده‌ی اصلی موجودی هستید.",
    "Restore original data?": "داده‌ی اصلی بازگردانده شود؟",
    "All edits, added items and deletions saved in this browser will be discarded. The original data.js inventory is restored.": "همه‌ی ویرایش‌ها، کالاهای افزوده‌شده و حذف‌هایی که در این مرورگر ذخیره شده‌اند پاک می‌شوند و موجودی اصلی data.js بازمی‌گردد.",
    "Restore data": "بازگرداندن داده",
    "Original inventory data restored": "داده‌ی اصلی موجودی بازگردانده شد",

    // Footer
    "Designed & developed by": "طراحی و توسعه:",
    "Warehouse Inventory System": "سامانه‌ی موجودی انبار",

    // Item dialogs
    "Item": "کالا",
    "Edit item": "ویرایش کالا",
    "Add inventory item": "افزودن کالا به موجودی",
    "Product ID / SKU": "شناسه / SKU کالا",
    "Product name": "نام کالا",
    "(optional)": "(اختیاری)",
    "e.g. Brake pads": "مثلاً لنت ترمز",
    "Warehouse zone": "منطقه‌ی انبار",
    "Storage location": "محل نگهداری",
    "e.g. L42": "مثلاً L42",
    "Quantity in stock": "مقدار موجودی",
    "Reorder point": "نقطه‌ی سفارش مجدد",
    "Unit price (USD)": "قیمت واحد (دلار)",
    "Daily demand": "تقاضای روزانه",
    "Save changes": "ذخیره‌ی تغییرات",
    "Days of cover": "روزهای پوشش",
    "Lead time": "زمان تأمین",
    "Unit price": "قیمت واحد",
    "Orders last month": "سفارش‌های ماه گذشته",
    "Item popularity score": "امتیاز محبوبیت کالا",
    "KPI score": "امتیاز KPI",
    "Delete item": "حذف کالا",
    "This removes the item from the inventory list, charts and reports. You can restore the original data later in Settings.": "این کار کالا را از فهرست موجودی، نمودارها و گزارش‌ها حذف می‌کند. بعداً می‌توانید داده‌ی اصلی را در تنظیمات بازگردانید.",
    "An item with this ID already exists.": "کالایی با این شناسه از قبل وجود دارد.",
    "Please fix the highlighted fields. Quantities must be whole numbers of 0 or more.": "لطفاً فیلدهای مشخص‌شده را اصلاح کنید. مقدارها باید عدد صحیح ۰ یا بیشتر باشند.",

    // Login
    "Administrator login": "ورود مدیر",
    "Sign in to add, edit or delete inventory items.": "برای افزودن، ویرایش یا حذف کالا وارد شوید.",
    "Username": "نام کاربری",
    "Password": "رمز عبور",
    "Show password": "نمایش رمز",
    "Hide password": "پنهان‌کردن رمز",
    "Wrong username or password.": "نام کاربری یا رمز عبور اشتباه است.",
    "Too many attempts. Wait 30 seconds and try again.": "تلاش‌های زیاد. ۳۰ ثانیه صبر کنید و دوباره امتحان کنید.",
    "Signed in as administrator": "به‌عنوان مدیر وارد شدید",
    "Signed out": "از حساب خارج شدید",
    "Administrator login required": "ورود مدیر لازم است",
    "All clear": "همه‌چیز مرتب است",
    "No stock alerts right now.": "در حال حاضر هشداری وجود ندارد.",

    // Categories (data values)
    "Pharma": "دارویی",
    "Automotive": "خودرو",
    "Groceries": "خواربار",
    "Apparel": "پوشاک",
    "Electronics": "لوازم الکترونیکی"
  };

  // ---------- Patterns for text that contains numbers or names ----------
  var N = "([\\d,.]+[KMB]?)";
  function cat(name) { return DICT[name] || name; }
  var PATTERNS = [
    [new RegExp("^" + N + " with stock data$"), function (m) { return m[1] + " کالا دارای داده‌ی موجودی"; }],
    [new RegExp("^\\$" + N + " inventory value$"), function (m) { return "ارزش موجودی " + m[1] + " دلار"; }],
    [new RegExp("^" + N + "% of products at reorder point$"), function (m) { return m[1] + "٪ کالاها در نقطه‌ی سفارش"; }],
    [new RegExp("^" + N + "% of products$"), function (m) { return m[1] + "٪ از کالاها"; }],
    [new RegExp("^Across " + N + " warehouse zones$"), function (m) { return "در " + m[1] + " منطقه‌ی انبار"; }],
    [new RegExp("^/ " + N + " reorder$"), function (m) { return "/ " + m[1] + " نقطه‌ی سفارش"; }],
    [new RegExp("^" + N + " days of cover$"), function (m) { return m[1] + " روز پوشش"; }],
    [new RegExp("^" + N + " day lead time$"), function (m) { return m[1] + " روز زمان تأمین"; }],
    [new RegExp("^" + N + " days?$"), function (m) { return m[1] + " روز"; }],
    [/^(\$[\d,.]+) \/ unit$/, function (m) { return m[1] + " / واحد"; }],
    [new RegExp("^" + N + " items?$"), function (m) { return m[1] + " کالا"; }],
    [new RegExp("^" + N + " locations?$"), function (m) { return m[1] + " محل"; }],
    [new RegExp("^" + N + " products$"), function (m) { return m[1] + " کالا"; }],
    [new RegExp("^" + N + " low$"), function (m) { return m[1] + " کم"; }],
    [new RegExp("^" + N + "% of all stock$"), function (m) { return m[1] + "٪ کل موجودی"; }],
    [new RegExp("^" + N + " storage locations$"), function (m) { return m[1] + " محل نگهداری"; }],
    [/^Zone (\w+)$/, function (m) { return "منطقه " + m[1]; }],
    [new RegExp("^" + N + " need attention$"), function (m) { return m[1] + " مورد نیازمند توجه"; }],
    [new RegExp("^Notifications, " + N + " stock alerts$"), function (m) { return "اعلان‌ها، " + m[1] + " هشدار موجودی"; }],
    [new RegExp("^" + N + " units left$"), function (m) { return m[1] + " واحد باقی‌مانده"; }],
    [new RegExp("^[Rr]eorder at " + N + "$"), function (m) { return "سفارش مجدد در " + m[1]; }],
    [/^SKU (.+)$/, function (m) { return "SKU " + m[1]; }],
    [new RegExp("^" + N + " min ago$"), function (m) { return m[1] + " دقیقه پیش"; }],
    [new RegExp("^" + N + " h ago$"), function (m) { return m[1] + " ساعت پیش"; }],
    [new RegExp("^" + N + " d ago$"), function (m) { return m[1] + " روز پیش"; }],
    [/^stock (.+) → (.+)$/, function (m) { return "موجودی از " + m[1] + " به " + m[2]; }],
    [/^Updated (.+)$/, function (m) { return m[1] + " به‌روزرسانی شد"; }],
    [/^Deleted (.+) from (.+)$/, function (m) { return m[1] + " از دسته‌ی " + cat(m[2]) + " حذف شد"; }],
    [/^Added (.+) to (.+)$/, function (m) { return m[1] + " به دسته‌ی " + cat(m[2]) + " اضافه شد"; }],
    [new RegExp("^" + N + " units today$"), function (m) { return m[1] + " واحد امروز"; }],
    [new RegExp("^" + N + " items need reorder in " + N + " days$"), function (m) { return m[1] + " کالا در " + m[2] + " روز آینده نیاز به سفارش دارند"; }],
    [new RegExp("^" + N + " units on hand$"), function (m) { return m[1] + " واحد موجود"; }],
    [new RegExp("^" + N + " items at reorder point$"), function (m) { return m[1] + " کالا در نقطه‌ی سفارش"; }],
    [/^Projected units in stock over the next (\d+) days, from (.+) today to (.+)$/, function (m) { return "موجودی پیش‌بینی‌شده در " + m[1] + " روز آینده، از " + m[2] + " امروز تا " + m[3]; }],
    [/^Sort by (.+)$/, function (m) { return "مرتب‌سازی بر اساس " + T(m[1]); }],
    [/^View (.+)$/, function (m) { return "مشاهده‌ی " + m[1]; }],
    [/^Delete (.+)\?$/, function (m) { return "«" + m[1] + "» حذف شود؟"; }],
    [/^Delete (.+)$/, function (m) { return "حذف " + m[1]; }],
    [/^Edit (.+)$/, function (m) { return "ویرایش " + m[1]; }],
    [/^Page (\d+)$/, function (m) { return "صفحه " + m[1]; }],
    [new RegExp("^Showing " + N + " of " + N + " items(?: in location (.+))?$"), function (m) {
      return "نمایش " + m[1] + " از " + m[2] + " کالا" + (m[3] ? " در محل " + m[3] : "");
    }],
    [new RegExp("^Inventory list now shows " + N + " rows per page$"), function (m) { return "فهرست موجودی اکنون " + m[1] + " ردیف در هر صفحه نشان می‌دهد"; }],
    [new RegExp("^Exported " + N + " items to CSV$"), function (m) { return m[1] + " کالا در فایل CSV ذخیره شد"; }],
    [/^(.+) was deleted$/, function (m) { return m[1] + " حذف شد"; }],
    [/^(.+) was updated$/, function (m) { return m[1] + " به‌روزرسانی شد"; }],
    [/^(.+) was added to inventory$/, function (m) { return m[1] + " به موجودی اضافه شد"; }],
    [/^(\d+) local changes? (?:is|are) saved in this browser\.$/, function (m) { return m[1] + " تغییر محلی در این مرورگر ذخیره شده است."; }],
    [/^Too many attempts\. Try again in (\d+) seconds\.$/, function (m) { return "تلاش‌های زیاد. " + m[1] + " ثانیه‌ی دیگر دوباره امتحان کنید."; }]
  ];

  // ---------- Translation ----------
  var LATIN = /[A-Za-z]/;
  var DIGITS = "۰۱۲۳۴۵۶۷۸۹";
  function faDigits(s) {
    return s.replace(/(\d),(?=\d)/g, "$1٬").replace(/(\d)\.(?=\d)/g, "$1٫").replace(/\d/g, function (d) { return DIGITS[d]; }).replace(/%/g, "٪");
  }

  function translateCore(core) {
    if (Object.prototype.hasOwnProperty.call(DICT, core)) return DICT[core];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = PATTERNS[i][0].exec(core);
      if (m) return PATTERNS[i][1](m);
    }
    if (core.indexOf(" · ") !== -1) {
      return core.split(" · ").map(function (part) { return translateCore(part); }).join(" · ");
    }
    return core;
  }

  function T(text) {
    if (!isFa || typeof text !== "string") return text;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
    if (!m || !m[2]) return text;
    var out = translateCore(m[2]);
    if (!LATIN.test(out)) out = faDigits(out);
    return m[1] + out + m[3];
  }

  if (!isFa) {
    window.I18n = { lang: lang, isFa: false, t: function (s) { return s; }, locale: function () { return undefined; } };
  } else {
    window.I18n = { lang: lang, isFa: true, t: T, locale: function () { return "fa-IR"; } };
  }

  // ---------- Language button ----------
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("langBtn");
    if (!btn) return;
    btn.textContent = isFa ? "EN" : "فارسی";
    btn.setAttribute("aria-label", isFa ? "Switch to English" : "تغییر زبان به فارسی");
    btn.setAttribute("title", isFa ? "English" : "فارسی");
    btn.addEventListener("click", function () {
      try { localStorage.setItem(KEY, isFa ? "en" : "fa"); } catch (e) {}
      location.reload();
    });
  });

  if (!isFa) return;

  // ---------- DOM observer: translate text and attributes as they appear ----------
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };

  function fixText(node) {
    var parent = node.parentNode;
    if (!parent || SKIP[parent.nodeName]) return;
    var value = node.nodeValue;
    if (!value || !/\S/.test(value)) return;
    var out = T(value);
    if (out !== value) node.nodeValue = out;
  }

  function fixAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      if (v) {
        var out = T(v);
        if (out !== v) el.setAttribute(ATTRS[i], out);
      }
    }
  }

  function walk(node) {
    if (node.nodeType === 3) { fixText(node); return; }
    if (node.nodeType !== 1 || SKIP[node.nodeName]) return;
    fixAttrs(node);
    for (var c = node.firstChild; c; c = c.nextSibling) walk(c);
  }

  function fixTitle() {
    var out = T(document.title);
    if (out !== document.title) document.title = out;
  }

  var observer = new MutationObserver(function (records) {
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === "childList") {
        for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
      } else if (r.type === "characterData") {
        fixText(r.target);
      } else if (r.type === "attributes") {
        fixAttrs(r.target);
      }
    }
  });
  observer.observe(document, {
    childList: true, subtree: true, characterData: true,
    attributes: true, attributeFilter: ATTRS
  });

  document.addEventListener("DOMContentLoaded", function () {
    walk(document.body);
    fixTitle();
  });
})();
