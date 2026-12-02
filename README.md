# 吉珠电子布告栏 — 用户端前端

校园电子布告栏（BBS）的用户端 Web 前端，2023 年校园项目。用户可以在这里浏览帖子、发帖、评论、点赞收藏、关注他人、管理个人主页。

相关仓库：后端见 [jizhubbs-springcloud](https://github.com/fushon2000/jizhubbs-springcloud)，管理后台见 [jizhubbs-admin](https://github.com/fushon2000/jizhubbs-admin)。

## 功能

- 首页：推荐 / 最新两个帖子流
- 帖子详情：正文、评论、点赞、收藏、转发
- 发帖：写文章、发布帖子、编辑帖子
- 个人主页（`/:uid`）：总览、帖库、收藏、点赞、关注
- 学院频道：按学院浏览帖子
- 搜索、登录、音乐盒

## 技术栈

- Vue 2.6.14 + Element UI 2.15 + Vue Router 3 + Vuex 3
- Axios（请求拦截器自动带 token；响应码 508 / 512 / 514 表示登录失效，会提示重新登录）
- vue-froala-wysiwyg 富文本编辑器
- Vue CLI 5、Webpack 5、gzip 压缩打包

## 目录结构

```
src/
├── api/          # 接口封装：posting、comment、follow、user、music、dataDictionary
├── components/   # Header、Footer、PostingItem、SearchBox、MusicBox、SaveMask 等
├── pages/        # Home、PostingDetail、PublishPosting、EditPosting、WriteArticle、
│                 # Homepage、Department、Login、Search
├── router/       # 路由表
├── store/        # Vuex：user、audio、dataDictionary
├── utils/        # request（axios 实例）、auth（token 存取）
└── opt/nginx.conf  # 生产部署用的 nginx 配置参考
```

## 运行

依赖后端：先把 [jizhubbs-springcloud](https://github.com/fushon2000/jizhubbs-springcloud) 的网关跑起来（默认 `localhost:6000`）。

```bash
npm install
npm run serve   # 开发服务器，端口 80；/api 会代理到 http://localhost:6000
npm run build   # 生产打包
npm run lint
```

开发环境的代理规则在 `vue.config.js` 里：`/api` 代理到网关，由网关按路径分发到各个后端服务。

## 说明

- 接口基地址是相对路径 `/api`，不直接写后端地址，部署时由 nginx / 开发代理转发。
- 图片等静态资源（背景图、校徽）不在本次上传的文件清单里，需要另外补传，见仓库 Issues 或自行从原项目复制 `src/assets`、`src/pages/**/img` 下的图片文件。
