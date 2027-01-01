(() => {
  const body = document.body;
  const cloneRoot = document.getElementById('cloneRoot');
  const redesignRoot = document.getElementById('redesignRoot');
  const proposalRoot = document.getElementById('proposalRoot');
  const findingsDrawer = document.getElementById('findingsDrawer');

  function setMode(mode) {
    document.querySelectorAll('.mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
    body.setAttribute('data-mode', mode);
    cloneRoot.style.display = (mode === 'clone' || mode === 'audit') ? 'block' : 'none';
    redesignRoot.style.display = mode === 'redesign' ? 'flex' : 'none';
    proposalRoot.style.display = mode === 'proposal' ? 'block' : 'none';

    if (mode === 'audit') {
      findingsDrawer.classList.add('open');
    }
    if (history.replaceState) {
      history.replaceState(null, '', '#' + mode);
    }
  }

  // 1. Mode Switcher (Clone / Audit / Redesign / Proposal)
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  const propJumpRedesign = document.getElementById('propJumpRedesign');
  if (propJumpRedesign) {
    propJumpRedesign.addEventListener('click', () => setMode('redesign'));
  }

  // Support direct hash links (#redesign, #proposal, #audit, #clone)
  const initialHash = location.hash.replace('#', '');
  if (['clone', 'audit', 'redesign', 'proposal'].includes(initialHash)) {
    setMode(initialHash);
  }

  // 2. Viewport Switcher (Desktop 1280 / Tablet 768 / Mobile 375)
  document.querySelectorAll('.vp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.vp-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      body.setAttribute('data-viewport', btn.dataset.vp);
    });
  });

  // 3. Findings Drawer
  document.getElementById('toggleFindingsBtn').addEventListener('click', () => {
    findingsDrawer.classList.toggle('open');
  });
  document.getElementById('closeFindingsBtn').addEventListener('click', () => {
    findingsDrawer.classList.remove('open');
  });

  // 4. User Dropdown (Clone)
  const userBtn = document.getElementById('userDropdownBtn');
  const userMenu = document.getElementById('userDropdownMenu');
  userBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    userMenu.classList.toggle('open');
  });
  document.addEventListener('click', () => userMenu.classList.remove('open'));

  // 5. Sidebar Controls (Mini & Expand/Collapse All)
  const pageSidebar = document.getElementById('pageSidebar');
  document.getElementById('toggleMiniSidebar').addEventListener('click', () => {
    pageSidebar.classList.toggle('mini');
  });

  document.getElementById('mobileMenuToggle').addEventListener('click', () => {
    pageSidebar.classList.toggle('mobile-open');
  });

  document.getElementById('rdMobileDrawerBtn').addEventListener('click', () => {
    document.getElementById('rdSidebar').classList.toggle('open');
  });

  let allExpanded = false;
  document.getElementById('toggleAllGroups').addEventListener('click', () => {
    allExpanded = !allExpanded;
    document.querySelectorAll('.group-item').forEach((grp) => {
      const title = grp.querySelector('.group-title');
      const menu = grp.querySelector('.group-menu');
      title.classList.toggle('close-mn', !allExpanded);
      menu.style.display = allExpanded ? 'block' : 'none';
    });
  });

  // Group Header Toggle
  document.querySelectorAll('.group-title').forEach((title) => {
    title.addEventListener('click', () => {
      const menu = title.nextElementSibling;
      const isHidden = menu.style.display === 'none';
      menu.style.display = isHidden ? 'block' : 'none';
      title.classList.toggle('close-mn', !isHidden);
    });
  });

  // Sub-menu Accordion Toggle
  document.querySelectorAll('.parent-toggle').forEach((toggle) => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const li = toggle.parentElement;
      const sub = toggle.nextElementSibling;
      const isOpen = li.classList.contains('show-mn');
      li.classList.toggle('show-mn', !isOpen);
      if (sub) {
        sub.style.display = isOpen ? 'none' : 'block';
      }
    });
  });

  // 6. Tab Creation on Leaf Menu Click
  const tablist = document.getElementById('tablist');
  const paneDashboard = document.getElementById('pane-dashboard');
  const paneDynamic = document.getElementById('pane-dynamic');
  const dynTitle = document.getElementById('dynTitle');
  const dynUrl = document.getElementById('dynUrl');

  function activateTab(tabKey, title, url) {
    tablist.querySelectorAll('li').forEach((li) => li.classList.remove('active_tabs'));
    const existing = tablist.querySelector(`li[data-tab="${tabKey}"]`);
    if (existing) {
      existing.classList.add('active_tabs');
    } else {
      const li = document.createElement('li');
      li.className = 'nav-item active_tabs';
      li.dataset.tab = tabKey;
      li.innerHTML = `<a class="nav-link">${title} <span class="tab-close-btn" title="Đóng tab">&times;</span></a>`;
      li.querySelector('.tab-close-btn').addEventListener('click', (ev) => {
        ev.stopPropagation();
        li.remove();
        activateTab('dashboard', 'Dashboard', '/HeThong/Dashboard');
      });
      li.addEventListener('click', () => activateTab(tabKey, title, url));
      tablist.appendChild(li);
    }

    if (tabKey === 'dashboard') {
      paneDashboard.style.display = 'block';
      paneDynamic.style.display = 'none';
    } else {
      paneDashboard.style.display = 'none';
      paneDynamic.style.display = 'block';
      dynTitle.textContent = title;
      dynUrl.textContent = url || `/ChucNang/${tabKey}`;
    }
  }

  tablist.querySelector('li[data-tab="dashboard"]').addEventListener('click', () => {
    activateTab('dashboard', 'Dashboard', '/HeThong/Dashboard');
  });

  document.querySelectorAll('.leaf-link').forEach((link) => {
    link.addEventListener('click', () => {
      const id = link.dataset.id;
      const title = link.dataset.title || link.textContent.trim();
      activateTab(`tab-${id}`, title, `/HeThong/Module/${id}`);
    });
  });

  // 7. Pin / Unpin Sync with Header Top Bar
  const pinnedTopBar = document.getElementById('pinnedTopBar');
  document.querySelectorAll('.submit-pin-menu').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const title = btn.dataset.title;
      const isPinned = btn.classList.toggle('pinned');
      const existingTop = pinnedTopBar.querySelector(`li[data-id="${id}"]`);

      if (isPinned && !existingTop) {
        const li = document.createElement('li');
        li.className = 'item-menu-pinned';
        li.dataset.id = id;
        li.innerHTML = `<a href="javascript:;"><i class="fa fa-thumb-tack"></i> ${title}</a>`;
        li.addEventListener('click', () => activateTab(`tab-${id}`, title, `/HeThong/Module/${id}`));
        pinnedTopBar.appendChild(li);
      } else if (!isPinned && existingTop) {
        existingTop.remove();
      }
    });
  });

  // 8. Mode 3 Live Search Filter (Ctrl+K) & Quick Action Modal
  const rdSearchInput = document.getElementById('rdSearchInput');
  if (rdSearchInput) {
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMode('redesign');
        rdSearchInput.focus();
      }
    });
    rdSearchInput.addEventListener('input', () => {
      const q = rdSearchInput.value.trim().toLowerCase();
      document.querySelectorAll('.rd-nav-item').forEach((item) => {
        item.style.display = !q || item.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
      });
      document.querySelectorAll('.rd-class-item').forEach((card) => {
        card.style.display = !q || card.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
      });
    });
  }

  const rdQuickModal = document.getElementById('rdQuickModal');
  const rdModalTitle = document.getElementById('rdModalTitle');
  const rdModalBody = document.getElementById('rdModalBody');
  const rdModalClose = document.getElementById('rdModalClose');

  if (rdQuickModal) {
    rdModalClose.addEventListener('click', () => (rdQuickModal.style.display = 'none'));
    rdQuickModal.addEventListener('click', (e) => {
      if (e.target === rdQuickModal) rdQuickModal.style.display = 'none';
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') rdQuickModal.style.display = 'none';
    });

    document.querySelectorAll('.rd-act-btn, .rd-btn-primary, .rd-btn-secondary').forEach((btn) => {
      if (btn.id === 'propJumpRedesign' || btn.getAttribute('onclick')) return;
      btn.addEventListener('click', () => {
        const label = btn.textContent.trim();
        rdModalTitle.textContent = `Thao tác 1-Click: ${label}`;
        rdModalBody.innerHTML = `
          <p><strong>Chức năng mở trực tiếp từ Dashboard</strong> — không cần đi qua 4 tầng menu hay lọc lại Học kỳ / Lớp học phần.</p>
          <p style="margin-top:8px;color:#0B3C8C;font-weight:600;">Trạng thái: Sẵn sàng thao tác ngay trên máy tính &amp; điện thoại.</p>
        `;
        rdQuickModal.style.display = 'flex';
      });
    });
  }
})();
