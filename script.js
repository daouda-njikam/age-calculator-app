const form = document.getElementById('age-form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const d = document.getElementById('day').value;
    const m = document.getElementById('month').value;
    const y = document.getElementById('year').value;
    
    if(validateInputs(d, m, y)) {
        calculateAge(d, m, y);
    }
});

function validateInputs(d, m, y) {
    let isValid = true;
    const inputs = document.querySelectorAll('.input-group');
    const today = new Date();
    
    // Reset errors
    inputs.forEach(i => i.classList.remove('error'));
    
    if(!d || d < 1 || d > 31) { 
        showError(0, "Must be a valid day"); isValid = false; 
    }
    if(!m || m < 1 || m > 12) { 
        showError(1, "Must be a valid month"); isValid = false; 
    }
    if(!y || y > today.getFullYear()) { 
        showError(2, "Must be in the past"); isValid = false; 
    }

    return isValid;
}

function showError(index, msg) {
    const groups = document.querySelectorAll('.input-group');
    groups[index].classList.add('error');
    groups[index].querySelector('.error-text').innerText = msg;
}

function calculateAge(d, m, y) {
    const birthDate = new Date(y, m - 1, d);
    const today = new Date();
    
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    // Animation de l'affichage
    animateNumber('result-years', years);
    animateNumber('result-months', months);
    animateNumber('result-days', days);
}

function animateNumber(id, finalValue) {
    let current = 0;
    const obj = document.getElementById(id);
    const step = finalValue / 20;
    const interval = setInterval(() => {
        current += step;
        if (current >= finalValue) {
            obj.innerText = finalValue;
            clearInterval(interval);
        } else {
            obj.innerText = Math.floor(current);
        }
    }, 30);
}