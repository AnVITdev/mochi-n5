# NihongoNiva

**English** · [Tiếng Việt](README.vi.md)　 |　 [Open the app](https://nihongoniva.vercel.app/learn.html) · [Practice speaking](https://nihongoniva.vercel.app/speak.html) · [Try an N5 exam](https://nihongoniva.vercel.app/exam.html)

Learn beginner Japanese in short sessions, from your first kana to a four-turn conversation. No account or AI key is needed for lessons. Choose your native language on the first visit. English and Vietnamese are built in. Spanish and Portuguese use downloadable language packs.

| Follow a lesson | Choose an activity | Practice a conversation |
| --- | --- | --- |
| [![Lesson 1 and the kana starter](media/lessons-en.png)](https://nihongoniva.vercel.app/learn.html) | [![Speaking practice menu](media/speaking-en.png)](https://nihongoniva.vercel.app/speak.html) | [![Ordering food and asking for directions](media/situations-en.png)](https://nihongoniva.vercel.app/speak.html) |

## Start with five minutes

1. **Learn a few words.** Try Lesson 0 for hiragana and katakana, or open Lesson 1 to introduce yourself. The 25 lessons cover 411 vocabulary entries, grammar, listening, speaking and short tests.
2. **Say them aloud.** Open **Speak → Everyday conversations → Getting acquainted**. Listen, answer in Japanese and replay your recording. Pick another of the 14 situations when you feel ready.
3. **Come back tomorrow.** Check [Review](https://nihongoniva.vercel.app/review.html) for words due and set a daily target of 5, 10 or 15 words in [Profile](https://nihongoniva.vercel.app/profile.html). Progress stays in this browser on this device. Clearing site data can erase it.

[Kanji](https://nihongoniva.vercel.app/kanji.html) includes stroke guides for a 220-character course and a separate 118-character set. Each of the six original N5 mock exams has 43 written and 24 listening questions, with 90 minutes to finish.

## Speaking and feedback

Open one section at a time. **Practice by lesson** offers shadowing and role-play. **Hands-free practice** plays a cue, listens for your reply and continues after a pause. Use headphones and leave a short gap between words. Pause or end the activity to turn the mic off.

In scored sentence practice the target is **75/100**. Check what the app heard against the example before repeating the whole sentence. Recognition errors can affect the score. Optional audio comparison measures timing, pauses and similarity to the example. Neither score measures pitch accent.

| Activity | Speech recognition |
| --- | --- |
| Japanese lessons, scenarios and mic test | ReazonSpeech on your device. About 177 MB including the runtime on first use. The browser keeps the model for later sessions. |
| Vietnamese answers or optional multilingual input | Local Whisper, about 252 MB for the model. |
| Confirmed Groq tutor call | Groq Whisper by default. If transcription is limited, switch to ReazonSpeech for Japanese or type. The tutor still needs its own API quota. |

Opening **Speak** does not turn on the mic or download speech models. Use **Voice & microphone** to test the mic, download ReazonSpeech over Wi-Fi in advance or remove the model. If Zalo or Messenger blocks recording, open the link in Chrome or Safari.

**AI calls are optional.** A linked Gemini, Groq, OpenRouter or custom provider is selected in the confirmation dialog. Check the provider before calling. It receives conversation text and may charge for usage. Saving a Groq key does not send lesson audio to Groq. Local Qwen requires a separate GGUF file of about 1.12 GB and sufficient memory.

## Deployment and credits

This repository contains the compiled web app, API handlers and deployment tools. Pushing to `main` triggers Vercel. [The build script](prepare-model.mjs) copies `site/` to `web-dist/`, downloads pinned ReazonSpeech and Whisper weights and verifies SHA-256 before publishing. [Model manifest](site/asr/reazon.json) · [Speech notices](site/asr/NOTICE.txt) · [Whisper](https://huggingface.co/onnx-community/whisper-small)

- [Tofugu and WaniKani](https://github.com/tofugu/japanese-vocabulary-pronunciation-audio) provide 266 vocabulary recordings under CC BY-SA 4.0. The 25 [Tatoeba](https://tatoeba.org/en/downloads) recordings by fal, huizi99, Mizu and yomi have individual terms including noncommercial restrictions. Synthesized Japanese uses [VOICEVOX Nemo](https://voicevox.hiroshiba.jp/nemo/term/). Check [recording credits](site/RECORDINGS.txt) before reuse.
- [Image, Lucide and KanjiVG credits](site/CREDITS20.txt) · [OpenMoji](https://openmoji.org/) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)) · [Open-Meteo](https://open-meteo.com/) · [NHK headlines](https://www3.nhk.or.jp/news/) · [Kuromoji.js](https://github.com/takuyaa/kuromoji.js)
