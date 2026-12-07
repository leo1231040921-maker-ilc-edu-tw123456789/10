const argon2 = require("argon2");
const readline = require("node:readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const password = await rl.question("請輸入新的數字密碼：");
  rl.close();

  if (!/^\d+$/.test(password)) {
    console.error("密碼必須至少包含一個數字，且只能使用數字。");
    process.exitCode = 1;
    return;
  }

  const hash = await argon2.hash(password);
  console.log("\n請將以下內容設為 PASSWORD_HASH：\n");
  console.log(hash);
}

main().catch((error) => {
  console.error("產生密碼雜湊失敗：", error.message);
  process.exitCode = 1;
});
