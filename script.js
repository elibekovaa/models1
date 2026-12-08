import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// =====================================================================
//  ТОВАРЫ (18 штук: по 6 в каждой категории)
//  shape  — какая 3D-модель рисуется кодом (см. BUILDERS ниже)
//  label  — три строки для этикетки на 3D-модели
//  colors — варианты цвета; перекрашивается материал с именем colorMaterial ('cap')
//  obj/mtl — чтобы подключить СВОЮ модель, положи файлы в models/ и впиши имена
// =====================================================================
const MODEL_PATH = 'models/';
const CATEGORY_NAMES = { face: 'Уход за лицом', makeup: 'Макияж', perfume: 'Парфюм' };
const CAT_ICON = { face: '💧', makeup: '💄', perfume: '🌸' };

const METALS = [
    { name: 'Золото', hex: '#d4af37' }, { name: 'Розовое золото', hex: '#e0a596' },
    { name: 'Серебро', hex: '#d5d5dc' }, { name: 'Чёрный', hex: '#26232a' },
];
const P = (o) => ({ colorMaterial: 'cap', obj: null, mtl: null, brand: 'Lumière', badge: '', ...o });

const PRODUCTS = [
    // ---------- УХОД ЗА ЛИЦОМ ----------
    P({
        id: 1,
        cat: 'face',
        shape: 'serum',
        name: 'Сыворотка с витамином C',
        price: 2490,
        oldPrice: 3200,
        rating: 4.9,
        reviews: 342,
        badge: 'Хит',
        label: ['VITAMIN C', 'SERUM', '30 ml'],
        colorLabel: 'Цвет колпачка',
        colors: METALS,
        desc: 'Лёгкая сыворотка для сияния кожи: выравнивает тон и защищает от свободных радикалов. Стеклянный флакон с пипеткой.',
        specs: [
            ['Объём', '30 мл'],
            ['Тип кожи', 'Все типы'],
            ['Активный компонент', 'Витамин C 10%'],
            ['Срок годности', '24 месяца']
        ]
    }),
    P({
        id: 2,
        cat: 'face',
        shape: 'jar',
        name: 'Увлажняющий крем «Hydra»',
        price: 1890,
        oldPrice: 2300,
        rating: 4.7,
        reviews: 218,
        label: ['HYDRA', 'CREAM', '50 ml'],
        colorLabel: 'Цвет крышки',
        colors: METALS,
        desc: 'Питательный крем на каждый день с гиалуроновой кислотой. Мягкая текстура быстро впитывается и не оставляет блеска.',
        specs: [
            ['Объём', '50 мл'],
            ['Тип кожи', 'Сухая и нормальная'],
            ['Активный компонент', 'Гиалуроновая кислота'],
            ['Срок годности', '18 месяцев']
        ]
    }),
    P({
        id: 3,
        cat: 'face',
        shape: 'pump',
        name: 'Мицеллярная вода',
        price: 1190,
        oldPrice: 1490,
        rating: 4.8,
        reviews: 530,
        label: ['MICELLAR', 'WATER', '200 ml'],
        colorLabel: 'Цвет дозатора',
        colors: [{ name: 'Белый', hex: '#f2efe9' }, { name: 'Розовый', hex: '#e8a0b4' }, { name: 'Мятный', hex: '#8fd3c0' }, { name: 'Серебро', hex: '#d5d5dc' }],
        desc: 'Бережно снимает макияж и очищает кожу без стягивания. Не требует смывания, подходит даже для чувствительной кожи.',
        specs: [
            ['Объём', '200 мл'],
            ['Тип кожи', 'Чувствительная'],
            ['Без', 'Спирта и отдушек'],
            ['Срок годности', '24 месяца']
        ]
    }),
    P({
        id: 4,
        cat: 'face',
        shape: 'tube',
        name: 'Нежная пенка для умывания',
        price: 990,
        oldPrice: 1290,
        rating: 4.6,
        reviews: 405,
        badge: 'New',
        label: ['GENTLE', 'CLEANSER', '150 ml'],
        colorLabel: 'Цвет крышки',
        colors: [{ name: 'Розовый', hex: '#e6a5b5' }, { name: 'Мятный', hex: '#8fd3c0' }, { name: 'Лавандовый', hex: '#b9a3e3' }, { name: 'Белый', hex: '#f2efe9' }],
        desc: 'Мягкая пенка очищает поры и оставляет ощущение свежести. Не пересушивает кожу, рН-баланс сохраняется.',
        specs: [
            ['Объём', '150 мл'],
            ['Тип кожи', 'Все типы'],
            ['Применение', 'Утро и вечер'],
            ['Срок годности', '24 месяца']
        ]
    }),
    P({
        id: 5,
        cat: 'face',
        shape: 'mask',
        name: 'Тканевые маски (набор 3 шт.)',
        price: 1390,
        oldPrice: 1790,
        rating: 4.5,
        reviews: 164,
        label: ['SHEET MASK', 'HYDRATING', '3 pcs'],
        colorLabel: 'Цвет упаковки',
        colors: [{ name: 'Розовый', hex: '#e6a5b5' }, { name: 'Мятный', hex: '#8fd3c0' }, { name: 'Золото', hex: '#d4af37' }, { name: 'Лавандовый', hex: '#b9a3e3' }],
        desc: 'Три тканевые маски с экстрактом алоэ и пантенолом. Мгновенно увлажняют и успокаивают уставшую кожу.',
        specs: [
            ['В наборе', '3 маски по 25 мл'],
            ['Основа', 'Хлопок'],
            ['Время действия', '15–20 минут'],
            ['Срок годности', '36 месяцев']
        ]
    }),
    P({
        id: 6,
        cat: 'face',
        shape: 'roller',
        name: 'Роллер-сыворотка для глаз',
        price: 2190,
        oldPrice: 2690,
        rating: 4.8,
        reviews: 289,
        label: ['EYE', 'ROLLER', '15 ml'],
        colorLabel: 'Цвет колпачка',
        colors: METALS.slice(0, 3),
        desc: 'Охлаждающий металлический роллер массирует зону вокруг глаз и уменьшает отёчность. Кофеин и пептиды против тёмных кругов.',
        specs: [
            ['Объём', '15 мл'],
            ['Зона', 'Вокруг глаз'],
            ['Активные компоненты', 'Кофеин, пептиды'],
            ['Срок годности', '18 месяцев']
        ]
    }),

    // ---------- МАКИЯЖ ----------
    P({
        id: 7,
        cat: 'makeup',
        shape: 'lipstick',
        name: 'Матовая помада',
        price: 1290,
        oldPrice: 1590,
        rating: 4.8,
        reviews: 509,
        badge: 'Хит',
        label: ['MATTE', 'LIPSTICK', ''],
        colorLabel: 'Оттенок',
        colors: [{ name: 'Красный', hex: '#c0152f' }, { name: 'Розовый', hex: '#e0728f' }, { name: 'Нюд', hex: '#c98f7b' }, { name: 'Бордо', hex: '#6e1a2c' }],
        desc: 'Стойкая матовая помада с насыщенным цветом. Не сушит губы и держится до 8 часов.',
        specs: [
            ['Вес', '3.5 г'],
            ['Финиш', 'Матовый'],
            ['Стойкость', 'до 8 часов'],
            ['Срок годности', '24 месяца']
        ]
    }),
    P({
        id: 8,
        cat: 'makeup',
        shape: 'mascara',
        name: 'Тушь «Volume»',
        price: 1490,
        oldPrice: 1890,
        rating: 4.7,
        reviews: 812,
        label: ['VOLUME', 'MASCARA', ''],
        colorLabel: 'Цвет колпачка',
        colors: METALS,
        desc: 'Тушь для объёма и разделения ресниц. Силиконовая щёточка не оставляет комочков, формула не осыпается.',
        specs: [
            ['Объём', '10 мл'],
            ['Эффект', 'Объём и разделение'],
            ['Цвет туши', 'Чёрный'],
            ['Срок годности', '12 месяцев после вскрытия']
        ]
    }),
    P({
        id: 9,
        cat: 'makeup',
        shape: 'palette',
        name: 'Палетка теней «Nude»',
        price: 2990,
        oldPrice: 3690,
        rating: 4.9,
        reviews: 376,
        badge: 'New',
        label: ['NUDE', 'PALETTE', ''],
        colorLabel: 'Цвет корпуса',
        colors: [{ name: 'Чёрный', hex: '#26232a' }, { name: 'Розовое золото', hex: '#e0a596' }, { name: 'Тёмно-синий', hex: '#2b3a67' }],
        desc: 'Шесть универсальных оттенков: матовые и сатиновые. Хорошо пигментированы и легко растушёвываются.',
        specs: [
            ['Оттенков', '6'],
            ['Финиш', 'Матовый и сатиновый'],
            ['Вес', '12 г'],
            ['Зеркало', 'Есть']
        ]
    }),
    P({
        id: 10,
        cat: 'makeup',
        shape: 'foundation',
        name: 'Тональный флюид',
        price: 2390,
        oldPrice: 2890,
        rating: 4.6,
        reviews: 298,
        label: ['SKIN', 'FLUID', '30 ml'],
        colorLabel: 'Цвет дозатора',
        colors: METALS,
        desc: 'Лёгкий тональный флюид с естественным финишем. Выравнивает тон и не забивает поры.',
        specs: [
            ['Объём', '30 мл'],
            ['Покрытие', 'Среднее'],
            ['SPF', '15'],
            ['Срок годности', '24 месяца']
        ]
    }),
    P({
        id: 11,
        cat: 'makeup',
        shape: 'compact',
        name: 'Компактная пудра',
        price: 1790,
        oldPrice: 2190,
        rating: 4.7,
        reviews: 221,
        label: ['', '', ''],
        colorLabel: 'Цвет корпуса',
        colors: METALS,
        desc: 'Тонкая прессованная пудра матирует кожу и скрывает блеск. В корпусе есть зеркальце.',
        specs: [
            ['Вес', '9 г'],
            ['Финиш', 'Матовый'],
            ['Зеркало', 'Есть'],
            ['Срок годности', '36 месяцев']
        ]
    }),
    P({
        id: 12,
        cat: 'makeup',
        shape: 'lipgloss',
        name: 'Блеск для губ',
        price: 990,
        oldPrice: 1290,
        rating: 4.5,
        reviews: 355,
        label: ['', '', ''],
        colorLabel: 'Оттенок',
        colors: [{ name: 'Нюд', hex: '#d9a08c' }, { name: 'Розовый', hex: '#e8799b' }, { name: 'Коралл', hex: '#f0705a' }, { name: 'Вишня', hex: '#a3203f' }],
        desc: 'Зеркальный блеск с лёгкой нелипкой текстурой. Ухаживает за губами благодаря маслу жожоба.',
        specs: [
            ['Объём', '6 мл'],
            ['Финиш', 'Глянцевый'],
            ['Текстура', 'Нелипкая'],
            ['Срок годности', '24 месяца']
        ]
    }),

    // ---------- ПАРФЮМ ----------
    P({
        id: 13,
        cat: 'perfume',
        shape: 'perfBox',
        name: 'Парфюмерная вода «Aurora»',
        price: 4990,
        oldPrice: 5900,
        rating: 4.9,
        reviews: 187,
        badge: 'Хит',
        label: ['AURORA', 'EAU DE PARFUM', '50 ml'],
        colorLabel: 'Цвет крышки',
        colors: METALS,
        desc: 'Цветочно-древесный аромат: пион, ваниль и сандал. Подходит для вечера и особых случаев.',
        specs: [
            ['Объём', '50 мл'],
            ['Семейство', 'Цветочно-древесный'],
            ['Верхние ноты', 'Пион, бергамот'],
            ['Шлейф', 'Средний']
        ]
    }),
    P({
        id: 14,
        cat: 'perfume',
        shape: 'perfSphere',
        name: 'Парфюмерная вода «Sphère»',
        price: 5490,
        oldPrice: 6490,
        rating: 4.8,
        reviews: 142,
        label: ['', '', ''],
        colorLabel: 'Цвет колпачка',
        colors: METALS,
        desc: 'Фруктово-цветочный аромат в стеклянном шаре. Груша, жасмин и белый мускус.',
        specs: [
            ['Объём', '50 мл'],
            ['Семейство', 'Фруктово-цветочный'],
            ['Верхние ноты', 'Груша, мандарин'],
            ['Шлейф', 'Лёгкий']
        ]
    }),
    P({
        id: 15,
        cat: 'perfume',
        shape: 'perfAtomizer',
        name: 'Парфюмерная вода «Noir»',
        price: 5990,
        oldPrice: 6990,
        rating: 4.9,
        reviews: 203,
        badge: 'New',
        label: ['NOIR', 'EAU DE PARFUM', '75 ml'],
        colorLabel: 'Цвет распылителя',
        colors: METALS,
        desc: 'Глубокий восточный аромат: уд, амбра и чёрная смородина. Насыщенный, стойкий, вечерний.',
        specs: [
            ['Объём', '75 мл'],
            ['Семейство', 'Восточный'],
            ['Верхние ноты', 'Чёрная смородина'],
            ['Шлейф', 'Сильный']
        ]
    }),
    P({
        id: 16,
        cat: 'perfume',
        shape: 'perfHex',
        name: 'Туалетная вода «Cristal»',
        price: 6490,
        oldPrice: 7490,
        rating: 4.7,
        reviews: 118,
        label: ['', '', ''],
        colorLabel: 'Цвет крышки',
        colors: METALS,
        desc: 'Свежий морской аромат в гранёном флаконе. Нероли, морская соль и кедр.',
        specs: [
            ['Объём', '100 мл'],
            ['Семейство', 'Морской, свежий'],
            ['Верхние ноты', 'Нероли, цитрус'],
            ['Шлейф', 'Средний']
        ]
    }),
    P({
        id: 17,
        cat: 'perfume',
        shape: 'mist',
        name: 'Парфюм-мист «Rose»',
        price: 1990,
        oldPrice: 2490,
        rating: 4.6,
        reviews: 96,
        label: ['ROSE', 'BODY MIST', '100 ml'],
        colorLabel: 'Цвет распылителя',
        colors: METALS.slice(0, 3),
        desc: 'Лёгкий мист для тела и волос с нежным ароматом розы. Освежает в течение дня.',
        specs: [
            ['Объём', '100 мл'],
            ['Семейство', 'Цветочный'],
            ['Основная нота', 'Дамасская роза'],
            ['Шлейф', 'Лёгкий']
        ]
    }),
    P({
        id: 18,
        cat: 'perfume',
        shape: 'rollOn',
        name: 'Масляные духи «Amber»',
        price: 2790,
        oldPrice: 3290,
        rating: 4.7,
        reviews: 177,
        label: ['AMBER', 'PERFUME OIL', '10 ml'],
        colorLabel: 'Цвет колпачка',
        colors: METALS.slice(0, 3),
        desc: 'Тёплый аромат на масляной основе в роллере: амбра, ваниль и пачули. Удобно носить с собой.',
        specs: [
            ['Объём', '10 мл'],
            ['Семейство', 'Восточный'],
            ['Основа', 'Масляная'],
            ['Шлейф', 'Близкий к коже']
        ]
    }),
];


const INCI = {
    1: 'Aqua, Ascorbic Acid, Glycerin, Ferulic Acid, Tocopherol, Sodium Hyaluronate',
    2: 'Aqua, Glycerin, Sodium Hyaluronate, Butyrospermum Parkii Butter, Squalane, Panthenol',
    3: 'Aqua, Glycerin, Poloxamer 184, Panthenol, Allantoin, Disodium EDTA',
    4: 'Aqua, Coco-Glucoside, Glycerin, Aloe Barbadensis Leaf Juice, Panthenol',
    5: 'Aqua, Glycerin, Aloe Barbadensis Leaf Extract, Panthenol, Allantoin',
    6: 'Aqua, Caffeine, Glycerin, Sodium Hyaluronate, Cucumis Sativus Extract',
    7: 'Ricinus Communis Seed Oil, Cera Alba, Tocopherol, Mica, CI 77891',
    8: 'Aqua, Cera Alba, Copernicia Cerifera Wax, Glycerin, Panthenol, Iron Oxides',
    9: 'Mica, Talc, Dimethicone, Magnesium Stearate, Iron Oxides, Titanium Dioxide',
    10: 'Aqua, Cyclopentasiloxane, Glycerin, Titanium Dioxide, Iron Oxides, Tocopherol',
    11: 'Talc, Mica, Zinc Stearate, Silica, Iron Oxides',
    12: 'Polybutene, Hydrogenated Polyisobutene, Simmondsia Chinensis Seed Oil, Tocopherol',
    13: 'Alcohol Denat., Aqua, Parfum, Limonene, Linalool',
    14: 'Alcohol Denat., Aqua, Parfum, Limonene, Citral',
    15: 'Alcohol Denat., Parfum, Aqua, Coumarin, Linalool',
    16: 'Alcohol Denat., Aqua, Parfum, Limonene, Hexyl Cinnamal',
    17: 'Aqua, Alcohol Denat., Parfum, Rosa Damascena Flower Water, Glycerin',
    18: 'Simmondsia Chinensis Seed Oil, Parfum, Tocopherol, Linalool',
};

PRODUCTS.forEach((p) => { p.inci = INCI[p.id] || ''; });

// =====================================================================
//  ДОСТАВКА, ПРОМОКОДЫ
// =====================================================================
const DELIVERY_FEE = 300; // стоимость курьера, сом
const FREE_FROM = 5000; // бесплатная доставка от этой суммы
const PROMOS = {
    LUMIERE10: { type: 'percent', value: 10, text: 'скидка 10%' },
    NEWYEAR: { type: 'percent', value: 15, text: 'новогодняя скидка 15%' },
    FREESHIP: { type: 'ship', text: 'бесплатная доставка' },
};

// =====================================================================
//  ГОРЯЧИЕ ТОЧКИ НА 3D-МОДЕЛИ
//  pos — координаты точки в системе модели (метры, y вверх, низ модели y = 0)
//  inci: true — показать состав, spec — взять значение из характеристик
// =====================================================================
const HOT = {
    serum: [
        { pos: [0, 0.14, 0.011], title: 'Пипетка', text: 'Резиновая груша набирает нужную дозу: хватает 3–4 капель на одно нанесение.' },
        { pos: [0.0166, 0.089, 0], title: 'Колпачок', text: 'Металлический колпачок герметично закрывает флакон и защищает формулу от воздуха.' },
        { pos: [0, 0.036, 0.0286], title: 'Состав', inci: true },
    ],
    jar: [
        { pos: [0, 0.064, 0], title: 'Крышка', text: 'Металлическая крышка плотно закручивается и защищает крем от воздуха и пыли.' },
        { pos: [0, 0.02, 0.0436], title: 'Состав', inci: true },
    ],
    pump: [
        { pos: [0, 0.166, 0], title: 'Дозатор', text: 'Одно нажатие — одна порция. Удобно брать на ватный диск одной рукой.' },
        { pos: [0, 0.046, 0.0303], title: 'Состав', inci: true },
    ],
    tube: [
        { pos: [0.0166, 0.012, 0], title: 'Крышка', text: 'Крышка-подставка: тубу можно ставить вертикально, и пенка собирается у горлышка.' },
        { pos: [0, 0.075, 0.0209], title: 'Состав', inci: true },
        { pos: [0, 0.121, 0.0019], title: 'Шов', text: 'Запаянный шов гарантирует, что тубу никто не открывал до вас.' },
    ],
    mask: [
        { pos: [0, 0.066, 0.0155], title: 'Состав', inci: true },
        { pos: [0, 0.1215, 0.0156], title: 'Упаковка', text: 'Герметичный саше сохраняет маску влажной и пропитанной сывороткой.' },
    ],
    roller: [
        { pos: [0, 0.0697, 0], title: 'Шарик', text: 'Металлический шарик охлаждает кожу и массирует область вокруг глаз.' },
        { pos: [0.048, 0.036, 0], title: 'Колпачок', text: 'Колпачок закрывает шарик и не даёт сыворотке высыхать.' },
        { pos: [0, 0.025, 0.0158], title: 'Состав', inci: true },
    ],
    lipstick: [
        { pos: [0, 0.1, 0], title: 'Стик', text: 'Матовая кремовая формула с насыщенным цветом. Оттенок меняется кнопками справа.' },
        { pos: [0, 0.012, 0.0129], title: 'Состав', inci: true },
        { pos: [0.036, 0.054, 0], title: 'Колпачок', text: 'Колпачок закрывается с щелчком и защищает стик от пыли.' },
    ],
    mascara: [
        { pos: [-0.02, 0.0112, 0.03], title: 'Щёточка', text: 'Густая щёточка разделяет и приподнимает ресницы без комочков.' },
        { pos: [0, 0.085, 0.0105], title: 'Колпачок', text: 'Колпачок плотно закручивается, и тушь не высыхает.' },
        { pos: [0, 0.025, 0.0107], title: 'Состав', inci: true },
    ],
    palette: [
        { pos: [0, 0.0185, 0.017], title: 'Оттенки', text: 'Шесть оттенков: от светлого нюда до глубокого шоколадного. Хватает на дневной и вечерний макияж.' },
        { pos: [0, 0.0504, -0.0466], title: 'Зеркало', text: 'Большое зеркало в крышке: можно делать макияж не доставая отдельное.' },
        { pos: [0.055, 0.007, 0], title: 'Корпус', text: 'Компактный корпус помещается даже в маленькую косметичку.' },
    ],
    foundation: [
        { pos: [0, 0.125, 0], title: 'Дозатор', text: 'Дозатор выдаёт ровно столько флюида, сколько нужно на одно нанесение.' },
        { pos: [0, 0.032, 0.0184], title: 'Состав', inci: true },
    ],
    compact: [
        { pos: [0, 0.0527, -0.0523], title: 'Зеркало', text: 'Зеркальце в крышке всегда под рукой для быстрого подправления макияжа.' },
        { pos: [0, 0.0135, 0], title: 'Пудра', inci: true },
        { pos: [0.0426, 0.006, 0], title: 'Корпус', text: 'Металлический корпус с мягким блеском закрывается плотно, пудра не просыпается.' },
    ],
    lipgloss: [
        { pos: [0, 0.108, 0], title: 'Колпачок', text: 'Колпачок с мягким аппликатором на тонкой ножке: точное нанесение.' },
        { pos: [0, 0.03, 0.0099], title: 'Состав', inci: true },
    ],
    perfBox: [
        { pos: [0, 0.118, 0], title: 'Колпачок', text: 'Тяжёлый колпачок под золото придаёт флакону вес и вид подарочного.' },
        { pos: [0, 0.04, 0.0174], title: 'Ноты аромата', spec: 'Верхние ноты' },
        { pos: [0.026, 0.039, 0], title: 'Флакон', text: 'Толстое стекло с гранёными кромками.' },
    ],
    perfSphere: [
        { pos: [0, 0.111, 0], title: 'Колпачок', text: 'Колпачок золотистого цвета с мягким глянцем.' },
        { pos: [0.038, 0.04, 0], title: 'Стеклянный шар', text: 'Флакон-шар из толстого прозрачного стекла: аромат виден со всех сторон.' },
        { pos: [0, 0.04, 0.038], title: 'Ноты аромата', spec: 'Верхние ноты' },
    ],
    perfAtomizer: [
        { pos: [0, 0.138, 0], title: 'Распылитель', text: 'Тонкий распылитель создаёт лёгкое облако, и аромат ложится ровно.' },
        { pos: [0, 0.106, 0.0146], title: 'Колпачок', text: 'Двойной металлический колпачок закрывает распылитель.' },
        { pos: [0, 0.05, 0.0244], title: 'Ноты аромата', spec: 'Верхние ноты' },
    ],
    perfHex: [
        { pos: [0, 0.113, 0], title: 'Колпачок', text: 'Шестигранный колпачок повторяет форму флакона.' },
        { pos: [0, 0.034, 0.0367], title: 'Ноты аромата', spec: 'Верхние ноты' },
    ],
    mist: [
        { pos: [0, 0.177, 0], title: 'Распылитель', text: 'Мелкая пудровая взвесь: мист удобно распылять на тело и волосы.' },
        { pos: [0, 0.0525, 0.0214], title: 'Ноты аромата', spec: 'Основная нота' },
    ],
    rollOn: [
        { pos: [0, 0.0683, 0], title: 'Шарик', text: 'Шариковый аппликатор наносит масляные духи точечно: на запястья и за ушами.' },
        { pos: [0.042, 0.032, 0], title: 'Колпачок', text: 'Металлический колпачок закрывает шарик и защищает аромат.' },
        { pos: [0, 0.026, 0.0138], title: 'Состав', inci: true },
    ],
};

// =====================================================================
//  ОТЗЫВЫ (примеры + то, что оставит посетитель)
// =====================================================================
const REVIEW_NAMES = ['Айгерим', 'Нурлан', 'Мээрим', 'Айдай', 'Эльмира', 'Бекзат', 'Салтанат', 'Жанара', 'Тимур', 'Асель', 'Данияр', 'Чолпон'];
const REVIEW_TEXT = {
    face: [
        [5, 'Кожа стала заметно свежее уже через пару недель. Текстура приятная, упаковка выглядит дорого.'],
        [4, 'Хороший уход за свои деньги. Аромата почти нет, на коже не ощущается.'],
        [5, 'Беру уже второй раз. 3D-обзор помог выбрать цвет, в жизни всё так же.'],
        [3, 'Неплохо, но эффект на мой вкус слабее, чем ожидала.'],
        [5, 'Подарила маме, она осталась довольна.'],
        [4, 'Удобная упаковка, расходуется экономно.'],
    ],
    makeup: [
        [5, 'Цвет насыщенный и держится весь день. Очень красивая упаковка.'],
        [4, 'Хорошее качество за такие деньги. Хотелось бы побольше оттенков.'],
        [5, 'Заказывала по 3D-обзору и не прогадала, оттенок один в один.'],
        [3, 'Нормально, но к вечеру немного стирается.'],
        [5, 'Лучшее, что пробовала в этой категории. Рекомендую!'],
        [4, 'Наносится легко, не сушит. Доставка быстрая.'],
    ],
    perfume: [
        [5, 'Шлейф приятный, держится до вечера. Флакон красивый, как украшение на полке.'],
        [4, 'Аромат нежный, не удушающий. Для повседневной носки отлично.'],
        [5, 'Брал в подарок жене, она в восторге. Упаковка шикарная.'],
        [3, 'Аромат на любителя, мне показался немного резким в начале.'],
        [5, 'Стойкий и необычный. Теперь спрашивают, что это за духи.'],
        [4, 'Хорошее соотношение цены и качества. Доставили на следующий день.'],
    ],
};

// =====================================================================
//  ХЕЛПЕРЫ И СОСТОЯНИЕ
// =====================================================================
const $ = (id) => document.getElementById(id);
const money = (n) => n.toLocaleString('ru-RU') + ' сом';
const findP = (id) => PRODUCTS.find((p) => p.id === Number(id));
const plural = (n, f) => (n % 10 === 1 && n % 100 !== 11 ? f[0] : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? f[1] : f[2]);

function load(key, def) {
    try { return JSON.parse(localStorage.getItem(key)) || def; } catch { return def; }
}

function save() {
    try {
        localStorage.setItem('cart', JSON.stringify(state.cart));
        localStorage.setItem('favs', JSON.stringify(state.favs));
        localStorage.setItem('promo', JSON.stringify(state.promo));
        localStorage.setItem('reviews', JSON.stringify(state.reviews));
    } catch { /* localStorage может быть недоступен */ }
}

const state = {
    view: 'catalog',
    cat: 'all',
    search: '',
    sort: 'default',
    product: null,
    colorIdx: 0,
    qty: 1,
    wire: false,
    rotate: true,
    hand: false,
    hot: true,
    star: 5,
    cart: load('cart', []), // [{id, color, qty}]
    favs: load('favs', []), // [id]
    promo: PROMOS[load('promo', null)] ? load('promo', null) : null,
    promoDraft: '',
    reviews: load('reviews', {}), // {id: [{name, rating, text, date}]}
    co: null, // данные формы оформления
};

function esc(s) {
    return String(s ? s : '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
const fmtDate = (iso) => new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
const userReviews = (p) => state.reviews[p.id] || [];
const reviewCount = (p) => p.reviews + userReviews(p).length;

function ratingOf(p) {
    const u = userReviews(p);
    if (!u.length) return p.rating.toFixed(1);
    const sum = p.rating * p.reviews + u.reduce((t, r) => t + r.rating, 0);
    return (sum / reviewCount(p)).toFixed(1);
}
const REV_FORMS = ['отзыв', 'отзыва', 'отзывов'];

let toastTimer;

function toast(text) {
    const t = $('toast');
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 2400);
}

// =====================================================================
//  МАТЕРИАЛЫ И ГЕОМЕТРИЯ ДЛЯ РЕАЛИСТИЧНЫХ МОДЕЛЕЙ
// =====================================================================
const std = (name, color, o = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0, ...o });
    m.name = name;
    return m;
};
const metal = (name, color, r = 0.2) => std(name, color, { metalness: 1, roughness: r });
const gloss = (name, color, r = 0.2) => {
    const m = new THREE.MeshPhysicalMaterial({ color, roughness: r, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06 });
    m.name = name;
    return m;
};
const glass = (color = 0xffffff, opacity = 0.3) => {
    const m = new THREE.MeshPhysicalMaterial({
        color,
        transparent: true,
        opacity,
        roughness: 0.03,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        depthWrite: false,
    });
    m.name = 'glass';
    return m;
};
const liquid = (color, o = 1) => {
    const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.1, clearcoat: 1, transparent: o < 1, opacity: o });
    m.name = 'liquid';
    return m;
};

const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);

// Цилиндр с закруглёнными краями (профиль для lathe)
function capsule(r, h, rb = 0.003, rt = 0.003, n = 8) {
    const p = [
        [0, 0]
    ];
    for (let i = 0; i <= n; i++) {
        const a = -Math.PI / 2 + (i / n) * (Math.PI / 2);
        p.push([r - rb + Math.cos(a) * rb, rb + Math.sin(a) * rb]);
    }
    for (let i = 0; i <= n; i++) {
        const a = (i / n) * (Math.PI / 2);
        p.push([r - rt + Math.cos(a) * rt, h - rt + Math.sin(a) * rt]);
    }
    p.push([0, h]);
    return p;
}

function put(g, geo, mat, x = 0, y = 0, z = 0, order = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.renderOrder = order;
    g.add(m);
    return m;
}
const solid = (g, mat, r, h, y = 0, rb = 0.003, rt = 0.003, x = 0, z = 0, order = 0) =>
    put(g, lathe(capsule(r, h, rb, rt)), mat, x, y, z, order);
const rbox = (w, h, d, r = 0.004) => new RoundedBoxGeometry(w, h, d, 4, r);

// ---------- Этикетки-текстуры ----------
const texCache = new Map();

function labelTex(lines, o = {}) {
    const key = lines.join('|') + (o.bg || '') + (o.fg || '');
    if (texCache.has(key)) return texCache.get(key);
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = o.bg || '#fbf6f0';
    x.fillRect(0, 0, 512, 256);
    x.strokeStyle = o.accent || '#b8956a';
    x.lineWidth = 3;
    x.strokeRect(12, 12, 488, 232);
    x.fillStyle = o.fg || '#3a2a30';
    x.textAlign = 'center';
    try { x.letterSpacing = '6px'; } catch { /* не поддерживается */ }
    x.font = '600 26px Georgia, serif';
    x.fillText('LUMIÈRE', 256, 62);
    try { x.letterSpacing = '2px'; } catch { /* */ }
    x.font = '700 50px Georgia, serif';
    x.fillText(lines[0] || '', 256, 137);
    x.font = '600 28px Georgia, serif';
    x.fillText(lines[1] || '', 256, 180);
    try { x.letterSpacing = '0px'; } catch { /* */ }
    x.font = '22px Arial, sans-serif';
    x.fillText(lines[2] || '', 256, 220);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    texCache.set(key, t);
    return t;
}

function cylLabel(g, r, y, lines, arc = 1.7, o = {}) {
    const h = (r * arc) / 2;
    const mat = std('label', 0xffffff, { map: labelTex(lines, o), roughness: 0.55 });
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 48, 1, true, -arc / 2, arc), mat);
    m.position.y = y;
    g.add(m);
}

function flatLabel(g, w, y, z, lines, o = {}) {
    const mat = std('label', 0xffffff, { map: labelTex(lines, o), roughness: 0.55 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), mat);
    m.position.set(0, y, z);
    g.add(m);
}

// ---------- Дозатор (общий для нескольких товаров) ----------
function pumpTop(g, y, capMat, collarMat, kind = 'pump') {
    solid(g, collarMat, 0.0145, 0.014, y, 0.002, 0.002);
    if (kind === 'pump') {
        put(g, new THREE.CylinderGeometry(0.0042, 0.0042, 0.024, 24), std('stem', 0xf4f1ea), 0, y + 0.026, 0);
        solid(g, capMat, 0.0105, 0.014, y + 0.036, 0.004, 0.004);
        const n = put(g, new THREE.CylinderGeometry(0.0035, 0.0035, 0.03, 24), capMat, 0.014, y + 0.044, 0);
        n.rotation.z = Math.PI / 2;
    } else {
        solid(g, capMat, 0.0135, 0.028, y + 0.012, 0.005, 0.006);
        solid(g, std('nozzle', 0x1b1b1b, { roughness: 0.4 }), 0.005, 0.006, y + 0.04, 0.0015, 0.0015);
    }
}

function pumpBottle(p, { r, h, gc, lc, kind, capMat }) {
    const g = new THREE.Group();
    solid(g, glass(gc, 0.3), r, h, 0, 0.009, 0.009, 0, 0, 2);
    solid(g, liquid(lc, 1), r - 0.0025, h * 0.8, 0.005, 0.007, 0.007, 0, 0, 1);
    put(g, new THREE.CylinderGeometry(0.0025, 0.0025, h * 0.9, 12), glass(0xffffff, 0.55), 0, h * 0.45 + 0.004, 0, 2);
    solid(g, glass(gc, 0.3), 0.011, 0.012, h - 0.004, 0.002, 0.002, 0, 0, 2);
    pumpTop(g, h + 0.006, capMat, std('collar', 0xece6dd, { roughness: 0.4 }), kind);
    cylLabel(g, r + 0.0003, h * 0.42, p.label, 1.7);
    return g;
}

// =====================================================================
//  ТРЁХМЕРНЫЕ МОДЕЛИ (рисуются кодом)
// =====================================================================
function buildSerum(p) {
    const g = new THREE.Group();
    solid(g, glass(0xf3e4c0, 0.32), 0.028, 0.075, 0, 0.009, 0.009, 0, 0, 2);
    solid(g, liquid(0xe29a2f, 1), 0.0255, 0.058, 0.006, 0.007, 0.007, 0, 0, 1);
    put(g, new THREE.CylinderGeometry(0.003, 0.003, 0.06, 12), glass(0xffffff, 0.6), 0, 0.045, 0, 2);
    solid(g, glass(0xf3e4c0, 0.32), 0.0125, 0.014, 0.072, 0.002, 0.002, 0, 0, 2);
    solid(g, metal('cap', 0xd4af37, 0.18), 0.0165, 0.018, 0.08, 0.002, 0.002);
    put(g, lathe([
            [0, 0],
            [0.011, 0],
            [0.0125, 0.008],
            [0.0125, 0.03],
            [0.01, 0.047],
            [0.005, 0.057],
            [0, 0.059]
        ]),
        std('rubber', 0xefe6e4, { roughness: 0.7 }), 0, 0.096, 0);
    cylLabel(g, 0.0284, 0.036, p.label, 1.7);
    return g;
}

function buildJar(p) {
    const g = new THREE.Group();
    solid(g, std('body', 0xf6efe8, { roughness: 0.3 }), 0.043, 0.04, 0, 0.008, 0.006);
    solid(g, metal('cap', 0xd4af37, 0.18), 0.0445, 0.024, 0.04, 0.004, 0.006);
    solid(g, metal('ring', 0xcfcfd6, 0.2), 0.0438, 0.003, 0.0385, 0.001, 0.001);
    cylLabel(g, 0.0433, 0.02, p.label, 1.5);
    return g;
}

function buildPump(p) {
    return pumpBottle(p, { r: 0.03, h: 0.11, gc: 0xdff0ee, lc: 0xd2ece8, kind: 'pump', capMat: gloss('cap', 0xf2efe9, 0.2) });
}

function buildMist(p) {
    return pumpBottle(p, { r: 0.021, h: 0.125, gc: 0xf6d3dc, lc: 0xf0b2c4, kind: 'spray', capMat: metal('cap', 0xd4af37, 0.2) });
}

function buildTube(p) {
    const g = new THREE.Group();
    const pl = gloss('plastic', 0xfaf7f2, 0.3);
    solid(g, gloss('cap', 0xe6a5b5, 0.2), 0.0165, 0.024, 0, 0.004, 0.003);
    put(g, lathe([
        [0, 0.024],
        [0.0148, 0.024],
        [0.0187, 0.033],
        [0.0199, 0.042],
        [0.0206, 0.112],
        [0, 0.112]
    ]), pl);
    put(g, new THREE.BoxGeometry(0.0415, 0.018, 0.0036), pl, 0, 0.121, 0);
    cylLabel(g, 0.0208, 0.075, p.label, 1.7);
    return g;
}

function buildMask(p) {
    const g = new THREE.Group();
    const foil = std('cap', 0xe6a5b5, { metalness: 0.55, roughness: 0.32 });
    const crimp = std('crimp', 0xcfc7c2, { metalness: 0.7, roughness: 0.4 });
    const lab = std('label', 0xffffff, { map: labelTex(p.label, { bg: '#fbf4ee' }), roughness: 0.55 });
    [
        [-0.05, -0.012, 0.22],
        [0, 0.012, 0],
        [0.05, -0.012, -0.22]
    ].forEach(([x, z, ry]) => {
        const s = new THREE.Group();
        s.position.set(x, 0, z);
        s.rotation.y = ry;
        put(s, rbox(0.088, 0.125, 0.006, 0.0016), foil, 0, 0.0625, 0);
        put(s, new THREE.BoxGeometry(0.088, 0.007, 0.0072), crimp, 0, 0.1215, 0);
        put(s, new THREE.BoxGeometry(0.088, 0.007, 0.0072), crimp, 0, 0.0035, 0);
        put(s, new THREE.PlaneGeometry(0.062, 0.031), lab, 0, 0.066, 0.0032);
        g.add(s);
    });
    return g;
}

function buildRoller(p) {
    const g = new THREE.Group();
    solid(g, glass(0xf2e8dc, 0.3), 0.0155, 0.05, 0, 0.007, 0.007, 0, 0, 2);
    solid(g, liquid(0xf0d9a0, 1), 0.0132, 0.04, 0.005, 0.006, 0.006, 0, 0, 1);
    solid(g, metal('collar', 0xcfcfd6, 0.2), 0.0085, 0.01, 0.049, 0.001, 0.001);
    put(g, new THREE.SphereGeometry(0.0072, 32, 24), metal('ball', 0xe8e8ee, 0.08), 0, 0.0625, 0);
    solid(g, metal('cap', 0xd4af37, 0.18), 0.0175, 0.036, 0, 0.003, 0.004, 0.048, 0);
    cylLabel(g, 0.0157, 0.025, p.label, 1.7);
    return g;
}

function buildLipstick() {
    const g = new THREE.Group();
    solid(g, gloss('case', 0x151515, 0.2), 0.0128, 0.04, 0, 0.002, 0.002);
    solid(g, metal('ring', 0xd4af37, 0.18), 0.0133, 0.01, 0.04, 0.001, 0.001);
    solid(g, metal('holder', 0xcfcfd4, 0.25), 0.0105, 0.02, 0.05, 0.001, 0.001);
    const bg = new THREE.CylinderGeometry(0.0098, 0.0098, 0.032, 48, 1);
    const pos = bg.attributes.position;
    for (let i = 0; i < pos.count; i++) {
        if (pos.getY(i) > 0.015) pos.setY(i, pos.getY(i) + pos.getX(i) * 0.7);
    }
    bg.computeVertexNormals();
    put(g, bg, gloss('cap', 0xc0152f, 0.28), 0, 0.084, 0);
    // колпачок рядом
    solid(g, gloss('capcase', 0x151515, 0.2), 0.0138, 0.054, 0, 0.002, 0.002, 0.036, 0);
    solid(g, metal('ring', 0xd4af37, 0.18), 0.0143, 0.008, 0.0, 0.001, 0.001, 0.036, 0);
    return g;
}

function buildMascara() {
    const g = new THREE.Group();
    solid(g, gloss('tube', 0x151515, 0.2), 0.0105, 0.05, 0, 0.002, 0.002);
    solid(g, metal('ring', 0xd4af37, 0.18), 0.0113, 0.004, 0.05, 0.001, 0.001);
    solid(g, metal('cap', 0xd4af37, 0.2), 0.0104, 0.045, 0.054, 0.002, 0.004);
    const w = new THREE.Group();
    put(w, new THREE.CylinderGeometry(0.0045, 0.0045, 0.024, 24), gloss('handle', 0x151515, 0.2), 0, 0.012, 0);
    put(w, new THREE.CylinderGeometry(0.0014, 0.0014, 0.05, 12), metal('shaft', 0xc9c9d1, 0.2), 0, 0.049, 0);
    put(w, new THREE.CylinderGeometry(0.0055, 0.0035, 0.032, 24), std('bristle', 0x151515, { roughness: 0.95 }), 0, 0.09, 0);
    w.rotation.z = Math.PI / 2;
    w.position.set(0.07, 0.0055, 0.03);
    g.add(w);
    return g;
}

function buildPalette() {
    const g = new THREE.Group();
    const caseM = gloss('cap', 0x26232a, 0.3);
    put(g, rbox(0.11, 0.014, 0.075, 0.003), caseM, 0, 0.007, 0);
    const cols = [0xe8c9b8, 0xd9a38e, 0xb77a6a, 0x8c5a52, 0xf1ddd0, 0x4a3234];
    cols.forEach((c, i) => {
        const x = ((i % 3) - 1) * 0.034,
            z = (Math.floor(i / 3) - 0.5) * 0.034;
        put(g, new THREE.CylinderGeometry(0.0148, 0.0148, 0.003, 40), metal('tin', 0xcfcfd6, 0.3), x, 0.0145, z);
        put(g, new THREE.CylinderGeometry(0.0128, 0.0128, 0.0026, 40), std('pan', c, { roughness: 0.75 }), x, 0.0165, z);
    });
    const lid = new THREE.Group();
    lid.position.set(0, 0.014, -0.0375);
    lid.rotation.x = -Math.PI * 0.58;
    put(lid, rbox(0.11, 0.007, 0.075, 0.003), caseM, 0, 0.0035, 0.0375);
    put(lid, new THREE.BoxGeometry(0.1, 0.0008, 0.062), metal('mirror', 0xf4f4f8, 0.04), 0, -0.0002, 0.0375);
    g.add(lid);
    return g;
}

function buildFoundation(p) {
    const g = new THREE.Group();
    put(g, rbox(0.036, 0.07, 0.036, 0.007), glass(0xf6efe6, 0.3), 0, 0.035, 0, 2);
    put(g, rbox(0.032, 0.058, 0.032, 0.006), liquid(0xe3b896, 1), 0, 0.034, 0, 1);
    solid(g, glass(0xf6efe6, 0.3), 0.011, 0.01, 0.069, 0.002, 0.002, 0, 0, 2);
    pumpTop(g, 0.075, metal('cap', 0xd4af37, 0.2), std('collar', 0xece6dd, { roughness: 0.4 }), 'pump');
    flatLabel(g, 0.028, 0.032, 0.0183, p.label);
    return g;
}

function buildCompact() {
    const g = new THREE.Group();
    const cm = metal('cap', 0xd4af37, 0.2);
    solid(g, cm, 0.042, 0.012, 0, 0.004, 0.002);
    solid(g, std('powder', 0xe8c8b8, { roughness: 0.9 }), 0.036, 0.003, 0.0105, 0.001, 0.001);
    const lid = new THREE.Group();
    lid.position.set(0, 0.012, -0.042);
    lid.rotation.x = -Math.PI * 0.58;
    put(lid, lathe(capsule(0.042, 0.008, 0.003, 0.004)), cm, 0, 0, 0.042);
    put(lid, new THREE.CylinderGeometry(0.036, 0.036, 0.0008, 48), metal('mirror', 0xf4f4f8, 0.04), 0, -0.0002, 0.042);
    g.add(lid);
    return g;
}

function buildLipgloss() {
    const g = new THREE.Group();
    solid(g, glass(0xffffff, 0.22), 0.0098, 0.075, 0, 0.004, 0.004, 0, 0, 2);
    const sh = liquid(0xe8799b, 0.95);
    sh.name = 'cap';
    solid(g, sh, 0.0082, 0.062, 0.006, 0.004, 0.004, 0, 0, 1);
    solid(g, metal('capmetal', 0xd4af37, 0.18), 0.0115, 0.036, 0.073, 0.003, 0.004);
    return g;
}

function buildPerfBox(p) {
    const g = new THREE.Group();
    put(g, rbox(0.052, 0.078, 0.034, 0.006), glass(0xfdf0f3, 0.3), 0, 0.039, 0, 2);
    put(g, rbox(0.047, 0.066, 0.029, 0.005), liquid(0xe8a3b8, 1), 0, 0.037, 0, 1);
    solid(g, metal('collar', 0xcfcfd6, 0.2), 0.0115, 0.008, 0.077, 0.001, 0.001);
    solid(g, metal('cap', 0xd4af37, 0.18), 0.0165, 0.034, 0.084, 0.003, 0.005);
    flatLabel(g, 0.034, 0.04, 0.0173, p.label, { bg: '#fbf3e8' });
    return g;
}

function buildPerfSphere() {
    const g = new THREE.Group();
    put(g, new THREE.SphereGeometry(0.038, 64, 48), glass(0xf1ecff, 0.3), 0, 0.04, 0, 2);
    put(g, new THREE.SphereGeometry(0.033, 64, 48), liquid(0xc7b3ec, 1), 0, 0.037, 0, 1);
    solid(g, metal('base', 0xcfcfd6, 0.2), 0.016, 0.006, 0, 0.001, 0.001);
    solid(g, metal('collar', 0xcfcfd6, 0.2), 0.012, 0.008, 0.074, 0.001, 0.001);
    solid(g, metal('cap', 0xd4af37, 0.18), 0.0165, 0.03, 0.081, 0.004, 0.006);
    return g;
}

function buildPerfAtomizer(p) {
    const g = new THREE.Group();
    solid(g, glass(0xf4ecdc, 0.3), 0.024, 0.1, 0, 0.008, 0.008, 0, 0, 2);
    solid(g, liquid(0x9a5a22, 1), 0.0215, 0.082, 0.006, 0.006, 0.006, 0, 0, 1);
    put(g, new THREE.CylinderGeometry(0.0022, 0.0022, 0.09, 12), glass(0xffffff, 0.55), 0, 0.049, 0, 2);
    solid(g, metal('cap', 0xd4af37, 0.18), 0.0145, 0.018, 0.099, 0.002, 0.002);
    solid(g, metal('cap', 0xd4af37, 0.18), 0.0078, 0.014, 0.116, 0.003, 0.003);
    solid(g, std('nozzle', 0x1b1b1b, { roughness: 0.4 }), 0.0035, 0.01, 0.128, 0.001, 0.001);
    cylLabel(g, 0.0243, 0.05, p.label, 1.5, { bg: '#1c1c1f', fg: '#e8d8b4', accent: '#b8956a' });
    return g;
}

function buildPerfHex(p) {
    const g = new THREE.Group();
    const hex = (r, h, mat, y, order) => {
        const m = put(g, new THREE.CylinderGeometry(r, r, h, 6, 1), mat, 0, y, 0, order);
        m.rotation.y = Math.PI / 6;
        return m;
    };
    hex(0.042, 0.07, glass(0xe6f4f8, 0.3), 0.035, 2);
    hex(0.038, 0.058, liquid(0xa8d8d0, 1), 0.034, 1);
    hex(0.024, 0.008, metal('collar', 0xcfcfd6, 0.2), 0.074, 0);
    hex(0.0235, 0.036, metal('cap', 0xd4af37, 0.18), 0.095, 0);
    flatLabel(g, 0.036, 0.034, 0.0366, p.label, { bg: '#f3f8f8' });
    return g;
}

function buildRollOn(p) {
    const g = new THREE.Group();
    solid(g, glass(0xe9b46a, 0.4), 0.0135, 0.05, 0, 0.006, 0.006, 0, 0, 2);
    solid(g, liquid(0xb56a1c, 1), 0.0112, 0.04, 0.005, 0.005, 0.005, 0, 0, 1);
    solid(g, metal('collar', 0xcfcfd6, 0.2), 0.0085, 0.01, 0.049, 0.001, 0.001);
    put(g, new THREE.SphereGeometry(0.0068, 32, 24), metal('ball', 0xe8e8ee, 0.08), 0, 0.0615, 0);
    solid(g, metal('cap', 0xd4af37, 0.18), 0.0155, 0.032, 0, 0.003, 0.004, 0.042, 0);
    cylLabel(g, 0.0137, 0.026, p.label, 1.7);
    return g;
}

const BUILDERS = {
    serum: buildSerum,
    jar: buildJar,
    pump: buildPump,
    tube: buildTube,
    mask: buildMask,
    roller: buildRoller,
    lipstick: buildLipstick,
    mascara: buildMascara,
    palette: buildPalette,
    foundation: buildFoundation,
    compact: buildCompact,
    lipgloss: buildLipgloss,
    perfBox: buildPerfBox,
    perfSphere: buildPerfSphere,
    perfAtomizer: buildPerfAtomizer,
    perfHex: buildPerfHex,
    mist: buildMist,
    rollOn: buildRollOn,
};

// ---------- Общие функции для любой модели ----------
function tint(obj, matName, hex) {
    obj.traverse((c) => {
        if (c.isMesh)[].concat(c.material).forEach((m) => { if (m.name === matName && m.color) m.color.set(hex); });
    });
}

// Масштаб ~1 м по большей стороне, центр по XZ, низ на «полу»
function fitModel(obj) {
    obj.traverse((c) => {
        if (c.isMesh) {
            const mats = [].concat(c.material);
            c.castShadow = !mats[0].transparent;
            c.receiveShadow = true;
            mats.forEach((m) => (m.side = THREE.DoubleSide));
        }
    });
    const b1 = new THREE.Box3().setFromObject(obj);
    const s1 = b1.getSize(new THREE.Vector3());
    obj.userData.realSize = Math.max(s1.x, s1.y, s1.z); // размер в метрах до нормализации
    obj.userData.realH = s1.y;
    obj.scale.setScalar(1 / Math.max(s1.x, s1.y, s1.z));
    const b2 = new THREE.Box3().setFromObject(obj);
    const c2 = b2.getCenter(new THREE.Vector3());
    obj.position.x -= c2.x;
    obj.position.z -= c2.z;
    obj.position.y -= b2.min.y;
}

// Ставит камеру так, чтобы весь объём (Box3) поместился в кадр
function frameBox(cam, box, dir = new THREE.Vector3(0.55, 0.34, 0.78)) {
    const sph = box.getBoundingSphere(new THREE.Sphere());
    let dist = (sph.radius / Math.sin(THREE.MathUtils.degToRad(cam.fov / 2))) * 1.05;
    dist /= Math.min(1, cam.aspect);
    cam.position.copy(sph.center).addScaledVector(dir.clone().normalize(), dist);
    cam.lookAt(sph.center);
    return { pos: cam.position.clone(), target: sph.center.clone(), dist };
}

function frameCamera(cam, obj, dir) {
    return frameBox(cam, new THREE.Box3().setFromObject(obj), dir);
}

function setupRenderer(r) {
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    r.setClearColor(0x000000, 0);
}

function makeEnv(r) {
    const pm = new THREE.PMREMGenerator(r);
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    return tex;
}

// =====================================================================
//  ГЛАВНАЯ 3D-СЦЕНА (страница товара)
// =====================================================================
const container = $('canvas-container');
const overlay = $('overlay');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 100);
camera.position.set(1.2, 0.9, 2);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
setupRenderer(renderer);
container.appendChild(renderer.domElement);

scene.environment = makeEnv(renderer);
scene.environmentIntensity = 1;

// Освещение (без него модель была бы чёрной)
scene.add(new THREE.HemisphereLight(0xffffff, 0xf0d9e0, 0.35));
const sun = new THREE.DirectionalLight(0xffffff, 1.8);
sun.position.set(1.6, 2.6, 1.8);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -1, right: 1, top: 1, bottom: -1, near: 0.1, far: 8 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.003;
sun.shadow.radius = 4;
scene.add(sun);
const rim = new THREE.DirectionalLight(0xffe6ee, 0.8);
rim.position.set(-2, 1.5, -2);
scene.add(rim);

// Подиум и тень
const podium = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.7, 0.06, 96),
    std('podium', 0xf3e9e4, { roughness: 0.55 })
);
podium.position.y = -0.03;
podium.receiveShadow = true;
scene.add(podium);
const podiumRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.69, 0.006, 12, 120),
    metal('ringline', 0xd4af37, 0.25)
);
podiumRing.rotation.x = Math.PI / 2;
podiumRing.position.y = -0.002;
scene.add(podiumRing);

// Управление мышкой
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI / 2 - 0.02;
controls.autoRotate = true;
controls.autoRotateSpeed = 1.6;

let model = null;
let home = null;
let loadToken = 0;

// --- 3D-дополнения: рука для масштаба и горячие точки ---
let handGroup = null,
    tableMesh = null;
let hotEls = [],
    hotMeshes = [],
    hotFrame = 0;
const raycaster = new THREE.Raycaster();
const _v = new THREE.Vector3(),
    _w = new THREE.Vector3(),
    _d = new THREE.Vector3();

function resize() {
    const w = container.clientWidth,
        h = container.clientHeight;
    if (!w || !h) return; // блок скрыт
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(container);

(function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
    updateHotspots();
})();

function clearModel() {
    clearHotspots();
    if (!model) return;
    scene.remove(model);
    model.traverse((c) => {
        if (c.isMesh) {
            c.geometry.dispose();
            [].concat(c.material).forEach((m) => m.dispose());
        }
    });
    model = null;
}

function applyColor() {
    if (!model || !state.product) return;
    tint(model, state.product.colorMaterial, state.product.colors[state.colorIdx].hex);
}

function applyWireframe() {
    if (!model) return;
    model.traverse((c) => {
        if (c.isMesh)[].concat(c.material).forEach((m) => (m.wireframe = state.wire));
    });
}

// ---------- Автовращение (приостанавливается, пока открыта подсказка) ----------
function syncRotate() {
    const hold = hotEls.some((r) => r.hover || r.open);
    controls.autoRotate = state.rotate && !hold;
}

// ---------- Горячие точки ----------
function hotText(p, h) {
    if (h.inci) return p.inci ? 'Состав (INCI): ' + p.inci : '';
    if (h.spec) {
        const row = p.specs.find((x) => x[0] === h.spec);
        return row ? `${row[0]}: ${row[1]}` : '';
    }
    return h.text || '';
}

function clearHotspots() {
    hotEls = [];
    hotMeshes = [];
    $('hotspots').innerHTML = '';
    syncRotate();
}

function closeHot() {
    hotEls.forEach((r) => {
        r.open = false;
        r.el.classList.remove('hot--open');
    });
    syncRotate();
}

function buildHotspots(p) {
    clearHotspots();
    if (!model || model.userData.custom) return; // у своей модели координаты точек неизвестны
    const layer = $('hotspots');
    (HOT[p.shape] || []).forEach((h) => {
        const el = document.createElement('div');
        el.className = 'hot hot--hidden';
        el.innerHTML = `<button class="hot__dot" type="button" aria-label="${esc(h.title)}">+</button>
      <div class="hot__tip"><b>${esc(h.title)}</b><span>${esc(hotText(p, h))}</span></div>`;
        layer.appendChild(el);
        const rec = { el, local: new THREE.Vector3(...h.pos), hover: false, open: false, hidden: true };
        const dot = el.querySelector('.hot__dot');
        dot.addEventListener('pointerenter', () => {
            rec.hover = true;
            syncRotate();
        });
        dot.addEventListener('pointerleave', () => {
            rec.hover = false;
            syncRotate();
        });
        dot.addEventListener('click', (e) => {
            e.stopPropagation();
            const was = rec.open;
            closeHot();
            rec.open = !was;
            el.classList.toggle('hot--open', rec.open);
            syncRotate();
        });
        hotEls.push(rec);
    });
    model.traverse((c) => { if (c.isMesh && !c.material.transparent) hotMeshes.push(c); });
    layer.classList.toggle('hotspots--off', !state.hot);
    updateHotspots(true);
}

// Каждый кадр переносит 3D-точки на экран; раз в несколько кадров прячет те, что закрыты моделью
function updateHotspots(force = false) {
    if (!hotEls.length || !model || !state.hot) return;
    const w = container.clientWidth,
        h = container.clientHeight;
    if (!w || !h) return;
    hotFrame++;
    const check = force || hotFrame % 6 === 0;
    hotEls.forEach((r) => {
        _v.copy(r.local);
        model.localToWorld(_v);
        _w.copy(_v).project(camera);
        const x = (_w.x * 0.5 + 0.5) * w,
            y = (-_w.y * 0.5 + 0.5) * h;
        r.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        r.el.classList.toggle('hot--left', x > w * 0.58);
        r.el.classList.toggle('hot--down', y < h * 0.32);
        if (check) {
            _d.copy(_v).sub(camera.position);
            const dist = _d.length();
            raycaster.set(camera.position, _d.normalize());
            raycaster.far = dist;
            const hit = raycaster.intersectObjects(hotMeshes, false)[0];
            r.hidden = _w.z > 1 || !!(hit && hit.distance < dist - 0.035);
            r.el.classList.toggle('hot--hidden', r.hidden);
        }
    });
}
$('viewer').addEventListener('pointerdown', (e) => { if (!e.target.closest('.hot')) closeHot(); }, true);

// ---------- Режим «В руке»: модель в натуральную величину рядом с ладонью ----------
function buildHand() {
    const g = new THREE.Group();
    const skin = std('skin', 0xc98a6e, { roughness: 0.7 });
    put(g, rbox(0.085, 0.02, 0.092, 0.008), skin, 0, 0.01, 0); // ладонь
    put(g, rbox(0.058, 0.02, 0.08, 0.008), skin, 0, 0.01, 0.085); // запястье
    [
        [-0.032, 0.062, 0.0086],
        [-0.0105, 0.07, 0.0088],
        [0.0105, 0.064, 0.0086],
        [0.032, 0.05, 0.0078]
    ].forEach(([x, len, r]) => {
        const f = put(g, new THREE.CapsuleGeometry(r, len, 8, 16), skin, x, r, -0.04 - (len + 2 * r) / 2);
        f.rotation.x = Math.PI / 2;
    });
    const th = new THREE.Group(); // большой палец
    th.position.set(0.04, 0.0098, -0.002);
    th.rotation.y = -0.75;
    const tf = put(th, new THREE.CapsuleGeometry(0.0098, 0.04, 8, 16), skin, 0, 0, -0.03);
    tf.rotation.x = Math.PI / 2;
    g.add(th);
    g.traverse((c) => {
        if (c.isMesh) {
            c.castShadow = true;
            c.receiveShadow = true;
        }
    });
    return g;
}

function attachHand() {
    if (!model) return;
    if (!handGroup) handGroup = buildHand();
    const k = 1 / model.userData.realSize; // сколько «единиц сцены» в одном метре
    handGroup.scale.setScalar(k);
    handGroup.position.set(0, -0.02 * k, 0); // верх ладони = пол, на котором стоит товар
    scene.add(handGroup);
    if (!tableMesh) {
        tableMesh = new THREE.Mesh(new THREE.CircleGeometry(1, 96), std('table', 0xd9c2c6, { roughness: 0.9 }));
        tableMesh.rotation.x = -Math.PI / 2;
        tableMesh.receiveShadow = true;
    }
    tableMesh.scale.setScalar(0.34 * k);
    tableMesh.position.y = -0.0205 * k;
    scene.add(tableMesh);
    podium.visible = false;
    podiumRing.visible = false;
}

function detachHand() {
    if (handGroup) scene.remove(handGroup);
    if (tableMesh) scene.remove(tableMesh);
    podium.visible = true;
    podiumRing.visible = true;
}

function setHand(on) {
    state.hand = on;
    $('handBtn').classList.toggle('chip--on', on);
    if (on) attachHand();
    else detachHand();
    if (model) reframe();
    updateHint();
}

function reframe() {
    const box = new THREE.Box3().setFromObject(model);
    if (state.hand && handGroup) {
        // в кадр берём ладонь, пальцы и начало запястья (не весь «стол»)
        const k = handGroup.scale.x;
        box.union(new THREE.Box3(new THREE.Vector3(-0.07 * k, -0.02 * k, -0.15 * k), new THREE.Vector3(0.085 * k, 0, 0.06 * k)));
    }
    home = frameBox(camera, box, state.hand ? new THREE.Vector3(0.25, 0.78, 0.6) : undefined);
    controls.target.copy(home.target);
    controls.minDistance = home.dist * 0.35;
    controls.maxDistance = home.dist * 2.5;
    controls.update();
}

function updateHint() {
    const el = $('hint');
    if (state.hand && model) {
        const cm = (model.userData.realH * 100).toFixed(1).replace('.', ',');
        el.textContent = `Масштаб 1:1. Высота товара ≈ ${cm} см, рядом ладонь для сравнения.`;
    } else {
        el.textContent = 'ЛКМ — вращать · колесо — приблизить · ПКМ — сдвинуть · «+» — подсказки';
    }
}

function placeModel(obj, custom = false) {
    fitModel(obj);
    obj.userData.custom = custom;
    if (custom) {
        // у своей модели настоящий размер неизвестен: берём sizeM из товара (метры) или 12 см
        obj.userData.realSize = obj.userData.realH = (state.product && state.product.sizeM) || 0.12;
    }
    scene.add(obj);
    model = obj;
    resize();
    if (state.hand) attachHand();
    reframe();
    overlay.hidden = true;
    applyColor();
    applyWireframe();
    buildHotspots(state.product);
    updateHint();
}

function loadProductModel(p) {
    const token = ++loadToken;
    clearModel();
    overlay.hidden = false;
    overlay.textContent = 'Загрузка 3D-модели…';

    const fallback = () => token === loadToken && placeModel(BUILDERS[p.shape](p));
    if (!p.obj) return fallback();

    const loadObj = (materials) => {
        const loader = new OBJLoader();
        if (materials) loader.setMaterials(materials);
        loader.load(
            MODEL_PATH + p.obj,
            (obj) => {
                if (token !== loadToken) return;
                if (!materials) {
                    obj.traverse((c) => { if (c.isMesh) c.material = new THREE.MeshStandardMaterial({ color: 0xcccccc }); });
                }
                placeModel(obj, true);
            },
            undefined,
            fallback // файла нет — рисуем встроенную модель
        );
    };

    if (p.mtl) {
        new MTLLoader().setPath(MODEL_PATH).load(
            p.mtl,
            (m) => {
                if (token !== loadToken) return;
                m.preload();
                loadObj(m);
            },
            undefined,
            () => token === loadToken && loadObj()
        );
    } else {
        loadObj();
    }
}

// =====================================================================
//  3D-ПРЕВЬЮ ДЛЯ КАРТОЧЕК (рендерим каждую модель в картинку)
// =====================================================================
const thumbCache = new Map(); // "id:индекс цвета" -> картинка
const thumbFailed = new Set();
let thumbEnv = null;
let heroDone = false;
const tkey = (id, ci) => id + ':' + ci;

// Один общий «фотоаппарат» для всех превью
function ensureThumbEnv() {
    if (thumbEnv) return thumbEnv;
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setPixelRatio(1);
    r.setSize(440, 440, false);
    setupRenderer(r);

    const sc = new THREE.Scene();
    sc.environment = makeEnv(r);
    sc.add(new THREE.HemisphereLight(0xffffff, 0xf0d9e0, 0.4));
    const key = new THREE.DirectionalLight(0xffffff, 1.7);
    key.position.set(1.6, 2.6, 1.8);
    sc.add(key);
    const back = new THREE.DirectionalLight(0xffe6ee, 0.8);
    back.position.set(-2, 1.5, -2);
    sc.add(back);

    // мягкая тень под товаром
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d');
    const grd = x.createRadialGradient(64, 64, 4, 64, 64, 62);
    grd.addColorStop(0, 'rgba(60,20,40,0.38)');
    grd.addColorStop(1, 'rgba(60,20,40,0)');
    x.fillStyle = grd;
    x.fillRect(0, 0, 128, 128);
    const blob = new THREE.Mesh(
        new THREE.PlaneGeometry(1.1, 1.1),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })
    );
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = 0.002;
    sc.add(blob);

    thumbEnv = { r, sc, cam: new THREE.PerspectiveCamera(30, 1, 0.01, 50) };
    return thumbEnv;
}

// Рисует товар выбранного цвета в картинку (результат запоминается)
function renderThumb(p, ci = 0) {
    const k = tkey(p.id, ci);
    if (thumbCache.has(k)) return thumbCache.get(k);
    const { r, sc, cam } = ensureThumbEnv();
    const obj = BUILDERS[p.shape](p);
    tint(obj, p.colorMaterial, p.colors[ci].hex);
    fitModel(obj);
    sc.add(obj);
    frameCamera(cam, obj, new THREE.Vector3(0.5, 0.3, 0.82));
    r.render(sc, cam);
    const url = r.domElement.toDataURL('image/png');
    sc.remove(obj);
    obj.traverse((m) => {
        if (m.isMesh) {
            m.geometry.dispose();
            [].concat(m.material).forEach((mt) => mt.dispose());
        }
    });
    thumbCache.set(k, url);
    return url;
}

function safeThumb(p, ci) {
    try { renderThumb(p, ci); } catch (e) {
        thumbFailed.add(p.id);
        console.warn('Превью не создано:', p.name, e);
    }
}

// Картинка, пустой «скелетон» (пока рисуется) или значок (если WebGL не сработал)
function thumbInner(p, ci = 0) {
    const k = tkey(p.id, ci);
    if (thumbCache.has(k)) return `<img src="${thumbCache.get(k)}" alt="${esc(p.name)}" />`;
    if (thumbFailed.has(p.id)) return `<span class="ph">${CAT_ICON[p.cat]}</span>`;
    return '<span class="skel"></span>';
}

function fillHero() {
    const ids = [1, 13, 7];
    if (heroDone || !ids.every((i) => thumbCache.has(tkey(i, 0)))) return;
    heroDone = true;
    $('heroImg').innerHTML = ids.map((i) => `<img src="${thumbCache.get(tkey(i, 0))}" alt="" />`).join('');
}

async function generateThumbs() {
    const first = [1, 13, 7]; // сначала те, что на главном баннере
    const order = [...first, ...PRODUCTS.map((p) => p.id).filter((i) => !first.includes(i))];
    for (const id of order) {
        const p = findP(id);
        safeThumb(p, 0);
        document.querySelectorAll(`[data-thumb="${id}"][data-ci="0"]`).forEach((el) => (el.innerHTML = thumbInner(p, 0)));
        fillHero();
        await new Promise((res) => setTimeout(res, 0)); // даём странице «дышать»
    }
}

// =====================================================================
//  НАВИГАЦИЯ
// =====================================================================
function showView(name, navKey) {
    state.view = name;
    document.querySelectorAll('.view').forEach((v) => (v.hidden = v.id !== 'view-' + name));
    document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === navKey));
    window.scrollTo({ top: 0 });
    if (name === 'product') resize();
}

function goCatalog(cat) {
    state.cat = cat;
    showView('catalog', cat === 'fav' ? null : cat);
    renderCatalog();
}

document.querySelectorAll('#nav a').forEach((a) => {
    a.addEventListener('click', (e) => {
        e.preventDefault();
        if (a.dataset.nav === 'contacts') showView('contacts', 'contacts');
        else goCatalog(a.dataset.nav);
    });
});
$('logo').addEventListener('click', () => goCatalog('all'));
$('favNavBtn').addEventListener('click', () => goCatalog('fav'));
$('cartBtn').addEventListener('click', () => {
    renderCart();
    showView('cart', null);
});
$('backBtn').addEventListener('click', () => goCatalog(state.cat));
$('heroBtn').addEventListener('click', () => $('pills').scrollIntoView({ behavior: 'smooth', block: 'start' }));

// =====================================================================
//  КОРЗИНА И ИЗБРАННОЕ (логика)
// =====================================================================
function updateBadges() {
    $('cartCount').textContent = state.cart.reduce((s, i) => s + i.qty, 0);
    $('favCount').textContent = state.favs.length;
}

function addToCart(id, colorName, qty) {
    const item = state.cart.find((i) => i.id === id && i.color === colorName);
    if (item) item.qty = Math.min(99, item.qty + qty);
    else state.cart.push({ id, color: colorName, qty });
    save();
    updateBadges();
    toast(`Добавлено в корзину: ${findP(id).name} (${colorName}) × ${qty}`);
}

function toggleFav(id) {
    const i = state.favs.indexOf(id);
    if (i >= 0) state.favs.splice(i, 1);
    else state.favs.push(id);
    save();
    toast(i >= 0 ? 'Удалено из избранного' : 'Добавлено в избранное');
    refreshViews();
}

function refreshViews() {
    updateBadges();
    renderCatalog(false);
    if (state.view === 'product' && state.product) {
        renderInfo();
        renderRelated(state.product);
    }
}

// =====================================================================
//  КАТАЛОГ
// =====================================================================
function cardHTML(p, i = 0, animate = false) {
    const sale = Math.round((1 - p.price / p.oldPrice) * 100);
    const fav = state.favs.includes(p.id);
    return `
    <article class="card ${animate ? 'card--in' : ''}" data-id="${p.id}" style="--i:${Math.min(i, 12)}">
      <div class="card__img cat-${p.cat}" data-act="open">
        <div class="thumbbox" data-thumb="${p.id}" data-ci="0">${thumbInner(p, 0)}</div>
        ${p.badge ? `<span class="tag">${p.badge}</span>` : ''}
        <span class="tag tag--sale">−${sale}%</span>
      </div>
      <div class="card__cat">${CATEGORY_NAMES[p.cat]}</div>
      <h3 data-act="open">${p.name}</h3>
      <div class="card__rating">★ ${ratingOf(p)} <span>(${reviewCount(p)})</span></div>
      <div class="card__price">${money(p.price)}<s>${money(p.oldPrice)}</s></div>
      <div class="card__actions">
        <button class="btn btn--ghost" data-act="open">3D-обзор</button>
        <button class="btn btn--primary" data-act="add">В корзину</button>
        <button class="btn btn--icon ${fav ? 'btn--fav' : ''}" data-act="fav" aria-label="В избранное">${fav ? '♥' : '♡'}</button>
      </div>
    </article>`;
}

function renderPills() {
  const items = [['all', 'Все', PRODUCTS.length], ['face', 'Уход за лицом', 6], ['makeup', 'Макияж', 6], ['perfume', 'Парфюм', 6], ['fav', '♥ Избранное', state.favs.length]];
  $('pills').innerHTML = items.map(([k, name, n]) =>
    `<button class="pillf ${state.cat === k ? 'pillf--on' : ''}" data-pill="${k}">${name}<small>${n}</small></button>`).join('');
}
$('pills').addEventListener('click', (e) => {
  const b = e.target.closest('[data-pill]');
  if (b) goCatalog(b.dataset.pill);
});

function renderCatalog(animate = true) {
  const titles = { all: 'Весь каталог', fav: 'Избранное', ...CATEGORY_NAMES };
  $('catalogTitle').textContent = titles[state.cat];
  $('hero').hidden = !(state.cat === 'all' && !state.search);

  let list = PRODUCTS.filter((p) => {
    if (state.cat === 'fav') return state.favs.includes(p.id);
    return state.cat === 'all' || p.cat === state.cat;
  });
  const q = state.search.trim().toLowerCase();
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q));

  if (state.sort === 'cheap') list.sort((a, b) => a.price - b.price);
  if (state.sort === 'expensive') list.sort((a, b) => b.price - a.price);
  if (state.sort === 'rating') list.sort((a, b) => Number(ratingOf(b)) - Number(ratingOf(a)));

  $('catalogCount').textContent = `Найдено: ${list.length} ${plural(list.length, ['товар', 'товара', 'товаров'])}`;
  $('grid').innerHTML = list.map((p, i) => cardHTML(p, i, animate)).join('');
  $('empty').hidden = list.length > 0;
  $('empty').textContent = state.cat === 'fav' ? 'В избранном пока пусто' : 'Ничего не найдено';
  renderPills();
}

function cardClick(e) {
  const el = e.target.closest('[data-act]');
  const card = e.target.closest('.card');
  if (!el || !card) return;
  const id = Number(card.dataset.id);
  const p = findP(id);
  if (el.dataset.act === 'open') openProduct(id);
  if (el.dataset.act === 'add') addToCart(id, p.colors[0].name, 1);
  if (el.dataset.act === 'fav') toggleFav(id);
}
$('grid').addEventListener('click', cardClick);
$('related').addEventListener('click', cardClick);

$('search').addEventListener('input', (e) => { state.search = e.target.value; renderCatalog(false); });
$('sort').addEventListener('change', (e) => { state.sort = e.target.value; renderCatalog(); });

// =====================================================================
//  СТРАНИЦА ТОВАРА
// =====================================================================
function openProduct(id) {
  const p = findP(id);
  state.product = p;
  state.colorIdx = 0;
  state.qty = 1;
  state.wire = false;
  state.hand = false;
  detachHand();
  $('handBtn').classList.remove('chip--on');
  $('wireBtn').classList.remove('chip--on');
  $('viewer').className = 'viewer cat-' + p.cat;
  $('crumbs').textContent = `Косметика / ${CATEGORY_NAMES[p.cat]} / ${p.name}`;
  showView('product', p.cat);
  renderInfo();
  renderRelated(p);
  renderReviews();
  loadProductModel(p);
}

function renderRelated(p) {
  const list = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 3);
  $('related').innerHTML = `<h2>Вам также понравится</h2><div class="grid">${list.map((x, i) => cardHTML(x, i, true)).join('')}</div>`;
}

function renderInfo() {
  const p = state.product;
  const c = p.colors[state.colorIdx];
  const discount = Math.round((1 - p.price / p.oldPrice) * 100);
  const fav = state.favs.includes(p.id);

  $('info').innerHTML = `
    <div class="brand">${p.brand} · ${CATEGORY_NAMES[p.cat]}</div>
    <h1>${p.name}</h1>
    <div class="rating rating--link" data-act="reviews">★ ${ratingOf(p)} <span>(${reviewCount(p)} ${plural(reviewCount(p), REV_FORMS)})</span></div>
    <div class="price">
      <span class="price__now">${money(p.price)}</span>
      <span class="price__old">${money(p.oldPrice)}</span>
      <span class="price__badge">−${discount}%</span>
    </div>
    <p class="info__desc">${p.desc}</p>
    <div class="stock">● В наличии · доставка бесплатно от ${money(FREE_FROM)}</div>

    <div class="block">
      <div class="block__title">${p.colorLabel}: <b>${c.name}</b></div>
      <div class="swatches">
        ${p.colors.map((col, i) => `
          <button class="swatch ${i === state.colorIdx ? 'swatch--on' : ''}" data-act="color" data-i="${i}"
                  title="${col.name}" aria-label="${col.name}" style="background:${col.hex}"></button>`).join('')}
      </div>
    </div>

    <div class="block buy">
      <div class="qty">
        <button data-act="minus">−</button><span>${state.qty}</span><button data-act="plus">+</button>
      </div>
      <button class="btn btn--primary" data-act="add">В корзину · ${money(p.price * state.qty)}</button>
      <button class="btn btn--icon ${fav ? 'btn--fav' : ''}" data-act="fav" aria-label="В избранное">${fav ? '♥' : '♡'}</button>
    </div>

    <table class="specs">
      ${p.specs.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
    </table>`;
}

$('info').addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const p = state.product;
  switch (el.dataset.act) {
    case 'color': state.colorIdx = Number(el.dataset.i); applyColor(); break;
    case 'minus': state.qty = Math.max(1, state.qty - 1); break;
    case 'plus': state.qty = Math.min(20, state.qty + 1); break;
    case 'add': addToCart(p.id, p.colors[state.colorIdx].name, state.qty); break;
    case 'fav': toggleFav(p.id); return; // toggleFav сам перерисует страницу
    case 'reviews': $('reviews').scrollIntoView({ behavior: 'smooth', block: 'start' }); return;
  }
  renderInfo();
});

// Кнопки 3D-вьювера
$('rotateBtn').addEventListener('click', (e) => {
  state.rotate = !state.rotate;
  syncRotate();
  e.currentTarget.classList.toggle('chip--on', state.rotate);
});
$('handBtn').addEventListener('click', () => setHand(!state.hand));
$('hotBtn').addEventListener('click', (e) => {
  state.hot = !state.hot;
  $('hotspots').classList.toggle('hotspots--off', !state.hot);
  e.currentTarget.classList.toggle('chip--on', state.hot);
  if (!state.hot) { hotEls.forEach((r) => { r.hover = false; }); closeHot(); }
});
$('wireBtn').addEventListener('click', (e) => {
  state.wire = !state.wire;
  applyWireframe();
  e.currentTarget.classList.toggle('chip--on', state.wire);
});
$('resetBtn').addEventListener('click', () => {
  if (!home) return;
  camera.position.copy(home.pos);
  controls.target.copy(home.target);
  controls.update();
});

// =====================================================================
//  КОРЗИНА (страница)
// =====================================================================
// Расчёт суммы: товары, скидка по промокоду, доставка
function calc(method = 'courier') {
  const items = state.cart.map((i) => ({ ...i, p: findP(i.id) })).filter((i) => i.p);
  const sub = items.reduce((t, i) => t + i.p.price * i.qty, 0);
  const promo = state.promo ? PROMOS[state.promo] : null;
  const discount = promo && promo.type === 'percent' ? Math.round((sub * promo.value) / 100) : 0;
  const after = sub - discount;
  const freeShip = (promo && promo.type === 'ship') || after >= FREE_FROM || method === 'pickup';
  const delivery = !items.length || freeShip ? 0 : DELIVERY_FEE;
  return { items, sub, discount, after, delivery, freeShip, promo, total: after + delivery, left: Math.max(0, FREE_FROM - after) };
}

const colorIdx = (p, name) => Math.max(0, p.colors.findIndex((c) => c.name === name));

// Превью товара именно в выбранном цвете
function cartThumb(p, colorName) {
  const ci = colorIdx(p, colorName);
  safeThumb(p, ci);
  return `<div class="thumbbox" data-thumb="${p.id}" data-ci="${ci}">${thumbInner(p, ci)}</div>`;
}

function sumLines(c) {
  return `
    <div class="sumlines">
      <div><span>Товары</span><span>${money(c.sub)}</span></div>
      ${c.discount ? `<div class="sumlines__disc"><span>Промокод ${esc(state.promo)}</span><span>−${money(c.discount)}</span></div>` : ''}
      <div><span>Доставка</span><span>${c.delivery ? money(c.delivery) : 'бесплатно'}</span></div>
      <div class="sumlines__total"><span>Итого</span><span>${money(c.total)}</span></div>
    </div>`;
}

function renderCart() {
  const c = calc();
  if (!c.items.length) {
    $('cartBox').innerHTML = `
      <p class="empty">Корзина пуста</p>
      <div style="text-align:center"><button class="btn btn--primary" data-act="shop" style="flex:none">Перейти в каталог</button></div>`;
    return;
  }
  const pct = Math.min(100, Math.round((c.after / FREE_FROM) * 100));
  const rows = c.items.map((i) => {
    const ci = colorIdx(i.p, i.color);
    return `
      <div class="cart-row" data-id="${i.id}" data-color="${esc(i.color)}">
        <div class="cart-row__img cat-${i.p.cat}">${cartThumb(i.p, i.color)}</div>
        <div>
          <div class="cart-row__name" data-act="open">${i.p.name}</div>
          <div class="cart-row__color"><span class="dot" style="background:${i.p.colors[ci].hex}"></span>${i.p.colorLabel}: ${esc(i.color)} · ${money(i.p.price)}</div>
        </div>
        <div class="qty"><button data-act="dec">−</button><span>${i.qty}</span><button data-act="inc">+</button></div>
        <div class="cart-row__sum">${money(i.p.price * i.qty)}</div>
        <button class="del" data-act="del" aria-label="Удалить">✕</button>
      </div>`;
  }).join('');

  $('cartBox').innerHTML = `
    <div class="cart-layout">
      <div>${rows}<button class="btn btn--ghost cart-clear" data-act="clear">Очистить корзину</button></div>
      <aside class="cart-side">
        <div class="ship ${c.freeShip ? 'ship--ok' : ''}">
          <div class="ship__text">${c.freeShip ? '🎉 Доставка бесплатная' : `Добавьте ещё <b>${money(c.left)}</b>, и доставка будет бесплатной`}</div>
          <div class="ship__bar"><i style="width:${c.freeShip ? 100 : pct}%"></i></div>
        </div>
        <div class="promo">
          <label for="promoInput">Промокод</label>
          ${c.promo
            ? `<div class="promo__ok"><span>✓ <b>${esc(state.promo)}</b>: ${c.promo.text}</span><button data-act="promoDel" aria-label="Убрать промокод">✕</button></div>`
            : `<div class="promo__row"><input id="promoInput" placeholder="Например, LUMIERE10" value="${esc(state.promoDraft)}" autocomplete="off" /><button class="btn btn--ghost" data-act="promoApply">Применить</button></div>
               <p class="promo__hint">Попробуйте: LUMIERE10, NEWYEAR или FREESHIP</p>`}
        </div>
        ${sumLines(c)}
        <button class="btn btn--primary cart-go" data-act="checkout">Оформить заказ</button>
      </aside>
    </div>`;
}

function applyPromo() {
  const code = (state.promoDraft || '').trim().toUpperCase();
  if (!code) return toast('Введите промокод');
  if (!PROMOS[code]) return toast('Такого промокода нет');
  state.promo = code;
  state.promoDraft = '';
  save();
  toast(`Промокод применён: ${PROMOS[code].text}`);
  renderCart();
}

$('cartBox').addEventListener('input', (e) => { if (e.target.id === 'promoInput') state.promoDraft = e.target.value; });
$('cartBox').addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'promoInput') { e.preventDefault(); applyPromo(); } });
$('cartBox').addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  const row = e.target.closest('.cart-row');
  const item = row && state.cart.find((i) => i.id === Number(row.dataset.id) && i.color === row.dataset.color);

  if (act === 'shop') return goCatalog('all');
  if (act === 'open' && item) return openProduct(item.id);
  if (act === 'promoApply') return applyPromo();
  if (act === 'promoDel') { state.promo = null; save(); toast('Промокод убран'); return renderCart(); }
  if (act === 'checkout') return openCheckout();
  if (act === 'inc' && item) item.qty = Math.min(99, item.qty + 1);
  if (act === 'dec' && item) item.qty = Math.max(1, item.qty - 1);
  if (act === 'del' && item) state.cart = state.cart.filter((i) => i !== item);
  if (act === 'clear') state.cart = [];
  save();
  updateBadges();
  renderCart();
});

// =====================================================================
//  ОФОРМЛЕНИЕ ЗАКАЗА
// =====================================================================
function openCheckout() {
  if (!calc().items.length) return toast('Корзина пуста');
  state.co = state.co || { name: '', phone: '', address: '', comment: '', delivery: 'courier', pay: 'cash' };
  showView('checkout', null);
  renderCheckout();
}

function renderCheckout() {
  const co = state.co;
  const choice = (name, value, title, sub) => `
    <label class="choice__item">
      <input type="radio" name="${name}" value="${value}" ${co[name] === value ? 'checked' : ''} />
      <span><b>${title}</b><small>${sub}</small></span>
    </label>`;
  $('checkoutBox').innerHTML = `
    <form class="co-form" id="coForm" novalidate>
      <h3>Контактные данные</h3>
      <label class="field"><span>Имя *</span>
        <input id="coName" value="${esc(co.name)}" placeholder="Как к вам обращаться" autocomplete="name" />
        <small class="field__err" data-err="name"></small></label>
      <label class="field"><span>Телефон *</span>
        <input id="coPhone" type="tel" value="${esc(co.phone)}" placeholder="+996 555 12-34-56" autocomplete="tel" />
        <small class="field__err" data-err="phone"></small></label>

      <h3>Получение</h3>
      <div class="choice">
        ${choice('delivery', 'courier', 'Курьером по Бишкеку', `1–2 дня · ${money(DELIVERY_FEE)}, бесплатно от ${money(FREE_FROM)}`)}
        ${choice('delivery', 'pickup', 'Самовывоз', 'пр. Чуй, 100 · бесплатно, готов через 2 часа')}
      </div>
      <label class="field" id="coAddrField" ${co.delivery === 'pickup' ? 'hidden' : ''}><span>Адрес доставки *</span>
        <input id="coAddress" value="${esc(co.address)}" placeholder="Улица, дом, квартира" autocomplete="street-address" />
        <small class="field__err" data-err="address"></small></label>
      <label class="field"><span>Комментарий к заказу</span>
        <textarea id="coComment" rows="2" placeholder="Например, позвонить за час до доставки">${esc(co.comment)}</textarea></label>

      <h3>Оплата</h3>
      <div class="choice">
        ${choice('pay', 'cash', 'Наличными при получении', 'Оплата курьеру или в магазине')}
        ${choice('pay', 'card', 'Картой при получении', 'Терминал есть у курьера и в магазине')}
      </div>
      <button class="btn btn--primary co-submit" type="submit">Подтвердить заказ</button>
      <button class="back" type="button" data-act="coBack">← Вернуться в корзину</button>
    </form>
    <aside class="co-sum" id="coSum"></aside>`;
  renderCheckoutSum();
}

function renderCheckoutSum() {
  const c = calc(state.co.delivery);
  $('coSum').innerHTML = `
    <h3>Ваш заказ</h3>
    ${c.items.map((i) => `
      <div class="mini">
        <div class="mini__img cat-${i.p.cat}">${cartThumb(i.p, i.color)}</div>
        <div class="mini__txt"><b>${i.p.name}</b>
          <span><i class="dot" style="background:${i.p.colors[colorIdx(i.p, i.color)].hex}"></i>${esc(i.color)} × ${i.qty}</span></div>
        <div class="mini__sum">${money(i.p.price * i.qty)}</div>
      </div>`).join('')}
    ${sumLines(c)}`;
}

function validateCheckout() {
  const co = state.co, err = {};
  if (co.name.trim().length < 2) err.name = 'Введите имя';
  const digits = co.phone.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 13) err.phone = 'Введите корректный номер телефона';
  if (co.delivery === 'courier' && co.address.trim().length < 5) err.address = 'Укажите адрес доставки';
  document.querySelectorAll('#coForm [data-err]').forEach((el) => {
    el.textContent = err[el.dataset.err] || '';
    el.closest('.field').classList.toggle('field--bad', !!err[el.dataset.err]);
  });
  return err;
}

$('checkoutBox').addEventListener('input', (e) => {
  const map = { coName: 'name', coPhone: 'phone', coAddress: 'address', coComment: 'comment' };
  if (map[e.target.id]) {
    state.co[map[e.target.id]] = e.target.value;
    const f = e.target.closest('.field');
    if (f) { f.classList.remove('field--bad'); const er = f.querySelector('.field__err'); if (er) er.textContent = ''; }
  }
});
$('checkoutBox').addEventListener('change', (e) => {
  if (e.target.name === 'delivery' || e.target.name === 'pay') {
    state.co[e.target.name] = e.target.value;
    $('coAddrField').hidden = state.co.delivery === 'pickup';
    renderCheckoutSum();
  }
});
$('checkoutBox').addEventListener('click', (e) => {
  if (e.target.closest('[data-act="coBack"]')) { renderCart(); showView('cart', null); }
});
$('checkoutBox').addEventListener('submit', (e) => {
  e.preventDefault();
  const err = validateCheckout();
  const first = Object.keys(err)[0];
  if (first) {
    toast('Проверьте выделенные поля');
    const ids = { name: 'coName', phone: 'coPhone', address: 'coAddress' };
    $(ids[first]).focus();
    return;
  }
  placeOrder();
});

function placeOrder() {
  const co = state.co, c = calc(co.delivery);
  const order = {
    id: 'LM-' + Math.floor(10000 + Math.random() * 90000),
    date: new Date().toISOString(),
    name: co.name.trim(), phone: co.phone.trim(),
    method: co.delivery, pay: co.pay, comment: co.comment.trim(),
    address: co.delivery === 'courier' ? co.address.trim() : 'Самовывоз: г. Бишкек, пр. Чуй, 100',
    items: c.items.map((i) => ({ id: i.id, color: i.color, qty: i.qty })),
    sub: c.sub, discount: c.discount, fee: c.delivery, total: c.total, promo: state.promo,
  };
  try {
    const all = load('orders', []);
    all.unshift(order);
    localStorage.setItem('orders', JSON.stringify(all.slice(0, 20)));
  } catch { /* localStorage недоступен */ }
  const lines = { sub: c.sub, discount: c.discount, delivery: c.delivery, total: c.total };
  const items = c.items;
  state.cart = [];
  state.promo = null;
  state.co.comment = '';
  save();
  updateBadges();
  renderSuccess(order, items, lines);
  showView('success', null);
}

function renderSuccess(order, items, c) {
  $('successBox').innerHTML = `
    <div class="success">
      <div class="success__icon">✓</div>
      <h2>Спасибо, ${esc(order.name)}!</h2>
      <p class="success__num">Заказ <b>№${order.id}</b> оформлен</p>
      <p class="success__sub">Мы позвоним на ${esc(order.phone)} для подтверждения.</p>
      <div class="success__card">
        ${items.map((i) => `
          <div class="mini">
            <div class="mini__img cat-${i.p.cat}">${cartThumb(i.p, i.color)}</div>
            <div class="mini__txt"><b>${i.p.name}</b>
              <span><i class="dot" style="background:${i.p.colors[colorIdx(i.p, i.color)].hex}"></i>${esc(i.color)} × ${i.qty}</span></div>
            <div class="mini__sum">${money(i.p.price * i.qty)}</div>
          </div>`).join('')}
        ${sumLines({ ...c })}
        <div class="success__meta">
          <div><span>Получение</span><b>${esc(order.address)}</b></div>
          <div><span>Оплата</span><b>${order.pay === 'cash' ? 'Наличными при получении' : 'Картой при получении'}</b></div>
          ${order.comment ? `<div><span>Комментарий</span><b>${esc(order.comment)}</b></div>` : ''}
        </div>
      </div>
      <button class="btn btn--primary" data-act="shop" style="flex:none">Продолжить покупки</button>
    </div>`;
}
$('successBox').addEventListener('click', (e) => { if (e.target.closest('[data-act="shop"]')) goCatalog('all'); });

// =====================================================================
//  ОТЗЫВЫ
// =====================================================================
function seededReviews(p) {
  const pool = REVIEW_TEXT[p.cat];
  return [0, 1, 2].map((k) => {
    const [rating, text] = pool[(p.id + k * 2) % pool.length];
    return {
      name: REVIEW_NAMES[(p.id * 3 + k * 5) % REVIEW_NAMES.length], rating, text,
      date: new Date(Date.now() - (4 + ((p.id * 7 + k * 13) % 50)) * 86400000).toISOString(),
    };
  });
}

function renderReviews() {
  const p = state.product;
  if (!p) return;
  const list = [...userReviews(p).slice().reverse(), ...seededReviews(p)];
  const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
  $('reviews').innerHTML = `
    <div class="reviews__head">
      <h2>Отзывы</h2>
      <div class="reviews__avg"><b>${ratingOf(p)}</b><span>из 5 · ${reviewCount(p)} ${plural(reviewCount(p), REV_FORMS)}</span></div>
    </div>
    <div class="reviews__grid">
      <div class="reviews__list">
        ${list.map((r) => `
          <article class="review">
            <div class="review__top"><b>${esc(r.name)}</b><span class="review__stars">${stars(r.rating)}</span></div>
            <p>${esc(r.text)}</p>
            <time>${fmtDate(r.date)}</time>
          </article>`).join('')}
      </div>
      <form class="review-form" id="reviewForm" novalidate>
        <h3>Оставить отзыв</h3>
        <div class="stars" aria-label="Оценка">
          ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="star ${n <= state.star ? 'star--on' : ''}" data-star="${n}" aria-label="Оценка ${n}">★</button>`).join('')}
        </div>
        <input id="rvName" placeholder="Ваше имя" maxlength="40" />
        <textarea id="rvText" rows="4" placeholder="Расскажите о товаре…" maxlength="500"></textarea>
        <button class="btn btn--primary" type="submit">Отправить отзыв</button>
      </form>
    </div>`;
}

$('reviews').addEventListener('click', (e) => {
  const b = e.target.closest('[data-star]');
  if (!b) return;
  state.star = Number(b.dataset.star);
  $('reviews').querySelectorAll('.star').forEach((x) => x.classList.toggle('star--on', Number(x.dataset.star) <= state.star));
});
$('reviews').addEventListener('submit', (e) => {
  e.preventDefault();
  const p = state.product;
  const name = $('rvName').value.trim(), text = $('rvText').value.trim();
  if (name.length < 2) { toast('Введите имя'); return $('rvName').focus(); }
  if (text.length < 5) { toast('Напишите хотя бы пару слов об отзыве'); return $('rvText').focus(); }
  state.reviews[p.id] = [...userReviews(p), { name, rating: state.star, text, date: new Date().toISOString() }];
  state.star = 5;
  save();
  toast('Спасибо за отзыв!');
  renderReviews();
  renderInfo();
});

// =====================================================================
//  КОНТАКТЫ
// =====================================================================
$('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  toast(`Спасибо, ${$('cName').value}! Сообщение отправлено`);
  e.target.reset();
});

// =====================================================================
//  СТАРТ
// =====================================================================
updateBadges();
goCatalog('all');
generateThumbs().catch((e) => console.warn('Превью не созданы:', e));