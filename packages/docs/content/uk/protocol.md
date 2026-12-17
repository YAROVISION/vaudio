---
title: "Протокол vidbee://: запуск завантажень за URL"
description: "Запускайте завантаження безпосередньо з браузера за допомогою протоколу vidbee://. Формат, приклади HTML/JavaScript та усунення неполадок."
canonical: "https://vidbee.org/docs/protocol/"
---

# Протокол vidbee://: запуск завантажень за URL

Додаток реєструє власний URL-протокол (`vidbee://`), який дозволяє запускати завантаження прямо з браузерів, розширень або користувацьких скриптів (userscripts).

## Базове використання

Протокол `vidbee://` відкриває додаток і автоматично починає завантаження відео.

### Формат протоколу

```
vidbee://download?url=<encoded-video-url>
```

**Параметри:**
- `url` (обов'язковий): посилання на відео, закодоване через URL-encoding.

### Приклад

Завантаження відео з YouTube:

```html
<a href="vidbee://download?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DdQw4w9WgXcQ">
  Завантажити
</a>
```

Або через JavaScript:

```javascript
const videoUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
const vidbeeUrl = `vidbee://download?url=${encodeURIComponent(videoUrl)}`
window.location.href = vidbeeUrl
```

## Відкриття додатку

Щоб просто відкрити додаток без запуску завантаження:

```
vidbee://
```

## Сценарії використання

### Власна кнопка у браузері

Розширення для транскрипції читає субтитри в бічній панелі й не запускає завантаження через `vidbee://`. Використовуйте скрипт або посилання, щоб надіслати URL сторінки в Desktop-додаток:

```javascript
const currentUrl = window.location.href
const deepLink = `vidbee://download?url=${encodeURIComponent(currentUrl)}`
window.location.href = deepLink
```

### Інтеграція через Userscript

```javascript
const vidbeeUrl = `vidbee://download?url=${encodeURIComponent(videoUrl)}`
window.location.href = vidbeeUrl
```

### Вебсторінки

```html
<!-- Просте посилання -->
<a href="vidbee://download?url=https%3A%2F%2Fexample.com%2Fvideo">
  Завантажити відео
</a>

<!-- Кнопка з JavaScript -->
<button onclick="openInApp('https://example.com/video')">
  Швидке завантаження
</button>

<script>
function openInApp(url) {
  const vidbeeUrl = `vidbee://download?url=${encodeURIComponent(url)}`
  window.location.href = vidbeeUrl
}
</script>
```

## Підтримка плейлистів

Щоб завантажити весь плейлист:

```
vidbee://download?url=<encoded-playlist-url>&type=playlist
```

**Параметри:**
- `url` (обов'язковий): URL плейлиста (URL-кодований).
- `type`: вкажіть `playlist`, щоб завантажити всі відео зі списку.

### Приклад

```javascript
const playlistUrl = 'https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf'
const vidbeeUrl = `vidbee://download?url=${encodeURIComponent(playlistUrl)}&type=playlist`
window.location.href = vidbeeUrl
```

## Як це працює

1. **Реєстрація протоколу**: під час встановлення додаток реєструється як обробник `vidbee://`.
2. **Розбір URL**: при переході за посиланням `vidbee://download?url=...` ОС запускає додаток.
3. **Додавання до черги**: додаток витягує URL відео та додає завдання в чергу.
4. **Автостарт**: завантаження починається автоматично, якщо увімкнено автозавантаження.

## Сумісність із браузерами

Протокол `vidbee://` працює в усіх основних браузерах:
- Chrome / Edge / Brave
- Firefox
- Safari

## Безпека

- Запускаються лише посилання, що починаються з `vidbee://`.
- Додаток перевіряє формат URL перед обробкою.
- Некоректні URL ігноруються із записом попередження в журнал.

## Усунення неполадок

### Протокол не працює

1. **Перевірте встановлення**: переконайтеся, що додаток встановлено коректно.
2. **Перевстановіть додаток**: щоб повторно зареєструвати протокол в ОС.
3. **Дозволи ОС**: на macOS перевірте «Системні налаштування → Конфіденційність і безпека».
4. **Налаштування браузера**: деякі браузери просять підтвердження при першому запуску протоколу.

### Додаток відкривається, але завантаження не починається

1. **Перевірте кодування URL**: переконайтеся, що адреса відео оброблена через `encodeURIComponent()`.
2. **Перевірте журнали**: відкрийте консоль розробника або логи завантаження.
3. **Підтримувані сайти**: переконайтеся, що ресурс є у списку [підтримуваних сайтів](https://vidbee.org/supported-sites/).
