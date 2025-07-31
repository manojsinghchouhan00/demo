module.exports = {
    plugins: [
        require('@tailwindcss/postcss')({
            config: './tailwind.config.js', // adjust if your config is in a different location
        }),
        require('autoprefixer'),
    ],
}
