// App State
let currentUser = null;
const DOM = {
    loginView: document.getElementById('login-view'),
    appView: document.getElementById('app-view'),
    loginForm: document.getElementById('login-form'),
    usernameInput: document.getElementById('login-username'),
    passwordInput: document.getElementById('login-password'),
    dynamicContent: document.getElementById('dynamic-content'),
    sidebarNav: null,
    currentUserName: document.getElementById('current-user-name'),
    currentUserRole: document.getElementById('current-user-role'),
    logoutBtn: document.getElementById('logout-btn'),
    modal: document.getElementById('app-modal'),
    modalBody: document.getElementById('modal-body'),
    modalTitle: document.getElementById('modal-title')
};

// تهيئة القائمة الجانبية وتفادي الأخطاء
(function initSidebar() {
    const nav = document.querySelector('.sidebar-nav');
    if (nav) {
        let ul = nav.querySelector('ul');
        if (!ul) {
            ul = document.createElement('ul');
            nav.appendChild(ul);
        }
        DOM.sidebarNav = ul;
    }
})();

function cleanName(n) {
    if(!n) return "المستخدم";
    return n.replace(/^الطالب\s+/, '').replace(/^المعلم\s+/, '').replace(/^أ\.\s+/, '').replace(/^أ\/\s+/, '').trim();
}

function checkAuth() {
    const session = localStorage.getItem('eduSmartSession');
    if (session) { currentUser = JSON.parse(session); showApp(); }
    else showLogin();
}

DOM.loginForm.onsubmit = (e) => { e.preventDefault();
    const un = DOM.usernameInput.value.trim().toLowerCase();
    const pw = DOM.passwordInput.value.trim();
    const user = getUsers().find(u => u.username.toLowerCase() === un && u.password === pw);
    if (user) { currentUser = user; localStorage.setItem('eduSmartSession', JSON.stringify(user)); showApp(); }
    else alert('بيانات الدخول غير صحيحة.');
};

DOM.logoutBtn.onclick = () => { localStorage.removeItem('eduSmartSession'); currentUser = null; showLogin(); };

function openModal(title, content) {
    DOM.modalTitle.textContent = title;
    DOM.modalBody.innerHTML = content;
    DOM.modal.classList.remove('view-hidden');
    DOM.modal.classList.add('view-active');
}

function closeModal() {
    DOM.modal.classList.add('view-hidden');
    DOM.modal.classList.remove('view-active');
}

document.querySelector('.close-modal').onclick = closeModal;
window.onclick = (e) => { if (e.target === DOM.modal) closeModal(); };

function showLogin() { 
    DOM.appView.classList.add('view-hidden');
    DOM.appView.classList.remove('view-active');
    DOM.loginView.classList.add('view-active');
    DOM.loginView.classList.remove('view-hidden');
}

function showApp() {
    DOM.loginView.classList.add('view-hidden');
    DOM.loginView.classList.remove('view-active');
    DOM.appView.classList.add('view-active');
    DOM.appView.classList.remove('view-hidden');
    let dn = cleanName(currentUser.name || currentUser.username);
    DOM.currentUserName.textContent = dn; 
    DOM.currentUserRole.textContent = currentUser.role === 'teacher' ? 'معلم متميز' : 'طالب مبدع';
    buildSidebar(); 
    navigate('dashboard');
}

function buildSidebar() {
    DOM.sidebarNav.innerHTML = '';
    const items = [
        { id: 'dashboard', text: 'الرئيسية', icon: 'fa-house-chimney' },
        { id: 'modules', text: 'الوحدات التعليمية', icon: 'fa-book-open' },
        { id: 'lessons', text: 'الدروس التفاعلية', icon: 'fa-chalkboard-user' },
        { id: 'quizzes', text: 'الاختبارات الإلكترونية', icon: 'fa-file-signature' },
        { id: 'activities', text: 'الأنشطة التعليمية', icon: 'fa-puzzle-piece' },
        { id: 'forum', text: 'المنتدى النقاشي', icon: 'fa-comments' }
    ];
    if (currentUser.role === 'teacher') items.push({ id: 'management', text: 'إدارة الطلاب', icon: 'fa-users-gear' });

    items.forEach(item => {
        const li = document.createElement('li');
        const isActive = false; // ستحدد في navigate
        li.innerHTML = `<a href="#" onclick="navigate('${item.id}'); return false;"><i class="fa-solid ${item.icon}"></i> <span>${item.text}</span></a>`;
        DOM.sidebarNav.appendChild(li);
    });
}

function navigate(viewId, params = null) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.querySelectorAll('.sidebar-nav a').forEach(a => {
        if(a.getAttribute('onclick') && a.getAttribute('onclick').includes(viewId)) a.classList.add('active');
        else a.classList.remove('active');
    });
    switch(viewId) {
        case 'dashboard': renderDashboard(); break;
        case 'modules': renderModules(); break;
        case 'lessons': renderLessons(); break;
        case 'lesson_view': renderSingleLesson(params); break;
        case 'quizzes': renderQuizzes(); break;
        case 'quiz_view': renderSingleQuiz(params); break;
        case 'activities': renderActivities(params); break;
        case 'forum': renderForum(); break;
        case 'management': renderStudentManagement(); break;
    }
}

// --- Dashboard (Fixed: No Duplication, Motivation Sticker Next to Name) ---
function renderDashboard() {
    const dn = cleanName(currentUser.name || currentUser.username);
    if (currentUser.role === 'teacher') {
        DOM.dynamicContent.innerHTML = `
            <div class="welcome-container">
                <div class="welcome-banner">
                    <div class="welcome-text-side">
                        <h2>أهلاً بك يا ${dn} 👋</h2>
                        <p>أنت الآن في لوحة التحكم الفائقة للمعلم. يمكنك إدارة الدروس والطلاب والاختبارات من هنا.</p>
                    </div>
                </div>
            </div>
            <div class="dashboard-grid-box">
                <div class="premium-widget card-clickable" onclick="navigate('management')">
                    <h3><i class="fa-solid fa-users-gear"></i> إدارة الطلاب والنشاط</h3>
                    <p>عرض نتائج الطلاب، تقييم الأنشطة، وتتبع التفاعل اليومي.</p>
                    <button class="btn btn-primary" style="margin-top:20px;">دخول اللوحة</button>
                </div>
                <div class="premium-widget card-clickable" onclick="navigate('lessons')">
                    <h3><i class="fa-solid fa-book-medical"></i> إدارة المحتوى التعليمي</h3>
                    <p>إضافة موديولات جديدة أو تعديل الدروس الحالية في المنظومة.</p>
                    <button class="btn btn-secondary" style="margin-top:20px;">عرض الدروس</button>
                </div>
            </div>`;
    } else {
        const t = getTrackingData(); 
        const allL = getData('Lessons');
        const prg = allL.length > 0 ? Math.round((t.lessonsSeen.length / allL.length) * 100) : 0;
        
        // منع التكرار: عرض أفضل محاولة لكل اختبار فريد
        const gradesRaw = getGrades().filter(g => g.studentName === (currentUser.name || currentUser.username));
        const uniqueGradesMap = {};
        gradesRaw.forEach(g => {
            if (!uniqueGradesMap[g.quizTitle] || g.percentage > uniqueGradesMap[g.quizTitle].percentage) {
                uniqueGradesMap[g.quizTitle] = g;
            }
        });
        const bestGrades = Object.values(uniqueGradesMap).sort((a,b) => new Date(b.date) - new Date(a.date));

        DOM.dynamicContent.innerHTML = `
            <div class="welcome-container">
                <div class="welcome-banner">
                    <div class="welcome-text-side">
                        <h2>مرحباً يا ${dn}! 👋</h2>
                        <p>نحن فخورون بكونك طالباً متميزاً في منصة EduSmart.</p>
                    </div>
                    <div class="motivation-sticker">
                        ✨ الاستمرار هو سر النجاح العظيم! ✨
                    </div>
                </div>
            </div>

            <div class="progress-card">
                <div class="progress-stats">
                    <div class="progress-label">تقدمك في الدورة التدريبية</div>
                    <div class="progress-value">${prg}%</div>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${prg}%"></div></div>
            </div>

            <div class="dashboard-grid-box">
                <div class="premium-widget">
                    <h3><i class="fa-solid fa-chart-line"></i> أداء الطالب في الاختبارات (الأفضل)</h3>
                    <div class="perf-list">
                        ${bestGrades.length === 0 ? '<p class="text-center">لا توجد نتائج اختبارات بعد.</p>' : bestGrades.slice(0,5).map(g => `
                            <div class="perf-item">
                                <span class="perf-title">${g.quizTitle}</span>
                                <span class="perf-badge">${g.score}/${g.fullMark} (${g.percentage}%)</span>
                            </div>`).join('')}
                    </div>
                </div>
                <div class="premium-widget">
                    <h3><i class="fa-solid fa-book-open"></i> حالة الدروس الحالية</h3>
                    <div class="perf-list">
                        ${allL.map(l => {
                            const done = t.lessonsSeen.includes(l.id);
                            return `
                            <div class="perf-item">
                                <span class="perf-title">${l.title}</span>
                                <span class="item-status ${done?'status-done':'status-todo'}" style="color:${done?'#10b981':'#94a3b8'}; font-weight:900;">${done?'مكتمل ✅':'قيد الدراسة ⏳'}</span>
                            </div>`;
                        }).join('')}
                    </div>
                </div>
            </div>`;
    }
}

// --- Modules CRUD ---
function renderModules() {
    const mods = getData('Modules');
    let h = `<div style="display:flex; justify-content:space-between; align-items:center;">
        <h2 class="page-title">الوحدات التعليمية</h2>
        ${currentUser.role==='teacher' ? `<button class="btn btn-primary" onclick="hModAdd()"><i class="fa-solid fa-plus"></i> إضافة وحدة جديدة</button>` : ''}
    </div><div class="dashboard-grid-box" style="margin-top:30px;">`;
    mods.forEach(m => { 
        h += `<div class="premium-widget">
            <h3><i class="fa-solid fa-layer-group"></i> ${m.title}</h3>
            <p style="margin-bottom:20px;">وحدة تعليمية شاملة تحتوي على دروس تفاعلية واختبارات قياسية.</p>
            <div style="display:flex; gap:10px;">
                <button class="btn btn-primary btn-sm" onclick="navigate('lessons')">عرض الدروس</button>
                ${currentUser.role==='teacher' ? `<button class="btn btn-secondary btn-sm" onclick="hModEdit(${m.id})">تعديل</button>
                <button class="btn btn-danger btn-sm" onclick="hModDel(${m.id})">حذف</button>` : ''}
            </div>
        </div>`; 
    });
    DOM.dynamicContent.innerHTML = h + "</div>";
}
window.hModAdd = () => { const t = prompt("عنوان الوحدة الجديدة:"); if(t) { const m = getData('Modules'); m.push({id:Date.now(), title:t}); saveData('Modules', m); renderModules(); } };
window.hModEdit = (id) => { const m = getData('Modules'); const i = m.find(x=>x.id===id); const t = prompt("العنوان الجديد:", i.title); if(t) { i.title=t; saveData('Modules',m); renderModules(); } };
window.hModDel = (id) => { if(confirm("حذف الوحدة؟")) { saveData('Modules', getData('Modules').filter(x=>x.id!==id)); renderModules(); } };

// --- Lessons CRUD ---
function renderLessons() {
    const lessons = getData('Lessons');
    let h = `<div style="display:flex; justify-content:space-between; align-items:center;">
        <h2 class="page-title">الدروس التفاعلية (6 دروس مكتملة)</h2>
        ${currentUser.role==='teacher' ? `<button class="btn btn-primary" onclick="hLessAdd()"><i class="fa-solid fa-plus"></i> إضافة درس</button>` : ''}
    </div><div class="dashboard-grid-box" style="margin-top:30px;">`;
    lessons.forEach(l => { 
        h += `<div class="lesson-card" onclick="navigate('lesson_view', ${l.id})">
            <i class="fa-solid ${l.icon} card-icon"></i>
            <h4>${l.title}</h4>
            <p style="margin:15px 0; color:#64748b; font-weight:700;">محتوى تفاعلي كامل</p>
            <div style="display:flex; justify-content:center; gap:10px;">
                <button class="btn btn-primary btn-sm">فتح الدرس</button>
                ${currentUser.role==='teacher' ? `<button class="btn btn-secondary btn-sm" onclick="event.stopPropagation(); hLessEdit(${l.id})">تعديل</button>` : ''}
            </div>
        </div>`; 
    });
    DOM.dynamicContent.innerHTML = h + "</div>";
}
window.hLessAdd = () => { const t = prompt("العنوان:"); if(t) { const l = getData('Lessons'); l.push({id:Date.now(), moduleId:1, title:t, icon:'fa-book', text:'نص الدرس هنا..', videoUrl:'', slides:[]}); saveData('Lessons',l); renderLessons(); } };
window.hLessEdit = (id) => { const l = getData('Lessons'); const x = l.find(i=>i.id===id); const t = prompt("تعديل:", x.title); if(t) { x.title=t; saveData('Lessons',l); renderLessons(); } };

function renderSingleLesson(id) {
    const lessons = getData('Lessons');
    const l = lessons.find(x => x.id === id); if(!l) return;
    if (currentUser.role === 'student') trackEvent('lesson', id);
    DOM.dynamicContent.innerHTML = `
        <button class="btn btn-outline" style="margin-bottom:30px" onclick="navigate('lessons')"><i class="fa-solid fa-arrow-right"></i> عودة لقائمة الدروس</button>
        <div class="lesson-content">
            <h2 class="text-center" style="font-size:2.4rem; color:var(--primary); font-weight:900; margin-bottom:40px;">${l.title}</h2>
            ${l.image && l.image.includes('png') ? `<div style="text-align:center; margin-bottom:40px;"><img src="${l.image}" style="max-width:800px; width:100%; border-radius:30px; box-shadow:var(--shadow);"></div>` : ''}
            <div class="enriched-lesson">${l.text}</div>
            <h3 class="lesson-subtitle"><i class="fa-solid fa-play-circle"></i> شرح الفيديو التوضيحي</h3>
            <div class="video-wrapper"><iframe src="${l.videoUrl}"></iframe></div>
            <h3 class="lesson-subtitle"><i class="fa-solid fa-presentation"></i> العرض المنطقي للدرس (Slides)</h3>
            <div id="slide-root"></div>
            <div style="text-align:center; margin-top:50px;">
                <button class="btn btn-primary" onclick="navigate('quizzes')">انتقل لاختبار الدرس <i class="fa-solid fa-bolt"></i></button>
            </div>
        </div>`;
    renderSlides(l);
}
function renderSlides(l) {
    const root = document.getElementById('slide-root'); if(!root || !l.slides.length) return;
    let idx = 0;
    const draw = () => {
        const s = l.slides[idx];
        root.innerHTML = `<div class="premium-widget" style="margin-top:30px; background:#f8fafc; border-top:8px solid var(--primary);">
            <div style="display:flex; align-items:center; gap:25px; margin-bottom:25px;"><i class="fa-solid ${s.icon||'fa-lightbulb'}" style="font-size:3.5rem; color:var(--primary);"></i><h3 style="border:none; margin:0">${s.title}</h3></div>
            <p style="margin-bottom:25px; font-weight:800; font-size:1.25rem; color:#334155;">${s.description||''}</p>
            <ul style="padding-right:40px">${s.points.map(p => `<li style="margin-bottom:15px; font-size:1.15rem; font-weight:700; color:#475569;">${p}</li>`).join('')}</ul>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:40px;"><button class="btn btn-sm btn-outline" onclick="window.slideP()" ${idx===0?'disabled':''}>السابق</button><strong style="font-size:1.3rem; color:var(--primary);">${idx+1} / ${l.slides.length}</strong><button class="btn btn-sm btn-secondary" onclick="window.slideN()" ${idx===l.slides.length-1?'disabled':''}>التالي</button></div></div>`;
    };
    window.slideP = () => { if(idx>0) { idx--; draw(); } }; window.slideN = () => { if(idx<l.slides.length-1) { idx++; draw(); } }; draw();
}

// --- Quizzes CRUD ---
function renderQuizzes() {
    const quizzes = getData('Quizzes');
    let h = `<div style="display:flex; justify-content:space-between; align-items:center;">
        <h2 class="page-title">الاختبارات الإلكترونية الشاملة</h2>
        ${currentUser.role==='teacher' ? `<button class="btn btn-primary" onclick="hQuizAdd()"><i class="fa-solid fa-plus"></i> إضافة اختبار</button>` : ''}
    </div><div class="dashboard-grid-box" style="margin-top:30px;">`;
    const sn = currentUser.name || currentUser.username;
    
    getData('Lessons').forEach(lesson => {
        const quiz = quizzes.find(q => q.lessonId === lesson.id);
        if (quiz) {
            const att = getAttemptCount(sn, quiz.id);
            const best = getGrades().filter(g => g.studentName === sn && g.quizTitle === quiz.title).sort((a,b)=>b.percentage-a.percentage)[0];
            const passed = best && best.percentage >= 90;
            h += `
                <div class="premium-widget quiz-card" onclick="${!passed && att < 2 ? `navigate('quiz_view', ${quiz.id})` : ''}">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <i class="fa-solid ${passed?'fa-check-circle':'fa-file-signature'}" style="font-size:2.5rem; color:${passed?'var(--secondary)':'var(--primary)'}"></i>
                        ${passed?'<span class="admin-badge badge-blue">تم الاجتياز ✅</span>':(att===1?'<span class="admin-badge badge-gold">فرصة أخيرة 🔄</span>':(att>=2?'<span class="admin-badge" style="background:#eee">استنفدت 🚫</span>':''))}
                    </div>
                    <h3 style="border:none; margin:20px 0 10px 0;">${quiz.title}</h3>
                    <p style="color:#64748b; font-weight:700;">${best ? 'أفضل درجة: '+best.percentage+'%' : 'لم يتم البدء بعد'}</p>
                    <div style="margin-top:20px; display:flex; gap:10px;">
                        <button class="btn btn-primary btn-sm" ${passed || att >= 2 ? 'disabled' : ''}>${passed?'مكتمل':'بدء الآن'}</button>
                    </div>
                </div>`;
        }
    });
    DOM.dynamicContent.innerHTML = h + "</div>";
}
window.hQuizAdd = () => { const t = prompt("العنوان:"); if(t) { const q = getData('Quizzes'); q.push({id:Date.now(), lessonId:1, title:t, questions:[]}); saveData('Quizzes',q); renderQuizzes(); } };

function renderSingleQuiz(qid) {
    const sn = currentUser.name || currentUser.username;
    if (getAttemptCount(sn, qid) >= 2) { alert("محاولاتك انتهت."); navigate('quizzes'); return; }
    const quiz = getData('Quizzes').find(q => q.id === qid); if(!quiz) return;
    let h = `<button class="btn btn-outline" style="margin-bottom:30px" onclick="navigate('quizzes')">عودة</button><div class="premium-widget"><h2>${quiz.title}</h2><form id="qf" style="margin-top:30px;">`;
    quiz.questions.forEach((q, i) => { h += `<div class="card" style="margin-bottom:30px; background:#f8fafc; padding:30px; border-radius:20px; border-right:10px solid var(--primary);"><h3>${i+1}. ${q.q}</h3>${q.options.map((o,oi)=>`<label style="display:block; margin:15px; cursor:pointer; font-weight:700; font-size:1.1rem;"><input type="radio" name="q_${i}" value="${oi}" required style="margin-left:15px; transform:scale(1.5);"> ${o}</label>`).join('')}</div>`; });
    DOM.dynamicContent.innerHTML = h + `<button type="submit" class="btn btn-primary btn-block" style="width:100%; padding:20px; font-size:1.3rem;">تسليم الإجابات النهائية</button><div id="qr"></div></form></div>`;
    document.getElementById('qf').onsubmit = (e) => { e.preventDefault(); let s = 0; quiz.questions.forEach((q,i)=>{ if(parseInt(e.target[`q_${i}`].value)===q.answer) s++; });
        const p = Math.round((s/quiz.questions.length)*100);
        if(currentUser.role==='student') { incrementAttempt(sn, qid); saveGrade({studentName:sn, quizTitle:quiz.title, score:s, fullMark:quiz.questions.length, percentage:p}); }
        document.getElementById('qr').innerHTML = `<div class="text-center" style="margin-top:40px; padding:40px; background:#e0f2fe; border-radius:25px; border:3px solid var(--primary);"><h3>درجتك النهائية: ${p}%</h3><button class="btn btn-primary" onclick="navigate('quizzes')" style="margin-top:20px;">العودة للاختبارات</button></div>`;
    };
}

// --- Activities ---
function renderActivities(id = null) {
    if (typeof id === 'number') { renderSingleActivity(id); return; }
    const acts = getData('Activities');
    const lessons = getData('Lessons');
    let h = `<div style="display:flex; justify-content:space-between; align-items:center;">
        <h2 class="page-title">الأنشطة التعليمية</h2>
        ${currentUser.role==='teacher' ? `<button class="btn btn-primary" onclick="hActAdd()"><i class="fa-solid fa-plus"></i> إضافة نشاط جديد</button>` : ''}
    </div><div class="dashboard-grid-box" style="margin-top:30px;">`;
    
    // عرض الأنشطة المتاحة لكل درس
    acts.forEach(a => { 
        const l = lessons.find(ls => ls.id === a.lessonId);
        if(l) h += `
            <div class="premium-widget card-clickable" onclick="navigate('activities', ${l.id})">
                <i class="fa-solid fa-puzzle-piece" style="font-size:2.5rem; color:var(--primary); margin-bottom:20px;"></i>
                <h3>أنشطة: ${l.title}</h3>
                <p>قم بحل المهام التطبيقية الخاصة بهذا الدرس وتقييم أداءك.</p>
                <button class="btn btn-primary btn-sm" style="margin-top:15px;">فتح المهام</button>
            </div>`; 
    });
    DOM.dynamicContent.innerHTML = h + "</div>";
}

function renderSingleActivity(lId) {
    const act = getData('Activities').find(a => a.lessonId === lId); if(!act) return;
    const subs = getSubmissions();
    const l = getData('Lessons').find(x => x.id === lId);
    let h = `<button class="btn btn-outline" style="margin-bottom:25px" onclick="navigate('activities')"><i class="fa-solid fa-arrow-right"></i> عودة</button>
             <div class="lesson-content">
                <h2 style="margin-bottom:30px;">المهام التطبيقية: ${l.title}</h2>`;
    
    act.items.forEach((item, i) => {
        const s = subs.find(x => x.studentName === (currentUser.name || currentUser.username) && x.lessonId === lId && x.activityIndex === i);
        const graded = s && s.status === "Graded";
        h += `
            <div class="premium-widget" style="margin-bottom:30px; border-right:10px solid var(--secondary);">
                <h4 style="font-size:1.2rem; margin-bottom:20px;">${item}</h4>
                ${currentUser.role==='student' ? `
                    <textarea id="ta-${lId}-${i}" style="width:100%; min-height:150px; padding:20px; border-radius:20px; margin:15px 0; border:2px solid #e2e8f0; font-weight:700;" ${graded?'disabled':''}>${s?s.answer:''}</textarea>
                    
                    <div id="upz-${lId}-${i}" style="display:none; background:#fffbe6; padding:20px; border-radius:15px; border:2px dashed #ffc107; margin-bottom:20px;">
                        <label style="font-weight:bold; color:#856404;"><i class="fa-solid fa-upload"></i> ارفع ملف التكليف الجديد (تحسين):</label>
                        <input type="file" id="fi-${lId}-${i}" style="margin-top:10px; width:100%;">
                    </div>

                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div>
                            ${!graded ? `<button class="btn btn-primary" onclick="hSubmit(${lId}, ${i}, ${s?s.status==='Improved':false})">${s?'تعديل الإجابة':'إرسال التكليف'}</button>` : (s.grade<10 ? `<button class="btn btn-secondary" onclick="hImp(${lId}, ${i})">طلب تحسين الدرجة</button>` : '<span class="admin-badge badge-blue">أحسنت! درجة كاملة</span>')}
                        </div>
                        ${s ? `<div class="admin-badge ${graded?'badge-blue':'badge-gold'}">${graded ? 'التقييم: '+s.grade+'/10' : 'قيد المراجعة...'}</div>` : ''}
                    </div>
                ` : '<p style="color:#64748b; font-weight:bold;">النشاط متاح لتقييم الطلاب.</p>'}
            </div>`;
    });
    DOM.dynamicContent.innerHTML = h + "</div>";
}
window.hSubmit = (l, i, imp) => { 
    const txt = document.getElementById(`ta-${l}-${i}`).value.trim(); if(!txt) return;
    const fi = document.getElementById(`fi-${l}-${i}`); const fname = fi && fi.files[0] ? fi.files[0].name : null;
    saveSubmission({ studentName: currentUser.name||currentUser.username, lessonId: l, activityIndex: i, answer: txt, isImprovement: imp, assignmentFilename: fname });
    alert("تم إرسال إجابتك بنجاح."); renderSingleActivity(l); 
};
window.hImp = (l, i) => { document.getElementById(`ta-${l}-${i}`).disabled = false; document.getElementById(`upz-${l}-${i}`).style.display = 'block'; };

// --- Forum ---
function renderForum() {
    const posts = getForum();
    DOM.dynamicContent.innerHTML = `
        <h2 class="page-title">منتدى النقاش العلمي</h2>
        <div class="premium-widget" style="margin-bottom:40px; border-left:10px solid var(--primary);">
            <h3 style="border:none;"><i class="fa-solid fa-plus-circle"></i> شارك بموضوع جديد</h3>
            <input type="text" id="ft" placeholder="عنوان الموضوع.." class="form-control" style="width:100%; padding:15px; margin-bottom:15px; border-radius:12px; border:2px solid #eee;">
            <textarea id="fc" placeholder="اكتب استفسارك أو معلومتك هنا لزملاءك..." class="form-control" style="width:100%; height:120px; padding:15px; border-radius:12px; border:2px solid #eee;"></textarea>
            <button class="btn btn-primary" style="margin-top:15px; width:100%;" onclick="hNewPost()">نشر الآن في المجتمع</button>
        </div>
        <div class="forum-list">${posts.length===0?'<p class="text-center">لا توجد مواضيع.</p>':posts.map(p => `
            <div class="premium-widget forum-item" style="margin-bottom:30px;">
                <div style="display:flex; justify-content:space-between; align-items:center;"><h4>${p.title}</h4><span class="admin-badge badge-blue">الكاتب: ${cleanName(p.author)}</span></div>
                <p style="margin:25px 0; padding:25px; background:#f9fafb; border-radius:20px; font-weight:700;">${p.content}</p>
                <div style="border-top:2px solid #f1f5f9; padding-top:25px;">
                    <div>${p.replies.map(r => `<div style="background:#f1f5f9; padding:12px 25px; border-radius:50px; margin-bottom:10px; display:inline-block; font-weight:700;"><strong>${cleanName(r.author)}:</strong> ${r.content}</div>`).join('')}</div>
                    <div style="display:flex; gap:15px; margin-top:20px;"><input type="text" id="ri-${p.id}" placeholder="اكتب ردك هنا.." style="flex:1; border-radius:50px; padding:10px 25px;"><button class="btn btn-secondary btn-sm" onclick="hReply(${p.id})">إرسال</button></div>
                </div>
            </div>`).join('')}</div>`;
}
window.hNewPost = () => { const t = document.getElementById('ft').value.trim(); const c = document.getElementById('fc').value.trim(); if(t&&c) { saveForumTopic({ id: Date.now(), title: t, content: c, author: currentUser.name||currentUser.username, replies: [] }); trackEvent('forum'); renderForum(); } };
window.hReply = (id) => { const r = document.getElementById(`ri-${id}`).value.trim(); if(r) { saveForumReply(id, { author: currentUser.name||currentUser.username, content: r }); renderForum(); } };

// --- Student Management (Premium View) ---
function renderStudentManagement() {
    const students = getUsers().filter(u => u.role === 'student'); 
    const grades = getGrades(); const subs = getSubmissions();
    DOM.dynamicContent.innerHTML = `
        <h2 class="page-title">إدارة طلاب المنصة والمتابعة</h2>
        <div class="dashboard-grid-box">
            <div class="premium-widget"><h1 style="font-size:3rem; color:var(--primary)">${students.length}</h1><p>إجمالي الطلاب</p></div>
            <div class="premium-widget" style="display:flex; flex-direction:column; justify-content:center; align-items:center;">
                <button class="btn btn-primary" style="padding:15px 30px; font-size:1.2rem;" onclick="hShowAddUser()">
                    <i class="fa-solid fa-user-plus"></i> إضافة طالب أو معلم جديد
                </button>
            </div>
            <div class="premium-widget"><h1 style="font-size:3rem; color:var(--secondary)">${grades.length}</h1><p>اختبارات مكتملة</p></div>
        </div>
        
        <div class="premium-widget" style="margin-top:40px;">
            <h3>رصد نتائج الاختبارات</h3>
            <table style="width:100%; text-align:right;"><thead><tr style="border-bottom:2px solid #ddd;"><th>الطالب</th><th>اسم الاختبار</th><th>الدرجة</th><th>إجراء</th></tr></thead>
            <tbody>${grades.map(g => `<tr><td>${cleanName(g.studentName)}</td><td>${g.quizTitle}</td><td><strong style="color:var(--secondary)">${g.percentage}%</strong></td><td><button class="btn btn-sm btn-outline" onclick="hReset('${g.studentName}', '${g.quizTitle}')">تصفير</button></td></tr>`).join('')}</tbody></table>
        </div>

        <div class="premium-widget" style="margin-top:40px;">
            <h3 style="color:#b21f1f;"><i class="fa-solid fa-pen-to-square"></i> تقييم الأنشطة وطلبات التحسين</h3>
            ${subs.length === 0 ? '<p class="text-center">لا توجد تسليمات أنشطة بعد.</p>' : subs.map(s => `
                <div class="premium-widget" style="margin-bottom:20px; border-right:10px solid ${s.status==='Graded'?'#10b981':'#ffc107'};">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                        <div style="flex:1">
                            <h4>${cleanName(s.studentName)} ${s.attempts>1?'<span class="admin-badge badge-blue">طلب تحسين 🔄</span>':''}</h4>
                            <div style="background:#f8fafc; padding:20px; border-radius:15px; border:1px dashed #cbd5e1; margin-top:10px;">${s.answer}</div>
                            ${s.assignmentFilename?`<p style="margin-top:10px; font-weight:800; color:var(--primary);"><i class="fa-solid fa-file-pdf"></i> الملف المرفق: ${s.assignmentFilename}</p>`:''}
                        </div>
                        <div style="width:160px; margin-right:30px; text-align:center;">
                            <label style="font-weight:900; color:var(--primary)">الدرجة (/10)</label>
                            <input type="number" id="gv-${s.id}" min="0" max="10" value="${s.grade||''}" style="width:100%; padding:10px; margin:10px 0; border-radius:10px; text-align:center;">
                            <button class="btn btn-secondary btn-sm" style="width:100%" onclick="hGrade(${s.id})">حفظ التقييم</button>
                        </div>
                    </div>
                </div>`).join('')}
        </div>`;
}

window.hShowAddUser = () => {
    openModal('إضافة مستخدم جديد للنظام', `
        <form id="add-user-form" style="display:flex; flex-direction:column; gap:20px;">
            <div class="form-group">
                <label>الاسم الكامل (للعرض)</label>
                <input type="text" id="new-name" placeholder="مثال: أ. محمد أحمد" required style="width:100%; padding:12px; border-radius:10px; border:1px solid #ddd;">
            </div>
            <div class="form-group">
                <label>الرتبة / الدور</label>
                <select id="new-role" required style="width:100%; padding:12px; border-radius:10px; border:1px solid #ddd;">
                    <option value="student">طالب</option>
                    <option value="teacher">معلم</option>
                </select>
            </div>
            <div class="form-group">
                <label>البريد الإلكتروني للطلاب/المعلمين</label>
                <input type="email" id="new-email" placeholder="email@example.com" required style="width:100%; padding:12px; border-radius:10px; border:1px solid #ddd;">
            </div>
            <div class="form-group">
                <label>اسم المستخدم (لتسجيل الدخول)</label>
                <input type="text" id="new-username" placeholder="مثال: mohamed123" required style="width:100%; padding:12px; border-radius:10px; border:1px solid #ddd;">
            </div>
            <div class="form-group">
                <label>كلمة المرور</label>
                <input type="password" id="new-password" placeholder="********" required style="width:100%; padding:12px; border-radius:10px; border:1px solid #ddd;">
            </div>
            <button type="submit" class="btn btn-primary" style="padding:15px;">إضافة المستخدم بنجاح</button>
        </form>
    `);

    document.getElementById('add-user-form').onsubmit = (e) => {
        e.preventDefault();
        const role = document.getElementById('new-role').value;
        const newUser = {
            name: document.getElementById('new-name').value,
            role: role,
            email: document.getElementById('new-email').value,
            username: document.getElementById('new-username').value,
            password: document.getElementById('new-password').value
        };
        
        addUser(newUser);
        alert(`تمت إضافة ${role === 'teacher' ? 'المعلم' : 'الطالب'} بنجاح!`);
        closeModal();
        renderStudentManagement();
    };
};
window.hGrade = (id) => { const v = document.getElementById(`gv-${id}`).value; if(v===""||v<0||v>10) return; gradeSubmission(id, parseInt(v)); alert("تم رصد الدرجة."); renderStudentManagement(); };
window.hReset = (sn, qt) => { const q = getData('Quizzes').find(qu => qt.includes(qu.title)); if(q && confirm("إعادة الاختبار؟")) { resetAttempts(sn, q.id); alert("تم التصفير بنجاح."); renderStudentManagement(); } };

window.navigate = navigate;
checkAuth();
