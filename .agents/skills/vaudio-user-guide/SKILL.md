---
name: vaudio-user-guide
description: "Complete English user guide for YAROVISION Vaudio (Desktop and Web): downloading video/audio from 1000+ sites, choosing formats and containers, configuring cookies, running local speech-to-text transcripts, using AI prompts, and troubleshooting common issues. Read this skill when you need to understand how to use the application or help a user operate it."
---

# YAROVISION Vaudio User Guide

**YAROVISION Vaudio** is a desktop and web application for video and audio workflows. It queues downloads with `yt-dlp`, transcribes media locally on the user's machine, and runs AI prompts on those transcripts. Media files and API keys stay local on the device.

## 1. Downloads & Queue

- **Supported sources**: Paste a video, audio, playlist, or channel URL from 1,000+ sites.
- **Adding a download**:
  1. Click **Add URL** (or drag and drop a URL onto the home page).
  2. Click **Fetch** to load title, duration, and available streams.
  3. Choose **Video** or **Audio**, pick a quality/format, and click **Download Video** or **Download Audio**.
  - Dragging and dropping a local audio/video file sends it to **Transcripts** instead.
- **One-click download**: Toggle **OFF/ON** next to **Add URL** (or in **Settings → General**) to skip the format picker and use the default type, quality preset (`Best ≤4K` down to `Worst ≤360p`), and container.
- **Format picker**:
  - **Video / Audio** tabs switch between video streams and audio-only extracts (M4A, Opus, MP3, etc.).
  - Audio rows show bitrate and language; **Settings → Advanced → Remember last audio language** preserves your preference.
  - Pick a **custom folder** per job, or use **Settings → General → Download location**.
  - **Advanced options**: set a **start–end time range** (clip a chapter) and toggle **download subtitles**.
  - If a requested stream is unavailable (e.g., premium 4K), Vaudio falls back to the best available stream and marks **Selected format unavailable**.
- **Playlists & channels**: Switch the dialog to **Playlist** (or paste a playlist/channel URL) to select individual items or set a **start** and **end** index. Playlist jobs group on the home list with a progress count.
- **Queue & history**:
  - Filter by **All**, **Active**, **Completed**, or **Error**.
  - On finished items: **Double-click** to open the file, **Open folder**, **Copy** file to clipboard, **Retry** failed/cancelled jobs, or jump to **Transcript**.
  - Right-click for **Copy URL**, **Show details**, **Delete file**, or **Remove from list**. Multi-select with **Select visible** or `Ctrl/Cmd+A`.
- **Details & Logs**: Open **Show details** for metadata, codec, saved filename, and tags; check the **Logs** tab for the exact `yt-dlp` command and live/saved output.
- **Download settings**:
  - **General**: Download location, one-click defaults, theme, interface language, launch at startup, hide Dock icon on close (macOS).
  - **Metadata**: Filename style (`pretty`, `classic`, `basic`, `nerdy`), optional **via Vaudio** suffix, channel subfolder toggle, embed subtitles/auto-captions/thumbnail/metadata/chapters.
  - **Advanced**: Max concurrent downloads (`1–10`), HTTP/HTTPS proxy, engine/model download source (`Official`, `China/ModelScope`, `Auto`), custom `yt-dlp` config file, completion notifications.

## 2. Formats & Containers

Merged video downloads default to **MP4** and fall back to **MKV** when codecs cannot be muxed into MP4. Configure this in **Settings → General → One-Click Download → Container**:

| Option | yt-dlp Behavior | When to Choose |
| --- | --- | --- |
| **Auto (MP4/MKV)** | Prefer MP4, fall back to MKV if codecs are incompatible | Default; maximizes compatibility without mux failures |
| **MP4** | Force `--merge-output-format mp4 --remux-video mp4` | Needed for QuickTime, iOS, or social uploads (fails if codecs are incompatible) |
| **MKV** | Force `--merge-output-format mkv --remux-video mkv` | Most permissive; supports any codec `yt-dlp` delivers |
| **WebM** | Force `--merge-output-format webm --remux-video webm` | Smallest size for YouTube VP9/AV1 + Opus streams |
| **Original** | No `--merge-output-format` flag | Uses `yt-dlp` built-in defaults |

- Container selection applies to **video** only; audio downloads use the platform's preferred audio container.
- Vaudio uses **remuxing only** (no lossy re-encoding).

## 3. Cookies & Authentication

Use cookies when downloading account-only, age-gated, private, subscriber-only content, or when sites show "Sign in to confirm you're not a bot":

1. **Recommended — Browser Extension**:
   - Install the official browser extension for Chrome/Edge, keep both Vaudio Desktop and the browser running, and sign in to the site in the browser.
   - Verify **Settings → Cookies → Browser extension** shows **Connected** and **Ready**. Leave manual browser/file fields set to **None**/empty.
2. **Manual — Direct Browser-Profile Reading**:
   - In **Settings → Cookies**, select your browser and confirm/enter the profile path.
   - Supported on all browsers on macOS/Linux; **Firefox only** on Windows (use the extension for Chrome/Edge on Windows).
3. **Manual — Netscape `cookies.txt` File**:
   - Export cookies in **Netscape format** (e.g., via *Get cookies.txt LOCALLY* for Chrome/Edge or *cookies.txt* for Firefox).
   - Load it in **Settings → Cookies → Cookies file**. Re-export when the session expires.

## 4. Local Transcription (Speech-to-Text)

Vaudio turns audio/video into searchable, speaker-labeled transcripts **locally on-device** without uploading audio to cloud speech APIs:

- **Starting a transcript**:
  - Open **Transcripts** in the sidebar, click **Add audio or video**, drag/drop a file, or click **Transcribe** on a finished download.
  - Enable **Settings → Transcription → Transcribe after download** to auto-queue transcripts for new downloads.
  - First use downloads the selected local ASR model; afterward, transcription works completely offline.
  - Adjust **Maximum number of active transcripts** if the machine has enough RAM.
- **Reading & Navigating**:
  - Media player on the left, timestamped text on the right (resizable).
  - Click any line or word to seek playback; search highlights matches across text and speaker names.
  - Drag to select a passage to **copy** or create a **share image**.
  - **Follow-mode** keeps the active line in view.
- **Speakers & Sources**:
  - Colored avatars and talking-time bars let you jump to each speaker; **Adjust speakers** pins a count (`Auto`, `1`, `2`, ...) without re-running ASR.
  - Switch between **Video captions** (downloaded subtitle tracks) and **AI transcript** (local ASR) in the header when both exist.
  - Use **Not happy with this transcript?** to switch to a larger model and re-run, or **Transcribe anyway** if a quiet file was marked **No speech**.
- **Models & Languages**:
  - **Whisper**: 100+ languages with auto-detection (`Tiny`, `Base`, `Small`, larger models).
  - **SenseVoice**: CJK + English (including Cantonese).
  - **Parakeet**: English-first.
  - **Qwen3-ASR**: Additional local model option (check hardware notes in **Settings → Transcription**).
- **Export**:
  - Styles: **Transcript** (prose), **Subtitles** (SRT timing), **Segments**, **Whisper** (speaker-aware), **Video + Subs**.
  - Text formats: `.txt` and `.md` with grouping (**None**, **Words**, **Sentences**) and **Show timestamp** toggle.
  - **Video + Subs**: **Soft** (fast, muxed subtitle track, toggleable) or **Hard** (burned into video via re-encode).

## 5. AI Prompts

AI prompts process **transcript text only** (media stays local; API keys stay in the app):

- **Built-in prompts**: **Bullet Points**, **Improve Grammar & Punctuation**, **Generate FAQ**, **Extract Statistics**, **Paraphrase Content**, **Create a mindmap** (Mermaid), and **Translate** (uses `{{uiLanguage}}`).
- **Running a prompt**:
  1. Connect a provider in **Settings → Providers** and click **Use**.
  2. Open a transcript and click a prompt tab (extra prompts are under **All prompts**).
  3. Runs execute in the main process (leaving the page does not abort them). You can view **Thinking**, **Stop**, **Run again**, **Copy** Markdown, or **Share image** (watermark controlled by **Settings → Advanced → Share watermark**).
- **Providers**: Supports cloud APIs (OpenAI, Anthropic, Google, xAI, Groq, Deepseek, OpenRouter, Azure, Hugging Face), local models (**Ollama**, **LM Studio** — no key required), or any **Custom** OpenAI-compatible `/v1` endpoint. Use **Test connection** before saving.
- **Custom prompts**: Manage in **Settings → Prompts** (toggle visibility, **Edit**, **Add prompt**, **Restore defaults**, test with **Run** against a sample transcript, and use `{{uiLanguage}}` for dynamic interface language).

## 6. Troubleshooting & FAQ

- **Download fails or asks to sign in / verify not a bot**: Verify the URL opens in a browser, update the app, and configure [Cookies](#3-cookies--authentication) via the browser extension.
- **Intermittent failures on Facebook, X, or Vimeo**: Update to the latest version, lower **Maximum concurrent downloads**, and attach signed-in cookies.
- **“The channel is not currently live” / “No video could be found”**: The source stream is offline, removed, or has no downloadable media—verify in a browser first.
- **Slow downloads**: Check network/proxy settings and reduce concurrent downloads.
- **macOS “file is damaged”**: Remove the quarantine attribute:
  ```bash
  xattr -rd com.apple.quarantine /Applications/Vaudio.app/
  ```
