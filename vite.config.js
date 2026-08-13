import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'serve-profile-image',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/images/profile.jpg' || req.url === '/images/profile.png') {
            const imgPath = 'C:/Users/HP/.gemini/antigravity-ide/brain/7884574d-8cea-4f23-b042-ab185454cf07/media__1785319715361.jpg'
            if (fs.existsSync(imgPath)) {
              res.setHeader('Content-Type', 'image/jpeg')
              fs.createReadStream(imgPath).pipe(res)
              return
            }
          }
          next()
        })
      }
    }
  ],
  server: {
    fs: {
      allow: ['.', 'C:/Users/HP/.gemini/antigravity-ide/brain'],
    },
    watch: {
      ignored: ['**/public/videos/**', '**/public/images/**'],
    },
  },
})
