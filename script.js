// رابط دعوة البوت: عدّله من هنا فقط
const INVITE = 'https://discord.com/oauth2/authorize?client_id=1581292675469025335&permissions=3164160&integration_type=0&scope=bot';

const COMMANDS = [
  ['/play', 'تشغيل القرآن، مع اختيار السورة والقارئ'],
  ['/setup', 'تثبيت البوت في روم صوتي (للإدارة)'],
  ['/adhkar', 'ذكر يومي في روم كتابي (للإدارة)'],
  ['/khatma', 'الختمة الجماعية'],
  ['/quiz', 'مسابقة احزر اسم السورة'],
  ['/top', 'لوحة الشرف'],
];

for (const link of document.querySelectorAll('[data-invite]')) {
  link.href = INVITE;
  link.target = '_blank';
  link.rel = 'noopener';
}

const list = document.getElementById('list');
for (const [name, description] of COMMANDS) {
  const item = document.createElement('li');
  const button = document.createElement('button');
  const code = document.createElement('code');
  const text = document.createElement('span');
  code.textContent = name;
  text.textContent = description;
  button.type = 'button';
  button.append(text, code);
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(name);
      text.textContent = 'تم النسخ ✓';
    } catch {
      text.textContent = 'ما قدرت أنسخ، اكتبه يدوياً';
    }
    setTimeout(() => (text.textContent = description), 1500);
  });
  item.append(button);
  list.append(item);
}

document.getElementById('year').textContent = new Date().getFullYear();
