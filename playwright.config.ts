import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // 🧭 Thư mục chứa file test
  testDir: './tests',

  // ⏱️ Thời gian tối đa cho mỗi test (ms)
  timeout: 30000,

  // 🔁 Số lần chạy lại test nếu bị fail (0 = không chạy lại)
  retries: 0,

  // 🧾 Cấu hình báo cáo kết quả
  reporter: [
    ['list'], 
    ['html', { open: 'never' }]
  ],

  // ⚙️ Cấu hình mặc định cho mỗi test
  use: {
    baseURL: 'https://example.com',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  // 🌍 Cấu hình chạy test trên các trình duyệt khác nhau
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ],
});
