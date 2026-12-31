
// ডাটা স্টোরেজ লোড করা
let students = JSON.parse(localStorage.getItem('sharos_students')) || [];
let fees = JSON.parse(localStorage.getItem('sharos_fees')) || [];
let results = JSON.parse(localStorage.getItem('sharos_results')) || [];
let settings = JSON.parse(localStorage.getItem('sharos_settings')) || {
    name: "শ্যারস এডুকেশন সেন্টার এন্ড হাই স্কুল",
    address: "স্থাপিত: ২০০০ | আধুনিক ডিজিটাল ক্যাম্পাস",
    headmaster: "প্রধান শিক্ষক"
};

// পেজ লোড হলে সবকিছু সেট করা
window.onload = function() {
    applySettings();
    renderStudents();
    renderFees();
    renderResults();
    updateDashboard();
};

// লগইন ও লগআউট
function login() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    if (user === 'admin' && pass === '1234') {
        document.getElementById('login-screen').classList.add('hidden');
        document.getElementById('app-container').classList.remove('hidden');
    } else {
        document.getElementById('login-error').innerText = "ভুল ইউজারনেম বা পাসওয়ার্ড! (admin / 1234 দিন)";
    }
}

function logout() {
    document.getElementById('app-container').classList.add('hidden');
    document.getElementById('login-screen').classList.remove('hidden');
}

// ট্যাব পরিবর্তন
function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    event.target.classList.add('active');
}

// ১. শিক্ষার্থী যুক্ত ও প্রদর্শন
function addStudent() {
    const name = document.getElementById('stu-name').value;
    const roll = document.getElementById('stu-roll').value;
    const medium = document.getElementById('stu-medium').value;
    const stuClass = document.getElementById('stu-class').value;
    const group = document.getElementById('stu-group').value;
    const phone = document.getElementById('stu-phone').value;

    if (!name || !roll) return alert("অনুগ্রহ করে নাম এবং রোল নম্বর দিন!");

    students.push({ id: Date.now(), name, roll, medium, stuClass, group, phone });
    localStorage.setItem('sharos_students', JSON.stringify(students));
    
    document.getElementById('stu-name').value = '';
    document.getElementById('stu-roll').value = '';
    document.getElementById('stu-phone').value = '';
    
    renderStudents();
    updateDashboard();
}

function renderStudents() {
    const tbody = document.getElementById('student-table-body');
    tbody.innerHTML = '';
    students.forEach((stu, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${stu.roll}</td>
                <td>${stu.name}</td>
                <td>${stu.medium}</td>
                <td>${stu.stuClass} (${stu.group})</td>
                <td>${stu.phone}</td>
                <td class="no-print"><button class="btn-danger" onclick="deleteStudent(${index})">মুছুন</button></td>
            </tr>
        `;
    });
}

function deleteStudent(index) {
    if(confirm("আপনি কি এই শিক্ষার্থীর তথ্য মুছে ফেলতে চান?")) {
        students.splice(index, 1);
        localStorage.setItem('sharos_students', JSON.stringify(students));
        renderStudents();
        updateDashboard();
    }
}

// ২. বেতন ও ফি যুক্ত করা
function addFee() {
    const name = document.getElementById('fee-stu-name').value;
    const stuClass = document.getElementById('fee-class').value;
    const type = document.getElementById('fee-type').value;
    const amount = Number(document.getElementById('fee-amount').value);
    const date = new Date().toLocaleDateString('bn-BD');

    if (!name || !amount) return alert("শিক্ষার্থীর নাম এবং টাকার পরিমাণ দিন!");

    fees.push({ date, name, stuClass, type, amount });
    localStorage.setItem('sharos_fees', JSON.stringify(fees));

    document.getElementById('fee-stu-name').value = '';
    document.getElementById('fee-amount').value = '';

    renderFees();
    updateDashboard();
}

function renderFees() {
    const tbody = document.getElementById('fee-table-body');
    tbody.innerHTML = '';
    fees.forEach((fee, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${fee.date}</td>
                <td>${fee.name}</td>
                <td>${fee.stuClass}</td>
                <td>${fee.type}</td>
                <td>${fee.amount} ৳</td>
                <td class="no-print"><button class="btn-danger" onclick="deleteFee(${index})">মুছুন</button></td>
            </tr>
        `;
    });
}

function deleteFee(index) {
    fees.splice(index, 1);
    localStorage.setItem('sharos_fees', JSON.stringify(fees));
    renderFees();
    updateDashboard();
}

// ৩. রেজাল্ট যুক্ত ও গ্রেড নির্ণয়
function addResult() {
    const name = document.getElementById('res-name').value;
    const stuClass = document.getElementById('res-class').value;
    const bangla = Number(document.getElementById('res-bangla').value);
    const english = Number(document.getElementById('res-english').value);
    const math = Number(document.getElementById('res-math').value);

    if (!name) return alert("শিক্ষার্থীর নাম দিন!");

    const total = bangla + english + math;
    const avg = total / 3;
    let grade = 'F';
    if (avg >= 80) grade = 'A+';
    else if (avg >= 70) grade = 'A';
    else if (avg >= 60) grade = 'A-';
    else if (avg >= 50) grade = 'B';
    else if (avg >= 40) grade = 'C';
    else if (avg >= 33) grade = 'D';

    results.push({ name, stuClass, bangla, english, math, total, grade });
    localStorage.setItem('sharos_results', JSON.stringify(results));

    renderResults();
}

function renderResults() {
    const tbody = document.getElementById('result-table-body');
    tbody.innerHTML = '';
    results.forEach(res => {
        tbody.innerHTML += `
            <tr>
                <td>${res.name}</td>
                <td>${res.stuClass}</td>
                <td>${res.bangla}</td>
                <td>${res.english}</td>
                <td>${res.math}</td>
                <td><strong>${res.total}</strong></td>
                <td><strong>${res.grade}</strong></td>
            </tr>
        `;
    });
}

// ৪. ড্যাশবোর্ড আপডেট
function updateDashboard() {
    document.getElementById('total-students').innerText = students.length;
    const totalFeeSum = fees.reduce((sum, item) => sum + item.amount, 0);
    document.getElementById('total-fees').innerText = totalFeeSum + " ৳";
}

// ৫. স্কুল সেটিংস এডিট
function saveSettings() {
    settings.name = document.getElementById('edit-school-name').value;
    settings.address = document.getElementById('edit-school-address').value;
    settings.headmaster = document.getElementById('edit-headmaster').value;

    localStorage.setItem('sharos_settings', JSON.stringify(settings));
    applySettings();
    alert("প্রতিষ্ঠানের তথ্য সফলভাবে আপডেট হয়েছে!");
}

function applySettings() {
    document.getElementById('login-school-name').innerText = settings.name;
    document.getElementById('header-school-name').innerText = settings.name;
    document.getElementById('header-school-address').innerText = settings.address;
    document.getElementById('footer-headmaster').innerText = settings.headmaster;

    document.getElementById('edit-school-name').value = settings.name;
    document.getElementById('edit-school-address').value = settings.address;
    document.getElementById('edit-headmaster').value = settings.headmaster;
}
