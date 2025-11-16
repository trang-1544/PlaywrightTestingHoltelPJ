✅ 1) Hàm trong class (method)

🔹 Dùng cho Page Object Model
🔹 Bạn sẽ gặp nhiều nhất

Ví dụ:

class LoginPage {
async login(email: string, pass: string) {
await this.fillEmail(email);
}
}

➡ Quan trọng nhất.

✅ 2) Arrow function (=>)

🔹 Dùng trong config
🔹 Trong test
🔹 Trong xử lý nhỏ

Ví dụ:

const sum = (a: number, b: number) => a + b;

Dùng nhiều, dễ hiểu, hiện đại.

✅ 3) Async function

🔹 Hầu như mọi hàm Playwright đều async
🔹 Vì cần dùng await

Ví dụ:

async function login() {
await page.goto('/');
}

✅ 4) Hàm dùng destructuring (khi nhiều tham số)

Ví dụ login (bạn đang dùng):

async login({ email, password }: { email: string; password: string }) {
await this.fill(this.emailInput, email);
}
