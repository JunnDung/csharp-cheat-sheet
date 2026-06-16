import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://junndung.github.io',
  base: '/csharp-cheat-sheet',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  integrations: [
    starlight({
      title: 'C# Cheat Sheet',
      description: 'Tra cứu nhanh cú pháp, khái niệm và ví dụ C# bằng tiếng Việt.',
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'Tiếng Việt',
          lang: 'vi',
        },
      },
      pagefind: true,
      lastUpdated: false,
      customCss: ['./src/styles/custom.css'],
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 3,
      },
      sidebar: [
        {
          label: 'Bắt đầu',
          items: [{ label: 'Tổng quan', slug: '' }],
        },
        {
          label: 'Cơ bản',
          items: [
            { label: 'Cú pháp cơ bản', slug: 'basics/syntax' },
            { label: 'Kiểu dữ liệu', slug: 'basics/data-types' },
            { label: 'Biến, hằng và toán tử', slug: 'basics/variables-operators' },
            { label: 'String', slug: 'basics/string' },
            { label: 'DateTime', slug: 'basics/datetime' },
          ],
        },
        {
          label: 'Điều khiển luồng',
          items: [
            { label: 'Điều kiện', slug: 'control-flow/conditions' },
            { label: 'Vòng lặp', slug: 'control-flow/loops' },
          ],
        },
        {
          label: 'Hàm và dữ liệu',
          items: [
            { label: 'Hàm / Method', slug: 'methods/methods' },
            { label: 'Mảng và Collection', slug: 'collections/arrays-collections' },
          ],
        },
        {
          label: 'OOP',
          items: [
            { label: 'OOP', slug: 'oop/oop' },
            { label: 'Interface và Abstract Class', slug: 'oop/interface-abstract' },
          ],
        },
        {
          label: 'Nâng cao',
          items: [
            { label: 'Exception Handling', slug: 'advanced/exceptions' },
            { label: 'LINQ', slug: 'advanced/linq' },
            { label: 'Generics', slug: 'advanced/generics' },
            { label: 'Delegate, Event, Lambda', slug: 'advanced/delegate-event-lambda' },
            { label: 'Async / Await', slug: 'advanced/async-await' },
          ],
        },
        {
          label: '.NET và Framework',
          items: [
            { label: 'File I/O', slug: 'dotnet/file-io' },
            { label: '.NET CLI cơ bản', slug: 'dotnet/dotnet-cli' },
            { label: 'ASP.NET Core cơ bản', slug: 'aspnet-core/basics' },
            { label: 'Entity Framework Core cơ bản', slug: 'ef-core/basics' },
            { label: 'Unity C# cơ bản', slug: 'unity/basics' },
          ],
        },
        {
          label: 'Tra cứu nhanh',
          items: [
            { label: 'Câu hỏi phỏng vấn nhanh', slug: 'interview/questions' },
            { label: 'Snippets thường dùng', slug: 'snippets/common' },
            { label: 'Nguồn tham khảo chính thức', slug: 'references/official-sources' },
          ],
        },
      ],
    }),
  ],
});
