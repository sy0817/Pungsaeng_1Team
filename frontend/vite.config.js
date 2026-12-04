import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // 개발 서버(npm run dev)에서 /api 요청을 백엔드로 전달한다.
  // 브라우저는 계속 localhost:5173 에만 요청하므로 CORS 도, 쿠키(SameSite=Strict) 문제도 생기지 않는다.
  // 로컬에서 백엔드를 직접 띄웠다면 .env.local 에 VITE_PROXY_TARGET=http://localhost:8080 을 적는다.
  const proxyTarget = env.VITE_PROXY_TARGET || 'https://pungsaeng.duckdns.org'

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: proxyTarget,
          changeOrigin: true,
          // 백엔드로 넘길 때 Origin 헤더를 뺀다.
          // 백엔드 CORS 허용 목록(CORS_ALLOWED_ORIGINS)에 localhost 가 없거나 포트가 달라도(5174 ...) 로컬 개발이 막히지 않게 하기 위함.
          // 프록시는 내 컴퓨터에서 서버로 직접 보내는 요청이라 CORS 검사가 필요 없다. (배포 환경에는 영향 없음)
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              proxyReq.removeHeader('origin')
            })
          },
        },
      },
    },
  }
})
