/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}", // Đường dẫn đến các file sử dụng Tailwind
    "./public/index.html" // Nếu dùng HTML trực tiếp
  ],
  theme: {
    extend: {}, // Có thể thêm tùy chỉnh màu sắc, font chữ ở đây
  },
  plugins: [], // Thêm plugin nếu cần
}