# 后端（共享留言板）部署说明

这套代码放在仓库里，由 Vercel 提供后端运行和免费数据库，留言所有人可见、跨设备保存。

## 一、申请免费数据库（Upstash Redis）

1. 打开 https://upstash.com/ ，注册并登录。
2. 新建一个 Redis 数据库（Region 选离你近的，免费套餐即可）。
3. 进入数据库详情，复制两项：
   - `REST API URL`
   - `REST API Token`

## 二、在 Vercel 导入仓库

1. 打开 https://vercel.com/ ，用 GitHub 账号登录。
2. 点 **Add New → Project**，导入 GitHub 仓库 `wavesBerserker.github.io`。
3. 框架预设选 **Other**，直接点 **Deploy**（先不用改设置）。

## 三、配置数据库环境变量

在 Vercel 项目里：**Settings → Environment Variables**，添加两项：

| Name | Value |
| --- | --- |
| `KV_REST_API_URL` | 第一步的 REST API URL |
| `KV_REST_API_TOKEN` | 第一步的 REST API Token |

保存后，到 **Deployments** 里重新部署一次（Redeploy）让变量生效。

## 四、访问

部署完成后，Vercel 会给一个 `https://<名字>.vercel.app` 域名。
在线留言板在这个域名下使用；GitHub Pages 地址只跑静态页面，不包含后端接口。

## 说明

- 后端接口文件：`api/messages.js`
- 留言存在 Upstash Redis，免费额度内够用；超出后按平台规则计费。
- 页面和代码里不包含任何 AI 相关署名或标识。
