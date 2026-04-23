// بيانات منصة EduSmart LMS - النسخة الفاخرة المكتملة
window.mockDataStore = {
  users: [
    { id: 2, username: 'teacher', password: '123', role: 'teacher', name: 'أ. أحمد المعلم' },
    { id: 3, username: 'student', password: '123', role: 'student', name: 'محمد' },
    { id: 5, username: 'المعلم', password: '123', role: 'teacher', name: 'أ. أحمد المعلم' },
    { id: 6, username: 'الطالب', password: '123', role: 'student', name: 'محمد' }
  ],
  modules: [
    { id: 1, title: "الوحدة الأولى: أساسيات نظم إدارة التعلم والبيئات الذكية" }
  ],
  lessons: [
    {
      id: 1, moduleId: 1,
      title: 'الدرس 1: مفهوم نظم إدارة التعلم (LMS)',
      icon: 'fa-graduation-cap',
      image: 'lms_concept_illustration_1774801776632.png',
      text: `
        <div class="enriched-lesson">
            <h3 class="lesson-subtitle"><i class="fa-solid fa-circle-nodes"></i> تعريف نظم إدارة التعلم الرقمية</h3>
            <p>نظم إدارة التعلم (Learning Management System) هي حزمة برمجية متطورة تهدف إلى أتمتة العملية التعليمية وإدارتها بالكامل بشكل رقمي. إنها تمثل "العمود الفقري" لأي مؤسسة تعليمية حديثة، حيث توفر بيئة تفاعلية تجمع بين الطالب والمعلم والمحتوى العلمي في مساحة افتراضية واحدة، مما يلغي الحواجز الزمانية والمكانية.</p>
            
            <div class="info-card primary">
                <h4><i class="fa-solid fa-award"></i> مميزات نظام LMS الاحترافي:</h4>
                <ul>
                    <li><strong>المركزية المطلقة:</strong> تخزين المحتوى، الاختبارات، والبيانات في قاعدة بيانات موحدة يسهل الوصول إليها في أي لحظة.</li>
                    <li><strong>تتبع المسار الأكاديمي:</strong> رصد دقيق لكل خطوة يخطوها المتعلم، بدءاً من مشاهدة الفيديوهات وصولاً إلى تسليم التكليفات.</li>
                    <li><strong>التفاعل المتعدد:</strong> قنوات تواصل متنوعة (شات، منتديات، فصول افتراضية) تعزز من روح التعاون والتعلم النشط.</li>
                    <li><strong>التقييم الآلي:</strong> توفير الوقت والجهد على المعلم عبر تصحيح الاختبارات وتقديم تغذية راجعة فورية للطالب.</li>
                </ul>
            </div>

            <h3 class="lesson-subtitle"><i class="fa-solid fa-gears"></i> المكونات الجوهرية لبناء النظام:</h3>
            <div class="features-grid">
                <div class="feature-item"><i class="fa-solid fa-folder-tree"></i><span>خريطة المحتوى: تقسيم المنهج لوحدات ودروس مترابطة ومنظمة.</span></div>
                <div class="feature-item"><i class="fa-solid fa-chart-line"></i><span>نظام التقارير: لوحات بيانات ذكية تعرض تقدم الطالب ومؤشرات الأداء.</span></div>
                <div class="feature-item"><i class="fa-solid fa-pen-ruler"></i><span>بنك الأسئلة: مخزن للأسئلة المتنوعة لإنشاء اختبارات دورية وتقييمية.</span></div>
            </div>
            <p style="margin-top:25px; border-right:4px solid #0066cc; padding-right:15px; font-style:italic;">إن الهدف الأسمى لنظم LMS هو خلق رحلة تعلم ممتعة، منظمة، وفعالة تواكب متطلبات الثورة الصناعية الرابعة.</p>
        </div>`,
      videoUrl: 'https://www.youtube.com/embed/Z5RJ0X1BfGQ',
      slides: [
        { title: 'ماهية الـ LMS', icon: 'fa-globe', description: 'يُعرف نظام إدارة التعلم بأنه التطبيق البرمجي الذي يسهل إدارة وتوثيق وتتبع وتقديم الدورات التعليمية.', points: ['إدارة الدورات التدريبية', 'توزيع المحتوى الرقمي', 'تتبع نتائج المتعلمين'] },
        { title: 'أهمية النظام', icon: 'fa-rocket', description: 'تكمن الأهمية في توفير بيئة تعليمية مستدامة وقابلة للتطوير.', points: ['تحسين كفاءة التعلم', 'توفير التكاليف الإدارية', 'دعم التعلم المدمج'] }
      ]
    },
    {
      id: 2, moduleId: 1,
      title: 'الدرس 2: مكونات البيئة التعليمية الذكية',
      icon: 'fa-microchip',
      image: 'smart_environment_illustration_1774801904367.png',
      text: `
        <div class="enriched-lesson">
            <h3 class="lesson-subtitle"><i class="fa-solid fa-brain"></i> ما هي البيئة التعليمية الذكية؟</h3>
            <p>البيئة التعليمية الذكية (Smart Learning Environment) هي تطور طبيعي للفصول التقليدية، حيث يتم دمج التكنولوجيا المتطورة مع أساليب التدريس الحديثة لخلق بيئة تعلم تستوعب احتياجات الطالب بشكل شخصي وفوري.</p>
            <div class="info-card emerald">
                <h4><i class="fa-solid fa-microchip"></i> الركائز الأساسية للبيئة الذكية:</h4>
                <div class="component-list">
                    <div class="component-box student"><i class="fa-solid fa-user-graduate"></i><h4>المتعلم الذكي</h4><p>طالب يستخدم الأدوات الرقمية بوعي للبحث والاكتشاف والتحليل.</p></div>
                    <div class="component-box teacher"><i class="fa-solid fa-chalkboard-teacher"></i><h4>المعلم الميسّر</h4><p>موجه وداعم تقني وأكاديمي يصمم الخبرات التعليمية الفريدة.</p></div>
                </div>
                <div class="component-box content"><i class="fa-solid fa-file-video"></i><h4>المحتوى التفاعلي</h4><p>دروس رقمية غنية بالوسائط تستهدف الحواس المختلفة للمتعلم.</p></div>
            </div>
            <p>تعتمد البيئات الذكية على تقنيات مثل التابلت التعليمي، شبكات الواي فاي السريعة، والمنصات التفاعلية لضمان وصول المعلومة بأفضل شكل ممكن.</p>
        </div>`,
      videoUrl: 'https://www.youtube.com/embed/8Cw2yZ3mX1k',
      slides: [
        { title: 'التفاعل في البيئة الذكية', icon: 'fa-comments', points: ['حلقات نقاش رقمية', 'تغذية راجعة لحظية', 'تعاون بين الأقران عن بعد'] }
      ]
    },
    {
      id: 3, moduleId: 1,
      title: 'الدرس 3: الوحدات التعليمية (Learning Modules)',
      icon: 'fa-cubes',
      text: `
        <div class="enriched-lesson">
            <h3 class="lesson-subtitle"><i class="fa-solid fa-layer-group"></i> بناء الموديولات التعليمية</h3>
            <p>تعتبر الوحدات التعليمية هي "لبنات البناء" في أي مقرر رقمي. هي تجزئة للمنهج الدراسي إلى أجزاء صغيرة ومترابطة يسهل استيعابها، حيث تركز كل وحدة على هدف تعليمي محدد وواضح.</p>
            <div class="info-card primary">
                <h4><i class="fa-solid fa-sitemap"></i> هيكلية الوحدة النموذجية:</h4>
                <ul>
                    <li><strong>المقدمة والأهداف:</strong> توضيح ما سيتحقق بنهاية الدراسة.</li>
                    <li><strong>المحتوى التعليمي:</strong> (نصوص، صور، فيديوهات) تنقل المعرفة بوضوح.</li>
                    <li><strong>الأنشطة التطبيقية:</strong> تمارين لقياس الفهم الأولي.</li>
                    <li><strong>التقييم الختامي:</strong> اختبار للتأكد من إتقان مفاهيم الوحدة.</li>
                </ul>
            </div>
            <p>هذا التقسيم يساعد الطالب على الشعور بالانجاز التدريجي ويقلل من عبء تراكم المعلومات.</p>
        </div>`,
      videoUrl: 'https://www.youtube.com/embed/V2K9m0sL8tQ',
      slides: [
        { title: 'أهمية الموديولات', icon: 'fa-check-double', points: ['سهولة المراجعة', 'تعلم مرن ومنظم', 'تحديد دقيق للمستوى'] }
      ]
    },
    {
      id: 4, moduleId: 1,
      title: 'الدرس 4: التقييم والاختبارات الرقمية',
      icon: 'fa-file-signature',
      text: `
        <div class="enriched-lesson">
            <h3 class="lesson-subtitle"><i class="fa-solid fa-stopwatch-20"></i> التحول نحو التقييم الإلكتروني</h3>
            <p>التقييم الرقمي ليس مجرد تحويل الورق إلى شاشة، بل هو نظام متكامل يضمن الحيادية والسرعة والدقة في رصد درجات الطلاب وفهم نقاط الضعف لديهم.</p>
            <div class="info-card emerald">
                <h4><i class="fa-solid fa-vial"></i> أنواع الاختبارات الرقمية:</h4>
                <div class="features-grid">
                    <div class="feature-item"><i class="fa-solid fa-lightbulb"></i><span>اختبارات قبلية: لتحديد المستوى المبدئي قبل البدء.</span></div>
                    <div class="feature-item"><i class="fa-solid fa-pen-nib"></i><span>اختبارات تكوينية: أثناء الدراسة للتأكد من المسار الصحيح.</span></div>
                    <div class="feature-item"><i class="fa-solid fa-flag-checkered"></i><span>اختبارات نهائية: لقياس مدى تحقق الأهداف التعليمية الكبرى.</span></div>
                </div>
            </div>
            <p>في منصة EduSmart، نعتمد على بنوك أسئلة متغيرة تضمن عدم التكرار وتحقق أقصى درجات النزاهة الأكاديمية.</p>
        </div>`,
      videoUrl: 'https://www.youtube.com/embed/9aW2nP5tR7C',
      slides: []
    },
    {
      id: 5, moduleId: 1,
      title: 'الدرس 5: أدوات التفاعل والتعاون الرقمي',
      icon: 'fa-comments',
      text: `
        <div class="enriched-lesson">
            <h3 class="lesson-subtitle"><i class="fa-solid fa-people-arrows"></i> قوة التعلم الاجتماعي</h3>
            <p>التعاون هو سر النجاح في العصر الرقمي. أدوات التفاعل مثل المنتديات، الدردشة، والمنشورات التعليمية تجعل الطالب يشعر بأنه جزء من مجتمع علمي نشط.</p>
            <div class="info-card primary">
                <h4><i class="fa-solid fa-users"></i> لماذا نتفاعل رقمياً؟</h4>
                <ul>
                    <li>تبادل الخبرات مع الزملاء.</li>
                    <li>طرح الأسئلة والحصول على إجابات فورية.</li>
                    <li>تنمية مهارات النقد البناء والحوار التعليمي.</li>
                </ul>
            </div>
        </div>`,
      videoUrl: 'https://www.youtube.com/embed/8Cw2yZ3mX1k',
      slides: []
    },
    {
      id: 6, moduleId: 1,
      title: 'الدرس 6: نموذج مدارس 6 أكتوبر التعليمي',
      icon: 'fa-school-flag',
      text: `
        <div class="enriched-lesson">
            <h3 class="lesson-subtitle"><i class="fa-solid fa-landmark"></i> تجربة رائدة في مصر</h3>
            <p>تعتبر مدارس 6 أكتوبر مثالاً حياً وحقيقياً لتطبيق منظومة التعليم الذكي. حيث يتم استخدام التابلت التعليمي وشبكات التعلم الحديثة لخلق تجربة فريدة تجمع بين أصالة المنهج وحداثة الوسيلة.</p>
            <div class="info-card emerald">
                <h4><i class="fa-solid fa-award"></i> مخرجات التجربة:</h4>
                <ul>
                    <li>طلاب متمكنون من أدوات البحث الرقمي.</li>
                    <li>معلمون محترفون في إدارة الفصول الذكية.</li>
                    <li>نتائج أكاديمية متميزة تعتمد على الفهم لا الحفظ.</li>
                </ul>
            </div>
        </div>`,
      videoUrl: 'https://www.youtube.com/embed/Z5RJ0X1BfGQ',
      slides: []
    }
  ],
  quizzes: [
    { id: 101, lessonId: 1, title: 'اختبار 1 – نظم إدارة التعلم', questions: [{ q: 'ما هو LMS؟', options: ['نظام ترفيهي', 'نظام إدارة تعلم', 'نظام محاسبي'], answer: 1 }, { q: 'هل يدعم LMS التفاعل؟', options: ['نعم', 'لا'], answer: 0 }] },
    { id: 102, lessonId: 2, title: 'اختبار 2 – البيئة الذكية', questions: [{ q: 'محور العملية في البيئة الذكية هو:', options: ['المبنى', 'المحتوى', 'المتعلم'], answer: 2 }] },
    { id: 103, lessonId: 3, title: 'اختبار 3 – الوحدات التعليمية', questions: [{ q: 'ما الهدف من الموديولات؟', options: ['تسهيل التعلم', 'زيادة التعقيد', 'لا فائدة منها'], answer: 0 }] },
    { id: 104, lessonId: 4, title: 'اختبار 4 – التقييم الرقمي', questions: [{ q: 'يتميز التقييم الرقمي بـ:', options: ['البطء', 'الحيادية والدقة', 'العشوائية'], answer: 1 }] },
    { id: 105, lessonId: 5, title: 'اختبار 5 – التعاون التفاعلي', questions: [{ q: 'أين يمكن طرح الاستفسارات في المنصة؟', options: ['المنتدى', 'الاختبارات', 'الفيديوهات'], answer: 0 }] },
    { id: 106, lessonId: 6, title: 'اختبار 6 – تجربة 6 أكتوبر', questions: [{ q: 'تعتمد مدارس 6 أكتوبر على:', options: ['الورق فقط', 'التابلت والبيئات الذكية', 'التعلم التقليدي'], answer: 1 }] }
  ],
  forum: [{ id: 1, title: "مرحباً بكم في مجتمعنا العلمي", author: "المعلم", content: "يسعدني بدء أول نقاش تعليمي حول مميزات التعليم الذكي.. شاركوا آرائكم!", replies: [] }],
  activities: [
    { id: 201, lessonId: 1, items: ["اذكر 3 فوائد لنظام LMS من وجهة نظرك كطالب.", "صمم إنفوجرافيك بسيط يوضح وظائف النظام."] },
    { id: 202, lessonId: 2, items: ["شاهد فصلك الدراسي واكتب 5 عناصر تجعله بيئة ذكية.", "اقترح أداة رقمية جديدة يمكن إضافتها لمعملك."] },
    { id: 203, lessonId: 3, items: ["قم بتقسيم الدرس الثالث إلى 5 مفاهيم فرعية.", "ما هو الموديول التعليمي بأسلوبك؟"] },
    { id: 204, lessonId: 4, items: ["اذكر الفرق بين التقييم القبلي والنهائي.", "صمم سؤالاً واحداً من نوع الاختيار من متعدد."] },
    { id: 205, lessonId: 5, items: ["شارك بموضوع في المنتدى حول أهمية التعاون.", "كيف يساعدك التفاعل على الفهم العميق للدروس؟"] },
    { id: 206, lessonId: 6, items: ["اكتب مقالاً قصيراً عما أعجبك في تجربة مدارس 6 أكتوبر.", "كيف تتخيل مدرستك في عام 2030؟"] }
  ]
};

// تهيئة التخزين والوظائف المساندة
function initStorage() {
  const store = ['Users','Modules','Lessons','Quizzes','Activities','Forum','Grades','Tracking','Submissions','Attempts'];
  const forceUpdateKeys = ['Modules', 'Lessons', 'Quizzes', 'Activities']; 

  // التحقق من نسخة البيانات لمسح القديم مرة واحدة فقط لضمان دقة النتائج
  const dataVersion = "1.1"; 
  if (localStorage.getItem('eduSmartVersion') !== dataVersion) {
      localStorage.clear();
      localStorage.setItem('eduSmartVersion', dataVersion);
  }

  store.forEach(key => {
    const isForce = forceUpdateKeys.includes(key);
    if (isForce || !localStorage.getItem('eduSmart'+key)) {
      const dataKey = key.toLowerCase();
      localStorage.setItem('eduSmart'+key, JSON.stringify(window.mockDataStore[dataKey] || (key==='Tracking'?{lessonsSeen:[], videosWatched:[], activitiesDone:[], forumInteraction:0}:[])));
    }
  });
}
initStorage();

function getData(key) { return JSON.parse(localStorage.getItem('eduSmart'+key)) || []; }
function saveData(key, data) { localStorage.setItem('eduSmart'+key, JSON.stringify(data)); }

// وظائف مساندة لـ app.js
function getUsers() { return getData('Users'); }
function addUser(user) {
    const users = getUsers();
    user.id = Date.now();
    users.push(user);
    saveData('Users', users);
}
function getGrades() { return getData('Grades'); }
function saveGrade(g) { const gs = getGrades(); g.id = Date.now(); g.date = new Date().toLocaleDateString(); gs.push(g); saveData('Grades', gs); }
function getTrackingData() { 
    let t = getData('Tracking'); 
    if (Array.isArray(t) || !t) t = {lessonsSeen:[], videosWatched:[], activitiesDone:[], forumInteraction:0};
    return t; 
}
function trackEvent(t, id) {
    const k = getTrackingData();
    if (t === 'lesson' && !k.lessonsSeen.includes(id)) k.lessonsSeen.push(id);
    else if (t === 'forum') k.forumInteraction = (k.forumInteraction||0) + 1;
    saveData('Tracking', k);
}
function getSubmissions() { return getData('Submissions'); }
function saveSubmission(s) {
    const ss = getSubmissions();
    const i = ss.findIndex(x => x.studentName === s.studentName && x.lessonId === s.lessonId && x.activityIndex === s.activityIndex);
    if (i !== -1) {
        if (ss[i].grade === null) ss[i] = { ...ss[i], ...s, date: new Date().toLocaleDateString() };
        else if (s.isImprovement) { ss[i] = { ...ss[i], ...s, attempts: (ss[i].attempts || 1) + 1, grade: null, previousGrade: ss[i].grade, status: "Improved", date: new Date().toLocaleDateString() }; }
    } else { s.id = Date.now(); s.date = new Date().toLocaleDateString(); s.grade = null; s.attempts = 1; ss.push(s); }
    saveData('Submissions', ss);
}
function gradeSubmission(id, v) { const ss = getSubmissions(); const i = ss.findIndex(x => x.id === id); if (i !== -1) { ss[i].grade = v; ss[i].status = "Graded"; saveData('Submissions', ss); } }
function getAttempts() { let a = getData('Attempts'); return (Array.isArray(a) || !a) ? {} : a; }
function getAttemptCount(sn, qid) { return (getAttempts()[`${sn}_${qid}`] || 0); }
function incrementAttempt(sn, qid) { const a = getAttempts(); a[`${sn}_${qid}`] = (a[`${sn}_${qid}`] || 0) + 1; saveData('Attempts', a); }
function resetAttempts(sn, qid) { const a = getAttempts(); delete a[`${sn}_${qid}`]; saveData('Attempts', a); }
function getForum() { return getData('Forum'); }
function saveForumTopic(t) { const f = getForum(); f.unshift(t); saveData('Forum', f); }
function saveForumReply(pid, r) { const f = getForum(); const i = f.findIndex(post => post.id === pid); if(i !== -1) { f[i].replies.push(r); saveData('Forum', f); } }
