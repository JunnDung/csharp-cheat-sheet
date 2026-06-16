# C# Cheat Sheet

Website tài liệu tra cứu nhanh C# bằng tiếng Việt, xây bằng Astro + Starlight. Nội dung tập trung vào cú pháp, khái niệm, lỗi thường gặp và ví dụ code ngắn.

## Tính năng chính

- Search toàn trang bằng Pagefind/Starlight.
- Sidebar theo chủ đề, table of contents từng trang.
- Dark mode / light mode.
- Syntax highlight và nút copy code cho C#.
- Nội dung Markdown/MDX, dễ thêm trang mới.
- Responsive cho mobile.
- Có trang nguồn tham khảo chính thức để đối chiếu Microsoft Learn và Unity Docs.

## Tech stack

- Astro
- Starlight
- MDX
- TypeScript
- Shiki syntax highlighting
- Pagefind search

## Cài đặt

```bash
npm install
```

## Chạy local

```bash
npm run dev
```

Lệnh này build site, tạo chỉ mục Pagefind và chạy bản preview ở `http://127.0.0.1:4321` để chức năng tìm kiếm hoạt động đầy đủ.

Nếu chỉ cần sửa nội dung nhanh và chưa cần search:

```bash
npm run dev:fast
```

Lưu ý: Starlight/Pagefind chỉ tìm kiếm trong production build, nên `dev:fast` sẽ hiển thị cảnh báo search chưa khả dụng.

## Build

```bash
npm run build
```

Xem bản build:

```bash
npm run preview
```

## Deploy

Repo này đã có GitHub Actions workflow tại `.github/workflows/deploy.yml` để deploy lên GitHub Pages.

Các bước trên GitHub:

1. Vào repository `JunnDung/csharp-cheat-sheet`.
2. Mở `Settings` → `Pages`.
3. Ở `Build and deployment`, chọn `Source: GitHub Actions`.
4. Push code lên branch `main`.
5. Đợi workflow `Deploy to GitHub Pages` chạy xong trong tab `Actions`.

URL sau khi deploy:

```txt
https://junndung.github.io/csharp-cheat-sheet/
```

Build ra thư mục `dist/`, có thể deploy lên GitHub Pages, Vercel hoặc Netlify.

## Cấu trúc thư mục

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

## Thêm trang cheat sheet mới

1. Tạo file `.mdx` trong `src/content/docs/`.
2. Thêm frontmatter `title`, `description`, `tags`.
3. Viết theo format: ghi nhớ nhanh, cú pháp, ví dụ, lỗi thường gặp, từ khóa tìm kiếm.
4. Thêm trang vào `sidebar` trong `astro.config.mjs`.
5. Nếu nội dung lấy từ tài liệu nền tảng, thêm link vào phần tham khảo hoặc trang `references/official-sources`.
