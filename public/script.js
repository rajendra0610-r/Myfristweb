
async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const data = await response.json();
    return { response, data };
}

// Registration
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const message = document.getElementById("registerMessage");
        const button = registerForm.querySelector("button");

        button.disabled = true;
        message.textContent = "Please wait...";

        try {
            const { response, data } = await apiRequest(
                "/api/register",
                {
                    method: "POST",
                    body: JSON.stringify({
                        name: document.getElementById("name").value,
                        email: document.getElementById("email").value,
                        password: document.getElementById("password").value
                    })
                }
            );

            message.textContent = data.message;

            if (response.ok) {
                message.style.color = "green";
                registerForm.reset();

                setTimeout(() => {
                    window.location.href = "/login.html";
                }, 1200);
            } else {
                message.style.color = "red";
            }

        } catch (error) {
            message.textContent = "Server connection failed";
            message.style.color = "red";
        } finally {
            button.disabled = false;
        }
    });
}

// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const message = document.getElementById("loginMessage");
        const button = loginForm.querySelector("button");

        button.disabled = true;
        message.textContent = "Logging in...";

        try {
            const { response, data } = await apiRequest(
                "/api/login",
                {
                    method: "POST",
                    body: JSON.stringify({
                        email: document.getElementById("loginEmail").value,
                        password: document.getElementById("loginPassword").value
                    })
                }
            );

            message.textContent = data.message;

            if (response.ok) {
                message.style.color = "green";

                setTimeout(() => {
                    window.location.href = "/dashboard.html";
                }, 500);
            } else {
                message.style.color = "red";
            }

        } catch (error) {
            message.textContent = "Server connection failed";
            message.style.color = "red";
        } finally {
            button.disabled = false;
        }
    });
}

// Dashboard protection and profile loading
if (window.location.pathname === "/dashboard.html") {
    async function loadProfile() {
        try {
            const { response, data } = await apiRequest("/api/me");

            if (!response.ok) {
                window.location.href = "/login.html";
                return;
            }

            document.getElementById("userName").textContent =
                data.user.name;

            document.getElementById("profileName").value =
                data.user.name;

            document.getElementById("profileEmail").value =
                data.user.email;

        } catch (error) {
            window.location.href = "/login.html";
        }
    }

    loadProfile();
}

// Update Profile
const profileForm = document.getElementById("profileForm");

if (profileForm) {
    profileForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const message = document.getElementById("profileMessage");

        try {
            const { response, data } = await apiRequest(
                "/api/profile",
                {
                    method: "PUT",
                    body: JSON.stringify({
                        name: document.getElementById("profileName").value
                    })
                }
            );

            message.textContent = data.message;
            message.style.color = response.ok ? "green" : "red";

            if (response.ok) {
                document.getElementById("userName").textContent =
                    data.user.name;
            }

        } catch (error) {
            message.textContent = "Update failed";
            message.style.color = "red";
        }
    });
}

// Logout
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
        try {
            const { response } = await apiRequest(
                "/api/logout",
                { method: "POST" }
            );

            if (response.ok) {
                window.location.href = "/";
            }

        } catch (error) {
            alert("Logout failed");
        }
    });
}
