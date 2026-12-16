FROM docker-mirror.liara.ir/library/node:20-alpine AS builder

ENV TZ=Asia/Tehran

WORKDIR /build

# CapRover/Liara often inject NODE_ENV=production during build, which makes npm ci
# skip devDependencies (vite, tailwind, etc.) and breaks `vite build`.
ENV NODE_ENV=development

COPY package.json package-lock.json ./
RUN npm ci --include=dev

COPY . ./
RUN npm run build

FROM docker-mirror.liara.ir/library/nginx:stable-alpine AS production-stage

COPY --from=builder /build/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
