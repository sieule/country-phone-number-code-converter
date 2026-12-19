/* =========================================================
 * country-phone-number-code-converter - i18n (vi/en/ja)
 * Từ điển mặc định được nhúng trực tiếp (không cần lang.json)
 * ========================================================= */

/* ---------- TỪ ĐIỂN MẶC ĐỊNH (thay cho lang.json) ---------- */
const DEFAULT_TRANSLATIONS = {
  vi: {
    page_title: "Chuyển đổi mã điện thoại các quốc gia",
    heading: "Chuyển đổi mã điện thoại các quốc gia",
    lang_label: "Ngôn ngữ",
    button_home: "Về trang chủ",
    label_country: "Tên quốc gia/ lãnh thổ:",
    placeholder_country: "Tên quốc gia/ lãnh thổ",
    label_code: "Các chữ số đầu số điện thoại:",
    placeholder_code: "Thử +wxyz > +wxy > +wx > +w đến khi thấy kết quả",
    hint_input: "* Nhập 4 chữ số đầu của số điện thoại rồi xóa từng chữ số bên phải đến khi hiển thị kết quả. Lưu ý: nếu số điện thoại bắt đầu bằng '00' thì thay bằng '+'.",
    error_load: "Không thể tải dữ liệu. Vui lòng kiểm tra file data.json.",
    countries: {
      "Vietnam": "Việt Nam",
      "Taiwan (Đài Loan)": "Đài Loan"
    }
  },
  en: {
    page_title: "Country Phone Code Converter",
    heading: "Country Phone Code Converter",
    lang_label: "Language",
    button_home: "Back to Home",
    label_country: "Country / territory:",
    placeholder_country: "Country / territory",
    label_code: "Phone number leading digits:",
    placeholder_code: "Try +wxyz > +wxy > +wx > +w until a result appears",
    hint_input: "* Enter the first 4 digits of the phone number, then delete the rightmost digits one by one until a result appears. Note: if the phone number starts with '00', replace it with '+'.",
    error_load: "Failed to load data. Please check data.json.",
    countries: {
      "Australia (Úc)": "Australia",
      "Austria (Áo)": "Austria",
      "Bỉ": "Belgium",
      "Cambodia (Campuchia)": "Cambodia",
      "China (Trung Quốc)": "China",
      "Czech Republic (Séc)": "Czech Republic",
      "Denmark (Đan Mạch)": "Denmark",
      "Egypt (Ai Cập)": "Egypt",
      "Finland (Phần Lan)": "Finland",
      "France (Pháp)": "France",
      "Germany (Đức)": "Germany",
      "Greece (Hy Lạp)": "Greece",
      "India (Ấn Độ)": "India",
      "Japan (Nhật Bản)": "Japan",
      "North Korea (Triều Tiên)": "North Korea",
      "South Korea (Hàn Quốc)": "South Korea",
      "Laos (Lào)": "Laos",
      "Poland (Ba Lan)": "Poland",
      "Portugal (Bồ Đào Nha)": "Portugal",
      "Russia (Nga)": "Russia",
      "Saudi Arabia (Ả Rập Xê Út)": "Saudi Arabia",
      "South Africa (Nam Phi)": "South Africa",
      "Spain (Tây Ban Nha)": "Spain",
      "Sweden (Thụy Điển)": "Sweden",
      "Switzerland (Thụy Sĩ)": "Switzerland",
      "Taiwan (Đài Loan)": "Taiwan",
      "Thái Lan": "Thailand",
      "Turkey (Thổ Nhĩ Kì)": "Turkey",
      "United Arab Emirates (UAE)": "United Arab Emirates",
      "United Kingdom (Vương Quốc Anh)": "United Kingdom",
      "United States (Mỹ)/ Canada": "United States / Canada"
    }
  },
  ja: {
    page_title: "国別電話番号コード変換",
    heading: "国別電話番号コード変換",
    lang_label: "言語",
    button_home: "ホームに戻る",
    label_country: "国 / 地域:",
    placeholder_country: "国 / 地域",
    label_code: "電話番号の先頭数字:",
    placeholder_code: "+wxyz > +wxy > +wx > +w と試して結果を探します",
    hint_input: "* 電話番号の先頭4桁を入力し、結果が表示されるまで右側の数字を1桁ずつ削除します。注意: 電話番号が '00' で始まる場合は '+' に置き換えてください。",
    error_load: "データの読み込みに失敗しました。data.json を確認してください。",
    countries: {
      "Afghanistan": "アフガニスタン",
      "Albania": "アルバニア",
      "Algeria": "アルジェリア",
      "American Samoa": "アメリカンサモア",
      "Andorra": "アンドラ",
      "Angola": "アンゴラ",
      "Anguilla": "アンギラ",
      "Antigua & Barbuda": "アンティグア・バーブーダ",
      "Argentina": "アルゼンチン",
      "Armenia": "アルメニア",
      "Aruba": "アルバ",
      "Australia (Úc)": "オーストラリア",
      "Austria (Áo)": "オーストリア",
      "Azerbaijan": "アゼルバイジャン",
      "Bahamas": "バハマ",
      "Bahrain": "バーレーン",
      "Bangladesh": "バングラデシュ",
      "Barbados": "バルバドス",
      "Belarus": "ベラルーシ",
      "Bỉ": "ベルギー",
      "Belize": "ベリーズ",
      "Benin": "ベナン",
      "Bermuda": "バミューダ",
      "Bhutan": "ブータン",
      "Bolivia": "ボリビア",
      "Bosnia & Herzegovina": "ボスニア・ヘルツェゴビナ",
      "Botswana": "ボツワナ",
      "Brazil": "ブラジル",
      "Brunei Darussalam": "ブルネイ",
      "Bulgaria": "ブルガリア",
      "Burkina Faso": "ブルキナファソ",
      "Burundi": "ブルンジ",
      "Cambodia (Campuchia)": "カンボジア",
      "Cameroon": "カメルーン",
      "Cape Verde": "カーボベルデ",
      "Cayman Islands": "ケイマン諸島",
      "Central African Republic": "中央アフリカ共和国",
      "Chad": "チャド",
      "Chagos Archipelago": "チャゴス諸島",
      "Chile": "チリ",
      "China (Trung Quốc)": "中国",
      "Colombia": "コロンビア",
      "Comoros": "コモロ",
      "Congo": "コンゴ",
      "Congo, Dem. Rep. of": "コンゴ民主共和国",
      "Cook Islands": "クック諸島",
      "Costa Rica": "コスタリカ",
      "Côte d’lvoire": "コートジボワール",
      "Croatia": "クロアチア",
      "Cuba": "キューバ",
      "Dominican Republic": "ドミニカ共和国",
      "Czech Republic (Séc)": "チェコ",
      "Denmark (Đan Mạch)": "デンマーク",
      "Djibouti": "ジブチ",
      "Dominica": "ドミニカ国",
      "Cyprus": "キプロス",
      "Ecuador": "エクアドル",
      "Egypt (Ai Cập)": "エジプト",
      "El Salvador": "エルサルバドル",
      "Equatorial Guinea": "赤道ギニア",
      "Estonia": "エストニア",
      "Ethiopia": "エチオピア",
      "Faeroe Islands": "フェロー諸島",
      "Falkland Islands": "フォークランド諸島",
      "Fiji": "フィジー",
      "Finland (Phần Lan)": "フィンランド",
      "France (Pháp)": "フランス",
      "French Antilles": "フランス領アンティル",
      "French Guiana": "フランス領ギアナ",
      "French Polynesia††": "フランス領ポリネシア",
      "Gabon": "ガボン",
      "Gambia": "ガンビア",
      "Georgia": "ジョージア",
      "Germany (Đức)": "ドイツ",
      "Ghana": "ガーナ",
      "Gibraltar": "ジブラルタル",
      "Greece (Hy Lạp)": "ギリシャ",
      "Greenland": "グリーンランド",
      "Grenada": "グレナダ",
      "Guadeloupe": "グアドループ",
      "Guam": "グアム",
      "Guatemala": "グアテマラ",
      "Guinea": "ギニア",
      "Guinea-Bissau": "ギニアビサウ",
      "Guyana": "ガイアナ",
      "Haiti": "ハイチ",
      "Honduras": "ホンジュラス",
      "Hong Kong": "香港",
      "Hungary": "ハンガリー",
      "Iceland": "アイスランド",
      "India (Ấn Độ)": "インド",
      "Indonesia": "インドネシア",
      "Iran": "イラン",
      "Iraq": "イラク",
      "Ireland": "アイルランド",
      "Israel": "イスラエル",
      "Italy": "イタリア",
      "Ivory Coast": "コートジボワール",
      "Jamaica": "ジャマイカ",
      "Japan (Nhật Bản)": "日本",
      "Jordan": "ヨルダン",
      "Kazakhstan": "カザフスタン",
      "Kenya": "ケニア",
      "North Korea (Triều Tiên)": "北朝鮮",
      "South Korea (Hàn Quốc)": "韓国",
      "Kuwait": "クウェート",
      "Kyrgyzstan": "キルギス",
      "Laos (Lào)": "ラオス",
      "Latvia": "ラトビア",
      "Lebanon": "レバノン",
      "Lesotho": "レソト",
      "Liberia": "リベリア",
      "Libya": "リビア",
      "Liechtenstein": "リヒテンシュタイン",
      "Lithuania": "リトアニア",
      "Luxembourg": "ルクセンブルク",
      "Macau": "マカオ",
      "Macedonia": "マケドニア",
      "Madagascar": "マダガスカル",
      "Malawi": "マラウイ",
      "Malaysia": "マレーシア",
      "Maldives": "モルディブ",
      "Mali": "マリ",
      "Malta": "マルタ",
      "Marshall Islands": "マーシャル諸島",
      "Martinique": "マルティニーク",
      "Mauritania": "モーリタニア",
      "Mauritius": "モーリシャス",
      "Mexico": "メキシコ",
      "Midway Islands": "ミッドウェー諸島",
      "Moldova": "モルドバ",
      "Monaco": "モナコ",
      "Mongolia": "モンゴル",
      "Montenegro & Serbia": "モンテネグロ・セルビア",
      "Montserrat": "モントセラト",
      "Morocco": "モロッコ",
      "Mozambique": "モザンビーク",
      "Myanmar (Burma)": "ミャンマー",
      "Namibia": "ナミビア",
      "Nepal": "ネパール",
      "Netherlands": "オランダ",
      "Netherlands Antilles": "オランダ領アンティル",
      "New Caledonia": "ニューカレドニア",
      "New Zealand": "ニュージーランド",
      "Nicaragua": "ニカラグア",
      "Niger Republic": "ニジェール",
      "Nigeria": "ナイジェリア",
      "Northern Mariana Isl.": "北マリアナ諸島",
      "Norway": "ノルウェー",
      "Oman": "オマーン",
      "Pakistan": "パキスタン",
      "Palau": "パラオ",
      "Panama": "パナマ",
      "Papua New Guinea": "パプアニューギニア",
      "Paraguay": "パラグアイ",
      "Peru": "ペルー",
      "Philippines": "フィリピン",
      "Poland (Ba Lan)": "ポーランド",
      "Portugal (Bồ Đào Nha)": "ポルトガル",
      "Puerto Rico": "プエルトリコ",
      "Qatar": "カタール",
      "Reunion Island": "レユニオン島",
      "Romania": "ルーマニア",
      "Russia (Nga)": "ロシア",
      "Rwanda": "ルワンダ",
      "San Marino": "サンマリノ",
      "São Tomé and Príncipe": "サントメ・プリンシペ",
      "Saudi Arabia (Ả Rập Xê Út)": "サウジアラビア",
      "Senegal": "セネガル",
      "Seychelles": "セーシェル",
      "Sierra Leone": "シエラレオネ",
      "Singapore": "シンガポール",
      "Slovak Republic": "スロバキア",
      "Slovenia": "スロベニア",
      "Solomon Islands": "ソロモン諸島",
      "Somalia": "ソマリア",
      "South Africa (Nam Phi)": "南アフリカ",
      "Spain (Tây Ban Nha)": "スペイン",
      "Sri Lanka": "スリランカ",
      "St. Kitts & Nevis": "セントクリストファー・ネイビス",
      "St. Lucia": "セントルシア",
      "St. Vincents & Grenadines": "セントビンセント・グレナディーン",
      "Sudan": "スーダン",
      "Suriname": "スリナム",
      "Swaziland": "エスワティニ",
      "Sweden (Thụy Điển)": "スウェーデン",
      "Switzerland (Thụy Sĩ)": "スイス",
      "Syria": "シリア",
      "Taiwan (Đài Loan)": "台湾",
      "Tajikistan": "タジキスタン",
      "Tanzania": "タンザニア",
      "Thái Lan": "タイ",
      "Togo": "トーゴ",
      "Tonga": "トンガ",
      "Trinidad & Tobago": "トリニダード・トバゴ",
      "Tunisia": "チュニジア",
      "Turkey (Thổ Nhĩ Kì)": "トルコ",
      "Turkmenistan": "トルクメニスタン",
      "Turks & Caicos Islands": "タークス・カイコス諸島",
      "Tuvalu": "ツバル",
      "Uganda": "ウガンダ",
      "Ukraine": "ウクライナ",
      "United Arab Emirates (UAE)": "アラブ首長国連邦",
      "United Kingdom (Vương Quốc Anh)": "イギリス",
      "United States (Mỹ)/ Canada": "アメリカ / カナダ",
      "Uruguay": "ウルグアイ",
      "Uzbekistan": "ウズベキスタン",
      "Vanuatu": "バヌアツ",
      "Venezuela": "ベネズエラ",
      "Vietnam": "ベトナム",
      "British Virgin Islands": "イギリス領バージン諸島",
      "U.S. Virgin Islands": "アメリカ領バージン諸島",
      "Western Samoa": "西サモア",
      "Yemen": "イエメン",
      "Yugoslavia": "ユーゴスラビア",
      "Zaire": "ザイール",
      "Zambia": "ザンビア",
      "Zimbabwe": "ジンバブエ"
    }
  }
};

/* ---------- STATE ---------- */
let rawData = [];
let translations = {};
let currentLang = localStorage.getItem('lang') || 'vi';

/* ====================== i18n ====================== */

function t(key) {
    if (!translations[currentLang]) return key;
    const val = translations[currentLang][key];
    return val != null ? val : key;
}

/* Tên quốc gia hiển thị theo ngôn ngữ hiện tại
 * (key = đúng chuỗi "Country" trong data.json) */
function getCountryName(countryKey) {
    const map = (translations[currentLang] && translations[currentLang].countries) || {};
    return map[countryKey] || countryKey;
}

function loadLang() {
    translations = JSON.parse(JSON.stringify(DEFAULT_TRANSLATIONS));
    if (!translations[currentLang]) currentLang = 'vi';
}

function applyLanguage(lang) {
    if (!translations[lang]) lang = 'vi';
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    document.title = t('page_title');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;

    refreshOptions();
}

/* Cập nhật textContent của options (giữ nguyên value = Country gốc) */
function refreshOptions() {
    const countrySelect = document.getElementById('country');
    if (!countrySelect) return;
    const currentValue = countrySelect.value;

    Array.from(countrySelect.options).forEach(opt => {
        if (opt.value === '') return; // placeholder đã xử lý qua data-i18n
        const item = rawData.find(d => d.Country === opt.value);
        if (item) opt.textContent = getCountryName(item.Country);
    });

    countrySelect.value = currentValue;
}

/* ====================== DATA + LOGIC ====================== */

async function loadData() {
    const countrySelect = document.getElementById('country');
    const phoneCodeInput = document.getElementById('phoneCode');

    try {
        const response = await fetch("data.json");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        rawData = await response.json();
    } catch (error) {
        console.error("Error loading data.json:", error);
        alert(t('error_load'));
        return;
    }

    // Đổ options (value = Country gốc; text = bản dịch theo lang hiện tại)
    rawData.forEach(item => {
        const opt = document.createElement("option");
        opt.value = item.Country;
        opt.textContent = getCountryName(item.Country);
        countrySelect.appendChild(opt);
    });

    // Chọn 1 quốc gia → hiện mã
    countrySelect.addEventListener("change", () => {
        const selectedCountry = countrySelect.value;
        const countryData = rawData.find(item => item.Country === selectedCountry);

        if (countryData) {
            phoneCodeInput.value = Array.isArray(countryData.Phonenumbercode)
                ? countryData.Phonenumbercode.join("; ")
                : countryData.Phonenumbercode;
        } else {
            phoneCodeInput.value = "";
        }
    });

    // Nhập mã → tự chọn quốc gia (khớp chính xác, chấp nhận có/không có '+')
    phoneCodeInput.addEventListener("input", () => {
        const raw = phoneCodeInput.value.trim();
        if (!raw) { countrySelect.value = ""; return; }

        const normalized = raw.startsWith('+') ? raw : (raw.startsWith('00') ? '+' + raw.slice(2) : '+' + raw);

        const countryData = rawData.find(item => {
            const codes = Array.isArray(item.Phonenumbercode)
                ? item.Phonenumbercode
                : [item.Phonenumbercode];
            return codes.includes(raw) || codes.includes(normalized);
        });

        countrySelect.value = countryData ? countryData.Country : "";
    });
}

/* ====================== INIT ====================== */

async function init() {
    loadLang(); // đồng bộ

    document.getElementById('langSelect')
        .addEventListener('change', e => applyLanguage(e.target.value));

    applyLanguage(currentLang);
    await loadData();
}

init();