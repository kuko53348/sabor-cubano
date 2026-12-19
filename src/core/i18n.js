// core/i18n.js
// One dictionary per language; t() reads the current one. The navigation
// labels are translated with t(): changing the language in Ajustes re-renders
// the shell in place (the read inside the app render pass is structural), so
// no page reload is needed and deep routes keep working on any host.
import { useState, Storage } from 'flet-box';

const MESSAGES = {
    en: { home: 'Home', about: 'About', settings: 'Settings', profile: 'Profile', hello: 'Hello', recipes: 'Recipes', favorites: 'Favorites', menu: 'Menu', tagline: 'Cuban cooking, recipe by recipe', version: 'Version' },
    es: { home: 'Inicio', about: 'Acerca de', settings: 'Ajustes', profile: 'Perfil', hello: 'Hola', recipes: 'Recetas', favorites: 'Favoritos', menu: 'Menú', tagline: 'Cocina cubana, receta a receta', version: 'Versión' },
    pt: { home: 'Início', about: 'Sobre', settings: 'Configurações', profile: 'Perfil', hello: 'Olá', recipes: 'Receitas', favorites: 'Favoritos', menu: 'Menu', tagline: 'Cozinha cubana, receita a receita', version: 'Versão' },
    fr: { home: 'Accueil', about: 'À propos', settings: 'Paramètres', profile: 'Profil', hello: 'Bonjour', recipes: 'Recettes', favorites: 'Favoris', menu: 'Menu', tagline: 'Cuisine cubaine, recette après recette', version: 'Version' },
    de: { home: 'Startseite', about: 'Über', settings: 'Einstellungen', profile: 'Profil', hello: 'Hallo', recipes: 'Rezepte', favorites: 'Favoriten', menu: 'Menü', tagline: 'Kubanische Küche, Rezept für Rezept', version: 'Version' },
    it: { home: 'Home', about: 'Informazioni', settings: 'Impostazioni', profile: 'Profilo', hello: 'Ciao', recipes: 'Ricette', favorites: 'Preferiti', menu: 'Menu', tagline: 'Cucina cubana, ricetta per ricetta', version: 'Versione' },
    ru: { home: 'Главная', about: 'О приложении', settings: 'Настройки', profile: 'Профиль', hello: 'Привет', recipes: 'Рецепты', favorites: 'Избранное', menu: 'Меню', tagline: 'Кубинская кухня, рецепт за рецептом', version: 'Версия' },
    uk: { home: 'Головна', about: 'Про застосунок', settings: 'Налаштування', profile: 'Профіль', hello: 'Привіт', recipes: 'Рецепти', favorites: 'Обране', menu: 'Меню', tagline: 'Кубинська кухня, рецепт за рецептом', version: 'Версія' },
    zh: { home: '首页', about: '关于', settings: '设置', profile: '个人资料', hello: '你好', recipes: '食谱', favorites: '收藏', menu: '菜单', tagline: '古巴美食，一道一道来', version: '版本' },
    ja: { home: 'ホーム', about: '概要', settings: '設定', profile: 'プロフィール', hello: 'こんにちは', recipes: 'レシピ', favorites: 'お気に入り', menu: 'メニュー', tagline: 'キューバ料理をレシピごとに', version: 'バージョン' },
    ko: { home: '홈', about: '정보', settings: '설정', profile: '프로필', hello: '안녕하세요', recipes: '레시피', favorites: '즐겨찾기', menu: '메뉴', tagline: '쿠바 요리, 레시피 하나씩', version: '버전' },
    ar: { home: 'الرئيسية', about: 'حول', settings: 'الإعدادات', profile: 'الملف الشخصي', hello: 'مرحبًا', recipes: 'وصفات', favorites: 'المفضلة', menu: 'القائمة', tagline: 'المطبخ الكوبي، وصفة بعد وصفة', version: 'الإصدار' },
    hi: { home: 'होम', about: 'परिचय', settings: 'सेटिंग्स', profile: 'प्रोफ़ाइल', hello: 'नमस्ते', recipes: 'रेसिपी', favorites: 'पसंदीदा', menu: 'मेनू', tagline: 'क्यूबाई खाना, एक-एक रेसिपी', version: 'संस्करण' },
    tr: { home: 'Ana sayfa', about: 'Hakkında', settings: 'Ayarlar', profile: 'Profil', hello: 'Merhaba', recipes: 'Tarifler', favorites: 'Favoriler', menu: 'Menü', tagline: 'Küba mutfağı, tarif tarif', version: 'Sürüm' },
    pl: { home: 'Główna', about: 'O aplikacji', settings: 'Ustawienia', profile: 'Profil', hello: 'Cześć', recipes: 'Przepisy', favorites: 'Ulubione', menu: 'Menu', tagline: 'Kuchnia kubańska, przepis po przepisie', version: 'Wersja' },
    nl: { home: 'Home', about: 'Over', settings: 'Instellingen', profile: 'Profiel', hello: 'Hallo', recipes: 'Recepten', favorites: 'Favorieten', menu: 'Menu', tagline: 'Cubaanse keuken, recept voor recept', version: 'Versie' },
    id: { home: 'Beranda', about: 'Tentang', settings: 'Pengaturan', profile: 'Profil', hello: 'Halo', recipes: 'Resep', favorites: 'Favorit', menu: 'Menu', tagline: 'Masakan Kuba, resep demi resep', version: 'Versi' },
    vi: { home: 'Trang chủ', about: 'Giới thiệu', settings: 'Cài đặt', profile: 'Hồ sơ', hello: 'Xin chào', recipes: 'Công thức', favorites: 'Yêu thích', menu: 'Menu', tagline: 'Ẩm thực Cuba, từng công thức một', version: 'Phiên bản' },
    th: { home: 'หน้าแรก', about: 'เกี่ยวกับ', settings: 'การตั้งค่า', profile: 'โปรไฟล์', hello: 'สวัสดี', recipes: 'สูตรอาหาร', favorites: 'รายการโปรด', menu: 'เมนู', tagline: 'อาหารคิวบา ทีละสูตร', version: 'เวอร์ชัน' },
    he: { home: 'בית', about: 'אודות', settings: 'הגדרות', profile: 'פרופיל', hello: 'שלום', recipes: 'מתכונים', favorites: 'מועדפים', menu: 'תפריט', tagline: 'מטבח קובני, מתכון אחר מתכון', version: 'גרסה' },
    fa: { home: 'خانه', about: 'درباره', settings: 'تنظیمات', profile: 'نمایه', hello: 'سلام', recipes: 'دستور پخت', favorites: 'علاقه‌مندی‌ها', menu: 'منو', tagline: 'آشپزی کوبایی، دستور به دستور', version: 'نسخه' },
    ro: { home: 'Acasă', about: 'Despre', settings: 'Setări', profile: 'Profil', hello: 'Salut', recipes: 'Rețete', favorites: 'Favorite', menu: 'Meniu', tagline: 'Bucătărie cubaneză, rețetă cu rețetă', version: 'Versiunea' },
    el: { home: 'Αρχική', about: 'Σχετικά', settings: 'Ρυθμίσεις', profile: 'Προφίλ', hello: 'Γεια σου', recipes: 'Συνταγές', favorites: 'Αγαπημένα', menu: 'Μενού', tagline: 'Κουβανική κουζίνα, συνταγή προς συνταγή', version: 'Έκδοση' },
    sv: { home: 'Hem', about: 'Om', settings: 'Inställningar', profile: 'Profil', hello: 'Hej', recipes: 'Recept', favorites: 'Favoriter', menu: 'Meny', tagline: 'Kubansk matlagning, recept för recept', version: 'Version' },
    fil: { home: 'Home', about: 'Tungkol', settings: 'Mga Setting', profile: 'Profile', hello: 'Kumusta', recipes: 'Mga Recipe', favorites: 'Paborito', menu: 'Menu', tagline: 'Pagluluto ng Cuba, recipe per recipe', version: 'Bersyon' }
};

export const LANGUAGES = [
    { id: 'es', label: 'Español' },
    { id: 'en', label: 'English' },
    { id: 'pt', label: 'Português' },
    { id: 'fr', label: 'Français' },
    { id: 'de', label: 'Deutsch' },
    { id: 'it', label: 'Italiano' },
    { id: 'ru', label: 'Русский' },
    { id: 'uk', label: 'Українська' },
    { id: 'zh', label: '中文' },
    { id: 'ja', label: '日本語' },
    { id: 'ko', label: '한국어' },
    { id: 'ar', label: 'العربية' },
    { id: 'hi', label: 'हिन्दी' },
    { id: 'tr', label: 'Türkçe' },
    { id: 'pl', label: 'Polski' },
    { id: 'nl', label: 'Nederlands' },
    { id: 'id', label: 'Indonesia' },
    { id: 'vi', label: 'Tiếng Việt' },
    { id: 'th', label: 'ไทย' },
    { id: 'he', label: 'עברית' },
    { id: 'fa', label: 'فارسی' },
    { id: 'ro', label: 'Română' },
    { id: 'el', label: 'Ελληνικά' },
    { id: 'sv', label: 'Svenska' },
    { id: 'fil', label: 'Filipino' }
];

// The app is Cuban: Spanish opens it, until the reader picks another language.
const [language, setLanguage] = useState('sabor-language', Storage.getData('language') || 'es');

export const currentLanguage = () => language;

export const changeLanguage = (id) => {
    Storage.saveData('language', id);
    setLanguage(id);
};

export const t = (key) => MESSAGES[language.valueOf()]?.[key] ?? MESSAGES.es[key] ?? key;
