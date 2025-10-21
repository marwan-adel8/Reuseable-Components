/** @type {import('tailwindcss').Config} */
export default { // تم تغيير module.exports إلى export default
  // 1. **الإعداد الحاسم:** يخبر هذا Tailwind أن وضع الليل يجب أن يُفعَّل
  // عند إضافة الفئة 'dark' إلى عنصر <html> (وهذا ما يفعله كود React).
  darkMode: 'class', 
  
  // 2. تحديد المسارات التي يجب أن يبحث فيها Tailwind عن الفئات
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      // يمكنك إضافة خطوط مخصصة أو ألوان هنا
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
