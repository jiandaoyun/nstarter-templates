# Changelog

## v5.0.0（未发布）

### 核心变更

* 基础框架组件升级
  - Node.js >= 24.22.3
  - npm >= 11.19.1
* 三个模板均使用 TypeScript 7.0.2 构建，采用 `nstarter-tsconfig` 0.6 的编译配置。
* ESLint 升级至 10，使用 `eslint-config-nstarter` 5 的扁平配置。各模板通过 `eslint.config.js` 以 ESM 方式加载规则。
* Express 和 npm 包模板的测试从 Mocha、Chai 迁移至 `node:test` 和 `node:assert/strict`。覆盖率工具从 nyc 迁移至 c8，生成 LCOV 和 HTML 报告。

### 模板变更

* `service-express`
  - `nstarter-core` 升级至 1.4，Mongoose 升级至 9，同步升级 MongoDB、Redis、RabbitMQ、gRPC 和 OpenTelemetry 相关组件。
  - TypeScript 相对导入和再导出显式使用 `.js` 后缀，目录入口写为 `./目录/index.js`。服务继续以 CommonJS 运行。
  - 实体 Schema 生成复用 `server/tsconfig.build.json`。测试先由 TypeScript 编译，再由 Node.js 执行。
* `npm-package`
  - 使用 `nstarter-tsconfig/npm` 和 `nstarter-tsconfig/esm` 构建双入口。通过 `package.json` 的 `exports` 分别声明 CommonJS、ESM 和类型入口。
  - 新增 `test/tsconfig.json`，供 IDE 和测试命令共用。`npm test` 按包名验证 `require()` 和 `import()` 两种加载方式。
* `function-compute-aliyun`
  - 迁移至阿里云函数计算 FC 3.0，使用 Serverless Devs 和 `s.yaml` 部署 Node.js 24 自定义容器。
  - 函数入口改为监听 9000 端口的 HTTP 服务，示例触发器接收签名 POST 请求。

### Breaking changes

* 现有工程升级时，将开发机、CI 和运行镜像更新至上述 Node.js 和 npm 版本，并将自定义 ESLint 规则及忽略项迁移到 `eslint.config.js`。
* npm 包默认只导出包根入口。使用方若直接导入包内的 `dist/...` 路径，应改为按包名导入。需要公开子路径的包应在 `exports` 中显式声明。
* 函数计算项目需将 `Funfile` 中的镜像构建步骤迁入 Dockerfile，将 `template.yml` 中的函数配置迁入 `s.yaml`，并按原环境补齐镜像地址、角色、VPC 和日志设置。原有 handler 的请求处理逻辑需接入 HTTP 服务。
