# 122服务器部署说明

本目录是 `utar.renmaiquan.top` 的独立 Node 运行包，不写入人脉圈 V3 的业务数据库、用户、密码或数据资产。

## 固定运行参数

- 应用端口：`127.0.0.1:3017`
- PM2 进程：`utar-english-graduation`
- 代码根：`/www/wwwroot/utar-english-graduation`
- 独立数据根：`/srv/company-data-assets/utar-english-graduation`
- 登录用户名：`yizhuoli`
- 初始密码：通过 GitHub Actions Secret `UTAR_INITIAL_PASSWORD` 注入，不写入仓库

## 部署前条件

1. 122 自托管 Runner 在线，名称为 `v3-122-renmaiquan`，标签包含 `v3-122`。
2. 仓库 Secret `UTAR_INITIAL_PASSWORD` 已设置为用户指定的初始密码。
3. `/usr/bin/node`、`/usr/bin/pm2`、`/usr/bin/curl` 与 `/usr/bin/openssl` 可用。
4. DNS 已将 `utar.renmaiquan.top` 指向 122 服务器。
5. Nginx 与 TLS 证书路径经服务器管理员确认后，安装并启用 `nginx-utar.renmaiquan.top.conf`。

## 安全与回滚

- 初次部署在独立数据根生成 96 字符会话密钥，文件权限为 `0600`。
- 密码只保存 PBKDF2-SHA256 摘要；首次登录必须改密。
- 每次发布建立独立 SHA 目录，健康检查失败时恢复上一个 `current` 目标。
- 学习进度和用户状态位于独立数据根，代码发布不会覆盖。
