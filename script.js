document.addEventListener('DOMContentLoaded', () => {
  const pwd = document.getElementById('password');
  const bar = document.getElementById('strengthBar');
  const text = document.getElementById('strengthText');
  const toggle = document.getElementById('togglePassword');
  const form = document.getElementById('loginForm');

  function evaluatePassword(value){
    let score = 0;
    if(!value) return score;
    if(value.length >= 8) score++;
    if(/[a-z]/.test(value)) score++;
    if(/[A-Z]/.test(value)) score++;
    if(/[0-9]/.test(value)) score++;
    if(/[^A-Za-z0-9]/.test(value)) score++;
    return score; // 0..5
  }

  function updateStrength(){
    const v = pwd.value;
    const s = evaluatePassword(v);
    const pct = Math.round((s/5)*100);
    bar.style.width = pct + '%';

    let color = '#e5e7eb';
    let label = '';
    if(s === 0){ color = '#e5e7eb'; label = '' }
    else if(s <= 1){ color = '#ff4d4d'; label = 'Very Weak' }
    else if(s === 2){ color = '#ff8a4b'; label = 'Weak' }
    else if(s === 3){ color = '#ffd36b'; label = 'Fair' }
    else if(s === 4){ color = '#9be564'; label = 'Good' }
    else if(s === 5){ color = '#3bd671'; label = 'Strong' }

    bar.style.background = color;
    text.textContent = label;
  }

  pwd.addEventListener('input', updateStrength);

  toggle.addEventListener('click', () => {
    const type = pwd.getAttribute('type') === 'password' ? 'text' : 'password';
    pwd.setAttribute('type', type);
    toggle.innerHTML = type === 'text' ? '<i class="fa fa-eye-slash"></i>' : '<i class="fa fa-eye"></i>';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // For now just show values in console — replace with real auth.
    console.log('Submit', {
      username: document.getElementById('username').value,
      email: document.getElementById('email').value,
      password: pwd.value
    });
    alert('Form submitted (demo). Check console for values.');
  });
});
