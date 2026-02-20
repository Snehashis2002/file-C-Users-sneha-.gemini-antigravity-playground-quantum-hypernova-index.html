document.addEventListener('DOMContentLoaded', () => {
    const viewContainer = document.getElementById('view-container');
    const navItems = document.querySelectorAll('.nav-item');

    // Navigation Handler
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const view = item.getAttribute('data-view');

            // Update Active State
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            renderView(view);
        });
    });

    // Search Handler
    const searchInput = document.getElementById('global-search');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const activeItem = document.querySelector('.nav-item.active');
        const view = activeItem.getAttribute('data-view');

        if (view === 'jobs') {
            const filteredJobs = DATA.jobs.filter(job =>
                job.title.toLowerCase().includes(query) ||
                job.company.toLowerCase().includes(query) ||
                job.tags.some(t => t.toLowerCase().includes(query))
            );
            renderJobs(filteredJobs);
        }
    });

    // Initial Render
    renderView('jobs');

    function renderView(view) {
        viewContainer.innerHTML = '';

        switch (view) {
            case 'jobs':
                renderJobs();
                break;
            case 'prep':
                renderPrep();
                break;
            case 'companies':
                renderCompanies();
                break;
            case 'dsa':
                renderDSASheet();
                break;
            default:
                viewContainer.innerHTML = '<h1>Coming Soon</h1>';
        }

        // Re-initialize Lucide icons for dynamic content
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    function renderJobs(jobsToRender = DATA.jobs) {
        const jobsHtml = `
            <div class="view-header">
                <h1>Job Opportunities</h1>
                <p>Found ${jobsToRender.length} jobs matching your criteria</p>
            </div>
            <div class="grid-container">
                ${jobsToRender.map(job => `
                    <div class="card job-card">
                        <div class="card-header">
                            <div class="company-logo">${job.company.charAt(0)}</div>
                            <div class="job-info">
                                <h3>${job.title}</h3>
                                <span>${job.company} • ${job.location}</span>
                            </div>
                        </div>
                        <div class="job-status">
                            <span class="badge salary">${job.salary}</span>
                            <span class="badge type">${job.type}</span>
                        </div>
                        <div class="job-tags">
                            ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                        <div class="card-footer">
                            <span class="posted">${job.posted}</span>
                            <button class="btn-secondary">Apply Now</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        viewContainer.innerHTML = jobsHtml;
    }

    function renderPrep() {
        const prepHtml = `
            <div class="view-header">
                <h1>Preparation Hub</h1>
                <p>Master the skills needed to crack your dream job</p>
            </div>
            <div class="grid-container">
                ${DATA.prep.map(item => `
                    <div class="card prep-card">
                        <div class="prep-icon-wrapper">
                            <i data-lucide="${item.icon}"></i>
                        </div>
                        <h3>${item.title}</h3>
                        <div class="progress-bar">
                            <div class="progress" style="width: ${item.status}"></div>
                        </div>
                        <span class="status-text">${item.status}</span>
                        <ul class="topic-list">
                            ${item.topics.map(topic => `<li><i data-lucide="check-circle"></i> ${topic}</li>`).join('')}
                        </ul>
                        <button class="btn-outline">Start Practice</button>
                    </div>
                `).join('')}
            </div>
        `;
        viewContainer.innerHTML = prepHtml;
    }

    function renderCompanies() {
        const companiesHtml = `
            <div class="view-header">
                <h1>Company Insights</h1>
                <p>Learn about hiring processes and exam patterns</p>
            </div>
            <div class="grid-container">
                ${DATA.companies.map(company => `
                    <div class="card company-card">
                        <div class="company-brand">
                            <img src="${company.logo}" alt="${company.name}" class="company-logo-img">
                            <h2>${company.name}</h2>
                        </div>
                        <div class="process-info">
                            <div class="info-item">
                                <strong><i data-lucide="refresh-cw"></i> Process:</strong>
                                <span>${company.process}</span>
                            </div>
                            <div class="info-item">
                                <strong><i data-lucide="layout"></i> Pattern:</strong>
                                <span>${company.pattern}</span>
                            </div>
                        </div>
                        <div class="syllabus-section">
                            <h4>Syllabus</h4>
                            <div class="syllabus-tags">
                                ${company.syllabus.map(s => `<span class="tag">${s}</span>`).join('')}
                            </div>
                        </div>
                        <button class="btn-primary">View Full Guide</button>
                    </div>
                `).join('')}
            </div>
        `;
        viewContainer.innerHTML = companiesHtml;
    }

    function renderDSASheet() {
        const dsaHtml = `
            <div class="view-header">
                <h1>DSA Topic-wise Sheet</h1>
                <p>Structured practice to master data structures and algorithms</p>
            </div>
            <div class="dsa-container">
                ${DATA.dsaSheet.map(topic => `
                    <div class="dsa-topic-section">
                        <div class="topic-header">
                            <h3>${topic.topic}</h3>
                            <span class="count">${topic.problems.length} Problems</span>
                        </div>
                        <div class="problem-list">
                            ${topic.problems.map(prob => `
                                <div class="problem-item">
                                    <div class="prob-main">
                                        <input type="checkbox" class="prob-check">
                                        <span class="prob-title">${prob.title}</span>
                                    </div>
                                    <div class="prob-meta">
                                        <span class="badge ${prob.difficulty.toLowerCase()}">${prob.difficulty}</span>
                                        <a href="${prob.link}" class="btn-icon-sm"><i data-lucide="external-link"></i></a>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        viewContainer.innerHTML = dsaHtml;
    }
});
