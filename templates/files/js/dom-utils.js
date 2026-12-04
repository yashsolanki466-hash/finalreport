                    // Initialize Lucide icons
                    lucide.createIcons();

                    // Toggle Submenu with auto-collapsing siblings at the same nesting depth
                    function toggleSubmenu(parentLi, forceExpand = null) {
                        const submenu = parentLi.querySelector('.toc-submenu');
                        const btn = parentLi.querySelector('.toc-toggle-btn');
                        const row = parentLi.querySelector('.toc-row');

                        if (!submenu) return;

                        const isCurrentlyExpanded = submenu.classList.contains('expanded');
                        const shouldExpand = forceExpand !== null ? forceExpand : !isCurrentlyExpanded;

                        if (shouldExpand) {
                            // Collapse sibling submenus at the same nesting level
                            const siblingLis = Array.from(parentLi.parentElement.children).filter(el => el !== parentLi && el.classList.contains('has-children'));
                            siblingLis.forEach(sib => {
                                const sibSubmenu = sib.querySelector('.toc-submenu');
                                const sibBtn = sib.querySelector('.toc-toggle-btn');
                                const sibRow = sib.querySelector('.toc-row');
                                if (sibSubmenu) sibSubmenu.classList.remove('expanded');
                                if (sibBtn) sibBtn.classList.remove('rotated');
                                if (sibRow) sibRow.classList.remove('active-row');
                            });

                            submenu.classList.add('expanded');
                            if (btn) btn.classList.add('rotated');
                            if (row) row.classList.add('active-row');
                        } else {
                            submenu.classList.remove('expanded');
                            if (btn) btn.classList.remove('rotated');
                            if (row) row.classList.remove('active-row');
                        }
                    }

                    // Collapsible Accordion logic
                    document.querySelectorAll('.toc-toggle-btn').forEach(btn => {
                        btn.addEventListener('click', function (e) {
                            e.preventDefault();
                            e.stopPropagation();
                            const parentLi = this.closest('li.has-children');
                            toggleSubmenu(parentLi);
                        });
                    });

                    document.querySelectorAll('.toc-row a').forEach(link => {
                        link.addEventListener('click', function (e) {
                            const parentLi = this.closest('li.has-children');
                            // Toggle accordion on parent link click/tap
                            toggleSubmenu(parentLi);
                        });
                    });

                    // Toggle mobile sidebar
                    function toggleMobileSidebar() {
                        const toc = document.getElementById('TOC');
                        const btn = document.getElementById('mobile-toc-toggle');
                        if (toc.classList.contains('open')) {
                            toc.classList.remove('open');
                            btn.innerHTML = '☰';
                        } else {
                            toc.classList.add('open');
                            btn.innerHTML = '✕';
                        }
                    }

                    // Close sidebar when clicking any TOC link on mobile
                    document.querySelectorAll('#TOC a').forEach(link => {
                        link.addEventListener('click', (e) => {
                            const toc = document.getElementById('TOC');
                            const btn = document.getElementById('mobile-toc-toggle');
                            // Collapse mobile sidebar only when tapping a leaf/final section link (not a parent toggle link)
                            if (!link.closest('.toc-row')) {
                                if (toc.classList.contains('open')) {
                                    toc.classList.remove('open');
                                    btn.innerHTML = '☰';
                                }
                            }

                            // Immediately highlight clicked link
                            document.querySelectorAll('#TOC a').forEach(a => {
                                a.classList.remove('active');
                                a.classList.remove('active-parent');
                            });
                            document.querySelectorAll('#TOC .toc-row').forEach(row => row.classList.remove('active-row'));

                            link.classList.add('active');
                            const parentRow = link.closest('.toc-row');
                            if (parentRow) parentRow.classList.add('active-row');

                            // Recursively highlight and expand all parent ancestors
                            let currentEl = link;
                            while (currentEl) {
                                const submenu = currentEl.closest('.toc-submenu');
                                if (!submenu) break;
                                const parentLi = submenu.closest('li.has-children');
                                if (!parentLi) break;
                                
                                toggleSubmenu(parentLi, true);
                                
                                const mainA = parentLi.querySelector('.toc-row a');
                                if (mainA) mainA.classList.add('active-parent');
                                const mainRow = parentLi.querySelector('.toc-row');
                                if (mainRow) mainRow.classList.add('active-row');
                                
                                currentEl = parentLi.parentElement;
                            }
                        });
                    });

                    // Scroll Spy active navigation highlight logic using getBoundingClientRect
                    const sections = document.querySelectorAll('.main-container .section, .main-container [id^="section-3-"], .main-container [id^="section-4-"], .main-container [id^="section-5-"]');
                    const navLinks = document.querySelectorAll('#TOC > ul > li > a, #TOC > ul > li > .toc-row > a, .toc-submenu a');

                    window.addEventListener('scroll', () => {
                        let current = '';
                        sections.forEach(section => {
                            const rect = section.getBoundingClientRect();
                            if (rect.top <= window.innerHeight * 0.6) {
                                current = section.getAttribute('id');
                            }
                        });

                        if (current) {
                            navLinks.forEach(link => {
                                link.classList.remove('active');
                                link.classList.remove('active-parent');
                                const parentRow = link.closest('.toc-row');
                                if (parentRow) parentRow.classList.remove('active-row');
                            });

                            // Collapse all submenus first, then selectively expand active ones
                            document.querySelectorAll('#TOC .toc-submenu').forEach(sub => {
                                sub.classList.remove('expanded');
                            });
                            document.querySelectorAll('#TOC .toc-toggle-btn').forEach(btn => {
                                btn.classList.remove('rotated');
                            });
                            document.querySelectorAll('#TOC .toc-row').forEach(row => {
                                row.classList.remove('active-row');
                            });

                            navLinks.forEach(link => {
                                if (link.getAttribute('href') === '#' + current) {
                                    link.classList.add('active');
                                    const parentRow = link.closest('.toc-row');
                                    if (parentRow) parentRow.classList.add('active-row');
                                    
                                    // Highlight all ancestor parents and expand their submenus recursively
                                    let currentEl = link;
                                    while (currentEl) {
                                        const submenu = currentEl.closest('.toc-submenu');
                                        if (!submenu) break;
                                        const parentLi = submenu.closest('li.has-children');
                                        if (!parentLi) break;
                                        
                                        toggleSubmenu(parentLi, true);
                                        
                                        const mainA = parentLi.querySelector('.toc-row a');
                                        if (mainA) mainA.classList.add('active-parent');
                                        const mainRow = parentLi.querySelector('.toc-row');
                                        if (mainRow) mainRow.classList.add('active-row');
                                        
                                        currentEl = parentLi.parentElement;
                                    }
                                }
                            });
                        } else {
                            // Scroll is before section-1 (cover page) - collapse all submenus and clear active
                            navLinks.forEach(link => {
                                link.classList.remove('active');
                                link.classList.remove('active-parent');
                                const parentRow = link.closest('.toc-row');
                                if (parentRow) parentRow.classList.remove('active-row');
                            });
                            document.querySelectorAll('#TOC .toc-submenu').forEach(sub => {
                                sub.classList.remove('expanded');
                            });
                        }
                    }, { capture: true, passive: true });

                    // Trigger once on load
                    window.dispatchEvent(new Event('scroll'));

                    // DGE Chart
                    const dgeCtx = document.getElementById('dgeChart');
                    if (dgeCtx && <%- typeof dge_chart_labels !== 'undefined' ? JSON.stringify(dge_chart_labels) : '[]' %>.length > 0) {
                        new Chart(dgeCtx, {
                            type: 'bar',
                            data: {
                                labels: <%- typeof dge_chart_labels !== 'undefined' ? JSON.stringify(dge_chart_labels) : '[]' %>,
                                datasets: [
                                    {
                                        label: 'Upregulated',
                                        data: <%- typeof dge_chart_up !== 'undefined' ? JSON.stringify(dge_chart_up) : '[]' %>,
                                        backgroundColor: 'rgba(220, 38, 38, 0.7)',
                                        borderColor: 'rgba(220, 38, 38, 1)',
                                        borderWidth: 1
                                    },
                                    {
                                        label: 'Downregulated',
                                        data: <%- typeof dge_chart_down !== 'undefined' ? JSON.stringify(dge_chart_down) : '[]' %>,
                                        backgroundColor: 'rgba(49, 130, 206, 0.7)',
                                        borderColor: 'rgba(49, 130, 206, 1)',
                                        borderWidth: 1
                                    }
                                ]
                            },
                            options: {
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                    legend: {
                                        display: true
                                    }
                                },
                                scales: {
                                    y: {
                                        beginAtZero: true,
                                        title: {
                                            display: true,
                                            text: 'Number of Genes'
                                        }
                                    }
                                }
                            }
                        });
                    }

                    // Scroll Progress Indicator Logic
                    window.addEventListener('scroll', () => {
                        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
                        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
                        const progressEl = document.getElementById('scroll-progress');
                        if (progressEl) progressEl.style.width = scrolled + '%';
                    });
