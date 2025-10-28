import path from "path";
import { fileURLToPath } from "url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import { rspack, SourceMapDevToolPlugin } from "@rspack/core";
import webpack from "webpack";
import MiniCssExtractPlugin from "mini-css-extract-plugin";

const WebpackSourceMapDevToolPlugin = webpack.SourceMapDevToolPlugin;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isRunningWebpack = !!process.env.WEBPACK;
const isRunningRspack = !!process.env.RSPACK;
if (!isRunningRspack && !isRunningWebpack) {
  throw new Error("Unknown bundler");
}

/**
 * @type {import('webpack').Configuration | import('@rspack/cli').Configuration}
 */
const config = {
  mode: "production",
  devtool: false,
  entry: {
    main: "./src/index",
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: [
          isRunningRspack
            ? rspack.CssExtractRspackPlugin.loader
            : MiniCssExtractPlugin.loader,
          "css-loader",
        ],
        type: "javascript/auto",
      },
    ],
  },
  plugins: [
    isRunningRspack
      ? new rspack.CssExtractRspackPlugin({})
      : new MiniCssExtractPlugin({}),
    new HtmlWebpackPlugin(),
    isRunningRspack
      ? new SourceMapDevToolPlugin({
          test: /\.css$/,
          filename: "[file].map",
          moduleFilenameTemplate: "[absolute-resource-path]",
        })
      : new WebpackSourceMapDevToolPlugin({
          test: /\.css$/,
          filename: "[file].map",
          moduleFilenameTemplate: "[absolute-resource-path]",
        }),
  ],
  output: {
    clean: true,
    path: isRunningWebpack
      ? path.resolve(__dirname, "webpack-dist")
      : path.resolve(__dirname, "rspack-dist"),
    filename: "[name].js",
  },
};

export default config;
