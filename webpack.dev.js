import { merge } from "webpack-merge";
import common from "./webpack.common.js";

export default merge(common, {
    mode: "development",
    devtool: "eval-source-map",
    devServer: {
        host: "localhost",
        port: 8080,
        watchFiles: ["./src/template.html"],
    },
});
