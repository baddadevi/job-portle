// Toast Function 
function showToast(message) {

    const toastMessage =
    document.getElementById("toastMessage");

    const toastElement =
    document.getElementById("liveToast");

    // Check Toast Exists

    if(!toastMessage || !toastElement){

        alert(message);

        return;

    }

    toastMessage.innerText = message;

    const toast =
    new bootstrap.Toast(toastElement);

    toast.show();

}
// Select Form

const registerForm = document.getElementById("registerForm");

// Check if register page exists
if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        // Stop refresh

        event.preventDefault();

        // Get values

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const password = document.getElementById("password").value.trim();

        // Validation

        if (name === "") {

            alert("Name is required");
            return;
        }

        if (email === "") {

            alert("Email is required");
            return;
        }

        if (!email.includes("@")) {

            alert("Enter valid email");
            return;
        }

        if (password.length < 6) {

            alert("Password must be at least 6 characters");
            return;
        }

        // Create user object

        const user = {

            name: name,
            email: email,
            password: password
        };

        // Store in localStorage

        localStorage.setItem(
            "registeredUser",
            JSON.stringify(user)
        );

        // Success message

        alert("Registration Successful");

        // Redirect to login page

        window.location.href = "login.html";

    });

}
// Login Form

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const loginEmail =
            document.getElementById("loginEmail").value.trim();

        const loginPassword =
            document.getElementById("loginPassword").value.trim();

        const storedUser =
            JSON.parse(localStorage.getItem("registeredUser"));

        if (!storedUser) {

            alert("No user found");
            return;

        }

        if (
            loginEmail === storedUser.email &&
            loginPassword === storedUser.password
        ) {

            showToast("Login Successful");

            localStorage.setItem(
                "currentUser",
                JSON.stringify(storedUser)
            );

            window.location.href = "dashboard.html";

        }

        else {

            alert("Invalid Email or Password");

        }

    });

}

// Apply Buttons

const applyButtons =
    document.querySelectorAll(".applyBtn");

applyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Get job title

        const jobTitle =
            button.parentElement
                .querySelector(".jobTitle")
                .innerText;

        // Get old applied jobs

        let appliedJobs =
            JSON.parse(localStorage.getItem("appliedJobs")) || [];

        // Add new job

        appliedJobs.push(jobTitle);

        // Save jobs

        localStorage.setItem(
            "appliedJobs",
            JSON.stringify(appliedJobs)
        );

        // Alert

        alert(`Applied for ${jobTitle}`);

    });

});

// Search Functionality

const searchInput =
    document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        // Get input

        const searchValue =
            searchInput.value.toLowerCase();

        // Get cards

        const jobCards =
            document.querySelectorAll(".jobCard");

        jobCards.forEach(function (card) {

            // Get title

            const title =
                card.querySelector(".searchTitle")
                    .innerText
                    .toLowerCase();

            // Match

            if (title.includes(searchValue)) {

                card.style.display = "block";

            }

            else {

                card.style.display = "none";

            }

        });

    });

}
// Dashboard Profile

const profileName =
    document.getElementById("profileName");

const profileEmail =
    document.getElementById("profileEmail");

const editName =
    document.getElementById("editName");

const editEmail =
    document.getElementById("editEmail");

const profileForm =
    document.getElementById("profileForm");

// Get user

const storedUser =
    JSON.parse(localStorage.getItem("registeredUser"));

if (storedUser) {

    // Show profile

    if (profileName) {

        profileName.innerText =
            storedUser.name;

    }

    if (profileEmail) {

        profileEmail.innerText =
            storedUser.email;

    }

    // Fill form

    if (editName) {

        editName.value =
            storedUser.name;

    }

    if (editEmail) {

        editEmail.value =
            storedUser.email;

    }

}

// Update Profile

if (profileForm) {

    profileForm.addEventListener("submit",
        function (event) {

            event.preventDefault();

            // Update values

            storedUser.name =
                editName.value;

            storedUser.email =
                editEmail.value;

            storedUser.course =
                document.getElementById("editCourse").value;

            storedUser.skills =
                document.getElementById("editSkills").value;



            // Save again

            localStorage.setItem(
                "registeredUser",
                JSON.stringify(storedUser)
            );

            showToast("Profile Updated");

            location.reload();

            showToast("Profile Updated");

            location.reload();

        });

}
// Logout

const logoutBtn =
    document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        // Remove user

        localStorage.removeItem("currentUser");

        // Message

        showToast("Logged Out");

        // Redirect

        window.location.href = "login.html";

    });

}
// Job Form

const jobForm =
    document.getElementById("jobForm");

const jobList =
    document.getElementById("jobList");
let editIndex = -1;

// Display Jobs

function displayJobs() {

    if (jobList) {

        const jobs =
            JSON.parse(localStorage.getItem("jobs")) || [];
        // Search Value

        const searchInput =
            document.getElementById("jobSearch");

        let searchValue = "";

        if (searchInput) {

            searchValue =
                searchInput.value.toLowerCase();

        }

        jobList.innerHTML = "";

        // Filter Jobs

        // Loop Filtered Jobs

        const filteredJobs = jobs.filter(function (job) {

            return job.title.toLowerCase().includes(searchValue) ||
                job.location.toLowerCase().includes(searchValue) ||
                job.skills.toLowerCase().includes(searchValue);

        });

        filteredJobs.forEach(function (job, index) {

            jobList.innerHTML += `

            <div class="col-md-6">

                <div class="card shadow border-0 h-100">

                    <div class="card-body">

                        <h4>
                            ${job.title}
                        </h4>

                        <p class="text-muted">
                            ${job.location}
                        </p>

                        <p>
                            ${job.skills}
                        </p>

                        <div class="d-flex gap-2 mt-3">

                            <button class="btn btn-success w-100"
                                    onclick="applyJob('${job.title}')">

                                Apply

                            </button>

                        </div>

                        <div class="d-flex gap-2 mt-2">

                            <button class="btn btn-warning w-50"
                                    onclick="editJob(${index})">

                                Edit

                            </button>

                            <button class="btn btn-danger w-50"
                                    onclick="deleteJob(${index})">

                                Delete

                            </button>

                        </div>

                    </div>

                </div>

            </div>

            `;

        });

    }

}

// Add Job

if (jobForm) {

    jobForm.addEventListener("submit",
        function (event) {

            event.preventDefault();

            // Get Values

            const title =
                document.getElementById("jobTitle").value;

            const location =
                document.getElementById("jobLocation").value;

            const skills =
                document.getElementById("jobSkills").value;

            // Create Job Object

            const job = {

                title,
                location,
                skills

            };

            // Get Old Jobs

            let jobs =
                JSON.parse(localStorage.getItem("jobs")) || [];

            // Add New Job

            if (editIndex === -1) {

                jobs.push(job);

            }

            else {

                jobs[editIndex] = job;

                editIndex = -1;

            }

            // Save Jobs

            localStorage.setItem(
                "jobs",
                JSON.stringify(jobs)
            );

            // Refresh

            displayJobs();

            // Clear Form

            jobForm.reset();

        });

}

// Delete Job

function deleteJob(index) {

    let jobs =
        JSON.parse(localStorage.getItem("jobs")) || [];

    jobs.splice(index, 1);

    localStorage.setItem(
        "jobs",
        JSON.stringify(jobs)
    );

    displayJobs();

}
// Edit Job

function editJob(index) {


    const jobs =
        JSON.parse(localStorage.getItem("jobs")) || [];

    const job = jobs[index];

    // Fill Form

    document.getElementById("jobTitle").value =
        job.title;

    document.getElementById("jobLocation").value =
        job.location;

    document.getElementById("jobSkills").value =
        job.skills;

    // Save Edit Index

    editIndex = index;

}
// Apply Job

function applyJob(title) {

    // Get old applied jobs

    let appliedJobs =
        JSON.parse(localStorage.getItem("appliedJobs")) || [];

    // Prevent duplicates

    if (appliedJobs.includes(title)) {

        alert("Already Applied");

        return;

    }

    // Add job

    appliedJobs.push(title);

    // Save

    localStorage.setItem(
        "appliedJobs",
        JSON.stringify(appliedJobs)
    );

    showToast(`Applied for ${title}`);

    showAppliedJobs();

}
// Show Applied Jobs

function showAppliedJobs() {

    const appliedJobsList =
        document.getElementById("appliedJobsList");

    if (appliedJobsList) {

        const appliedJobs =
            JSON.parse(localStorage.getItem("appliedJobs")) || [];

        appliedJobsList.innerHTML = "";

        if (appliedJobs.length === 0) {

            appliedJobsList.innerHTML = `
            <li class="list-group-item">
                No Applied Jobs
            </li>
            `;

        }

        else {

            appliedJobs.forEach(function (job) {

                appliedJobsList.innerHTML += `
                <li class="list-group-item">
                    ${job}
                </li>
                `;

            });

        }

    }

}

// Search Event

const jobSearch =
    document.getElementById("jobSearch");

if (jobSearch) {

    jobSearch.addEventListener("keyup",
        function () {

            displayJobs();

        });

}
// Dashboard Stats

function loadStats() {

    // Total Jobs

    const jobs =
        JSON.parse(localStorage.getItem("jobs")) || [];

    document.getElementById("totalJobs").innerText =
        jobs.length;

    // Applied Jobs

    const appliedJobs =
        JSON.parse(localStorage.getItem("appliedJobs")) || [];

    document.getElementById("appliedCount").innerText =
        appliedJobs.length;

    // Skills Count

    const skills =
        document.getElementById("editSkills");

    if (skills) {

        const skillsArray =
            skills.value.split(",");

        document.getElementById("skillsCount").innerText =
            skillsArray.length;

    }

}

// Load Stats

loadStats();
// Dark Mode

const darkModeBtn =
    document.getElementById("darkModeBtn");

if (darkModeBtn) {

    darkModeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("darkMode", "enabled");

        }

        else {

            localStorage.setItem("darkMode", "disabled");

        }

    });

}

// Load Saved Dark Mode

const darkMode =
    localStorage.getItem("darkMode");

if (darkMode === "enabled") {

    document.body.classList.add("dark-mode");

}
// Profile Image Upload

const imageUpload =
    document.getElementById("imageUpload");
const imageName =
    document.getElementById("imageName");

const profileImage =
    document.getElementById("profileImage");

// Load Saved Image

const savedImage =
    localStorage.getItem("profileImage");

if (savedImage && profileImage) {

    profileImage.src = savedImage;

}

// Upload New Image

if (imageUpload) {

    imageUpload.addEventListener("change", function () {

        const file =
            imageUpload.files[0];

        imageName.innerText = file.name;

        const reader =
            new FileReader();

        reader.onload = function (e) {

            profileImage.src =
                e.target.result;

            localStorage.setItem(
                "profileImage",
                e.target.result
            );

        };

        reader.readAsDataURL(file);

    });

}
// ...existing code...
// Resume Upload

const resumeUpload =
    document.getElementById("resumeUpload");
const resumeName =
    document.getElementById("resumeName");

const viewResumeBtn =
    document.getElementById("viewResumeBtn");

// Load Saved Resume

const savedResume =
    localStorage.getItem("resume");

if (savedResume && viewResumeBtn) {

    viewResumeBtn.href = savedResume;

}

// Upload Resume

if (resumeUpload) {
    resumeUpload.addEventListener("change",
        function () {
            const file =
                resumeUpload.files[0];
            resumeName.innerText = file.name;
            const reader =
                new FileReader();
            reader.onload = function (e) {
                // Save Resume
                localStorage.setItem(
                    "resume",
                    e.target.result
                );
                // Update Link
                viewResumeBtn.href =
                    e.target.result;
                showToast("Resume Uploaded");
            };
            reader.readAsDataURL(file);

        });

    }
