const programData = {
    "College of Engineering and Architecture": [
        "BS Architecture", "BS Chemical Engineering", "BS Civil Engineering", 
        "BS Computer Engineering", "BS Electrical Engineering", 
        "BS Electronics Engineering", "BS Industrial Engineering", "BS Mechanical Engineering"
    ],
    "College of Computer Studies": [
        "BS Computer Science", "BS Data Science and Analytics", 
        "BS Entertainment and Multimedia Computing", "BS Information Technology"
    ],
    "College of Business Education": [
        "BS Accountancy", "BS Accounting Information System", 
        "BSBA Financial Management", "BSBA Human Resource Management", 
        "BSBA Logistics and Supply Chain Management", "BSBA Marketing Management"
    ],
    "College of Arts": [
        "Bachelor of Arts in English Language", "Bachelor of Arts in Political Science"
    ]
};

const deptSelect = document.getElementById('dept-select');
const programSelect = document.getElementById('program-select');

deptSelect.addEventListener('change', function() {
    const selectedDept = this.value;
    const programs = programData[selectedDept] || [];

    programSelect.innerHTML = '<option value="" disabled selected>--Select Program--</option>';

    programs.forEach(program => {
        const option = document.createElement('option');
        option.value = program;
        option.textContent = program;
        programSelect.appendChild(option);
    });
});