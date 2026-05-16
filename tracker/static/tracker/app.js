document.addEventListener('DOMContentLoaded', function() {

    const loginSection = document.getElementById('login-section');
    const registerSection = document.getElementById('register-section');
    const dashboardSection = document.getElementById('dashboard-section');
    const logoutBtn = document.getElementById('logout-btn');

    function showView(viewName) {
        loginSection.classList.add('d-none');
        registerSection.classList.add('d-none');
        dashboardSection.classList.add('d-none');
        logoutBtn.classList.add('d-none');

        if (viewName === 'login') {
            loginSection.classList.remove('d-none');
        } else if (viewName === 'register') {
            registerSection.classList.remove('d-none');
        } else if (viewName === 'dashboard') {
            dashboardSection.classList.remove('d-none');
            logoutBtn.classList.remove('d-none');
            loadHabits(); 
        }
    }

    document.getElementById('to-register').addEventListener('click', (e) => { e.preventDefault(); showView('register'); });
    document.getElementById('to-login').addEventListener('click', (e) => { e.preventDefault(); showView('login'); });

    function getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }

    
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;

        fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCookie('csrftoken')
            },
            body: JSON.stringify({ username, password })
        })
        .then(response => response.json().then(data => ({ status: response.status, body: data })))
        .then(res => {
            if (res.status === 200) {
                window.location.reload();
            } else {
                const errorDiv = document.getElementById('login-error');
                errorDiv.innerText = res.body.error;
                errorDiv.classList.remove('d-none');
            }
        });
    });

    document.getElementById('register-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('register-username').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;

        fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCookie('csrftoken')
            },
            body: JSON.stringify({ username, email, password })
        })
        .then(response => response.json().then(data => ({ status: response.status, body: data })))
        .then(res => {
            if (res.status === 201) {
                window.location.reload();
            } else {
                const errorDiv = document.getElementById('register-error');
                errorDiv.innerText = res.body.error;
                errorDiv.classList.remove('d-none');
            }
        });
    });

    logoutBtn.addEventListener('click', function() {
        fetch('/api/logout')
        .then(response => {
            if (response.ok) {
                window.location.reload();
            }
        });
    });

function loadHabits() {
        fetch('/api/habits')
        .then(response => response.json())
        .then(habits => {
            const container = document.getElementById('habits-container');
            container.innerHTML = ''; 

            if (habits.length === 0) {
                container.innerHTML = `<p class="text-muted text-center w-100">No habits added yet. Start by creating one!</p>`;
                return;
            }

            habits.forEach(habit => {
                const card = document.createElement('div');
                card.className = 'col';
                
                let progressText = '';
                if (habit.habit_type === 'boolean') {
                    progressText = habit.today_value >= habit.target ? 'Done ✅' : 'Not Done Yet ❌';
                } else {
                    progressText = `Today: ${habit.today_value} / ${habit.target} ${habit.unit || ''}`;
                }

                card.innerHTML = `
                    <div class="card h-100 border-start border-primary border-3 shadow-sm">
                        <div class="card-body">
                            <h5 class="card-title d-flex justify-content-between align-items-center">
                                ${habit.name}
                                <span class="badge" style="background-color: #ffe6e6; color: #ff5a5a;">
                                    🔥 ${habit.streak} Days
                                </span>
                            </h5>
                            <p class="card-text text-muted small mb-2">${habit.description || 'No description.'}</p>
                            <p class="fw-bold small text-primary mb-3">${progressText}</p>
                            <div class="d-flex justify-content-between align-items-center">
                                <button class="btn btn-sm btn-success log-btn" data-id="${habit.id}">
                                    ${habit.habit_type === 'boolean' ? 'Mark Done' : 'Log +1'}
                                </button>
                                <button class="btn btn-sm btn-outline-danger delete-btn" data-id="${habit.id}">Delete</button>
                            </div>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });

            document.querySelectorAll('.log-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const habitId = this.getAttribute('data-id');
                    fetch(`/api/habits/${habitId}/log`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-CSRFToken': getCookie('csrftoken')
                        },
                        body: JSON.stringify({ value: 1 })
                    })
                    .then(response => response.json())
                    .then(data => {
                        loadHabits(); 
                    });
                });
            });

            document.querySelectorAll('.delete-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const habitId = this.getAttribute('data-id');
                    if (confirm("Are you sure you want to delete this habit?")) {
                        fetch(`/api/habits/${habitId}/delete`, {
                            method: 'DELETE',
                            headers: {
                                'X-CSRFToken': getCookie('csrftoken')
                            }
                        })
                        .then(response => response.json())
                        .then(data => {
                            loadHabits(); 
                        });
                    }
                });
            });

        })
        .catch(err => {
            console.log(err);
            showView('login');
        });
    }

    document.getElementById('habit-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('habit-name').value;
        const habit_type = document.getElementById('habit-type').value;
        const target = document.getElementById('habit-target').value;
        const unit = document.getElementById('habit-unit').value;

        fetch('/api/habits', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCookie('csrftoken')
            },
            body: JSON.stringify({ name, habit_type, target, unit })
        })
        .then(response => {
            if (response.status === 201) {
                document.getElementById('habit-form').reset(); 
                loadHabits(); 
            } else {
                alert("Error creating habit");
            }
        });
    });

    const isAuth = document.body.getAttribute('data-authenticated') === 'true';
    if (isAuth) {
        showView('dashboard');
    } else {
        showView('login');
    }
});