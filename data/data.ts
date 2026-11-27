export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  emoji: string;
  desc: string;
  sizes: string[];
};

export type EventItem = {
  id: string;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  emoji: string;
};

export type Message = { id: string; text: string; mine: boolean };

export type Chat = {
  id: string;
  name: string;
  last: string;
  time: string;
  messages: Message[];
};

export type Place = {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
};

export type Plan = {
  id: string;
  title: string;
  price: string;
  note: string;
  features: string[];
};

export const formatPrice = (n: number): string =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₸';

export const categories: string[] = ['Все', 'Одежда', 'Обувь', 'Аксессуары'];

export const products: Product[] = [
  { id: '1', name: 'Футболка Amazing', price: 6500, category: 'Одежда', emoji: '👕', desc: 'Мягкий хлопок, свободный крой. Подходит на каждый день.', sizes: ['S', 'M', 'L', 'XL'] },
  { id: '2', name: 'Кроссовки Run', price: 32000, category: 'Обувь', emoji: '👟', desc: 'Лёгкие кроссовки с амортизацией для бега и прогулок.', sizes: ['40', '41', '42', '43'] },
  { id: '3', name: 'Рюкзак City', price: 18000, category: 'Аксессуары', emoji: '🎒', desc: 'Вместительный рюкзак с отделением для ноутбука.', sizes: ['Один размер'] },
  { id: '4', name: 'Кепка Classic', price: 4500, category: 'Аксессуары', emoji: '🧢', desc: 'Регулируемая кепка из плотного хлопка.', sizes: ['Один размер'] },
  { id: '5', name: 'Худи Cozy', price: 15000, category: 'Одежда', emoji: '🧥', desc: 'Тёплое худи с капюшоном и карманом-кенгуру.', sizes: ['S', 'M', 'L', 'XL'] },
  { id: '6', name: 'Часы Smart', price: 25000, category: 'Аксессуары', emoji: '⌚', desc: 'Умные часы: шаги, пульс, уведомления.', sizes: ['Один размер'] },
  { id: '7', name: 'Очки Sun', price: 9000, category: 'Аксессуары', emoji: '🕶️', desc: 'Солнцезащитные очки с UV-фильтром.', sizes: ['Один размер'] },
  { id: '8', name: 'Ботинки Trek', price: 28000, category: 'Обувь', emoji: '🥾', desc: 'Прочные ботинки для походов и плохой погоды.', sizes: ['40', '41', '42', '43'] },
];

export const eventCategories: string[] = ['Все', 'Музыка', 'Спорт', 'Еда'];

export const events: EventItem[] = [
  { id: '1', title: 'Живой концерт в парке', category: 'Музыка', date: '5 дек, 19:00', place: 'Парк Горького', price: 5000, emoji: '🎤' },
  { id: '2', title: 'Футбольный матч', category: 'Спорт', date: '7 дек, 18:30', place: 'Центральный стадион', price: 3500, emoji: '⚽' },
  { id: '3', title: 'Фестиваль уличной еды', category: 'Еда', date: '10 дек, 12:00', place: 'Площадь Республики', price: 1500, emoji: '🍜' },
  { id: '4', title: 'Джазовый вечер', category: 'Музыка', date: '12 дек, 20:00', place: 'Клуб Blue Note', price: 7000, emoji: '🎷' },
  { id: '5', title: 'Забег 5 км', category: 'Спорт', date: '14 дек, 09:00', place: 'Набережная', price: 2000, emoji: '🏃' },
];

export const chats: Chat[] = [
  { id: '1', name: 'Айдар', last: 'Привет! Как проект?', time: '12:40', messages: [
    { id: 'a', text: 'Привет! Как проект?', mine: false },
    { id: 'b', text: 'Привет, всё идёт хорошо', mine: true },
  ] },
  { id: '2', name: 'Команда дизайна', last: 'Макеты готовы 🎨', time: '11:05', messages: [
    { id: 'a', text: 'Макеты готовы 🎨', mine: false },
  ] },
  { id: '3', name: 'Мадина', last: 'Спасибо за помощь!', time: 'Вчера', messages: [
    { id: 'a', text: 'Спасибо за помощь!', mine: false },
  ] },
  { id: '4', name: 'Поддержка', last: 'Ваш заказ отправлен', time: 'Вчера', messages: [
    { id: 'a', text: 'Ваш заказ отправлен', mine: false },
  ] },
];

export const places: Place[] = [
  { id: '1', name: 'Кофейня Brew', address: 'ул. Абая, 10', latitude: 43.2389, longitude: 76.8897 },
  { id: '2', name: 'Магазин Style', address: 'пр. Достык, 45', latitude: 43.2425, longitude: 76.9560 },
  { id: '3', name: 'Парк Горького', address: 'ул. Тимирязева', latitude: 43.2220, longitude: 76.9100 },
  { id: '4', name: 'Арена Event', address: 'ул. Сатпаева, 22', latitude: 43.2350, longitude: 76.9280 },
];

export const plans: Plan[] = [
  { id: 'year', title: 'Год', price: '24 900 ₸', note: 'Выгода 40%', features: ['Все функции', 'Без рекламы', 'Приоритетная поддержка'] },
  { id: 'month', title: 'Месяц', price: '3 490 ₸', note: 'Гибкий вариант', features: ['Все функции', 'Без рекламы'] },
  { id: 'week', title: 'Неделя', price: '990 ₸', note: 'Попробовать', features: ['Все функции'] },
];
