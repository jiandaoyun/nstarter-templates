# Changelog

## 0.4.0

* 基础框架组件升级
  - Node.js >= 24.22.3
  - npm >= 11.19.1
  - 开发环境和 CI 同步升级 Node.js 和 npm
  - TypeScript -> 7.0.2
  - `nstarter-core` -> 1.4.0
  - `nstarter-tsconfig` -> 0.6.0
  - ESLint -> 10
  - `eslint-config-nstarter` -> 5。自定义规则及忽略项迁入 ESM 配置 `eslint.config.js`

* 调整 CommonJS 和 ESM 入口
  - 使用 `nstarter-tsconfig/npm` 和 `nstarter-tsconfig/esm` 构建，通过 `exports` 声明 CommonJS、ESM 和类型入口
  - 新增 `development` 条件，支持 TypeScript 源码的开发工具可按包名加载 `src/index.ts`
  - 默认导出包根入口。原先直接引用 `dist/...` 的调用方需改为按包名导入，公开子路径需在 `exports` 中声明

* 测试工具升级
  - Mocha 迁移至 `node:test`
  - Chai 迁移至 `node:assert/strict`
  - nyc 迁移至 c8，生成 LCOV 和 HTML 覆盖率报告
  - IDE 和测试编译共用 `test/tsconfig.json`，`npm test` 按包名验证 `require()` 和 `import()` 两种加载方式

## 0.3.0

* 升级 nstarter 框架 (nstarter-core -> 1.2.0)
* 基础框架组件升级
  - 升级 Node.js 版本要求 >= 20.16.0
  - 升级 TypeScript -> 5.5.4
* 支持 `commonJs` + `esModule`


## 0.2.0

* 升级 nstarter 框架，适配 nstarter-core 1.0
* 升级基础组件版本

## 0.1.0
