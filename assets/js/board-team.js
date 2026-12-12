/* Team job board — logic and markup copied from the original embed. Styles: assets/css/board-team.css */
// *** 1. PASTE THE SAME SCRIPT URL YOU USED FOR THE FIRST PAGE HERE ***
    const scriptUrl = (window.EE_CONFIG && window.EE_CONFIG.jobsApiUrl) || "https://script.google.com/macros/s/AKfycbxoz-IolfKt4RgXmKE0mqdNbAxvWVHTw2PLkPCL0f5Jza9EZ6FQq3h-_rKuJOEgnRM/exec";

    // --- HTML Structure (No image, uses the polished controls) ---
    document.getElementById('jobBoardContainer').innerHTML = `
        <div class="controls">
            <div class="filters">
                <input type="text" id="searchBox" placeholder="Search by title or company...">
                <select id="categoryFilter">
                    <option value="" hidden selected>Categories</option>
                    <option value="">All Categories</option>
                    <option value="Accountant">Accountant</option>
                    <option value="Sales & Marketing">Sales & Marketing</option>
                    <option value="Indoor Sales / Front office/ Receptionist">Indoor Sales / Front office/ Receptionist</option>
                    <option value="Back office / GeM / MIS Executive">Back office / GeM / MIS Executive</option>
                    <option value="Graphic Designer/ Social Media Manager">Graphic Designer/ Social Media Manager</option>
                    <option value="Manager">Manager</option>
                    <option value="Executive Assistant">Executive Assistant</option>
                    <option value="Banking/ Insurance">Banking/ Insurance</option>
                    <option value="Hospitality Sector">Hospitality Sector</option>
                    <option value="Healthcare Sector">Healthcare Sector</option>
                    <option value="Engineer/ Site Supervisor/ Designer">Engineer/ Site Supervisor/ Designer</option>
                    <option value="IT/Developer">IT/Developer</option>
                    <option value="Warehouse Executive/ Manager">Warehouse Executive/ Manager</option>
                    <option value="Driver">Driver</option>
                    <option value="Delivery Staff">Delivery Staff</option>
                    <option value="Technician">Technician</option>
                    <option value="Basic staff">Basic staff</option>
                    <option value="Other">Other</option>
                </select>
                <select id="genderFilter">
                    <option value="" hidden selected>Gender</option>
                    <option value="">Both</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                </select>
                <select id="experienceFilter">
                    <option value="" hidden selected>Experience</option>
                    <option value="">Experienced</option>
                    <option value="Fresher">Fresher</option>
                </select>
                <button class="search-btn" onclick="applyFilters()">Search</button>
            </div>
        </div>
        <div class="job-gallery" id="jobGallery">
            <!-- Loading Skeletons Here -->
        </div>
    `;


    // --- JavaScript Logic for This Page ---
    let allJobs = [];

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

    function displayJobs(jobsToDisplay) {
        const gallery = document.getElementById('jobGallery');
        gallery.innerHTML = '';

        if (jobsToDisplay.length === 0) {
            gallery.innerHTML = '<p class="no-jobs">No jobs found matching your criteria.</p>';
            return;
        }

        const sortedJobs = jobsToDisplay.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

        sortedJobs.forEach(job => {
            const card = document.createElement('div');
            card.className = 'job-card';
            
            // This HTML is built exactly as you requested: no image, title is the heading, company is a detail.
            card.innerHTML = `
                <h3>${job.title || 'Job Title'}</h3>
                <p><strong>Company:</strong> ${job.company || 'N/A'}</p>
                <p><strong>Location:</strong> ${job.location || 'N/A'}</p>
                <p><strong>Business Type:</strong> ${job.businesstype || 'N/A'}</p>
                <p><strong>Experience Req:</strong> ${job.experienceyears || 'N/A'}</p>
                <p><strong>Salary:</strong> ${job.salary || 'N/A'}</p>
                <p><strong>Gender:</strong> ${job.gender || 'N/A'}</p>
                <p><strong>No. of Vacancies:</strong> ${job.noofvacancies || 'N/A'}</p>
                <div class="description">
                    <strong>Description:</strong> ${job.description || 'No description provided.'}
                </div>
            `;
            gallery.appendChild(card);
        });
    }

    window.applyFilters = function() {
        const searchTerm = document.getElementById('searchBox').value.toLowerCase().trim();
        const categoryFilter = document.getElementById('categoryFilter').value;
        const genderFilter = document.getElementById('genderFilter').value;
        const experienceFilter = document.getElementById('experienceFilter').value;
        
        const filteredJobs = allJobs.filter(job => {
            const searchHaystack = `${job.title || ''} ${job.company || ''}`.toLowerCase();
            const matchesSearch = !searchTerm || searchHaystack.includes(searchTerm);
            
            const matchesCategory = !categoryFilter || job.category === categoryFilter;
            const matchesExperience = !experienceFilter || job.experience === experienceFilter;
            const matchesGender = !genderFilter || (job.gender && job.gender.includes(genderFilter)) || job.gender === 'Both';
            
            return matchesSearch && matchesCategory && matchesExperience && matchesGender;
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

    showLoadingState();
    fetchJobs();
    setInterval(fetchJobs, 1800000);

    document.getElementById('searchBox').addEventListener('input', applyFilters);
    document.getElementById('categoryFilter').addEventListener('change', applyFilters);
    document.getElementById('genderFilter').addEventListener('change', applyFilters);
    document.getElementById('experienceFilter').addEventListener('change', applyFilters);
