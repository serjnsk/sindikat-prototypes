# Sindikat: прототипы

Кликабельные макеты экранов [sindikat.ai](https://sindikat.ai/). Прототип показывает задумку и не обновляется вслед за сайтом.

| Прототип | Папка |
|---|---|
| [Меню админки](https://serjnsk.github.io/sindikat-prototypes/) | `index.html` |
| [Тренды](https://serjnsk.github.io/sindikat-prototypes/trends/) | `trends/` |
| [Редактор тренда](https://serjnsk.github.io/sindikat-prototypes/admin/content/trends/) | `admin/` |
| [Видео](https://serjnsk.github.io/sindikat-prototypes/video/) | `video/` |
| [Мои работы](https://serjnsk.github.io/sindikat-prototypes/library/) | `library/` |
| [Промпт внизу, чаты и проекты](https://serjnsk.github.io/sindikat-prototypes/prompt-bottom/) | `prompt-bottom/` |
| [Алерт подарочной подписки](https://serjnsk.github.io/sindikat-prototypes/gift-alert/) | `gift-alert/` |
| [Генератор сказок](https://serjnsk.github.io/sindikat-prototypes/skazki/) | `skazki/` |
| [Генератор этикеток](https://serjnsk.github.io/sindikat-prototypes/tipografiya/etiketki/) | `tipografiya/` |
| [Нарезка видео на Shorts и Reels](https://serjnsk.github.io/sindikat-prototypes/narezka/) | `narezka/` |

Папка [`next/`](https://serjnsk.github.io/sindikat-prototypes/next/) — админка целиком, статическая копия сборки сайта. Руками её не правим. Пользователи, платежи и все цифры в ней вымышлены.

**Репозиторий публичный.** Сюда нельзя класть финансы, данные пользователей, промпты и внутренние документы. Удалённое остаётся в истории.

## Посмотреть у себя

Папка должна называться `sindikat-prototypes`. Команду запускать из папки уровнем выше, иначе не найдутся картинки и стили:

```bash
python3 -m http.server 8765
```

Откроется на http://localhost:8765/sindikat-prototypes/.

## Добавить прототип

1. Ветка от `main`, новая папка с именем фичи, внутри `index.html`.
2. Пути к файлам — с префиксом `/sindikat-prototypes/`.
3. Строка в таблице выше.
4. Pull request. После вливания в `main` страница появится на GitHub Pages примерно за минуту.
