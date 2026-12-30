/* ==========================================================================
   FERIT ÖZNER — APPSEC WORKBENCH ENGINE
   1. Multi-Version CVSS Calculator (v3.1 default · v4.0, v3.1, v3.0, v2.0)
   2. Google Dorker (Scope, Operators, Extensions, Templates & 1-Click Launch)
   3. Interactive Application Pentest Methodology Map (Phase Focus + Mini-Map)
   100% Client-Side · Zero External Dependencies
   ========================================================================== */

(function () {
    'use strict';

    /* ======================================================================
       1. BILINGUAL DICTIONARY (EN / TR)
       ====================================================================== */
    const WB_I18N = {
        en: {
            tab_cvss: 'CVSS Calculator',
            tab_dork: 'Google Dorker',
            tab_map: 'Methodology Map',
            tab_inv: 'Inventory',
            btn_return: 'Portfolio',

            cvss_heading: 'CVSS Calculator',
            cvss_sub: 'Standardized vulnerability scoring across CVSS v4.0, v3.1, v3.0, and v2.0 with vector breakdown.',
            modal_metrics_title: 'CVSS Metrics',
            btn_close: 'Close',
            chart_gauge_title: 'SEVERITY SCORE',
            chart_radar_title: 'VECTOR PROFILE',
            chart_breakdown_title: 'SCORE BREAKDOWN',
            vector_label: 'VECTOR STRING',
            btn_parse: 'Apply',
            btn_copy_vec: 'Copy Vector',
            btn_copy_md: 'Copy Markdown',
            btn_reset: 'Reset',
            copied: 'Copied ✓',
            parsed_ok: 'Applied ✓',
            parsed_err: 'Invalid vector',

            sec_base: 'Base Metrics',
            sec_threat: 'Threat Metrics (Exploit Maturity)',
            sec_temporal: 'Temporal Metrics',
            sec_env: 'Environmental / Security Requirements',
            optional_tag: 'Optional',
            active_tag: 'Active',

            lbl_overall: 'Effective Score',
            lbl_base: 'Base Score',
            lbl_exploit: 'Exploitability Sub-Index',
            lbl_impact: 'Technical Impact Sub-Index',
            lbl_temporal: 'Threat / Temporal Score',
            lbl_env: 'Environmental Score',

            rad_vec: 'Vector',
            rad_ease: 'Ease',
            rad_auth: 'No-Auth',
            rad_conf: 'Conf.',
            rad_integ: 'Integ.',
            rad_avail: 'Avail.',

            /* Module 2: Google Dorker */
            dork_heading: 'Google Dorker',
            dork_sub: 'Compose targeted Google search queries using scope filters, search operators, and file extensions, then launch directly in a new tab.',
            dsec_target: 'Target & Keywords',
            dlbl_domain: 'Target Domain',
            dlbl_keywords: 'Keywords (comma-separated)',
            dlbl_scope_opts: 'Scope Options',
            dopt_subonly: 'Subdomains Only (*.domain)',
            dopt_nowww: 'Exclude www (-site:www)',
            dopt_exact: 'Exact Match ("...")',
            dopt_http: 'HTTP Only (-inurl:https)',
            dsec_operators: 'Search Operators',
            dop_inurl: 'URL Contains',
            dop_intitle: 'Title Contains',
            dop_intext: 'Page Text Contains',
            dop_exclude: 'Exclude Terms',
            dop_after: 'Published After',
            dop_before: 'Published Before',
            dsec_extra_ops: 'Extended Operators (allin*, cache, related, numrange)',
            dsec_extensions: 'File Extensions',
            btn_clear_ext: 'Clear',
            dlbl_custom_ext: 'Custom Extensions (comma-separated)',
            dork_query_label: 'COMPILED GOOGLE DORK',
            dork_open_btn: 'Search on Google',
            dork_copy_btn: 'Copy Query',
            dork_templates_title: 'QUICK DORK TEMPLATES',
            dork_templates_hint: 'Applies operator & extension filters while preserving your target domain.',
            dork_filters_unit: 'filters',
            dork_empty_warn: 'Enter a domain, keyword, or select a template first',

            /* Module 3: Application Pentest Methodology */
            meth_heading: 'Application Pentest Methodology',
            meth_hint: 'Scroll or pinch to zoom · Drag to pan · Select a phase below to focus the diagram',
            meth_invert_orig: 'Original Colors',
            meth_invert_dark: 'Dark Map',
            meth_fit: 'Fit',
            map_phases_label: 'PHASE:',
            phase_all: 'Overview',
            phase_recon: '1. Scope & Recon',
            phase_inj: '2. XSS, SSTI & SQLi',
            phase_files: '3. LFI, XXE & Upload',
            phase_logic: '4. Smuggling, Cache & Logic',

            /* Module 4: Browser-Cached Inventory & Notes */
            inv_save_label: 'SAVE TO INVENTORY',
            btn_save_inv: 'Save',
            cvss_save_ph: 'Calculation name (e.g. Auth Bypass API)',
            dork_save_ph: 'Query name (e.g. Prod .env Recon)',
            inv_saved_ok: 'Saved to Inventory ✓',
            inv_err_name: 'Enter a name first',
            inv_err_query: 'Build a query first',

            inv_heading: 'Inventory',
            inv_sub: 'Browser-cached CVSS calculations and Google Dork queries with persistent finding notes and risk telemetry.',
            inv_flt_all: 'All',
            inv_drawer_title: 'Saved Inventory',
            inv_search_ph: 'Filter by name, vector, dork, or note...',
            inv_local_badge: 'BROWSER CACHE · LOCAL',
            inv_export_all: 'Export .md',
            inv_clear_all: 'Clear All',
            inv_clear_confirm: 'Confirm Clear?',
            inv_chart_risk: 'SEVERITY PROFILE',
            inv_chart_dist: 'CATEGORY COUNTS',
            inv_breakdown_title: 'INVENTORY TELEMETRY',
            inv_bar_cvss: 'CVSS Calculations',
            inv_bar_dork: 'Google Dork Queries',
            inv_bar_notes: 'Documented (With Notes)',
            inv_note_label: 'ITEM NOTES',
            inv_note_ph: 'Write finding details, affected endpoints, PoC steps, or recon observations...',
            inv_note_empty_ph: 'Save a CVSS calculation or Google Dork query first to keep notes...',
            inv_note_saved: 'Cached locally ✓',
            inv_btn_goto: 'Open in Tool',
            inv_btn_tpl: '+ Finding Template',
            inv_btn_browse: 'Saved Items',
            inv_empty_title: 'Inventory is Empty',
            inv_empty_desc: 'Enter a name and save any CVSS calculation or Google Dork query to track metrics and keep persistent notes in your browser cache.',
            inv_no_match_title: 'No Matching Items',
            inv_no_match_desc: 'Try clearing the search box or switching the category filter.',
            inv_btn_note: 'Note',
            inv_btn_del: 'Delete',
            inv_note_none: 'No note attached',
            inv_click_cvss: 'Click → CVSS',
            inv_click_dork: 'Click → Dorker',
            inv_active_none: 'No item selected — save a CVSS calculation or Google Dork query, or select one from the list.',
            inv_items_unit: 'ITEMS',
            inv_avg_lbl: 'AVG CVSS',
            inv_empty_pill: 'NO DATA',
            inv_max_lbl: 'MAX',

            confirm_cvss_title: 'Go to CVSS Calculation?',
            confirm_dork_title: 'Go to Google Dorker Query?',
            confirm_yes: 'Yes',
            confirm_no: 'No',

            inv_plaintext_short: 'Stored as unencrypted plaintext in local browser storage — do not enter secrets or confidential data.',
            inv_plaintext_banner: 'All inputs, saved items, and notes are stored locally in your browser as unencrypted plaintext (localStorage / Cache) and are never sent to any server. Do not enter passwords, tokens, personal data, or confidential/NDA information.',
            footer_note: 'Client-Side Only · Plaintext Browser Storage — Do Not Enter Sensitive Data'
        },
        tr: {
            tab_cvss: 'CVSS Hesaplayıcı',
            tab_dork: 'Google Dorker',
            tab_map: 'Metodoloji Haritası',
            tab_inv: 'Inventory',
            btn_return: 'Portföy',

            cvss_heading: 'CVSS Hesaplayıcı',
            cvss_sub: 'CVSS v4.0, v3.1, v3.0 ve v2.0 standartlarında vektör kırılımlı teknik zafiyet puanlama aracı.',
            modal_metrics_title: 'CVSS Metrikleri',
            btn_close: 'Kapat',
            chart_gauge_title: 'CİDDİYET SKORU',
            chart_radar_title: 'VEKTÖR PROFİLİ',
            chart_breakdown_title: 'SKOR KIRILIMI',
            vector_label: 'VEKTÖR DİZİSİ',
            btn_parse: 'Uygula',
            btn_copy_vec: 'Vektörü Kopyala',
            btn_copy_md: 'Markdown Kopyala',
            btn_reset: 'Sıfırla',
            copied: 'Kopyalandı ✓',
            parsed_ok: 'Uygulandı ✓',
            parsed_err: 'Geçersiz vektör',

            sec_base: 'Temel (Base) Metrikler',
            sec_threat: 'Tehdit Metrikleri (Exploit Olgunluğu)',
            sec_temporal: 'Zamansal (Temporal) Metrikler',
            sec_env: 'Çevresel / Güvenlik Gereksinimleri',
            optional_tag: 'İsteğe Bağlı',
            active_tag: 'Aktif',

            lbl_overall: 'Etkin (Nihai) Skor',
            lbl_base: 'Temel (Base) Skor',
            lbl_exploit: 'Sömürülebilirlik Alt Endeksi',
            lbl_impact: 'Teknik Etki Alt Endeksi',
            lbl_temporal: 'Tehdit / Zamansal Skor',
            lbl_env: 'Çevresel Skor',

            rad_vec: 'Erişim',
            rad_ease: 'Kolaylık',
            rad_auth: 'Yetkisiz',
            rad_conf: 'Gizlilik',
            rad_integ: 'Bütünlük',
            rad_avail: 'Erişilebilir.',

            /* Module 2: Google Dorker */
            dork_heading: 'Google Dorker',
            dork_sub: 'Hedef kapsamı, gelişmiş arama operatörleri ve dosya uzantılarıyla Google dork sorgunuzu oluşturup tek butonla yeni sekmede açın.',
            dsec_target: 'Hedef & Anahtar Kelimeler',
            dlbl_domain: 'Hedef Domain',
            dlbl_keywords: 'Anahtar Kelimeler (virgülle ayırın)',
            dlbl_scope_opts: 'Kapsam Seçenekleri',
            dopt_subonly: 'Sadece Alt Domainler (*.domain)',
            dopt_nowww: 'www Hariç Tut (-site:www)',
            dopt_exact: 'Tam Eşleşme ("...")',
            dopt_http: 'Sadece HTTP (-inurl:https)',
            dsec_operators: 'Arama Operatörleri',
            dop_inurl: 'URL İçinde Geçen',
            dop_intitle: 'Sayfa Başlığında Geçen',
            dop_intext: 'Sayfa Metninde Geçen',
            dop_exclude: 'Hariç Tutulacak Kelimeler',
            dop_after: 'Şu Tarihten Sonra',
            dop_before: 'Şu Tarihten Önce',
            dsec_extra_ops: 'Ek Operatörler (allin*, cache, related, numrange)',
            dsec_extensions: 'Dosya Uzantıları',
            btn_clear_ext: 'Temizle',
            dlbl_custom_ext: 'Özel Uzantı Ekle (virgülle ayırın)',
            dork_query_label: 'OLUŞTURULAN DORK SORGUSU',
            dork_open_btn: "Google'da Ara",
            dork_copy_btn: 'Sorguyu Kopyala',
            dork_templates_title: 'HAZIR DORK ŞABLONLARI',
            dork_templates_hint: 'Girilen hedef domaini koruyarak ilgili operatör ve uzantı filtrelerini uygular.',
            dork_filters_unit: 'filtre',
            dork_empty_warn: 'Önce bir domain, kelime girin veya şablon seçin',

            /* Module 3: Application Pentest Methodology */
            meth_heading: 'Uygulama Sızma Testi Metodolojisi',
            meth_hint: 'Yakınlaştırmak için kaydırın veya iki parmak kullanın · Faz seçerek ilgili dala odaklanın',
            meth_invert_orig: 'Orijinal Renkler',
            meth_invert_dark: 'Koyu Harita',
            meth_fit: 'Sığdır',
            map_phases_label: 'FAZ:',
            phase_all: 'Genel Görünüm',
            phase_recon: '1. Kapsam & Keşif',
            phase_inj: '2. XSS, SSTI & SQLi',
            phase_files: '3. LFI, XXE & Dosya Yükleme',
            phase_logic: '4. Smuggling, Cache & İş Mantığı',

            /* Module 4: Browser-Cached Inventory & Notes */
            inv_save_label: "INVENTORY'E KAYDET",
            btn_save_inv: 'Kaydet',
            cvss_save_ph: 'Hesaplama adı girin (ör. API Yetki Atlama)',
            dork_save_ph: 'Sorgu adı girin (ör. Prod .env Keşfi)',
            inv_saved_ok: "Inventory'e kaydedildi ✓",
            inv_err_name: 'Lütfen bir isim girin',
            inv_err_query: 'Önce bir sorgu oluşturun',

            inv_heading: 'Inventory',
            inv_sub: 'Tarayıcı önbelleğinde saklanan CVSS hesaplamaları, Google Dork sorguları, kalıcı bulgu notları ve risk istatistikleri.',
            inv_flt_all: 'Tümü',
            inv_drawer_title: 'Kayıtlı Envanter',
            inv_search_ph: 'İsim, vektör, dork veya nota göre filtrele...',
            inv_local_badge: 'TARAYICI ÖNBELLEĞİ · YEREL',
            inv_export_all: 'Dışa Aktar (.md)',
            inv_clear_all: 'Tümünü Sil',
            inv_clear_confirm: 'Onayla (Sil)?',
            inv_chart_risk: 'KRİTİKLİK PROFİLİ',
            inv_chart_dist: 'KATEGORİ DAĞILIMI',
            inv_breakdown_title: 'ENVANTER İSTATİSTİKLERİ',
            inv_bar_cvss: 'CVSS Hesaplamaları',
            inv_bar_dork: 'Google Dork Sorguları',
            inv_bar_notes: 'Not Eklenmiş Kayıtlar',
            inv_note_label: 'KAYIT NOTLARI',
            inv_note_ph: 'Bulgu detayları, etkilenen endpointler, PoC adımları veya keşif notlarını buraya yazın...',
            inv_note_empty_ph: 'Not tutmak için önce bir CVSS hesabı veya Google Dork sorgusu kaydedin...',
            inv_note_saved: 'Önbelleğe kaydedildi ✓',
            inv_btn_goto: 'Araçta Aç',
            inv_btn_tpl: '+ Bulgu Şablonu',
            inv_btn_browse: 'Kayıtlar',
            inv_empty_title: 'Henüz Kayıt Yok',
            inv_empty_desc: 'Metrikleri takip etmek ve tarayıcı önbelleğinde kalıcı not tutmak için bir CVSS hesabını veya Google Dork sorgusunu isimlendirerek kaydedin.',
            inv_no_match_title: 'Eşleşen Kayıt Bulunamadı',
            inv_no_match_desc: 'Arama filtresini temizlemeyi veya kategori sekmesini değiştirmeyi deneyin.',
            inv_btn_note: 'Not',
            inv_btn_del: 'Sil',
            inv_note_none: 'Henüz not eklenmedi',
            inv_click_cvss: 'Tıkla → CVSS',
            inv_click_dork: 'Tıkla → Dorker',
            inv_active_none: 'Seçili kayıt yok — bir CVSS hesabı veya Google Dork sorgusu kaydedin ya da listeden seçin.',
            inv_items_unit: 'KAYIT',
            inv_avg_lbl: 'ORT. CVSS',
            inv_empty_pill: 'VERİ YOK',
            inv_max_lbl: 'MAKS',

            confirm_cvss_title: 'CVSS Hesabına Gidilsin mi?',
            confirm_dork_title: 'Google Dorker Sorgusuna Gidilsin mi?',
            confirm_yes: 'Evet',
            confirm_no: 'Hayır',

            inv_plaintext_short: 'Veriler tarayıcınızda şifrelenmeden düz metin (plaintext) olarak tutulur — parola, anahtar veya kritik/gizli veri girmeyin.',
            inv_plaintext_banner: 'Girilen tüm kayıtlar ve notlar hiçbir sunucuya gönderilmez; ancak tarayıcınızda (localStorage / Cache) şifrelenmeden düz metin (plaintext) olarak saklanır. Parola, token, kişisel veri veya gizlilik (NDA) kapsamındaki kritik bilgileri girmeyin.',
            footer_note: 'İstemci Taraflı · Tarayıcıda Düz Metin (Plaintext) Saklanır — Kritik Veri Girmeyin'
        }
    };

    let currentLang = localStorage.getItem('fo_lang') || 'en';
    if (!WB_I18N[currentLang]) currentLang = 'en';
    let currentTheme = localStorage.getItem('fo_theme') === 'light' ? 'light' : 'dark';
    let activeModule = 'cvss';

    /* ======================================================================
       2. ALL-VERSION CVSS SCHEMAS (LEFT-TO-RIGHT LOW->HIGH ORDER, ALL HIGH DEFAULTS)
       ====================================================================== */

    const CVSS_SCHEMAS = {
        '4.0': {
            defaults: {
                AV: 'N', AC: 'L', AT: 'N', PR: 'N', UI: 'N',
                VC: 'H', VI: 'H', VA: 'H', SC: 'H', SI: 'H', SA: 'H',
                E: 'X', CR: 'X', IR: 'X', AR: 'X'
            },
            sections: [
                {
                    id: 'base',
                    titleKey: 'sec_base',
                    collapsible: false,
                    metrics: [
                        { key: 'AV', name: { en: 'Attack Vector', tr: 'Saldırı Vektörü' }, opts: [['P', 'Physical', 'Fiziksel'], ['L', 'Local', 'Yerel'], ['A', 'Adjacent', 'Komşu Ağ'], ['N', 'Network', 'Ağ']] },
                        { key: 'AC', name: { en: 'Attack Complexity', tr: 'Saldırı Karmaşıklığı' }, opts: [['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] },
                        { key: 'AT', name: { en: 'Attack Requirements', tr: 'Saldırı Önkoşulları' }, opts: [['N', 'None', 'Yok'], ['P', 'Present', 'Var']] },
                        { key: 'PR', name: { en: 'Privileges Required', tr: 'Gerekli Yetki' }, opts: [['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] },
                        { key: 'UI', name: { en: 'User Interaction', tr: 'Kullanıcı Etkileşimi' }, spanFull: true, opts: [['N', 'None', 'Yok'], ['P', 'Passive', 'Pasif'], ['A', 'Active', 'Aktif']] },
                        { key: 'VC', name: { en: 'Vuln. System Confidentiality', tr: 'Hedef Sistem Gizlilik' }, opts: [['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] },
                        { key: 'VI', name: { en: 'Vuln. System Integrity', tr: 'Hedef Sistem Bütünlük' }, opts: [['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] },
                        { key: 'VA', name: { en: 'Vuln. System Availability', tr: 'Hedef Sistem Erişilebilirlik' }, opts: [['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] },
                        { key: 'SC', name: { en: 'Subsequent Confidentiality', tr: 'Alt Sistem Gizlilik' }, opts: [['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] },
                        { key: 'SI', name: { en: 'Subsequent Integrity', tr: 'Alt Sistem Bütünlük' }, opts: [['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] },
                        { key: 'SA', name: { en: 'Subsequent Availability', tr: 'Alt Sistem Erişilebilirlik' }, opts: [['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] }
                    ]
                },
                {
                    id: 'threat',
                    titleKey: 'sec_threat',
                    collapsible: true,
                    metrics: [
                        { key: 'E', spanFull: true, name: { en: 'Exploit Maturity', tr: 'Exploit Olgunluğu' }, opts: [['X', 'Not Defined', 'Tanımsız'], ['U', 'Unreported', 'Raporlanmamış'], ['P', 'PoC', 'PoC Mevcut'], ['A', 'Attacked', 'Aktif Saldırı']] }
                    ]
                },
                {
                    id: 'env',
                    titleKey: 'sec_env',
                    collapsible: true,
                    metrics: [
                        { key: 'CR', name: { en: 'Confidentiality Req.', tr: 'Gizlilik Gereksinimi' }, opts: [['X', 'Not Defined', 'Tanımsız'], ['L', 'Low', 'Düşük'], ['M', 'Medium', 'Orta'], ['H', 'High', 'Yüksek']] },
                        { key: 'IR', name: { en: 'Integrity Req.', tr: 'Bütünlük Gereksinimi' }, opts: [['X', 'Not Defined', 'Tanımsız'], ['L', 'Low', 'Düşük'], ['M', 'Medium', 'Orta'], ['H', 'High', 'Yüksek']] },
                        { key: 'AR', spanFull: true, name: { en: 'Availability Req.', tr: 'Erişilebilirlik Gereksinimi' }, opts: [['X', 'Not Defined', 'Tanımsız'], ['L', 'Low', 'Düşük'], ['M', 'Medium', 'Orta'], ['H', 'High', 'Yüksek']] }
                    ]
                }
            ]
        },
        '3.1': buildV3Schema(),
        '3.0': buildV3Schema(),
        '2.0': {
            defaults: {
                AV: 'N', AC: 'L', Au: 'N', C: 'C', I: 'C', A: 'C',
                E: 'ND', RL: 'ND', RC: 'ND',
                CDP: 'ND', TD: 'ND', CR: 'ND', IR: 'ND', AR: 'ND'
            },
            sections: [
                {
                    id: 'base',
                    titleKey: 'sec_base',
                    collapsible: false,
                    metrics: [
                        { key: 'AV', name: { en: 'Access Vector', tr: 'Erişim Vektörü' }, opts: [['L', 'Local', 'Yerel'], ['A', 'Adjacent', 'Komşu Ağ'], ['N', 'Network', 'Ağ']] },
                        { key: 'AC', name: { en: 'Access Complexity', tr: 'Erişim Karmaşıklığı' }, opts: [['L', 'Low', 'Düşük'], ['M', 'Medium', 'Orta'], ['H', 'High', 'Yüksek']] },
                        { key: 'Au', spanFull: true, name: { en: 'Authentication', tr: 'Kimlik Doğrulama' }, opts: [['N', 'None', 'Yok'], ['S', 'Single', 'Tekil'], ['M', 'Multiple', 'Çoklu']] },
                        { key: 'C', name: { en: 'Confidentiality Impact', tr: 'Gizlilik Etkisi' }, opts: [['N', 'None', 'Yok'], ['P', 'Partial', 'Kısmi'], ['C', 'Complete', 'Tam']] },
                        { key: 'I', name: { en: 'Integrity Impact', tr: 'Bütünlük Etkisi' }, opts: [['N', 'None', 'Yok'], ['P', 'Partial', 'Kısmi'], ['C', 'Complete', 'Tam']] },
                        { key: 'A', spanFull: true, name: { en: 'Availability Impact', tr: 'Erişilebilirlik Etkisi' }, opts: [['N', 'None', 'Yok'], ['P', 'Partial', 'Kısmi'], ['C', 'Complete', 'Tam']] }
                    ]
                },
                {
                    id: 'temporal',
                    titleKey: 'sec_temporal',
                    collapsible: true,
                    metrics: [
                        { key: 'E', spanFull: true, name: { en: 'Exploitability', tr: 'Sömürülebilirlik' }, opts: [['ND', 'Not Defined', 'Tanımsız'], ['U', 'Unproven', 'Kanıtsız'], ['POC', 'Proof-of-Concept', 'PoC'], ['F', 'Functional', 'İşlevsel'], ['H', 'High', 'Yüksek']] },
                        { key: 'RL', spanFull: true, name: { en: 'Remediation Level', tr: 'Çözüm Seviyesi' }, opts: [['ND', 'Not Defined', 'Tanımsız'], ['OF', 'Official Fix', 'Resmi Yama'], ['TF', 'Temp Fix', 'Geçici'], ['W', 'Workaround', 'Geçici Çözüm'], ['U', 'Unavailable', 'Yok']] },
                        { key: 'RC', spanFull: true, name: { en: 'Report Confidence', tr: 'Rapor Güveni' }, opts: [['ND', 'Not Defined', 'Tanımsız'], ['UC', 'Unconfirmed', 'Doğrulanmamış'], ['UR', 'Uncorroborated', 'Desteksiz'], ['C', 'Confirmed', 'Doğrulanmış']] }
                    ]
                },
                {
                    id: 'env',
                    titleKey: 'sec_env',
                    collapsible: true,
                    metrics: [
                        { key: 'CR', name: { en: 'Confidentiality Req.', tr: 'Gizlilik Gerek.' }, opts: [['ND', 'Not Defined', 'Tanımsız'], ['L', 'Low', 'Düşük'], ['M', 'Medium', 'Orta'], ['H', 'High', 'Yüksek']] },
                        { key: 'IR', name: { en: 'Integrity Req.', tr: 'Bütünlük Gerek.' }, opts: [['ND', 'Not Defined', 'Tanımsız'], ['L', 'Low', 'Düşük'], ['M', 'Medium', 'Orta'], ['H', 'High', 'Yüksek']] },
                        { key: 'AR', name: { en: 'Availability Req.', tr: 'Erişilebilirlik Gerek.' }, opts: [['ND', 'Not Defined', 'Tanımsız'], ['L', 'Low', 'Düşük'], ['M', 'Medium', 'Orta'], ['H', 'High', 'Yüksek']] },
                        { key: 'TD', name: { en: 'Target Distribution', tr: 'Hedef Dağılımı' }, opts: [['ND', 'Not Defined', 'Tanımsız'], ['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['M', 'Medium', 'Orta'], ['H', 'High', 'Yüksek']] },
                        { key: 'CDP', spanFull: true, name: { en: 'Collateral Damage Potential', tr: 'İkincil Hasar Potansiyeli' }, opts: [['ND', 'Not Defined', 'Tanımsız'], ['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['LM', 'Low-Med', 'Düşük-Orta'], ['MH', 'Med-High', 'Orta-Yüksek'], ['H', 'High', 'Yüksek']] }
                    ]
                }
            ]
        }
    };

    function buildV3Schema() {
        return {
            defaults: {
                AV: 'N', AC: 'L', PR: 'N', UI: 'N', S: 'U', C: 'H', I: 'H', A: 'H',
                E: 'X', RL: 'X', RC: 'X',
                CR: 'X', IR: 'X', AR: 'X'
            },
            sections: [
                {
                    id: 'base',
                    titleKey: 'sec_base',
                    collapsible: false,
                    metrics: [
                        { key: 'AV', name: { en: 'Attack Vector', tr: 'Saldırı Vektörü' }, opts: [['P', 'Physical', 'Fiziksel'], ['L', 'Local', 'Yerel'], ['A', 'Adjacent', 'Komşu Ağ'], ['N', 'Network', 'Ağ']] },
                        { key: 'AC', name: { en: 'Attack Complexity', tr: 'Saldırı Karmaşıklığı' }, opts: [['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] },
                        { key: 'PR', name: { en: 'Privileges Required', tr: 'Gerekli Yetki' }, opts: [['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] },
                        { key: 'UI', name: { en: 'User Interaction', tr: 'Kullanıcı Etkileşimi' }, opts: [['N', 'None', 'Yok'], ['R', 'Required', 'Gerekli']] },
                        { key: 'S', spanFull: true, name: { en: 'Scope', tr: 'Kapsam (Scope)' }, opts: [['U', 'Unchanged', 'Değişmez'], ['C', 'Changed', 'Değişir']] },
                        { key: 'C', name: { en: 'Confidentiality', tr: 'Gizlilik' }, opts: [['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] },
                        { key: 'I', name: { en: 'Integrity', tr: 'Bütünlük' }, opts: [['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] },
                        { key: 'A', spanFull: true, name: { en: 'Availability', tr: 'Erişilebilirlik' }, opts: [['N', 'None', 'Yok'], ['L', 'Low', 'Düşük'], ['H', 'High', 'Yüksek']] }
                    ]
                },
                {
                    id: 'temporal',
                    titleKey: 'sec_temporal',
                    collapsible: true,
                    metrics: [
                        { key: 'E', spanFull: true, name: { en: 'Exploit Code Maturity', tr: 'Exploit Kod Olgunluğu' }, opts: [['X', 'Not Defined', 'Tanımsız'], ['U', 'Unproven', 'Kanıtsız'], ['P', 'PoC', 'PoC'], ['F', 'Functional', 'İşlevsel'], ['H', 'High', 'Yüksek']] },
                        { key: 'RL', spanFull: true, name: { en: 'Remediation Level', tr: 'Çözüm Seviyesi' }, opts: [['X', 'Not Defined', 'Tanımsız'], ['O', 'Official Fix', 'Resmi Yama'], ['T', 'Temp Fix', 'Geçici'], ['W', 'Workaround', 'Geçici Çözüm'], ['U', 'Unavailable', 'Yok']] },
                        { key: 'RC', spanFull: true, name: { en: 'Report Confidence', tr: 'Rapor Güveni' }, opts: [['X', 'Not Defined', 'Tanımsız'], ['U', 'Unknown', 'Bilinmiyor'], ['R', 'Reasonable', 'Makul'], ['C', 'Confirmed', 'Doğrulanmış']] }
                    ]
                },
                {
                    id: 'env',
                    titleKey: 'sec_env',
                    collapsible: true,
                    metrics: [
                        { key: 'CR', name: { en: 'Confidentiality Req.', tr: 'Gizlilik Gereksinimi' }, opts: [['X', 'Not Defined', 'Tanımsız'], ['L', 'Low', 'Düşük'], ['M', 'Medium', 'Orta'], ['H', 'High', 'Yüksek']] },
                        { key: 'IR', name: { en: 'Integrity Req.', tr: 'Bütünlük Gereksinimi' }, opts: [['X', 'Not Defined', 'Tanımsız'], ['L', 'Low', 'Düşük'], ['M', 'Medium', 'Orta'], ['H', 'High', 'Yüksek']] },
                        { key: 'AR', spanFull: true, name: { en: 'Availability Req.', tr: 'Erişilebilirlik Gereksinimi' }, opts: [['X', 'Not Defined', 'Tanımsız'], ['L', 'Low', 'Düşük'], ['M', 'Medium', 'Orta'], ['H', 'High', 'Yüksek']] }
                    ]
                }
            ]
        };
    }

    /* ----------------------------------------------------------------------
       OFFICIAL FIRST CVSS v4.0 LOOKUP TABLE & INTERPOLATION ENGINE
       ---------------------------------------------------------------------- */
    const CVSS40_LOOKUP = {
        '000000': 10.0, '000001': 9.9, '000010': 9.8, '000011': 9.5, '000020': 9.5, '000021': 9.2,
        '000100': 10.0, '000101': 9.6, '000110': 9.3, '000111': 8.7, '000120': 9.1, '000121': 8.1,
        '000200': 9.3, '000201': 9.0, '000210': 8.9, '000211': 8.0, '000220': 8.1, '000221': 6.8,
        '001000': 9.8, '001001': 9.5, '001010': 9.5, '001011': 9.2, '001020': 9.0, '001021': 8.4,
        '001100': 9.3, '001101': 9.2, '001110': 8.9, '001111': 8.1, '001120': 8.1, '001121': 6.5,
        '001200': 8.8, '001201': 8.0, '001210': 7.8, '001211': 7.0, '001220': 6.9, '001221': 4.8,
        '002001': 9.2, '002011': 8.2, '002021': 7.2, '002101': 7.9, '002111': 6.9, '002121': 5.0,
        '002201': 6.9, '002211': 5.5, '002221': 2.7,
        '010000': 9.9, '010001': 9.7, '010010': 9.5, '010011': 9.2, '010020': 9.2, '010021': 8.5,
        '010100': 9.5, '010101': 9.1, '010110': 9.0, '010111': 8.3, '010120': 8.4, '010121': 7.1,
        '010200': 9.2, '010201': 8.1, '010210': 8.2, '010211': 7.1, '010220': 7.2, '010221': 5.3,
        '011000': 9.5, '011001': 9.3, '011010': 9.2, '011011': 8.5, '011020': 8.5, '011021': 7.3,
        '011100': 9.2, '011101': 8.2, '011110': 8.0, '011111': 7.2, '011120': 7.0, '011121': 5.9,
        '011200': 8.4, '011201': 7.0, '011210': 7.1, '011211': 5.2, '011220': 5.0, '011221': 3.0,
        '012001': 8.6, '012011': 7.5, '012021': 5.2, '012101': 7.1, '012111': 5.2, '012121': 2.9,
        '012201': 6.3, '012211': 2.9, '012221': 1.7,
        '100000': 9.8, '100001': 9.5, '100010': 9.4, '100011': 8.7, '100020': 9.1, '100021': 8.1,
        '100100': 9.4, '100101': 8.9, '100110': 8.6, '100111': 7.4, '100120': 7.7, '100121': 6.4,
        '100200': 8.7, '100201': 7.5, '100210': 7.4, '100211': 6.3, '100220': 6.3, '100221': 4.9,
        '101000': 9.4, '101001': 8.9, '101010': 8.8, '101011': 7.7, '101020': 7.6, '101021': 6.7,
        '101100': 8.6, '101101': 7.6, '101110': 7.4, '101111': 5.8, '101120': 5.9, '101121': 5.0,
        '101200': 7.2, '101201': 5.7, '101210': 5.7, '101211': 5.2, '101220': 5.2, '101221': 2.5,
        '102001': 8.3, '102011': 7.0, '102021': 5.4, '102101': 6.5, '102111': 5.8, '102121': 2.6,
        '102201': 5.3, '102211': 2.1, '102221': 1.3,
        '110000': 9.5, '110001': 9.0, '110010': 8.8, '110011': 7.6, '110020': 7.6, '110021': 7.0,
        '110100': 9.0, '110101': 7.7, '110110': 7.5, '110111': 6.2, '110120': 6.1, '110121': 5.3,
        '110200': 7.7, '110201': 6.6, '110210': 6.8, '110211': 5.9, '110220': 5.2, '110221': 3.0,
        '111000': 8.9, '111001': 7.8, '111010': 7.6, '111011': 6.7, '111020': 6.2, '111021': 5.8,
        '111100': 7.4, '111101': 5.9, '111110': 5.7, '111111': 5.7, '111120': 4.7, '111121': 2.3,
        '111200': 6.1, '111201': 5.2, '111210': 5.7, '111211': 2.9, '111220': 2.4, '111221': 1.6,
        '112001': 7.1, '112011': 5.9, '112021': 3.0, '112101': 5.8, '112111': 2.6, '112121': 1.5,
        '112201': 2.3, '112211': 1.3, '112221': 0.6,
        '200000': 9.3, '200001': 8.7, '200010': 8.6, '200011': 7.2, '200020': 7.5, '200021': 5.8,
        '200100': 8.6, '200101': 7.4, '200110': 7.4, '200111': 6.1, '200120': 5.6, '200121': 3.4,
        '200200': 7.0, '200201': 5.4, '200210': 5.2, '200211': 4.0, '200220': 4.0, '200221': 2.2,
        '201000': 8.5, '201001': 7.5, '201010': 7.4, '201011': 5.5, '201020': 6.2, '201021': 5.1,
        '201100': 7.2, '201101': 5.7, '201110': 5.5, '201111': 4.1, '201120': 4.6, '201121': 1.9,
        '201200': 5.3, '201201': 3.6, '201210': 3.4, '201211': 1.9, '201220': 1.9, '201221': 0.8,
        '202001': 6.4, '202011': 5.1, '202021': 2.0, '202101': 4.7, '202111': 2.1, '202121': 1.1,
        '202201': 2.4, '202211': 0.9, '202221': 0.4,
        '210000': 8.8, '210001': 7.5, '210010': 7.3, '210011': 5.3, '210020': 6.0, '210021': 5.0,
        '210100': 7.3, '210101': 5.5, '210110': 5.9, '210111': 4.0, '210120': 4.1, '210121': 2.0,
        '210200': 5.4, '210201': 4.3, '210210': 4.5, '210211': 2.2, '210220': 2.0, '210221': 1.1,
        '211000': 7.5, '211001': 5.5, '211010': 5.8, '211011': 4.5, '211020': 4.0, '211021': 2.1,
        '211100': 6.1, '211101': 5.1, '211110': 4.8, '211111': 1.8, '211120': 2.0, '211121': 0.9,
        '211200': 4.6, '211201': 1.8, '211210': 1.7, '211211': 0.7, '211220': 0.8, '211221': 0.2,
        '212001': 5.3, '212011': 2.4, '212021': 1.4, '212101': 2.4, '212111': 1.2, '212121': 0.5,
        '212201': 1.0, '212211': 0.3, '212221': 0.1
    };

    const V4_MAX_SEVERITY = {
        eq1: { 0: 1, 1: 4, 2: 5 },
        eq2: { 0: 1, 1: 2 },
        eq3eq6: {
            0: { 0: 7, 1: 6 },
            1: { 0: 8, 1: 8 },
            2: { 1: 10 }
        },
        eq4: { 0: 6, 1: 5, 2: 4 },
        eq5: { 0: 1, 1: 1, 2: 1 }
    };

    function computeCvss40Single(m) {
        if (m.VC === 'N' && m.VI === 'N' && m.VA === 'N' && m.SC === 'N' && m.SI === 'N' && m.SA === 'N') {
            return 0.0;
        }
        const E = m.E === 'X' ? 'A' : m.E;
        const CR = m.CR === 'X' ? 'H' : m.CR;
        const IR = m.IR === 'X' ? 'H' : m.IR;
        const AR = m.AR === 'X' ? 'H' : m.AR;

        let eq1 = 2;
        if (m.AV === 'N' && m.PR === 'N' && m.UI === 'N') eq1 = 0;
        else if ((m.AV === 'N' || m.PR === 'N' || m.UI === 'N') && m.AV !== 'P') eq1 = 1;

        const eq2 = (m.AC === 'L' && m.AT === 'N') ? 0 : 1;

        let eq3 = 2;
        if (m.VC === 'H' && m.VI === 'H') eq3 = 0;
        else if (m.VC === 'H' || m.VI === 'H' || m.VA === 'H') eq3 = 1;

        const eq4 = (m.SC === 'H' || m.SI === 'H' || m.SA === 'H') ? 1 : 2;
        const eq5 = E === 'A' ? 0 : (E === 'P' ? 1 : 2);
        const eq6 = ((CR === 'H' && m.VC === 'H') || (IR === 'H' && m.VI === 'H') || (AR === 'H' && m.VA === 'H')) ? 0 : 1;

        const mv = `${eq1}${eq2}${eq3}${eq4}${eq5}${eq6}`;
        const baseVal = CVSS40_LOOKUP[mv];
        if (typeof baseVal !== 'number') return 0.0;

        const nextEq1 = CVSS40_LOOKUP[`${eq1 + 1}${eq2}${eq3}${eq4}${eq5}${eq6}`];
        const nextEq2 = CVSS40_LOOKUP[`${eq1}${eq2 + 1}${eq3}${eq4}${eq5}${eq6}`];
        const nextEq4 = CVSS40_LOOKUP[`${eq1}${eq2}${eq3}${eq4 + 1}${eq5}${eq6}`];
        const nextEq5 = CVSS40_LOOKUP[`${eq1}${eq2}${eq3}${eq4}${eq5 + 1}${eq6}`];

        let nextEq36;
        if (eq3 === 1 && eq6 === 1) nextEq36 = CVSS40_LOOKUP[`${eq1}${eq2}${eq3 + 1}${eq4}${eq5}${eq6}`];
        else if (eq3 === 0 && eq6 === 1) nextEq36 = CVSS40_LOOKUP[`${eq1}${eq2}${eq3 + 1}${eq4}${eq5}${eq6}`];
        else if (eq3 === 1 && eq6 === 0) nextEq36 = Math.max(
            CVSS40_LOOKUP[`${eq1}${eq2}${eq3}${eq4}${eq5}${eq6 + 1}`] ?? -1,
            CVSS40_LOOKUP[`${eq1}${eq2}${eq3 + 1}${eq4}${eq5}${eq6}`] ?? -1
        );
        else if (eq3 === 0 && eq6 === 0) nextEq36 = Math.max(
            CVSS40_LOOKUP[`${eq1}${eq2}${eq3}${eq4}${eq5}${eq6 + 1}`] ?? -1,
            CVSS40_LOOKUP[`${eq1}${eq2}${eq3 + 1}${eq4}${eq5}${eq6}`] ?? -1
        );
        else nextEq36 = CVSS40_LOOKUP[`${eq1}${eq2}${eq3 + 1}${eq4}${eq5}${eq6 + 1}`];

        const ordAV = { N: 0, A: 1, L: 2, P: 3 }[m.AV];
        const ordPR = { N: 0, L: 1, H: 2 }[m.PR];
        const ordUI = { N: 0, P: 1, A: 2 }[m.UI];
        const ordAC = { L: 0, H: 1 }[m.AC];
        const ordAT = { N: 0, P: 1 }[m.AT];
        const ordVC = { H: 0, L: 1, N: 2 }[m.VC];
        const ordVI = { H: 0, L: 1, N: 2 }[m.VI];
        const ordVA = { H: 0, L: 1, N: 2 }[m.VA];
        const ordSC = { H: 0, L: 1, N: 2 }[m.SC];
        const ordSI = { H: 0, L: 1, N: 2 }[m.SI];
        const ordSA = { H: 0, L: 1, N: 2 }[m.SA];
        const ordCR = { H: 0, M: 1, L: 2 }[CR];
        const ordIR = { H: 0, M: 1, L: 2 }[IR];
        const ordAR = { H: 0, M: 1, L: 2 }[AR];

        let dist1 = 0;
        if (eq1 === 1) dist1 = Math.max(0, (ordAV + ordPR + ordUI) - 1);
        else if (eq1 === 2) dist1 = Math.max(0, (ordAV + ordPR + ordUI) - 3);

        const dist2 = eq2 === 1 ? Math.max(0, (ordAC + ordAT) - 1) : 0;

        let dist36 = 0;
        if (eq3 === 0 && eq6 === 0) dist36 = ordVA + ordCR + ordIR + ordAR;
        else if (eq3 === 0 && eq6 === 1) dist36 = ordVA + Math.max(0, ordCR - 1) + Math.max(0, ordIR - 1);
        else if (eq3 === 1 && eq6 === 0) dist36 = Math.max(0, (ordVC + ordVI + ordVA) - 1) + Math.max(0, (ordCR + ordIR + ordAR) - 1);
        else if (eq3 === 1 && eq6 === 1) dist36 = Math.max(0, (ordVC + ordVI + ordVA) - 1) + Math.max(0, (ordCR + ordIR + ordAR) - 2);
        else dist36 = Math.max(0, (ordVC + ordVI + ordVA) - 3) + (ordCR + ordIR + ordAR);

        const dist4 = eq4 === 1 ? Math.max(0, (ordSC + ordSI + ordSA) - 1) : Math.max(0, (ordSC + ordSI + ordSA) - 3);

        const step = 0.1;
        const avail1 = typeof nextEq1 === 'number' ? baseVal - nextEq1 : NaN;
        const avail2 = typeof nextEq2 === 'number' ? baseVal - nextEq2 : NaN;
        const avail36 = (typeof nextEq36 === 'number' && nextEq36 >= 0) ? baseVal - nextEq36 : NaN;
        const avail4 = typeof nextEq4 === 'number' ? baseVal - nextEq4 : NaN;
        const avail5 = typeof nextEq5 === 'number' ? baseVal - nextEq5 : NaN;

        let nExisting = 0;
        let sumNorm = 0;

        if (!Number.isNaN(avail1) && avail1 >= 0) {
            nExisting++;
            sumNorm += avail1 * Math.min(0.85, (dist1 * step) / (V4_MAX_SEVERITY.eq1[eq1] * step));
        }
        if (!Number.isNaN(avail2) && avail2 >= 0) {
            nExisting++;
            sumNorm += avail2 * Math.min(0.85, (dist2 * step) / (V4_MAX_SEVERITY.eq2[eq2] * step));
        }
        if (!Number.isNaN(avail36) && avail36 >= 0) {
            nExisting++;
            const maxS = (V4_MAX_SEVERITY.eq3eq6[eq3][eq6] || 8) * step;
            sumNorm += avail36 * Math.min(0.85, (dist36 * step) / maxS);
        }
        if (!Number.isNaN(avail4) && avail4 >= 0) {
            nExisting++;
            sumNorm += avail4 * Math.min(0.85, (dist4 * step) / (V4_MAX_SEVERITY.eq4[eq4] * step));
        }
        if (!Number.isNaN(avail5) && avail5 >= 0) {
            nExisting++;
        }

        const meanDist = nExisting > 0 ? sumNorm / nExisting : 0;
        return Math.max(0, Math.min(10, Math.round((baseVal - meanDist) * 10) / 10));
    }

    function evaluateCvss40(m) {
        const baseScore = computeCvss40Single({ ...m, E: 'X', CR: 'X', IR: 'X', AR: 'X' });
        const btScore = computeCvss40Single({ ...m, CR: 'X', IR: 'X', AR: 'X' });
        const fullScore = computeCvss40Single(m);

        const hasThreat = m.E !== 'X';
        const hasEnv = m.CR !== 'X' || m.IR !== 'X' || m.AR !== 'X';
        let modeTag = 'CVSS-B';
        if (hasThreat && hasEnv) modeTag = 'CVSS-BTE';
        else if (hasThreat) modeTag = 'CVSS-BT';
        else if (hasEnv) modeTag = 'CVSS-BE';

        const avW = { N: 1, A: 0.72, L: 0.48, P: 0.2 }[m.AV];
        const easeW = ((m.AC === 'L' ? 1 : 0.45) + (m.AT === 'N' ? 1 : 0.45)) / 2;
        const authW = ((m.PR === 'N' ? 1 : (m.PR === 'L' ? 0.62 : 0.28)) + (m.UI === 'N' ? 1 : (m.UI === 'P' ? 0.65 : 0.35))) / 2;
        const cW = Math.max({ H: 1, L: 0.45, N: 0.06 }[m.VC], { H: 0.92, L: 0.4, N: 0.06 }[m.SC]);
        const iW = Math.max({ H: 1, L: 0.45, N: 0.06 }[m.VI], { H: 0.92, L: 0.4, N: 0.06 }[m.SI]);
        const aW = Math.max({ H: 1, L: 0.45, N: 0.06 }[m.VA], { H: 0.92, L: 0.4, N: 0.06 }[m.SA]);

        const exploitNorm = Math.round(((avW + easeW + authW) / 3) * 100) / 10;
        const impactNorm = (m.VC === 'N' && m.VI === 'N' && m.VA === 'N' && m.SC === 'N' && m.SI === 'N' && m.SA === 'N')
            ? 0
            : Math.round(((cW + iW + aW) / 3) * 100) / 10;

        return {
            overall: fullScore,
            base: baseScore,
            temporal: btScore,
            env: fullScore,
            exploitNorm,
            impactNorm,
            modeTag,
            radar: [avW, easeW, authW, cW, iW, aW]
        };
    }

    /* ----------------------------------------------------------------------
       OFFICIAL FIRST CVSS v3.1 & v3.0 EQUATION ENGINE
       ---------------------------------------------------------------------- */
    function roundUpV31(val) {
        const intInput = Math.round(val * 100000);
        if (intInput % 10000 === 0) return intInput / 100000.0;
        return (Math.floor(intInput / 10000) + 1) / 10.0;
    }

    function roundUpV30(val) {
        return Math.ceil(val * 10) / 10;
    }

    function evaluateCvss3x(m, is31) {
        const roundUp = is31 ? roundUpV31 : roundUpV30;
        const expPower = is31 ? 13 : 15;

        const AV = { N: 0.85, A: 0.62, L: 0.55, P: 0.20 }[m.AV];
        const AC = { L: 0.77, H: 0.44 }[m.AC];
        const PR = m.S === 'C'
            ? { N: 0.85, L: 0.68, H: 0.50 }[m.PR]
            : { N: 0.85, L: 0.62, H: 0.27 }[m.PR];
        const UI = { N: 0.85, R: 0.62 }[m.UI];
        const C = { H: 0.56, L: 0.22, N: 0 }[m.C];
        const I = { H: 0.56, L: 0.22, N: 0 }[m.I];
        const A = { H: 0.56, L: 0.22, N: 0 }[m.A];

        const exploitability = 8.22 * AV * AC * PR * UI;
        const iscBase = 1 - ((1 - C) * (1 - I) * (1 - A));
        let impact = 0;
        if (m.S === 'U') {
            impact = 6.42 * iscBase;
        } else {
            impact = 7.52 * (iscBase - 0.029) - 3.25 * Math.pow(iscBase - 0.02, expPower);
        }

        let baseScore = 0;
        if (impact > 0) {
            const raw = m.S === 'U' ? (impact + exploitability) : (1.08 * (impact + exploitability));
            baseScore = roundUp(Math.min(raw, 10));
        }

        const E = { X: 1, H: 1, F: 0.97, P: 0.94, U: 0.91 }[m.E];
        const RL = { X: 1, U: 1, W: 0.97, T: 0.96, O: 0.95 }[m.RL];
        const RC = { X: 1, C: 1, R: 0.96, U: 0.92 }[m.RC];
        const temporalScore = roundUp(baseScore * E * RL * RC);

        const CR = { X: 1, H: 1.5, M: 1, L: 0.5 }[m.CR];
        const IR = { X: 1, H: 1.5, M: 1, L: 0.5 }[m.IR];
        const AR = { X: 1, H: 1.5, M: 1, L: 0.5 }[m.AR];
        const miss = Math.min(1 - ((1 - C * CR) * (1 - I * IR) * (1 - A * AR)), 0.915);

        let modImpact = 0;
        if (m.S === 'U') {
            modImpact = 6.42 * miss;
        } else if (is31) {
            modImpact = 7.52 * (miss - 0.029) - 3.25 * Math.pow(miss * 0.9731 - 0.02, 13);
        } else {
            modImpact = 7.52 * (miss - 0.029) - 3.25 * Math.pow(miss - 0.02, 15);
        }

        let envScore = 0;
        if (modImpact > 0) {
            const rawEnv = m.S === 'U' ? (modImpact + exploitability) : (1.08 * (modImpact + exploitability));
            envScore = roundUp(roundUp(Math.min(rawEnv, 10)) * E * RL * RC);
        }

        const hasTemp = m.E !== 'X' || m.RL !== 'X' || m.RC !== 'X';
        const hasEnv = m.CR !== 'X' || m.IR !== 'X' || m.AR !== 'X';
        const overall = hasEnv ? envScore : (hasTemp ? temporalScore : baseScore);

        return {
            overall,
            base: baseScore,
            temporal: temporalScore,
            env: envScore,
            exploitNorm: Math.min(10, Math.round((exploitability / 3.89) * 100) / 10),
            impactNorm: Math.min(10, Math.max(0, Math.round((impact / 5.9) * 100) / 10)),
            modeTag: `CVSS v${is31 ? '3.1' : '3.0'}`,
            radar: [
                AV / 0.85,
                AC / 0.77,
                ((PR / 0.85) + (UI / 0.85)) / 2,
                Math.max(0.06, C / 0.56),
                Math.max(0.06, I / 0.56),
                Math.max(0.06, A / 0.56)
            ]
        };
    }

    /* ----------------------------------------------------------------------
       OFFICIAL FIRST CVSS v2.0 EQUATION ENGINE
       ---------------------------------------------------------------------- */
    function evaluateCvss20(m) {
        const AV = { L: 0.395, A: 0.646, N: 1.0 }[m.AV];
        const AC = { H: 0.35, M: 0.61, L: 0.71 }[m.AC];
        const Au = { M: 0.45, S: 0.56, N: 0.704 }[m.Au];
        const C = { N: 0.0, P: 0.275, C: 0.660 }[m.C];
        const I = { N: 0.0, P: 0.275, C: 0.660 }[m.I];
        const A = { N: 0.0, P: 0.275, C: 0.660 }[m.A];

        const impact = 10.41 * (1 - (1 - C) * (1 - I) * (1 - A));
        const exploitability = 20 * AV * AC * Au;
        const fImpact = impact === 0 ? 0 : 1.176;
        const baseScore = Math.round(((0.6 * impact) + (0.4 * exploitability) - 1.5) * fImpact * 10) / 10;

        const E = { ND: 1, U: 0.85, POC: 0.9, F: 0.95, H: 1.0 }[m.E];
        const RL = { ND: 1, OF: 0.87, TF: 0.90, W: 0.95, U: 1.0 }[m.RL];
        const RC = { ND: 1, UC: 0.90, UR: 0.95, C: 1.0 }[m.RC];
        const temporalScore = Math.round(baseScore * E * RL * RC * 10) / 10;

        const CDP = { ND: 0, N: 0, L: 0.1, LM: 0.3, MH: 0.4, H: 0.5 }[m.CDP];
        const TD = { ND: 1, N: 0, L: 0.25, M: 0.75, H: 1.0 }[m.TD];
        const CR = { ND: 1, L: 0.5, M: 1.0, H: 1.51 }[m.CR];
        const IR = { ND: 1, L: 0.5, M: 1.0, H: 1.51 }[m.IR];
        const AR = { ND: 1, L: 0.5, M: 1.0, H: 1.51 }[m.AR];

        const adjImpact = Math.min(10, 10.41 * (1 - (1 - C * CR) * (1 - I * IR) * (1 - A * AR)));
        const adjBase = Math.round(((0.6 * adjImpact) + (0.4 * exploitability) - 1.5) * (adjImpact === 0 ? 0 : 1.176) * 10) / 10;
        const adjTemporal = Math.round(adjBase * E * RL * RC * 10) / 10;
        const envScore = Math.round((adjTemporal + (10 - adjTemporal) * CDP) * TD * 10) / 10;

        const hasTemp = m.E !== 'ND' || m.RL !== 'ND' || m.RC !== 'ND';
        const hasEnv = m.CDP !== 'ND' || m.TD !== 'ND' || m.CR !== 'ND' || m.IR !== 'ND' || m.AR !== 'ND';
        const overall = hasEnv ? envScore : (hasTemp ? temporalScore : baseScore);

        return {
            overall,
            base: baseScore,
            temporal: temporalScore,
            env: envScore,
            exploitNorm: Math.round((exploitability / 10) * 100) / 10,
            impactNorm: Math.round((impact / 10) * 100) / 10,
            modeTag: 'CVSS v2.0',
            radar: [
                AV,
                AC / 0.71,
                Au / 0.704,
                Math.max(0.06, C / 0.66),
                Math.max(0.06, I / 0.66),
                Math.max(0.06, A / 0.66)
            ]
        };
    }

    /* ----------------------------------------------------------------------
       CVSS UI STATE (DEFAULT v3.1), MOBILE MODAL & THEME-AWARE SVG CHARTS
       ---------------------------------------------------------------------- */
    let cvssVer = '3.1';
    const cvssState = {
        '4.0': { ...CVSS_SCHEMAS['4.0'].defaults },
        '3.1': { ...CVSS_SCHEMAS['3.1'].defaults },
        '3.0': { ...CVSS_SCHEMAS['3.0'].defaults },
        '2.0': { ...CVSS_SCHEMAS['2.0'].defaults }
    };
    const collapsedSections = { threat: true, temporal: true, env: true };

    function getActiveCvssEvaluation() {
        const state = cvssState[cvssVer];
        if (cvssVer === '4.0') return evaluateCvss40(state);
        if (cvssVer === '3.1') return evaluateCvss3x(state, true);
        if (cvssVer === '3.0') return evaluateCvss3x(state, false);
        return evaluateCvss20(state);
    }

    function buildVectorString(ver, m) {
        if (ver === '2.0') {
            const parts = [`AV:${m.AV}`, `AC:${m.AC}`, `Au:${m.Au}`, `C:${m.C}`, `I:${m.I}`, `A:${m.A}`];
            if (m.E !== 'ND' || m.RL !== 'ND' || m.RC !== 'ND') {
                parts.push(`E:${m.E}`, `RL:${m.RL}`, `RC:${m.RC}`);
            }
            if (m.CDP !== 'ND' || m.TD !== 'ND' || m.CR !== 'ND' || m.IR !== 'ND' || m.AR !== 'ND') {
                parts.push(`CDP:${m.CDP}`, `TD:${m.TD}`, `CR:${m.CR}`, `IR:${m.IR}`, `AR:${m.AR}`);
            }
            return parts.join('/');
        }
        if (ver === '4.0') {
            const parts = [
                'CVSS:4.0',
                `AV:${m.AV}`, `AC:${m.AC}`, `AT:${m.AT}`, `PR:${m.PR}`, `UI:${m.UI}`,
                `VC:${m.VC}`, `VI:${m.VI}`, `VA:${m.VA}`, `SC:${m.SC}`, `SI:${m.SI}`, `SA:${m.SA}`
            ];
            if (m.E !== 'X') parts.push(`E:${m.E}`);
            if (m.CR !== 'X') parts.push(`CR:${m.CR}`);
            if (m.IR !== 'X') parts.push(`IR:${m.IR}`);
            if (m.AR !== 'X') parts.push(`AR:${m.AR}`);
            return parts.join('/');
        }
        const parts = [
            `CVSS:${ver}`,
            `AV:${m.AV}`, `AC:${m.AC}`, `PR:${m.PR}`, `UI:${m.UI}`, `S:${m.S}`,
            `C:${m.C}`, `I:${m.I}`, `A:${m.A}`
        ];
        ['E', 'RL', 'RC', 'CR', 'IR', 'AR'].forEach((k) => {
            if (m[k] && m[k] !== 'X') parts.push(`${k}:${m[k]}`);
        });
        return parts.join('/');
    }

    function parseAndApplyVector(rawStr) {
        if (!rawStr) return false;
        const clean = rawStr.trim().replace(/^\(|\)$/g, '');
        let targetVer = cvssVer;

        if (clean.startsWith('CVSS:4.0/')) targetVer = '4.0';
        else if (clean.startsWith('CVSS:3.1/')) targetVer = '3.1';
        else if (clean.startsWith('CVSS:3.0/')) targetVer = '3.0';
        else if (clean.includes('Au:')) targetVer = '2.0';

        const schema = CVSS_SCHEMAS[targetVer];
        const nextState = { ...schema.defaults };
        const validMap = {};
        schema.sections.forEach((sec) => {
            sec.metrics.forEach((met) => {
                validMap[met.key] = met.opts.map((o) => o[0]);
            });
        });

        let matchedCount = 0;
        clean.split('/').forEach((seg) => {
            if (seg.startsWith('CVSS:')) return;
            const [k, v] = seg.split(':');
            if (k && v && validMap[k] && validMap[k].includes(v)) {
                nextState[k] = v;
                matchedCount++;
            }
        });

        if (matchedCount < 4) return false;
        cvssVer = targetVer;
        cvssState[targetVer] = nextState;
        syncVersionTabs();
        renderCvssMetrics();
        updateCvssTelemetry();
        return true;
    }

    function getSeverityMeta(score, ver) {
        const light = currentTheme === 'light';
        if (ver === '2.0') {
            if (score >= 7.0) return { label: 'HIGH', color: light ? '#c23b3b' : '#d45b5b' };
            if (score >= 4.0) return { label: 'MEDIUM', color: light ? '#9a7820' : '#bfa04b' };
            if (score > 0) return { label: 'LOW', color: light ? '#2c7a58' : '#4d9976' };
            return { label: 'NONE', color: '#64748b' };
        }
        if (score >= 9.0) return { label: 'CRITICAL', color: light ? '#c23b3b' : '#d45b5b' };
        if (score >= 7.0) return { label: 'HIGH', color: light ? '#bc6626' : '#cf8246' };
        if (score >= 4.0) return { label: 'MEDIUM', color: light ? '#9a7820' : '#bfa04b' };
        if (score > 0) return { label: 'LOW', color: light ? '#2c7a58' : '#4d9976' };
        return { label: 'NONE', color: '#64748b' };
    }

    window.setCvssVersion = function (ver) {
        if (!CVSS_SCHEMAS[ver]) return;
        cvssVer = ver;
        syncVersionTabs();
        renderCvssMetrics();
        updateCvssTelemetry();
    };

    function syncVersionTabs() {
        document.querySelectorAll('.ver-pill').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.ver === cvssVer);
        });
    }

    window.openCvssMobileModal = function () {
        const modal = document.getElementById('cvss-metrics-modal');
        if (!modal) return;
        modal.classList.add('is-open');
        document.body.classList.add('cvss-modal-lock');
    };

    window.closeCvssMobileModal = function () {
        const modal = document.getElementById('cvss-metrics-modal');
        if (!modal) return;
        modal.classList.remove('is-open');
        document.body.classList.remove('cvss-modal-lock');
    };

    function renderCvssMetrics() {
        const container = document.getElementById('cvss-metrics-container');
        if (!container) return;
        const dict = WB_I18N[currentLang];
        const schema = CVSS_SCHEMAS[cvssVer];
        const state = cvssState[cvssVer];
        const def = schema.defaults;

        container.innerHTML = schema.sections.map((sec) => {
            const isCollapsed = sec.collapsible && collapsedSections[sec.id];
            const isModified = sec.collapsible && sec.metrics.some((met) => state[met.key] !== def[met.key]);
            const badgeText = sec.collapsible
                ? (isModified ? dict.active_tag : dict.optional_tag)
                : `v${cvssVer}`;

            const metricsHtml = sec.metrics.map((met) => {
                const optsHtml = met.opts.map((opt) => {
                    const val = opt[0];
                    const lbl = currentLang === 'tr' ? opt[2] : opt[1];
                    const active = state[met.key] === val ? 'active' : '';
                    return `<button type="button" class="metric-opt ${active}" onclick="selectCvssMetric('${met.key}', '${val}')">${escapeHtml(lbl)}</button>`;
                }).join('');

                return `
                    <div class="metric-group ${met.spanFull ? 'span-full' : ''}">
                        <div class="metric-label-row">
                            <span class="metric-name">${escapeHtml(met.name[currentLang] || met.name.en)}</span>
                            <span class="metric-abbr">${escapeHtml(met.key)}:${escapeHtml(state[met.key])}</span>
                        </div>
                        <div class="metric-options">${optsHtml}</div>
                    </div>
                `;
            }).join('');

            return `
                <div class="metric-section-card">
                    <button type="button" class="metric-sec-head ${isCollapsed ? 'is-collapsed' : ''}" ${sec.collapsible ? `onclick="toggleCvssSection('${sec.id}')"` : 'style="cursor:default;"'}>
                        <span class="metric-sec-title">
                            <span>${escapeHtml(dict[sec.titleKey])}</span>
                            <span class="metric-sec-badge">${escapeHtml(badgeText)}</span>
                        </span>
                        ${sec.collapsible ? `<span class="mono sec-toggle-sign">${isCollapsed ? '+' : '−'}</span>` : ''}
                    </button>
                    <div class="metric-sec-body" ${isCollapsed ? 'hidden' : ''}>
                        ${metricsHtml}
                    </div>
                </div>
            `;
        }).join('');
    }

    window.toggleCvssSection = function (secId) {
        collapsedSections[secId] = !collapsedSections[secId];
        renderCvssMetrics();
    };

    window.selectCvssMetric = function (key, val) {
        cvssState[cvssVer][key] = val;
        renderCvssMetrics();
        updateCvssTelemetry();
    };

    window.resetCvssMetrics = function () {
        cvssState[cvssVer] = { ...CVSS_SCHEMAS[cvssVer].defaults };
        renderCvssMetrics();
        updateCvssTelemetry();
    };

    function updateCvssTelemetry() {
        const state = cvssState[cvssVer];
        const res = getActiveCvssEvaluation();
        const sev = getSeverityMeta(res.overall, cvssVer);

        renderRadialGaugeSvg(res.overall, sev, res.modeTag);
        renderRadarSvg(res.radar);
        renderSubscoreBars(res, sev);

        const vecInput = document.getElementById('cvss-vector-input');
        if (vecInput) {
            vecInput.value = buildVectorString(cvssVer, state);
        }

        const modalLive = document.getElementById('cvss-modal-live-pill');
        if (modalLive) {
            modalLive.textContent = `${res.overall.toFixed(1)} ${sev.label}`;
            modalLive.style.color = sev.color;
            modalLive.style.borderColor = sev.color;
        }
    }

    function renderRadialGaugeSvg(score, sev, modeTag) {
        const host = document.getElementById('cvss-gauge-svg');
        if (!host) return;

        const light = currentTheme === 'light';
        const tickCol = light ? 'rgba(15,23,42,0.18)' : 'rgba(255,255,255,0.16)';
        const trackCol = light ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.07)';
        const numCol = light ? '#0f172a' : '#f1f5f9';
        const subCol = light ? '#64748b' : '#7c8798';
        const pillBg = light ? 'rgba(15,23,42,0.03)' : 'rgba(255,255,255,0.03)';

        const cx = 96;
        const cy = 92;
        const r = 64;
        const startDeg = -210;
        const totalSweep = 240;
        const endDeg = startDeg + (Math.min(10, Math.max(0, score)) / 10) * totalSweep;

        const polar = (deg, rad) => {
            const a = (deg * Math.PI) / 180;
            return { x: cx + rad * Math.cos(a), y: cy + rad * Math.sin(a) };
        };

        const arcPath = (d0, d1, rad) => {
            const p0 = polar(d0, rad);
            const p1 = polar(d1, rad);
            const large = (d1 - d0) > 180 ? 1 : 0;
            return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${rad} ${rad} 0 ${large} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
        };

        let ticksHtml = '';
        for (let i = 0; i <= 10; i += 2) {
            const deg = startDeg + (i / 10) * totalSweep;
            const pIn = polar(deg, r - 8);
            const pOut = polar(deg, r - 3);
            ticksHtml += `<line x1="${pIn.x.toFixed(1)}" y1="${pIn.y.toFixed(1)}" x2="${pOut.x.toFixed(1)}" y2="${pOut.y.toFixed(1)}" stroke="${tickCol}" stroke-width="1.2"/>`;
        }

        const bgTrack = arcPath(startDeg, startDeg + totalSweep, r);
        const valTrack = score > 0.02 ? arcPath(startDeg, endDeg, r) : '';

        host.innerHTML = `
            <svg viewBox="0 0 192 156" aria-label="CVSS Score ${score.toFixed(1)}">
                ${ticksHtml}
                <path d="${bgTrack}" fill="none" stroke="${trackCol}" stroke-width="8" stroke-linecap="round"/>
                ${valTrack ? `<path d="${valTrack}" fill="none" stroke="${sev.color}" stroke-width="8" stroke-linecap="round"/>` : ''}
                <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="${numCol}" font-family="var(--font-mono)" font-size="27" font-weight="600">${score.toFixed(1)}</text>
                <text x="${cx}" y="${cy + 15}" text-anchor="middle" fill="${subCol}" font-family="var(--font-mono)" font-size="9.5">${escapeHtml(modeTag)}</text>
                <rect x="${cx - 38}" y="126" width="76" height="20" rx="4" fill="${pillBg}" stroke="${sev.color}" stroke-opacity="0.45"/>
                <text x="${cx}" y="139.5" text-anchor="middle" fill="${sev.color}" font-family="var(--font-mono)" font-size="9.5" font-weight="600" letter-spacing="0.06em">${sev.label}</text>
            </svg>
        `;
    }

    function renderRadarSvg(axes) {
        const host = document.getElementById('cvss-radar-svg');
        if (!host) return;

        const light = currentTheme === 'light';
        const ringOuter = light ? 'rgba(15,23,42,0.16)' : 'rgba(255,255,255,0.13)';
        const ringInner = light ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.06)';
        const spokeCol = light ? 'rgba(15,23,42,0.09)' : 'rgba(255,255,255,0.07)';
        const lblCol = light ? '#475569' : '#8590a2';
        const polyFill = light ? 'rgba(99, 91, 158, 0.14)' : 'rgba(148, 163, 184, 0.14)';
        const polyStroke = light ? '#475569' : '#cbd5e1';
        const dotFill = light ? '#0f172a' : '#e2e8f0';
        const dotStroke = light ? '#7c73b0' : '#8b83ba';

        const dict = WB_I18N[currentLang];
        const labels = [dict.rad_vec, dict.rad_ease, dict.rad_auth, dict.rad_conf, dict.rad_integ, dict.rad_avail];
        const cx = 106;
        const cy = 82;
        const maxR = 50;

        const ptAt = (idx, ratio) => {
            const angle = -Math.PI / 2 + (idx * Math.PI * 2) / 6;
            return {
                x: cx + Math.cos(angle) * maxR * ratio,
                y: cy + Math.sin(angle) * maxR * ratio
            };
        };

        let ringsHtml = '';
        [0.25, 0.5, 0.75, 1.0].forEach((lv) => {
            const pts = [0, 1, 2, 3, 4, 5].map((i) => {
                const p = ptAt(i, lv);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            }).join(' ');
            ringsHtml += `<polygon points="${pts}" fill="none" stroke="${lv === 1 ? ringOuter : ringInner}" stroke-width="1"/>`;
        });

        let spokesHtml = '';
        let labelsHtml = '';
        [0, 1, 2, 3, 4, 5].forEach((i) => {
            const pOuter = ptAt(i, 1);
            spokesHtml += `<line x1="${cx}" y1="${cy}" x2="${pOuter.x.toFixed(1)}" y2="${pOuter.y.toFixed(1)}" stroke="${spokeCol}" stroke-width="1"/>`;
            const pLbl = ptAt(i, 1.28);
            labelsHtml += `<text x="${pLbl.x.toFixed(1)}" y="${(pLbl.y + 3).toFixed(1)}" text-anchor="middle" fill="${lblCol}" font-family="var(--font-mono)" font-size="8.5">${escapeHtml(labels[i])}</text>`;
        });

        const dataPts = axes.map((val, i) => ptAt(i, Math.max(0.08, Math.min(1, val))));
        const polyStr = dataPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
        const dotsHtml = dataPts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="2.6" fill="${dotFill}" stroke="${dotStroke}" stroke-width="1.3"/>`).join('');

        host.innerHTML = `
            <svg viewBox="0 0 212 160" aria-label="Attack Vector Profile">
                ${ringsHtml}
                ${spokesHtml}
                <polygon points="${polyStr}" fill="${polyFill}" stroke="${polyStroke}" stroke-width="1.5" stroke-linejoin="round"/>
                ${dotsHtml}
                ${labelsHtml}
            </svg>
        `;
    }

    function renderSubscoreBars(res, sev) {
        const box = document.getElementById('cvss-subscores');
        if (!box) return;
        const dict = WB_I18N[currentLang];
        const light = currentTheme === 'light';

        const rows = [
            { label: dict.lbl_overall, val: res.overall, color: sev.color },
            { label: dict.lbl_base, val: res.base, color: light ? '#334155' : '#cbd5e1' },
            { label: dict.lbl_exploit, val: res.exploitNorm, color: light ? '#6d63a8' : '#9d95c7' },
            { label: dict.lbl_impact, val: res.impactNorm, color: light ? '#bc6626' : '#cf8246' },
            { label: dict.lbl_temporal, val: res.temporal, color: light ? '#64748b' : '#7c8798' },
            { label: dict.lbl_env, val: res.env, color: light ? '#574e94' : '#8b83ba' }
        ];

        box.innerHTML = rows.map((r) => {
            const pct = Math.max(0, Math.min(100, r.val * 10));
            return `
                <div class="subscore-item">
                    <div class="subscore-head">
                        <span>${escapeHtml(r.label)}</span>
                        <span class="mono subscore-val">${r.val.toFixed(1)} / 10</span>
                    </div>
                    <div class="subscore-track">
                        <div class="subscore-fill" style="width:${pct}%; background:${r.color};"></div>
                    </div>
                </div>
            `;
        }).join('');
    }

    window.applyVectorInput = function () {
        const inp = document.getElementById('cvss-vector-input');
        const status = document.getElementById('vector-parse-status');
        if (!inp) return;
        const ok = parseAndApplyVector(inp.value);
        if (status) {
            status.textContent = ok ? WB_I18N[currentLang].parsed_ok : WB_I18N[currentLang].parsed_err;
            status.style.color = ok ? '#4d9976' : '#d45b5b';
            setTimeout(() => { status.textContent = ''; }, 2000);
        }
    };

    window.copyCvssVector = function () {
        const vec = buildVectorString(cvssVer, cvssState[cvssVer]);
        copyTextWithFeedback(vec, '#btn-copy-vec span', WB_I18N[currentLang].btn_copy_vec);
    };

    window.copyCvssMarkdown = function () {
        const vec = buildVectorString(cvssVer, cvssState[cvssVer]);
        const res = getActiveCvssEvaluation();
        const sev = getSeverityMeta(res.overall, cvssVer);
        const md = `**CVSS v${cvssVer}:** \`${res.overall.toFixed(1)} (${sev.label})\` — \`${vec}\``;
        copyTextWithFeedback(md, '#btn-copy-md span', WB_I18N[currentLang].btn_copy_md);
    };

    /* ======================================================================
       3. MODULE 2: GOOGLE DORKER (QUERY BUILDER & 1-CLICK NEW TAB LAUNCHER)
       ====================================================================== */

    const DORK_EXTENSIONS = [
        'env', 'log', 'sql', 'bak', 'conf', 'json', 'yaml', 'xml',
        'txt', 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'zip'
    ];

    const DORK_TEMPLATES = [
        {
            id: 'dir_index',
            title: { en: 'Directory Listing', tr: 'Açık Dizin Listeleme' },
            sub: 'intitle:"index of"',
            apply: { intitle: 'index of', inurl: '', intext: '', exclude: '', exts: [], keywords: 'parent directory, backup, private' }
        },
        {
            id: 'env_secrets',
            title: { en: 'Exposed .env & Configs', tr: '.env & Yapılandırma İfşası' },
            sub: 'filetype:env / yaml / conf',
            apply: { intitle: '', inurl: '', intext: 'DB_PASSWORD, APP_KEY, SECRET', exclude: '', exts: ['env', 'conf', 'yaml'], keywords: '' }
        },
        {
            id: 'db_backups',
            title: { en: 'Database & Backup Dumps', tr: 'SQL & Yedek Dosyaları' },
            sub: 'filetype:sql / bak / zip',
            apply: { intitle: '', inurl: 'backup, dump', intext: '', exclude: '', exts: ['sql', 'bak', 'zip'], keywords: '' }
        },
        {
            id: 'admin_portals',
            title: { en: 'Admin & SSO Portals', tr: 'Yönetim & Giriş Panelleri' },
            sub: 'inurl:admin / login / dashboard',
            apply: { intitle: 'login, admin, dashboard', inurl: 'admin, login, portal, sso', intext: '', exclude: 'blog, support', exts: [], keywords: '' }
        },
        {
            id: 'api_swagger',
            title: { en: 'Swagger & OpenAPI Docs', tr: 'Swagger & API Dokümanları' },
            sub: 'inurl:swagger / api-docs / graphql',
            apply: { intitle: 'swagger', inurl: 'swagger, api-docs, openapi, graphql', intext: '', exclude: '', exts: ['json', 'yaml'], keywords: '' }
        },
        {
            id: 'stack_errors',
            title: { en: 'Verbose Errors & Logs', tr: 'Hata Çıktıları & Loglar' },
            sub: 'filetype:log / stack trace',
            apply: { intitle: '', inurl: '', intext: 'Fatal error, Stack trace, Exception', exclude: '', exts: ['log', 'txt'], keywords: '' }
        },
        {
            id: 'corp_docs',
            title: { en: 'Internal Docs & Sheets', tr: 'Hassas Belge & Tablolar' },
            sub: 'filetype:pdf / xlsx / docx',
            apply: { intitle: '', inurl: '', intext: 'confidential, internal use only, gizli', exclude: '', exts: ['pdf', 'xlsx', 'docx', 'csv'], keywords: '' }
        },
        {
            id: 'git_exposed',
            title: { en: 'Exposed .git & Repos', tr: 'Açık .git & Kaynak Kod' },
            sub: 'inurl:.git / intitle:"index of /.git"',
            apply: { intitle: 'index of /.git', inurl: '.git', intext: '', exclude: 'github.com', exts: [], keywords: '' }
        }
    ];

    const dorkState = {
        kwMode: 'OR',
        subOnly: false,
        noWww: false,
        exactKw: false,
        nonHttps: false,
        extraOpen: false,
        selectedExts: new Set()
    };

    function renderDorkExtensions() {
        const host = document.getElementById('dork-ext-chips');
        if (!host) return;
        host.innerHTML = DORK_EXTENSIONS.map((ext) => {
            const active = dorkState.selectedExts.has(ext) ? 'active' : '';
            return `<button type="button" class="metric-opt dork-ext-btn mono ${active}" onclick="toggleDorkExt('${ext}')">.${ext}</button>`;
        }).join('');
    }

    function renderDorkTemplates() {
        const host = document.getElementById('dork-templates-list');
        if (!host) return;
        host.innerHTML = DORK_TEMPLATES.map((tpl) => `
            <button type="button" class="dork-tpl-btn" onclick="applyDorkTemplate('${tpl.id}')">
                <span class="dork-tpl-name">${escapeHtml(tpl.title[currentLang] || tpl.title.en)}</span>
                <span class="dork-tpl-sub mono">${escapeHtml(tpl.sub)}</span>
            </button>
        `).join('');
    }

    window.toggleDorkExt = function (ext) {
        if (dorkState.selectedExts.has(ext)) dorkState.selectedExts.delete(ext);
        else dorkState.selectedExts.add(ext);
        renderDorkExtensions();
        compileDorkQuery();
    };

    window.clearDorkExtensions = function () {
        dorkState.selectedExts.clear();
        const customInp = document.getElementById('dork-ext-custom');
        if (customInp) customInp.value = '';
        renderDorkExtensions();
        compileDorkQuery();
    };

    window.setDorkKwMode = function (mode) {
        dorkState.kwMode = mode === 'AND' ? 'AND' : 'OR';
        document.querySelectorAll('.kw-mode-btn').forEach((b) => {
            b.classList.toggle('active', b.dataset.kwmode === dorkState.kwMode);
        });
        compileDorkQuery();
    };

    window.toggleDorkScopeOpt = function (optKey) {
        dorkState[optKey] = !dorkState[optKey];
        const idMap = {
            subOnly: 'dopt-subonly',
            noWww: 'dopt-nowww',
            exactKw: 'dopt-exactkw',
            nonHttps: 'dopt-http'
        };
        const btn = document.getElementById(idMap[optKey]);
        if (btn) btn.classList.toggle('active', Boolean(dorkState[optKey]));
        compileDorkQuery();
    };

    window.toggleDorkExtraOps = function () {
        dorkState.extraOpen = !dorkState.extraOpen;
        const head = document.getElementById('dork-adv-head');
        const body = document.getElementById('dork-adv-body');
        const sign = document.getElementById('dork-adv-sign');
        if (head) head.classList.toggle('is-collapsed', !dorkState.extraOpen);
        if (body) body.hidden = !dorkState.extraOpen;
        if (sign) sign.textContent = dorkState.extraOpen ? '−' : '+';
    };

    window.applyDorkTemplate = function (tplId) {
        const tpl = DORK_TEMPLATES.find((x) => x.id === tplId);
        if (!tpl) return;

        const setVal = (id, v) => {
            const el = document.getElementById(id);
            if (el) el.value = v || '';
        };

        setVal('dork-keywords', tpl.apply.keywords);
        setVal('dop-inurl', tpl.apply.inurl);
        setVal('dop-intitle', tpl.apply.intitle);
        setVal('dop-intext', tpl.apply.intext);
        setVal('dop-exclude', tpl.apply.exclude);
        setVal('dop-after', '');
        setVal('dop-before', '');
        setVal('dop-allinurl', '');
        setVal('dop-allintitle', '');
        setVal('dop-allintext', '');
        setVal('dop-numrange', '');
        setVal('dop-cache', '');
        setVal('dop-related', '');
        setVal('dork-ext-custom', '');

        dorkState.selectedExts = new Set(tpl.apply.exts || []);
        renderDorkExtensions();
        compileDorkQuery();
    };

    window.onDorkFieldChange = function () {
        compileDorkQuery();
    };

    function splitCsvTerms(raw) {
        if (!raw) return [];
        return raw.split(',').map((s) => s.trim()).filter(Boolean);
    }

    function formatDorkTerm(term, forceQuote) {
        const clean = term.replace(/^"+|"+$/g, '').trim();
        if (!clean) return '';
        if (forceQuote || /\s/.test(clean)) return `"${clean}"`;
        return clean;
    }

    function formatMultiOp(prefix, rawVal) {
        const items = splitCsvTerms(rawVal);
        if (!items.length) return '';
        const formatted = items.map((t) => `${prefix}:${formatDorkTerm(t, false)}`);
        return formatted.length === 1 ? formatted[0] : `(${formatted.join(' OR ')})`;
    }

    function sanitizeDomainInput(raw) {
        if (!raw) return '';
        return raw.trim()
            .replace(/^https?:\/\//i, '')
            .replace(/\/.*$/, '')
            .replace(/^\*\./, '')
            .trim();
    }

    function compileDorkQuery() {
        const parts = [];
        let filterCount = 0;

        const getVal = (id) => (document.getElementById(id)?.value || '').trim();

        // 1. Target Domain & Scope Modifiers
        const domain = sanitizeDomainInput(getVal('dork-domain'));
        if (domain) {
            parts.push(`site:${dorkState.subOnly ? `*.${domain}` : domain}`);
            filterCount++;
            if (dorkState.noWww && !domain.startsWith('www.')) {
                parts.push(`-site:www.${domain}`);
                filterCount++;
            }
        }
        if (dorkState.nonHttps) {
            parts.push('-inurl:https');
            filterCount++;
        }

        // 2. Operators
        const inurlPart = formatMultiOp('inurl', getVal('dop-inurl'));
        if (inurlPart) { parts.push(inurlPart); filterCount++; }

        const intitlePart = formatMultiOp('intitle', getVal('dop-intitle'));
        if (intitlePart) { parts.push(intitlePart); filterCount++; }

        const intextPart = formatMultiOp('intext', getVal('dop-intext'));
        if (intextPart) { parts.push(intextPart); filterCount++; }

        const allInUrl = getVal('dop-allinurl');
        if (allInUrl) { parts.push(`allinurl:${allInUrl}`); filterCount++; }

        const allInTitle = getVal('dop-allintitle');
        if (allInTitle) { parts.push(`allintitle:${allInTitle}`); filterCount++; }

        const allInText = getVal('dop-allintext');
        if (allInText) { parts.push(`allintext:${allInText}`); filterCount++; }

        // 3. File Extensions (preset chips + custom input)
        const allExts = new Set(dorkState.selectedExts);
        splitCsvTerms(getVal('dork-ext-custom')).forEach((e) => {
            const cleanExt = e.replace(/^\.+/, '').toLowerCase();
            if (cleanExt) allExts.add(cleanExt);
        });
        if (allExts.size > 0) {
            const extArr = Array.from(allExts).map((e) => `filetype:${e}`);
            parts.push(extArr.length === 1 ? extArr[0] : `(${extArr.join(' OR ')})`);
            filterCount++;
        }

        // 4. Keywords
        const kwList = splitCsvTerms(getVal('dork-keywords'));
        if (kwList.length > 0) {
            const kwFormatted = kwList.map((k) => formatDorkTerm(k, dorkState.exactKw));
            if (kwFormatted.length === 1) {
                parts.push(kwFormatted[0]);
            } else if (dorkState.kwMode === 'OR') {
                parts.push(`(${kwFormatted.join(' OR ')})`);
            } else {
                parts.push(kwFormatted.join(' '));
            }
            filterCount++;
        }

        // 5. Exclusions, Dates, Numrange, Cache & Related
        const excludes = splitCsvTerms(getVal('dop-exclude'));
        if (excludes.length > 0) {
            excludes.forEach((ex) => {
                const f = formatDorkTerm(ex.replace(/^-+/, ''), false);
                if (f) parts.push(`-${f}`);
            });
            filterCount++;
        }

        const afterVal = getVal('dop-after');
        if (afterVal) { parts.push(`after:${afterVal}`); filterCount++; }

        const beforeVal = getVal('dop-before');
        if (beforeVal) { parts.push(`before:${beforeVal}`); filterCount++; }

        const numrangeVal = getVal('dop-numrange');
        if (numrangeVal) { parts.push(numrangeVal); filterCount++; }

        const cacheVal = getVal('dop-cache');
        if (cacheVal) { parts.push(`cache:${cacheVal}`); filterCount++; }

        const relatedVal = getVal('dop-related');
        if (relatedVal) { parts.push(`related:${relatedVal}`); filterCount++; }

        const preview = document.getElementById('dork-query-preview');
        if (preview) {
            preview.value = parts.join(' ');
        }

        const badge = document.getElementById('dork-filter-count');
        if (badge) {
            badge.textContent = `${filterCount} ${WB_I18N[currentLang].dork_filters_unit}`;
        }
    }

    window.launchGoogleDork = function () {
        const preview = document.getElementById('dork-query-preview');
        const q = preview ? preview.value.trim() : '';
        if (!q) {
            if (preview) {
                preview.focus();
                preview.setAttribute('placeholder', WB_I18N[currentLang].dork_empty_warn);
            }
            return;
        }
        const url = `https://www.google.com/search?q=${encodeURIComponent(q)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    window.copyDorkQuery = function () {
        const preview = document.getElementById('dork-query-preview');
        const q = preview ? preview.value.trim() : '';
        if (!q) return;
        copyTextWithFeedback(q, '#btn-copy-dork span', WB_I18N[currentLang].dork_copy_btn);
    };

    window.resetDorkBuilder = function () {
        [
            'dork-domain', 'dork-keywords', 'dop-inurl', 'dop-intitle', 'dop-intext',
            'dop-exclude', 'dop-after', 'dop-before', 'dop-allinurl', 'dop-allintitle',
            'dop-allintext', 'dop-numrange', 'dop-cache', 'dop-related', 'dork-ext-custom'
        ].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });

        dorkState.kwMode = 'OR';
        dorkState.subOnly = false;
        dorkState.noWww = false;
        dorkState.exactKw = false;
        dorkState.nonHttps = false;
        dorkState.selectedExts.clear();

        document.querySelectorAll('.kw-mode-btn').forEach((b) => {
            b.classList.toggle('active', b.dataset.kwmode === 'OR');
        });
        ['dopt-subonly', 'dopt-nowww', 'dopt-exactkw', 'dopt-http'].forEach((id) => {
            document.getElementById(id)?.classList.remove('active');
        });

        renderDorkExtensions();
        compileDorkQuery();
    };

    /* ======================================================================
       4. INTERACTIVE APPLICATION PENTEST METHODOLOGY MAP + MINI-MAP
       ====================================================================== */
    const MAP_W = 1639;
    const MAP_H = 1120;
    const MAP_MIN = 0.22;
    const MAP_MAX = 4.0;
    let mapScale = 1;
    let mapPanX = 0;
    let mapPanY = 0;
    let mapHasFit = false;
    let isMapDark = currentTheme !== 'light';
    let mapAnimId = null;

    const PHASE_TARGETS = {
        recon: { x: 400, y: 140, scale: 1.35 },
        injection: { x: 880, y: 210, scale: 1.25 },
        files: { x: 860, y: 520, scale: 1.25 },
        logic: { x: 820, y: 840, scale: 1.22 }
    };

    function initMethodologyMap() {
        const viewport = document.getElementById('map-viewport');
        const layer = document.getElementById('map-gesture-layer');
        const minimap = document.getElementById('meth-minimap');
        if (!viewport || !layer) return;

        let dragging = false;
        let sx = 0;
        let sy = 0;
        let ox = 0;
        let oy = 0;

        layer.addEventListener('wheel', (e) => {
            e.preventDefault();
            cancelMapAnim();
            const rect = viewport.getBoundingClientRect();
            zoomMapAt(mapScale * Math.exp(-e.deltaY * 0.0016), e.clientX - rect.left, e.clientY - rect.top);
        }, { passive: false });

        layer.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            e.preventDefault();
            cancelMapAnim();
            dragging = true;
            layer.classList.add('is-dragging');
            sx = e.clientX;
            sy = e.clientY;
            ox = mapPanX;
            oy = mapPanY;
        });

        window.addEventListener('mousemove', (e) => {
            if (!dragging) return;
            mapPanX = ox + (e.clientX - sx);
            mapPanY = oy + (e.clientY - sy);
            applyMapTransform();
        });

        window.addEventListener('mouseup', () => {
            if (!dragging) return;
            dragging = false;
            layer.classList.remove('is-dragging');
        });

        layer.addEventListener('dblclick', (e) => {
            e.preventDefault();
            cancelMapAnim();
            const rect = viewport.getBoundingClientRect();
            zoomMapAt(mapScale * 1.45, e.clientX - rect.left, e.clientY - rect.top);
        });

        let tMode = 'none';
        let tx0 = 0;
        let ty0 = 0;
        let tox = 0;
        let toy = 0;
        let pDist0 = 1;
        let pScale0 = 1;
        let pAnchorX = 0;
        let pAnchorY = 0;

        layer.addEventListener('touchstart', (e) => {
            if (e.cancelable) e.preventDefault();
            cancelMapAnim();
            const rect = viewport.getBoundingClientRect();
            if (e.touches.length === 1) {
                tMode = 'pan';
                tx0 = e.touches[0].clientX;
                ty0 = e.touches[0].clientY;
                tox = mapPanX;
                toy = mapPanY;
            } else if (e.touches.length >= 2) {
                tMode = 'pinch';
                const t1 = e.touches[0];
                const t2 = e.touches[1];
                pDist0 = Math.max(1, Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY));
                pScale0 = mapScale;
                const mx = ((t1.clientX + t2.clientX) / 2) - rect.left;
                const my = ((t1.clientY + t2.clientY) / 2) - rect.top;
                pAnchorX = (mx - mapPanX) / mapScale;
                pAnchorY = (my - mapPanY) / mapScale;
            }
        }, { passive: false });

        layer.addEventListener('touchmove', (e) => {
            if (e.cancelable) e.preventDefault();
            const rect = viewport.getBoundingClientRect();
            if (tMode === 'pan' && e.touches.length === 1) {
                mapPanX = tox + (e.touches[0].clientX - tx0);
                mapPanY = toy + (e.touches[0].clientY - ty0);
                applyMapTransform();
            } else if (e.touches.length >= 2) {
                const t1 = e.touches[0];
                const t2 = e.touches[1];
                const dist = Math.max(1, Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY));
                const mx = ((t1.clientX + t2.clientX) / 2) - rect.left;
                const my = ((t1.clientY + t2.clientY) / 2) - rect.top;
                mapScale = clampMapScale(pScale0 * (dist / pDist0));
                mapPanX = mx - pAnchorX * mapScale;
                mapPanY = my - pAnchorY * mapScale;
                applyMapTransform();
            }
        }, { passive: false });

        layer.addEventListener('touchend', (e) => {
            if (e.touches.length === 1) {
                tMode = 'pan';
                tx0 = e.touches[0].clientX;
                ty0 = e.touches[0].clientY;
                tox = mapPanX;
                toy = mapPanY;
            } else if (e.touches.length === 0) {
                tMode = 'none';
            }
        });

        if (minimap) {
            minimap.addEventListener('click', (e) => {
                const rect = minimap.getBoundingClientRect();
                const rx = (e.clientX - rect.left) / rect.width;
                const ry = (e.clientY - rect.top) / rect.height;
                animateMapTo(rx * MAP_W, ry * MAP_H, mapScale);
            });
        }
    }

    function clampMapScale(s) {
        return Math.min(Math.max(s, MAP_MIN), MAP_MAX);
    }

    function zoomMapAt(targetScale, ax, ay) {
        const next = clampMapScale(targetScale);
        const mx = (ax - mapPanX) / mapScale;
        const my = (ay - mapPanY) / mapScale;
        mapScale = next;
        mapPanX = ax - mx * next;
        mapPanY = ay - my * next;
        applyMapTransform();
    }

    function applyMapTransform() {
        const stage = document.getElementById('map-stage');
        const label = document.getElementById('meth-zoom-label');
        const viewport = document.getElementById('map-viewport');
        const miniRect = document.getElementById('minimap-rect');

        if (stage) {
            stage.style.transform = `translate(${mapPanX.toFixed(2)}px, ${mapPanY.toFixed(2)}px) scale(${mapScale.toFixed(4)})`;
        }
        if (label) {
            label.textContent = `${Math.round(mapScale * 100)}%`;
        }
        if (viewport && miniRect) {
            const vw = viewport.clientWidth || 900;
            const vh = viewport.clientHeight || 540;
            const rx = (-mapPanX / mapScale) * 0.1;
            const ry = (-mapPanY / mapScale) * 0.1;
            const rw = (vw / mapScale) * 0.1;
            const rh = (vh / mapScale) * 0.1;
            miniRect.setAttribute('x', rx.toFixed(1));
            miniRect.setAttribute('y', ry.toFixed(1));
            miniRect.setAttribute('width', Math.max(8, rw).toFixed(1));
            miniRect.setAttribute('height', Math.max(6, rh).toFixed(1));
        }
    }

    function cancelMapAnim() {
        if (mapAnimId) {
            cancelAnimationFrame(mapAnimId);
            mapAnimId = null;
        }
    }

    function animateMapTo(mapCenterX, mapCenterY, targetScale) {
        const viewport = document.getElementById('map-viewport');
        if (!viewport) return;
        cancelMapAnim();

        const vw = viewport.clientWidth || 900;
        const vh = viewport.clientHeight || 540;
        const endScale = clampMapScale(targetScale);
        const endPanX = (vw / 2) - mapCenterX * endScale;
        const endPanY = (vh / 2) - mapCenterY * endScale;

        const s0 = mapScale;
        const x0 = mapPanX;
        const y0 = mapPanY;
        const t0 = performance.now();
        const dur = 320;

        const step = (now) => {
            const p = Math.min(1, (now - t0) / dur);
            const ease = 1 - Math.pow(1 - p, 3);
            mapScale = s0 + (endScale - s0) * ease;
            mapPanX = x0 + (endPanX - x0) * ease;
            mapPanY = y0 + (endPanY - y0) * ease;
            applyMapTransform();
            if (p < 1) mapAnimId = requestAnimationFrame(step);
            else mapAnimId = null;
        };
        mapAnimId = requestAnimationFrame(step);
    }

    window.focusMapPhase = function (phaseKey, btnEl) {
        document.querySelectorAll('.phase-chip').forEach((b) => b.classList.toggle('active', b === btnEl));
        if (phaseKey === 'overview' || !PHASE_TARGETS[phaseKey]) {
            window.fitMapToViewport(true);
            return;
        }
        const t = PHASE_TARGETS[phaseKey];
        animateMapTo(t.x, t.y, t.scale);
    };

    window.fitMapToViewport = function (animated) {
        const viewport = document.getElementById('map-viewport');
        if (!viewport) return;
        const vw = viewport.clientWidth || 900;
        const vh = viewport.clientHeight || 540;
        const pad = vw < 640 ? 14 : 28;
        const fitScale = clampMapScale(Math.min((vw - pad * 2) / MAP_W, (vh - pad * 2) / MAP_H));

        if (animated) {
            animateMapTo(MAP_W / 2, MAP_H / 2, fitScale);
        } else {
            mapScale = fitScale;
            mapPanX = (vw - MAP_W * mapScale) / 2;
            mapPanY = (vh - MAP_H * mapScale) / 2;
            applyMapTransform();
        }
    };

    window.resetMap100 = function () {
        const viewport = document.getElementById('map-viewport');
        if (!viewport) return;
        zoomMapAt(1, viewport.clientWidth / 2, viewport.clientHeight / 2);
    };

    window.stepMapZoom = function (delta) {
        const viewport = document.getElementById('map-viewport');
        if (!viewport) return;
        zoomMapAt(mapScale + delta, viewport.clientWidth / 2, viewport.clientHeight / 2);
    };

    window.toggleMapContrast = function () {
        const svgObj = document.getElementById('methodology-svg');
        if (!svgObj) return;
        isMapDark = !isMapDark;
        svgObj.classList.toggle('dark-adapted', isMapDark);
        syncMapContrastBtn();
    };

    function syncMapContrastBtn() {
        const btn = document.getElementById('map-contrast-btn');
        if (btn) {
            btn.textContent = isMapDark ? WB_I18N[currentLang].meth_invert_orig : WB_I18N[currentLang].meth_invert_dark;
        }
    }

    /* ======================================================================
       5. MODULE 4: BROWSER-CACHED INVENTORY, NOTES & NAVIGATION
       ====================================================================== */
    const INV_STORAGE_KEY = 'fo_wb_inventory_v1';
    const INV_CACHE_NAME = 'fo-wb-inventory-cache-v1';
    const INV_CACHE_REQ = '/__wb_local_inventory__.json';

    let inventoryItems = loadInventoryFromStorage();
    let activeInvId = inventoryItems.length > 0 ? inventoryItems[0].id : null;
    let invFilter = 'all';
    let invSearchQuery = '';
    let pendingConfirmInvId = null;
    let noteSaveTimer = null;
    let clearAllArmed = false;
    let clearAllTimer = null;

    function loadInventoryFromStorage() {
        try {
            const raw = localStorage.getItem(INV_STORAGE_KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return [];
            return parsed.filter((it) => it && typeof it.id === 'string' && (it.type === 'cvss' || it.type === 'dork'));
        } catch {
            return [];
        }
    }

    function persistInventory() {
        const payload = JSON.stringify(inventoryItems);
        try {
            localStorage.setItem(INV_STORAGE_KEY, payload);
        } catch {
            /* Ignore quota errors gracefully */
        }
        if (typeof window !== 'undefined' && 'caches' in window) {
            try {
                window.caches.open(INV_CACHE_NAME).then((cache) => {
                    const res = new Response(payload, { headers: { 'Content-Type': 'application/json' } });
                    cache.put(INV_CACHE_REQ, res);
                }).catch(() => {});
            } catch {
                /* Cache API unavailable on file:// origins */
            }
        }
    }

    function hydrateInventoryFromCacheIfEmpty() {
        if (inventoryItems.length > 0 || typeof window === 'undefined' || !('caches' in window)) return;
        try {
            window.caches.open(INV_CACHE_NAME).then((cache) => cache.match(INV_CACHE_REQ)).then((res) => {
                if (!res) return null;
                return res.json();
            }).then((arr) => {
                if (Array.isArray(arr) && arr.length > 0 && inventoryItems.length === 0) {
                    inventoryItems = arr.filter((it) => it && typeof it.id === 'string' && (it.type === 'cvss' || it.type === 'dork'));
                    if (inventoryItems.length > 0) {
                        activeInvId = inventoryItems[0].id;
                        try { localStorage.setItem(INV_STORAGE_KEY, JSON.stringify(inventoryItems)); } catch {}
                        renderInventoryAll();
                    }
                }
            }).catch(() => {});
        } catch {
            /* Ignore */
        }
    }

    function createInvId() {
        return `inv_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    }

    function flashSaveFeedback(statusId, inputId, msg, isError) {
        const st = document.getElementById(statusId);
        const inp = inputId ? document.getElementById(inputId) : null;
        if (st) {
            st.textContent = msg;
            st.style.color = isError ? 'var(--sev-critical)' : 'var(--sev-low)';
        }
        if (inp && isError) {
            inp.classList.add('is-invalid');
            inp.focus();
        }
        setTimeout(() => {
            if (st && st.textContent === msg) st.textContent = '';
            if (inp) inp.classList.remove('is-invalid');
        }, 2200);
    }

    window.saveCvssToInventory = function () {
        const dict = WB_I18N[currentLang];
        const nameInp = document.getElementById('cvss-save-name');
        const name = (nameInp ? nameInp.value : '').trim();
        if (!name) {
            flashSaveFeedback('cvss-save-status', 'cvss-save-name', dict.inv_err_name, true);
            return;
        }

        const metrics = { ...cvssState[cvssVer] };
        const res = getActiveCvssEvaluation();
        const sev = getSeverityMeta(res.overall, cvssVer);
        const vector = buildVectorString(cvssVer, metrics);
        const now = Date.now();

        const item = {
            id: createInvId(),
            type: 'cvss',
            name,
            notes: '',
            createdAt: now,
            updatedAt: now,
            cvss: {
                version: cvssVer,
                metrics,
                vector,
                score: res.overall,
                baseScore: res.base,
                exploitNorm: res.exploitNorm,
                impactNorm: res.impactNorm,
                severity: sev.label,
                modeTag: res.modeTag
            }
        };

        inventoryItems.unshift(item);
        activeInvId = item.id;
        persistInventory();
        if (nameInp) {
            nameInp.value = '';
            nameInp.classList.remove('is-invalid');
        }
        renderInventoryAll();
        flashSaveFeedback('cvss-save-status', null, dict.inv_saved_ok, false);
    };

    window.saveDorkToInventory = function () {
        const dict = WB_I18N[currentLang];
        const preview = document.getElementById('dork-query-preview');
        const query = (preview ? preview.value : '').trim();
        if (!query) {
            flashSaveFeedback('dork-save-status', 'dork-query-preview', dict.inv_err_query, true);
            return;
        }

        const nameInp = document.getElementById('dork-save-name');
        const name = (nameInp ? nameInp.value : '').trim();
        if (!name) {
            flashSaveFeedback('dork-save-status', 'dork-save-name', dict.inv_err_name, true);
            return;
        }

        const getVal = (id) => (document.getElementById(id)?.value || '').trim();
        const rawDomain = sanitizeDomainInput(getVal('dork-domain'));
        const siteMatch = !rawDomain ? query.match(/(?:^|\s)site:([^\s)]+)/i) : null;
        const domain = rawDomain || (siteMatch ? siteMatch[1].replace(/^\*\./, '') : '');
        const badgeText = document.getElementById('dork-filter-count')?.textContent || '1';
        const filterCount = Math.max(1, parseInt(badgeText, 10) || 1);
        const now = Date.now();

        const item = {
            id: createInvId(),
            type: 'dork',
            name,
            notes: '',
            createdAt: now,
            updatedAt: now,
            dork: {
                query,
                domain,
                filterCount,
                fields: {
                    domain: getVal('dork-domain'),
                    keywords: getVal('dork-keywords'),
                    kwMode: dorkState.kwMode,
                    subOnly: Boolean(dorkState.subOnly),
                    noWww: Boolean(dorkState.noWww),
                    exactKw: Boolean(dorkState.exactKw),
                    nonHttps: Boolean(dorkState.nonHttps),
                    inurl: getVal('dop-inurl'),
                    intitle: getVal('dop-intitle'),
                    intext: getVal('dop-intext'),
                    exclude: getVal('dop-exclude'),
                    after: getVal('dop-after'),
                    before: getVal('dop-before'),
                    allinurl: getVal('dop-allinurl'),
                    allintitle: getVal('dop-allintitle'),
                    allintext: getVal('dop-allintext'),
                    numrange: getVal('dop-numrange'),
                    cache: getVal('dop-cache'),
                    related: getVal('dop-related'),
                    customExt: getVal('dork-ext-custom'),
                    selectedExts: Array.from(dorkState.selectedExts)
                }
            }
        };

        inventoryItems.unshift(item);
        activeInvId = item.id;
        persistInventory();
        if (nameInp) {
            nameInp.value = '';
            nameInp.classList.remove('is-invalid');
        }
        renderInventoryAll();
        flashSaveFeedback('dork-save-status', null, dict.inv_saved_ok, false);
    };

    window.openInvMobileModal = function () {
        const modal = document.getElementById('inv-list-modal');
        if (!modal) return;
        modal.classList.add('is-open');
        document.body.classList.add('cvss-modal-lock');
    };

    window.closeInvMobileModal = function () {
        const modal = document.getElementById('inv-list-modal');
        if (!modal) return;
        modal.classList.remove('is-open');
        const cvssOpen = document.getElementById('cvss-metrics-modal')?.classList.contains('is-open');
        const confirmOpen = !document.getElementById('inv-confirm-modal')?.hidden;
        if (!cvssOpen && !confirmOpen) {
            document.body.classList.remove('cvss-modal-lock');
        }
    };

    window.setInvFilter = function (flt) {
        if (!['all', 'cvss', 'dork'].includes(flt)) return;
        invFilter = flt;
        document.querySelectorAll('.inv-filter-pill').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.invfilter === invFilter);
        });
        renderInvList();
    };

    window.onInvSearchChange = function () {
        const inp = document.getElementById('inv-search-input');
        invSearchQuery = (inp ? inp.value : '').trim().toLowerCase();
        renderInvList();
    };

    function getFilteredInventoryItems() {
        return inventoryItems.filter((it) => {
            if (invFilter !== 'all' && it.type !== invFilter) return false;
            if (!invSearchQuery) return true;
            const hay = [
                it.name,
                it.notes,
                it.type === 'cvss' ? `${it.cvss?.vector || ''} ${it.cvss?.severity || ''} v${it.cvss?.version || ''}` : '',
                it.type === 'dork' ? `${it.dork?.query || ''} ${it.dork?.domain || ''}` : ''
            ].join(' ').toLowerCase();
            return hay.includes(invSearchQuery);
        });
    }

    function formatInvTimestamp(ts) {
        if (!ts) return '';
        try {
            const d = new Date(ts);
            const loc = currentLang === 'tr' ? 'tr-TR' : 'en-GB';
            return d.toLocaleDateString(loc, { day: '2-digit', month: 'short' }) + ' · ' +
                d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
        } catch {
            return '';
        }
    }

    function ensureActiveInvSelection() {
        if (activeInvId && inventoryItems.some((x) => x.id === activeInvId)) return;
        activeInvId = inventoryItems.length > 0 ? inventoryItems[0].id : null;
    }

    function renderInventoryAll() {
        ensureActiveInvSelection();
        updateInvCounts();
        renderInvList();
        renderInvTelemetry();
        renderInvActiveNoteCard();
    }

    function updateInvCounts() {
        const total = inventoryItems.length;
        const cvssCount = inventoryItems.filter((x) => x.type === 'cvss').length;
        const dorkCount = total - cvssCount;

        const dockBadge = document.getElementById('wb-inv-count');
        if (dockBadge) {
            dockBadge.textContent = String(total);
            dockBadge.hidden = total === 0;
        }

        const setTxt = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.textContent = String(val);
        };
        setTxt('inv-cnt-all', total);
        setTxt('inv-cnt-cvss', cvssCount);
        setTxt('inv-cnt-dork', dorkCount);

        const modalPill = document.getElementById('inv-modal-live-pill');
        if (modalPill) {
            modalPill.textContent = `${total} ${WB_I18N[currentLang].inv_items_unit}`;
        }
    }

    function renderInvList() {
        const host = document.getElementById('inv-items-list');
        if (!host) return;
        const dict = WB_I18N[currentLang];
        const filtered = getFilteredInventoryItems();

        if (inventoryItems.length === 0) {
            host.innerHTML = `
                <div class="inv-empty-card">
                    <p class="inv-empty-title">${escapeHtml(dict.inv_empty_title)}</p>
                    <p class="inv-empty-desc">${escapeHtml(dict.inv_empty_desc)}</p>
                    <div class="inv-empty-btns">
                        <button type="button" class="btn-ghost btn-xs" data-inv-action="jump-cvss">${escapeHtml(dict.tab_cvss)} &rarr;</button>
                        <button type="button" class="btn-ghost btn-xs" data-inv-action="jump-dork">${escapeHtml(dict.tab_dork)} &rarr;</button>
                    </div>
                </div>
            `;
            return;
        }

        if (filtered.length === 0) {
            host.innerHTML = `
                <div class="inv-empty-card">
                    <p class="inv-empty-title">${escapeHtml(dict.inv_no_match_title)}</p>
                    <p class="inv-empty-desc">${escapeHtml(dict.inv_no_match_desc)}</p>
                </div>
            `;
            return;
        }

        host.innerHTML = filtered.map((it) => {
            const isSelected = it.id === activeInvId;
            const hasNote = Boolean((it.notes || '').trim());
            const noteLine = hasNote
                ? it.notes.trim().replace(/\s+/g, ' ').slice(0, 44)
                : dict.inv_note_none;

            let typeBadge = '';
            let sevBadge = '';
            let codeLine = '';
            let clickHint = '';

            if (it.type === 'cvss' && it.cvss) {
                const sevMeta = getSeverityMeta(Number(it.cvss.score) || 0, it.cvss.version || '3.1');
                typeBadge = `<span class="inv-type-pill mono">CVSS v${escapeHtml(it.cvss.version || '3.1')}</span>`;
                sevBadge = `<span class="inv-sev-pill mono" style="color:${sevMeta.color}; border-color:${sevMeta.color};">${Number(it.cvss.score || 0).toFixed(1)} ${escapeHtml(sevMeta.label)}</span>`;
                codeLine = it.cvss.vector || '';
                clickHint = dict.inv_click_cvss;
            } else {
                const domLabel = it.dork?.domain ? `site:${it.dork.domain}` : `${it.dork?.filterCount || 1} ${dict.dork_filters_unit}`;
                typeBadge = `<span class="inv-type-pill is-dork mono">DORKER</span>`;
                sevBadge = `<span class="inv-sev-pill mono">${escapeHtml(domLabel)}</span>`;
                codeLine = it.dork?.query || '';
                clickHint = dict.inv_click_dork;
            }

            return `
                <article class="inv-item-card ${isSelected ? 'is-selected' : ''}" role="listitem" tabindex="0" data-inv-id="${escapeHtml(it.id)}">
                    <div class="inv-item-top">
                        <div class="inv-item-badges">
                            ${typeBadge}
                            ${sevBadge}
                        </div>
                        <div class="inv-item-actions">
                            <button type="button" class="inv-mini-btn" data-inv-action="note" data-inv-id="${escapeHtml(it.id)}">${escapeHtml(dict.inv_btn_note)}</button>
                            <button type="button" class="inv-mini-btn inv-del-btn" data-inv-action="delete" data-inv-id="${escapeHtml(it.id)}">${escapeHtml(dict.inv_btn_del)}</button>
                        </div>
                    </div>
                    <h3 class="inv-item-title">${escapeHtml(it.name)}</h3>
                    <div class="inv-item-code mono">${escapeHtml(codeLine)}</div>
                    <div class="inv-item-foot">
                        <span class="inv-note-chip">
                            ${hasNote ? '<span class="inv-note-dot" aria-hidden="true"></span>' : ''}
                            <span>${escapeHtml(noteLine)}</span>
                        </span>
                        <span class="mono">${escapeHtml(formatInvTimestamp(it.updatedAt || it.createdAt))} · <span class="inv-open-hint">${escapeHtml(clickHint)}</span></span>
                    </div>
                </article>
            `;
        }).join('');
    }

    function renderInvTelemetry() {
        const cvssItems = inventoryItems.filter((x) => x.type === 'cvss' && x.cvss);
        const dorkItems = inventoryItems.filter((x) => x.type === 'dork' && x.dork);
        const counts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0, NONE: 0 };
        let sumScore = 0;
        let maxScore = 0;
        let maxVer = '3.1';

        cvssItems.forEach((it) => {
            const sc = Number(it.cvss.score) || 0;
            const ver = it.cvss.version || '3.1';
            const sev = getSeverityMeta(sc, ver).label;
            counts[sev] = (counts[sev] || 0) + 1;
            sumScore += sc;
            if (sc >= maxScore) {
                maxScore = sc;
                maxVer = ver;
            }
        });

        const avgScore = cvssItems.length > 0 ? (sumScore / cvssItems.length) : 0;
        renderInvRiskSvg(cvssItems.length, avgScore, maxScore, maxVer, counts);
        renderInvBarsSvg(counts, dorkItems.length);
        renderInvSubscores(inventoryItems.length, cvssItems.length, dorkItems.length);
    }

    function renderInvRiskSvg(cvssCount, avgScore, maxScore, maxVer, counts) {
        const host = document.getElementById('inv-risk-svg');
        if (!host) return;

        const dict = WB_I18N[currentLang];
        const light = currentTheme === 'light';
        const trackCol = light ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.07)';
        const tickCol = light ? 'rgba(15,23,42,0.16)' : 'rgba(255,255,255,0.14)';
        const numCol = light ? '#0f172a' : '#f1f5f9';
        const subCol = light ? '#64748b' : '#7c8798';
        const pillBg = light ? 'rgba(15,23,42,0.03)' : 'rgba(255,255,255,0.03)';

        const sevColors = {
            CRITICAL: light ? '#c23b3b' : '#d45b5b',
            HIGH: light ? '#bc6626' : '#cf8246',
            MEDIUM: light ? '#9a7820' : '#bfa04b',
            LOW: light ? '#2c7a58' : '#4d9976',
            NONE: '#64748b'
        };

        const cx = 96;
        const cy = 92;
        const r = 64;
        const startDeg = -210;
        const totalSweep = 240;

        const polar = (deg, rad) => {
            const a = (deg * Math.PI) / 180;
            return { x: cx + rad * Math.cos(a), y: cy + rad * Math.sin(a) };
        };

        const arcPath = (d0, d1, rad) => {
            const p0 = polar(d0, rad);
            const p1 = polar(d1, rad);
            const large = (d1 - d0) > 180 ? 1 : 0;
            return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${rad} ${rad} 0 ${large} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
        };

        let ticksHtml = '';
        for (let i = 0; i <= 10; i += 2) {
            const deg = startDeg + (i / 10) * totalSweep;
            const pIn = polar(deg, r - 8);
            const pOut = polar(deg, r - 3);
            ticksHtml += `<line x1="${pIn.x.toFixed(1)}" y1="${pIn.y.toFixed(1)}" x2="${pOut.x.toFixed(1)}" y2="${pOut.y.toFixed(1)}" stroke="${tickCol}" stroke-width="1.2"/>`;
        }

        const bgTrack = arcPath(startDeg, startDeg + totalSweep, r);
        let segsHtml = '';

        if (cvssCount > 0) {
            const order = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'NONE'].filter((k) => counts[k] > 0);
            const gap = order.length > 1 ? 4 : 0;
            const usableSweep = totalSweep - gap * (order.length - 1);
            let cursor = startDeg;

            order.forEach((k) => {
                const segSweep = Math.max(4, (counts[k] / cvssCount) * usableSweep);
                const end = Math.min(startDeg + totalSweep, cursor + segSweep);
                if (end - cursor > 0.5) {
                    segsHtml += `<path d="${arcPath(cursor, end, r)}" fill="none" stroke="${sevColors[k]}" stroke-width="8" stroke-linecap="round"/>`;
                }
                cursor = end + gap;
            });
        }

        const maxSev = cvssCount > 0 ? getSeverityMeta(maxScore, maxVer) : { label: dict.inv_empty_pill, color: subCol };
        const pillText = cvssCount > 0 ? `${dict.inv_max_lbl} ${maxScore.toFixed(1)} ${maxSev.label}` : dict.inv_empty_pill;

        host.innerHTML = `
            <svg viewBox="0 0 192 156" aria-label="Inventory Severity Profile">
                ${ticksHtml}
                <path d="${bgTrack}" fill="none" stroke="${trackCol}" stroke-width="8" stroke-linecap="round"/>
                ${segsHtml}
                <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="${numCol}" font-family="var(--font-mono)" font-size="26" font-weight="600">${avgScore.toFixed(1)}</text>
                <text x="${cx}" y="${cy + 15}" text-anchor="middle" fill="${subCol}" font-family="var(--font-mono)" font-size="9">${escapeHtml(dict.inv_avg_lbl)} (${cvssCount})</text>
                <rect x="${cx - 46}" y="126" width="92" height="20" rx="4" fill="${pillBg}" stroke="${maxSev.color}" stroke-opacity="0.45"/>
                <text x="${cx}" y="139.5" text-anchor="middle" fill="${maxSev.color}" font-family="var(--font-mono)" font-size="8.8" font-weight="600" letter-spacing="0.04em">${escapeHtml(pillText)}</text>
            </svg>
        `;
    }

    function renderInvBarsSvg(counts, dorkCount) {
        const host = document.getElementById('inv-bars-svg');
        if (!host) return;

        const light = currentTheme === 'light';
        const gridCol = light ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.07)';
        const baseCol = light ? 'rgba(15,23,42,0.18)' : 'rgba(255,255,255,0.15)';
        const lblCol = light ? '#475569' : '#8590a2';
        const valCol = light ? '#0f172a' : '#e2e8f0';
        const stubCol = light ? 'rgba(15,23,42,0.1)' : 'rgba(255,255,255,0.09)';

        const series = [
            { key: 'CRIT', val: counts.CRITICAL || 0, color: light ? '#c23b3b' : '#d45b5b' },
            { key: 'HIGH', val: counts.HIGH || 0, color: light ? '#bc6626' : '#cf8246' },
            { key: 'MED', val: counts.MEDIUM || 0, color: light ? '#9a7820' : '#bfa04b' },
            { key: 'LOW', val: (counts.LOW || 0) + (counts.NONE || 0), color: light ? '#2c7a58' : '#4d9976' },
            { key: 'DORK', val: dorkCount || 0, color: light ? '#6d63a8' : '#9d95c7' }
        ];

        const maxVal = Math.max(1, ...series.map((s) => s.val));
        const topY = 26;
        const baseY = 124;
        const maxH = baseY - topY;
        const startX = 20;
        const stepX = 36;
        const barW = 20;

        let gridHtml = '';
        [0.25, 0.5, 0.75, 1].forEach((ratio) => {
            const y = (baseY - maxH * ratio).toFixed(1);
            gridHtml += `<line x1="12" y1="${y}" x2="200" y2="${y}" stroke="${gridCol}" stroke-width="1" stroke-dasharray="2 2"/>`;
        });

        const barsHtml = series.map((s, idx) => {
            const x = startX + idx * stepX;
            const cx = x + barW / 2;
            const h = s.val > 0 ? Math.max(6, (s.val / maxVal) * maxH) : 2.5;
            const y = baseY - h;
            const fill = s.val > 0 ? s.color : stubCol;
            return `
                <rect x="${x}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="2.5" fill="${fill}"/>
                <text x="${cx}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="${s.val > 0 ? valCol : lblCol}" font-family="var(--font-mono)" font-size="9" font-weight="600">${s.val}</text>
                <text x="${cx}" y="141" text-anchor="middle" fill="${lblCol}" font-family="var(--font-mono)" font-size="8.2">${s.key}</text>
            `;
        }).join('');

        host.innerHTML = `
            <svg viewBox="0 0 212 160" aria-label="Category Counts Histogram">
                ${gridHtml}
                <line x1="12" y1="${baseY}" x2="200" y2="${baseY}" stroke="${baseCol}" stroke-width="1.1"/>
                ${barsHtml}
            </svg>
        `;
    }

    function renderInvSubscores(total, cvssCount, dorkCount) {
        const box = document.getElementById('inv-subscores');
        if (!box) return;
        const dict = WB_I18N[currentLang];
        const light = currentTheme === 'light';
        const notedCount = inventoryItems.filter((x) => Boolean((x.notes || '').trim())).length;

        const rows = [
            {
                label: dict.inv_bar_cvss,
                text: `${cvssCount} / ${total}`,
                pct: total > 0 ? (cvssCount / total) * 100 : 0,
                color: light ? '#bc6626' : '#cf8246'
            },
            {
                label: dict.inv_bar_dork,
                text: `${dorkCount} / ${total}`,
                pct: total > 0 ? (dorkCount / total) * 100 : 0,
                color: light ? '#6d63a8' : '#9d95c7'
            },
            {
                label: dict.inv_bar_notes,
                text: `${notedCount} / ${total}`,
                pct: total > 0 ? (notedCount / total) * 100 : 0,
                color: light ? '#2c7a58' : '#4d9976'
            }
        ];

        box.innerHTML = rows.map((r) => `
            <div class="subscore-item">
                <div class="subscore-head">
                    <span>${escapeHtml(r.label)}</span>
                    <span class="mono subscore-val">${escapeHtml(r.text)}</span>
                </div>
                <div class="subscore-track">
                    <div class="subscore-fill" style="width:${Math.max(0, Math.min(100, r.pct)).toFixed(1)}%; background:${r.color};"></div>
                </div>
            </div>
        `).join('');
    }

    function getActiveInvItem() {
        if (!activeInvId) return null;
        return inventoryItems.find((x) => x.id === activeInvId) || null;
    }

    function renderInvActiveNoteCard() {
        const headerHost = document.getElementById('inv-active-header');
        const textarea = document.getElementById('inv-note-textarea');
        const statusEl = document.getElementById('inv-note-status');
        const openBtn = document.getElementById('btn-inv-open-tool');
        const tplBtn = document.getElementById('btn-inv-tpl');
        const copyBtn = document.getElementById('btn-inv-copy-md');
        if (!headerHost || !textarea) return;

        const dict = WB_I18N[currentLang];
        const active = getActiveInvItem();

        if (!active) {
            headerHost.innerHTML = `<div class="inv-active-empty">${escapeHtml(dict.inv_active_none)}</div>`;
            textarea.value = '';
            textarea.disabled = true;
            textarea.setAttribute('placeholder', dict.inv_note_empty_ph);
            if (statusEl) statusEl.textContent = '';
            if (openBtn) openBtn.disabled = true;
            if (tplBtn) tplBtn.disabled = true;
            if (copyBtn) copyBtn.disabled = true;
            return;
        }

        textarea.disabled = false;
        textarea.setAttribute('placeholder', dict.inv_note_ph);
        if (document.activeElement !== textarea || textarea.dataset.boundId !== active.id) {
            textarea.value = active.notes || '';
            textarea.dataset.boundId = active.id;
        }
        if (openBtn) openBtn.disabled = false;
        if (tplBtn) tplBtn.disabled = false;
        if (copyBtn) copyBtn.disabled = false;

        let badgeHtml = '';
        let codePreview = '';
        if (active.type === 'cvss' && active.cvss) {
            const sev = getSeverityMeta(Number(active.cvss.score) || 0, active.cvss.version || '3.1');
            badgeHtml = `<span class="inv-sev-pill mono" style="color:${sev.color}; border-color:${sev.color};">CVSS v${escapeHtml(active.cvss.version || '3.1')} · ${Number(active.cvss.score || 0).toFixed(1)} ${escapeHtml(sev.label)}</span>`;
            codePreview = active.cvss.vector || '';
        } else {
            badgeHtml = `<span class="inv-type-pill is-dork mono">GOOGLE DORKER</span>`;
            codePreview = active.dork?.query || '';
        }

        headerHost.innerHTML = `
            <div class="inv-active-top">
                <span class="inv-active-name">${escapeHtml(active.name)}</span>
                ${badgeHtml}
            </div>
            <div class="inv-active-code mono">${escapeHtml(codePreview)}</div>
        `;
    }

    window.onInvNoteInput = function () {
        const active = getActiveInvItem();
        const textarea = document.getElementById('inv-note-textarea');
        if (!active || !textarea) return;

        active.notes = textarea.value;
        active.updatedAt = Date.now();

        if (noteSaveTimer) clearTimeout(noteSaveTimer);
        noteSaveTimer = setTimeout(() => {
            persistInventory();
            renderInvList();
            renderInvTelemetry();
            const statusEl = document.getElementById('inv-note-status');
            if (statusEl) {
                statusEl.textContent = WB_I18N[currentLang].inv_note_saved;
                statusEl.style.color = 'var(--sev-low)';
            }
        }, 220);
    };

    window.insertInvNoteTemplate = function () {
        const active = getActiveInvItem();
        const textarea = document.getElementById('inv-note-textarea');
        if (!active || !textarea) return;

        const tpl = currentLang === 'tr'
            ? (active.type === 'cvss'
                ? '## Etkilenen Varlık / Endpoint\n- URL / Parametre: \n\n## Teknik Gözlem & PoC\n1. \n2. \n\n## Etki & Çözüm Önerisi\n- '
                : '## Hedef & Kapsam\n- Domain / Alt Alan: \n\n## Tespit Edilen Bulgular / URL\'ler\n- \n\n## Sonraki Adım\n- ')
            : (active.type === 'cvss'
                ? '## Affected Asset / Endpoint\n- URL / Parameter: \n\n## Reproduction / PoC\n1. \n2. \n\n## Impact & Remediation\n- '
                : '## Target & Scope\n- Domain / Subdomain: \n\n## Exposed Assets / Findings\n- \n\n## Next Action\n- ');

        const cur = textarea.value.trim();
        textarea.value = cur ? `${textarea.value}\n\n${tpl}` : tpl;
        textarea.focus();
        window.onInvNoteInput();
    };

    function formatInvItemMarkdown(it) {
        const lines = [`### ${it.name}`];
        if (it.type === 'cvss' && it.cvss) {
            lines.push(`- **Type:** CVSS v${it.cvss.version}`);
            lines.push(`- **Severity:** \`${Number(it.cvss.score || 0).toFixed(1)} (${it.cvss.severity})\``);
            lines.push(`- **Vector:** \`${it.cvss.vector}\``);
        } else if (it.dork) {
            lines.push('- **Type:** Google Dorker Query');
            if (it.dork.domain) lines.push(`- **Target Domain:** \`${it.dork.domain}\``);
            lines.push(`- **Query:** \`${it.dork.query}\``);
        }
        if ((it.notes || '').trim()) {
            lines.push('', it.notes.trim());
        }
        return lines.join('\n');
    }

    window.copyActiveInvMarkdown = function () {
        const active = getActiveInvItem();
        if (!active) return;
        const md = formatInvItemMarkdown(active);
        copyTextWithFeedback(md, '#btn-inv-copy-md span', WB_I18N[currentLang].btn_copy_md);
    };

    window.exportAllInventoryMarkdown = function () {
        if (inventoryItems.length === 0) return;
        const header = `# AppSec Workbench Inventory\n_Exported: ${new Date().toISOString()}_\n\n`;
        const body = inventoryItems.map((it) => formatInvItemMarkdown(it)).join('\n\n---\n\n');
        const blob = new Blob([header + body + '\n'], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `appsec-inventory-${new Date().toISOString().slice(0, 10)}.md`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    window.clearAllInventory = function () {
        if (inventoryItems.length === 0) return;
        const dict = WB_I18N[currentLang];
        const btn = document.getElementById('btn-inv-clear-all');
        const span = btn?.querySelector('span');

        if (!clearAllArmed) {
            clearAllArmed = true;
            btn?.classList.add('is-armed');
            if (span) span.textContent = dict.inv_clear_confirm;
            if (clearAllTimer) clearTimeout(clearAllTimer);
            clearAllTimer = setTimeout(() => {
                clearAllArmed = false;
                btn?.classList.remove('is-armed');
                if (span) span.textContent = WB_I18N[currentLang].inv_clear_all;
            }, 2600);
            return;
        }

        clearAllArmed = false;
        if (clearAllTimer) clearTimeout(clearAllTimer);
        btn?.classList.remove('is-armed');
        if (span) span.textContent = dict.inv_clear_all;

        inventoryItems = [];
        activeInvId = null;
        persistInventory();
        renderInventoryAll();
    };

    function openInvConfirmForItem(item) {
        if (!item) return;
        pendingConfirmInvId = item.id;
        const dict = WB_I18N[currentLang];
        const modal = document.getElementById('inv-confirm-modal');
        const titleEl = document.getElementById('inv-confirm-title');
        const typeEl = document.getElementById('inv-confirm-type-badge');
        const sevEl = document.getElementById('inv-confirm-sev-badge');
        const nameEl = document.getElementById('inv-confirm-name');
        const prevEl = document.getElementById('inv-confirm-preview');
        const yesBtn = document.getElementById('inv-confirm-yes-btn');
        if (!modal) return;

        if (item.type === 'cvss' && item.cvss) {
            const sev = getSeverityMeta(Number(item.cvss.score) || 0, item.cvss.version || '3.1');
            if (titleEl) titleEl.textContent = dict.confirm_cvss_title;
            if (typeEl) typeEl.textContent = `CVSS v${item.cvss.version || '3.1'}`;
            if (sevEl) {
                sevEl.textContent = `${Number(item.cvss.score || 0).toFixed(1)} ${sev.label}`;
                sevEl.style.color = sev.color;
                sevEl.style.borderColor = sev.color;
            }
            if (prevEl) prevEl.textContent = item.cvss.vector || '';
        } else {
            if (titleEl) titleEl.textContent = dict.confirm_dork_title;
            if (typeEl) typeEl.textContent = 'GOOGLE DORKER';
            if (sevEl) {
                sevEl.textContent = item.dork?.domain ? `site:${item.dork.domain}` : '';
                sevEl.style.color = 'var(--text-silver)';
                sevEl.style.borderColor = 'var(--line-subtle)';
            }
            if (prevEl) prevEl.textContent = item.dork?.query || '';
        }

        if (nameEl) nameEl.textContent = item.name || '';
        modal.hidden = false;
        document.body.classList.add('cvss-modal-lock');
        setTimeout(() => yesBtn?.focus(), 20);
    }

    window.promptActiveInvNavigation = function () {
        const active = getActiveInvItem();
        if (!active) return;
        openInvConfirmForItem(active);
    };

    window.closeInvConfirmModal = function (closeDrawerForNotes) {
        const modal = document.getElementById('inv-confirm-modal');
        if (modal) modal.hidden = true;
        pendingConfirmInvId = null;

        if (closeDrawerForNotes && window.innerWidth <= 980) {
            closeInvMobileModal();
        } else {
            const cvssOpen = document.getElementById('cvss-metrics-modal')?.classList.contains('is-open');
            const invOpen = document.getElementById('inv-list-modal')?.classList.contains('is-open');
            if (!cvssOpen && !invOpen) {
                document.body.classList.remove('cvss-modal-lock');
            }
        }
    };

    window.confirmNavigateToInventoryItem = function () {
        const item = inventoryItems.find((x) => x.id === pendingConfirmInvId);
        closeInvConfirmModal(false);
        closeInvMobileModal();
        if (!item) return;

        if (item.type === 'cvss' && item.cvss) {
            const targetVer = CVSS_SCHEMAS[item.cvss.version] ? item.cvss.version : '3.1';
            const schema = CVSS_SCHEMAS[targetVer];
            if (item.cvss.metrics && typeof item.cvss.metrics === 'object') {
                cvssVer = targetVer;
                cvssState[targetVer] = { ...schema.defaults, ...item.cvss.metrics };
                schema.sections.forEach((sec) => {
                    if (sec.collapsible) {
                        const modified = sec.metrics.some((m) => cvssState[targetVer][m.key] !== schema.defaults[m.key]);
                        if (modified) collapsedSections[sec.id] = false;
                    }
                });
                syncVersionTabs();
                renderCvssMetrics();
                updateCvssTelemetry();
            } else if (item.cvss.vector) {
                parseAndApplyVector(item.cvss.vector);
            }
            window.switchModule('cvss');
            return;
        }

        if (item.type === 'dork' && item.dork) {
            const f = item.dork.fields;
            if (f && typeof f === 'object') {
                const setVal = (id, val) => {
                    const el = document.getElementById(id);
                    if (el) el.value = val || '';
                };
                setVal('dork-domain', f.domain);
                setVal('dork-keywords', f.keywords);
                setVal('dop-inurl', f.inurl);
                setVal('dop-intitle', f.intitle);
                setVal('dop-intext', f.intext);
                setVal('dop-exclude', f.exclude);
                setVal('dop-after', f.after);
                setVal('dop-before', f.before);
                setVal('dop-allinurl', f.allinurl);
                setVal('dop-allintitle', f.allintitle);
                setVal('dop-allintext', f.allintext);
                setVal('dop-numrange', f.numrange);
                setVal('dop-cache', f.cache);
                setVal('dop-related', f.related);
                setVal('dork-ext-custom', f.customExt);

                dorkState.kwMode = f.kwMode === 'AND' ? 'AND' : 'OR';
                dorkState.subOnly = Boolean(f.subOnly);
                dorkState.noWww = Boolean(f.noWww);
                dorkState.exactKw = Boolean(f.exactKw);
                dorkState.nonHttps = Boolean(f.nonHttps);
                dorkState.selectedExts = new Set(Array.isArray(f.selectedExts) ? f.selectedExts : []);

                document.querySelectorAll('.kw-mode-btn').forEach((b) => {
                    b.classList.toggle('active', b.dataset.kwmode === dorkState.kwMode);
                });
                const scopeMap = {
                    subOnly: 'dopt-subonly',
                    noWww: 'dopt-nowww',
                    exactKw: 'dopt-exactkw',
                    nonHttps: 'dopt-http'
                };
                Object.keys(scopeMap).forEach((k) => {
                    document.getElementById(scopeMap[k])?.classList.toggle('active', dorkState[k]);
                });

                const hasAdv = Boolean(f.allinurl || f.allintitle || f.allintext || f.numrange || f.cache || f.related);
                if (hasAdv && !dorkState.extraOpen) {
                    window.toggleDorkExtraOps();
                }

                renderDorkExtensions();
                compileDorkQuery();
            } else {
                window.resetDorkBuilder();
            }
            const preview = document.getElementById('dork-query-preview');
            if (preview && item.dork.query) {
                preview.value = item.dork.query;
            }
            window.switchModule('dork');
        }
    };

    function initInventoryEvents() {
        const listHost = document.getElementById('inv-items-list');
        if (!listHost) return;

        listHost.addEventListener('click', (e) => {
            const actionBtn = e.target.closest('[data-inv-action]');
            if (actionBtn) {
                const action = actionBtn.dataset.invAction;
                const id = actionBtn.dataset.invId;
                if (action === 'jump-cvss') {
                    closeInvMobileModal();
                    window.switchModule('cvss');
                    return;
                }
                if (action === 'jump-dork') {
                    closeInvMobileModal();
                    window.switchModule('dork');
                    return;
                }
                if (action === 'note' && id) {
                    e.stopPropagation();
                    activeInvId = id;
                    renderInvList();
                    renderInvActiveNoteCard();
                    closeInvMobileModal();
                    setTimeout(() => document.getElementById('inv-note-textarea')?.focus(), 60);
                    return;
                }
                if (action === 'delete' && id) {
                    e.stopPropagation();
                    inventoryItems = inventoryItems.filter((x) => x.id !== id);
                    if (activeInvId === id) {
                        activeInvId = inventoryItems.length > 0 ? inventoryItems[0].id : null;
                    }
                    persistInventory();
                    renderInventoryAll();
                    return;
                }
            }

            const card = e.target.closest('.inv-item-card[data-inv-id]');
            if (!card) return;
            const itemId = card.dataset.invId;
            const item = inventoryItems.find((x) => x.id === itemId);
            if (!item) return;

            activeInvId = item.id;
            renderInvList();
            renderInvActiveNoteCard();
            openInvConfirmForItem(item);
        });

        listHost.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            const card = e.target.closest('.inv-item-card[data-inv-id]');
            if (!card || e.target.closest('button')) return;
            e.preventDefault();
            const item = inventoryItems.find((x) => x.id === card.dataset.invId);
            if (!item) return;
            activeInvId = item.id;
            renderInvList();
            renderInvActiveNoteCard();
            openInvConfirmForItem(item);
        });
    }

    /* ======================================================================
       6. THEME SWITCHER, MODULE ROUTING, LANGUAGE & UTILITIES
       ====================================================================== */
    function applyWbTheme(theme) {
        currentTheme = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem('fo_theme', currentTheme);

        // Sync map default contrast with active theme
        isMapDark = currentTheme === 'dark';
        const svgObj = document.getElementById('methodology-svg');
        if (svgObj) svgObj.classList.toggle('dark-adapted', isMapDark);
        syncMapContrastBtn();

        updateCvssTelemetry();
        renderInventoryAll();
    }

    window.toggleWbTheme = function () {
        applyWbTheme(currentTheme === 'dark' ? 'light' : 'dark');
    };

    window.switchModule = function (modName) {
        if (!['cvss', 'dork', 'map', 'inv'].includes(modName)) return;
        activeModule = modName;
        closeCvssMobileModal();
        closeInvMobileModal();
        closeInvConfirmModal(false);

        document.querySelectorAll('.wb-module').forEach((sec) => {
            sec.classList.toggle('active', sec.id === `mod-${modName}`);
        });
        document.querySelectorAll('.wb-dock-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.mod === modName);
        });

        window.history.replaceState(null, '', `#${modName}`);

        if (modName === 'map' && !mapHasFit) {
            requestAnimationFrame(() => {
                window.fitMapToViewport(false);
                mapHasFit = true;
            });
        }
        if (modName === 'inv') {
            renderInventoryAll();
        }
    };

    window.setWbLanguage = function (lang) {
        if (!WB_I18N[lang]) return;
        currentLang = lang;
        localStorage.setItem('fo_lang', lang);
        document.documentElement.lang = lang;

        document.querySelectorAll('.lang-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });

        const dict = WB_I18N[lang];
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const k = el.getAttribute('data-i18n');
            if (dict[k]) el.textContent = dict[k];
        });
        document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
            const k = el.getAttribute('data-i18n-ph');
            if (dict[k]) el.setAttribute('placeholder', dict[k]);
        });

        renderCvssMetrics();
        updateCvssTelemetry();

        renderDorkExtensions();
        renderDorkTemplates();
        compileDorkQuery();

        renderInventoryAll();
        syncMapContrastBtn();
    };

    async function copyTextWithFeedback(text, labelSelector, restoreLabel) {
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            const t = document.createElement('textarea');
            t.value = text;
            document.body.appendChild(t);
            t.select();
            document.execCommand('copy');
            document.body.removeChild(t);
        }
        const el = document.querySelector(labelSelector);
        if (el) {
            el.textContent = WB_I18N[currentLang].copied;
            setTimeout(() => { el.textContent = restoreLabel; }, 1500);
        }
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    document.addEventListener('DOMContentLoaded', () => {
        initMethodologyMap();
        initInventoryEvents();
        hydrateInventoryFromCacheIfEmpty();
        syncVersionTabs();
        applyWbTheme(currentTheme);
        setWbLanguage(currentLang);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const confirmModal = document.getElementById('inv-confirm-modal');
                if (confirmModal && !confirmModal.hidden) {
                    closeInvConfirmModal(false);
                    return;
                }
                closeCvssMobileModal();
                closeInvMobileModal();
            }
        });

        const hashMod = window.location.hash.replace('#', '').trim();
        if (['cvss', 'dork', 'map', 'inv'].includes(hashMod)) {
            switchModule(hashMod);
        }
    });
})();
