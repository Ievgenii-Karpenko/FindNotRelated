export type Difficulty = 1 | 2 | 3

export type GameItem = {
  id: string
  label: string
  emoji: string
}

export type GameTask = {
  id: string
  difficulty: Difficulty
  question: string
  explanation: string
  oddItemId: string
  items: [GameItem, GameItem, GameItem, GameItem]
}

const item = (id: string, label: string, emoji: string): GameItem => ({ id, label, emoji })
const task = (
  id: string,
  difficulty: Difficulty,
  oddItemId: string,
  explanation: string,
  items: GameTask['items'],
): GameTask => ({ id, difficulty, question: 'Що тут зайве?', explanation, oddItemId, items })

export const gameTasks: GameTask[] = [
  task('easy-01', 1, 'plane', 'Літак — це транспорт, а решта — свійські тварини.', [item('cat', 'Кіт', '🐱'), item('dog', 'Пес', '🐶'), item('cow', 'Корова', '🐮'), item('plane', 'Літак', '✈️')]),
  task('easy-02', 1, 'bus', 'Автобус — це транспорт, а решта — фрукти.', [item('apple', 'Яблуко', '🍎'), item('banana', 'Банан', '🍌'), item('pear', 'Груша', '🍐'), item('bus', 'Автобус', '🚌')]),
  task('easy-03', 1, 'fish', 'Рибка живе у воді, а решта — наземний транспорт.', [item('car', 'Автомобіль', '🚗'), item('train', 'Потяг', '🚆'), item('bicycle', 'Велосипед', '🚲'), item('fish', 'Рибка', '🐟')]),
  task('easy-04', 1, 'orange', 'Апельсин — це їжа, а решта — одяг.', [item('shirt', 'Сорочка', '👕'), item('socks', 'Шкарпетки', '🧦'), item('hat', 'Шапка', '🧢'), item('orange', 'Апельсин', '🍊')]),
  task('easy-05', 1, 'car', 'Машина — це транспорт, а решта — іграшки.', [item('ball', 'М’яч', '⚽'), item('doll', 'Лялька', '🪆'), item('blocks', 'Кубики', '🧱'), item('car', 'Машина', '🚙')]),
  task('easy-06', 1, 'shoe', 'Черевик можна взути, а решта — небесні світила.', [item('sun', 'Сонце', '☀️'), item('moon', 'Місяць', '🌙'), item('star', 'Зірка', '⭐'), item('shoe', 'Черевик', '👟')]),
  task('easy-07', 1, 'bird', 'Пташка — це тварина, а решта — овочі.', [item('carrot', 'Морква', '🥕'), item('potato', 'Картопля', '🥔'), item('onion', 'Цибуля', '🧅'), item('bird', 'Пташка', '🐦')]),
  task('easy-08', 1, 'orange', 'Апельсин можна їсти, а решта — меблі.', [item('chair', 'Стілець', '🪑'), item('bed', 'Ліжко', '🛏️'), item('table', 'Стіл', '🪵'), item('orange', 'Апельсин', '🍊')]),
  task('easy-09', 1, 'kite', 'Повітряний змій — це іграшка, а решта — морські тварини.', [item('whale', 'Кит', '🐳'), item('dolphin', 'Дельфін', '🐬'), item('seal', 'Тюлень', '🦭'), item('kite', 'Повітряний змій', '🪁')]),
  task('easy-10', 1, 'flower', 'Квітка — це рослина, а решта — птахи.', [item('owl', 'Сова', '🦉'), item('duck', 'Качка', '🦆'), item('parrot', 'Папуга', '🦜'), item('flower', 'Квітка', '🌼')]),

  task('medium-01', 2, 'lion', 'Лев не живе на фермі, а решта — свійські тварини.', [item('cow', 'Корова', '🐮'), item('pig', 'Свиня', '🐷'), item('horse', 'Кінь', '🐴'), item('lion', 'Лев', '🦁')]),
  task('medium-02', 2, 'chicken', 'Курка — свійська пташка, а решта — дикі тварини.', [item('tiger', 'Тигр', '🐯'), item('elephant', 'Слон', '🐘'), item('giraffe', 'Жирафа', '🦒'), item('chicken', 'Курка', '🐔')]),
  task('medium-03', 2, 'bicycle', 'Велосипед їде суходолом, а решта — водний транспорт.', [item('boat', 'Човен', '🛶'), item('ship', 'Корабель', '🚢'), item('submarine', 'Підводний човен', '🤿'), item('bicycle', 'Велосипед', '🚲')]),
  task('medium-04', 2, 'shirt', 'Сорочка не зігріває руки й шию, а решта — зимові речі.', [item('mittens', 'Рукавиці', '🧤'), item('scarf', 'Шарф', '🧣'), item('winterHat', 'Тепла шапка', '🧢'), item('shirt', 'Сорочка', '👕')]),
  task('medium-05', 2, 'spoon', 'Ложка — столовий предмет, а решта — музичні інструменти.', [item('piano', 'Піаніно', '🎹'), item('guitar', 'Гітара', '🎸'), item('violin', 'Скрипка', '🎻'), item('spoon', 'Ложка', '🥄')]),
  task('medium-06', 2, 'car', 'Автомобіль не літає, а решта можуть літати.', [item('airplane', 'Літак', '✈️'), item('helicopter', 'Гелікоптер', '🚁'), item('balloon', 'Повітряна кулька', '🎈'), item('car', 'Автомобіль', '🚗')]),
  task('medium-07', 2, 'apple', 'Яблуко не потрібне для ванни, а решта — речі для миття.', [item('soap', 'Мило', '🧼'), item('towel', 'Рушник', '🧻'), item('toothbrush', 'Щітка для зубів', '🪥'), item('apple', 'Яблуко', '🍎')]),
  task('medium-08', 2, 'eagle', 'Орел — дикий птах, а решта — домашні улюбленці.', [item('dog', 'Пес', '🐶'), item('cat', 'Кіт', '🐱'), item('rabbit', 'Кролик', '🐰'), item('eagle', 'Орел', '🦅')]),
  task('medium-09', 2, 'tree', 'Дерево — не квітка, а решта — квіти.', [item('rose', 'Троянда', '🌹'), item('tulip', 'Тюльпан', '🌷'), item('sunflower', 'Соняшник', '🌻'), item('tree', 'Дерево', '🌳')]),
  task('medium-10', 2, 'book', 'Книжка не є посудом, а решта — речі для сервірування столу.', [item('plate', 'Тарілка', '🍽️'), item('cup', 'Чашка', '☕'), item('fork', 'Виделка', '🍴'), item('book', 'Книжка', '📘')]),

  task('hard-01', 3, 'spoon', 'Олівцем, фломастером і крейдою можна малювати. Ложкою — ні.', [item('pencil', 'Олівець', '✏️'), item('marker', 'Фломастер', '🖊️'), item('chalk', 'Крейда', '🖍️'), item('spoon', 'Ложка', '🥄')]),
  task('hard-02', 3, 'mitten', 'Виделкою, ножем і ложкою їдять. Рукавицею — ні.', [item('fork', 'Виделка', '🍴'), item('knife', 'Ніж', '🔪'), item('spoon', 'Ложка', '🥄'), item('mitten', 'Рукавиця', '🧤')]),
  task('hard-03', 3, 'book', 'Годинник, наручний годинник і календар допомагають стежити за часом.', [item('clock', 'Годинник', '🕰️'), item('watch', 'Наручний годинник', '⌚'), item('calendar', 'Календар', '🗓️'), item('book', 'Книжка', '📕')]),
  task('hard-04', 3, 'cup', 'Віником, шваброю і пилососом прибирають. Чашкою — ні.', [item('broom', 'Віник', '🧹'), item('mop', 'Швабра', '🪣'), item('vacuum', 'Пилосос', '🧼'), item('cup', 'Чашка', '☕')]),
  task('hard-05', 3, 'plate', 'Олівцем, ручкою і крейдою можна писати. Тарілкою — ні.', [item('pencil', 'Олівець', '✏️'), item('pen', 'Ручка', '🖊️'), item('chalk', 'Крейда', '🖍️'), item('plate', 'Тарілка', '🍽️')]),
  task('hard-06', 3, 'fork', 'Шапку, чоботи й пальто можна вдягнути. Виделку — ні.', [item('hat', 'Шапка', '🧢'), item('boots', 'Чоботи', '🥾'), item('coat', 'Пальто', '🧥'), item('fork', 'Виделка', '🍴')]),
  task('hard-07', 3, 'teapot', 'Самокатом, велосипедом і скейтбордом можна їхати. Чайником — ні.', [item('scooter', 'Самокат', '🛴'), item('bicycle', 'Велосипед', '🚲'), item('skateboard', 'Скейтборд', '🛹'), item('teapot', 'Чайник', '🫖')]),
  task('hard-08', 3, 'flower', 'Лампа, ліхтарик і свічка дають світло. Квітка — ні.', [item('lamp', 'Лампа', '💡'), item('flashlight', 'Ліхтарик', '🔦'), item('candle', 'Свічка', '🕯️'), item('flower', 'Квітка', '🌷')]),
  task('hard-09', 3, 'apple', 'Молотком, викруткою і гайковим ключем майструють. Яблуком — ні.', [item('hammer', 'Молоток', '🔨'), item('screwdriver', 'Викрутка', '🪛'), item('wrench', 'Гайковий ключ', '🔧'), item('apple', 'Яблуко', '🍎')]),
  task('hard-10', 3, 'suitcase', 'Окуляри, ласти й купальник потрібні для плавання. Валіза — ні.', [item('goggles', 'Окуляри для плавання', '🥽'), item('fins', 'Ласти', '🩴'), item('swimsuit', 'Купальник', '🩱'), item('suitcase', 'Валіза', '🧳')]),
]
