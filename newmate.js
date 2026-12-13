let isLoginMode = true;
let currentLang = 'th';

const translations = {
    th: {
        auth_title: "เข้าสู่ระบบ Task Mate",
        auth_subtitle: "ผู้ช่วยจัดการงานและการเรียนของคุณในที่เดียว",
        lbl_name: "ชื่อ-นามสกุล",
        lbl_email: "อีเมล",
        lbl_pass: "รหัสผ่าน",
        auth_btn: "เข้าสู่ระบบ",
        auth_switch: "ยังไม่มีบัญชีใช่หรือไม่?",
        auth_switch_btn: "สมัครสมาชิก",
        
        signup_title: "สมัครสมาชิก Task Mate",
        signup_subtitle: "เริ่มต้นจัดระเบียบการเรียนของคุณวันนี้",
        signup_btn: "สมัครสมาชิก",
        signup_switch: "มีบัญชีอยู่แล้ว?",
        signup_switch_btn: "เข้าสู่ระบบ",

        menu_dashboard: "หน้าหลัก",
        menu_subjects: "วิชาเรียน",
        menu_tasks: "จัดการงาน",
        menu_group: "งานกลุ่ม",
        menu_exams: "ตารางสอบ",
        menu_calendar: "ปฏิทิน",

        welcome: "ยินดีต้อนรับกลับมา, Task Mate!",
        dash_desc: "นี่คือภาพรวมตารางงานและการเรียนที่คุณจัดระเบียบไว้วันนี้",
        progress_title: "ความคืบหน้างานรวม (Overall Progress)",
        stat_subjects: "วิชาทั้งหมด",
        stat_active_courses: "วิชาที่กำลังศึกษา",
        stat_tasks: "งานทั้งหมด",
        stat_managed: "งานในระบบ Task Mate",
        stat_exams: "สอบเร็วๆ นี้",
        stat_upcoming_exam: "กำหนดการสอบ",
        stat_streak: "ความต่อเนื่อง",
        stat_days: "วันติดต่อกัน",

        top_priority_title: "งานด่วนที่ต้องทำก่อน",
        view_all: "ดูทั้งหมด",
        quick_actions: "ทางลัดด่วน",
        qa_add: "เพิ่มงาน & จัดลำดับ",
        qa_group: "จัดการงานกลุ่ม",
        qa_sync: "ซิงค์ปฏิทินในเครื่อง",

        sub_title: "วิชาเรียนทั้งหมด",
        sub_add: "เพิ่มวิชาเรียน",
        task_main_title: "จัดการงาน & จัดลำดับความสำคัญ",
        task_main_desc: "ระบบ Task Mate จะวิเคราะห์ความเร่งด่วนและจัดเรียงงานสำคัญให้อยู่บนสุดเสมอ",
        task_add_btn: "เพิ่มงานใหม่",
        th_status: "สถานะ",
        th_priority: "ความสำคัญ",
        th_name: "ชื่องาน",
        th_subject: "วิชาเรียน",
        th_deadline: "กำหนดส่ง",
        th_action: "จัดการ",

        group_main_title: "ระบบงานกลุ่มและการทำงานร่วมกัน",
        group_main_desc: "จัดการโปรเจกต์กลุ่ม สมาชิกในทีม และติดตามงานกลุ่มได้ในที่เดียว",
        group_add_btn: "เพิ่มงานกลุ่ม",

        exam_title: "ตารางสอบ (Exam Schedules)",
        exam_add: "เพิ่มตารางสอบ",

        cal_title: "ปฏิทินงาน & ซิงค์กับเครื่อง",
        cal_desc: "เชื่อมตารางงานและกำหนดส่งเข้ากับปฏิทินในมือถือหรือคอมพิวเตอร์ของคุณ",
        sync_btn: "ซิงค์ปฏิทิน (.ics)",

        footer_desc: "แพลตฟอร์มจัดการงาน การบ้าน และตารางเรียนสำหรับนักศึกษา ออกแบบด้วยความใส่ใจเพื่อชีวิตการเรียนที่ดีขึ้น",
        footer_links: "ลิงก์ด่วน",
        footer_support: "ช่วยเหลือ & นโยบาย",
        footer_about: "เกี่ยวกับเรา",
        footer_contact: "ติดต่อเรา",
        footer_privacy: "นโยบายความเป็นส่วนตัว",
        footer_help: "ศูนย์ช่วยเหลือ",
        footer_user_section: "บัญชีผู้ใช้",
        footer_rights: "© 2026 Task Mate Student Task Management System. สงวนลิขสิทธิ์ทั้งหมด",
        notif_title: "การแจ้งเตือนงาน"
    },
    en: {
        auth_title: "Log in to Task Mate",
        auth_subtitle: "Your personal academic and task management assistant.",
        lbl_name: "Full Name",
        lbl_email: "Email",
        lbl_pass: "Password",
        auth_btn: "Log In",
        auth_switch: "Don't have an account?",
        auth_switch_btn: "Sign Up",
        
        signup_title: "Create Task Mate Account",
        signup_subtitle: "Start organizing your study life today.",
        signup_btn: "Sign Up",
        signup_switch: "Already have an account?",
        signup_switch_btn: "Log In",

        menu_dashboard: "Dashboard",
        menu_subjects: "Subjects",
        menu_tasks: "Smart Tasks",
        menu_group: "Group Tasks",
        menu_exams: "Exams",
        menu_calendar: "Calendar",

        welcome: "Welcome back, Task Mate!",
        dash_desc: "Here is your academic overview and task priority list for today.",
        progress_title: "Overall Task Progress",
        stat_subjects: "Total Subjects",
        stat_active_courses: "Active courses",
        stat_tasks: "Total Tasks",
        stat_managed: "Managed in Task Mate",
        stat_exams: "Upcoming Exams",
        stat_upcoming_exam: "Exam schedule",
        stat_streak: "Study Streak",
        stat_days: "Days in a row",

        top_priority_title: "Top Priority Deadlines",
        view_all: "View all",
        quick_actions: "Quick Actions",
        qa_add: "Add Task & Priority",
        qa_group: "Manage Group Tasks",
        qa_sync: "Sync Device Calendar",

        sub_title: "All Subjects",
        sub_add: "Add Subject",
        task_main_title: "Smart Task Prioritization",
        task_main_desc: "Task Mate analyzes urgency and automatically ranks your important tasks at the top.",
        task_add_btn: "Add New Task",
        th_status: "Status",
        th_priority: "Priority",
        th_name: "Task Name",
        th_subject: "Subject",
        th_deadline: "Deadline",
        th_action: "Actions",

        group_main_title: "Group Tasks & Collaboration",
        group_main_desc: "Manage team projects, assign members, and track group assignments in one place.",
        group_add_btn: "Add Group Task",

        exam_title: "Exam Schedules",
        exam_add: "Add Exam",

        cal_title: "Calendar & Device Sync",
        cal_desc: "Export and sync your study schedules and deadlines directly to your device calendar.",
        sync_btn: "Sync (.ics)",

        footer_desc: "Smart task and assignment management platform designed with care to elevate your student life.",
        footer_links: "Quick Links",
        footer_support: "Support & Policy",
        footer_about: "About Us",
        footer_contact: "Contact",
        footer_privacy: "Privacy Policy",
        footer_help: "Help Center",
        footer_user_section: "User Account",
        footer_rights: "© 2026 Task Mate Student Task Management System. All rights reserved.",
        notif_title: "Task Reminders"
    }
};

let tasks = JSON.parse(localStorage.getItem('taskmate_tasks')) || [
    { id: 1, name: 'Project Management Report', subject: 'IT Thinking Skills', date: '2026-12-15', importance: 'high', completed: false },
    { id: 2, name: 'Database ER Diagram Homework', subject: 'Math for IT', date: '2026-12-20', importance: 'medium', completed: false }
];

let groupTasks = JSON.parse(localStorage.getItem('taskmate_groups')) || [
    { id: 101, name: 'Web Front-End Assignment Project', members: ['Alex', 'Sarah', 'John'], date: '2026-12-18', completed: false },
    { id: 102, name: 'System Analysis Case Study', members: ['Haifa', 'Shifa'], date: '2026-12-22', completed: false }
];

let exams = JSON.parse(localStorage.getItem('taskmate_exams')) || [
    { id: 1, type: 'Midterm Exam', name: 'IT Thinking Skills (IT2301)', room: 'Room: 30-202 | Time: 09:00 - 11:00', date: '2026-12-24' }
];

let subjects = JSON.parse(localStorage.getItem('taskmate_subjects')) || [
    { id: 1, code: 'IT 2301', name: 'IT Thinking Skills', time: 'Class: Mon 13:10 - 16:00 (30-202)' },
    { id: 2, code: 'GE 2100', name: 'AI Quran for Quality Life', time: 'Class: Wed 07:30 - 08:50 (30-202)' },
    { id: 3, code: 'IT 2302', name: 'Math for IT', time: 'Class: Fri 09:00 - 11:50 (30-205)' }
];

// Initialize Lucide Icons on load
document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();
    updateDateDisplay();
    applyTranslations();
});

function updateDateDisplay() {
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    const dateEl = document.getElementById('current-date-display');
    if (dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', options);
}

function saveData() {
    localStorage.setItem('taskmate_tasks', JSON.stringify(tasks));
    localStorage.setItem('taskmate_groups', JSON.stringify(groupTasks));
    localStorage.setItem('taskmate_exams', JSON.stringify(exams));
    localStorage.setItem('taskmate_subjects', JSON.stringify(subjects));
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    updateAuthTexts();

    // บังคับกรอกชื่อเฉพาะตอนกด Sign Up
    const nameInput = document.getElementById('input-name');
    if (nameInput) {
        nameInput.required = !isLoginMode;
    }
}

function handleAuth(event) {
    if (event) event.preventDefault();
    
    const emailInput = document.getElementById('input-email');
    const passInput = document.getElementById('input-pass');
    const nameInput = document.getElementById('input-name');

    const email = emailInput ? emailInput.value.trim() : '';
    const pass = passInput ? passInput.value.trim() : '';
    const name = nameInput ? nameInput.value.trim() : '';

    // 1. เช็กโหมดสมัครสมาชิก (Sign Up) ต้องกรอกชื่อด้วย
    if (!isLoginMode && !name) {
        alert(currentLang === 'th' ? 'กรุณากรอกชื่อ-นามสกุล' : 'Please enter your full name.');
        nameInput?.focus();
        return;
    }

    // 2. เช็กว่ากรอกอีเมลและรหัสผ่านครบหรือไม่
    if (!email || !pass) {
        alert(currentLang === 'th' ? 'กรุณากรอกอีเมลและรหัสผ่านให้ครบถ้วน' : 'Please enter both email and password.');
        if (!email) emailInput?.focus();
        else passInput?.focus();
        return;
    }

    // 3. เช็กรูปแบบอีเมลเบื้องต้น
    if (!email.includes('@') || !email.includes('.')) {
        alert(currentLang === 'th' ? 'รูปแบบอีเมลไม่ถูกต้อง' : 'Please enter a valid email address.');
        emailInput?.focus();
        return;
    }

    // ถ้าผ่านเงื่อนไขทั้งหมด จึงอนุญาตให้เข้าสู่ระบบ
    const footerUser = document.getElementById('footer-user-info');
    const headerUser = document.getElementById('header-user-name');
    if (footerUser) footerUser.innerText = `Logged in as: ${email}`;
    if (headerUser) headerUser.innerText = name || email.split('@')[0];

    const authScreen = document.getElementById('auth-screen');
    const appWrapper = document.getElementById('app-wrapper');
    
    if (authScreen) authScreen.classList.add('hidden');
    if (appWrapper) appWrapper.classList.remove('hidden');
    
    renderTasks();
    renderGroupTasks();
    renderExams();
    renderSubjects();
    renderCalendar();
    renderNotifications();
    lucide.createIcons();

}

function logout() {
    document.getElementById('app-wrapper').classList.add('hidden');
    document.getElementById('auth-screen').classList.remove('hidden');
}

function switchTab(tabName) {
    document.querySelectorAll('[id^="tab-"]').forEach(el => el.classList.add('hidden'));
    document.getElementById(`tab-${tabName}`).classList.remove('hidden');

    // Update Slim Rail Icons
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('bg-charcoal', 'dark:bg-sageaccent', 'text-white');
        link.classList.add('text-stone-500');
        if (link.getAttribute('data-tab') === tabName) {
            link.classList.remove('text-stone-500');
            link.classList.add('bg-charcoal', 'dark:bg-sageaccent', 'text-white');
        }
    });

    // Update Top Folder Tabs
    document.querySelectorAll('.top-tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-tab') === tabName) {
            btn.classList.add('active');
        }
    });

    // Update Header Title
    const titles = {
        dashboard: 'Dashboard',
        subjects: 'Subjects',
        assignments: 'Smart Tasks',
        grouptasks: 'Group Tasks',
        exams: 'Exams',
        calendar: 'Calendar'
    };
    document.getElementById('header-page-title').innerText = titles[tabName] || 'Task Mate';

    if(tabName === 'calendar') renderCalendar();
    if(tabName === 'dashboard' || tabName === 'assignments') renderTasks();
    if(tabName === 'grouptasks') renderGroupTasks();
    if(tabName === 'exams') renderExams();
    if(tabName === 'subjects') renderSubjects();
    lucide.createIcons();
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('-translate-x-full');
}

function setTheme(mode) {
    const html = document.documentElement;
    const btnDark = document.getElementById('btn-theme-dark');
    const btnLight = document.getElementById('btn-theme-light');
    if (mode === 'dark') {
        html.classList.add('dark');
        btnDark.classList.add('bg-stone-800', 'text-white');
        btnLight.classList.remove('bg-sagebg', 'text-stone-800');
    } else {
        html.classList.remove('dark');
        btnLight.classList.add('bg-sagebg', 'text-stone-800');
        btnDark.classList.remove('bg-stone-800', 'text-white');
    }
}

function toggleNotifications() {
    document.getElementById('notif-dropdown').classList.toggle('hidden');
}

function openTaskModal() { document.getElementById('task-modal').classList.remove('hidden'); }
function closeTaskModal() { document.getElementById('task-modal').classList.add('hidden'); }
function openGroupModal() { document.getElementById('group-modal').classList.remove('hidden'); }
function closeGroupModal() { document.getElementById('group-modal').classList.add('hidden'); }
function openExamModal() { document.getElementById('exam-modal').classList.remove('hidden'); }
function closeExamModal() { document.getElementById('exam-modal').classList.add('hidden'); }
function openSubjectModal() { document.getElementById('subject-modal').classList.remove('hidden'); }
function closeSubjectModal() { document.getElementById('subject-modal').classList.add('hidden'); }

function calculatePriorityScore(task) {
    const today = new Date();
    const deadline = new Date(task.date);
    const diffDays = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
    let score = 0;
    if (diffDays <= 2) score += 100;
    else if (diffDays <= 7) score += 50;
    else score += 10;
    if (task.importance === 'high') score += 40;
    if (task.importance === 'medium') score += 20;
    return score;
}

function getSortedTasks() {
    return [...tasks].sort((a, b) => calculatePriorityScore(b) - calculatePriorityScore(a));
}

function handleAddTask(event) {
    event.preventDefault();
    tasks.push({
        id: Date.now(),
        name: document.getElementById('new-task-name').value,
        subject: document.getElementById('new-task-subject').value,
        date: document.getElementById('new-task-date').value,
        importance: document.getElementById('new-task-importance').value,
        completed: false
    });
    saveData();
    closeTaskModal();
    renderTasks();
    renderNotifications();
    event.target.reset();
}

function handleAddGroupTask(event) {
    event.preventDefault();
    groupTasks.push({
        id: Date.now(),
        name: document.getElementById('new-group-name').value,
        members: document.getElementById('new-group-members').value.split(',').map(m => m.trim()),
        date: document.getElementById('new-group-date').value,
        completed: false
    });
    saveData();
    closeGroupModal();
    renderGroupTasks();
    event.target.reset();
}

function handleAddExam(event) {
    event.preventDefault();
    exams.push({
        id: Date.now(),
        type: document.getElementById('new-exam-type').value,
        name: document.getElementById('new-exam-name').value,
        room: document.getElementById('new-exam-room').value,
        date: document.getElementById('new-exam-date').value
    });
    saveData();
    closeExamModal();
    renderExams();
    event.target.reset();
}

function handleAddSubject(event) {
    event.preventDefault();
    subjects.push({
        id: Date.now(),
        code: document.getElementById('new-sub-code').value,
        name: document.getElementById('new-sub-name').value,
        time: document.getElementById('new-sub-time').value
    });
    saveData();
    closeSubjectModal();
    renderSubjects();
    event.target.reset();
}

function toggleTaskComplete(id) {
    const task = tasks.find(t => t.id === id);
    if (task) { task.completed = !task.completed; saveData(); renderTasks(); }
}

function toggleGroupComplete(id) {
    const task = groupTasks.find(t => t.id === id);
    if (task) { task.completed = !task.completed; saveData(); renderGroupTasks(); }
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveData();
    renderTasks();
    renderNotifications();
}

function deleteGroupTask(id) {
    groupTasks = groupTasks.filter(t => t.id !== id);
    saveData();
    renderGroupTasks();
}

function deleteExam(id) {
    exams = exams.filter(e => e.id !== id);
    saveData();
    renderExams();
}

function deleteSubject(id) {
    subjects = subjects.filter(s => s.id !== id);
    saveData();
    renderSubjects();
}

function updateProgress() {
    const total = tasks.length + groupTasks.length;
    if (total === 0) {
        document.getElementById('progress-percent').innerText = '0%';
        document.getElementById('progress-bar-fill').style.width = '0%';
        return;
    }
    const completedCount = tasks.filter(t => t.completed).length + groupTasks.filter(t => t.completed).length;
    const percent = Math.round((completedCount / total) * 100);
    document.getElementById('progress-percent').innerText = percent + '%';
    document.getElementById('progress-bar-fill').style.width = percent + '%';
}

function renderNotifications() {
    const list = document.getElementById('notif-list');
    if(!list) return;
    list.innerHTML = '';
    tasks.forEach(t => {
        list.innerHTML += `
        <div class="p-3 rounded-2xl bg-sagecard dark:bg-stone-800/70 border border-sageborder/60 dark:border-stone-700 flex justify-between items-center">
            <div>
                <p class="font-semibold text-stone-800 dark:text-stone-100">${t.name}</p>
                <p class="text-[11px] text-stone-500 mt-0.5">Due: ${t.date}</p>
            </div>
            <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 font-semibold text-[10px]">Active</span>
        </div>`;
    });
}

function syncWithDeviceCalendar() {
    let icsContent = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Task Mate//Student Calendar//EN\n";
    tasks.forEach(task => {
        let cleanDate = task.date.replace(/-/g, '');
        icsContent += `BEGIN:VEVENT\nSUMMARY:${task.name} (${task.subject})\nDTSTART;VALUE=DATE:${cleanDate}\nDTEND;VALUE=DATE:${cleanDate}\nEND:VEVENT\n`;
    });
    icsContent += "END:VCALENDAR";
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'task-mate-calendar.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert('Calendar synced successfully!');
}

function getPriorityBadgeStyle(importance) {
    /* โทนสีพาสเทลถอดแบบป้าย Medium 5/10, High 8/10, Low 3/10 ในภาพต้นแบบ */
    if (importance === 'high') {
        return {
            classes: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
            label: 'High 9/10'
        };
    } else if (importance === 'medium') {
        return {
            classes: 'bg-indigo-50 text-indigo-600 border border-indigo-200/80 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800',
            label: 'Medium 5/10'
        };
    } else {
        return {
            classes: 'bg-rose-50 text-rose-600 border border-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
            label: 'Low 3/10'
        };
    }
}

function renderTasks() {
    const sorted = getSortedTasks();
    const tbody = document.getElementById('task-table-body');
    const dashList = document.getElementById('dashboard-priority-list');
    const statTotal = document.getElementById('stat-total-tasks');
    const badgeCount = document.getElementById('badge-task-count');

    if(statTotal) statTotal.innerText = tasks.length;
    if(badgeCount) badgeCount.innerText = tasks.length;
    if(tbody) tbody.innerHTML = '';
    if(dashList) dashList.innerHTML = '';

    sorted.forEach((task, index) => {
        const badge = getPriorityBadgeStyle(task.importance);

        if(tbody) {
            tbody.innerHTML += `
            <tr class="hover:bg-sagecard/60 dark:hover:bg-stone-800/40 transition ${task.completed ? 'opacity-50 line-through' : ''}">
                <td class="p-4 text-center">
                    <input type="checkbox" ${task.completed ? 'checked' : ''} onclick="toggleTaskComplete(${task.id})" class="w-4 h-4 rounded accent-charcoal cursor-pointer">
                </td>
                <td class="p-4">
                    <span class="px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center space-x-1 ${badge.classes}">
                        <span>#${index + 1} • ${badge.label}</span>
                    </span>
                </td>
                <td class="p-4 font-semibold text-stone-800 dark:text-stone-100">${task.name}</td>
                <td class="p-4 text-stone-500 text-xs">${task.subject}</td>
                <td class="p-4 font-medium text-xs text-stone-700 dark:text-stone-300">${task.date}</td>
                <td class="p-4 text-center">
                    <button onclick="deleteTask(${task.id})" class="w-8 h-8 rounded-full hover:bg-rose-50 dark:hover:bg-rose-950/40 text-stone-400 hover:text-rose-600 inline-flex items-center justify-center transition">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </td>
            </tr>`;
        }

        /* การ์ดใน Dashboard ดีไซน์แบบ Offer Card ในภาพต้นแบบ (มีกล่อง 2 ช่องข้างใน + ปุ่ม View/Complete) */
        if(dashList && index < 2) {
            dashList.innerHTML += `
            <div class="p-4 rounded-3xl border border-sageborder dark:border-stone-800 bg-white dark:bg-stone-800/40 flex flex-col justify-between space-y-3 hover:shadow-xs">
                <div class="flex justify-between items-center">
                    <div class="flex items-center space-x-2">
                        <div class="w-6 h-6 rounded-full bg-charcoal dark:bg-sageaccent text-white flex items-center justify-center text-[10px] font-bold">#${index + 1}</div>
                        <span class="font-semibold text-xs text-stone-700 dark:text-stone-200 truncate max-w-[110px]">${task.subject}</span>
                    </div>
                    <span class="px-2 py-0.5 rounded-md text-[10px] font-semibold ${badge.classes}">${badge.label}</span>
                </div>

                <div class="grid grid-cols-2 gap-2">
                    <div class="bg-sagecard dark:bg-stone-800 p-2.5 rounded-2xl">
                        <span class="text-[10px] text-stone-400 block">Type</span>
                        <span class="text-[11px] font-medium text-stone-700 dark:text-stone-200">Assignment</span>
                    </div>
                    <div class="bg-sagecard dark:bg-stone-800 p-2.5 rounded-2xl">
                        <span class="text-[10px] text-stone-400 block">Due date</span>
                        <span class="text-[11px] font-medium text-stone-700 dark:text-stone-200">${task.date}</span>
                    </div>
                </div>

                <div>
                    <h4 class="font-semibold text-sm text-stone-900 dark:text-white truncate">${task.name}</h4>
                </div>

                <div class="grid grid-cols-2 gap-2 pt-1">
                    <button onclick="switchTab('assignments')" class="py-2 px-3 rounded-full bg-sagecard dark:bg-stone-800 hover:bg-sageborder/70 text-[11px] font-medium text-stone-700 dark:text-stone-200 transition">View details</button>
                    <button onclick="toggleTaskComplete(${task.id})" class="py-2 px-3 rounded-full bg-charcoal dark:bg-sageaccent text-white text-[11px] font-medium hover:opacity-90 transition">
                        ${task.completed ? 'Completed' : 'Mark resolved'}
                    </button>
                </div>
            </div>`;
        }
    });
    updateProgress();
    lucide.createIcons();
}

function renderGroupTasks() {
    const grid = document.getElementById('group-tasks-grid');
    if(!grid) return;
    grid.innerHTML = '';
    groupTasks.forEach(g => {
        let memberBadges = g.members.join(', ');
        grid.innerHTML += `
        <div class="bg-white dark:bg-stone-800/40 p-5 rounded-3xl border border-sageborder dark:border-stone-800 flex flex-col justify-between space-y-4 ${g.completed ? 'opacity-60' : ''}">
            <div class="flex justify-between items-center">
                <div class="flex items-center space-x-2">
                    <div class="w-7 h-7 rounded-full bg-sagecard dark:bg-stone-700 flex items-center justify-center text-stone-700 dark:text-stone-200">
                        <i data-lucide="folder-kanban" class="w-3.5 h-3.5"></i>
                    </div>
                    <span class="font-semibold text-xs text-stone-700 dark:text-stone-300">Group Project</span>
                </div>
                <span class="px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-50 text-indigo-600 border border-indigo-200/80 dark:bg-indigo-950/50 dark:text-indigo-300">
                    ${g.members.length} Members
                </span>
            </div>

            <!-- 2 Sub-boxes like the reference image -->
            <div class="grid grid-cols-2 gap-2">
                <div class="bg-sagecard dark:bg-stone-800 p-3 rounded-2xl">
                    <span class="text-[10px] text-stone-400 flex items-center gap-1"><i data-lucide="users" class="w-3 h-3"></i> Team</span>
                    <span class="text-xs font-medium text-stone-800 dark:text-stone-200 truncate block mt-0.5" title="${memberBadges}">${memberBadges}</span>
                </div>
                <div class="bg-sagecard dark:bg-stone-800 p-3 rounded-2xl">
                    <span class="text-[10px] text-stone-400 flex items-center gap-1"><i data-lucide="calendar" class="w-3 h-3"></i> Deadline</span>
                    <span class="text-xs font-medium text-stone-800 dark:text-stone-200 block mt-0.5">${g.date}</span>
                </div>
            </div>

            <div>
                <h3 class="font-semibold text-base text-stone-900 dark:text-white ${g.completed ? 'line-through' : ''}">${g.name}</h3>
                <p class="text-xs text-stone-500 mt-1">Collaborative workspace & shared submission tracking.</p>
            </div>

            <!-- Twin Pill Buttons -->
            <div class="grid grid-cols-2 gap-2 pt-1">
                <button onclick="deleteGroupTask(${g.id})" class="py-2.5 px-3 rounded-full bg-sagecard dark:bg-stone-800 hover:bg-rose-50 hover:text-rose-600 text-xs font-medium text-stone-700 dark:text-stone-300 flex items-center justify-center gap-1.5 transition">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    <span>Remove</span>
                </button>
                <button onclick="toggleGroupComplete(${g.id})" class="py-2.5 px-3 rounded-full bg-charcoal dark:bg-sageaccent text-white text-xs font-medium hover:opacity-90 flex items-center justify-center gap-1.5 transition">
                    <i data-lucide="check-circle" class="w-3.5 h-3.5"></i>
                    <span>${g.completed ? 'Resolved' : 'Mark resolved'}</span>
                </button>
            </div>
        </div>`;
    });
    updateProgress();
    lucide.createIcons();
}

function renderExams() {
    const container = document.getElementById('exams-container');
    const statExams = document.getElementById('stat-total-exams');
    if(statExams) statExams.innerText = exams.length;
    if(!container) return;
    container.innerHTML = '';
    exams.forEach(exam => {
        container.innerHTML += `
        <div class="bg-white dark:bg-stone-800/40 p-5 rounded-3xl border border-sageborder dark:border-stone-800 flex flex-col justify-between space-y-4">
            <div class="flex justify-between items-center">
                <span class="text-[11px] font-semibold bg-rose-50 text-rose-600 border border-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 px-3 py-1 rounded-full">${exam.type || 'Exam'}</span>
                <button onclick="deleteExam(${exam.id})" class="w-8 h-8 rounded-full hover:bg-rose-50 text-stone-400 hover:text-rose-600 flex items-center justify-center transition">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
            </div>
            <div>
                <h3 class="font-bold text-lg brand-font text-stone-900 dark:text-white">${exam.name}</h3>
                <p class="text-xs text-stone-500 mt-1">${exam.room}</p>
            </div>
            <div class="bg-sagecard dark:bg-stone-800 p-3 rounded-2xl flex justify-between items-center">
                <span class="text-xs text-stone-500">Exam Date</span>
                <span class="text-sm font-bold text-sageaccent brand-font">${exam.date}</span>
            </div>
        </div>`;
    });
    lucide.createIcons();
}

function renderSubjects() {
    const container = document.getElementById('subjects-container');
    const statSub = document.getElementById('stat-total-subjects');
    if(statSub) statSub.innerText = subjects.length;
    if(!container) return;
    container.innerHTML = '';
    subjects.forEach(sub => {
        container.innerHTML += `
        <div class="bg-white dark:bg-stone-800/40 p-5 rounded-3xl border border-sageborder dark:border-stone-800 flex flex-col justify-between space-y-3">
            <div class="flex justify-between items-center">
                <span class="text-[11px] font-semibold bg-sagecard dark:bg-stone-800 border border-sageborder dark:border-stone-700 text-stone-700 dark:text-stone-200 px-3 py-1 rounded-full">${sub.code}</span>
                <button onclick="deleteSubject(${sub.id})" class="w-8 h-8 rounded-full hover:bg-rose-50 text-stone-400 hover:text-rose-600 flex items-center justify-center transition">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
            </div>
            <div>
                <h3 class="font-bold text-lg brand-font text-stone-900 dark:text-white">${sub.name}</h3>
                <p class="text-xs text-stone-500 mt-1.5 flex items-center gap-1.5">
                    <i data-lucide="clock" class="w-3.5 h-3.5 text-sageaccent"></i>
                    <span>${sub.time}</span>
                </p>
            </div>
        </div>`;
    });
    lucide.createIcons();
}

function renderCalendar() {
    const grid = document.getElementById('calendar-days-grid');
    if(!grid) return;
    grid.innerHTML = '';
    const month = parseInt(document.getElementById('calendar-month').value);
    const year = parseInt(document.getElementById('calendar-year').value);
    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for(let i=0; i<firstDayIndex; i++) {
        grid.innerHTML += `<div class="p-3 bg-sagecard/40 dark:bg-stone-900/20 rounded-2xl opacity-40"></div>`;
    }

    for(let day=1; day<=totalDays; day++) {
        const formattedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const matchedTasks = tasks.filter(t => t.date === formattedDate);
        const hasTask = matchedTasks.length > 0;
        let dayStyle = 'bg-sagecard/70 dark:bg-stone-800/50 hover:bg-sagecard dark:hover:bg-stone-800 border border-sageborder/60 dark:border-stone-800';
        if(hasTask) dayStyle = 'bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800';

        let taskHtml = '';
        matchedTasks.forEach(t => {
            taskHtml += `<span class="block text-[10px] bg-charcoal dark:bg-sageaccent text-white px-2 py-0.5 rounded-full mt-1 truncate" title="${t.name}">${t.name}</span>`;
        });

        grid.innerHTML += `
        <div class="p-2.5 ${dayStyle} rounded-2xl flex flex-col justify-between min-h-[85px] transition cursor-pointer">
            <div class="flex justify-between items-center">
                <span class="text-xs font-bold text-stone-700 dark:text-stone-200">${day}</span>
                ${hasTask ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>' : ''}
            </div>
            <div class="space-y-0.5 mt-1 overflow-hidden">${taskHtml}</div>
        </div>`;
    }
    }
    function setLanguage(lang) {
    currentLang = lang;
    applyTranslations();

    // อัปเดตสีปุ่ม TH / EN ให้ตรงกับภาษาที่เลือก
    const btnTh = document.getElementById('btn-lang-th');
    const btnEn = document.getElementById('btn-lang-en');

    if (btnTh && btnEn) {
        if (lang === 'th') {
            btnTh.className = 'px-2.5 py-1 rounded-full bg-charcoal dark:bg-sageaccent text-white transition';
            btnEn.className = 'px-2.5 py-1 rounded-full text-stone-500 hover:text-stone-900 dark:text-stone-400 transition';
        } else {
            btnEn.className = 'px-2.5 py-1 rounded-full bg-charcoal dark:bg-sageaccent text-white transition';
            btnTh.className = 'px-2.5 py-1 rounded-full text-stone-500 hover:text-stone-900 dark:text-stone-400 transition';
        }
    }

    // รีเฟรชข้อมูลด้านในถ้าล็อกอินอยู่
    const appWrapper = document.getElementById('app-wrapper');
    if (appWrapper && !appWrapper.classList.contains('hidden')) {
        renderTasks();
        renderGroupTasks();
        renderExams();
        renderSubjects();
        renderCalendar();
        renderNotifications();
    }
}

function toggleLanguage() {
    setLanguage(currentLang === 'th' ? 'en' : 'th');
}

function updateAuthTexts() {
    const t = translations[currentLang];
    document.getElementById('auth-title').innerText = isLoginMode ? t.auth_title : t.signup_title;
    document.getElementById('auth-subtitle').innerText = isLoginMode ? t.auth_subtitle : t.signup_subtitle;
    document.getElementById('lbl-name').innerText = t.lbl_name;
    document.getElementById('lbl-email').innerText = t.lbl_email;
    document.getElementById('lbl-pass').innerText = t.lbl_pass;
    document.getElementById('auth-btn').innerText = isLoginMode ? t.auth_btn : t.signup_btn;
    document.getElementById('auth-switch-text').innerText = isLoginMode ? t.auth_switch : t.signup_switch;
    document.getElementById('auth-switch-btn').innerText = isLoginMode ? t.auth_switch_btn : t.signup_switch_btn;
    document.getElementById('name-field').classList.toggle('hidden', isLoginMode);
    
    const authLangBtn = document.getElementById('auth-lang-btn');
    if (authLangBtn) authLangBtn.innerText = currentLang === 'th' ? 'EN' : 'TH';
}

function applyTranslations() {
    const t = translations[currentLang];
    updateAuthTexts();

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.innerText = t[key];
    });
}