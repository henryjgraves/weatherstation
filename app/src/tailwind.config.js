module.exports = {
  theme: {
    extend: {
      animation: {
        rainbow: 'rainbow 3s linear infinite',
      },
      keyframes: {
        rainbow: {
          to: { 'background-position': '400% 0' },
        },
      },
    },
  },
};
