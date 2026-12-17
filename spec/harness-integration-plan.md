# План інтеграції YAROVISION Vaudio (VidBee) з оркестратором `harness`

Цей документ описує зміни, які необхідно виконати в проекті **YAROVISION Vaudio (`VidBee`)**, щоб він міг працювати як керований сервіс під керуванням оркестратора **`harness` (`dsh`)** на платформах **macOS** та **Linux**.

---

## 1. Поточна база, яка вже є у проекті

- Вбудований **Desktop MCP-сервер** та Extension API (`127.0.0.1:27100/mcp`, 51 інструмент).
- **Automation Descriptor** ([automation-descriptor.ts](file:///Users/kostantinkrivula/Desktop/Vaudio/VidBee/apps/desktop/src/main/lib/automation-descriptor.ts)), що записує `automation.json` із `host`, `port`, `tokenHash`, `pid`, `appVersion` та підтримує `POST /automation/v1/handshake`.
- Готовий CLI (`apps/cli`), веб-бекенд (`apps/api`, `apps/web`), `docker-compose.yml` та скіл користувача ([vaudio-user-guide](file:///Users/kostantinkrivula/Desktop/Vaudio/VidBee/.agents/skills/vaudio-user-guide/SKILL.md)).

---

## 2. Що потрібно реалізувати у `VidBee` (Vaudio)

### Етап 1. Мережевий доступ до MCP і Automation API для Docker-агентів

1. **Конфігурований bind-адрес сервера**:
   - Дозволити налаштування хоста прослуховування через змінну середовища (наприклад, `VAUDIO_API_HOST` / `VIDBEE_API_HOST`, за замовчуванням `127.0.0.1`), щоб на macOS контейнер `harness` міг звертатися до Vaudio через `host.docker.internal:27100`.
   - Забезпечити перевірку `Host` / bearer-токена при не-loopback запитах (заборона відкриття на `0.0.0.0` без токена).
2. **Спрощена автентифікація для субагента**:
   - Підтримати передачу статичного/передбачуваного сервісного токена через env (`VIDBEE_AUTOMATION_TOKEN`) або автоматичне читання `automation.json` + `POST /automation/v1/handshake`.
3. **Health / Readiness endpoints**:
   - Додати легкі HTTP-ендпоінти `GET /health` (процес живий) та `GET /ready` (yt-dlp kernel, FFmpeg і SQLite готові до роботи) для інтеграції з **Wake Router** у `mcp-docker-ops`.

### Етап 2. On-Demand / Scale-to-Zero життєвий цикл

1. **macOS (нативний запуск через `Host Lifecycle Helper :3999`)**:
   - Переконатися, що прапорець `--background` запускає Desktop-додаток без відкриття GUI-вікна, але з активним MCP-сервером на `:27100`.
   - Забезпечити коректне завершення процесу по `SIGTERM` / HTTP-команді (закриття SQLite WAL, коректне збереження черги завантажень/транскриптів) для **Idle Reaper**.
2. **Linux (Docker-режим для `compose.linux.yml`)**:
   - Уніфікувати API/MCP-інтерфейс між Desktop (`apps/desktop`) та серверною збіркою (`apps/api` + `apps/web`), щоб у Docker на Linux були доступні ті самі MCP-інструменти завантаження, транскрипції та AI-промптів.
   - Налаштувати `restart: "no"` та збереження стану БД/моделей у монтованому томі.

### Етап 3. Спільне медіасховище (`/data/media`) і контракти шляхів

1. **Конфігурована коренева папка медіа**:
   - Додати підтримку env-змінної (наприклад, `VAUDIO_MEDIA_DIR` / `VIDBEE_DOWNLOAD_DIR`) для автоматичного збереження завантажень і транскриптів у `/data/media/inbox` або `/data/media/working/vaudio`.
2. **Повернення структурованих шляхів у MCP-відповідях**:
   - Переконатися, що MCP-інструменти завантаження та транскрипції повертають абсолютні (або відносні до `/data/media`) шляхи до створених файлів (`.mp4`, `.m4a`, `.txt`, `.srt`, `.json`), щоб інші субагенти (`agent-voicestudio`, `agent-openreel`, `agent-arcreel`, `agent-ffmpeg`) могли одразу їх використовувати.

### Етап 4. Стандартизація іменування та документація для агента

1. **Уніфікація шляхів `Vaudio` / `vidbee`**:
   - Привести у відповідність шляхи конфігурації та БД (`Application Support/Vaudio/` vs `Application Support/vidbee/`) або чітко задокументувати змінні `VIDBEE_AUTOMATION_DESCRIPTOR` і шляхи у документації інтеграції.
2. **Мапа 51 MCP-інструменту**:
   - Згенерувати компактний довідник MCP-інструментів (назви, параметри, типові відповіді) для передачі в `harness/.dsh/agents/vaudio/references/`.

### Етап 5. Верифікація

- Запустити `pnpm run check` (lint, i18n, typecheck, тести).
- Перевірити `GET /health`, `GET /ready` та `POST /mcp` через `host.docker.internal:27100` із тестового контейнера.
- Перевірити повний цикл: запуск у `--background` → завантаження тестового відео в `/data/media/working` → локальна транскрипція → коректне завершення по `SIGTERM`.
