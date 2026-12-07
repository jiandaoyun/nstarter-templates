# {{APP_NAME}}

## Node.js 24 自定义容器（FC 3.0）

模板使用 Node.js 24.22.3 镜像。函数计算把 HTTP 请求转发到容器的 9000 端口，`src/index.ts` 读取并处理 JSON 请求。示例接收签名 POST 请求，并将 FC 请求 ID 放入响应的 `aliyun_function_req_id` 字段。[阿里云自定义容器文档](https://help.aliyun.com/zh/functioncompute/custom-container/)

本地使用 Node.js 24.22.3 或更高版本及 npm 11.19.1 或更高版本运行：

```sh
npm install
npm run build
npm start
# 在另一个终端验证
curl -X POST http://localhost:9000/ -H 'Content-Type: application/json' -d '{"message":"hello"}'
```

部署前安装 Serverless Devs 3，配置 `default` 凭证，并登录函数所在地域的 ACR 仓库。替换下面的函数名、地域和镜像地址。已有函数迁移时，请先在 `s.yaml` 补上该环境的角色、VPC 和日志配置。

```sh
export REGION=cn-hangzhou
export FUNCTION_NAME=my-node24-http
export FC_IMAGE=registry.cn-hangzhou.aliyuncs.com/my-namespace/my-function:v1
make deploy
```

`make docker-build` 构建本地镜像，`make deploy` 推送该镜像并应用 `s.yaml`。Jenkins 构建节点需要配置 Docker、ACR 登录和 Serverless Devs 的 `default` 凭证。
