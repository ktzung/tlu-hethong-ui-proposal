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
        if (label.includes('Điểm danh')) {
          switchRdTab('attendance');
          return;
        }
        if (label.includes('Điểm TK') || label.includes('Mở ngay')) {
          switchRdTab('grades-lhp');
          return;
        }
        if (label.includes('DSSV')) {
          switchRdTab('handbook');
          return;
        }
        if (label.includes('dạy bù')) {
          switchRdTab('makeup');
          return;
        }
        rdModalTitle.textContent = `Thao tác 1-Click: ${label}`;
        rdModalBody.innerHTML = `
          <p><strong>Chức năng mở trực tiếp từ Dashboard</strong> — không cần đi qua 4 tầng menu hay lọc lại Học kỳ / Lớp học phần.</p>
          <p style="margin-top:8px;color:#0B3C8C;font-weight:600;">Trạng thái: Sẵn sàng thao tác ngay trên máy tính &amp; điện thoại.</p>
        `;
        rdQuickModal.style.display = 'flex';
      });
    });
  }

  // 9. All 9 Sidebar Tabs in Mode 3 (Redesign)
  const rdOverviewEl = document.getElementById('rd-view-overview');
  const rdDynamicEl = document.getElementById('rd-view-dynamic');

  const rdTabTemplates = {
    schedule: `
      <div class="rd-welcome-bar">
        <div>
          <h2>Lịch giảng dạy tuần</h2>
          <p>Tuần 18 (28/12/2026 – 03/01/2027) · Học kỳ 2 (2026–2027)</p>
        </div>
        <button class="rd-btn-secondary" data-jump="makeup">Đề xuất dạy bù / dạy thay</button>
      </div>
      <div class="rd-subview-card">
        <div class="rd-table-wrap">
          <table class="rd-table">
            <thead>
              <tr><th>Thứ / Ngày</th><th>Ca / Tiết</th><th>Học phần &amp; Lớp</th><th>Phòng</th><th>Thao tác nhanh</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Thứ Hai</strong><br><small>28/12</small></td><td>Tiết 1–3</td><td><strong>CSE481</strong> · Công nghệ phần mềm (65CNTT1)</td><td>305-A2</td><td><button class="rd-act-btn" data-jump="attendance">Điểm danh</button></td></tr>
              <tr><td><strong>Thứ Tư</strong><br><small>30/12</small></td><td>Tiết 4–6</td><td><strong>CSE485</strong> · Phân tích &amp; Thiết kế HT (65HTTT2)</td><td>201-C1</td><td><button class="rd-act-btn" data-jump="attendance">Điểm danh</button></td></tr>
              <tr><td><strong>Thứ Sáu</strong><br><small>01/01</small></td><td>Tiết 1–3<br>Tiết 7–9</td><td><strong>CSE481</strong> (65CNTT1)<br><strong>CSE485</strong> (65HTTT2)</td><td>305-A2<br>201-C1</td><td><button class="rd-act-btn" data-jump="grades-lhp">Nhập điểm</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    attendance: `
      <div class="rd-welcome-bar">
        <div>
          <h2>Điểm danh nhanh bằng QR Code</h2>
          <p>Chọn lớp học phần đang giảng dạy để phát mã QR điểm danh trực tiếp trên lớp</p>
        </div>
      </div>
      <div class="rd-subview-card">
        <div class="rd-filter-bar">
          <select class="rd-select">
            <option>CSE481 · Công nghệ phần mềm (65CNTT1) — Tiết 1–3</option>
            <option>CSE485 · Phân tích &amp; Thiết kế HT (65HTTT2) — Tiết 7–9</option>
          </select>
          <span class="rd-tag tag-info">Đang mở điểm danh · Còn 08:45</span>
        </div>
        <div class="rd-qr-grid">
          <div class="rd-qr-box">
            <svg width="88" height="88" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v7h-6M14 20h3"/></svg>
            <strong>MÃ QR ĐIỂM DANH</strong>
            <small>Phòng 305-A2</small>
          </div>
          <div>
            <p style="margin:0 0 10px;"><strong>Sĩ số có mặt:</strong> 47 / 52 sinh viên (90.4%)</p>
            <div class="rd-progress-track" style="margin-bottom:14px;"><div class="rd-progress-fill" style="width:90.4%;"></div></div>
            <p style="margin:0;color:#475569;font-size:13px;">Sinh viên quét mã trên ứng dụng TLU-Digi để xác nhận có mặt theo thời gian thực. Giảng viên có thể kết thúc hoặc điểm danh thủ công bên dưới.</p>
          </div>
        </div>
      </div>
    `,
    'grades-lhp': `
      <div class="rd-welcome-bar">
        <div>
          <h2>Nhập điểm Lớp học phần</h2>
          <p>Truy cập thẳng bảng điểm thường kỳ / quá trình mà không cần qua 4 tầng menu</p>
        </div>
        <button class="rd-btn-primary">Lưu bảng điểm</button>
      </div>
      <div class="rd-subview-card">
        <div class="rd-filter-bar">
          <select class="rd-select"><option>CSE481 · Công nghệ phần mềm (65CNTT1)</option><option>CSE485 · PTTK Hệ thống (65HTTT2)</option></select>
          <select class="rd-select"><option>Điểm thường kỳ (QT)</option><option>Điểm cuối kỳ (CK)</option></select>
          <span class="rd-tag tag-warn">Hạn nộp: 15/01/2027</span>
        </div>
        <div class="rd-table-wrap">
          <table class="rd-table">
            <thead><tr><th>STT</th><th>Mã SV</th><th>Họ và tên</th><th>Chuyên cần</th><th>Kiểm tra</th><th>TB Quá trình</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>2351170012</td><td>Nguyễn Minh Anh</td><td><input class="rd-grade-input" value="9.0" /></td><td><input class="rd-grade-input" value="8.5" /></td><td><strong>8.7</strong></td></tr>
              <tr><td>2</td><td>2351170045</td><td>Trần Quốc Bảo</td><td><input class="rd-grade-input" value="8.0" /></td><td><input class="rd-grade-input" value="7.5" /></td><td><strong>7.7</strong></td></tr>
              <tr><td>3</td><td>2351170089</td><td>Lê Thị Hương Giang</td><td><input class="rd-grade-input" value="10" /></td><td><input class="rd-grade-input" value="9.0" /></td><td><strong>9.4</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    'grades-exam': `
      <div class="rd-welcome-bar">
        <div><h2>Nhập điểm thi / Túi bài thi</h2><p>Quản lý chấm thi theo lịch thi và thống nhất điểm túi bài thi</p></div>
      </div>
      <div class="rd-subview-card">
        <div class="rd-table-wrap">
          <table class="rd-table">
            <thead><tr><th>Mã túi</th><th>Học phần</th><th>Số bài</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
            <tbody>
              <tr><td><strong>TUI-2026-041</strong></td><td>Nhập môn Trí tuệ nhân tạo</td><td>48</td><td><span class="rd-tag tag-warn">Chờ thống nhất</span></td><td><button class="rd-act-btn" data-jump="grades-lhp">Nhập điểm túi</button></td></tr>
              <tr><td><strong>TUI-2026-018</strong></td><td>Cấu trúc dữ liệu &amp; Giải thuật</td><td>55</td><td><span class="rd-tag tag-info">Đã khóa điểm</span></td><td><button class="rd-act-btn">Xem biên bản</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    makeup: `
      <div class="rd-welcome-bar">
        <div><h2>Đề xuất dạy bù / dạy thay</h2><p>Tạo phiếu đề xuất trực tuyến theo buổi dạy bị trùng lịch hoặc công tác</p></div>
        <button class="rd-btn-primary">+ Tạo đề xuất mới</button>
      </div>
      <div class="rd-subview-card">
        <div class="rd-table-wrap">
          <table class="rd-table">
            <thead><tr><th>Loại đề xuất</th><th>Lớp học phần</th><th>Ngày nghỉ → Ngày bù</th><th>Phòng dự kiến</th><th>Trạng thái</th></tr></thead>
            <tbody>
              <tr><td>Dạy bù</td><td>CSE481 · 65CNTT1</td><td>08/01 → 12/01/2027 (Tiết 7–9)</td><td>305-A2</td><td><span class="rd-tag tag-info">Đã duyệt</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    handbook: `
      <div class="rd-welcome-bar">
        <div><h2>Sổ tay Giảng viên &amp; Lớp chủ nhiệm</h2><p>Danh sách sinh viên lớp học phần và lớp cố vấn học tập</p></div>
      </div>
      <div class="rd-subview-card">
        <div class="rd-table-wrap">
          <table class="rd-table">
            <thead><tr><th>Lớp</th><th>Vai trò</th><th>Sĩ số</th><th>Cảnh báo học vụ</th><th>Thao tác</th></tr></thead>
            <tbody>
              <tr><td><strong>65CNTT1</strong></td><td>Cố vấn học tập</td><td>52 SV</td><td>2 SV cần nhắc nhở</td><td><button class="rd-act-btn">Xem DSSV</button></td></tr>
              <tr><td><strong>65HTTT2</strong></td><td>Giảng viên bộ môn</td><td>48 SV</td><td>0</td><td><button class="rd-act-btn">Xem DSSV</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    syllabus: `
      <div class="rd-welcome-bar">
        <div><h2>Đề cương học phần</h2><p>Biên soạn, rà soát và phát hành đề cương chi tiết học phần</p></div>
      </div>
      <div class="rd-subview-card">
        <div class="rd-table-wrap">
          <table class="rd-table">
            <thead><tr><th>Mã HP</th><th>Tên học phần</th><th>Tín chỉ</th><th>Phiên bản</th><th>Trạng thái</th></tr></thead>
            <tbody>
              <tr><td><strong>CSE481</strong></td><td>Công nghệ phần mềm</td><td>3 TC</td><td>v2.1 (2026)</td><td><span class="rd-tag tag-info">Đã phát hành</span></td></tr>
              <tr><td><strong>CSE485</strong></td><td>Phân tích &amp; Thiết kế hệ thống</td><td>3 TC</td><td>v2.0 (2026)</td><td><span class="rd-tag tag-warn">Chờ TBM duyệt</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    stats: `
      <div class="rd-welcome-bar">
        <div><h2>Thống kê giờ giảng &amp; Coi thi</h2><p>Tổng hợp khối lượng giảng dạy quy đổi năm học 2026–2027</p></div>
      </div>
      <div class="rd-kpi-grid" style="margin-bottom:16px;">
        <div class="rd-kpi-card"><span class="rd-kpi-label">Định mức năm học</span><strong class="rd-kpi-val">270 giờ</strong><small class="rd-kpi-sub">Giảng viên chính</small></div>
        <div class="rd-kpi-card"><span class="rd-kpi-label">Đã thực giảng</span><strong class="rd-kpi-val">198 giờ</strong><small class="rd-kpi-sub">Đạt 73.3% định mức</small></div>
        <div class="rd-kpi-card"><span class="rd-kpi-label">Giờ coi thi</span><strong class="rd-kpi-val">16 giờ</strong><small class="rd-kpi-sub">8 ca thi</small></div>
        <div class="rd-kpi-card"><span class="rd-kpi-label">Dự kiến vượt giờ</span><strong class="rd-kpi-val warn">+42 giờ</strong><small class="rd-kpi-sub">Tính cả HK2</small></div>
      </div>
    `
  };

  function switchRdTab(tabId) {
    document.querySelectorAll('.rd-nav-item').forEach((el) => {
      el.classList.toggle('active', el.dataset.rdTab === tabId);
    });
    if (tabId === 'overview' || !rdTabTemplates[tabId]) {
      rdOverviewEl.style.display = 'block';
      rdDynamicEl.style.display = 'none';
    } else {
      rdOverviewEl.style.display = 'none';
      rdDynamicEl.style.display = 'block';
      rdDynamicEl.innerHTML = rdTabTemplates[tabId];
      rdDynamicEl.querySelectorAll('[data-jump]').forEach((b) => {
        b.addEventListener('click', () => switchRdTab(b.dataset.jump));
      });
    }
    const rdSidebar = document.getElementById('rdSidebar');
    if (rdSidebar) rdSidebar.classList.remove('open');
  }

  document.querySelectorAll('.rd-nav-item[data-rd-tab]').forEach((item) => {
    item.addEventListener('click', () => switchRdTab(item.dataset.rdTab));
  });

  const rdSeeAllLink = document.querySelector('#rd-view-overview .rd-link');
  if (rdSeeAllLink) {
    rdSeeAllLink.addEventListener('click', () => switchRdTab('schedule'));
  }
})();
