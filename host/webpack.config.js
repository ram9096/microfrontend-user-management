const HtmlWebpackPlugin = require("html-webpack-plugin");

const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  mode: "development",
  entry: "./src/index.js",
  devServer: {
    port: 3000,
    historyApiFallback: true,
  },
  output: {
    publicPath: "auto",
  },

  resolve: {
    extensions: [".js", ".jsx"],
  },

  module: {
    rules: [
      {
  test: /\.jsx?$/,
  exclude: /node_modules/,
  type: "javascript/auto",
  use: {
    loader: "babel-loader",
  },
},
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "host",
      filename: "remoteEntry.js",

      remotes: {
        auth: "auth@http://localhost:3001/remoteEntry.js",
        dashboard: "dashboard@http://localhost:3002/remoteEntry.js",
        profile: "profile@http://localhost:3003/remoteEntry.js",
        settings: "settings@http://localhost:3004/remoteEntry.js",
      },
      exposes: {
        "./store": "./src/store/store.js",
        "./Navbar":"./src/components/Navbar.jsx",
        "./Reusable":"./src/components/Reusable.jsx"
      },
      shared: {
  react: {
    singleton: true,
    requiredVersion: false,
  },
  "react-dom": {
    singleton: true,
    requiredVersion: false,
  },
  "react-router": {
    singleton: true,
    requiredVersion: false,
  },
  "react-router-dom": {
    singleton: true,
    requiredVersion: false,
  },
}
    }),

    new HtmlWebpackPlugin({ template: "./public/index.html" }),
  ],
};
