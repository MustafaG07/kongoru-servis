# Profesyonel Yapay Zekâ Tasarım Araçları Kullanım Rehberi

Bu rehber, **Antigravity** ortamında ve **KONGORU V3** (`React 19.1.0` + `Vite 6.3.5` + `TypeScript 5.8.0` + `Tailwind CSS 4.1.8`) projesinde birlikte çalışacak şekilde yapılandırılan üç profesyonel tasarım aracının kullanımını adım adım anlatır:

1. **UI UX Pro Max** (`ui-ux-pro-max-cli v2.15.0`) — Tasarım sistemi ve UX zekâsı
2. **Impeccable** (`v4.13.2`, motor `v0.1.36`) — Görsel kalite denetimi ve ince işçilik
3. **shadcn/ui** (`new-york` / Radix / Lucide / Tailwind v4) — Hazır ve erişilebilir UI bileşenleri

> **Kurulu ortam özeti:** macOS 27.2.1 (`arm64`) · Node.js `v26.13.0` · npm/npx `11.20.0` · Python `3.15.2`

---

## 1. UI UX Pro Max Nedir ve Nasıl Kullanılır?

**UI UX Pro Max**, arayüz tasarımında "tahmine dayalı" kararlar yerine doğrulanmış tasarım kurallarına dayalı sistemler üretmek için kullanılan bir tasarım zekâsı (design intelligence) aracıdır. Yerel veri tabanında **79 stil**, **192 ürün renk paleti**, **74 font eşleştirmesi**, **119 UX kuralı**, **105 ikon rehberi**, **25 grafik türü** ve **22 teknoloji yığını (stack)** bulunur; Python 3 standart kütüphanesiyle çevrimdışı çalışır.

### Neler Yapar?
- Ürün türüne göre tam bir **tasarım sistemi** (stil, renk paleti, tipografi, sayfa bölümleri, kaçınılması gereken anti-kalıplar) üretir.
- Renk kontrastı, boşluk (spacing), layout ve erişilebilirlik kurallarını sunar.
- React, Tailwind CSS, shadcn/ui gibi yığınlara özel uygulama standartları sağlar.

### Terminalden Doğrudan Kullanım
```bash
# Tam tasarım sistemi önerisi üret
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "technical service pricing dashboard" --design-system -p "KONGORU"

# Belirli bir alanda arama yap (style, color, typography, ux, landing, chart, product)
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "minimal neutral dashboard" --domain style
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "accessibility form mobile" --domain ux

# Stack'e özel kuralları getir (ör. react, shadcn, html-tailwind)
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "dialog focus table" --stack shadcn
```

### Antigravity İçinde Kullanım
Antigravity `.agents/skills/ui-ux-pro-max/SKILL.md` dosyasını otomatik algılar. Doğal Türkçe komutla çağırmanız yeterlidir:
> *"UI UX Pro Max kullanarak teknik servis fiyat ekranı için tutarlı bir tasarım sistemi ve spacing kuralları oluştur."*

---

## 2. Impeccable Nedir ve Nasıl Kullanılır?

**Impeccable** (`pbakaus/impeccable`), mevcut veya yeni oluşturulan arayüzlerin sıradan/şablon "yapay zekâ görünümünden" çıkıp profesyonel tasarım stüdyosu kalitesine ulaşmasını sağlayan bir görsel kalite ve ince işçilik (craft) skill'i ile yerel denetim motorudur.

### Neler Yapar?
- **Denetim ve Eleştiri (`audit`, `critique`, `detect`):** Kontrast, tipografi hiyerarşisi, boşluk tutarsızlıkları, gereksiz gölge/gradyanlar ve şablon AI kalıplarını tespit eder.
- **İnce Ayar (`polish`, `distill`, `clarify`):** Görsel gürültüyü azaltır, hizalamayı keskinleştirir, mikro kopyaları (etiket, hata mesajı, boş durum) netleştirir.
- **Dayanıklılık (`harden`, `adapt`, `animate`):** Uzun metin taşmalarını, mobil kırılımlarını, dar ekranları ve ölçülü mikro etkileşimleri güçlendirir.
- **Tasarım Sistemi Dokümantasyonu (`DESIGN.md`):** Projenin görsel kararlarını kalıcı hâle getirir.

### Terminalden Doğrudan Kullanım
```bash
# Kurulu sürümü kontrol et
~/.agents/skills/impeccable/scripts/impeccable --version

# Projedeki tasarım/ürün temellerini tara
~/.agents/skills/impeccable/scripts/impeccable foundations

# Belirli bir dosya veya klasörde UI anti-pattern taraması yap
~/.agents/skills/impeccable/scripts/impeccable detect src/features/workbench/

# Proje bağlamını ve kalite kurallarını oku
~/.agents/skills/impeccable/scripts/impeccable context
```

### Antigravity İçinde Kullanım
`~/.agents/skills/impeccable/SKILL.md` global olarak tüm projelerinizde aktiftir. Sohbette doğrudan komutuyla veya doğal dille kullanabilirsiniz:
> *"/impeccable audit ile `AdminControlPanel.tsx` ekranını görsel hiyerarşi, boşluk ve mobil kullanılabilirlik açısından incele."*
> *"/impeccable polish ile fiyat kartlarının tipografi ve hizalamasını mevcut nötr tema renklerini bozmadan iyileştir."*

---

## 3. shadcn/ui Nedir ve Nasıl Kullanılır?

**shadcn/ui**, klasik bir npm paket kütüphanesi değildir; erişilebilirliği (klavye navigasyonu, odak yönetimi, ARIA rolleri) Radix UI ile çözülmüş, Tailwind CSS ile stillendirilmiş bileşenlerin **doğrudan kaynak kodunu** projenize (`src/components/ui/`) ekleyen bir bileşen mimarisidir.

### Bu Projedeki Mevcut Yapılandırma
- Yapılandırma dosyası: `components.json`
- Stil: `new-york` · Temel kütüphane: `radix-ui` · İkon seti: `lucide-react`
- CSS ve tema değişkenleri: `src/styles/index.css` (KONGORU nötr açık/koyu karbon teması)
- Alias ayarları: `@/components`, `@/components/ui`, `@/utils/cn`, `@/hooks`
- Kurulu 21 bileşen: `alert-dialog`, `badge`, `button`, `card`, `command`, `dialog`, `dropdown-menu`, `empty`, `input`, `label`, `popover`, `progress`, `scroll-area`, `select`, `separator`, `sheet`, `skeleton`, `sonner`, `table`, `tabs`, `tooltip`

### Terminalden Kullanım
```bash
# Proje yapılandırmasını ve kurulu bileşenleri görüntüle
npx shadcn@latest info

# İhtiyaç duyulan tek bir yeni bileşeni ekle (ör. switch veya checkbox)
npx shadcn@latest add switch

# Bir bileşenin mevcut projeyle farkını görmeden önce kontrol et
npx shadcn@latest diff button
```

> **Not:** Gereksiz yere onlarca bileşen eklemeyin. Önce `src/components/ui/` klasörünü kontrol edin; yalnızca gerçekten ihtiyacınız olan bileşeni kurun.

---

## 4. Her Aracın Hangi Durumlarda Kullanılacağı

| İhtiyaç / Durum | Kullanılacak Araç | Neden? |
|---|---|---|
| Yeni ekran veya proje için renk, font, layout ve UX kuralı seçmek | **UI UX Pro Max** | Tasarım sistemi kararlarını veri destekli belirler |
| Yeni bir modal, menü, sekme, form alanı, tablo, çekmece (sheet) eklemek | **shadcn/ui** | Sıfırdan kod yazmadan erişilebilir, tutarlı bileşen sağlar |
| Mevcut ekran "sıradan", sıkışık, dağınık veya mobilde bozuk görünüyorsa | **Impeccable** | Görsel hiyerarşi, boşluk, tipografi ve mikro detayları cilalar |
| Sıradan AI kalıplarını (aşırı gradyan, cam efekti, gereksiz kart) temizlemek | **Impeccable** | Anti-pattern tespiti ve sadeleştirme (`distill`, `polish`) yapar |
| Bir iş akışının UX açısından doğru olup olmadığını kontrol etmek | **UI UX Pro Max** + **Impeccable** | UX kuralları + görsel/etkileşim denetimi birleşir |

Bu görev paylaşımı projede `.agents/rules/design-toolkit.md` kural dosyasıyla kalıcı olarak tanımlanmıştır.

---

## 5. Antigravity'ye Verilecek Örnek Komutlar

### UI UX Pro Max için
- *"UI UX Pro Max kullanarak müşteri teklif özeti ekranı için bilgi hiyerarşisi ve boşluk ölçeği öner; mevcut nötr tema tokenlarımızı koru."*
- *"UI UX Pro Max UX kurallarına göre mobil arama ve cihaz seçimi akışını değerlendir."*
- *"Yeni bir raporlama sayfası tasarlamadan önce UI UX Pro Max ile layout ve tablo standartlarını belirle."*

### Impeccable için
- *"`src/features/workbench/CustomerServiceGrid.tsx` bileşenini Impeccable ile denetle (audit); sadece net görsel ve mobil kusurları listele."*
- *"Impeccable polish uygula: masaüstü ve 390px mobilde tipografi kontrastını, boşluk ritmini ve hizalamayı iyileştir; işlevselliğe dokunma."*
- *"Impeccable harden ile uzun cihaz adlarının ve yüksek fiyat rakamlarının mobilde taşmamasını sağla."*

### shadcn/ui için
- *"Yeni bir filtre çekmecesi yapacağız; sıfırdan yazma, mevcut `src/components/ui/sheet.tsx` ve `select.tsx` bileşenlerini kullan."*
- *"Eğer projede yoksa `npx shadcn@latest add checkbox` ile sadece Checkbox bileşenini ekle ve toplu seçim listesinde kullan."*
- *"Mevcut özel onay penceresini `src/components/ui/alert-dialog.tsx` ile tutarlı hâle getir."*

---

## 6. Üç Aracın Birlikte Nasıl Kullanılacağı

Önerilen 3 aşamalı üretim hattı (**Mimari → Bileşen → İnce İşçilik**):

1. **Adım 1 — Planla (UI UX Pro Max):** Sayfanın bilgi hiyerarşisini, grid düzenini, boşluk ritmini ve UX kurallarını belirle. Mevcut projede `src/styles/index.css` tokenlarına sadık kal.
2. **Adım 2 — İnşa Et (shadcn/ui):** Belirlenen düzeni `src/components/ui/` içindeki hazır bileşenlerle kur. Eksik temel yapı taşı varsa yalnızca o bileşeni `npx shadcn@latest add <bileşen>` ile ekle.
3. **Adım 3 — Cilala ve Sertleştir (Impeccable):** Uygulamayı hem masaüstünde hem mobilde (390px) incele; tipografi, hizalama, kontrast, boş/hata durumları ve taşma (overflow) sorunlarını Impeccable ile düzelt.

**Tek seferde üçünü birleştiren örnek komut:**
> *"Teklif karşılaştırma penceresi eklemek istiyorum. Önce UI UX Pro Max ile UX ve düzen kararlarını belirle, sonra sadece mevcut shadcn/ui bileşenleriyle (`dialog`, `table`, `badge`, `button`) uygula, son olarak Impeccable ile masaüstü ve mobil görsel kalite kontrolü yap. Mevcut nötr temayı koru ve canlıya alma."*

---

## 7. Mevcut Bir Web Sitesi Nasıl Profesyonelce Yeniden Tasarlanır?

1. **Mevcut gerçeği koru:** Önce çalışan iş akışlarını, veri yapısını, depolama anahtarlarını ve testleri (`npm run test`, `npm run typecheck`) doğrulayarak başla.
2. **Sorunu ölç (Impeccable):** Mevcut ekranlara `/impeccable audit` veya `detect` uygula; neyin gerçekten bozuk veya zayıf olduğunu listele.
3. **Sistem kararlarını netleştir (UI UX Pro Max):** Renk tokenlarını, tipografi ölçeğini ve grid kırılım noktalarını tek bir tutarlı sisteme oturt.
4. **Tekrarlı/dağınık parçaları birleştir (shadcn/ui):** Farklı yerlerde elle yazılmış buton, modal, dropdown ve tablo varyantlarını tek tip `src/components/ui/` bileşenlerine geçir.
5. **Parça parça doğrula:** Her ekran değişikliğinden sonra `npm run build`, `npm run test` ve gerçek tarayıcı (masaüstü + mobil) kontrolü yap.

---

## 8. Sıfırdan Modern Bir Arayüz Nasıl Oluşturulur?

1. **Brief ve mod belirle:** Ekranın amacını netleştir (ör. bu proje bir **Operate / Çalışma Masası** uygulamasıdır; gösterişten çok hız, okunabilirlik ve taranabilirlik önceliklidir).
2. **Tasarım sistemi üret (UI UX Pro Max):** Ürün türüne göre renk, font ve spacing tokenlarını çıkar ve `src/styles/index.css` içine CSS değişkeni olarak tanımla.
3. **İskeleti hazır bileşenlerle kur (shadcn/ui):** Navigasyon, arama, dialog, form ve liste bileşenlerini sıfırdan yazmak yerine shadcn/ui ile kur.
4. **Gerçek verilerle doldur ve cilala (Impeccable):** Uzun cihaz isimleri, boş listeler, hata mesajları ve koyu/açık tema geçişlerini kontrol ederek arayüzü son hâline getir.

---

## 9. Mobil Uyumlu Tasarım Nasıl Yapılır?

- **Önce dar ekranı (375px–390px) düşün:** Yatay taşma (`overflow-x`) olmamalı; uzun başlıklar ve model adları `min-w-0` + `truncate` veya `break-words` ile kontrollü sarılmalı.
- **Dokunma hedefleri ve okunabilirlik:** Mobilde girdi alanlarında iOS otomatik yakınlaştırmasını önlemek için `text-base sm:text-xs` (16px taban) kalıbını koru; butonlar ve satırlar parmakla rahat dokunulabilir yükseklikte olmalı (`min-h-[36px]`–`44px`).
- **Masaüstü ve mobili ayrı değerlendir:** Masaüstünde yan yana duran 2 sütunlu çalışma alanı (sidebar + çalışma masası), mobilde tek sütunlu odaklanmış görünüme (`Cihazlar` / `Tamir Masası` geçişi veya `Sheet`) dönüşmeli.
- **Gerçek telefonda test et (canlıya almadan):**
  ```bash
  npm run dev -- --host
  ```
  Terminalde görünen `Network: http://192.168.x.x:5173/` adresini aynı Wi-Fi ağındaki telefonunun tarayıcısından açarak canlıya almadan gerçek cihazda test edebilirsin.

---

## 10. Yeni Projelerde Bu Araçlar Nasıl Kullanılabilir?

### 1) Impeccable (Hazır — Tekrar Kurulum Gerekmez)
`~/.agents/skills/impeccable/` konumunda global olarak kurulu olduğu için yeni açtığın tüm projelerde Antigravity tarafından otomatik algılanır.

### 2) UI UX Pro Max
Global CLI (`uipro`) zaten kurulu. Yeni bir proje klasöründe tek komut yeterlidir:
```bash
cd /yeni/proje/klasoru
uipro init --ai antigravity
```
*(Tüm projelerde tek yerden aktif olsun istersen: `uipro init --ai antigravity --global`)*

### 3) shadcn/ui (React / Vite / Next.js projelerinde)
```bash
cd /yeni/proje/klasoru
npx shadcn@latest init
npx shadcn@latest add button card dialog input select
```
*(React dışı projelerde — ör. Vue için `shadcn-vue`, Svelte için `shadcn-svelte`, saf HTML/CSS için Tailwind + erişilebilir headless kütüphaneler — o framework'e uygun karşılık tercih edilir.)*

---

## 11. Yaygın Hatalar ve Çözümleri

| Hata / Belirti | Olası Neden | Çözüm |
|---|---|---|
| Antigravity yeni kurulan skill'i hemen görmüyor | Skill dosyaları oturum açıldıktan sonra eklendi | Yeni bir Antigravity sohbeti/oturumu başlat ve `.agents/skills/*/SKILL.md` dosyasını kontrol et |
| `uipro: command not found` | npm global `bin` klasörü `PATH` içinde değil | `npm prefix -g` çıktısındaki `/bin` yolunu `~/.zshrc` içine ekle veya `npx ui-ux-pro-max-cli` kullan |
| UI UX Pro Max Python betiği çalışmıyor | Python 3 bulunamıyor | `python3 --version` çıktısını doğrula (bu makinede `3.15.2` kurulu ve test edildi) |
| `shadcn add` sonrasında `cn` import uyuşmazlığı | Mevcut bileşenlerin bazıları `import { cn } from "cn"` kullanırken `components.json` `@/utils/cn` gösterir | Yeni eklenen bileşenler `@/utils/cn` kullanır ve sorunsuz çalışır; `src/utils/cn.ts` dosyasını silme |
| Impeccable ilk çalıştırmada motor indirirken ağ hatası | Çevrimdışı ortam | İnternet bağlantısı varken `~/.agents/skills/impeccable/scripts/impeccable --version` çalıştır (motor `~/.impeccable/bin/` altına önbelleklenir) |
| Seçim kutusu (Select) seçilince eski değere dönüyor | Kontrollü state'i sıfırlayan hatalı `useEffect` bağımlılığı | Kullanıcı seçimini dinleyen state'i `useEffect` bağımlılık dizisine koyup üst prop ile ezme |
| Değişiklikler telefondan görünmüyor | Dev sunucusu sadece `localhost` dinliyor | `npm run dev -- --host` ile başlat ve telefonla aynı Wi-Fi üzerinden `Network` IP'sine bağlan |

---

## 12. Kurulumların Dosya Konumları ve Güncelleme Komutları

### Kurulu Araçlar ve Dosya Konumları

| Araç | Sürüm | Konum | Kapsam |
|---|---|---|---|
| **UI UX Pro Max CLI (`uipro`)** | `2.15.0` | `/opt/homebrew/lib/node_modules/ui-ux-pro-max-cli` | Global CLI |
| **UI UX Pro Max Skill'leri** | `2.15.0` | `.agents/skills/ui-ux-pro-max/` (+ `design-system`, `ui-styling`, `brand`, `design`, `banner-design`, `slides`) | Bu proje |
| **Impeccable Skill** | `4.13.2` | `~/.agents/skills/impeccable/` | Global (tüm projeler) |
| **Impeccable Motoru** | `0.1.36` | `~/.impeccable/bin/0.1.36/impeccable` | Global (`darwin-arm64`) |
| **shadcn/ui Yapılandırması** | Tailwind v4 (`new-york`) | `components.json`, `src/styles/index.css`, `src/components/ui/` (21 bileşen) | Bu proje |
| **Görev Paylaşımı Kuralı** | — | `.agents/rules/design-toolkit.md` (ve mevcut `AGENTS.md`) | Bu proje |

### Güncelleme Komutları

```bash
# 1. UI UX Pro Max CLI ve proje skill dosyalarını güncelle
npm install -g ui-ux-pro-max-cli@latest
uipro update --ai antigravity

# 2. Impeccable global skill ve motorunu güncelle
npx impeccable@latest update --global --yes

# 3. shadcn/ui bilgi kontrolü ve yeni bileşen ekleme
npx shadcn@latest info
npx shadcn@latest add <bilesen-adi>
```
