# የቡሌ ከተማ አስተዳደር ኢኮኖሚ ክላስተር — ባክ-ኤንድ ሰርቨር (Backend Server)

ይህ ፓኬጅ ድረ-ገጹን (`public/index.html`) ከቋሚ **SQLite ዳታቤዝ** እና **ፋይል መቀበያ** ጋር የሚያገናኝ **Node.js (Express)** ሰርቨር ነው።

## አጀማመር (Quick Start)

1. በኮምፒውተርዎ ወይም በሰርቨርዎ ላይ **Node.js (v18+)** መጫኑን ያረጋግጡ።
2. ይህንን አቃፊ ከከፈቱ በኋላ ተርሚናል (Terminal) ላይ የሚከተሉትን ትዕዛዞች ያሂዱ፦

```bash
npm install
npm start
```

3. በአሳሽዎ (Browser) ላይ `http://localhost:3000` ይክፈቱ።

## የተካተቱ ፋይሎች
- `server.js` — የAPI መገናኛዎች (`/api/reports`, `/api/appointments`, `/api/grievances`, `/api/notices`, `/api/fayda/verify`)
- `schema.sql` — የዳታቤዝ ሰንጠረዦች መዋቅር
- `package.json` — አስፈላጊ የNode.js ጥቅሎች
- `public/index.html` — የድረ-ገጹ ዋና ፋይል
