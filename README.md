# GREEN-API test page

Минималистичная HTML-страница для работы с методами GREEN-API:

- getSettings
- getStateInstance
- sendMessage
- sendFileByUrl

## Как запустить

Откройте файл [index.html](index.html) напрямую в браузере или запустите локальный сервер:

```bash
python -m http.server 8000
```

После этого откройте http://127.0.0.1:8000/.

## Что нужно ввести

- idInstance
- ApiTokenInstance
- Chat ID для отправки сообщений
- Текст сообщения или URL файла

## Примечание

Для полноценного тестирования нужен подключённый к инстансу номер телефона и корректные учётные данные GREEN-API.
