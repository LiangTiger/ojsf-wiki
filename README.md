# OJSF 信息学竞赛 Wiki

这是 OJSF 的 144 节信息学自学课程静态站点，包含 120 节知识课、24 节训练课、K043 交互演示及真题练习入口。线上版本见 [wiki.ojsf.cn](https://wiki.ojsf.cn/)。

## 本地预览

在仓库根目录启动一个本地静态服务器，再打开 `http://localhost:8000/`。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## 修改课程

- `index.html` 是课程目录，包含搜索使用的课程编号和关键词。
- `lessons/` 存放知识课、训练课和演示。更新课程时请保留课号和文件名，以免既有链接失效。
- `papers/` 存放真题入口与出处，`assets/` 存放站点的样式和脚本。

## 更新线上 Wiki

在本地仓库修改并预览后，将提交推送到 GitHub 的 `main` 分支。正式站每五分钟检查一次 `main`，校验课程和站内链接，通过后才切换到新版本。在线校验失败时，服务器会切回上一版。

如果在 GitHub 网页直接修改了内容，下一次开始本地编辑前运行 `git pull --ff-only`，把本地分支更新到 GitHub 的版本。

## 许可

本项目有权授权的原创讲义、课程文本和教学示例采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，站点的原创样式和功能代码采用 MIT 许可。第三方题目、题库和资料保留各自的出处与权利。具体范围见 [LICENSE](LICENSE)。
