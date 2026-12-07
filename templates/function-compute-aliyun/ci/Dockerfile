# syntax=docker/dockerfile:1.7-labs
ARG NODE_IMAGE=node:24.22.3-alpine

# 基础构建环境
FROM ${NODE_IMAGE} as build-env
WORKDIR /var/opt/build
COPY .npmrc package.json ./
RUN npm install


# 构建
FROM build-env as build
COPY . .
RUN npm run build && \
    npm run eslint


# FC 3.0 自定义容器入口
FROM ${NODE_IMAGE} AS runtime
WORKDIR /var/task
COPY package.json .npmrc ./
RUN npm install --omit=dev
COPY --from=build /var/opt/build/dist ./dist
EXPOSE 9000
CMD ["node", "dist/index.js"]
