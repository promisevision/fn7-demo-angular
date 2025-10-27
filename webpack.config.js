const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  mode: 'development',
  entry: './src/main.ts',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.js',
    publicPath: '/',
    uniqueName: 'angularHost'
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'angularHost',
      remotes: {},
      shared: {
        '@angular/core': { singleton: true, strictVersion: false, eager: true },
        '@angular/common': { singleton: true, strictVersion: false, eager: true },
        '@angular/platform-browser': { singleton: true, strictVersion: false, eager: true },
        '@angular/platform-browser-dynamic': { singleton: true, strictVersion: false, eager: true }
      }
    }),
    new HtmlWebpackPlugin({
      template: './src/index.html',
      inject: 'body'
    })
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'src'),
    },
    port: 4200,
    hot: true,
    historyApiFallback: true,
    headers: {
      'Access-Control-Allow-Origin': '*'
    }
  },
  resolve: {
    extensions: ['.ts', '.js']
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: [
          {
            loader: 'ts-loader',
            options: {
              configFile: 'tsconfig.json'
            }
          }
        ],
        exclude: /node_modules/
      },
      {
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader',
          'postcss-loader'
        ]
      },
      {
        test: /\.html$/,
        use: 'html-loader'
      }
    ]
  }
};
