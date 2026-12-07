# Changelog

## 0.2.0

* 基础环境升级
  - Node.js >= 24.22.3
  - npm >= 11.19.1
  - 开发环境、CI 和运行镜像同步升级 Node.js 和 npm
  - TypeScript -> 7.0.2
  - `nstarter-tsconfig` -> 0.6.0
  - ESLint -> 10
  - `eslint-config-nstarter` -> 5。自定义规则及忽略项迁入 ESM 配置 `eslint.config.js`

* 迁移至阿里云函数计算 FC 3.0
  - 函数入口编译为原生 ESM，由 Node.js 24 直接运行 `dist/index.js`
  - 使用 Serverless Devs 部署 Node.js 24 自定义容器。`Funfile` 中的构建步骤迁入 `Dockerfile`，`template.yml` 中的函数配置迁入 `s.yaml`，按部署环境配置镜像地址、角色、VPC 和日志
  - 原 handler 中的请求处理逻辑迁入 HTTP 服务，监听 9000 端口。示例触发器接收函数签名认证的 POST 请求
  - `raw-body` -> 4.0.0，以 UTF-8 读取请求体，上限为 64 KB

## 0.1.0
