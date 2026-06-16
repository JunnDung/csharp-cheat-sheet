# C# Cheat Sheet

C# Cheat Sheet là website tài liệu tiếng Việt giúp tra cứu nhanh cú pháp, khái niệm và ví dụ thực hành C#. Dự án được xây dựng bằng Astro + Starlight, phù hợp cho người mới học C#, sinh viên ôn tập, hoặc lập trình viên cần một nơi xem lại kiến thức cốt lõi thật nhanh.

## Demo

Website đã được deploy tại:

```txt
https://junndung.github.io/csharp-cheat-sheet/
```

## Nội Dung Chính

Tài liệu được chia theo từng nhóm kiến thức để dễ học và dễ tra cứu:

- Cơ bản: cú pháp, kiểu dữ liệu, biến, toán tử, string, DateTime.
- Điều khiển luồng: điều kiện, vòng lặp.
- Hàm và dữ liệu: method, mảng, collection.
- Lập trình hướng đối tượng: class, object, kế thừa, đa hình, interface, abstract class.
- Chủ đề nâng cao: exception handling, LINQ, generics, delegate, event, lambda, async/await.
- .NET ecosystem: File I/O, .NET CLI, ASP.NET Core, Entity Framework Core.
- Unity C# cơ bản.
- Câu hỏi phỏng vấn nhanh và snippets thường dùng.
- Nguồn tham khảo chính thức từ Microsoft Learn và Unity Docs.

## Tính Năng

- Tìm kiếm toàn trang bằng Pagefind.
- Sidebar theo chủ đề và mục lục tự động trong từng trang.
- Giao diện sáng/tối.
- Syntax highlighting cho C#.
- Nút copy code trong các ví dụ.
- Nội dung viết bằng MDX, dễ mở rộng.
- Responsive tốt trên desktop và mobile.
- Deploy tự động lên GitHub Pages bằng GitHub Actions.

## Công Nghệ Sử Dụng

- Astro
- Starlight
- MDX
- TypeScript
- Shiki
- Pagefind
- GitHub Pages
- GitHub Actions

## Chạy Dự Án Ở Local

Cài dependencies:

```bash
npm install
```

Chạy bản local đầy đủ, có search:

```bash
npm run dev
```

Lệnh này sẽ build site, tạo chỉ mục Pagefind và chạy bản preview tại:

```txt
http://127.0.0.1:4321
```

Chạy nhanh khi chỉ cần chỉnh nội dung, chưa cần search:

```bash
npm run dev:fast
```

Lưu ý: Starlight/Pagefind chỉ hoạt động đầy đủ trong production build, vì vậy `dev:fast` có thể hiển thị cảnh báo search chưa khả dụng.

## Build

```bash
npm run build
```

Xem bản build:

```bash
npm run preview
```

<<<<<<< HEAD
## Deploy

Dự án đã có workflow tại:

```txt
.github/workflows/deploy.yml
```

Mỗi khi push lên branch `main`, GitHub Actions sẽ tự build và deploy website lên GitHub Pages.

Nếu cần bật Pages lần đầu:

1. Vào repository `JunnDung/csharp-cheat-sheet`.
2. Mở `Settings` -> `Pages`.
3. Ở `Build and deployment`, chọn `Source: GitHub Actions`.
4. Vào tab `Actions` để theo dõi workflow deploy.

## Cấu Trúc Thư Mục
=======
## Cấu trúc thư mục
>>>>>>> 63c66d1fac018a8768e9626d1e13153693ce2807

```txt
src/content/docs/
├── index.mdx
├── basics/
├── control-flow/
├── methods/
├── collections/
├── oop/
├── advanced/
├── dotnet/
├── aspnet-core/
├── ef-core/
├── unity/
├── interview/
├── snippets/
└── references/
```

## Thêm Trang Cheat Sheet Mới

1. Tạo file `.mdx` trong `src/content/docs/`.
2. Thêm frontmatter gồm `title`, `description`, `tags`.
3. Viết nội dung theo cấu trúc gợi ý: ghi nhớ nhanh, cú pháp, ví dụ, lỗi thường gặp, từ khóa tìm kiếm.
4. Thêm trang vào `sidebar` trong `astro.config.mjs`.
5. Nếu nội dung tham khảo từ tài liệu chính thức, thêm link nguồn ở cuối trang hoặc trong `references/official-sources`.

## Mục Tiêu Dự Án

Dự án hướng tới một cheat sheet C# bằng tiếng Việt có thể dùng hằng ngày: đủ ngắn để tra nhanh, đủ chi tiết để hiểu đúng, và có nhiều ví dụ thực tế để người học chuyển từ lý thuyết sang code dễ hơn.

## License

Dự án dùng cho mục đích học tập và tham khảo.
