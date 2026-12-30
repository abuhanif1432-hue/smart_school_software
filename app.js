const CLASSES_BN = ['প্লে', 'নার্সারি', 'কেজি', '১ম শ্রেণি', '২য় শ্রেণি', '৩য় শ্রেণি', '৪র্থ শ্রেণি', '৫ম শ্রেণি', '৬ষ্ঠ শ্রেণি', '৭ম শ্রেণি', '৮ম শ্রেণি', '৯ম শ্রেণি', '১০ম শ্রেণি'];
const CLASSES_EN = ['Play', 'Nursery', 'KG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];

let db = JSON.parse(localStorage.getItem('sharos_school_db')) || {
  settings: {
    schoolBn: 'শ্যারস এডুকেশন সেন্টার এন্ড হাই স্কুল',
    schoolEn: 'Sharos Education Centre And High School',
    address: 'বাংলাদেশ',
    eiin: '138450',
    headName: 'প্রধান শিক্ষক',
    headTitle: 'প্রধান শিক্ষক, শ্যারস এডুকেশন সেন্টার এন্ড হাই স্কুল'
  },
  students: [
    { id: 1, name: 'আরিফুর রহমান', roll: 101, medium: 'বাংলা মিডিয়াম', className: '৯ম শ্রেণি', group: 'বিজ্ঞান', father: 'মোঃ আব্দুল করিম', phone: '01711000001' },
    { id: 2, name: 'সাদিয়া ইসলাম', roll: 102, medium: 'বাংলা মিডিয়াম', className: '১০ম শ্রেণি', group: 'ব্যবসায় শিক্ষা', father: 'মোঃ রফিকুল ইসলাম', phone: '01711000002' },
    { id: 3, name: 'Zayan Ahmed', roll: 201, medium: 'ইংলিশ মিডিয়াম', className: 'Class 4', group: '', father: 'Tanvir Ahmed', phone: '01711000003' }
  ],
  teachers: [
    { id: 1, name: 'মোঃ মাহবুব আলম', role: 'সহকারী প্রধান শিক্ষক', phone: '01811000001', salary: 22000, paid: true },
    { id: 2, name: 'ফারহানা আক্তার', role: 'সহকারী শিক্ষক (ইংরেজি)', phone: '01811000002', salary: 16000, paid: false }
  ],
  feeChart: [
    { id: 1, medium: 'বাংলা মিডিয়াম', level: 'প্লে - ৫ম শ্রেণি', amount: 600 },
    { id: 2, medium: 'বাংলা মিডিয়াম', level: '৬ষ্ঠ - ৮ম শ্রেণি', amount: 800 },
    { id: 3, medium: 'বাংলা মিডিয়াম', level: '৯ম - ১০ম শ্রেণি', amount: 1000 },
    { id: 4, medium: 'ইংলিশ মিডিয়াম', level: 'Play - Class 5', amount: 1500 }
  ],
  transactions: [
    { date: '2026-12-30', type: 'আয়', desc: 'মাসিক বেতন আদায়', amount: 12000 },
    { date: '2026-12-30', type: 'ব্যয়', desc: 'অফিস স্টেশনারি ক্রয়', amount: 2500 }
  ],
  notices: [
    { title: 'বার্ষিক পরীক্ষার ফলাফল প্রকাশ প্রসঙ্গে', body: 'আগামীকাল সকাল ১০টায় বার্ষিক পরীক্ষার ফলাফল ও পুরস্কার বিতরণী অনুষ্ঠান অনুষ্ঠিত হবে।', date: '৩০ ডিসেম্বর ২০২৬' }
  ],
  attendance: {}
};

function saveDB() {
  localStorage.setItem('sharos_school_db', JSON.stringify(db));
  updateAllViews();
}

function showTab(tabId, btn) {
  document.querySelectorAll('.tab-section').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
  document.getElementById('tab-' + tabId).classList.add('active');
  if (btn) btn.classList.add('active');
}

function updateClassOptions(medId, clsId, grpId) {
  const med = document.getElementById(medId).value;
  const clsSelect = document.getElementById(clsId);
  const list = med === 'বাংলা মিডিয়াম' ? CLASSES_BN : CLASSES_EN;
  clsSelect.innerHTML = list.map(c => `<option value="${c}">${c}</option>`).join('');
  if (grpId) toggleGroupField();
}

function toggleGroupField() {
  const cls = document.getElementById('stClass').value;
  const wrap = document.getElementById('stGroupWrap');
  wrap.style.display = (cls === '৯ম শ্রেণি' || cls === '১০ম শ্রেণি') ? 'block' : 'none';
}

// Students CRUD
function saveStudent(e) {
  e.preventDefault();
  const id = document.getElementById('editStudentId').value;
  const cls = document.getElementById('stClass').value;
  const studentData = {
    id: id ? Number(id) : Date.now(),
    name: document.getElementById('stName').value,
    roll: Number(document.getElementById('stRoll').value),
    medium: document.getElementById('stMedium').value,
    className: cls,
    group: (cls === '৯ম শ্রেণি' || cls === '১০ম শ্রেণি') ? document.getElementById('stGroup').value : '',
    father: document.getElementById('stFather').value,
    phone: document.getElementById('stPhone').value
  };
  if (id) {
    const idx = db.students.findIndex(s => s.id === Number(id));
    db.students[idx] = studentData;
  } else {
    db.students.push(studentData);
  }
  resetStudentForm();
  saveDB();
}

function editStudent(id) {
  const s = db.students.find(x => x.id === id);
  document.getElementById('editStudentId').value = s.id;
  document.getElementById('stName').value = s.name;
  document.getElementById('stRoll').value = s.roll;
  document.getElementById('stMedium').value = s.medium;
  updateClassOptions('stMedium', 'stClass', 'stGroupWrap');
  document.getElementById('stClass').value = s.className;
  toggleGroupField();
  if (s.group) document.getElementById('stGroup').value = s.group;
  document.getElementById('stFather').value = s.father;
  document.getElementById('stPhone').value = s.phone;
  document.getElementById('studentFormTitle').innerText = '✏️ শিক্ষার্থীর তথ্য সম্পাদনা';
}

function deleteStudent(id) {
  if (confirm('আপনি কি এই শিক্ষার্থীর তথ্য মুছে ফেলতে চান?')) {
    db.students = db.students.filter(s => s.id !== id);
    saveDB();
  }
}

function resetStudentForm() {
  document.getElementById('studentForm').reset();
  document.getElementById('editStudentId').value = '';
  document.getElementById('studentFormTitle').innerText = '➕ নতুন শিক্ষার্থী ভর্তি / তথ্য সম্পাদনা';
  updateClassOptions('stMedium', 'stClass', 'stGroupWrap');
}

function renderStudents() {
  const med = document.getElementById('filterMedium').value;
  const q = document.getElementById('searchStudent').value.toLowerCase();
  const tbody = document.getElementById('studentTableBody');
  const filtered = db.students.filter(s =>
    (med === 'ALL' || s.medium === med) &&
    (s.name.toLowerCase().includes(q) || String(s.roll).includes(q))
  );
  tbody.innerHTML = filtered.map(s => `
    <tr>
      <td>${s.roll}</td>
      <td><strong>${s.name}</strong></td>
      <td>${s.medium}</td>
      <td>${s.className} ${s.group ? '(' + s.group + ')' : ''}</td>
      <td>${s.father}</td>
      <td>${s.phone}</td>
      <td class="no-print">
        <button class="btn-sm btn-edit" onclick="editStudent(${s.id})">এডিট</button>
        <button class="btn-sm btn-del" onclick="deleteStudent(${s.id})">মুছুন</button>
      </td>
    </tr>
  `).join('');
}

// Admit Card
function generateAdmitCard() {
  const id = Number(document.getElementById('admitStudentSelect').value);
  const s = db.students.find(x => x.id === id);
  if (!s) return;
  const exam = document.getElementById('admitExamName').value;
  const date = document.getElementById('admitExamDate').value || 'নির্ধারিত তারিখ';
  document.getElementById('admitCardPreview').innerHTML = `
    <div class="doc-header">
      <h2>${db.settings.schoolBn}</h2>
      <p>${db.settings.schoolEn} | EIIN: ${db.settings.eiin}</p>
      <div class="doc-title">প্রবেশপত্র (ADMIT CARD) - ${exam}</div>
    </div>
    <p><strong>শিক্ষার্থীর নাম:</strong> ${s.name} &nbsp;&nbsp;|&nbsp;&nbsp; <strong>রোল নম্বর:</strong> ${s.roll}</p>
    <p style="margin-top:8px;"><strong>মিডিয়াম:</strong> ${s.medium} &nbsp;&nbsp;|&nbsp;&nbsp; <strong>শ্রেণি:</strong> ${s.className} ${s.group ? '(' + s.group + ')' : ''}</p>
    <p style="margin-top:8px;"><strong>পিতার নাম:</strong> ${s.father} &nbsp;&nbsp;|&nbsp;&nbsp; <strong>পরীক্ষা শুরু:</strong> ${date}</p>
    <div class="sig-row">
      <div class="sig-box">শ্রেণি শিক্ষকের স্বাক্ষর</div>
      <div class="sig-box"><strong>${db.settings.headName}</strong><br>${db.settings.headTitle}</div>
    </div>
  `;
}

// Teachers & Payroll
function saveTeacher(e) {
  e.preventDefault();
  const id = document.getElementById('editTeacherId').value;
  const data = {
    id: id ? Number(id) : Date.now(),
    name: document.getElementById('tcName').value,
    role: document.getElementById('tcRole').value,
    phone: document.getElementById('tcPhone').value,
    salary: Number(document.getElementById('tcSalary').value),
    paid: false
  };
  if (id) {
    const idx = db.teachers.findIndex(t => t.id === Number(id));
    data.paid = db.teachers[idx].paid;
    db.teachers[idx] = data;
  } else {
    db.teachers.push(data);
  }
  document.getElementById('teacherForm').reset();
  document.getElementById('editTeacherId').value = '';
  saveDB();
}

function toggleSalaryPaid(id) {
  const t = db.teachers.find(x => x.id === id);
  t.paid = !t.paid;
  if (t.paid) {
    db.transactions.unshift({
      date: new Date().toISOString().split('T')[0],
      type: 'ব্যয়',
      desc: `শিক্ষক বেতন প্রদান (${t.name})`,
      amount: t.salary
    });
  }
  saveDB();
}

function renderTeachers() {
  document.getElementById('teacherTableBody').innerHTML = db.teachers.map(t => `
    <tr>
      <td><strong>${t.name}</strong></td>
      <td>${t.role}</td>
      <td>${t.phone}</td>
      <td>৳ ${t.salary}</td>
      <td>${t.paid ? '<span style="color:green;font-weight:700;">পরিশোধিত</span>' : '<span style="color:red;">বকেয়া</span>'}</td>
      <td class="no-print">
        <button class="btn-sm btn-edit" onclick="toggleSalaryPaid(${t.id})">${t.paid ? 'বকেয়া করুন' : 'বেতন দিন'}</button>
      </td>
    </tr>
  `).join('');
}

// Attendance
function renderAttendance() {
  const date = document.getElementById('attDate').value;
  const saved = db.attendance[date] || {};
  document.getElementById('attendanceTableBody').innerHTML = db.students.map(s => `
    <tr>
      <td>${s.roll}</td>
      <td>${s.name}</td>
      <td>${s.medium} - ${s.className}</td>
      <td>
        <input type="checkbox" id="att_${s.id}" ${saved[s.id] !== false ? 'checked' : ''} style="width:18px;height:18px;" /> উপস্থিত
      </td>
    </tr>
  `).join('');
}

function saveAttendance() {
  const date = document.getElementById('attDate').value;
  const record = {};
  db.students.forEach(s => {
    record[s.id] = document.getElementById('att_' + s.id).checked;
  });
  db.attendance[date] = record;
  saveDB();
  alert('হাজিরা সফলভাবে সংরক্ষিত হয়েছে!');
}

// Fees & Chart
function renderFeeChart() {
  document.getElementById('feeChartBody').innerHTML = db.feeChart.map(f => `
    <tr>
      <td>${f.medium}</td>
      <td>${f.level}</td>
      <td>৳ ${f.amount}</td>

