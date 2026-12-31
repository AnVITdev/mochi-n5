# NihongoNiva

[English](README.md) · **Tiếng Việt**　 |　 [Vào học](https://nihongoniva.vercel.app/learn.html) · [Luyện nói](https://nihongoniva.vercel.app/speak.html) · [Thi thử N5](https://nihongoniva.vercel.app/exam.html)

Học tiếng Nhật từ bảng chữ cái đến những đoạn hội thoại ngắn. Bạn có thể học ngay mà không cần tài khoản hay khóa AI. Lần đầu mở trang, hãy chọn tiếng mẹ đẻ. Tiếng Việt và tiếng Anh có sẵn. Tiếng Tây Ban Nha và tiếng Bồ Đào Nha cần tải gói ngôn ngữ.

| Lộ trình bài học | Chọn cách luyện nói | Hội thoại tình huống |
| --- | --- | --- |
| [![Bài 0 và Bài 1](media/lessons-vi.png)](https://nihongoniva.vercel.app/learn.html) | [![Năm mục trên trang Nói](media/speaking-vi.png)](https://nihongoniva.vercel.app/speak.html) | [![Gọi món và hỏi đường](media/situations-vi.png)](https://nihongoniva.vercel.app/speak.html) |

## Thử học trong năm phút

1. **Học vài từ mới.** Bắt đầu từ Bài 0 nếu bạn chưa biết hiragana và katakana. Nếu đã đọc được kana, vào Bài 1 để tập giới thiệu bản thân. Có 25 bài với 411 mục từ, ngữ pháp, nghe, nói và kiểm tra ngắn.
2. **Nói thành câu.** Vào **Nói → Hội thoại tình huống**, chọn chủ đề làm quen, nghe câu hỏi rồi trả lời bằng tiếng Nhật. Mỗi tình huống có bốn lượt. Bạn có thể nghe lại bản thu rồi thử chủ đề khác trong 14 tình huống.
3. **Ôn vào hôm sau.** Vào [Ôn tập](https://nihongoniva.vercel.app/review.html) để xem từ đến hạn. Đặt mục tiêu 5, 10 hoặc 15 từ mỗi ngày trong [Hồ sơ](https://nihongoniva.vercel.app/profile.html). Tiến độ nằm trong trình duyệt trên thiết bị đang dùng. Xóa dữ liệu trang có thể làm mất tiến độ.

Mục [Kanji](https://nihongoniva.vercel.app/kanji.html) hướng dẫn viết theo nét với bộ 220 chữ và bộ 118 chữ. Sáu đề thi thử N5 do nhóm tự soạn, mỗi đề có 43 câu viết và 24 câu nghe trong 90 phút.

## Luyện nói và xem điểm

Bấm vào mục muốn học để mở, bấm lần nữa để thu gọn. **Luyện theo bài** có nói đuổi và đóng vai. **Luyện rảnh tay** phát câu gợi ý, mở mic để nghe câu trả lời rồi chuyển lượt. Hãy đeo tai nghe và nghỉ một chút giữa các từ. Bấm tạm dừng hoặc kết thúc để ngắt mic.

Mục tiêu khi luyện câu theo mẫu là **75/100**. So phần máy nghe được với câu mẫu để biết cụm nào cần nói lại. Máy có thể chép sai. Tùy chọn **So với mẫu** so sánh âm thanh, thời lượng và khoảng nghỉ. Cả hai cách chấm đều chưa đo trọng âm.

| Hoạt động | Cách xử lý bản thu |
| --- | --- |
| Bài tiếng Nhật, hội thoại tình huống và thử mic | ReazonSpeech chạy trên máy. Lần đầu tải khoảng 177 MB gồm bộ chạy. Trình duyệt giữ lại mô hình cho lần sau. |
| Trả lời bằng tiếng Việt hoặc chọn đầu vào đa ngôn ngữ | Whisper chạy trên máy, mô hình khoảng 252 MB. |
| Xác nhận gọi gia sư Groq | Mặc định gửi bản thu tới Groq Whisper. Nếu hết hạn mức nhận giọng, đổi mic sang ReazonSpeech để nói tiếng Nhật hoặc nhập chữ. Gia sư vẫn cần hạn mức riêng để trả lời. |

Mở trang **Nói** chưa bật mic hay tải mô hình. Vào **Giọng đọc và mic** để thu thử, tải trước ReazonSpeech bằng Wi-Fi hoặc xóa mô hình. Nếu Zalo hay Messenger chặn mic, hãy mở cùng đường dẫn bằng Chrome hoặc Safari.

**Gọi gia sư AI là tùy chọn.** Hộp xác nhận tự chọn Gemini, Groq, OpenRouter hoặc máy chủ bạn đã liên kết. Hãy kiểm tra dịch vụ trước khi gọi. Nhà cung cấp nhận nội dung hội thoại dạng chữ và có thể tính phí. Lưu khóa Groq không làm bản thu bài học gửi tới Groq. Qwen chạy trên máy cần tệp GGUF riêng khoảng 1,12 GB và đủ RAM.

## Triển khai và ghi công

Kho này chứa bản web đã biên dịch, các hàm API và công cụ triển khai. Khi đẩy lên `main`, Vercel chạy [tập lệnh triển khai](prepare-model.mjs) để sao chép `site/` sang `web-dist/`, tải đúng phiên bản ReazonSpeech và Whisper rồi kiểm tra SHA-256 trước khi phát hành. [Danh sách tệp](site/asr/reazon.json) · [Giấy phép nhận giọng](site/asr/NOTICE.txt) · [Whisper](https://huggingface.co/onnx-community/whisper-small)

- 266 mục từ dùng bản thu của [Tofugu và WaniKani](https://github.com/tofugu/japanese-vocabulary-pronunciation-audio) theo CC BY-SA 4.0. 25 câu từ [Tatoeba](https://tatoeba.org/en/downloads) do fal, huizi99, Mizu và yomi đọc có điều kiện sử dụng riêng, trong đó có giới hạn phi thương mại. Giọng Nhật tổng hợp dùng [VOICEVOX Nemo](https://voicevox.hiroshiba.jp/nemo/term/). Xem [nguồn và giấy phép từng bản thu](site/RECORDINGS.txt) trước khi sử dụng lại.
- [Nguồn ảnh, Lucide và KanjiVG](site/CREDITS20.txt) · [OpenMoji](https://openmoji.org/) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)) · [Open-Meteo](https://open-meteo.com/) · [Tiêu đề NHK](https://www3.nhk.or.jp/news/) · [Kuromoji.js](https://github.com/takuyaa/kuromoji.js)
