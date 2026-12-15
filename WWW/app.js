const API_BASE = 'https://a7gezly.com/api/app';

const I18N = {
  ar: {
    dir: 'rtl', appName: 'احجزلي', appSub: 'حجوزات سريعة في ثوانٍ',
    navHome: 'الرئيسية', navDeals: 'العروض', navBookings: 'حجوزاتي', navSaved: 'المحفوظة', navSettings: 'الإعدادات',
    searchPlaceholder: 'ابحث عن صالون، عيادة، مطعم، ملعب...',
    allCategories: 'الكل', allCities: 'كل المدن',
    sortRating: 'الأعلى تقييماً', sortReviews: 'الأكثر تفاعلاً', sortPrice: 'الأقل سعراً',
    bookNow: 'احجز', details: 'التفاصيل', save: 'حفظ', saved: 'محفوظ', compare: 'مقارنة',
    noResults: 'لا توجد نتائج مطابقة حالياً', loading: 'جاري التحميل...',
    dealsTitle: 'عروض فلاش السريعة', noDeals: 'لا توجد عروض متاحة حالياً', off: 'خصم', egp: 'ج.م', min: 'دقيقة',
    trackTitle: 'تتبع حجزك', refLabel: 'رقم المرجع', phoneLabel: 'رقم الهاتف', trackBtn: 'تحقق من الحجز',
    trackNotFound: 'لم يتم العثور على حجز بهذه البيانات',
    myBookingsTitle: 'سجل حجوزاتي', noBookings: 'لم تقم بأي حجوزات من التطبيق بعد',
    savedTitle: 'الأماكن المحفوظة', noSaved: 'لا توجد أماكن محفوظة بعد',
    recentTitle: 'شاهدتها مؤخراً', compareTitle: 'مقارنة الأماكن',
    branch: 'الفرع', service: 'الخدمة', staff: 'الموظف / المختص', anyStaff: 'أي مختص متاح',
    date: 'التاريخ', timeSlot: 'الموعد المتاح', noSlots: 'لا توجد مواعيد متاحة في هذا اليوم',
    joinWaitlist: 'انضم لقائمة الانتظار لهذا اليوم', waitlistSuccess: 'تم تسجيلك في قائمة الانتظار بنجاح!',
    yourName: 'الاسم الكامل', yourPhone: 'رقم الهاتف', promoCode: 'كود خصم (اختياري)',
    groupSize: 'عدد الأفراد', notes: 'ملاحظات (اختياري)',
    quietMode: 'جلسة هادئة (بدون حديث)', urgentMode: 'طلب عاجل',
    confirmBooking: 'تأكيد الحجز الآن', bookingSuccess: 'تم تأكيد حجزك بنجاح!',
    bookingFailed: 'تعذر إتمام الحجز، تأكد من البيانات', fillRequired: 'يرجى إكمال الاسم والهاتف واختيار موعد',
    status_pending: 'قيد الانتظار', status_confirmed: 'مؤكد', status_completed: 'مكتمل', status_cancelled: 'ملغي',
    branchesTab: 'الفروع', servicesTab: 'الخدمات', packagesTab: 'الباقات', reviewsTab: 'التقييمات',
    noReviews: 'لا توجد تقييمات بعد', noPackages: 'لا توجد باقات حالياً', sessions: 'جلسات',
    settingsTitle: 'إعدادات التطبيق', language: 'اللغة', themeMode: 'المظهر', lightMode: 'نهاري', darkMode: 'ليلي',
    colorStyle: 'ستايل الألوان', fontSize: 'حجم الخط', fontFamily: 'نوع الخط',
    szSmall: 'صغير', szNormal: 'متوسط', szLarge: 'كبير', szXl: 'كبير جداً',
    fSystem: 'افتراضي', fRounded: 'عصري', fSerif: 'كلاسيكي', fMono: 'أحادي',
    density: 'كثافة الكروت', dComfy: 'مريح', dCompact: 'مضغوط',
    animations: 'الحركات والأنيميشن', animOn: 'مفعل', animOff: 'معطل',
    clearCache: 'تحديث البيانات ومسح الكاش', resetAll: 'إعادة ضبط الإعدادات',
    refreshed: 'تم تحديث البيانات', offlineMsg: 'تعذر الاتصال، يتم عرض آخر بيانات محفوظة',
    attrName: 'المكان', attrCity: 'المدينة', attrRating: 'التقييم', attrServices: 'الخدمات', attrPrice: 'يبدأ من'
  },
  en: {
    dir: 'ltr', appName: 'E7gezly', appSub: 'Fast bookings in seconds',
    navHome: 'Home', navDeals: 'Deals', navBookings: 'Bookings', navSaved: 'Saved', navSettings: 'Settings',
    searchPlaceholder: 'Search salon, clinic, restaurant, pitch...',
    allCategories: 'All', allCities: 'All Cities',
    sortRating: 'Top Rated', sortReviews: 'Most Reviewed', sortPrice: 'Lowest Price',
    bookNow: 'Book', details: 'Details', save: 'Save', saved: 'Saved', compare: 'Compare',
    noResults: 'No matching places found', loading: 'Loading...',
    dealsTitle: 'Flash Deals', noDeals: 'No flash deals available right now', off: 'OFF', egp: 'EGP', min: 'min',
    trackTitle: 'Track Booking', refLabel: 'Reference Code', phoneLabel: 'Phone Number', trackBtn: 'Check Booking',
    trackNotFound: 'No booking found with these details',
    myBookingsTitle: 'My Bookings', noBookings: 'No bookings made from the app yet',
    savedTitle: 'Saved Places', noSaved: 'No saved places yet',
    recentTitle: 'Recently Viewed', compareTitle: 'Compare Places',
    branch: 'Branch', service: 'Service', staff: 'Specialist / Staff', anyStaff: 'Any Available Staff',
    date: 'Date', timeSlot: 'Available Time', noSlots: 'No slots available on this date',
    joinWaitlist: 'Join Waitlist for this day', waitlistSuccess: 'Added to waitlist successfully!',
    yourName: 'Full Name', yourPhone: 'Phone Number', promoCode: 'Promo Code (optional)',
    groupSize: 'Group Size', notes: 'Notes (optional)',
    quietMode: 'Quiet Appointment', urgentMode: 'Urgent Request',
    confirmBooking: 'Confirm Booking', bookingSuccess: 'Booking confirmed!',
    bookingFailed: 'Could not complete booking, check details', fillRequired: 'Please enter name, phone and pick a slot',
    status_pending: 'Pending', status_confirmed: 'Confirmed', status_completed: 'Completed', status_cancelled: 'Cancelled',
    branchesTab: 'Branches', servicesTab: 'Services', packagesTab: 'Packages', reviewsTab: 'Reviews',
    noReviews: 'No reviews yet', noPackages: 'No packages available', sessions: 'sessions',
    settingsTitle: 'App Settings', language: 'Language', themeMode: 'Appearance', lightMode: 'Light', darkMode: 'Dark',
    colorStyle: 'Color Style', fontSize: 'Font Size', fontFamily: 'Font Family',
    szSmall: 'Small', szNormal: 'Normal', szLarge: 'Large', szXl: 'Extra Large',
    fSystem: 'Default', fRounded: 'Modern', fSerif: 'Classic', fMono: 'Mono',
    density: 'Card Density', dComfy: 'Comfortable', dCompact: 'Compact',
    animations: 'Animations', animOn: 'Enabled', animOff: 'Disabled',
    clearCache: 'Refresh & Clear Cache', resetAll: 'Reset Settings',
    refreshed: 'Data updated', offlineMsg: 'Offline, showing cached data',
    attrName: 'Place', attrCity: 'City', attrRating: 'Rating', attrServices: 'Services', attrPrice: 'Starts From'
  }
};

const FONT_MAP = {
  system: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  rounded: '"Segoe UI Rounded", "Trebuchet MS", Tahoma, sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
  mono: '"Courier New", monospace'
};
const SIZE_MAP = { small: '13px', normal: '15px', large: '17px', xl: '19px' };
const ACCENTS = [
  { id: 'teal', hex: '#0f766e' }, { id: 'blue', hex: '#2563eb' }, { id: 'emerald', hex: '#059669' },
  { id: 'rose', hex: '#e11d48' }, { id: 'amber', hex: '#d97706' }, { id: 'violet', hex: '#7c3aed' }
];

const defaultPrefs = { lang: 'ar', theme: 'light', accent: 'teal', fontSize: 'normal', fontFamily: 'system', density: 'comfy', anim: true };
const prefs = { ...defaultPrefs, ...JSON.parse(localStorage.getItem('e7_prefs') || '{}') };

const state = {
  tab: 'home', query: '', categoryId: 'all', city: 'all', sort: 'rating', loading: true,
  categories: [], businesses: [], deals: [],
  savedSlugs: JSON.parse(localStorage.getItem('e7_saved') || '[]'),
  recentSlugs: JSON.parse(localStorage.getItem('e7_recent') || '[]'),
  compareSlugs: [],
  myBookings: JSON.parse(localStorage.getItem('e7_bookings') || '[]'),
  trackedResult: null, sheetBiz: null,
  selectedBranch: null, selectedService: null, selectedEmployee: '',
  selectedDate: new Date().toISOString().slice(0, 10), selectedSlot: ''
};

const t = (k) => (I18N[prefs.lang] || I18N.ar)[k] || k;
const bizName = (b) => prefs.lang === 'ar' ? (b.name_ar || b.name_en || '') : (b.name_en || b.name_ar || '');
const catName = (c) => prefs.lang === 'ar' ? (c.name_ar || c.name_en || '') : (c.name_en || c.name_ar || '');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

function savePrefs() { localStorage.setItem('e7_prefs', JSON.stringify(prefs)); applySettings(); }

function applySettings() {
  const r = document.documentElement;
  r.lang = prefs.lang; r.dir = t('dir');
  r.setAttribute('data-theme', prefs.theme);
  r.setAttribute('data-accent', prefs.accent);
  r.style.setProperty('--base-font', SIZE_MAP[prefs.fontSize] || '15px');
  r.style.setProperty('--font-family', FONT_MAP[prefs.fontFamily] || FONT_MAP.system);
  r.style.setProperty('--card-pad', prefs.density === 'compact' ? '10px' : '14px');
  document.body.classList.toggle('no-anim', !prefs.anim);
  document.getElementById('topTitle').textContent = t('appName');
  document.getElementById('drawerBrand').textContent = t('appName');
  document.getElementById('drawerSub').textContent = t('appSub');
  document.getElementById('lblQuickLang').textContent = t('language');
  const cmpBtn = document.getElementById('btnCompareTop');
  if (state.compareSlugs.length >= 2) {
    cmpBtn.style.display = 'inline-flex';
    cmpBtn.textContent = `${t('compare')} (${state.compareSlugs.length})`;
  } else { cmpBtn.style.display = 'none'; }
  renderDrawer(); renderBottomNav();
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
}

function toggleDrawer(open) {
  document.getElementById('drawer').classList.toggle('open', open);
  document.getElementById('drawerBackdrop').classList.toggle('open', open);
}

function renderDrawer() {
  const tabs = [
    { id: 'home', label: t('navHome'), icon: '🏠' },
    { id: 'deals', label: t('navDeals'), icon: '⚡' },
    { id: 'bookings', label: t('navBookings'), icon: '📅' },
    { id: 'saved', label: t('navSaved'), icon: '🔖' },
    { id: 'settings', label: t('navSettings'), icon: '⚙️' }
  ];
  document.getElementById('drawerLinks').innerHTML = tabs.map(x =>
    `<button class="drawer-link ${state.tab === x.id ? 'active' : ''}" data-tab="${x.id}"><span>${x.icon}</span><span>${x.label}</span></button>`
  ).join('');
  document.getElementById('drawerLangGrid').innerHTML = [
    { c: 'ar', l: 'العربية' }, { c: 'en', l: 'English' }
  ].map(x => `<button class="opt-btn ${prefs.lang===x.c?'active':''}" data-set="lang:${x.c}">${x.l}</button>`).join('');
}

function renderBottomNav() {
  const items = [
    { id: 'home', label: t('navHome'), svg: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>' },
    { id: 'deals', label: t('navDeals'), svg: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>' },
    { id: 'bookings', label: t('navBookings'), svg: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' },
    { id: 'saved', label: t('navSaved'), svg: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>' },
    { id: 'settings', label: t('navSettings'), svg: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>' }
  ];
  document.getElementById('bottomNav').innerHTML = items.map(i =>
    `<button class="nav-item ${state.tab === i.id ? 'active' : ''}" data-tab="${i.id}">
      <svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">${i.svg}</svg>
      <span>${i.label}</span>
    </button>`
  ).join('');
}

function renderBizCard(b) {
  const isSaved = state.savedSlugs.includes(b.slug);
  const isCmp = state.compareSlugs.includes(b.slug);
  const name = bizName(b);
  const cat = prefs.lang === 'ar' ? (b.category_ar || b.category_en || '') : (b.category_en || b.category_ar || '');
  const avatar = b.logo ? `<img src="${esc(b.logo)}" alt="">` : esc(name.slice(0, 2));
  return `<div class="card">
    <div class="biz-row">
      <div class="biz-avatar">${avatar}</div>
      <div class="biz-info">
        <div class="biz-name">${esc(name)}</div>
        <div class="biz-meta">
          <span>★ ${b.rating} (${b.reviews_count})</span>
          ${cat ? `<span>• ${esc(cat)}</span>` : ''}
          ${b.city ? `<span>• ${esc(b.city)}</span>` : ''}
          ${b.min_price > 0 ? `<span>• ${b.min_price} ${t('egp')}</span>` : ''}
        </div>
      </div>
    </div>
    <div class="biz-actions">
      <button class="btn btn-primary btn-sm" data-book="${esc(b.slug)}">${t('bookNow')}</button>
      <button class="btn btn-ghost btn-sm" data-profile="${esc(b.slug)}">${t('details')}</button>
      <button class="btn btn-ghost btn-sm" data-save="${esc(b.slug)}">${isSaved ? '★' : '☆'}</button>
      <button class="btn btn-ghost btn-sm" style="${isCmp?'border-color:var(--primary);color:var(--primary)':''}" data-cmp="${esc(b.slug)}">⇄</button>
    </div>
  </div>`;
}

function renderScreen() {
  const el = document.getElementById('screenContainer');
  if (prefs.anim) { el.classList.remove('screen-enter'); void el.offsetWidth; el.classList.add('screen-enter'); }

  if (state.tab === 'home') {
    const cities = [...new Set(state.businesses.map(b => b.city).filter(Boolean))];
    const q = state.query.trim().toLowerCase();
    let list = state.businesses.filter(b => {
      const catOk = state.categoryId === 'all' || String(b.category_id) === String(state.categoryId);
      const cityOk = state.city === 'all' || b.city === state.city;
      const qOk = !q || [b.name_ar, b.name_en, b.city, b.category_ar, b.category_en].some(v => (v || '').toLowerCase().includes(q));
      return catOk && cityOk && qOk;
    });
    if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (state.sort === 'reviews') list.sort((a, b) => b.reviews_count - a.reviews_count);
    else if (state.sort === 'price') list.sort((a, b) => (a.min_price || 99999) - (b.min_price || 99999));

    el.innerHTML = `
      <div class="search-box"><span>🔍</span><input id="searchInput" type="search" value="${esc(state.query)}" placeholder="${esc(t('searchPlaceholder'))}"></div>
      <div class="filters-row">
        <select id="cityFilter"><option value="all">${t('allCities')}</option>${cities.map(c => `<option value="${esc(c)}" ${state.city===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
        <select id="sortFilter">
          <option value="rating" ${state.sort==='rating'?'selected':''}>${t('sortRating')}</option>
          <option value="reviews" ${state.sort==='reviews'?'selected':''}>${t('sortReviews')}</option>
          <option value="price" ${state.sort==='price'?'selected':''}>${t('sortPrice')}</option>
        </select>
      </div>
      <div class="chips">
        <button class="chip ${state.categoryId === 'all' ? 'active' : ''}" data-cat="all">${t('allCategories')}</button>
        ${state.categories.map(c => `<button class="chip ${String(state.categoryId) === String(c.id) ? 'active' : ''}" data-cat="${c.id}">${esc(catName(c))}</button>`).join('')}
      </div>
      ${state.loading ? '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>' :
        (list.length ? list.map(renderBizCard).join('') : `<div class="empty">${t('noResults')}</div>`)}
    `;
    document.getElementById('searchInput').oninput = (e) => { state.query = e.target.value; renderScreen(); };
    document.getElementById('cityFilter').onchange = (e) => { state.city = e.target.value; renderScreen(); };
    document.getElementById('sortFilter').onchange = (e) => { state.sort = e.target.value; renderScreen(); };
  } else if (state.tab === 'deals') {
    el.innerHTML = `<h3 style="margin:0 0 12px">${t('dealsTitle')}</h3>` +
      (state.deals.length ? state.deals.map(d => {
        const bName = prefs.lang === 'ar' ? (d.business_ar || d.business_en) : (d.business_en || d.business_ar);
        const sName = prefs.lang === 'ar' ? (d.service_ar || d.service_en) : (d.service_en || d.service_ar);
        return `<div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <strong>${esc(bName)}</strong><span class="badge badge-warn">${d.discount_percent}% ${t('off')}</span>
          </div>
          <div style="font-size:0.86em;color:var(--muted);margin-bottom:10px">${esc(sName)} • ${d.price} ${t('egp')}</div>
          <button class="btn btn-primary btn-sm" style="width:100%" data-book="${esc(d.business_slug)}" data-service="${d.service_id}">${t('bookNow')}</button>
        </div>`;
      }).join('') : `<div class="empty">${t('noDeals')}</div>`);
  } else if (state.tab === 'bookings') {
    const tr = state.trackedResult;
    el.innerHTML = `
      <div class="card">
        <h3 style="margin:0 0 10px">${t('trackTitle')}</h3>
        <div class="field"><label>${t('refLabel')}</label><input id="trkRef" placeholder="E7G-..."></div>
        <div class="field"><label>${t('phoneLabel')}</label><input id="trkPhone" type="tel" placeholder="010..."></div>
        <button id="btnTrack" class="btn btn-primary" style="width:100%">${t('trackBtn')}</button>
        ${tr ? (tr.ok ? `<div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border)">
          <div style="display:flex;justify-content:space-between"><strong>${esc(tr.reference)}</strong><span class="badge">${esc(t('status_' + tr.status))}</span></div>
          <div style="font-size:0.86em;color:var(--muted);margin-top:4px">${esc(prefs.lang==='ar'?tr.business_ar:tr.business_en)} • ${esc(tr.booking_date)} ${esc(tr.start_time)}</div>
        </div>` : `<div style="margin-top:10px;color:var(--danger);font-size:0.86em">${t('trackNotFound')}</div>`) : ''}
      </div>
      <h3 style="margin:14px 0 10px">${t('myBookingsTitle')}</h3>
      ${state.myBookings.length ? state.myBookings.map(b => `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong>${esc(b.reference)}</strong><span class="badge">${esc(t('status_' + (b.status || 'pending')))}</span>
          </div>
          <div style="font-size:0.86em;color:var(--muted);margin-top:6px">${esc(prefs.lang==='ar'?b.business_ar:b.business_en)} • ${esc(b.booking_date)} ${esc(b.start_time)}</div>
        </div>
      `).join('') : `<div class="empty">${t('noBookings')}</div>`}
    `;
    document.getElementById('btnTrack').onclick = trackBooking;
  } else if (state.tab === 'saved') {
    const saved = state.businesses.filter(b => state.savedSlugs.includes(b.slug));
    const recent = state.recentSlugs.map(s => state.businesses.find(b => b.slug === s)).filter(Boolean);
    el.innerHTML = `<h3 style="margin:0 0 12px">${t('savedTitle')}</h3>` +
      (saved.length ? saved.map(renderBizCard).join('') : `<div class="empty">${t('noSaved')}</div>`) +
      (recent.length ? `<h3 style="margin:18px 0 12px">${t('recentTitle')}</h3>` + recent.map(renderBizCard).join('') : '');
  } else if (state.tab === 'settings') {
    el.innerHTML = `
      <h3 style="margin:0 0 12px">${t('settingsTitle')}</h3>
      <div class="card">
        <div class="drawer-label">${t('language')}</div>
        <div class="lang-grid">
          <button class="opt-btn ${prefs.lang==='ar'?'active':''}" data-set="lang:ar">العربية</button>
          <button class="opt-btn ${prefs.lang==='en'?'active':''}" data-set="lang:en">English</button>
        </div>
      </div>
      <div class="card">
        <div class="drawer-label">${t('themeMode')}</div>
        <div class="lang-grid">
          <button class="opt-btn ${prefs.theme==='light'?'active':''}" data-set="theme:light">☀️ ${t('lightMode')}</button>
          <button class="opt-btn ${prefs.theme==='dark'?'active':''}" data-set="theme:dark">🌙 ${t('darkMode')}</button>
        </div>
      </div>
      <div class="card">
        <div class="drawer-label">${t('colorStyle')}</div>
        <div class="swatch-grid">
          ${ACCENTS.map(a => `<button class="swatch ${prefs.accent===a.id?'active':''}" style="background:${a.hex}" data-set="accent:${a.id}"></button>`).join('')}
        </div>
      </div>
      <div class="card">
        <div class="drawer-label">${t('fontSize')}</div>
        <div class="lang-grid">
          <button class="opt-btn ${prefs.fontSize==='small'?'active':''}" data-set="fontSize:small">${t('szSmall')}</button>
          <button class="opt-btn ${prefs.fontSize==='normal'?'active':''}" data-set="fontSize:normal">${t('szNormal')}</button>
          <button class="opt-btn ${prefs.fontSize==='large'?'active':''}" data-set="fontSize:large">${t('szLarge')}</button>
          <button class="opt-btn ${prefs.fontSize==='xl'?'active':''}" data-set="fontSize:xl">${t('szXl')}</button>
        </div>
      </div>
      <div class="card">
        <div class="drawer-label">${t('fontFamily')}</div>
        <div class="lang-grid">
          <button class="opt-btn ${prefs.fontFamily==='system'?'active':''}" data-set="fontFamily:system">${t('fSystem')}</button>
          <button class="opt-btn ${prefs.fontFamily==='rounded'?'active':''}" data-set="fontFamily:rounded">${t('fRounded')}</button>
          <button class="opt-btn ${prefs.fontFamily==='serif'?'active':''}" data-set="fontFamily:serif">${t('fSerif')}</button>
          <button class="opt-btn ${prefs.fontFamily==='mono'?'active':''}" data-set="fontFamily:mono">${t('fMono')}</button>
        </div>
      </div>
      <div class="card">
        <div class="drawer-label">${t('density')}</div>
        <div class="lang-grid">
          <button class="opt-btn ${prefs.density==='comfy'?'active':''}" data-set="density:comfy">${t('dComfy')}</button>
          <button class="opt-btn ${prefs.density==='compact'?'active':''}" data-set="density:compact">${t('dCompact')}</button>
        </div>
      </div>
      <div class="card">
        <div class="drawer-label">${t('animations')}</div>
        <div class="lang-grid">
          <button class="opt-btn ${prefs.anim?'active':''}" data-set="anim:true">${t('animOn')}</button>
          <button class="opt-btn ${!prefs.anim?'active':''}" data-set="anim:false">${t('animOff')}</button>
        </div>
      </div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-primary" id="btnClearCache">${t('clearCache')}</button>
        <button class="btn btn-ghost" id="btnResetPrefs">${t('resetAll')}</button>
      </div>
    `;
    document.getElementById('btnClearCache').onclick = () => { localStorage.removeItem('e7_cache'); fetchData(true); };
    document.getElementById('btnResetPrefs').onclick = () => { Object.assign(prefs, defaultPrefs); savePrefs(); renderScreen(); };
  }
}

async function fetchData(notify = false) {
  try {
    const cached = localStorage.getItem('e7_cache');
    if (cached && state.businesses.length === 0) {
      const d = JSON.parse(cached);
      state.categories = d.categories || []; state.businesses = d.businesses || []; state.deals = d.deals || [];
      state.loading = false; renderScreen();
    }
    const res = await fetch(`${API_BASE}/data`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    state.categories = data.categories || []; state.businesses = data.businesses || []; state.deals = data.deals || [];
    localStorage.setItem('e7_cache', JSON.stringify(data));
    state.loading = false; renderScreen();
    if (notify) showToast(t('refreshed'));
  } catch (e) {
    state.loading = false; renderScreen(); showToast(t('offlineMsg'));
  }
}

function openSheet(title) {
  document.getElementById('sheetBackdrop').classList.add('open');
  document.getElementById('sheetModal').classList.add('open');
  document.getElementById('sheetTitle').textContent = title;
}
function closeSheet() {
  document.getElementById('sheetBackdrop').classList.remove('open');
  document.getElementById('sheetModal').classList.remove('open');
}

function trackRecent(slug) {
  state.recentSlugs = [slug, ...state.recentSlugs.filter(x => x !== slug)].slice(0, 8);
  localStorage.setItem('e7_recent', JSON.stringify(state.recentSlugs));
}

async function openProfile(slug) {
  trackRecent(slug);
  openSheet(t('loading'));
  document.getElementById('sheetBody').innerHTML = '<div class="skeleton"></div>';
  try {
    const res = await fetch(`${API_BASE}/business/${encodeURIComponent(slug)}`);
    const b = await res.json();
    document.getElementById('sheetTitle').textContent = bizName(b);
    const desc = prefs.lang === 'ar' ? (b.description_ar || b.description_en || '') : (b.description_en || b.description_ar || '');
    document.getElementById('sheetBody').innerHTML = `
      ${desc ? `<p style="margin:0 0 12px;font-size:0.9em;color:var(--muted)">${esc(desc)}</p>` : ''}
      <button class="btn btn-primary" style="width:100%;margin-bottom:14px" data-book="${esc(b.slug)}">${t('bookNow')}</button>
      <h4>${t('branchesTab')} (${b.branches.length})</h4>
      ${b.branches.map(br => `<div class="card"><strong>${esc(prefs.lang==='ar'?(br.name_ar||br.name_en):(br.name_en||br.name_ar))}</strong><div style="font-size:0.82em;color:var(--muted)">${esc(br.city||'')} ${esc(br.address||'')}</div></div>`).join('')}
      <h4>${t('servicesTab')} (${b.services.length})</h4>
      ${b.services.map(s => `<div class="card" style="display:flex;justify-content:space-between;align-items:center">
        <div><strong>${esc(prefs.lang==='ar'?(s.name_ar||s.name_en):(s.name_en||s.name_ar))}</strong><div style="font-size:0.8em;color:var(--muted)">${s.duration_minutes||s.duration||30} ${t('min')}</div></div>
        <button class="btn btn-primary btn-sm" data-book="${esc(b.slug)}" data-service="${s.id}">${s.price} ${t('egp')}</button>
      </div>`).join('')}
      <h4>${t('packagesTab')}</h4>
      ${b.packages?.length ? b.packages.map(p => `<div class="card"><strong>${esc(prefs.lang==='ar'?(p.name_ar||p.name_en):(p.name_en||p.name_ar))}</strong> • ${p.price} ${t('egp')}</div>`).join('') : `<div style="color:var(--muted);font-size:0.85em">${t('noPackages')}</div>`}
      <h4>${t('reviewsTab')}</h4>
      ${b.reviews?.length ? b.reviews.map(r => `<div class="card"><strong>★ ${r.rating}</strong> <span style="font-size:0.85em">${esc(r.comment||'')}</span></div>`).join('') : `<div style="color:var(--muted);font-size:0.85em">${t('noReviews')}</div>`}
    `;
  } catch (e) { closeSheet(); showToast(t('offlineMsg')); }
}

async function openBookingSheet(slug, preServiceId = null) {
  trackRecent(slug);
  openSheet(t('loading'));
  document.getElementById('sheetBody').innerHTML = '<div class="skeleton"></div>';
  try {
    const res = await fetch(`${API_BASE}/business/${encodeURIComponent(slug)}`);
    const biz = await res.json();
    state.sheetBiz = biz;
    state.selectedBranch = biz.branches[0]?.id || null;
    state.selectedService = preServiceId ? Number(preServiceId) : (biz.services[0]?.id || null);
    state.selectedEmployee = '';
    state.selectedSlot = '';
    document.getElementById('sheetTitle').textContent = bizName(biz);
    renderBookingBody(); loadSlots();
  } catch (e) { closeSheet(); showToast(t('offlineMsg')); }
}

function renderBookingBody() {
  const b = state.sheetBiz;
  const emps = (b.employees || []).filter(e => !state.selectedBranch || Number(e.branch_id) === Number(state.selectedBranch));
  document.getElementById('sheetBody').innerHTML = `
    <div class="field"><label>${t('branch')}</label>
      <select id="shBranch">${b.branches.map(br => `<option value="${br.id}" ${br.id==state.selectedBranch?'selected':''}>${esc(prefs.lang==='ar'?(br.name_ar||br.name_en):(br.name_en||br.name_ar))}</option>`).join('')}</select>
    </div>
    <div class="field"><label>${t('service')}</label>
      <select id="shService">${b.services.map(s => `<option value="${s.id}" ${s.id==state.selectedService?'selected':''}>${esc(prefs.lang==='ar'?(s.name_ar||s.name_en):(s.name_en||s.name_ar))} (${s.price} ${t('egp')})</option>`).join('')}</select>
    </div>
    ${emps.length ? `<div class="field"><label>${t('staff')}</label>
      <select id="shEmp"><option value="">${t('anyStaff')}</option>${emps.map(e => `<option value="${e.id}">${esc(e.name)}</option>`).join('')}</select>
    </div>` : ''}
    <div class="field"><label>${t('date')}</label><input id="shDate" type="date" value="${state.selectedDate}" min="${new Date().toISOString().slice(0,10)}"></div>
    <div class="field"><label>${t('timeSlot')}</label><div id="shSlots" class="slots-grid">${t('loading')}</div></div>
    <div class="field"><label>${t('yourName')}</label><input id="shName" value="${esc(localStorage.getItem('e7_uname')||'')}"></div>
    <div class="field"><label>${t('yourPhone')}</label><input id="shPhone" type="tel" value="${esc(localStorage.getItem('e7_uphone')||'')}"></div>
    <div class="filters-row">
      <div class="field"><label>${t('promoCode')}</label><input id="shPromo"></div>
      <div class="field"><label>${t('groupSize')}</label><input id="shGroup" type="number" min="1" max="20" value="1"></div>
    </div>
    <div class="field"><label>${t('notes')}</label><input id="shNotes"></div>
    <div class="toggle-row"><label style="font-size:0.86em"><input type="checkbox" id="shQuiet"> ${t('quietMode')}</label></div>
    <div class="toggle-row" style="margin-bottom:10px"><label style="font-size:0.86em"><input type="checkbox" id="shUrgent"> ${t('urgentMode')}</label></div>
    <button id="btnConfirmBook" class="btn btn-primary" style="width:100%">${t('confirmBooking')}</button>
  `;
  document.getElementById('shBranch').onchange = (e) => { state.selectedBranch = Number(e.target.value); loadSlots(); };
  document.getElementById('shService').onchange = (e) => { state.selectedService = Number(e.target.value); loadSlots(); };
  if (document.getElementById('shEmp')) document.getElementById('shEmp').onchange = (e) => { state.selectedEmployee = e.target.value; loadSlots(); };
  document.getElementById('shDate').onchange = (e) => { state.selectedDate = e.target.value; loadSlots(); };
  document.getElementById('btnConfirmBook').onclick = submitBooking;
}

async function loadSlots() {
  const box = document.getElementById('shSlots');
  if (!box || !state.selectedBranch || !state.selectedService) return;
  box.innerHTML = t('loading'); state.selectedSlot = '';
  try {
    const empQ = state.selectedEmployee ? `&employee_id=${state.selectedEmployee}` : '';
    const res = await fetch(`${API_BASE}/slots/${encodeURIComponent(state.sheetBiz.slug)}?branch_id=${state.selectedBranch}&service_id=${state.selectedService}&date=${state.selectedDate}${empQ}`);
    const data = await res.json();
    const slots = (data.slots || []).map(s => typeof s === 'string' ? s : (s.time || s.start_time || '')).filter(Boolean);
    box.innerHTML = slots.length ? slots.map(s => `<button type="button" class="slot-btn" data-slot="${esc(s)}">${esc(s)}</button>`).join('')
      : `<div style="grid-column:1/-1"><div style="color:var(--muted);font-size:0.84em;margin-bottom:6px">${t('noSlots')}</div><button type="button" id="btnWaitlist" class="btn btn-ghost btn-sm" style="width:100%">${t('joinWaitlist')}</button></div>`;
    if (document.getElementById('btnWaitlist')) document.getElementById('btnWaitlist').onclick = submitWaitlist;
  } catch (e) { box.innerHTML = t('noSlots'); }
}

async function submitWaitlist() {
  const name = document.getElementById('shName').value.trim();
  const phone = document.getElementById('shPhone').value.trim();
  if (!name || !phone) return showToast(t('fillRequired'));
  try {
    const res = await fetch(`${API_BASE}/waitlist/${encodeURIComponent(state.sheetBiz.slug)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ branch_id: state.selectedBranch, service_id: state.selectedService, preferred_date: state.selectedDate, customer_name: name, customer_phone: phone })
    });
    if (!res.ok) throw new Error();
    closeSheet(); showToast(t('waitlistSuccess'));
  } catch (e) { showToast(t('bookingFailed')); }
}

async function submitBooking() {
  const name = document.getElementById('shName').value.trim();
  const phone = document.getElementById('shPhone').value.trim();
  if (!name || !phone || !state.selectedSlot) return showToast(t('fillRequired'));
  localStorage.setItem('e7_uname', name); localStorage.setItem('e7_uphone', phone);
  try {
    const res = await fetch(`${API_BASE}/book/${encodeURIComponent(state.sheetBiz.slug)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        branch_id: state.selectedBranch, service_id: state.selectedService,
        employee_id: state.selectedEmployee || null, booking_date: state.selectedDate,
        start_time: state.selectedSlot, customer_name: name, customer_phone: phone,
        promo_code: document.getElementById('shPromo').value.trim() || null,
        group_size: Number(document.getElementById('shGroup').value) || 1,
        customer_notes: document.getElementById('shNotes').value.trim() || null,
        is_quiet_mode: document.getElementById('shQuiet').checked,
        is_urgent: document.getElementById('shUrgent').checked
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error();
    state.myBookings.unshift(data);
    localStorage.setItem('e7_bookings', JSON.stringify(state.myBookings.slice(0, 30)));
    closeSheet(); showToast(`${t('bookingSuccess')} (${data.reference})`);
    state.tab = 'bookings'; renderBottomNav(); renderDrawer(); renderScreen();
  } catch (e) { showToast(t('bookingFailed')); }
}

async function trackBooking() {
  const reference = document.getElementById('trkRef').value.trim();
  const phone = document.getElementById('trkPhone').value.trim();
  if (!reference || !phone) return showToast(t('fillRequired'));
  try {
    const res = await fetch(`${API_BASE}/track`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ reference, phone })
    });
    state.trackedResult = await res.json(); renderScreen();
  } catch (e) { state.trackedResult = { ok: false }; renderScreen(); }
}

function openCompare() {
  const items = state.compareSlugs.map(s => state.businesses.find(b => b.slug === s)).filter(Boolean);
  openSheet(t('compareTitle'));
  document.getElementById('sheetBody').innerHTML = `
    <table class="compare-table">
      <tr><th>${t('attrName')}</th>${items.map(b => `<th>${esc(bizName(b))}</th>`).join('')}</tr>
      <tr><td>${t('attrCity')}</td>${items.map(b => `<td>${esc(b.city||'-')}</td>`).join('')}</tr>
      <tr><td>${t('attrRating')}</td>${items.map(b => `<td>★ ${b.rating} (${b.reviews_count})</td>`).join('')}</tr>
      <tr><td>${t('attrServices')}</td>${items.map(b => `<td>${b.services_count}</td>`).join('')}</tr>
      <tr><td>${t('attrPrice')}</td>${items.map(b => `<td>${b.min_price} ${t('egp')}</td>`).join('')}</tr>
    </table>
  `;
}

document.addEventListener('click', (e) => {
  const tabBtn = e.target.closest('[data-tab]');
  if (tabBtn) { state.tab = tabBtn.dataset.tab; toggleDrawer(false); renderBottomNav(); renderDrawer(); renderScreen(); }
  const catBtn = e.target.closest('[data-cat]');
  if (catBtn) { state.categoryId = catBtn.dataset.cat; renderScreen(); }
  const setBtn = e.target.closest('[data-set]');
  if (setBtn) {
    const [k, v] = setBtn.dataset.set.split(':');
    prefs[k] = v === 'true' ? true : (v === 'false' ? false : v);
    savePrefs(); renderScreen();
  }
  const profBtn = e.target.closest('[data-profile]');
  if (profBtn) openProfile(profBtn.dataset.profile);
  const bookBtn = e.target.closest('[data-book]');
  if (bookBtn) openBookingSheet(bookBtn.dataset.book, bookBtn.dataset.service || null);
  const saveBtn = e.target.closest('[data-save]');
  if (saveBtn) {
    const s = saveBtn.dataset.save;
    state.savedSlugs = state.savedSlugs.includes(s) ? state.savedSlugs.filter(x => x !== s) : [...state.savedSlugs, s];
    localStorage.setItem('e7_saved', JSON.stringify(state.savedSlugs)); renderScreen();
  }
  const cmpBtn = e.target.closest('[data-cmp]');
  if (cmpBtn) {
    const s = cmpBtn.dataset.cmp;
    if (state.compareSlugs.includes(s)) state.compareSlugs = state.compareSlugs.filter(x => x !== s);
    else if (state.compareSlugs.length < 3) state.compareSlugs.push(s);
    applySettings(); renderScreen();
  }
  const slotBtn = e.target.closest('[data-slot]');
  if (slotBtn) {
    document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('active'));
    slotBtn.classList.add('active'); state.selectedSlot = slotBtn.dataset.slot;
  }
});

document.getElementById('btnMenu').onclick = () => toggleDrawer(true);
document.getElementById('drawerBackdrop').onclick = () => toggleDrawer(false);
document.getElementById('btnRefresh').onclick = () => fetchData(true);
document.getElementById('btnCompareTop').onclick = openCompare;
document.getElementById('sheetBackdrop').onclick = closeSheet;
document.getElementById('btnCloseSheet').onclick = closeSheet;

applySettings();
renderScreen();
fetchData(false);
