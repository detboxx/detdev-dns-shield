# DetDev Master DNS & Ad-Shield (4-Node GitOps)

ชุดกฎกรองโฆษณา ตัวติดตาม, RPZ-IP / Deep CNAME / Type-65 ECH Shield และ Smart Hybrid Zero-Quota PAC ที่คัดสรรและปรับจูนเฉพาะสำหรับการใช้งานในประเทศไทย (By DetDev)

## ไฟล์กฎทั้งหมดใน Repository (4 ไฟล์ — ซิงค์อัตโนมัติทุกโหนดผ่าน GitOps)

| ไฟล์ | หน้าที่หลัก | ขอบเขตปัจจุบัน |
| :--- | :--- | :--- |
| [`detdev-shield.txt`](./detdev-shield.txt) | **AdGuard Home Master Filter** — บล็อกโฆษณาแอปซีรีส์สั้น, TikTok, Smart-TV, Tracker ค่ายมือถือ + Whitelist ธนาคารไทย & แอปสำคัญ | **3,596 กฎ** (`Block: 2,578` \| `Allow: 1,018`) — v2026.12.24.2 |
| [`detdev-rpz-ip.conf`](./detdev-rpz-ip.conf) | **RPZ-IP + Deep CNAME + Type-65 ECH Strip + AdProxy Rules** — กฎดัก IP โฆษณาดิบ, HTTPDNS Bypass, CNAME Cloaking และ Allowlist แอปไทย, CapCut & YouTube เต็มชุด | `9` CIDRs (`8` Exact `/32` + `1` `/24`), `80` CNAME Suffixes, `53` Allowlist Suffixes |
| [`proxy.pac`](./proxy.pac) | **Ultra-Smooth Zero-407 Zero-Quota PAC (v2.2.0-SMOOTH)** — ลื่น 100% ทุกค่ายเน็ต (AIS/True/DTAC/TOT/4G/5G) ไม่ต้องปลดล็อก IP, YouTube/วิดีโอ/แอปไทย `DIRECT`, โฆษณา/IP โฆษณาดิบตัดทิ้ง `<0.1ms` | `8` Exact IPs, `1` Subnet, `95` Ad Suffixes, `53` Allowlist Suffixes |
| [`proxy-watch.pac`](./proxy-watch.pac) | **Raw-IP Auto-Discovery Watcher PAC (v2.2.0-WATCH)** — โหมดเสริมสำหรับดักจับ IP โฆษณาดิบหน้าใหม่เข้า VPS Watcher (ใช้เมื่อต้องการเก็บ Log IP ใหม่) | `8` Exact IPs, `1` Subnet, `95` Ad Suffixes, `53` Allowlist Suffixes |
| [`detdev-ip-shield.txt`](./detdev-ip-shield.txt) | **Verified Pure-Ad Direct-IP List** — รายชื่อ IPv4 โฆษณาดิบที่ผ่านการคัดกรองแล้ว (0% Shared CDN / CapCut-Safe) | `3` Verified Pure-Ad IPv4 (`/32`) |

## จุดเด่น
- บล็อกโฆษณาในแอปมือถือ, แอปซีรีส์สั้น (Melolo, DramaBox, PineDrama ฯลฯ), TikTok, Smart-TV และ Tracker ของค่ายมือถือ
- รองรับการป้องกันแบบครบชั้น: **DNS / DoT / DoH / DoQ + RPZ-IP + Deep CNAME + Type-65 HTTPS/SVCB ECH Strip + Smart Hybrid PAC**
- มาพร้อม **Whitelist ธนาคารไทย แอปภาครัฐ และแอปยอดนิยม** เพื่อให้ใช้งานได้ลื่นไม่สะดุด (SCB, KBank, BBL, Krungsri, KTB, GSB, TTB, เป๋าตัง, ThaID, LINE, Shopee, Lazada, Grab ฯลฯ)
- ปลอดภัยสำหรับ Android Private DNS (`@@||*-dnsotls-ds.metric.gstatic.com^$important` ไม่ติดสถานะ "เชื่อมต่อโดยไม่มีเน็ต")

## Raw URLs สำหรับใช้งานและซิงค์ข้ามโหนด

### 1. AdGuard Home (`Filters → DNS blocklists → Add blocklist`)
- **GitHub Raw (แนะนำ — อัปเดตไวสุดหลัง Push):**
  ```text
  https://raw.githubusercontent.com/detboxx/detdev-dns-shield/main/detdev-shield.txt
  ```
- **jsDelivr CDN (สำรองผ่าน CDN):**
  ```text
  https://cdn.jsdelivr.net/gh/detboxx/detdev-dns-shield@main/detdev-shield.txt
  ```

### 2. RPZ-IP / AdProxy / Smart Hybrid PAC (GitOps Auto-Pull)
- **`detdev-rpz-ip.conf`:**
  ```text
  https://raw.githubusercontent.com/detboxx/detdev-dns-shield/main/detdev-rpz-ip.conf
  ```
- **`proxy.pac`:**
  ```text
  https://raw.githubusercontent.com/detboxx/detdev-dns-shield/main/proxy.pac
  ```
- **`detdev-ip-shield.txt`:**
  ```text
  https://raw.githubusercontent.com/detboxx/detdev-dns-shield/main/detdev-ip-shield.txt
  ```

## สถาปัตยกรรม 4-Node GitOps Sync
- **Cloud VPS (2 โหนด HA)** และ **ZTE OpenStick**: ซิงค์ `detdev-rpz-ip.conf` + `proxy.pac` จาก GitHub อัตโนมัติทุกชั่วโมง (`detdev-gitops-sync`) และส่ง `SIGHUP` รีโหลดแบบ Zero-Downtime พร้อมเฝ้าดูการอัปเดต `detdev-shield.txt` อัตโนมัติ
- **Home EasyMesh Cluster (3 โหนด Universal Byte-Identical)**: ซิงค์จาก GitHub อัตโนมัติผ่านตัวเฝ้าระวังระบบในเครื่องแม่ และซิงค์กฎให้ตรงกัน 100% ทุกโหนด

## License
MIT License — Maintained **By DetDev**
