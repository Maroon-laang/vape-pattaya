// Каталог Vape Pattaya. Цены и вкусы менять только здесь.
// Вкус — пара [english, русский]. Несколько groups — выпадающий список с подзаголовками (крепость никотина).
window.VP_CATALOG = {
  currency: '฿',
  delivery: 300,
  models: [
    {
      id: 'marbo', brand: 'Marbo', model: '10K', puffs: '10 000', price: 1300, img: 'images/marbo.jpg', tint: '#ffdcb8',
      note: ['Mesh coil · USB-C · 850 mAh', 'Сетчатый испаритель · USB-C · 850 мАч'],
      groups: [{ label: null, flavors: [
        ['Blue Ice', 'Блю Айс'], ['Pink Berry', 'Розовые ягоды'], ['Matcha Latte', 'Матча латте'],
        ['Lemon Mint', 'Лимонная мята'], ['Strawberry Kiwi', 'Клубника-киви'], ['Grape', 'Виноград'],
        ['Kyoho Grape', 'Зелёный виноград'], ['Menthol', 'Ментол'], ['Watermelon', 'Арбуз'],
        ['Watermelon Mint', 'Арбуз с мятой'], ['Mixberry', 'Ягодный микс'], ['Cola', 'Кола'],
      ] }],
    },
    {
      id: 'esko', brand: 'ESKO', model: 'BAR', puffs: '20 000', price: 1600, img: 'images/esko.jpg', tint: '#fff1a8',
      note: null,
      groups: [{ label: null, flavors: [
        ['Banana Ice Cream', 'Банановый лёд'], ['Strawberry Banana', 'Клубника-банан'], ['Double Mint', 'Двойная мята'],
        ['Blueberry Ice', 'Черничный лёд'], ['Bubblegum', 'Бабблгам'], ['Pink Guava', 'Розовая гуава'],
        ['Mixberry', 'Ягодный микс'], ['Lychee', 'Личи'], ['Sour Strawberry', 'Кислая клубника'],
        ['Strawberry Kiwi', 'Клубника-киви'], ['Grape', 'Виноград'], ['Kyoho Grape', 'Зелёный виноград'],
        ['Berry Grape', 'Ягодный виноград'], ['Melon', 'Дыня'], ['Watermelon Ice', 'Арбузный лёд'],
        ['Watermelon Strawberry', 'Арбуз-клубника'], ['Apple Aloe', 'Яблоко-алоэ'], ['Cola', 'Кола'],
        ['Mineral Water', 'Минеральная вода'], ['Red Lemon Soda', 'Красный лимонад'], ['Mango', 'Манго'],
      ] }],
    },
    {
      id: 'infy', brand: 'INFY', model: '', puffs: '20 000', price: 1600, img: 'images/infy.jpg', tint: '#ffd0a8',
      note: ['18 ml · nicotine 3% · 600 mAh · LED screen', '18 мл · никотин 3% · 600 мАч · LED-экран'],
      groups: [{ label: null, flavors: [
        ['Grape Apple', 'Виноград-яблоко'], ['Kyoho Grape', 'Зелёный виноград'], ['Yoyo Grape', 'Виноград-йогурт'],
        ['Lychee', 'Личи'], ['Strawberry Kiwi', 'Клубника-киви'], ['Strawberry Watermelon', 'Клубника-арбуз'],
        ['Mixberry', 'Ягодный микс'], ['Blueberry', 'Черника'], ['Mint', 'Мята'],
        ['Peach', 'Персик'], ['Grape Lychee', 'Виноград-личи'], ['Grape Aloe Vera', 'Виноград-алоэ'],
        ['Apple Aloe Vera', 'Яблоко-алоэ'], ['Sparkling Lemon', 'Лимонная содовая'], ['Mineral Water', 'Минеральная вода'],
        ['Cola', 'Кола'], ['Strawberry Banana', 'Клубника-банан'], ['Menthol Freeze', 'Ментоловый лёд'],
        ['Milk Tea', 'Молочный чай'], ['Matcha', 'Матча'], ['Watermelon Bubblegum', 'Арбузная жвачка'],
        ['Grape Bubblegum', 'Виноградная жвачка'],
      ] }],
    },
    {
      id: 'relx', brand: 'RELX', model: 'DIVA', puffs: '30 000', price: 1900, img: 'images/relx.jpg', tint: '#ffd6cb',
      note: ['Nicotine 3% / 5% · Boost mode', 'Никотин 3% / 5% · режим Boost'],
      groups: [
        { label: ['Nicotine 3%', 'Никотин 3%'], flavors: [
          ['Mango Passion', 'Манго-маракуйя'], ['Double Mint', 'Двойная мята'], ['Mineral', 'Минералка'],
          ['Watermelon', 'Арбуз'], ['Orange Splash', 'Апельсиновый всплеск'], ['Mixberry', 'Ягодный микс'],
          ['Fresh Melon', 'Свежая дыня'], ['Spearmint', 'Спирминт'], ['Cola', 'Кола'], ['Grape', 'Виноград'],
        ] },
        { label: ['Nicotine 5%', 'Никотин 5%'], flavors: [
          ['Watermelon', 'Арбуз'], ['Cola', 'Кола'], ['Grape', 'Виноград'], ['Double Mint', 'Двойная мята'], ['Spearmint', 'Спирминт'],
        ] },
      ],
    },
  ],
};
