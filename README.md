# Genichirou — Portfolio

Одноэкранный лендинг-портфолио с живым фоном (3D-модель чёрной дыры со Sketchfab).

## Структура

```
pulsar-demo/
├── index.html        # разметка лендинга
├── css/
│   └── styles.css    # все стили
├── js/
│   └── main.js       # инициализация Sketchfab + полноэкранный лоадер
└── README.md
```

## Запуск

Открыть `index.html` в браузере (двойной клик). Внешние CSS/JS — обычные файлы,
локальный сервер не требуется.

Нужен **интернет**: фон тянется со Sketchfab, шрифт Inter — с Google Fonts.

## Настройка

Контент (имя, описание, чипы, проекты, контакты) правится прямо в `index.html`.
Параметры фоновой модели (id, autospin, скрытие UI и т.д.) — в объекте `CONFIG`
в начале `js/main.js`.

## Кредиты

3D-модель «Black Hole» by **Nestaeric** на [Sketchfab](https://sketchfab.com/3d-models/black-hole-e410da98b1e5445eae2acafaaa53587d).
