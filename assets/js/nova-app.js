// Prime Nova Spor Kulübü — Ortak Sayfa İskeleti (Tam Çift Dilli TR/EN Header, Footer, Marş Oynatıcı, Modal, Hibrit Galeri & Branş Şablonu)
(function () {
  const DATA = window.NOVA_DATA;
  const I18N = window.NOVA_I18N;
  if (!DATA || !I18N) return;

  window.novaTailwindConfig = {
    theme: {
      extend: {
        colors: {
          nova: {
            navy: "#0D2240",
            navyLight: "#173866",
            navyDark: "#071428",
            orange: "#F26522",
            orangeLight: "#FF7E3D",
            orangeDark: "#C94B10",
            surface: "#F4F6FA"
          }
        }
      }
    }
  };
  if (typeof tailwind !== "undefined") {
    tailwind.config = window.novaTailwindConfig;
  }

  function t(key) {
    return I18N.t(key);
  }

  function isEn() {
    return I18N.getLang() === "en";
  }

  function currentPageName() {
    const p = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    return p === "" ? "index.html" : p;
  }

  function isActiveNav(targets) {
    return targets.includes(currentPageName());
  }

  // Kalıcı ses elementi (Dil değiştiğinde müzik kesilmez!)
  function ensureGlobalAudioElement() {
    let audio = document.getElementById("novaGlobalAudio");
    if (!audio) {
      audio = document.createElement("audio");
      audio.id = "novaGlobalAudio";
      audio.preload = "metadata";
      audio.src = DATA.club.anthemAudio;
      document.body.appendChild(audio);
    }
    return audio;
  }

  // =========================================================================
  // 1. ÇİFT DİLLİ ÜST DUYURU BANDI + STICKY HEADER
  // =========================================================================
  function renderHeader() {
    const mount = document.getElementById("nova-header-mount");
    if (!mount) return;

    const cur = currentPageName();
    const lang = I18N.getLang();
    const branchPages = ["basketbol.html", "voleybol.html", "gymball.html", "tenis.html"];
    const activeCls = "text-nova-orange font-extrabold";
    const normalCls = "text-nova-navy hover:text-nova-orange font-bold transition";

    const trBtnCls = lang === "tr"
      ? "w-7 h-7 rounded-full text-[11px] font-extrabold bg-white text-nova-navy ring-2 ring-nova-orange shadow-sm transition"
      : "w-7 h-7 rounded-full text-[11px] font-bold text-slate-500 hover:text-nova-navy transition";
    const enBtnCls = lang === "en"
      ? "w-7 h-7 rounded-full text-[11px] font-extrabold bg-white text-nova-navy ring-2 ring-nova-orange shadow-sm transition"
      : "w-7 h-7 rounded-full text-[11px] font-bold text-slate-500 hover:text-nova-navy transition";

    mount.innerHTML = `
      <a href="on-kayit.html" id="top-ticker" class="block bg-nova-navy text-white text-xs sm:text-[13px] py-2.5 overflow-hidden border-b border-white/10 hover:bg-nova-navyLight transition">
        <div class="nova-marquee-track items-center gap-12">
          ${[1, 2, 3, 4].map(() => `
            <div class="flex items-center gap-3 whitespace-nowrap">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-nova-orange text-white font-extrabold text-[10px] tracking-wider uppercase">${t("openRegBadge")}</span>
              <span>${t("topTickerText")}</span>
              <span class="underline text-orange-300 font-bold">${t("topTickerCta")}</span>
            </div>
          `).join("")}
        </div>
      </a>

      <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-20 gap-3">
            <a href="index.html" class="flex items-center gap-3 shrink-0 group">
              <div class="w-14 h-12 rounded-xl overflow-hidden bg-nova-navy p-0.5 shadow-md ring-2 ring-nova-navy/10 group-hover:ring-nova-orange transition">
                <img src="${DATA.club.logo}" alt="${t('clubFullSub')}" class="w-full h-full object-cover rounded-lg" />
              </div>
              <div class="leading-tight">
                <div class="text-base sm:text-lg font-black tracking-tight text-nova-navy group-hover:text-nova-orange transition">${isEn() ? "NOVA SC" : "NOVA SK"}</div>
                <div class="text-[10px] font-extrabold tracking-widest text-nova-orange uppercase">${t("clubFullSub")}</div>
              </div>
            </a>

            <nav class="hidden xl:flex items-center gap-5 text-[14px]" aria-label="Main Navigation">
              <a href="index.html" class="${isActiveNav(['index.html']) ? activeCls : normalCls}">${t("navHome")}</a>
              <a href="haberler.html" class="${isActiveNav(['haberler.html']) ? activeCls : normalCls}">${t("navNews")}</a>

              <div class="relative nav-dropdown">
                <button type="button" data-dropdown-btn class="flex items-center gap-1 py-2 ${isActiveNav(branchPages) ? activeCls : normalCls}">
                  <span>${t("navBranches")}</span>
                  <i data-lucide="chevron-down" class="w-4 h-4"></i>
                </button>
                <div class="nav-dropdown-panel absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[390px]">
                  <div class="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-3.5 grid grid-cols-2 gap-2">
                    <a href="basketbol.html" class="p-3 rounded-xl hover:bg-orange-50 group transition border border-transparent hover:border-nova-orange/30 ${cur === 'basketbol.html' ? 'bg-orange-50 border-nova-orange/40' : ''}">
                      <div class="font-extrabold text-nova-navy group-hover:text-nova-orange text-sm">${t("ddBasketName")}</div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${t("ddBasketSub")}</div>
                    </a>
                    <a href="voleybol.html" class="p-3 rounded-xl hover:bg-orange-50 group transition border border-transparent hover:border-nova-orange/30 ${cur === 'voleybol.html' ? 'bg-orange-50 border-nova-orange/40' : ''}">
                      <div class="font-extrabold text-nova-navy group-hover:text-nova-orange text-sm">${t("ddVolleyName")}</div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${t("ddVolleySub")}</div>
                    </a>
                    <a href="gymball.html" class="p-3 rounded-xl hover:bg-orange-50 group transition border border-transparent hover:border-nova-orange/30 ${cur === 'gymball.html' ? 'bg-orange-50 border-nova-orange/40' : ''}">
                      <div class="font-extrabold text-nova-navy group-hover:text-nova-orange text-sm">${t("ddGymName")}</div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${t("ddGymSub")}</div>
                    </a>
                    <a href="tenis.html" class="p-3 rounded-xl hover:bg-orange-50 group transition border border-transparent hover:border-nova-orange/30 ${cur === 'tenis.html' ? 'bg-orange-50 border-nova-orange/40' : ''}">
                      <div class="font-extrabold text-nova-navy group-hover:text-nova-orange text-sm">${t("ddTennisName")}</div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${t("ddTennisSub")}</div>
                    </a>
                  </div>
                </div>
              </div>

              <a href="fikstur.html" class="${isActiveNav(['fikstur.html']) ? activeCls : normalCls}">${t("navFixtures")}</a>
              <a href="galeri.html" class="${isActiveNav(['galeri.html']) ? activeCls : normalCls}">${t("navGallery")}</a>

              <div class="relative nav-dropdown">
                <button type="button" data-dropdown-btn class="flex items-center gap-1 py-2 ${isActiveNav(['kurumsal.html']) ? activeCls : normalCls}">
                  <span>${t("navClub")}</span>
                  <i data-lucide="chevron-down" class="w-4 h-4"></i>
                </button>
                <div class="nav-dropdown-panel absolute left-1/2 -translate-x-1/2 top-full pt-2 w-64">
                  <div class="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-2.5 flex flex-col gap-1 text-sm">
                    <a href="kurumsal.html#antrenorler" class="px-3.5 py-2 rounded-xl hover:bg-nova-surface hover:text-nova-orange font-bold text-nova-navy transition">${t("ddCoaches")}</a>
                    <a href="kurumsal.html#tuzuk" class="px-3.5 py-2 rounded-xl hover:bg-nova-surface hover:text-nova-orange font-semibold text-slate-700 transition">${t("ddCharter")}</a>
                    <a href="kurumsal.html#tarihce" class="px-3.5 py-2 rounded-xl hover:bg-nova-surface hover:text-nova-orange font-semibold text-slate-700 transition">${t("ddHistory")}</a>
                    <a href="kurumsal.html#tesisler" class="px-3.5 py-2 rounded-xl hover:bg-nova-surface hover:text-nova-orange font-semibold text-slate-700 transition">${t("ddHall")}</a>
                    <a href="kurumsal.html#sponsorlar" class="px-3.5 py-2 rounded-xl hover:bg-nova-surface hover:text-nova-orange font-semibold text-slate-700 transition">${t("ddSponsors")}</a>
                    <button type="button" data-open-nova-modal="anthem" class="text-left px-3.5 py-2 rounded-xl hover:bg-orange-50 text-nova-orange font-bold transition">${t("ddAnthem")}</button>
                  </div>
                </div>
              </div>

              <a href="on-kayit.html" class="px-4 py-2.5 rounded-full ${isActiveNav(['on-kayit.html']) ? 'bg-nova-navy text-white ring-2 ring-nova-orange' : 'bg-nova-orange hover:bg-nova-navy text-white'} text-xs font-extrabold tracking-wide transition shadow-sm">${t("navRegister")}</a>
            </nav>

            <div class="flex items-center gap-2">
              <button type="button" id="headerAnthemBtn" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-nova-navy hover:bg-nova-orange text-white text-xs font-extrabold transition shadow-sm" title="${t('anthemBtnTitle')}">
                <i data-lucide="music" class="w-3.5 h-3.5"></i>
                <span id="headerAnthemText" class="hidden sm:inline">${t("anthemBtnPlay")}</span>
                <span id="headerEq" class="hidden items-end gap-0.5 h-3.5 ml-0.5">
                  <span class="w-0.5 bg-white rounded-full h-2"></span>
                  <span class="w-0.5 bg-white rounded-full h-3"></span>
                  <span class="w-0.5 bg-white rounded-full h-1.5"></span>
                </span>
              </button>

              <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-full border border-slate-200/80">
                <button type="button" id="btnLangTr" class="${trBtnCls}" title="Türkçe">TR</button>
                <button type="button" id="btnLangEn" class="${enBtnCls}" title="English">EN</button>
              </div>

              <button type="button" id="mobileNavToggle" class="xl:hidden p-2 rounded-xl text-nova-navy hover:bg-slate-100 border border-slate-200" aria-label="Menu">
                <i data-lucide="menu" class="w-5 h-5"></i>
              </button>
            </div>
          </div>
        </div>

        <div id="mobileNavPanel" class="hidden xl:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-xl">
          <a href="index.html" class="block px-3.5 py-2.5 rounded-xl font-extrabold text-sm ${cur === 'index.html' ? 'bg-orange-50 text-nova-orange' : 'text-nova-navy hover:bg-slate-50'}">${t("navHome")}</a>
          <div class="grid grid-cols-2 gap-2 py-1">
            <a href="basketbol.html" class="px-3 py-2 rounded-xl bg-nova-surface font-bold text-xs text-nova-navy hover:text-nova-orange">🏀 ${t("ddBasketName")}</a>
            <a href="voleybol.html" class="px-3 py-2 rounded-xl bg-nova-surface font-bold text-xs text-nova-navy hover:text-nova-orange">🏐 ${t("ddVolleyName")}</a>
            <a href="gymball.html" class="px-3 py-2 rounded-xl bg-nova-surface font-bold text-xs text-nova-navy hover:text-nova-orange">⚡ ${t("ddGymName")}</a>
            <a href="tenis.html" class="px-3 py-2 rounded-xl bg-nova-surface font-bold text-xs text-nova-navy hover:text-nova-orange">🎾 ${t("ddTennisName")}</a>
          </div>
          <a href="fikstur.html" class="block px-3.5 py-2.5 rounded-xl font-bold text-sm text-slate-700 hover:bg-slate-50">${t("mobFixtures")}</a>
          <a href="haberler.html" class="block px-3.5 py-2.5 rounded-xl font-bold text-sm text-slate-700 hover:bg-slate-50">${t("mobNews")}</a>
          <a href="galeri.html" class="block px-3.5 py-2.5 rounded-xl font-bold text-sm text-slate-700 hover:bg-slate-50">${t("mobGallery")}</a>
          <a href="kurumsal.html" class="block px-3.5 py-2.5 rounded-xl font-bold text-sm text-slate-700 hover:bg-slate-50">${t("mobClub")}</a>
          <a href="on-kayit.html" class="block px-3.5 py-3 rounded-full font-extrabold text-sm text-center bg-nova-orange text-white shadow">${t("mobRegister")}</a>
        </div>
      </header>
    `;
  }

  // =========================================================================
  // 2. ÇİFT DİLLİ FOOTER + MİNİ MARŞ OYNATICI + MODAL KABUĞU
  // =========================================================================
  function renderFooter() {
    const mount = document.getElementById("nova-footer-mount");
    if (!mount) return;

    mount.innerHTML = `
      <a href="on-kayit.html" id="bottom-ticker" class="block bg-nova-orange text-white text-xs sm:text-[13px] py-2.5 overflow-hidden hover:bg-nova-orangeDark transition">
        <div class="nova-marquee-track items-center gap-12 font-bold">
          ${[1, 2, 3, 4].map(() => `
            <span class="whitespace-nowrap">${t("bottomTickerText")}</span>
          `).join("")}
        </div>
      </a>

      <footer class="nova-brush-reverse text-white pt-14 pb-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-9 border-b border-white/25">
            <div class="flex items-center gap-4">
              <div class="w-20 h-16 rounded-2xl bg-nova-navyDark/85 p-1 shadow-xl ring-2 ring-white/30">
                <img src="${DATA.club.logo}" alt="${t('clubFullSub')}" class="w-full h-full object-cover rounded-xl" />
              </div>
              <div>
                <div class="text-xl sm:text-2xl font-black tracking-wide">${isEn() ? "PRIME NOVA SC" : "PRIME NOVA SK"}</div>
                <div class="text-xs text-orange-200 font-bold tracking-widest uppercase">${t("footerBranchesList")}</div>
              </div>
            </div>

            <div class="text-3xl sm:text-5xl font-black tracking-tight text-white drop-shadow-md">${t("footerSlogan")}</div>

            <div class="text-xs sm:text-sm space-y-1 text-white/90 lg:text-right">
              <div class="font-extrabold text-orange-200 uppercase tracking-wider">${t("footerMainSponsorLabel")}</div>
              <div class="font-bold">${t("footerHallName")}</div>
              <div>${t("footerPhonePrefix")} <a href="tel:${DATA.club.phoneRaw}" class="underline font-extrabold hover:text-orange-200">${DATA.club.phoneDisplay}</a></div>
              <div><a href="${DATA.club.mapUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 underline text-orange-200 font-bold hover:text-white">${t("footerMapLink")}</a></div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-8 py-10 text-sm">
            <div class="space-y-2.5">
              <h4 class="font-black text-orange-200 uppercase text-xs tracking-widest mb-3">${t("footerCol1Title")}</h4>
              <ul class="space-y-2 font-semibold text-white/90">
                <li><a href="index.html" class="hover:text-orange-200 hover:underline">${t("navHome")}</a></li>
                <li><a href="haberler.html" class="hover:text-orange-200 hover:underline">${t("mobNews")}</a></li>
                <li><a href="basketbol.html" class="hover:text-orange-200 hover:underline">${t("footerLinkBasket")}</a></li>
                <li><a href="voleybol.html" class="hover:text-orange-200 hover:underline">${t("footerLinkVolley")}</a></li>
                <li><a href="gymball.html" class="hover:text-orange-200 hover:underline">${t("footerLinkGym")}</a></li>
                <li><a href="tenis.html" class="hover:text-orange-200 hover:underline">${t("footerLinkTennis")}</a></li>
                <li><a href="fikstur.html" class="hover:text-orange-200 hover:underline">${t("footerLinkFixtures")}</a></li>
              </ul>
            </div>

            <div class="space-y-2.5">
              <h4 class="font-black text-orange-200 uppercase text-xs tracking-widest mb-3">${t("footerCol2Title")}</h4>
              <ul class="space-y-2 font-semibold text-white/90">
                <li><a href="kurumsal.html#antrenorler" class="hover:text-orange-200 hover:underline">${t("ddCoaches")}</a></li>
                <li><a href="kurumsal.html#tuzuk" class="hover:text-orange-200 hover:underline">${t("footerLinkCharter")}</a></li>
                <li><a href="kurumsal.html#tarihce" class="hover:text-orange-200 hover:underline">${t("ddHistory")}</a></li>
                <li><a href="kurumsal.html#tesisler" class="hover:text-orange-200 hover:underline">${t("ddHall")}</a></li>
                <li><a href="kurumsal.html#sponsorlar" class="hover:text-orange-200 hover:underline">${t("ddSponsors")}</a></li>
                <li><a href="fikstur.html#takvim" class="hover:text-orange-200 hover:underline">${t("footerLinkCalendar")}</a></li>
                <li><a href="admin.html" class="hover:text-white hover:underline text-orange-200 font-extrabold">${t("footerLinkCms")}</a></li>
                <li><button type="button" data-open-nova-modal="wp-arch" class="hover:text-orange-200 hover:underline text-left">${t("footerLinkWpArch")}</button></li>
              </ul>
            </div>

            <div class="space-y-2.5">
              <h4 class="font-black text-orange-200 uppercase text-xs tracking-widest mb-3">${t("footerCol3Title")}</h4>
              <ul class="space-y-2 font-semibold text-white/90">
                <li><a href="galeri.html" class="hover:text-orange-200 hover:underline">${t("footerLinkGallery")}</a></li>
                <li><a href="on-kayit.html" class="hover:text-orange-200 hover:underline">${t("footerLinkRegForm")}</a></li>
                <li><a href="on-kayit.html#harita" class="hover:text-orange-200 hover:underline">${t("footerLinkMap")}</a></li>
                <li><button type="button" data-open-nova-modal="support" class="hover:text-orange-200 hover:underline text-left">${t("footerLinkSupport")}</button></li>
                <li><button type="button" data-open-nova-modal="membership" class="hover:text-orange-200 hover:underline text-left">${t("footerLinkMember")}</button></li>
                <li><button type="button" data-open-nova-modal="volunteer" class="hover:text-orange-200 hover:underline text-left">${t("footerLinkVol")}</button></li>
                <li><button type="button" data-open-nova-modal="anthem" class="hover:text-orange-200 hover:underline text-left">${t("footerLinkAnthem")}</button></li>
              </ul>
            </div>
          </div>

          <div class="pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80">
            <div>Copyright © 2026 <strong>${t("clubFullSub")}</strong>. ${t("footerCopyright")}</div>
            <div class="flex items-center gap-2.5">
              <a href="https://wa.me/${DATA.club.whatsappRaw}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-full bg-white text-nova-navy hover:bg-nova-orange hover:text-white font-extrabold transition shadow">${t("footerWaBtn")}</a>
              <a href="${DATA.club.mapUrl}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-full bg-white/15 hover:bg-white hover:text-nova-navy text-white font-bold transition">${t("footerLocBtn")}</a>
            </div>
          </div>
        </div>
      </footer>

      <div id="floatingPlayer" class="fixed bottom-4 right-4 z-40 bg-nova-navy text-white rounded-2xl shadow-2xl border border-nova-orange/60 px-3.5 py-2.5 flex items-center gap-3 max-w-[290px]">
        <button type="button" id="floatPlayBtn" class="w-9 h-9 rounded-full bg-nova-orange hover:bg-nova-orangeLight text-white flex items-center justify-center shrink-0 transition shadow" aria-label="Play/Pause">
          <i data-lucide="play" class="w-4 h-4"></i>
        </button>
        <div class="min-w-0 flex-1">
          <div class="text-[11px] font-extrabold truncate">${t("floatPlayerTitle")}</div>
          <div class="flex items-center gap-2 mt-1">
            <div id="floatSeekWrap" class="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer">
              <div id="floatSeekBar" class="h-full bg-nova-orange w-0"></div>
            </div>
            <span id="floatTimeLabel" class="text-[10px] font-mono text-slate-300">0:00</span>
          </div>
        </div>
        <button type="button" data-open-nova-modal="anthem" class="p-1.5 rounded-lg hover:bg-white/10 text-orange-200" title="${t('floatLyricsTip')}">
          <i data-lucide="file-text" class="w-4 h-4"></i>
        </button>
      </div>

      <div id="novaModalOverlay" class="hidden fixed inset-0 z-50 bg-nova-navyDark/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-slate-200">
          <div class="sticky top-0 bg-nova-navy text-white px-6 py-4 flex items-center justify-between rounded-t-3xl z-10">
            <div class="flex items-center gap-3 min-w-0">
              <img src="${DATA.club.logo}" alt="Nova" class="w-9 h-7 rounded object-cover border border-white/30 shrink-0" />
              <h3 id="novaModalTitle" class="font-extrabold text-sm sm:text-base truncate">${t("clubFullSub")}</h3>
            </div>
            <button type="button" id="novaModalClose" class="w-8 h-8 rounded-full bg-white/15 hover:bg-nova-orange flex items-center justify-center transition shrink-0" aria-label="Close">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
          <div id="novaModalBody" class="p-6 text-slate-700 text-sm leading-relaxed"></div>
        </div>
      </div>

      <div id="novaToast" class="hidden fixed bottom-20 right-4 z-50 bg-nova-navy text-white border-l-4 border-nova-orange px-5 py-3.5 rounded-xl shadow-2xl text-xs sm:text-sm font-bold max-w-sm"></div>
    `;
  }

  // =========================================================================
  // 3. ÇİFT DİLLİ MODALLAR & TOAST
  // =========================================================================
  let toastTimeout = null;
  function showToast(msg) {
    const el = document.getElementById("novaToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.add("hidden"), 3800);
  }

  function openModal(title, htmlContent) {
    const ov = document.getElementById("novaModalOverlay");
    const ti = document.getElementById("novaModalTitle");
    const bo = document.getElementById("novaModalBody");
    if (!ov || !ti || !bo) return;
    ti.textContent = title;
    bo.innerHTML = htmlContent;
    ov.classList.remove("hidden");
    if (window.lucide) window.lucide.createIcons();
  }

  function closeModal() {
    const ov = document.getElementById("novaModalOverlay");
    if (ov) ov.classList.add("hidden");
  }

  function openPresetModal(key) {
    const audio = ensureGlobalAudioElement();
    const locData = I18N.getLocalizedData();
    const en = isEn();

    if (key === "anthem") {
      openModal(en ? "Prime Nova Sports Club — Official Club Anthem" : "Prime Nova Spor Kulübü — Resmi Kulüp Marşı", `
        <div class="space-y-4">
          <div class="nova-brush-banner text-white p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <img src="${DATA.club.logo}" alt="Nova" class="w-14 h-12 rounded-xl object-cover border border-white/30" />
              <div>
                <div class="font-black text-base">${en ? "Champion Nova (Official Anthem)" : "Şampiyon Nova (Resmi Marş)"}</div>
                <div class="text-xs text-orange-200">${en ? "Prime Nova Sports Club • #WeOwnThePeak" : "Prime Nova Spor Kulübü • #ZirveBizim"}</div>
              </div>
            </div>
            <button type="button" id="modalAnthemToggle" class="px-5 py-2.5 rounded-full bg-white text-nova-navy font-extrabold text-xs hover:bg-nova-orange hover:text-white transition">
              ${!audio.paused ? (en ? "⏸ Pause" : "⏸ Duraklat") : (en ? "▶ Play Anthem" : "▶ Marşı Çal")}
            </button>
          </div>
          <div class="bg-nova-surface rounded-2xl p-5 max-h-80 overflow-y-auto whitespace-pre-line font-semibold text-nova-navy leading-relaxed text-center text-sm border border-slate-200">${locData.anthemLyrics}</div>
        </div>
      `);
      const btn = document.getElementById("modalAnthemToggle");
      if (btn) {
        btn.addEventListener("click", () => {
          toggleAudio();
          btn.textContent = !audio.paused ? (en ? "⏸ Pause" : "⏸ Duraklat") : (en ? "▶ Play Anthem" : "▶ Marşı Çal");
        });
      }
    } else if (key === "support") {
      openModal(en ? "Nova Special Supporter Pack Request Form" : "Nova Özel Destek Paketi Başvuru Formu", `
        <form id="modalSupportForm" class="space-y-4">
          <div class="flex items-center gap-4 bg-nova-surface p-3.5 rounded-2xl border border-slate-200">
            <img src="galeri/afis-2026-27-forma-destek-paketi.jpg" alt="Kit" class="w-20 h-16 rounded-xl object-cover" />
            <div>
              <div class="font-extrabold text-nova-navy">${en ? "2026–2027 Official Jersey & Supporter Set" : "2026-2027 Resmi Forma & Taraftar Koleksiyonu"}</div>
              <div class="text-xs text-slate-500">${en ? "Official Match Jersey + Metallic Owl Keychain + Club Scarf" : "Yeni Sezon Maç Forması + Baykuş Armalı Anahtarlık + Atkı"}</div>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input required type="text" placeholder="${en ? 'Full Name *' : 'Adınız Soyadınız *'}" class="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-nova-orange" />
            <select class="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-nova-orange">
              <option>${en ? "Jersey Size: M" : "Forma Bedeni: M"}</option><option>S</option><option>L</option><option>XL</option><option>${en ? "Youth (Ages 10–12)" : "Çocuk (10-12 Yaş)"}</option>
            </select>
          </div>
          <input required type="tel" placeholder="${en ? 'Phone Number *' : 'Telefon Numaranız *'}" class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-nova-orange" />
          <button type="submit" class="w-full py-3 rounded-full bg-nova-orange hover:bg-nova-navy text-white font-extrabold text-sm transition">${en ? "Submit Supporter Pack Request" : "Destek Paketi Talebini Kaydet"}</button>
        </form>
      `);
      document.getElementById("modalSupportForm").addEventListener("submit", (e) => {
        e.preventDefault();
        closeModal();
        showToast(en ? "Your Supporter Pack request has been received! Our team will contact you shortly." : "Nova Özel Destek Paketi talebiniz alındı! Ekibimiz sizinle iletişime geçecektir.");
      });
    } else if (key === "membership") {
      openModal(en ? "Prime Nova Supporter & Club Membership" : "Prime Nova Taraftar & Kulüp Üyeliği", `
        <form id="modalMemberForm" class="space-y-4">
          <p class="text-slate-600 text-xs sm:text-sm">${en ? "Join the Prime Nova Sports Club family and take your place at all home games and club events." : "Prime Nova Spor Kulübü ailesine katılarak tüm salon müsabakaları ve kulüp etkinliklerinde yerinizi alın."}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input required type="text" placeholder="${en ? 'Full Name *' : 'Ad Soyad *'}" class="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
            <input required type="tel" placeholder="${en ? 'Phone Number *' : 'Telefon *'}" class="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
          </div>
          <select class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm">
            <option>${en ? "Prime Nova Supporter Pass" : "Prime Nova Taraftar Kartı"}</option>
            <option>${en ? "Parent & Youth Academy Supporter" : "Veli & Altyapı Destek Üyeliği"}</option>
            <option>${en ? "General Assembly Membership Inquiry" : "Genel Kurul Üyelik Ön Başvurusu"}</option>
          </select>
          <button type="submit" class="w-full py-3 rounded-full bg-nova-navy hover:bg-nova-orange text-white font-extrabold text-sm transition">${en ? "Submit Membership Application" : "Üyelik Ön Başvurusunu Gönder"}</button>
        </form>
      `);
      document.getElementById("modalMemberForm").addEventListener("submit", (e) => {
        e.preventDefault();
        closeModal();
        showToast(en ? "Your membership application has been submitted!" : "Üyelik ön başvurunuz başarıyla alındı!");
      });
    } else if (key === "volunteer") {
      openModal(en ? "Join the Team Behind the Crest!" : "Bu Armaya Gönül Veren Büyük Ekibe Katıl!", `
        <form id="modalVolForm" class="space-y-4">
          <p class="text-slate-600 text-xs sm:text-sm">${en ? "Volunteer with our court operations, stats desk, and media crew during tournament days at Final Schools Sports Hall." : "Final Okulları Spor Salonu turnuva günlerinde saha organizasyonu, medya çekimi ve etkinlik ekibimizde gönüllü yer alın."}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input required type="text" placeholder="${en ? 'Full Name *' : 'Ad Soyad *'}" class="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
            <input required type="tel" placeholder="${en ? 'Phone Number *' : 'Telefon *'}" class="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
          </div>
          <select class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm">
            <option>${en ? "Hall & Tournament Operations Crew" : "Salon & Turnuva Organizasyon Ekibi"}</option>
            <option>${en ? "Photography, Video & Social Media Crew" : "Fotoğraf, Video & Sosyal Medya Ekibi"}</option>
            <option>${en ? "GYMball & Youth Festival Support Crew" : "GYMball & Çocuk Şenlikleri Destek Ekibi"}</option>
          </select>
          <button type="submit" class="w-full py-3 rounded-full bg-nova-orange hover:bg-nova-navy text-white font-extrabold text-sm transition">${en ? "Submit Volunteer Application" : "Gönüllü Başvurusunu Gönder"}</button>
        </form>
      `);
      document.getElementById("modalVolForm").addEventListener("submit", (e) => {
        e.preventDefault();
        closeModal();
        showToast(en ? "Volunteer application received — welcome aboard!" : "Gönüllü başvurunuz kaydedildi, aramıza hoş geldiniz!");
      });
    } else if (key === "wp-arch") {
      openModal(en ? "Theme & Sports Club Module Architecture" : "Tema & Spor Kulübü Modül Mimarisi", `
        <div class="space-y-3.5 text-xs sm:text-sm">
          <p class="text-slate-600">${en ? "Built on Astra/Kadence performance standards and 4 specialized sports club modules:" : "Sitemiz Astra/Kadence + Elementor hız prensipleri ve spor kulübüne özel 4 temel fonksiyonel modül yapısıyla tasarlanmıştır:"}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-2xl bg-nova-surface border border-slate-200"><strong class="text-nova-navy block mb-1">1. SportsPress</strong><a href="fikstur.html" class="text-nova-orange underline font-bold">${en ? "Fixtures & Branch Pages:" : "Fikstür & Branş Sayfaları:"}</a> ${en ? "Match score cards, quarter/set breakdowns, player profiles, and league tables." : "Maç skor kartları, çeyrek/set detayları, oyuncu profilleri ve lig puan durumu tabloları."}</div>
            <div class="p-3.5 rounded-2xl bg-nova-surface border border-slate-200"><strong class="text-nova-navy block mb-1">2. The Events Calendar</strong><a href="fikstur.html#takvim" class="text-nova-orange underline font-bold">${en ? "Hall & Tournament Calendar:" : "Salon & Turnuva Takvimi:"}</a> ${en ? "Final Schools Sports Hall schedules and special tournament days." : "Final Okulları Spor Salonu antrenman değişiklikleri ve özel turnuva günleri."}</div>
            <div class="p-3.5 rounded-2xl bg-nova-surface border border-slate-200"><strong class="text-nova-navy block mb-1">3. WPForms Registration</strong><a href="on-kayit.html" class="text-nova-orange underline font-bold">${en ? "Pre-Registration Portal:" : "Ön Kayıt Sayfası:"}</a> ${en ? "Full name, DOB, age group, height/weight, sport selection + WhatsApp/printable slip." : "Ad-soyad, doğum tarihi, yaş grubu, boy/kilo ve branş seçimi + WhatsApp/Belge çıktısı."}</div>
            <div class="p-3.5 rounded-2xl bg-nova-surface border border-slate-200"><strong class="text-nova-navy block mb-1">4. Modula Hybrid Gallery</strong><a href="galeri.html" class="text-nova-orange underline font-bold">${en ? "Media Gallery:" : "Galeri Sayfası:"}</a> ${en ? "Auto-loads from <code>galeri/</code> plus live file/folder import." : "<code>galeri/</code> klasöründen otomatik çekme + klasör/dosya seçerek albüme ekleme."}</div>
          </div>
        </div>
      `);
    }
  }

  // =========================================================================
  // 4. SES KONTROLLERİ
  // =========================================================================
  function toggleAudio() {
    const audio = ensureGlobalAudioElement();
    if (audio.paused) {
      audio.play().then(syncAudioUI).catch(() => showToast(isEn() ? "Click again to start audio playback." : "Marşı başlatmak için tekrar tıklayın."));
    } else {
      audio.pause();
      syncAudioUI();
    }
  }

  function syncAudioUI() {
    const audio = ensureGlobalAudioElement();
    const headerTxt = document.getElementById("headerAnthemText");
    const headerEq = document.getElementById("headerEq");
    const floatBtn = document.getElementById("floatPlayBtn");
    const seekBar = document.getElementById("floatSeekBar");
    const timeLbl = document.getElementById("floatTimeLabel");

    const playing = !audio.paused;
    if (headerTxt) headerTxt.textContent = playing ? t("anthemBtnPause") : t("anthemBtnPlay");
    if (headerEq) {
      headerEq.classList.toggle("hidden", !playing);
      headerEq.classList.toggle("inline-flex", playing);
      headerEq.classList.toggle("eq-playing", playing);
    }
    if (floatBtn) {
      floatBtn.innerHTML = playing
        ? '<i data-lucide="pause" class="w-4 h-4"></i>'
        : '<i data-lucide="play" class="w-4 h-4"></i>';
    }
    if (seekBar && audio.duration) {
      seekBar.style.width = Math.min(100, (audio.currentTime / audio.duration) * 100) + "%";
    }
    if (timeLbl) timeLbl.textContent = formatSec(audio.currentTime);
    if (window.lucide) window.lucide.createIcons();
  }

  function formatSec(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  // =========================================================================
  // 5. HİBRİT GALERİ DEPOSU
  // =========================================================================
  const DB_NAME = "PrimeNovaGalleryDB";
  const STORE_NAME = "mediaItems";

  function openGalleryDB() {
    return new Promise((resolve) => {
      if (!window.indexedDB) return resolve(null);
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  }

  async function getSavedUserMedia() {
    const db = await openGalleryDB();
    if (!db) return [];
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const rows = (req.result || []).map((r) => ({
          id: r.id,
          file: r.blob ? URL.createObjectURL(r.blob) : r.dataUrl,
          title: r.title,
          album: r.album,
          branch: r.branch || "Kulüp",
          date: r.date || (isEn() ? "Recently Added" : "Yeni Eklendi"),
          type: r.type,
          isUserAdded: true
        }));
        resolve(rows.reverse());
      };
      req.onerror = () => resolve([]);
    });
  }

  async function saveFilesToGalleryDB(fileList, albumChoice, branchChoice) {
    const files = Array.from(fileList || []).filter((f) =>
      f.type.startsWith("image/") || f.type.startsWith("video/") || /\.(jpg|jpeg|png|webp|gif|mp4|webm|mov)$/i.test(f.name)
    );
    if (!files.length) return [];

    const db = await openGalleryDB();
    const nowStr = new Date().toLocaleDateString(isEn() ? "en-US" : "tr-TR", { day: "2-digit", month: "long", year: "numeric" });
    const created = [];

    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const isVid = f.type.startsWith("video/") || /\.(mp4|webm|mov)$/i.test(f.name);
      const nameClean = f.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ");
      let detectedAlbum = albumChoice || "Müsabakalar";
      if (!albumChoice || albumChoice === "auto") {
        if (/antrenman|idman|gelisim|kort|train/i.test(nameClean)) detectedAlbum = "Antrenmanlar";
        else if (/afis|poster|forma|kampanya/i.test(nameClean)) detectedAlbum = "Turnuva Afişleri";
        else detectedAlbum = "Müsabakalar";
      }

      const record = {
        id: "usr_" + Date.now() + "_" + i + "_" + Math.random().toString(36).slice(2, 6),
        blob: f,
        title: nameClean,
        album: detectedAlbum,
        branch: branchChoice || "Kulüp",
        date: nowStr,
        type: isVid ? "video" : "image"
      };

      if (db) {
        await new Promise((res) => {
          const tx = db.transaction(STORE_NAME, "readwrite");
          tx.objectStore(STORE_NAME).put(record);
          tx.oncomplete = () => res();
          tx.onerror = () => res();
        });
      }

      created.push({
        id: record.id,
        file: URL.createObjectURL(f),
        title: record.title,
        album: record.album,
        branch: record.branch,
        date: record.date,
        type: record.type,
        isUserAdded: true
      });
    }
    return created;
  }

  async function clearSavedUserMedia() {
    const db = await openGalleryDB();
    if (!db) return;
    await new Promise((res) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => res();
      tx.onerror = () => res();
    });
  }

  async function loadAllGalleryItems() {
    const folderItems = Array.isArray(window.NOVA_GALLERY_FILES) ? window.NOVA_GALLERY_FILES : [];
    const userItems = await getSavedUserMedia();
    return [...userItems, ...folderItems].map(I18N.localizeGalleryItem);
  }

  // =========================================================================
  // 6. TAM ÇİFT DİLLİ BRANŞ SAYFASI RENDER MOTORU
  // =========================================================================
  function renderDedicatedBranchPage(branchKey) {
    const root = document.getElementById("branch-page-root");
    if (!root) return;
    const locData = I18N.getLocalizedData();
    const b = locData.branches[branchKey];
    const spKey = b.spKey || DATA.branches[branchKey].name;
    const sp = locData.sportsPress[spKey];
    const formBranchVal = b.formValue || DATA.branches[branchKey].name;
    const en = isEn();

    document.title = en
      ? `${b.name} Department | Prime Nova Sports Club`
      : `${b.name} Şubesi | Prime Nova Spor Kulübü`;

    root.innerHTML = `
      <section class="relative overflow-hidden nova-brush-banner text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-4">
            <div class="flex flex-wrap items-center gap-2 text-xs font-extrabold">
              <a href="index.html" class="text-orange-200 hover:underline">${t("navHome")}</a>
              <span class="text-white/50">/</span>
              <span class="px-3 py-1 rounded-full bg-nova-orange text-white uppercase tracking-wider">${b.badge}</span>
            </div>
            <h1 class="text-3xl sm:text-5xl font-black tracking-tight">Prime Nova ${b.name} ${t("branchPageSuffix")}</h1>
            <p class="text-orange-200 font-bold text-sm sm:text-base">${b.tagline}</p>
            <p class="text-white/85 text-sm sm:text-base leading-relaxed max-w-2xl">${b.description}</p>

            <div class="flex flex-wrap gap-3 pt-2">
              <a href="on-kayit.html?brans=${encodeURIComponent(formBranchVal)}" class="px-6 py-3 rounded-full bg-nova-orange hover:bg-white hover:text-nova-navy text-white font-extrabold text-xs sm:text-sm transition shadow-lg">
                ${b.name} ${t("branchPreRegBtnSuffix")}
              </a>
              <a href="#kadro" class="px-6 py-3 rounded-full border-2 border-white/80 hover:bg-white/15 text-white font-bold text-xs sm:text-sm transition">
                ${t("teamRostersBtn")}
              </a>
              <a href="#program" class="px-6 py-3 rounded-full border-2 border-orange-300/70 text-orange-100 hover:bg-white/15 font-bold text-xs sm:text-sm transition">
                ${t("trainingHoursBtn")}
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="relative rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/20 h-64 sm:h-80 bg-nova-navyDark">
              <img src="${b.heroImg}" onerror="this.onerror=null;this.src='${b.fallbackImg}'" alt="${b.name}" class="w-full h-full object-cover" />
              <div class="absolute bottom-3 left-3 right-3 bg-nova-navyDark/85 backdrop-blur-md rounded-2xl p-3.5 border border-white/15">
                <div class="text-[11px] font-extrabold text-nova-orange uppercase">${t("techLeadLabel")}</div>
                <div class="text-xs sm:text-sm font-bold text-white mt-0.5">${b.headCoach}</div>
                <div class="text-[11px] text-slate-300">${b.assistantCoach}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="bg-white border-b border-slate-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
          <span class="text-xs font-extrabold text-slate-500 uppercase tracking-wider shrink-0">${t("allBranchPagesLabel")}</span>
          <div class="flex items-center gap-2 shrink-0">
            ${Object.values(locData.branches).map((item) => `
              <a href="${item.pageUrl}" class="px-4 py-1.5 rounded-full text-xs font-extrabold transition ${item.key === branchKey ? 'bg-nova-orange text-white shadow' : 'bg-nova-surface text-nova-navy hover:bg-nova-navy hover:text-white'}">${item.name}</a>
            `).join("")}
          </div>
        </div>
      </div>

      <section class="py-14 ksk-chevron-bg border-b border-slate-200/80">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="mb-8">
            <span class="text-xs font-extrabold text-nova-orange uppercase tracking-widest">${t("subTeamsBadge")}</span>
            <h2 class="text-2xl sm:text-3xl font-black text-nova-navy mt-1">${b.name} ${t("subTeamsSuffix")}</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${b.subTeams.map((st, idx) => `
              <div class="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/90 hover:shadow-xl transition flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-full ${idx === 0 ? 'bg-nova-orange text-white' : 'bg-nova-navy text-white'} text-[11px] font-extrabold">${st.ageRange}</span>
                    <span class="text-[11px] font-bold text-nova-orange text-right">${st.league}</span>
                  </div>
                  <h3 class="text-lg font-black text-nova-navy">${st.name}</h3>
                  <p class="text-sm text-slate-600 mt-2 leading-relaxed">${st.summary}</p>
                </div>
                <div class="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-500">${t("hallShortLabel")}</span>
                  <a href="on-kayit.html?brans=${encodeURIComponent(formBranchVal)}" class="text-xs font-extrabold text-nova-orange hover:underline">${t("applyNowLink")}</a>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section id="kadro" class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div class="lg:col-span-7">
            <div class="flex items-center justify-between gap-3 mb-5">
              <div>
                <span class="text-xs font-extrabold text-nova-orange uppercase tracking-widest">${t("spPlayerBadge")}</span>
                <h2 class="text-2xl sm:text-3xl font-black text-nova-navy mt-0.5">${t("teamRosterTitle")}</h2>
              </div>
            </div>

            <div class="overflow-x-auto rounded-3xl border border-slate-200 shadow-sm bg-white">
              <table class="w-full text-left text-xs sm:text-sm">
                <thead class="bg-nova-navy text-white text-xs uppercase">
                  <tr>
                    <th class="px-4 py-3.5">#</th>
                    <th class="px-4 py-3.5">${t("thAthlete")}</th>
                    <th class="px-4 py-3.5">${t("thPosition")}</th>
                    <th class="px-4 py-3.5">${t("thHeight")}</th>
                    <th class="px-4 py-3.5">${t("thStats")}</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${b.roster.map((p) => `
                    <tr class="hover:bg-orange-50/50 transition cursor-pointer" data-player-modal='${JSON.stringify(p).replace(/'/g, "&#39;")}'>
                      <td class="px-4 py-3.5"><span class="inline-flex items-center justify-center min-w-[32px] h-8 px-2 rounded-lg bg-nova-orange text-white font-black text-xs">${p.no}</span></td>
                      <td class="px-4 py-3.5">
                        <div class="font-extrabold text-nova-navy">${p.name}</div>
                        <div class="text-[11px] text-slate-500">${p.team}</div>
                      </td>
                      <td class="px-4 py-3.5 font-semibold text-slate-700">${p.pos}</td>
                      <td class="px-4 py-3.5 text-slate-600">${p.height} <span class="text-[11px] text-slate-400">(${p.birth})</span></td>
                      <td class="px-4 py-3.5">
                        <div class="font-bold text-nova-navy text-xs">${p.stats}</div>
                        <span class="inline-block mt-0.5 px-2 py-0.5 rounded bg-orange-100 text-nova-orangeDark text-[10px] font-extrabold">${p.role}</span>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>

          <div id="program" class="lg:col-span-5 space-y-5">
            <div>
              <span class="text-xs font-extrabold text-nova-orange uppercase tracking-widest">${t("ecHoursBadge")}</span>
              <h2 class="text-2xl sm:text-3xl font-black text-nova-navy mt-0.5">${t("weeklyHoursTitle")}</h2>
            </div>

            <div class="space-y-3">
              ${b.schedule.map((s) => `
                <div class="rounded-2xl border border-slate-200 bg-white/95 p-4 hover:border-nova-orange transition shadow-sm">
                  <div class="flex items-center justify-between gap-2">
                    <span class="px-3 py-1 rounded-full bg-nova-navy text-white text-xs font-extrabold">${s.day}</span>
                    <span class="px-3 py-1 rounded-full bg-nova-orange text-white text-xs font-black">${s.time}</span>
                  </div>
                  <div class="font-extrabold text-nova-navy text-sm mt-2.5">${s.group}</div>
                  <div class="text-xs text-slate-600 mt-0.5">${s.focus}</div>
                  <div class="text-[11px] text-slate-500 mt-2 flex items-center justify-between">
                    <span>📍 ${s.venue}</span>
                    <a href="${DATA.club.mapUrl}" target="_blank" rel="noopener noreferrer" class="text-nova-orange font-bold hover:underline">${t("mapShortLink")}</a>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="py-16 bg-nova-surface border-t border-slate-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span class="text-xs font-extrabold text-nova-orange uppercase tracking-widest">${t("branchFixtureBadge")}</span>
              <h2 class="text-2xl sm:text-3xl font-black text-nova-navy mt-0.5">${sp.leagueName}</h2>
            </div>
            <a href="fikstur.html" class="text-xs font-extrabold text-nova-navy hover:text-nova-orange underline">${t("seeClubFixtureLink")}</a>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div class="lg:col-span-5 space-y-3.5">
              <h3 class="text-xs font-black uppercase tracking-wider text-slate-500">${t("recentMatchesTitle")}</h3>
              ${sp.playedMatches.map((m) => `
                <div class="rounded-2xl bg-nova-navy text-white p-4 shadow-md border-l-4 border-nova-orange">
                  <div class="flex items-center justify-between text-[11px] text-orange-200 font-bold mb-2">
                    <span>${m.date} • ${m.venue}</span>
                    <span class="px-2 py-0.5 rounded bg-nova-orange text-white font-extrabold">${m.status}</span>
                  </div>
                  <div class="flex items-center justify-between gap-3">
                    <span class="font-extrabold text-sm">${m.home}</span>
                    <span class="sp-score-pill px-3 py-1 rounded-xl font-black text-sm text-white shrink-0">${m.score}</span>
                    <span class="font-extrabold text-sm text-right">${m.away}</span>
                  </div>
                  <div class="text-[11px] text-slate-300 mt-2">${t("detailPrefix")} ${m.periods}</div>
                </div>
              `).join("")}
            </div>

            <div class="lg:col-span-7">
              <h3 class="text-xs font-black uppercase tracking-wider text-slate-500 mb-3.5">${t("currentStandingsTitle")}</h3>
              <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table class="w-full text-left text-xs sm:text-sm">
                  <thead class="bg-nova-navy text-white text-xs uppercase">
                    <tr>
                      <th class="px-4 py-3">#</th>
                      <th class="px-4 py-3">${t("thTeam")}</th>
                      <th class="px-3 py-3 text-center">${t("thPlayed")}</th>
                      <th class="px-3 py-3 text-center">${t("thWon")}</th>
                      <th class="px-3 py-3 text-center">${t("thLost")}</th>
                      <th class="px-3 py-3 text-center">${t("thDiffLong")}</th>
                      <th class="px-4 py-3 text-center">${t("thPtsLong")}</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${sp.standings.map((r) => `
                      <tr class="${r.highlight ? 'bg-orange-50 font-extrabold text-nova-navy' : 'text-slate-700'}">
                        <td class="px-4 py-3 font-black">${r.pos}</td>
                        <td class="px-4 py-3">${r.highlight ? '🦉 ' : ''}${r.team}</td>
                        <td class="px-3 py-3 text-center">${r.o}</td>
                        <td class="px-3 py-3 text-center text-emerald-700 font-bold">${r.g}</td>
                        <td class="px-3 py-3 text-center text-rose-600">${r.m}</td>
                        <td class="px-3 py-3 text-center text-xs">${r.av}</td>
                        <td class="px-4 py-3 text-center font-black text-nova-orange">${r.p}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    root.querySelectorAll("[data-player-modal]").forEach((row) => {
      row.addEventListener("click", () => {
        try {
          const p = JSON.parse(row.getAttribute("data-player-modal"));
          openModal(en ? `${p.name} — Player / Squad Profile` : `${p.name} — Oyuncu / Grup Profili`, `
            <div class="space-y-4">
              <div class="flex items-center gap-4 bg-nova-navy text-white p-4 rounded-2xl">
                <div class="w-14 h-14 rounded-2xl bg-nova-orange flex items-center justify-center font-black text-xl">${p.no}</div>
                <div>
                  <div class="text-lg font-black">${p.name}</div>
                  <div class="text-xs text-orange-200 font-bold">${p.team} • ${p.pos}</div>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                <div class="p-3 rounded-xl bg-nova-surface border border-slate-200"><span class="text-slate-500 block text-xs">${en ? "Height / Equipment" : "Boy / Ekipman"}</span><strong class="text-nova-navy">${p.height}</strong></div>
                <div class="p-3 rounded-xl bg-nova-surface border border-slate-200"><span class="text-slate-500 block text-xs">${en ? "Birth Year / Age" : "Doğum Yılı / Yaş"}</span><strong class="text-nova-navy">${p.birth}</strong></div>
                <div class="p-3 rounded-xl bg-nova-surface border border-slate-200"><span class="text-slate-500 block text-xs">${en ? "Performance / Status" : "Performans / Durum"}</span><strong class="text-nova-orange">${p.stats}</strong></div>
                <div class="p-3 rounded-xl bg-nova-surface border border-slate-200"><span class="text-slate-500 block text-xs">${en ? "Squad Role" : "Kadro Rolü"}</span><strong class="text-nova-navy">${p.role}</strong></div>
              </div>
            </div>
          `);
        } catch (_) {}
      });
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // =========================================================================
  // 7. KABUK ETKİLEŞİM BAĞLANTILARI & DİL GEÇİŞİ
  // =========================================================================
  function bindShellEvents() {
    const mobToggle = document.getElementById("mobileNavToggle");
    const mobPanel = document.getElementById("mobileNavPanel");
    if (mobToggle && mobPanel) {
      mobToggle.addEventListener("click", () => mobPanel.classList.toggle("hidden"));
    }

    document.querySelectorAll("[data-dropdown-btn]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const wrap = btn.closest(".nav-dropdown");
        document.querySelectorAll(".nav-dropdown").forEach((d) => {
          if (d !== wrap) d.classList.remove("open");
        });
        if (wrap) wrap.classList.toggle("open");
      });
    });

    const closeBtn = document.getElementById("novaModalClose");
    const overlay = document.getElementById("novaModalOverlay");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (overlay) overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });

    const audio = ensureGlobalAudioElement();
    const headerAnthemBtn = document.getElementById("headerAnthemBtn");
    const floatPlayBtn = document.getElementById("floatPlayBtn");
    const seekWrap = document.getElementById("floatSeekWrap");

    if (headerAnthemBtn) headerAnthemBtn.addEventListener("click", toggleAudio);
    if (floatPlayBtn) floatPlayBtn.addEventListener("click", toggleAudio);
    if (seekWrap) {
      seekWrap.addEventListener("click", (e) => {
        const rect = seekWrap.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        if (audio.duration) audio.currentTime = ratio * audio.duration;
      });
    }

    const btnTr = document.getElementById("btnLangTr");
    const btnEn = document.getElementById("btnLangEn");
    if (btnTr) btnTr.addEventListener("click", () => setLanguage("tr", false));
    if (btnEn) btnEn.addEventListener("click", () => setLanguage("en", false));

    syncAudioUI();
  }

  function setLanguage(lang, silent) {
    try { localStorage.setItem("nova_lang", lang); } catch (_) {}
    renderHeader();
    renderFooter();
    bindShellEvents();

    const branchBodyAttr = document.body.getAttribute("data-branch-page");
    if (branchBodyAttr && DATA.branches[branchBodyAttr]) {
      renderDedicatedBranchPage(branchBodyAttr);
    }

    I18N.applyDomTranslations();
    window.dispatchEvent(new CustomEvent("nova:lang-changed", { detail: { lang } }));
    if (window.lucide) window.lucide.createIcons();
    if (!silent) showToast(t("toastLangChanged"));
  }

  document.addEventListener("DOMContentLoaded", () => {
    const audio = ensureGlobalAudioElement();
    audio.addEventListener("timeupdate", syncAudioUI);
    audio.addEventListener("ended", syncAudioUI);

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-dropdown")) {
        document.querySelectorAll(".nav-dropdown").forEach((d) => d.classList.remove("open"));
      }
      const trigger = e.target.closest("[data-open-nova-modal]");
      if (trigger) {
        e.preventDefault();
        openPresetModal(trigger.getAttribute("data-open-nova-modal"));
      }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

    setLanguage(I18N.getLang(), true);
  });

  window.NOVA_UI = {
    showToast,
    openModal,
    closeModal,
    loadAllGalleryItems,
    saveFilesToGalleryDB,
    clearSavedUserMedia,
    setLanguage
  };
})();
