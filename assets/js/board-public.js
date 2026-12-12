/* Public job board — logic and markup copied from the original embed.
   Settings (data link, WhatsApp number) come from assets/js/config.js. Styles: assets/css/board-public.css */
// *** 1. SCRIPT URL (unchanged) ***
    const scriptUrl = (window.EE_CONFIG && window.EE_CONFIG.jobsApiUrl) || "https://script.google.com/macros/s/AKfycbxoz-IolfKt4RgXmKE0mqdNbAxvWVHTw2PLkPCL0f5Jza9EZ6FQq3h-_rKuJOEgnRM/exec";

    // *** 2. LOGO / IMAGE shown on every card ***
    const jobImageUrl = "assets/img/card-logo.jpg";

    // *** 3. YOUR WHATSAPP NUMBER — include country code, no + or spaces (e.g. 919876543210) ***
    const whatsappNumber = (window.EE_CONFIG && window.EE_CONFIG.whatsappNumber) || "919774295636";

    // --- HTML Structure ---
    document.getElementById('jobBoardContainer').innerHTML = `
        <div class="jb-topbar"></div>
        <div class="jb-wrap">
            <div class="jb-tabs">
                <button class="jb-tab active" data-tab="all">All Jobs</button>
                <button class="jb-tab" data-tab="fresher">Fresher Jobs</button>
            </div>

            <div class="jb-controls">
                <div class="jb-search">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <input type="text" id="searchBox" placeholder="Title, location, salary, industry...">
                </div>
                <select id="categoryFilter">
                    <option value="" selected>All Categories</option>
                    <option value="Accountant">Accountant</option>
                    <option value="Sales & Marketing">Sales & Marketing</option>
                    <option value="Indoor Sales / Front office/ Receptionist">Indoor Sales / Front office / Receptionist</option>
                    <option value="Back office / GeM / MIS Executive">Back office / GeM / MIS Executive</option>
                    <option value="Graphic Designer/ Social Media Manager">Graphic Designer / Social Media Manager</option>
                    <option value="Manager">Manager</option>
                    <option value="Executive Assistant">Executive Assistant</option>
                    <option value="Banking/ Insurance">Banking / Insurance</option>
                    <option value="Hospitality Sector">Hospitality Sector</option>
                    <option value="Healthcare Sector">Healthcare Sector</option>
                    <option value="Engineer/ Site Supervisor/ Designer">Engineer / Site Supervisor / Designer</option>
                    <option value="IT/Developer">IT / Developer</option>
                    <option value="Warehouse Executive/ Manager">Warehouse Executive / Manager</option>
                    <option value="Driver">Driver</option>
                    <option value="Delivery Staff">Delivery Staff</option>
                    <option value="Technician">Technician</option>
                    <option value="Basic staff">Basic staff</option>
                    <option value="Other">Other</option>
                </select>
                <select id="genderFilter">
                    <option value="" selected>All Genders</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                </select>
            </div>

            <p class="jb-count" id="jbCount"></p>
            <div class="job-gallery" id="jobGallery"></div>
        </div>
    `;


    // --- JS Logic ---
    let allJobs = [];
    let activeTab = 'all';

    function fetchJobs() {
        fetch(scriptUrl, { cache: 'no-store' })
            .then(response => response.ok ? response.json() : Promise.reject(response))
            .then(data => {
                allJobs = data || [];
                applyFilters();
            })
            .catch(error => {
                console.error("Error fetching jobs:", error);
                document.getElementById('jobGallery').innerHTML = '<p class="no-jobs">Could not load jobs. Please check the script URL.</p>';
            });
    }

    function isFresherOrIntern(job) {
        const exp = (job.experience || '').toLowerCase();
        const title = (job.title || '').toLowerCase();
        const cat = (job.category || '').toLowerCase();
        return exp === 'fresher' || title.includes('intern') || cat.includes('intern');
    }

function buildWhatsappLink(job) {
    const lines = [
        `Hi, I'm interested in this job opening for *${job.title || 'Job Opening'}*.`,
        ``,
        `Location: ${job.location || 'N/A'}`,
        `Experience: ${job.experienceyears || job.experience || 'N/A'}`,
        `Salary: ${job.salary || 'N/A'}`,
        ``,
        `Could you share more details about this role?`
    ];

    const message = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${whatsappNumber}?text=${message}`;
}
    function displayJobs(jobsToDisplay) {
        const gallery = document.getElementById('jobGallery');
        const count = document.getElementById('jbCount');
        gallery.innerHTML = '';

        count.textContent = jobsToDisplay.length
            ? `Showing ${jobsToDisplay.length} opportunit${jobsToDisplay.length === 1 ? 'y' : 'ies'}`
            : '';

        if (jobsToDisplay.length === 0) {
            gallery.innerHTML = '<p class="no-jobs">No jobs found matching your criteria.</p>';
            return;
        }

        const sortedJobs = jobsToDisplay.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

        sortedJobs.forEach((job, i) => {
            const card = document.createElement('div');
            card.className = 'job-card';
            card.style.animationDelay = (Math.min(i, 12) * 0.03) + 's';

            const vac = job.noofvacancies || 1;
            const waLink = buildWhatsappLink(job);

            card.innerHTML = `
                <div class="logo-box"><img src="${jobImageUrl}" alt=""></div>
                <h3>${job.title || 'Job Title'}</h3>
                <span class="job-tag">${job.businesstype || job.category || 'General'}</span>
                <div class="vac-row"><span class="dot"></span>${vac} Vacanc${vac == 1 ? 'y' : 'ies'} Open</div>
                <div class="info-rows">
                    <div class="info-row"><span class="label">Location</span><span class="value">${job.location || 'N/A'}</span></div>
                    <div class="info-row"><span class="label">Experience</span><span class="value">${job.experienceyears || job.experience || 'N/A'}</span></div>
                    <div class="info-row"><span class="label">Gender</span><span class="value">${job.gender || 'Both'}</span></div>
                </div>
                <div class="salary-box">₹ ${job.salary || 'N/A'}</div>
                <div class="description">${job.requirements || 'No description provided.'}</div>
                <a class="apply-btn" href="${waLink}" target="_blank" rel="noopener">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 6.32A8.86 8.86 0 0 0 12.05 4C7.2 4 3.27 7.92 3.27 12.77c0 1.62.43 3.2 1.25 4.58L3 21l3.79-1.49a8.86 8.86 0 0 0 4.25 1.09h.01c4.85 0 8.78-3.92 8.78-8.77 0-2.35-.91-4.55-2.23-6.51zm-5.55 13.5h-.01a7.3 7.3 0 0 1-3.72-1.02l-.27-.16-2.76 1.09.74-2.73-.18-.28a7.3 7.3 0 0 1-1.13-3.94c0-4.04 3.29-7.33 7.34-7.33a7.3 7.3 0 0 1 7.32 7.33c0 4.05-3.29 7.34-7.33 7.34zm4.02-5.5c-.22-.11-1.3-.64-1.5-.71-.2-.08-.35-.11-.49.11-.15.22-.57.71-.7.86-.13.14-.26.16-.48.05-.22-.11-.93-.34-1.77-1.09-.65-.58-1.09-1.3-1.22-1.52-.13-.22-.01-.34.11-.45.11-.11.26-.28.39-.42.13-.14.17-.24.26-.4.08-.16.04-.3-.03-.42-.07-.11-.62-1.49-.85-2.04-.18-.43-.36-.37-.5-.38-.13-.01-.28-.01-.43-.01s-.4.06-.55.28c-.16.22-.6.59-.6 1.43 0 .85.62 1.67.7 1.78.08.11 1.13 1.73 2.75 2.42 2.27.97 2.27.65 2.68.61.41-.04 1.3-.53 1.48-1.05.18-.51.18-.95.13-1.04-.05-.1-.2-.16-.42-.27z"/></svg>
                    Apply on WhatsApp
                </a>
            `;
            gallery.appendChild(card);
        });
    }

    window.applyFilters = function() {
        const searchTerm = document.getElementById('searchBox').value.toLowerCase().trim();
        const categoryFilter = document.getElementById('categoryFilter').value;
        const genderFilter = document.getElementById('genderFilter').value;

        const filteredJobs = allJobs.filter(job => {
            const matchesSearch = !searchTerm ||
                (job.title && job.title.toLowerCase().includes(searchTerm)) ||
                (job.location && job.location.toLowerCase().includes(searchTerm)) ||
                (job.salary && String(job.salary).toLowerCase().includes(searchTerm)) ||
                (job.businesstype && job.businesstype.toLowerCase().includes(searchTerm));
            const matchesCategory = !categoryFilter || job.category === categoryFilter;
            const matchesGender = !genderFilter || (job.gender && job.gender.includes(genderFilter)) || job.gender === 'Both';
            const matchesTab = activeTab === 'all' || (activeTab === 'fresher' && isFresherOrIntern(job));

            return matchesSearch && matchesCategory && matchesGender && matchesTab;
        });

        displayJobs(filteredJobs);
    }

    function showLoadingState() {
        const gallery = document.getElementById('jobGallery');
        gallery.innerHTML = '';
        for (let i = 0; i < 8; i++) {
            gallery.insertAdjacentHTML('beforeend', '<div class="loading-card"></div>');
        }
    }

    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('jb-tab')) {
            document.querySelectorAll('.jb-tab').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            activeTab = e.target.getAttribute('data-tab');
            applyFilters();
        }
    });

    showLoadingState();
    fetchJobs();
    setInterval(fetchJobs, 1800000);

    document.getElementById('searchBox').addEventListener('input', applyFilters);
    document.getElementById('categoryFilter').addEventListener('change', applyFilters);
    document.getElementById('genderFilter').addEventListener('change', applyFilters);
