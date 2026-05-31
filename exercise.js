/* ─── EXERCISE ──────────────────────────────────────────────── */
function renderExercise() {
  const tabsEl = document.getElementById('person-tabs');
  const sectEl = document.getElementById('exercise-sections');
  const days   = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  tabsEl.innerHTML = PROFILES.map((p, i) =>
    `<button class="ptab${i === 0 ? ' active' : ''}"
             onclick="switchProfile('${p.id}', this)">
       ${p.icon} ${p.label}
     </button>`
  ).join('');

  sectEl.innerHTML = PROFILES.map((p, i) => {
    const exs  = EXERCISES[p.id]  || [];
    const plan = WEEKLY_PLANS[p.id] || [];

    return `
      <div id="ex-${p.id}" class="ex-section${i === 0 ? ' active' : ''}">
        <div class="ex-header">
          <div class="ex-icon-box" style="background:${p.bg};">${p.icon}</div>
          <div>
            <h3>${p.label} Plan</h3>
            <p>Personalised program for your profile</p>
          </div>
        </div>

        <div class="tip-box">
          <i class="ti ti-bulb"></i>
          <span>${p.tip}</span>
        </div>

        <div class="section-label">Recommended exercises</div>
        <div class="ex-grid">
          ${exs.map(e => `
            <div class="ex-card">
              <h4>${e.name}</h4>
              <p>${e.desc}</p>
              <div class="ex-pills">
                <span class="pill ${e.cat}">${e.cat}</span>
                <span class="pill ${e.level}">${e.level}</span>
                <span class="ex-sets">${e.sets}</span>
              </div>
            </div>`).join('')}
        </div>

        <div class="plan-section card">
          <div class="section-label">7-day weekly plan</div>
          ${days.map((d, j) => `
            <div class="plan-row">
              <span class="plan-day">${d}</span>
              <span class="plan-name">${plan[j] || 'Rest'}</span>
            </div>`).join('')}
        </div>
      </div>`;
  }).join('');
}

function switchProfile(id, el) {
  document.querySelectorAll('.ptab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.ex-section').forEach(s => s.classList.remove('active'));
  document.getElementById('ex-' + id).classList.add('active');
}
