# Lofi Portfolio

Portfolio cá nhân phong cách **Warm Night Room ↔ Cozy Day**, xây dựng bằng **Vite + React + Tailwind CSS**.

## Cách chạy trên máy
```bash
npm install
npm run dev
```

## Cách chỉnh thông tin cá nhân (1 file duy nhất)
Mở [src/data/profile.js](src/data/profile.js) để sửa:
- `name`, `role`, `headline`, `bio`, `status`, `email`, `socials`
- `projectCategories` và `projects` (dễ dàng đổi trọng tâm giữa **Web / Software Dev** và **AI**)
- `skills` và `journey`

## Đổi sang nhạc `.mp3` riêng (tùy chọn)
Mặc định web phát nhạc lofi ambient tạo trực tiếp bằng **Web Audio API** (không cần file ngoài, không lo bản quyền).
Nếu muốn dùng file riêng:
1. Bỏ file vào `public/audio/my-track.mp3`
2. Trong `src/data/profile.js`, sửa:
   ```js
   customTrackUrl: './audio/my-track.mp3'
   ```

## Đưa lên GitHub Pages
1. Tạo repo mới trên GitHub và push code lên nhánh `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial lofi portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. Vào **Settings → Pages → Source** trên GitHub, chọn **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` sẽ tự build và publish web của bạn.
