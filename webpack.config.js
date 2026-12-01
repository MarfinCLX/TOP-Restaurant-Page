const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  mode: "development",
  entry: "./src/index.js",            // откуда webpack начинает собирать
  output: {
    filename: "main.js",              // как назвать собранный файл
    path: path.resolve(__dirname, "dist"), // куда его положить
    clean: true,                      // чистить dist перед каждой сборкой
  },
  devtool: "eval-source-map",         // в консоли ошибки показывают твои строки, а не собранные
  devServer: {
    watchFiles: ["./src/template.html"], // обновлять страницу при правке шаблона
  },
  plugins: [
    new HtmlWebpackPlugin({ template: "./src/template.html" }), // берёт твой шаблон и сам подключает main.js
  ],
  module: {
    rules: [
      { test: /\.css$/i, use: ["style-loader", "css-loader"] },       // чтобы работал import './styles.css'
      { test: /\.(png|jpe?g|gif|svg|webp|avif)$/i, type: "asset/resource" }, // картинки через import
      { test: /\.(woff2?|ttf|otf)$/i, type: "asset/resource" },         // шрифты, если будут локальные
    ],
  },
};