// Каталог Vape Reef. Цены и вкусы менять только здесь.
// Вкус — пара [english, русский]. Несколько groups — выпадающий список с подзаголовками (крепость никотина).
// Русское название — перевод по смыслу, не транслит: Spearmint — «Садовая мята», Blue Ice — «Ледяная свежесть».
window.VP_CATALOG = {
  currency: '฿',
  delivery: 300,
  models: [
    {
      id: 'marbo', brand: 'Marbo', model: '10K', puffs: '10 000', price: 1300, img: 'images/marbo.jpg', tint: '#ffdcb8',
      note: ['3% nicotine · Mesh coil · USB-C · 850 mAh', 'Никотин 3% · сетчатый испаритель · USB-C · 850 мАч'],
      groups: [{ label: null, flavors: [
        ['Blue Ice', 'Ледяная свежесть'], ['Pink Berry', 'Розовые ягоды'], ['Matcha Latte', 'Матча латте'],
        ['Lemon Mint', 'Лимон с мятой'], ['Strawberry Kiwi', 'Клубника с киви'], ['Grape', 'Виноград'],
        ['Kyoho Grape', 'Чёрный виноград'], ['Menthol', 'Ментол'], ['Watermelon', 'Арбуз'],
        ['Watermelon Mint', 'Арбуз с мятой'], ['Mixberry', 'Ягодный микс'], ['Cola', 'Кола'],
      ] }],
    },
    {
      id: 'esko', brand: 'ESKO', model: 'BAR', puffs: '20 000', price: 1600, img: 'images/esko.jpg', tint: '#fff1a8',
      note: ['3% nicotine', 'Никотин 3%'],
      groups: [{ label: null, flavors: [
        ['Banana Ice Cream', 'Банановое мороженое'], ['Strawberry Banana', 'Клубника с бананом'], ['Double Mint', 'Двойная мята'],
        ['Blueberry Ice', 'Ледяная черника'], ['Bubblegum', 'Жвачка'], ['Pink Guava', 'Розовая гуава'],
        ['Mixberry', 'Ягодный микс'], ['Lychee', 'Личи'], ['Sour Strawberry', 'Кислая клубника'],
        ['Strawberry Kiwi', 'Клубника с киви'], ['Grape', 'Виноград'], ['Kyoho Grape', 'Чёрный виноград'],
        ['Berry Grape', 'Виноград с ягодами'], ['Melon', 'Дыня'], ['Watermelon Ice', 'Ледяной арбуз'],
        ['Watermelon Strawberry', 'Арбуз с клубникой'], ['Apple Aloe', 'Яблоко с алоэ'], ['Cola', 'Кола'],
        ['Mineral Water', 'Минеральная вода'], ['Red Lemon Soda', 'Красный лимонад'], ['Mango', 'Манго'],
      ] }],
    },
    {
      id: 'infy', brand: 'INFY', model: '', puffs: '20 000', price: 1600, img: 'images/infy.jpg', tint: '#ffd0a8',
      note: ['18 ml · nicotine 3% · 600 mAh · LED screen', '18 мл · никотин 3% · 600 мАч · LED-экран'],
      groups: [{ label: null, flavors: [
        ['Grape Apple', 'Виноград с яблоком'], ['Kyoho Grape', 'Чёрный виноград'], ['Yoyo Grape', 'Виноградный йогурт'],
        ['Lychee', 'Личи'], ['Strawberry Kiwi', 'Клубника с киви'], ['Strawberry Watermelon', 'Клубника с арбузом'],
        ['Mixberry', 'Ягодный микс'], ['Blueberry', 'Черника'], ['Mint', 'Мята'],
        ['Peach', 'Персик'], ['Grape Lychee', 'Виноград с личи'], ['Grape Aloe Vera', 'Виноград с алоэ'],
        ['Apple Aloe Vera', 'Яблоко с алоэ'], ['Sparkling Lemon', 'Лимонная содовая'], ['Mineral Water', 'Минеральная вода'],
        ['Cola', 'Кола'], ['Strawberry Banana', 'Клубника с бананом'], ['Menthol Freeze', 'Ледяной ментол'],
        ['Milk Tea', 'Молочный чай'], ['Matcha', 'Матча'], ['Watermelon Bubblegum', 'Арбузная жвачка'],
        ['Grape Bubblegum', 'Виноградная жвачка'],
      ] }],
    },
    {
      id: 'relx', brand: 'RELX', model: 'DIVA', puffs: '30 000', price: 1900, img: 'images/relx.jpg', tint: '#ffd6cb',
      note: ['Nicotine 3% / 5% · Boost mode', 'Никотин 3% / 5% · режим Boost'],
      groups: [
        { label: ['Nicotine 3%', 'Никотин 3%'], flavors: [
          ['Mango Passion', 'Манго с маракуйей'], ['Double Mint', 'Двойная мята'], ['Mineral', 'Минеральная вода'],
          ['Watermelon', 'Арбуз'], ['Orange Splash', 'Сочный апельсин'], ['Mixberry', 'Ягодный микс'],
          ['Fresh Melon', 'Свежая дыня'], ['Spearmint', 'Садовая мята'], ['Cola', 'Кола'], ['Grape', 'Виноград'],
        ] },
        { label: ['Nicotine 5%', 'Никотин 5%'], flavors: [
          ['Watermelon', 'Арбуз'], ['Cola', 'Кола'], ['Grape', 'Виноград'], ['Double Mint', 'Двойная мята'], ['Spearmint', 'Садовая мята'],
        ] },
      ],
    },
  ],
};
