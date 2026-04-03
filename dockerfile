# 使用 Node.js 镜像作为构建阶段
FROM registry.cn-hangzhou.aliyuncs.com/zhuoxi/node20:latest

# 设置工作目录
WORKDIR /mnt/zhuoxicloud/zhuoxi-cloud-admin/

# 复制 package.json 和 package-lock.json
COPY package*.json ./

# 安装依赖
#RUN npm install

# 复制应用代码
COPY . .

# 构建应用
#RUN npm run build:test

# 使用 Nginx 镜像作为生产环境
#FROM registry.cn-hangzhou.aliyuncs.com/zhuoxi/nginx:latest

# 复制 Nginx 配置文件
#COPY nginx.conf /etc/nginx/conf.d/default.conf

# 复制构建的文件到 Nginx 的 html 目录
# 将构建好的静态文件复制到指定目录
RUN  cp -r dist-test/* /dist-test/

# 暴露 Nginx 的默认端口
#EXPOSE 80

# 启动 Nginx
#CMD ["nginx", "-g", "daemon off;"]
