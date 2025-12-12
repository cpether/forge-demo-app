// Task management
let taskCounter = 3;

document.getElementById('addTaskBtn').addEventListener('click', () => {
    const taskList = document.querySelector('.task-list');
    const newTask = document.createElement('div');
    newTask.className = 'task-item';
    taskCounter++;
    newTask.innerHTML = `
        <input type="checkbox" id="task${taskCounter}">
        <label for="task${taskCounter}">New task ${taskCounter}</label>
    `;
    taskList.appendChild(newTask);
});

// Theme switching
document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme');
        document.body.className = `theme-${theme}`;
        document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Set default theme
document.querySelector('.theme-btn[data-theme="blue"]').classList.add('active');

// Clear notifications
document.getElementById('clearNotificationsBtn').addEventListener('click', () => {
    const notificationList = document.getElementById('notificationList');
    notificationList.innerHTML = '<div class="notification">No notifications</div>';
});

// Animate statistics on load
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.abs(Math.floor(duration / range));
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current === end) {
            clearInterval(timer);
        }
        element.textContent = current.toLocaleString();
    }, stepTime);
}

// Animate stats on page load
window.addEventListener('load', () => {
    const usersEl = document.getElementById('users');
    const revenueEl = document.getElementById('revenue');
    const ordersEl = document.getElementById('orders');
    
    setTimeout(() => {
        animateValue(usersEl, 0, 1234, 2000);
        animateValue(ordersEl, 0, 892, 2000);
        
        // Animate revenue
        let revenue = 0;
        const revenueTimer = setInterval(() => {
            revenue += 100;
            if (revenue >= 45678) {
                revenue = 45678;
                clearInterval(revenueTimer);
            }
            revenueEl.textContent = `$${revenue.toLocaleString()}`;
        }, 20);
    }, 500);
});

// Add some interactivity to cards
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', (e) => {
        if (!e.target.closest('button') && !e.target.closest('input')) {
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = '';
            }, 200);
        }
    });
});

