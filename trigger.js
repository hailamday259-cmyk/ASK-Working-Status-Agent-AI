// Chạy bởi service Cron trên Railway: gọi webhook rồi thoát ngay
const { APP_URL, HOOK_SECRET } = process.env;
const res = await fetch(`${APP_URL}/hooks/review`, {
  method: "POST",
  headers: { authorization: `Bearer ${HOOK_SECRET}` },
  signal: AbortSignal.timeout(30000),
});
console.log(res.status, await res.text());
process.exit(res.ok || res.status === 409 ? 0 : 1);
