import Home from "../../views/Home";
//import Home from "../../pages/zh-CN/index";
import Changelog from "../../pages/zh-CN/changelog";

export default [
  /*  {
        path: '/',
        name: 'Home',
        redirect: '/zh-CN',
    },*/
      {
          path: '/',
          name: 'Home',
          component: Home
      },
    {
        path: '/about',
        name: '关于',
        component: () => import(/* webpackChunkName: "about" */ '../../views/About.vue')
    },
    {
        path: '/other',
        name: '其他',
        component: () => import(/* webpackChunkName: "about" */ '../../views/other.vue')
    },
    {
        path: '/zh-CN',
        name: '主页',
        component: () => import(/* webpackChunkName: "about" */ '../../pages/zh-CN/index.vue'),
    },
    {
        path: '/guide',
        name: '指南',
        redirect: '/guide/design',
        component: () => import(/* webpackChunkName: "about" */ '../../pages/zh-CN/guide.vue'),
        children: [{
            path: "/guide/design",
            name: '设计原则',
            component: () =>
                import ( /* webpackChunkName: "page" */ '../../pages/zh-CN/design.vue'),
        }, {
            path: "/guide/nav",
            name: '导航',
            component: () =>
                import ( /* webpackChunkName: "page" */ '../../pages/zh-CN/nav.vue'),
        }]
    },
    {
        path: '/theme',
        name: '主题',
        component: () => import(/* webpackChunkName: "about" */ '../../pages/zh-CN/theme.vue'),
    }, {
        path: '/resource',
        name: '资源',
        component: () => import(/* webpackChunkName: "about" */ '../../pages/zh-CN/resource.vue'),
    },
    {
        path: '/component',
        name: '组件',
        redirect: '/component/changelog',
        component: () => import(/* webpackChunkName: "about" */ '../../pages/zh-CN/component.vue'),
        children: [
            {
                path: "/component/changelog",
                name: '更新日志',
                component: Changelog
            },
            {
                path: "/component/installation",
                name: '安装',
                component: Changelog
            },
            {
                path: "/component/quickstart",
                name: '快速上手',
                component: Changelog
            },
            {
                path: "/component/custom-theme",
                name: '自定义主题',
                component: Changelog
            },
            {
                path: "/component/table",
                name: '桌面',
                component: Changelog
            }

        ]

    },

]