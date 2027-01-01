/* ==========================================================================
   FERIT ÖZNER — PORTFOLIO, PROJECTS & INTERACTIVE METHODOLOGY MAP
   Zero external dependencies · Lightweight vanilla JS
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. PROJECTS DATA (Add real screenshots, descriptions & GitHub repo URLs here)
   - Put image paths in `src` (e.g. "assets/project1-shot1.png").
   - Leave `src: ""` to display a clean wireframe placeholder.
   -------------------------------------------------------------------------- */
const PROJECTS_DATA = [
    {
        id: 'produck',
        previewDomain: '127.0.0.1 // produck-encrypted-workspace',
        tag: {
            en: 'LOCAL-FIRST · AES-256-GCM · APPSEC WORKSPACE',
            tr: 'YEREL MİMARİ · AES-256-GCM · APPSEC ÇALIŞMA ALANI'
        },
        title: {
            en: 'Produck',
            tr: 'Produck'
        },
        pitch: {
            en: 'An all-in-one, local-first attack surface and application security workspace unifying scope governance, automated discovery, built-in HTTP/WebSocket interception proxy, one-click proof attachment, vulnerability analytics, and bilingual (.docx & PDF) corporate reporting inside a single AES-256-GCM encrypted environment.',
            tr: 'Saldırı yüzeyi takibini, kapsam genişletmeyi (discovery), dahili HTTP/WebSocket proxy testlerini, tek tıkla kanıt eklemeyi (`Add Proof`), zafiyet yönetimini ve müşteriye teslime hazır çift dilli (`.docx` & `PDF`) kurumsal raporlamayı tek bir `AES-256-GCM` şifreli yerel çalışma alanında birleştiren bütünleşik uygulama güvenliği platformu.'
        },
        bullets: {
            en: [
                'Password-protected AES-256-GCM local workspaces with Tested/Not Tested asset tracking & interactive Relationship Graph',
                'Integrated Subdomain/Directory Discovery, OSINT & built-in HTTP/WS Proxy (Intercept, Repeater, Intruder, 1-Click Add Proof)',
                'Full vulnerability lifecycle analytics and live-preview Corporate Report Builder (.docx & A4 PDF in EN / TR)'
            ],
            tr: [
                'AES-256-GCM şifreli yerel proje alanları, Tested/Not Tested kapsam takibi ve etkileşimli varlık İlişki Grafiği',
                'Entegre Subdomain/Dizin keşfi, OSINT ve dahili HTTP/WS Proxy (Intercept, Repeater, Intruder ve tek tıkla Add Proof)',
                'Kök domain risk analitiği, bulgu yaşam döngüsü yönetimi ve canlı önizlemeli Kurumsal Rapor Üretici (.docx & A4 PDF)'
            ]
        },
        comingSoon: true,
        primaryLabel: { en: 'Coming Soon', tr: 'Coming Soon' },
        screenshots: [
            {
                src: 'assets/projects/produck/Screenshot_1.png',
                caption: {
                    en: '01 / 08 — Encrypted Project Workspaces: Local-first launcher with AES-256-GCM decryption',
                    tr: '01 / 08 — Şifreli Proje Alanları: AES-256-GCM parola korumalı yerel çalışma alanı başlatıcısı'
                }
            },
            {
                src: 'assets/projects/produck/Screenshot_2.png',
                caption: {
                    en: '02 / 08 — Engagement Dashboard: Real-time testing coverage across domains, endpoints & severities',
                    tr: '02 / 08 — Test Gösterge Paneli: Domain, subdomain, endpoint ilerlemesi ve ciddiyet dağılımı'
                }
            },
            {
                src: 'assets/projects/produck/Screenshot_3.png',
                caption: {
                    en: '03 / 08 — Relationship Graph & Tree View: Interactive visual mapping of attack surface hierarchy',
                    tr: '03 / 08 — İlişki Grafiği ve Ağaç Görünümü: Kök domain, subdomain ve endpoint hiyerarşisi'
                }
            },
            {
                src: 'assets/projects/produck/Screenshot_4.png',
                caption: {
                    en: '04 / 08 — HTTP/WS Proxy & Add Proof: Intercept, Repeater, Intruder & 1-click finding evidence',
                    tr: '04 / 08 — HTTP/WS Proxy & Tek Tıkla Kanıt: Intercept, Repeater, Intruder ve doğrudan rapora kanıt bağlama'
                }
            },
            {
                src: 'assets/projects/produck/Screenshot_5.png',
                caption: {
                    en: '05 / 08 — Vulnerability Findings Register: Centralized CWE, CVSS, proof & remediation tracking',
                    tr: '05 / 08 — Merkezi Zafiyet Kayıtları: CWE, CVSS, ekli kanıtlar ve düzeltme durumu yönetimi'
                }
            },
            {
                src: 'assets/projects/produck/Screenshot_6.png',
                caption: {
                    en: '06 / 08 — Vulnerability Analytics: Root-domain risk hotspots, status matrix & report readiness',
                    tr: '06 / 08 — Zafiyet Analitiği: Kök domain risk yoğunlukları, durum matrisi ve rapora hazırlık oranı'
                }
            },
            {
                src: 'assets/projects/produck/Screenshot_7.png',
                caption: {
                    en: '07 / 08 — Corporate Report Builder: Live A4 cover preview, bilingual DOCX/PDF & finding cards',
                    tr: '07 / 08 — Kurumsal Rapor Oluşturucu: Canlı A4 kapak önizlemesi, TR/EN DOCX & PDF ve tekil bulgu kartları'
                }
            },
            {
                src: 'assets/projects/produck/Screenshot_8.png',
                caption: {
                    en: '08 / 08 — Workspace Customization: Four built-in color themes, UI scaling & editor typography',
                    tr: '08 / 08 — Çalışma Alanı Özelleştirme: Dört yerleşik tema, arayüz ölçekleme ve editör tipografisi'
                }
            }
        ],
        specs: [
            {
                title: { en: 'Encrypted Local-First Vault', tr: 'Şifreli & Yerel Mimari' },
                desc: {
                    en: 'Zero cloud sync—every engagement stays strictly on disk inside an AES-256-GCM encrypted workspace.',
                    tr: 'Bulut bağımlılığı olmadan tüm test verileri yerel diskte AES-256-GCM şifreli kapsayıcılarda saklanır.'
                }
            },
            {
                title: { en: 'Proxy-to-Proof Workflow', tr: 'Proxy’den Rapora Tek Tık Kanıt' },
                desc: {
                    en: 'Capture & replay HTTP/WebSocket traffic and bind highlighted requests straight into findings via Add Proof.',
                    tr: 'Yakalanan HTTP/WebSocket isteklerindeki kritik yükleri vurgulayarak tek tıkla doğrudan bulguya kanıt ekler.'
                }
            },
            {
                title: { en: 'Executive DOCX & PDF Engine', tr: 'Kurumsal DOCX & PDF Raporlama' },
                desc: {
                    en: 'Exports client-ready bilingual penetration testing reports and standalone developer remediation cards.',
                    tr: 'Canlı kapak tasarımlı, Türkçe/İngilizce kurumsal sızma testi raporları ve geliştirici bulgu kartları üretir.'
                }
            }
        ]
    },
    {
        id: 'curlparser',
        previewDomain: 'github.com/feritozner/curlparser',
        tag: {
            en: 'GO · STDLIB ONLY · HTTP WORKBENCH',
            tr: 'GO · SIFIR BAĞIMLILIK · HTTP ANALİZ ARACI'
        },
        title: {
            en: 'CurlParser',
            tr: 'CurlParser'
        },
        pitch: {
            en: 'A lightweight local HTTP request manipulation and replay workbench engineered in Go (standard library only). Paste any cURL command from Bash, CMD, or PowerShell—or raw HTTP traffic—to parse, edit, replay, and inspect responses from a fast browser interface.',
            tr: 'Yalnızca Go standart kütüphaneleri kullanılarak geliştirilmiş hafif ve yerel bir HTTP istek düzenleme, tekrar gönderme (replay) ve analiz tezgâhı. Bash, CMD veya PowerShell formatındaki herhangi bir cURL komutunu ya da ham HTTP isteğini yapıştırarak ayrıştırın, düzenleyin, tekrar gönderin ve yanıtları detaylı inceleyin.'
        },
        bullets: {
            en: [
                'Multi-shell cURL (Bash, CMD, PowerShell) & raw HTTP parser with request history filtering',
                'Raw & Hex request editors with Beautify, Minify, built-in Codec tools, and automatic Content-Length sync',
                'Color-formatted response inspector across Pretty, Raw, Headers, Hex, and HTML Render views'
            ],
            tr: [
                'Bash, CMD, PowerShell cURL ve ham HTTP ayrıştırıcı; metot, host ve yol bazlı geçmiş filtreleme',
                'Raw ve Hex istek editörü, Beautify/Minify, yerleşik Codec araçları ve otomatik Content-Length senkronizasyonu',
                'Pretty, Raw, Headers, Hex ve Render görünümleriyle renklendirilmiş yanıt inceleme ve cURL dışa aktarma'
            ]
        },
        primaryGithubUrl: 'https://github.com/feritozner/curlparser',
        primaryLabel: { en: 'View on GitHub', tr: "GitHub'da İncele" },
        screenshots: [
            {
                src: 'assets/projects/curlparser/Screenshot_1.png',
                caption: {
                    en: 'CurlParser Workbench — Raw Request Editor, Method History & Pretty JSON Response',
                    tr: 'CurlParser Arayüzü — Ham İstek Editörü, İstek Geçmişi ve Formatlanmış JSON Yanıtı'
                }
            }
        ],
        specs: [
            {
                title: { en: 'Zero-Dependency Go Core', tr: 'Sıfır Bağımlılıklı Go Çekirdeği' },
                desc: {
                    en: 'Built strictly with Go standard libraries for instant single-binary startup and minimal footprint.',
                    tr: 'Harici paket gerektirmeden yalnızca Go standart kütüphaneleriyle tek çalıştırılabilir dosya olarak çalışır.'
                }
            },
            {
                title: { en: 'Repeater-Grade Editing', tr: 'Repeater Seviyesi Düzenleme' },
                desc: {
                    en: 'Modify headers, bodies, and hex bytes on the fly with one-click Content-Length recalculation and codecs.',
                    tr: 'Başlıkları, gövdeyi ve hex baytlarını tek tıkla Content-Length hesaplama ve codec dönüşümleriyle düzenler.'
                }
            },
            {
                title: { en: 'Multi-View Response Triage', tr: 'Çoklu Görünümlü Yanıt Analizi' },
                desc: {
                    en: 'Track response history, latency, and byte size while switching seamlessly between Pretty, Hex, and Render modes.',
                    tr: 'Yanıt geçmişini, gecikme süresini ve boyutu takip ederek Pretty, Hex ve Render modları arasında anında geçiş sağlar.'
                }
            }
        ]
    },
    {
        id: 'bytar',
        previewDomain: 'github.com/feritozner/Bytar',
        tag: {
            en: 'GO · WINDOWS THREAT HUNTING · CLI & WEB UI',
            tr: 'GO · WINDOWS TEHDİT AVCILIĞI · CLI & WEB ARAYÜZÜ'
        },
        title: {
            en: 'Bytar',
            tr: 'Bytar'
        },
        pitch: {
            en: 'A Windows network and process threat hunting tool written in Go. Bytar correlates every active TCP/UDP socket with its owning Windows process, enriches remote IP endpoints with geolocation and ASN ownership intelligence, and streams real-time state changes across both a Web Threat Console and an interactive CLI.',
            tr: 'Manuel tehdit avcılığı (threat hunting) için Go ile geliştirilmiş Windows ağ ve süreç izleme platformu. Sistemdeki tüm aktif ağ soketlerini ilgili Windows süreçleriyle (PID) eşleştirir, uzak IP adreslerini coğrafi konum ve sahiplik verileriyle zenginleştirir; hem Web Tehdit Konsolu hem de etkileşimli CLI üzerinden canlı izleme sunar.'
        },
        bullets: {
            en: [
                'Real-time Windows socket-to-process (PID) correlation across ESTABLISHED, LISTENING, and UDP states',
                'Interactive Global Connection Map, IPinfo geolocation/ownership lookup, and live socket transition feed',
                'Dual operation mode featuring a visual Web Threat Console and a dedicated threat-hunting CLI shell'
            ],
            tr: [
                'ESTABLISHED, LISTENING ve UDP durumlarındaki soketlerin Windows süreçleriyle (PID) canlı eşleştirilmesi',
                'Küresel bağlantı haritası, IPinfo konum/sahiplik sorgulama ve anlık bağlantı durum değişimi akışı',
                'Görsel Web Tehdit Konsolu ve komut satırı kabuğunu (CLI) birleştiren çift modlu kullanım mimarisi'
            ]
        },
        primaryGithubUrl: 'https://github.com/feritozner/Bytar',
        primaryLabel: { en: 'View on GitHub', tr: "GitHub'da İncele" },
        screenshots: [
            {
                src: 'assets/projects/bytar/1-Dashboard.png',
                caption: {
                    en: '01 / 02 — Bytar Network Threat Console: Global Map, Live Socket Telemetry & Process Analytics',
                    tr: '01 / 02 — Bytar Web Tehdit Konsolu: Küresel Bağlantı Haritası, Canlı Soket Akışı ve Süreç Grafikleri'
                }
            },
            {
                src: 'assets/projects/bytar/2-CLI.png',
                caption: {
                    en: '02 / 02 — Bytar Interactive CLI: Socket Inspection, IP Scanning, Firewall & Process Commands',
                    tr: '02 / 02 — Bytar Etkileşimli CLI: Soket Analizi, IP Tarama, Güvenlik Duvarı ve Süreç Komutları'
                }
            }
        ],
        specs: [
            {
                title: { en: 'Process-Socket Attribution', tr: 'Süreç ve Soket Eşleştirme' },
                desc: {
                    en: 'Maps every outbound connection and listening port directly to running Windows executables and PIDs.',
                    tr: 'Dışa açılan tüm bağlantıları ve dinlenen portları çalışan Windows uygulamaları ve PID değerleriyle ilişkilendirir.'
                }
            },
            {
                title: { en: 'GeoIP & Ownership Enrichment', tr: 'GeoIP & İstihbarat Zenginleştirme' },
                desc: {
                    en: 'Visualizes remote endpoints by country and enriches unfamiliar IPs with instant lookup telemetry.',
                    tr: 'Uzak uç noktaları ülke bazlı haritalandırır ve şüpheli IP adreslerini anlık sahiplik verileriyle zenginleştirir.'
                }
            },
            {
                title: { en: 'Live Telemetry & CLI Control', tr: 'Canlı Telemetri ve CLI Kontrolü' },
                desc: {
                    en: 'Monitor packet activity, inspect Windows Firewall state, and launch the background Web UI straight from CLI.',
                    tr: 'Paket trafiğini, güvenlik duvarı durumunu ve arka plan Web arayüzünü doğrudan terminal kabuğundan yönetir.'
                }
            }
        ]
    },
    {
        id: 'miras',
        previewDomain: 'github.com/feritozner/MIRAS-316',
        tag: {
            en: 'ENSEMBLE ML · NGINX/OPENRESTY + LUA · HYBRID WAF & MANAGEMENT PANEL',
            tr: 'ENSEMBLE ML · NGINX/OPENRESTY + LUA · HİBRİT WAF & YÖNETİM PANELİ'
        },
        title: {
            en: 'MIRAS',
            tr: 'MIRAS'
        },
        pitch: {
            en: 'Machine Learning-Based Risk and Anomaly System (MIRAS) is a next-generation hybrid Web Application Firewall (WAF) with an integrated management panel. Combining an OpenResty/Nginx + Lua edge gateway, 5-layer payload deobfuscation, an 80+ feature ML Ensemble (Random Forest, Extra Trees, Gradient Boosting), and deterministic protocol rules to block HTTP and live WebSocket attacks in real time.',
            tr: 'Makine Öğrenmesi İle Risk ve Anomali Sistemi (MIRAS); web uygulamalarını ve API’leri modern saldırılara karşı gerçek zamanlı koruyan yeni nesil hibrit WAF ve yönetim panelidir. OpenResty/Nginx + Lua uç geçidi, 5 katmanlı kod çözme hattı, 80+ öznitelikli üçlü Makine Öğrenmesi Topluluğu (RF, Extra Trees, Gradient Boosting) ve deterministik kural motoruyla HTTP ve canlı WebSocket trafiğini denetler.'
        },
        bullets: {
            en: [
                '5-layer deobfuscation pipeline + 3-model ML Ensemble & deterministic rules covering 11+ attack classes and polyglot payloads',
                'Real-time HTTP & bidirectional WebSocket frame inspection across OpenResty/Lua edge gateway with Monitor & Block modes',
                'Bilingual management panel featuring interactive radial Threat Graph, payload highlighting, O(1) auto/manual IP bans & Token Bucket DoS protection'
            ],
            tr: [
                '5 katmanlı deobfuscation + 11’den fazla saldırı sınıfını ve polyglot yükleri yakalayan üçlü ML Ensemble & deterministik kurallar',
                'OpenResty/Lua geçidi üzerinde hem HTTP isteklerini hem canlı WebSocket çerçevelerini İzleme (Monitor) ve Engelleme (Block) modlarında denetleme',
                'Etkileşimli Tehdit Grafiği, payload vurgulama, O(1) otomatik/manuel IP engelleme ve DoS/bütçe korumalı çift dilli yönetim paneli'
            ]
        },
        primaryGithubUrl: 'https://github.com/feritozner/MIRAS-316',
        primaryLabel: { en: 'View on GitHub', tr: "GitHub'da İncele" },
        screenshots: [
            {
                src: 'assets/projects/miras/login_page.png',
                caption: {
                    en: '01 / 10 — MIRAS Security Platform: Bilingual Management Panel Sign-In Portal',
                    tr: '01 / 10 — MIRAS Güvenlik Platformu: Çift Dilli Yönetim Paneli Giriş Ekranı'
                }
            },
            {
                src: 'assets/projects/miras/dashboard.png',
                caption: {
                    en: '02 / 10 — Security Overview: Live HTTP/WAF telemetry, blocked requests & attack label distribution',
                    tr: '02 / 10 — Güvenlik Genel Bakışı: Canlı WAF telemetrisi, engellenen istekler ve saldırı etiketi dağılımı'
                }
            },
            {
                src: 'assets/projects/miras/dashboard2.png',
                caption: {
                    en: '03 / 10 — Event Analysis: Deep request inspection with exact malicious payload span highlighting',
                    tr: '03 / 10 — Olay Analizi: Zararlı payload vurgulamalı derinlemesine HTTP/parametre inceleme paneli'
                }
            },
            {
                src: 'assets/projects/miras/all_request_panel.png',
                caption: {
                    en: '04 / 10 — All Requests Stream: Multi-attack (polyglot) classification & search filtering',
                    tr: '04 / 10 — Tüm İstekler Paneli: Çoklu saldırı (polyglot) sınıflandırması ve gelişmiş filtreleme'
                }
            },
            {
                src: 'assets/projects/miras/analyze_panel.png',
                caption: {
                    en: '05 / 10 — Investigation List: Starred high-priority security events queued for analyst triage',
                    tr: '05 / 10 — İnceleme Listesi: Analist takibi için işaretlenmiş öncelikli güvenlik olayları'
                }
            },
            {
                src: 'assets/projects/miras/Thread_inspect.png',
                caption: {
                    en: '06 / 10 — Interactive Threat Graph: Radial attacker IP network map & one-click source ban inspector',
                    tr: '06 / 10 — Canlı Tehdit Grafiği: Saldırgan IP ağ haritası, kaynak analizi ve tek tıkla engelleme paneli'
                }
            },
            {
                src: 'assets/projects/miras/audit_logs.png',
                caption: {
                    en: '07 / 10 — Audit Logs & IP Reputation: Active bans, attacker history & ban expiration management',
                    tr: '07 / 10 — Denetim Kayıtları & IP İtibarı: Aktif engeller ve geçmiş saldırgan IP yönetimi'
                }
            },
            {
                src: 'assets/projects/miras/settings_1.png',
                caption: {
                    en: '08 / 10 — WAF Configuration (General): Monitor/Block mode, upstream target & ML threshold policy',
                    tr: '08 / 10 — WAF Yapılandırması (Genel): İzleme/Engelleme modu, korunan hedef ve ML eşik ayarları'
                }
            },
            {
                src: 'assets/projects/miras/settings_2.png',
                caption: {
                    en: '09 / 10 — Inspection Scope & Labels: Granular HTTP/WebSocket scope and per-category blocking rules',
                    tr: '09 / 10 — Denetim Kapsamı & Etiketler: HTTP/WebSocket denetim alanları ve kategori bazlı engelleme'
                }
            },
            {
                src: 'assets/projects/miras/settings_3.png',
                caption: {
                    en: '10 / 10 — DoS, Rate Limit & Auto-Ban: Token Bucket model budgets, header policies & automated IP bans',
                    tr: '10 / 10 — DoS Koruması & Otomatik IP Engelleme: Token Bucket bütçeleri, başlık politikaları ve oto-ban'
                }
            }
        ],
        specs: [
            {
                title: { en: '5-Layer Decoder & ML Ensemble', tr: '5 Katmanlı Çözücü & ML Topluluğu' },
                desc: {
                    en: 'Unwraps nested encodings and evaluates 80+ features across RF, Extra Trees & Gradient Boosting with polyglot voting.',
                    tr: '5 katmana kadar gizlenmiş yükleri çözer; RF, Extra Trees ve Gradient Boosting ile çoklu saldırıları yüksek güvenle yakalar.'
                }
            },
            {
                title: { en: 'OpenResty + Lua Edge Gateway', tr: 'OpenResty + Lua Uç Geçidi' },
                desc: {
                    en: 'Intercepts both HTTP requests and live bidirectional WebSocket frames backed by micro-batching & 50k LRU cache.',
                    tr: '50.000 kayıtlık LRU önbellek ve mikro-batching desteğiyle HTTP ve canlı WebSocket çerçevelerini düşük gecikmeyle denetler.'
                }
            },
            {
                title: { en: 'Threat Graph & O(1) Auto-Ban', tr: 'Tehdit Grafiği & O(1) Oto-Ban' },
                desc: {
                    en: 'Maps attacker IPs on an interactive threat graph and enforces instant O(1) in-memory IP bans with SQLite WAL persistence.',
                    tr: 'Saldırgan kaynakları etkileşimli grafikte görselleştirir ve bellek içi O(1) tabloyla anlık otomatik IP engelleme uygular.'
                }
            }
        ]
    },
    {
        id: 'threatpot',
        previewDomain: 'github.com/feritozner/ThreatPot',
        tag: {
            en: 'GO · HIGH-INTERACTION HONEYPOT · DECEPTION',
            tr: 'GO · YÜKSEK ETKİLEŞİMLİ HONEYPOT · ALDATMA ÇATISI'
        },
        title: {
            en: 'ThreatPot',
            tr: 'ThreatPot'
        },
        pitch: {
            en: 'A tactical, high-interaction web honeypot framework written in Go. ThreatPot deploys convincing enterprise portals, SSO gateways, and backend APIs to lure adversaries into realistic rabbit holes while capturing live reconnaissance paths, headers, and exploit payloads.',
            tr: 'Go ile geliştirilmiş taktiksel ve yüksek etkileşimli web honeypot (tuzak sistem) çatısı. Gerçekçi kurumsal portalları, merkezi SSO giriş ekranlarını ve arka uç API rotalarını taklit ederek saldırganları sahte hedeflere çeker; keşif adımlarını, başlıkları ve saldırı yüklerini (payload) anlık yakalar.'
        },
        bullets: {
            en: [
                'Modular CLI framework to create, configure, and manage multiple concurrent honeypot instances',
                'Dynamic route mapping for realistic corporate SSO portals, login endpoints, and decoy REST APIs',
                'Real-time attack stream (`watch`) with full HTTP request inspection and raw payload dump export'
            ],
            tr: [
                'Birden fazla honeypot örneğini eşzamanlı oluşturmak ve yönetmek için modüler CLI yönetim konsolu',
                'Gerçekçi kurumsal SSO geçitleri, giriş panelleri ve sahte API uç noktaları için dinamik rota tanımlama',
                'Canlı saldırı izleme (`watch`), detaylı istek inceleme (`inspect`) ve yakalanan yükleri dışa aktarma (`export`)'
            ]
        },
        primaryGithubUrl: 'https://github.com/feritozner/ThreatPot',
        primaryLabel: { en: 'View on GitHub', tr: "GitHub'da İncele" },
        screenshots: [
            {
                src: 'assets/projects/threatpot/Screenshot_1.png',
                caption: {
                    en: '01 / 03 — ThreatPot CLI Console: Dynamic Honeypot Management & Live Payload Capture Stream',
                    tr: '01 / 03 — ThreatPot CLI Konsolu: Honeypot Yönetimi ve Canlı Saldırı/Payload Yakalama Akışı'
                }
            },
            {
                src: 'assets/projects/threatpot/Screenshot_2.png',
                caption: {
                    en: '02 / 03 — Simulated Enterprise Lure: Internal Corporate Workspace & Centralized SSO Landing',
                    tr: '02 / 03 — Kurumsal Tuzak Arayüzü: Simüle Edilmiş Kurumsal Çalışma Alanı ve SSO Geçidi'
                }
            },
            {
                src: 'assets/projects/threatpot/Screenshot_3.png',
                caption: {
                    en: '03 / 03 — Credential & TTP Harvesting Decoy: Realistic Corporate Gateway Sign-In Portal',
                    tr: '03 / 03 — Saldırgan TTP Yakalama: Gerçekçi Kurumsal Kimlik Doğrulama Tuzak Ekranı'
                }
            }
        ],
        specs: [
            {
                title: { en: 'Tactical Deception Routes', tr: 'Taktiksel Tuzak Rotalar' },
                desc: {
                    en: 'Bind custom HTML templates and API endpoints on the fly (`route add`) to craft deep attacker rabbit holes.',
                    tr: 'Özel HTML şablonlarını ve API rotalarını anında bağlayarak (`route add`) saldırganlar için derin tuzaklar kurar.'
                }
            },
            {
                title: { en: 'Enterprise-Grade Lures', tr: 'Gerçekçi Kurumsal Senaryolar' },
                desc: {
                    en: 'Mimics internal SSO gateways and corporate workspaces to observe authentic post-reconnaissance behavior.',
                    tr: 'Dahili SSO geçitlerini ve kurumsal portalları taklit ederek gerçek saldırgan davranışlarını gözlemler.'
                }
            },
            {
                title: { en: 'Live Stream & Forensics Dump', tr: 'Canlı Akış ve Adli Kayıt' },
                desc: {
                    en: 'Monitor incoming hits and multipart/POST payloads live in the terminal and export full HTTP dumps for analysis.',
                    tr: 'Gelen istekleri ve POST yüklerini terminalde canlı izler; adli analiz için tam HTTP dökümlerini dışa aktarır.'
                }
            }
        ]
    }
];

/* --------------------------------------------------------------------------
   2. BILINGUAL DICTIONARY (EN / TR)
   -------------------------------------------------------------------------- */
const I18N = {
    en: {
        nav_about: 'About Me',
        nav_projects: 'Projects',
        nav_services: 'Services',
        nav_methodology: 'Pentest Methodology',
        nav_contact: 'Contact Me',
        nav_extras: 'Extras',
        nav_old: 'Old Portfolio',
        nav_games: 'Games',
        games_title: 'Games',
        games_lead: 'Browser-based interactive games built natively with standard web technologies. Playable directly on desktop and mobile devices without external dependencies.',
        game_s36_genre: 'First-Person Shooter',
        game_s36_desc: 'Classic wave-based first-person shooter set in a 36×36 multi-room map. Features three standard weapon classes, health and ammunition pickups, and real-time minimap navigation.',
        game_lbl_platform: 'PLATFORM',
        game_val_platform: 'Desktop & Mobile Web',
        game_lbl_input: 'CONTROLS',
        game_val_input: 'WASD + Mouse / Touch',
        game_lbl_map: 'MAP SCALE',
        game_pool_genre: 'Sports & Tabletop',
        game_pool_title: '8-Ball Billiards',
        game_pool_desc: 'Single-player 8-ball pool featuring both AI opponent matches and solo table-clear mode. Includes optional trajectory aim assist, cue-ball spin control, and adaptive horizontal desktop / vertical mobile table orientation.',
        game_val_pool_plat: 'Desktop (H) & Mobile (V)',
        game_lbl_modes: 'MODES',
        game_val_pool_modes: '8-Ball vs AI · Solo',
        game_lbl_assist: 'AIM ASSIST',
        game_val_pool_assist: 'Toggleable (On / Off)',
        game_td_genre: 'Strategy · Tower Defense',
        game_td_desc: 'Isometric pixel-art tower defense on a huge, freshly generated random map every game. Pan around, send workers to forests, mines and fishing ponds to multiply your income, and defend the central keep against waves on 2–3 winding roads with merging card towers and one-shot air and ground support.',
        game_lbl_view: 'VIEW',
        game_val_td_view: '2.5D Isometric Pixel Art',
        game_val_td_modes: 'Random Maps · Endless Waves',
        game_play_btn: 'Launch',

        role_title: 'Cyber Security Researcher',
        location: 'Istanbul, Turkey',

        cve_heading: 'CVE Records',
        cve_repo_btn: 'Detailed CVE Repository',
        th_id: 'ID',
        th_vuln: 'Vulnerability',
        th_cvss: 'CVSS',
        th_severity: 'Severity',

        exp_heading: 'Experience',
        type_fulltime: 'Full-Time',
        type_parttime: 'Part-Time',
        type_intern: 'Intern',
        type_freelance: 'Freelance',
        type_volunteer: 'Volunteer',

        date_ven_ft: 'Aug 2026 – Present',
        date_ven_int: 'Apr 2026 – Jul 2026',
        date_privia_pt: 'Oct 2024 – Jul 2025',
        date_privia_int: 'Jun 2024 – Oct 2024',
        exp_indep: 'Independent Security Researcher',
        date_indep: 'Jul 2025 – Present',
        role_board: 'Community Board Member',
        date_dusiber: 'Mar 2024 – Jan 2025',

        cert_heading: 'Certifications',
        verify_btn: 'Verify',

        edu_heading: 'Education',
        edu_dept: 'Computer Engineering',
        edu_uni: 'Faculty of Engineering · Duzce University',

        projects_title: 'Projects',
        projects_lead: 'Application security workspaces, ML-powered defense systems, threat hunting platforms, and offensive security tools.',
        projects_more_desc: 'Explore additional open-source security tools, research repositories, and scripts on GitHub.',
        projects_all_btn: 'View All Projects on GitHub',
        expand_shot: 'Expand',
        placeholder_hint: 'Drop screenshot path into PROJECTS_DATA in js/script.js',

        srv_badge: 'Available for Engagements & Opportunities',
        services_title: 'Services & Collaboration',
        services_statement: 'I am currently available for freelance web application penetration testing engagements, and I am always open to new job offers, career opportunities, and strategic partnerships. To discuss a security assessment, role, or collaboration, please reach out directly via email.',
        srv_mail_cta: 'Send Email — feritozner@gmail.com',
        srv_1_title: 'Freelance Penetration Testing',
        srv_1_desc: 'In-depth manual security testing for web applications and APIs, uncovering authentication flaws, broken access control, and critical business logic vulnerabilities.',
        srv_2_title: 'Career & Job Opportunities',
        srv_2_desc: 'Open to full-time, part-time, or remote roles in Application Security, Penetration Testing, Vulnerability Research, and QA Engineering.',
        srv_3_title: 'Partnerships & Joint Projects',
        srv_3_desc: 'Always open to collaborating with security teams, startups, and researchers on security tooling, consultancy partnerships, and technical initiatives.',

        meth_heading: 'Application Pentest Methodology',
        meth_hint: 'Scroll or pinch to zoom · Drag with mouse or finger to pan',
        meth_invert_orig: 'Original Colors',
        meth_invert_dark: 'Dark Map',
        meth_fit: 'Fit',

        contact_badge: 'Direct Communication',
        contact_title: 'Get in Touch',
        contact_desc: 'For freelance penetration testing engagements, career opportunities, or technical partnerships, reach out directly via email or connect through official channels.',
        contact_inbox_label: 'PRIMARY INBOX',
        btn_open_mail: 'Mail',
        meta_loc_label: 'LOCATION',
        meta_tz_label: 'TIMEZONE',
        composer_header: 'new-inquiry // feritozner@gmail.com',
        form_topic_label: 'Subject',
        topic_pentest: 'Freelance Pentest',
        topic_job: 'Job Opportunity',
        topic_partner: 'Partnership',
        topic_general: 'General',
        form_name_label: 'Name / Organization',
        form_msg_label: 'Message',
        form_msg_placeholder: 'Write a brief overview of your project, role, or inquiry...',
        form_submit_btn: 'Continue in Email Client',
        channels_heading: 'Official Profiles & Networks',
        ch_github_sub: 'Repositories & CVE Advisories',
        ch_linkedin_sub: 'Professional Network',
        ch_x_sub: 'Research & Security Updates',
        ch_medium_sub: 'Technical Articles & Write-ups',
        ch_insta_sub: 'Personal Profile',

        btn_send_email: 'Send Email',
        btn_copy_email: 'Copy Email',
        btn_copied_email: 'Copied ✓'
    },
    tr: {
        nav_about: 'Hakkımda',
        nav_projects: 'Projeler',
        nav_services: 'Hizmetler',
        nav_methodology: 'Pentest Metodolojisi',
        nav_contact: 'İletişim',
        nav_extras: 'Ekstralar',
        nav_old: 'Eski Portföy',
        nav_games: 'Oyunlar',
        games_title: 'Oyunlar',
        games_lead: 'Standart web teknolojileriyle geliştirilmiş, kurulum gerektirmeden doğrudan masaüstü ve mobil tarayıcılarda çalışan interaktif oyunlar.',
        game_s36_genre: 'Birinci Şahıs Nişancı (FPS)',
        game_s36_desc: '36×36 çok odalı bir haritada geçen klasik dalga tabanlı birinci şahıs nişancı (FPS) oyunu. Üç standart silah sınıfı, sağlık ve mermi paketleri ile gerçek zamanlı mini harita içerir.',
        game_lbl_platform: 'PLATFORM',
        game_val_platform: 'Masaüstü & Mobil Web',
        game_lbl_input: 'KONTROLLER',
        game_val_input: 'WASD + Fare / Dokunmatik',
        game_lbl_map: 'HARİTA ÖLÇEĞİ',
        game_pool_genre: 'Spor & Masa Oyunu',
        game_pool_title: '8-Top Bilardo',
        game_pool_desc: 'Yapay zekâya karşı klasik 8-top maçları ve tek başına masa temizleme modu sunan bilardo oyunu. Açılıp kapatılabilir nişangâh yardımı, falso kontrolü ve masaüstünde yatay / mobilde dikey masa düzeni içerir.',
        game_val_pool_plat: 'Masaüstü (Yatay) & Mobil (Dikey)',
        game_lbl_modes: 'MODLAR',
        game_val_pool_modes: 'AI Karşı 8-Top · Solo',
        game_lbl_assist: 'NİŞANGÂH YARDIMI',
        game_val_pool_assist: 'Açılır / Kapanır',
        game_td_genre: 'Strateji · Kule Savunma',
        game_td_desc: 'Her oyunda yeniden üretilen dev rastgele haritada geçen izometrik pixel-art kule savunma. Haritada gezin, gelirinizi katlamak için işçileri orman, maden ve balık göllerine gönderin; 2–3 kıvrımlı yoldan gelen dalgalara karşı merkezdeki kaleyi birleşen kart kuleleri ve tek kullanımlık hava / kara desteğiyle savunun.',
        game_lbl_view: 'GÖRÜNÜM',
        game_val_td_view: '2.5D İzometrik Pixel Art',
        game_val_td_modes: 'Rastgele Harita · Sonsuz Dalga',
        game_play_btn: 'Başlat',

        role_title: 'Siber Güvenlik Araştırmacısı',
        location: 'İstanbul, Türkiye',

        cve_heading: 'CVE Kayıtlarım',
        cve_repo_btn: 'Detaylı CVE Deposu',
        th_id: 'ID',
        th_vuln: 'Zafiyet',
        th_cvss: 'CVSS',
        th_severity: 'Seviye',

        exp_heading: 'Deneyim',
        type_fulltime: 'Tam Zamanlı',
        type_parttime: 'Yarı Zamanlı',
        type_intern: 'Stajyer',
        type_freelance: 'Freelance',
        type_volunteer: 'Gönüllü',

        date_ven_ft: 'Ağu 2026 – Günümüz',
        date_ven_int: 'Nis 2026 – Tem 2026',
        date_privia_pt: 'Eki 2024 – Tem 2025',
        date_privia_int: 'Haz 2024 – Eki 2024',
        exp_indep: 'Bağımsız Güvenlik Araştırmacısı',
        date_indep: 'Tem 2025 – Günümüz',
        role_board: 'Topluluk Yönetim Kurulu Üyesi',
        date_dusiber: 'Mar 2024 – Oca 2025',

        cert_heading: 'Sertifikalar',
        verify_btn: 'Doğrula',

        edu_heading: 'Eğitim',
        edu_dept: 'Bilgisayar Mühendisliği',
        edu_uni: 'Mühendislik Fakültesi · Düzce Üniversitesi',

        projects_title: 'Projeler',
        projects_lead: 'Uygulama güvenliği çalışma alanları, makine öğrenmesi destekli savunma sistemleri, tehdit avcılığı ve ofansif güvenlik araçları.',
        projects_more_desc: 'Diğer açık kaynaklı güvenlik araçlarımı, araştırma depolarımı ve betiklerimi GitHub üzerinden inceleyebilirsiniz.',
        projects_all_btn: "Tüm Projeleri GitHub'da İncele",
        expand_shot: 'Büyüt',
        placeholder_hint: 'Görsel eklemek için js/script.js içindeki PROJECTS_DATA alanına dosya yolunu girin',

        srv_badge: 'Freelance Projeler ve Yeni Fırsatlar İçin Uygun',
        services_title: 'Hizmetler & İş Birliği',
        services_statement: 'Freelance web uygulama sızma testi (pentest) projeleri için uygunum; aynı zamanda yeni iş tekliflerine, kariyer fırsatlarına ve stratejik ortaklıklara her zaman açığım. Proje talepleri, iş teklifleri veya ortaklık görüşmeleri için benimle doğrudan e-posta göndererek iletişime geçebilirsiniz.',
        srv_mail_cta: 'E-posta Gönder — feritozner@gmail.com',
        srv_1_title: 'Freelance Sızma Testi (Pentest)',
        srv_1_desc: 'Web uygulamaları ve API sistemleri için kimlik doğrulama hataları, yetki aşımı ve kritik iş mantığı (business logic) zafiyetlerine odaklanan kapsamlı güvenlik testleri.',
        srv_2_title: 'İş Teklifleri & Kariyer Fırsatları',
        srv_2_desc: 'Uygulama Güvenliği (AppSec), Sızma Testi, Zafiyet Araştırması ve Güvenlik Odaklı Yazılım Kalite Mühendisliği alanlarındaki iş tekliflerine açığım.',
        srv_3_title: 'Ortaklıklar & Ortak Projeler',
        srv_3_desc: 'Güvenlik ekipleri, girişimler ve araştırmacılarla güvenlik araçları geliştirme, danışmanlık ortaklıkları ve teknik iş birlikleri için her zaman iletişime açığım.',

        meth_heading: 'Uygulama Sızma Testi Metodolojisi',
        meth_hint: 'Yakınlaştırmak için fare tekerleğini veya iki parmağınızı kullanın · Sürükleyerek haritada gezin',
        meth_invert_orig: 'Orijinal Renkler',
        meth_invert_dark: 'Koyu Harita',
        meth_fit: 'Sığdır',

        contact_badge: 'Doğrudan İletişim',
        contact_title: 'İletişime Geçin',
        contact_desc: 'Freelance sızma testi projeleri, iş teklifleri veya teknik ortaklıklar için doğrudan e-posta üzerinden ya da resmi hesaplarımdan ulaşabilirsiniz.',
        contact_inbox_label: 'DOĞRUDAN E-POSTA',
        btn_open_mail: 'Mail Aç',
        meta_loc_label: 'KONUM',
        meta_tz_label: 'SAAT DİLİMİ',
        composer_header: 'yeni-mesaj // feritozner@gmail.com',
        form_topic_label: 'Konu',
        topic_pentest: 'Freelance Pentest',
        topic_job: 'İş Teklifi',
        topic_partner: 'Ortaklık',
        topic_general: 'Genel',
        form_name_label: 'Adınız / Kurum',
        form_msg_label: 'Mesajınız',
        form_msg_placeholder: 'Proje kapsamı, iş teklifi veya mesajınız hakkında kısa bir özet yazın...',
        form_submit_btn: 'E-posta Uygulamasında Gönder',
        channels_heading: 'Resmi Profiller & Ağlar',
        ch_github_sub: 'Depolar & CVE Kayıtları',
        ch_linkedin_sub: 'Profesyonel İş Ağı',
        ch_x_sub: 'Araştırma & Güvenlik Paylaşımları',
        ch_medium_sub: 'Teknik Makaleler & Yazılar',
        ch_insta_sub: 'Kişisel Profil',

        btn_send_email: 'E-posta Gönder',
        btn_copy_email: 'Adresi Kopyala',
        btn_copied_email: 'Kopyalandı ✓'
    }
};

const GITHUB_ICON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0.3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 0.3z"/></svg>`;

/* --------------------------------------------------------------------------
   3. STATE & INITIALIZATION
   -------------------------------------------------------------------------- */
const VALID_VIEWS = ['about', 'projects', 'services', 'contact', 'games'];
let currentLang = localStorage.getItem('fo_lang') || 'en';
if (!I18N[currentLang]) currentLang = 'en';
let currentTheme = localStorage.getItem('fo_theme') === 'light' ? 'light' : 'dark';

const projectSlideIndex = {};

function applySiteTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('fo_theme', currentTheme);
}

window.toggleSiteTheme = function() {
    applySiteTheme(currentTheme === 'dark' ? 'light' : 'dark');
};

document.addEventListener('DOMContentLoaded', () => {
    applySiteTheme(currentTheme);
    initIntroAnimation();
    initMobileMenu();
    initExtrasDropdown();
    setLanguage(currentLang);
    initRouting();

    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('lightbox-modal');
        if (!modal || modal.hidden) return;
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            stepLightboxSlide(-1);
        } else if (e.key === 'ArrowRight') {
            stepLightboxSlide(1);
        }
    });
});

/* --------------------------------------------------------------------------
   4. ZERO-COST KEYBOARD TYPING INTRO ("feritozner")
   -------------------------------------------------------------------------- */
function initIntroAnimation() {
    const overlay = document.getElementById('intro-overlay');
    const textEl = document.getElementById('intro-text');
    if (!overlay || !textEl) return;

    const params = new URLSearchParams(window.location.search);
    const skipFromReturn = params.get('return') === '1';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (skipFromReturn) {
        const cleanUrl = window.location.pathname + window.location.hash;
        window.history.replaceState({}, '', cleanUrl);
    }

    if (skipFromReturn || prefersReduced) {
        overlay.classList.add('is-done');
        return;
    }

    const word = 'feritozner';
    let idx = 0;
    let dismissed = false;

    const finishIntro = () => {
        if (dismissed) return;
        dismissed = true;
        overlay.classList.add('is-leaving');
        setTimeout(() => {
            overlay.classList.add('is-done');
        }, 430);
    };

    const onSkipKey = (e) => {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
            window.removeEventListener('keydown', onSkipKey);
            finishIntro();
        }
    };
    window.addEventListener('keydown', onSkipKey);
    overlay.addEventListener('click', finishIntro, { once: true });

    const typeNext = () => {
        if (dismissed) return;
        if (idx < word.length) {
            idx++;
            textEl.textContent = word.slice(0, idx);
            const jitter = 48 + ((idx * 17) % 24);
            setTimeout(typeNext, jitter);
        } else {
            setTimeout(deleteNext, 380);
        }
    };

    const deleteNext = () => {
        if (dismissed) return;
        if (idx > 0) {
            idx--;
            textEl.textContent = word.slice(0, idx);
            setTimeout(deleteNext, 30);
        } else {
            window.removeEventListener('keydown', onSkipKey);
            setTimeout(finishIntro, 90);
        }
    };

    setTimeout(typeNext, 140);
}

/* --------------------------------------------------------------------------
   5. SPA NAVIGATION & MOBILE DRAWER
   -------------------------------------------------------------------------- */
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const header = document.querySelector('.site-header');
    if (!btn || !header) return;

    btn.addEventListener('click', () => {
        const isOpen = header.classList.toggle('menu-open');
        btn.setAttribute('aria-expanded', String(isOpen));
        if (!isOpen && typeof window.closeExtrasDropdown === 'function') {
            window.closeExtrasDropdown();
        }
    });
}

function initExtrasDropdown() {
    const container = document.getElementById('extras-dropdown');
    const toggleBtn = document.getElementById('extras-toggle-btn');
    if (!container || !toggleBtn) return;

    const mqMobile = window.matchMedia('(max-width: 980px)');
    let isHovered = false;
    let isPinned = false;

    const syncState = () => {
        const isOpen = mqMobile.matches ? isPinned : (isHovered || isPinned);
        container.classList.toggle('is-open', isOpen);
        container.classList.toggle('is-pinned', !mqMobile.matches && isPinned);
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
    };

    window.closeExtrasDropdown = () => {
        isHovered = false;
        isPinned = false;
        syncState();
    };

    container.addEventListener('pointerenter', (e) => {
        if (mqMobile.matches || e.pointerType !== 'mouse') return;
        isHovered = true;
        syncState();
    });

    container.addEventListener('pointerleave', (e) => {
        if (mqMobile.matches || e.pointerType !== 'mouse') return;
        isHovered = false;
        syncState();
    });

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (mqMobile.matches) {
            isPinned = !isPinned;
        } else if (isPinned) {
            isPinned = false;
            isHovered = false;
        } else {
            isPinned = true;
        }
        syncState();
    });

    document.addEventListener('click', (e) => {
        if (!container.contains(e.target) && (isPinned || isHovered)) {
            window.closeExtrasDropdown();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && (isPinned || isHovered)) {
            window.closeExtrasDropdown();
        }
    });

    const onBreakpointChange = () => {
        window.closeExtrasDropdown();
    };
    if (typeof mqMobile.addEventListener === 'function') {
        mqMobile.addEventListener('change', onBreakpointChange);
    } else if (typeof mqMobile.addListener === 'function') {
        mqMobile.addListener(onBreakpointChange);
    }
}

function initRouting() {
    const applyHash = () => {
        let raw = window.location.hash.replace('#', '').trim();
        if (raw === 'products') raw = 'projects';
        const target = VALID_VIEWS.includes(raw) ? raw : 'about';
        activateView(target);
    };

    window.addEventListener('hashchange', applyHash);
    applyHash();
}

window.switchView = function(viewName, event) {
    if (event) event.preventDefault();
    if (!VALID_VIEWS.includes(viewName)) return;

    activateView(viewName);
    if (window.location.hash !== `#${viewName}`) {
        window.history.pushState(null, '', `#${viewName}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
};

function activateView(viewName) {
    document.querySelectorAll('.spa-view').forEach((sec) => {
        sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });

    document.querySelectorAll('.nav-link').forEach((btn) => {
        if (btn.id === 'extras-toggle-btn') {
            btn.classList.toggle('active', viewName === 'games');
        } else {
            btn.classList.toggle('active', btn.dataset.view === viewName);
        }
    });

    document.querySelectorAll('.extras-item[data-view]').forEach((item) => {
        item.classList.toggle('active', item.dataset.view === viewName);
    });

    const extrasContainer = document.getElementById('extras-dropdown');
    if (extrasContainer) {
        extrasContainer.classList.toggle('has-active-view', viewName === 'games');
    }

    if (typeof window.closeExtrasDropdown === 'function') {
        window.closeExtrasDropdown();
    }

    const header = document.querySelector('.site-header');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (header && header.classList.contains('menu-open')) {
        header.classList.remove('menu-open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    }
}

/* --------------------------------------------------------------------------
   6. BILINGUAL SYSTEM (EN / TR)
   -------------------------------------------------------------------------- */
window.setLanguage = function(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem('fo_lang', lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) {
            el.setAttribute('placeholder', dict[key]);
        }
    });

    renderProjectsShowcase();
};

/* --------------------------------------------------------------------------
   7. PROJECTS SHOWCASE RENDERER (GITHUB CTAS, CAROUSEL & LIGHTBOX)
   -------------------------------------------------------------------------- */
function renderProjectsShowcase() {
    const container = document.getElementById('projects-showcase-list');
    if (!container) return;

    const dict = I18N[currentLang];

    container.innerHTML = PROJECTS_DATA.map((proj) => {
        if (typeof projectSlideIndex[proj.id] !== 'number') {
            projectSlideIndex[proj.id] = 0;
        }
        const activeIdx = projectSlideIndex[proj.id];
        const totalSlides = proj.screenshots.length;
        const activeShot = proj.screenshots[activeIdx] || { src: '', caption: { en: '', tr: '' } };
        const shotCaption = activeShot.caption[currentLang] || activeShot.caption.en;

        const bulletsHtml = (proj.bullets[currentLang] || proj.bullets.en)
            .map((item) => `<li>${escapeHtml(item)}</li>`)
            .join('');

        const specsHtml = proj.specs
            .map((sp, i) => `
                <div class="spec-cell">
                    <span class="mono-index">0${i + 1}</span>
                    <h3 class="spec-title">${escapeHtml(sp.title[currentLang] || sp.title.en)}</h3>
                    <p class="spec-desc">${escapeHtml(sp.desc[currentLang] || sp.desc.en)}</p>
                </div>
            `)
            .join('');

        return `
            <article class="product-showcase" id="showcase-${proj.id}">
                <div class="product-hero-grid">
                    <div class="product-copy">
                        <span class="product-tag">${escapeHtml(proj.tag[currentLang] || proj.tag.en)}</span>
                        <h2 class="silver-heading product-title">${escapeHtml(proj.title[currentLang] || proj.title.en)}</h2>
                        <p class="product-pitch">${escapeHtml(proj.pitch[currentLang] || proj.pitch.en)}</p>
                        <ul class="product-bullets">${bulletsHtml}</ul>
                        <div class="cta-row">
                            ${proj.comingSoon ? `
                            <span class="btn-coming-soon" aria-disabled="true">
                                ${GITHUB_ICON_SVG}
                                <span>${escapeHtml(proj.primaryLabel[currentLang] || proj.primaryLabel.en)}</span>
                            </span>` : `
                            <a href="${escapeHtml(proj.primaryGithubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">
                                ${GITHUB_ICON_SVG}
                                <span>${escapeHtml(proj.primaryLabel[currentLang] || proj.primaryLabel.en)}</span>
                                <span>&#8599;</span>
                            </a>`}
                            ${proj.secondaryGithubUrl ? `
                            <a href="${escapeHtml(proj.secondaryGithubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ghost">
                                <span>${escapeHtml(proj.secondaryLabel[currentLang] || proj.secondaryLabel.en)}</span>
                                <span>&#8599;</span>
                            </a>` : ''}
                        </div>
                    </div>

                    <div class="product-window">
                        <div class="window-chrome">
                            <div class="window-dots" aria-hidden="true">
                                <span></span><span></span><span></span>
                            </div>
                            <span class="window-url mono">${escapeHtml(proj.previewDomain)}</span>
                            <button type="button" class="window-expand-btn" onclick="openProjectLightbox('${proj.id}')">
                                ${escapeHtml(dict.expand_shot)} &#8599;
                            </button>
                        </div>

                        <div class="screenshot-stage" id="stage-${proj.id}" onclick="openProjectLightbox('${proj.id}')">
                            ${buildSlideMediaHtml(activeShot, shotCaption, dict.placeholder_hint)}
                        </div>

                        <div class="window-footer">
                            <span class="slide-caption" id="caption-${proj.id}">${escapeHtml(shotCaption)}</span>
                            ${totalSlides > 1 ? `
                            <div class="slide-controls">
                                <button type="button" class="slide-btn" onclick="stepProjectSlide('${proj.id}', -1)" aria-label="Previous screenshot">&lsaquo;</button>
                                <span class="slide-count mono" id="count-${proj.id}">${activeIdx + 1} / ${totalSlides}</span>
                                <button type="button" class="slide-btn" onclick="stepProjectSlide('${proj.id}', 1)" aria-label="Next screenshot">&rsaquo;</button>
                            </div>` : `<span class="slide-count mono">1 / 1</span>`}
                        </div>
                    </div>
                </div>

                <div class="product-specs-row">
                    ${specsHtml}
                </div>
            </article>
        `;
    }).join('');
}

function buildSlideMediaHtml(shot, captionText, hintText) {
    if (shot.src && shot.src.trim() !== '') {
        return `<img src="${escapeHtml(shot.src)}" alt="${escapeHtml(captionText)}" class="screenshot-img" loading="lazy">`;
    }
    return `
        <div class="screenshot-placeholder">
            <div class="mock-scanline" aria-hidden="true"></div>
            <div class="mock-lines" aria-hidden="true">
                <div class="mock-line" style="width: 38%;"></div>
                <div class="mock-line" style="width: 72%;"></div>
                <div class="mock-line" style="width: 56%;"></div>
                <div class="mock-line" style="width: 82%;"></div>
                <div class="mock-line" style="width: 48%;"></div>
            </div>
            <div class="mock-caption-box">
                <div class="mock-caption-title mono">${escapeHtml(captionText)}</div>
                <div class="mock-caption-sub">${escapeHtml(hintText)}</div>
            </div>
        </div>
    `;
}

window.stepProjectSlide = function(projId, delta) {
    const proj = PROJECTS_DATA.find((p) => p.id === projId);
    if (!proj || !proj.screenshots.length) return;

    const total = proj.screenshots.length;
    const next = ((projectSlideIndex[projId] || 0) + delta + total) % total;
    projectSlideIndex[projId] = next;

    const shot = proj.screenshots[next];
    const captionText = shot.caption[currentLang] || shot.caption.en;
    const hintText = I18N[currentLang].placeholder_hint;

    const stage = document.getElementById(`stage-${projId}`);
    const captionEl = document.getElementById(`caption-${projId}`);
    const countEl = document.getElementById(`count-${projId}`);

    if (stage) stage.innerHTML = buildSlideMediaHtml(shot, captionText, hintText);
    if (captionEl) captionEl.textContent = captionText;
    if (countEl) countEl.textContent = `${next + 1} / ${total}`;
};

let activeLightboxProjId = null;

window.openProjectLightbox = function(projId) {
    const proj = PROJECTS_DATA.find((p) => p.id === projId);
    if (!proj) return;

    activeLightboxProjId = projId;
    renderLightboxContent(proj);

    const modal = document.getElementById('lightbox-modal');
    if (modal) modal.hidden = false;
};

function renderLightboxContent(proj) {
    const idx = projectSlideIndex[proj.id] || 0;
    const total = proj.screenshots.length;
    const shot = proj.screenshots[idx];
    if (!shot) return;

    const captionEl = document.getElementById('lightbox-caption');
    const bodyEl = document.getElementById('lightbox-body');
    const navEl = document.getElementById('lightbox-nav');
    const countEl = document.getElementById('lightbox-count');
    if (!captionEl || !bodyEl) return;

    const captionText = shot.caption[currentLang] || shot.caption.en;
    captionEl.textContent = `${proj.title[currentLang] || proj.title.en} — ${captionText}`;
    bodyEl.innerHTML = buildSlideMediaHtml(shot, captionText, I18N[currentLang].placeholder_hint);

    if (navEl) navEl.style.display = total > 1 ? 'inline-flex' : 'none';
    if (countEl) countEl.textContent = `${idx + 1} / ${total}`;
}

window.stepLightboxSlide = function(delta) {
    if (!activeLightboxProjId) return;
    window.stepProjectSlide(activeLightboxProjId, delta);
    const proj = PROJECTS_DATA.find((p) => p.id === activeLightboxProjId);
    if (proj) renderLightboxContent(proj);
};

window.closeLightbox = function() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) modal.hidden = true;
    activeLightboxProjId = null;
};

/* --------------------------------------------------------------------------
   8. CONTACT UTILITIES
   -------------------------------------------------------------------------- */
window.copyEmailAddress = async function(selector) {
    const email = 'feritozner@gmail.com';

    try {
        await navigator.clipboard.writeText(email);
    } catch {
        const temp = document.createElement('textarea');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
    }

    const targets = document.querySelectorAll(selector || '.copy-email-label');
    targets.forEach((el) => {
        el.textContent = I18N[currentLang].btn_copied_email;
    });
    setTimeout(() => {
        targets.forEach((el) => {
            el.textContent = I18N[currentLang].btn_copy_email;
        });
    }, 1800);
};

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
