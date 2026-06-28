const PRODUCTS = [
  {
    id: 1,
    name: "VARTA BLUE DYNAMIC B31",
    capacity: "45 Ач",
    size: "238×129×227 мм",
    price: 60000,
    oldPrice: 65000,
    brand: "VARTA",
    img: "https://akb-help.kz/wp-content/uploads/2019/07/varta-blue-dynamic-b31-45ah.jpg"
  },
  {
    id: 2,
    name: "VARTA BLUE DYNAMIC D24",
    capacity: "60 Ач",
    size: "242×175×190 мм",
    price: 70000,
    oldPrice: 75000,
    brand: "VARTA",
    img: "https://akb-help.kz/wp-content/uploads/2019/07/varta-blue-dynamic-d24-60ah.jpg"
  },
  {
    id: 3,
    name: "GIGAWATT G60R",
    capacity: "60 Ач",
    size: "242×175×190 мм",
    price: 58000,
    oldPrice: 63000,
    brand: "GIGAWATT",
    img: "https://akb-help.kz/wp-content/uploads/2019/08/gigawatt-g60r-60ah.jpg"
  },
  {
    id: 4,
    name: "VARTA SILVER DYNAMIC E39",
    capacity: "74 Ач",
    size: "278×175×190 мм",
    price: 88000,
    oldPrice: 95000,
    brand: "VARTA",
    img: "https://akb-help.kz/wp-content/uploads/2019/07/varta-silver-dynamic-e39-74ah.jpg"
  },
  {
    id: 5,
    name: "BOSCH S4 005",
    capacity: "60 Ач",
    size: "242×175×190 мм",
    price: 65000,
    oldPrice: 70000,
    brand: "BOSCH",
    img: "https://akb-help.kz/wp-content/uploads/2019/07/bosch-s4-005-60ah.jpg"
  },
  {
    id: 6,
    name: "VARTA ProMotive C40",
    capacity: "74 Ач",
    size: "278×175×190 мм",
    price: 75000,
    oldPrice: 82000,
    brand: "VARTA",
    img: "https://akb-help.kz/wp-content/uploads/2019/07/varta-promotive-c40-74ah.jpg"
  }
];

const CAR_BRANDS = [
  "Toyota","Hyundai","Kia","Chevrolet","Nissan","Volkswagen",
  "BMW","Mercedes-Benz","Audi","Lexus","Honda","Mazda",
  "Mitsubishi","Subaru","Ford","Skoda","Daewoo","Lada",
  "Land Rover","Jeep","Renault","Opel","Peugeot","Suzuki",
  "Volvo","Porsche"
];

const REVIEWS = [
  {
    name: "Алексей М.",
    car: "Toyota Camry",
    text: "Заказал аккумулятор в 23:00, привезли за 25 минут! Установили прямо во дворе. Всё работает отлично, рекомендую.",
    stars: 5,
    date: "15 марта 2026"
  },
  {
    name: "Гульназ С.",
    car: "Hyundai Sonata",
    text: "Долго выбирала аккумулятор, менеджер на казахском языке помог подобрать нужный. Скидку дали за старый аккум 3000 тенге. Спасибо!",
    stars: 5,
    date: "2 апреля 2026"
  },
  {
    name: "Руслан К.",
    car: "BMW 5 Series",
    text: "Уже второй раз беру здесь. Качество VARTA — отличное, гарантия 2 года — реально работает. Однажды подвёл — приехали, заменили без вопросов.",
    stars: 5,
    date: "18 мая 2026"
  }
];

const FAQ = [
  {
    q: "Как быстро привезут аккумулятор?",
    a: "Доставка по Алматы — 30 минут. Работаем круглосуточно, без выходных, включая праздники."
  },
  {
    q: "Можно ли вернуть или обменять аккумулятор?",
    a: "Да. Гарантия 2 года. При производственном браке — выезд мастера, бесплатная диагностика и замена."
  },
  {
    q: "Как выбрать аккумулятор для своей машины?",
    a: "Воспользуйтесь подбором по марке и модели авто на этой странице, или позвоните нам — поможем за 2 минуты."
  },
  {
    q: "Дадут ли скидку за старый аккумулятор?",
    a: "Да! При сдаче старой батареи — скидка от 1 000 до 12 000 тенге в зависимости от объёма."
  },
  {
    q: "Входит ли установка в стоимость?",
    a: "Да, установка и диагностика включены в стоимость доставки. Мастер приедет с инструментом."
  }
];
