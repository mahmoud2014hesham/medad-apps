// يتأكد إن رقم الإصدار في version.json (الصفحة) وupdate.json (التطبيق) واحد.
// الاستخدام: node tools/check-versions.mjs  → كود خروج 1 لو فيه اختلاف.
import { readFileSync } from 'node:fs';

const base = 'apps/medad-office';
const version = JSON.parse(readFileSync(`${base}/version.json`, 'utf8'));
const update = JSON.parse(readFileSync(`${base}/update.json`, 'utf8'));

const problems = [];
if (version.version !== update.version_name) {
  problems.push(
    `رقم الإصدار مختلف: version.json = ${version.version} / update.json = ${update.version_name}`,
  );
}
if (version.apk?.url !== update.apk_url) {
  problems.push('رابط الـAPK مختلف بين الملفين');
}
if ((version.apk?.sha256 || '').toLowerCase() !== (update.sha256 || '').toLowerCase()) {
  problems.push('بصمة SHA-256 مختلفة بين الملفين');
}
if (Number(version.apk?.size) !== Number(update.size_bytes)) {
  problems.push('حجم الملف مختلف بين الملفين');
}

if (problems.length) {
  console.error('الإصدار مش متزامن:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log(`الإصدار متزامن: ${version.version} (${version.apk.sha256.slice(0, 8)}…)`);
