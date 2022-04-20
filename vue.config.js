const path = require('path')

function resolve(dir) {
  return path.resolve(__dirname, dir)
}
module.exports = {
  productionSourceMap:false,
  pages: {
    index: {
      entry: 'examples/main.js', // 运行入口
      template: 'public/index.html',
      filename: 'index.html'
    }
  },
  configureWebpack: {
    resolve: {
      extensions: ['.js', '.vue', '.json'],
      alias: {
        packages: resolve('packages'),
        assets: resolve('examples/assets'),
        views: resolve('examples/views')
      }
    }
  },
  chainWebpack: (config) => {
    config.module.rule('js').include.add('/packages').end();
    /*配置解析Markdown文件*/
    config.module.rule('md')
        .test(/\.md$/)
        .use('vue-loader')
        .loader('vue-loader')
        .end()
        .use('vue-markdown-loader')
        .loader('vue-markdown-loader/lib/markdown-compiler')
        .options({
          raw: true,

        })
  }
}