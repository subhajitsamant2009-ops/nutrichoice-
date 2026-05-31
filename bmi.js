/* ─── BMI CALCULATOR ─────────────────────────────────────────── */
function calcBMI() {
  const w = parseFloat(document.getElementById('bmi-weight').value);
  const h = parseFloat(document.getElementById('bmi-height').value) / 100;

  if (!w || !h || h <= 0) {
    alert('Please enter a valid weight and height.');
    return;
  }

  const bmi = w / (h * h);
  const bmiRounded = bmi.toFixed(1);

  let cat, advice, catColor;

  if (bmi < 16) {
    cat = 'Severely Underweight';
    catColor = 'var(--blue)';
    advice = 'Your BMI indicates severe underweight. Please consult a doctor or dietitian for personalised guidance.';
  } else if (bmi < 18.5) {
    cat = 'Underweight';
    catColor = 'var(--blue)';
    advice = 'You are slightly underweight. Consider increasing your caloric intake with nutrient-dense foods like nuts, avocado, dairy, and whole grains.';
  } else if (bmi < 25) {
    cat = 'Healthy Weight ✓';
    catColor = 'var(--green)';
    advice = 'Your BMI falls within the healthy range. Maintain this with regular exercise, a balanced diet, and good hydration.';
  } else if (bmi < 30) {
    cat = 'Overweight';
    catColor = 'var(--amber)';
    advice = 'Your BMI is slightly elevated. A moderate caloric deficit through reduced processed foods and increased physical activity can help.';
  } else if (bmi < 35) {
    cat = 'Obese (Class I)';
    catColor = 'var(--red)';
    advice = 'Your BMI suggests obesity. Regular exercise and a whole-food diet are recommended. Consider speaking with a healthcare professional.';
  } else {
    cat = 'Obese (Class II+)';
    catColor = 'var(--coral)';
    advice = 'Your BMI is in a higher-risk range. We strongly recommend consulting a doctor or registered dietitian for a personalised health plan.';
  }

  document.getElementById('bmi-val').textContent  = bmiRounded;
  document.getElementById('bmi-cat').textContent  = cat;
  document.getElementById('bmi-cat').style.color  = catColor;
  document.getElementById('bmi-advice').textContent = advice;

  // Position pointer (scale 16–40)
  const pct = Math.min(100, Math.max(0, ((bmi - 16) / (40 - 16)) * 100));
  document.getElementById('bmi-pointer').style.left = pct.toFixed(1) + '%';
  document.getElementById('bmi-result').style.display = 'block';
}
