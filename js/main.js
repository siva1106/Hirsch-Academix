(function () {
  'use strict';

  var CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/hirschacademix@gmail.com';

  var SOLUTIONS = [
    {
      id: 'attendance',
      shortName: 'Attendance Management',
      title: 'Attendance Management System',
      category: 'academic',
      categoryLabel: 'Student & Academic',
      tag: 'Real-Time Tracking',
      summary: 'Track student and faculty attendance effortlessly in real time with automated logs, thresholds, and instant compliance reports.',
      description: 'Track student and faculty attendance effortlessly in real time. Automate daily logs, monitor attendance thresholds, identify absenteeism trends early, and generate instant compliance reports for departments and parents.',
      features: [
        'Real-time student and faculty daily attendance logging',
        'Automated minimum-threshold alerts for early absenteeism follow-up',
        'Department-wise and semester-wise compliance report exports',
        'Centralized digital audit history replacing manual registers'
      ],
      idealFor: 'Schools, Colleges & Universities',
      teal: true,
      icon: '<svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>'
    },
    {
      id: 'timetable',
      shortName: 'Timetable & Scheduling',
      title: 'Timetable & Schedule Management System',
      category: 'scheduling',
      categoryLabel: 'Scheduling & Ops',
      tag: 'Conflict-Free Automation',
      summary: 'Automatically generate and manage conflict-free academic timetables across faculty, departments, and classrooms.',
      description: 'Automatically generate and manage conflict-free academic timetables. Optimize schedules across faculty members, departments, and classrooms while adapting effortlessly to mid-term adjustments.',
      features: [
        'Smart clash prevention across instructors, batches, and classrooms',
        'Rapid updates for faculty substitutions and mid-term changes',
        'Balanced teaching-load visibility across academic departments',
        'Clear digital schedules ready for institutional sharing'
      ],
      idealFor: 'Schools, Colleges & Academic Departments',
      teal: false,
      icon: '<svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
    },
    {
      id: 'exams',
      shortName: 'Exam Timetable',
      title: 'Examination Timetable Management',
      category: 'scheduling',
      categoryLabel: 'Scheduling & Ops',
      tag: 'Zero-Overlap Exams',
      summary: 'Design optimized examination schedules with zero overlaps while streamlining seating plans, invigilators, and exam halls.',
      description: 'Design optimized examination schedules with zero student or faculty overlaps. Streamline seating plans, invigilator assignments, and efficient utilization of available examination halls.',
      features: [
        'Overlap-free scheduling across multi-department examination sessions',
        'Structured seating plans matched to hall capacities',
        'Fair faculty invigilator assignment and duty rosters',
        'Ready-to-publish exam schedules and hall charts'
      ],
      idealFor: 'Colleges, Universities & Exam Cells',
      teal: true,
      icon: '<svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
    },
    {
      id: 'marks',
      shortName: 'Marks & Assessments',
      title: 'Student Mark & Assessment Management System',
      category: 'academic',
      categoryLabel: 'Student & Academic',
      tag: 'Accurate Evaluations',
      summary: 'Digitally record, calculate, analyze, and publish results for internal assessments, practicals, and semester evaluations.',
      description: 'Digitally record, calculate, analyze, and publish results for internal assessments, practical examinations, and semester evaluations—complete with automated report generation and performance insights.',
      features: [
        'Unified entry for internal, practical, and semester assessments',
        'Automated weightage rules, totals, and grade calculations',
        'Batch and subject-level performance insights for reviews',
        'Accurate formatted grade sheets and result summaries'
      ],
      idealFor: 'Schools, Colleges & Universities',
      teal: false,
      icon: '<svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>'
    },
    {
      id: 'academic-data',
      shortName: 'Academic Data System',
      title: 'Academic Data Management System',
      category: 'academic',
      categoryLabel: 'Student & Academic',
      tag: 'Single Source of Truth',
      summary: 'Centralized records for students, faculty profiles, course catalogs, academic documents, and accreditation-ready reports.',
      description: 'Maintain a single source of truth for student records, faculty profiles, course catalogs, academic documents, departmental records, and accreditation-ready institutional reports.',
      features: [
        'Centralized student and faculty profile repositories',
        'Organized course catalogs and departmental records',
        'Structured academic document management with fast search',
        'Accreditation and audit-ready institutional report generation'
      ],
      idealFor: 'Universities, Colleges & Research Institutions',
      teal: true,
      icon: '<svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/></svg>'
    },
    {
      id: 'class-allocation',
      shortName: 'Class Allocation',
      title: 'Class & Resource Allocation System',
      category: 'scheduling',
      categoryLabel: 'Scheduling & Ops',
      tag: 'Smart Space Usage',
      summary: 'Assign classrooms, lecture halls, and labs intelligently based on student capacity, departments, and infrastructure.',
      description: 'Assign classrooms, lecture halls, and laboratories intelligently based on departmental requirements, student capacity, specialized lab availability, and campus infrastructure.',
      features: [
        'Capacity-aware matching of student batches to rooms and halls',
        'Specialized laboratory and shared facility scheduling logic',
        'Clear space utilization visibility to prevent booking bottlenecks',
        'Departmental priority allocation configurations'
      ],
      idealFor: 'Multi-Department Campuses & Universities',
      teal: false,
      icon: '<svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>'
    },
    {
      id: 'projects',
      shortName: 'Project Allocation',
      title: 'Project Allocation & Tracking System',
      category: 'academic',
      categoryLabel: 'Student & Academic',
      tag: 'End-to-End Milestones',
      summary: 'Manage student project allocation, faculty supervisor assignments, milestone tracking, and documentation in one platform.',
      description: 'Manage the full lifecycle of academic projects on one centralized platform—streamlining student project allocation, faculty supervisor assignments, milestone tracking, and documentation submissions.',
      features: [
        'Transparent student project topic allocation and team grouping',
        'Balanced faculty supervisor assignment across cohorts',
        'Structured milestone review schedules and progress tracking',
        'Centralized repository for project documentation submissions'
      ],
      idealFor: 'Colleges, Universities & Research Departments',
      teal: true,
      icon: '<svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"/></svg>'
    },
    {
      id: 'lab',
      shortName: 'Lab Stock Management',
      title: 'Laboratory Stock Management System',
      category: 'campus',
      categoryLabel: 'Labs & Custom',
      tag: 'Digital Lab Tracking',
      summary: 'Track chemicals, reagents, consumables, instruments, procurement records, stock levels, and automated expiry alerts.',
      description: 'Keep laboratory operations running smoothly by tracking chemicals, reagents, consumables, instruments, procurement records, real-time stock levels, and automated expiry alerts.',
      features: [
        'Digital catalog for chemicals, reagents, consumables, and instruments',
        'Automated low-stock alerts and expiry date reminders',
        'Organized procurement records and departmental usage history',
        'Audit-ready stock reports for teaching and research labs'
      ],
      idealFor: 'Science Colleges, Universities & Research Labs',
      teal: false,
      icon: '<svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>'
    },
    {
      id: 'custom',
      shortName: 'Custom Software',
      title: 'Custom Educational Software Development',
      category: 'campus',
      categoryLabel: 'Labs & Custom',
      tag: 'Bespoke Engineering',
      summary: 'Partner with us to design and build bespoke digital platforms tailored to your institution’s exact specifications.',
      description: 'Have a unique institutional workflow? We partner with schools, colleges, universities, and research organizations to design and build bespoke digital platforms tailored to your exact specifications.',
      features: [
        'Discovery and workflow mapping tailored to your institution',
        'Custom engineering built for clarity, reliability, and security',
        'Flexible alignment with unique academic policies and formats',
        'Dedicated support and scalable architecture for growth'
      ],
      idealFor: 'Schools, Colleges, Universities & Research Orgs',
      teal: true,
      icon: '<svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>'
    }
  ];

  var AUDIENCES = [
    {
      id: 'schools',
      name: 'Schools (K–12)',
      tagline: 'Streamlined daily operations for teachers and school administrators.',
      description: 'Reduce daily administrative overhead with fast attendance logging, conflict-free class schedules, and digital assessment reporting—keeping educators focused on students.',
      recommended: ['attendance', 'timetable', 'marks', 'academic-data']
    },
    {
      id: 'colleges',
      name: 'Colleges',
      tagline: 'Coordinated department management across semesters and streams.',
      description: 'Unify departmental schedules, internal marks, semester examination timetables, and student project mentoring on one reliable platform.',
      recommended: ['timetable', 'exams', 'marks', 'projects', 'attendance']
    },
    {
      id: 'universities',
      name: 'Universities',
      tagline: 'Scalable academic ecosystems across multi-department campuses.',
      description: 'Manage high-volume student records, campus-wide classroom allocation, zero-overlap examination halls, and centralized accreditation reporting with ease.',
      recommended: ['academic-data', 'class-allocation', 'exams', 'timetable', 'custom']
    },
    {
      id: 'research',
      name: 'Research Institutions',
      tagline: 'Structured tracking for projects, records, and specialized lab software.',
      description: 'Maintain precision across research deliverables, supervisor tracking, laboratory stock records, and bespoke software workflows.',
      recommended: ['lab', 'projects', 'academic-data', 'custom']
    },
    {
      id: 'departments',
      name: 'Academic Departments',
      tagline: 'Focused tools for department heads and faculty coordinators.',
      description: 'Simplify semester timetables, classroom bookings, student project supervision, and internal assessment compilation without juggling spreadsheets.',
      recommended: ['timetable', 'class-allocation', 'projects', 'marks']
    },
    {
      id: 'labs',
      name: 'Research & Teaching Labs',
      tagline: 'Digital software control over lab reagents, instruments, and expiry logs.',
      description: 'Replace manual lab registers with dedicated stock tracking software monitoring chemicals, consumables, instruments, procurement history, and expiry alerts.',
      recommended: ['lab', 'class-allocation', 'custom']
    }
  ];

  var state = {
    activeEcoId: 'attendance',
    activeFilter: 'all',
    activeAudienceId: 'schools',
    activeModalId: null,
    selectedSolutions: new Set()
  };

  function updateThemeIcons() {
    var isDark = document.documentElement.classList.contains('dark');
    var sun = document.getElementById('icon-sun');
    var moon = document.getElementById('icon-moon');
    if (sun && moon) {
      sun.classList.toggle('hidden', !isDark);
      moon.classList.toggle('hidden', isDark);
    }
  }

  function initThemeToggle() {
    updateThemeIcons();
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var isDark = document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('hirsch-theme', isDark ? 'dark' : 'light'); } catch (e) {}
      updateThemeIcons();
    });
  }

  function initMobileMenu() {
    var toggle = document.getElementById('mobile-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var openIcon = document.getElementById('menu-open-icon');
    var closeIcon = document.getElementById('menu-close-icon');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      if (openIcon && closeIcon) {
        openIcon.classList.toggle('hidden', open);
        closeIcon.classList.toggle('hidden', !open);
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('open'));
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });
  }

  function initEcosystemMap() {
    var nodes = document.querySelectorAll('.eco-node');
    var line = document.getElementById('active-connector');
    var tag = document.getElementById('eco-tag');
    var title = document.getElementById('eco-title');
    var desc = document.getElementById('eco-desc');
    var openBtn = document.getElementById('eco-open-btn');

    function select(id) {
      state.activeEcoId = id;
      var item = SOLUTIONS.find(function (s) { return s.id === id; });
      if (!item) return;

      nodes.forEach(function (btn) {
        var active = btn.getAttribute('data-node') === id;
        btn.classList.toggle('active', active);
        if (active && line) {
          line.setAttribute('x2', btn.getAttribute('data-x'));
          line.setAttribute('y2', btn.getAttribute('data-y'));
        }
      });

      if (tag) tag.textContent = item.tag;
      if (title) title.textContent = item.title;
      if (desc) desc.textContent = item.summary;
    }

    nodes.forEach(function (btn) {
      btn.addEventListener('click', function () { select(btn.getAttribute('data-node')); });
    });

    if (openBtn) {
      openBtn.addEventListener('click', function () { openModal(state.activeEcoId); });
    }
  }

  function initVisionMissionTabs() {
    var btns = document.querySelectorAll('[data-vm-tab]');
    var vision = document.getElementById('vm-vision');
    var mission = document.getElementById('vm-mission');
    if (!vision || !mission) return;

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-vm-tab');
        btns.forEach(function (other) {
          var active = other === btn;
          other.classList.toggle('active', active);
          other.setAttribute('aria-selected', String(active));
        });
        vision.classList.toggle('hidden', target !== 'vision');
        mission.classList.toggle('hidden', target !== 'mission');
      });
    });
  }

  function renderSolutions() {
    var grid = document.getElementById('solutions-grid');
    if (!grid) return;

    var list = state.activeFilter === 'all'
      ? SOLUTIONS
      : SOLUTIONS.filter(function (s) { return s.category === state.activeFilter; });

    grid.innerHTML = list.map(function (item, idx) {
      return (
        '<article class="card solution-card" tabindex="0" role="button" data-open-modal="' + item.id + '">' +
          '<div>' +
            '<div class="solution-top">' +
              '<div class="card-icon' + (item.teal ? ' teal' : '') + '">' + item.icon + '</div>' +
              '<span class="chip">' + item.categoryLabel + '</span>' +
            '</div>' +
            '<h3 style="margin-top: 0.7rem;">' + item.title + '</h3>' +
            '<p style="margin-top: 0.45rem;">' + item.summary + '</p>' +
          '</div>' +
          '<div class="solution-foot">' +
            '<span>View Features →</span>' +
            '<span style="color: var(--text-muted); font-weight: 600;">0' + (idx + 1) + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function initFilters() {
    var btns = document.querySelectorAll('.filter-btn');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeFilter = btn.getAttribute('data-filter') || 'all';
        btns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        renderSolutions();
      });
    });
  }

  function renderAudiences() {
    var btnBox = document.getElementById('audience-buttons');
    var panel = document.getElementById('audience-panel');
    if (!btnBox || !panel) return;

    btnBox.innerHTML = AUDIENCES.map(function (a) {
      var active = a.id === state.activeAudienceId;
      return '<button type="button" class="audience-btn' + (active ? ' active' : '') + '" data-audience="' + a.id + '">' + a.name + '</button>';
    }).join('');

    var current = AUDIENCES.find(function (a) { return a.id === state.activeAudienceId; }) || AUDIENCES[0];
    var chips = current.recommended.map(function (id) {
      var sol = SOLUTIONS.find(function (s) { return s.id === id; });
      if (!sol) return '';
      return '<button type="button" class="rec-chip" data-open-modal="' + sol.id + '">' +
               '<span style="width:7px;height:7px;border-radius:50%;background:var(--brand-500);"></span>' +
               sol.shortName +
             '</button>';
    }).join('');

    panel.innerHTML =
      '<span class="eyebrow">' + current.recommended.length + ' Core Modules Aligned</span>' +
      '<h3 style="font-size: clamp(1.35rem, 2.4vw, 1.75rem); margin-top: 0.75rem;">' + current.name + '</h3>' +
      '<p style="font-weight: 700; color: var(--brand-600); margin-top: 0.25rem; font-size: 0.94rem;">' + current.tagline + '</p>' +
      '<p style="color: var(--text-muted); margin-top: 0.65rem;">' + current.description + '</p>' +
      '<div style="margin-top: 1.35rem; padding-top: 1.15rem; border-top: 1px solid var(--border);">' +
        '<p style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted);">Recommended Software (Click to Inspect)</p>' +
        '<div class="rec-list">' + chips + '</div>' +
      '</div>';
  }

  function renderFormChips() {
    var box = document.getElementById('form-chips');
    if (!box) return;
    box.innerHTML = SOLUTIONS.map(function (sol) {
      var selected = state.selectedSolutions.has(sol.id);
      return '<button type="button" class="select-chip' + (selected ? ' selected' : '') + '" data-chip="' + sol.id + '">' +
               (selected ? '✓ ' : '+ ') + sol.shortName +
             '</button>';
    }).join('');
  }

  function openModal(id) {
    var item = SOLUTIONS.find(function (s) { return s.id === id; });
    var modal = document.getElementById('solution-modal');
    if (!item || !modal) return;

    state.activeModalId = id;
    document.getElementById('modal-category').textContent = item.categoryLabel;
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-desc').textContent = item.description;
    document.getElementById('modal-ideal').textContent = item.idealFor;
    document.getElementById('modal-features').innerHTML = item.features.map(function (f) {
      return '<li><span class="check-icon">✓</span><span>' + f + '</span></li>';
    }).join('');

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var modal = document.getElementById('solution-modal');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function initModal() {
    var modal = document.getElementById('solution-modal');
    var closeBtn = document.getElementById('modal-close');
    var cta = document.getElementById('modal-cta');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cta) {
      cta.addEventListener('click', function () {
        if (state.activeModalId) {
          state.selectedSolutions.add(state.activeModalId);
          renderFormChips();
        }
        closeModal();
      });
    }
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    var errBox = document.getElementById('form-error');
    var okBox = document.getElementById('form-success');
    var okDetail = document.getElementById('form-success-detail');
    var submitBtn = document.getElementById('form-submit-btn');
    var submitLabel = document.getElementById('form-submit-label');
    var resetBtn = document.getElementById('form-reset-btn');
    if (!form) return;

    function showError(msg) {
      errBox.textContent = msg;
      errBox.classList.remove('hidden');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errBox.classList.add('hidden');

      var honey = form.querySelector('input[name="_honey"]').value;
      if (honey) return;

      var name = document.getElementById('f-name').value.trim();
      var institution = document.getElementById('f-inst').value.trim();
      var role = document.getElementById('f-role').value.trim();
      var phone = document.getElementById('f-phone').value.trim();
      var email = document.getElementById('f-email').value.trim();
      var message = document.getElementById('f-message').value.trim();
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !institution || !email || !message) {
        showError('Please fill in Full Name, Institution Name, Official Email, and Message.');
        return;
      }

      if (!emailRegex.test(email)) {
        showError('Please enter a valid email address.');
        return;
      }

      var chosenList = Array.from(state.selectedSolutions).map(function (id) {
        var found = SOLUTIONS.find(function (s) { return s.id === id; });
        return found ? found.shortName : '';
      }).filter(Boolean);

      var payload = {
        _subject: 'New Website Enquiry — ' + institution + ' (' + name + ')',
        _template: 'table',
        _replyto: email,
        Name: name,
        Institution: institution,
        Role: role || 'Not provided',
        Email: email,
        Phone: phone || 'Not provided',
        'Solutions of Interest': chosenList.length ? chosenList.join(', ') : 'General Enquiry',
        Message: message
      };

      submitBtn.disabled = true;
      submitLabel.textContent = 'Sending…';

      fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            if (!res.ok || data.success === 'false' || data.success === false) {
              throw new Error(data.message || 'Unable to send your enquiry right now.');
            }
            return data;
          });
        })
        .then(function () {
          form.reset();
          state.selectedSolutions.clear();
          renderFormChips();
          okDetail.textContent =
            'Thank you, ' + name + ' (' + institution + '). Your enquiry' +
            (chosenList.length ? ' regarding ' + chosenList.join(', ') : '') +
            ' has been sent to our team.';
          form.classList.add('hidden');
          okBox.classList.remove('hidden');
        })
        .catch(function (err) {
          showError(err.message || 'Network error while sending. Please check your connection and try again.');
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitLabel.textContent = 'Send Enquiry';
        });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        state.selectedSolutions.clear();
        renderFormChips();
        okBox.classList.add('hidden');
        form.classList.remove('hidden');
      });
    }
  }

  function initScrollEffects() {
    var header = document.getElementById('site-header');
    var bar = document.getElementById('scroll-progress');
    var links = document.querySelectorAll('.nav-link[data-nav]');
    var ids = ['home', 'about', 'solutions', 'institutions', 'contact'];

    function onScroll() {
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
      if (header) header.classList.toggle('scrolled', y > 20);

      var current = 'home';
      ids.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && y >= el.offsetTop - 160) current = id;
      });
      links.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('data-nav') === current);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
    } else {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  document.addEventListener('click', function (e) {
    var chipTarget = e.target.closest('[data-chip]');
    if (chipTarget) {
      var cid = chipTarget.getAttribute('data-chip');
      if (state.selectedSolutions.has(cid)) {
        state.selectedSolutions.delete(cid);
      } else {
        state.selectedSolutions.add(cid);
      }
      renderFormChips();
      return;
    }

    var openTarget = e.target.closest('[data-open-modal]');
    if (openTarget) {
      openModal(openTarget.getAttribute('data-open-modal'));
      return;
    }

    var audTarget = e.target.closest('[data-audience]');
    if (audTarget) {
      state.activeAudienceId = audTarget.getAttribute('data-audience');
      renderAudiences();
    }
  });

  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-open-modal]')) {
      e.preventDefault();
      openModal(e.target.getAttribute('data-open-modal'));
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    var yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initThemeToggle();
    initMobileMenu();
    initEcosystemMap();
    initVisionMissionTabs();
    initFilters();
    renderSolutions();
    renderAudiences();
    renderFormChips();
    initModal();
    initContactForm();
    initScrollEffects();
  });
})();
