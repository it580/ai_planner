// Initialize Lucide icons
lucide.createIcons();

// State Management
const state = {
    currentTab: 'dashboard',
    tasks: [
        { id: 1, subject: 'Quantum Physics', title: 'Schrödinger Equation Review', time: '09:00 AM - 10:30 AM', completed: false, type: 'math' },
        { id: 2, subject: 'Organic Chemistry', title: 'Carbonyl Compounds Quiz', time: '11:00 AM - 12:30 PM', completed: false, type: 'science' },
        { id: 3, subject: 'Advanced Calculus', title: 'Vector Fields Assignment', time: '02:00 PM - 03:30 PM', completed: false, type: 'math' }
    ],
    timer: {
        minutes: 25,
        seconds: 0,
        isActive: false,
        interval: null,
        totalSeconds: 25 * 60
    }
};

// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');
const dashboardSchedule = document.getElementById('dashboard-schedule');
const plannerForm = document.getElementById('ai-planner-form');
const aiModal = document.getElementById('ai-modal');
const timerClock = document.getElementById('timer-clock');
const btnStartTimer = document.getElementById('btn-start-timer');
const timerProgress = document.querySelector('.timer-progress');

// Navigation Logic
navItems.forEach(item => {
    item.addEventListener('click', () => {
        const tab = item.getAttribute('data-tab');
        switchTab(tab);
    });
});

function switchTab(tabId) {
    state.currentTab = tabId;
    
    // Update Nav UI
    navItems.forEach(nav => {
        nav.classList.remove('active');
        if (nav.getAttribute('data-tab') === tabId) nav.classList.add('active');
    });

    // Update View UI
    views.forEach(view => {
        view.classList.remove('active');
        if (view.id === `${tabId}-view`) view.classList.add('active');
    });

    if (tabId === 'dashboard') renderDashboard();
}

// Dashboard Rendering
function renderDashboard() {
    dashboardSchedule.innerHTML = '';
    state.tasks.forEach(task => {
        const item = document.createElement('div');
        item.className = 'schedule-item';
        item.innerHTML = `
            <div class="time-slot">${task.time}</div>
            <div class="subject-tag tag-${task.type}">${task.subject}</div>
            <div class="task-info">
                <strong>${task.title}</strong>
            </div>
            <button class="icon-btn" style="margin-left: auto;">
                <i data-lucide="${task.completed ? 'check-circle' : 'circle'}"></i>
            </button>
        `;
        dashboardSchedule.appendChild(item);
    });
    lucide.createIcons();
}

// AI Planner Logic
plannerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const subject = document.getElementById('subject-input').value;
    const date = document.getElementById('date-input').value;

    // Show AI Generation Modal
    aiModal.classList.remove('hidden');

    // Simulate AI Processing
    setTimeout(() => {
        const newTasks = [
            { id: Date.now(), subject: subject, title: `Deep Dive: ${subject} Fundamentals`, time: '09:00 AM - 11:00 AM', completed: false, type: 'science' },
            { id: Date.now() + 1, subject: subject, title: `Active Recall: ${subject} Mock Test`, time: '01:00 PM - 02:30 PM', completed: false, type: 'math' },
            { id: Date.now() + 2, subject: subject, title: `Spaced Repetition: ${subject} Flashcards`, time: '04:00 PM - 05:00 PM', completed: false, type: 'science' }
        ];

        state.tasks = [...state.tasks, ...newTasks];
        aiModal.classList.add('hidden');
        switchTab('dashboard');
        
        // Show success notification (simple alert for now)
        alert(`AI has generated a custom plan for ${subject} ending on ${date}!`);
    }, 3000);
});

// Focus Timer Logic
function updateTimerUI() {
    const mins = state.timer.minutes.toString().padStart(2, '0');
    const secs = state.timer.seconds.toString().padStart(2, '0');
    timerClock.textContent = `${mins}:${secs}`;

    // Update circle progress
    const total = state.timer.totalSeconds;
    const current = state.timer.minutes * 60 + state.timer.seconds;
    const offset = 283 - (current / total) * 283;
    timerProgress.style.strokeDashoffset = offset;
}

btnStartTimer.addEventListener('click', () => {
    if (state.timer.isActive) {
        clearInterval(state.timer.interval);
        state.timer.isActive = false;
        btnStartTimer.textContent = 'Start Focus';
        btnStartTimer.classList.remove('btn-secondary');
        btnStartTimer.classList.add('btn-primary');
    } else {
        state.timer.isActive = true;
        btnStartTimer.textContent = 'Pause';
        btnStartTimer.classList.remove('btn-primary');
        btnStartTimer.classList.add('btn-secondary');
        
        state.timer.interval = setInterval(() => {
            if (state.timer.seconds === 0) {
                if (state.timer.minutes === 0) {
                    clearInterval(state.timer.interval);
                    state.timer.isActive = false;
                    alert('Focus Session Complete!');
                    resetTimer();
                    return;
                }
                state.timer.minutes--;
                state.timer.seconds = 59;
            } else {
                state.timer.seconds--;
            }
            updateTimerUI();
        }, 1000);
    }
});

document.getElementById('btn-reset').addEventListener('click', resetTimer);

function resetTimer() {
    clearInterval(state.timer.interval);
    state.timer.isActive = false;
    state.timer.minutes = 25;
    state.timer.seconds = 0;
    btnStartTimer.textContent = 'Start Focus';
    updateTimerUI();
}

// Initial Render
renderDashboard();
updateTimerUI();
