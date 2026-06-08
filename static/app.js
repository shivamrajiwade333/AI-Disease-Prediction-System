// Application State
const state = {
  selectedSymptoms: new Set(),
  activeDiseaseId: null,
  predictions: [],
  lang: 'en' // Default language
};
// High Severity Critical Symptoms that trigger immediate High Severity rating
const CRITICAL_SYMPTOMS = ['chest_pain', 'shortness_of_breath'];
// Common Quick Suggestion Symptoms
const QUICK_SYMPTOMS = [
  { id: 'fever', name: { en: 'Fever', es: 'Fiebre', hi: 'बुखार' } },
  { id: 'cough', name: { en: 'Cough', es: 'Tos', hi: 'खांसी' } },
  { id: 'headache', name: { en: 'Headache', es: 'Dolor de Cabeza', hi: 'सिरदर्द' } },
  { id: 'chest_pain', name: { en: 'Chest Pain', es: 'Dolor en el Pecho', hi: 'छाती में दर्द' } },
  { id: 'shortness_of_breath', name: { en: 'Shortness of Breath', es: 'Dificultad para Respirar', hi: 'सांस की कमी' } },
  { id: 'stomach_ache', name: { en: 'Stomach Ache', es: 'Dolor de Estómago', hi: 'पेट दर्द' } },
  { id: 'skin_rash', name: { en: 'Skin Rash', es: 'Erupción Cutánea', hi: 'त्वचा पर लाल चकत्ते' } }
];
// Speech Recognition Reference
let recognition = null;
let isSpeechListening = false;
// DOM Element Selectors
const symptomSearch = document.getElementById('symptom-search');
const searchInputWrapper = document.getElementById('search-input-wrapper');
const clearSearchBtn = document.getElementById('clear-search-btn');
const autocompleteList = document.getElementById('autocomplete-list');
const selectedTagsContainer = document.getElementById('selected-tags-container');
const quickChipsContainer = document.getElementById('quick-chips-container');
const predictBtn = document.getElementById('predict-btn');
const scannerSection = document.getElementById('scanner-section');
const reportSection = document.getElementById('report-section');
const predictionsList = document.getElementById('predictions-list');
const resetBtn = document.getElementById('reset-btn');
const langSelect = document.getElementById('lang-select');
const voiceInputBtn = document.getElementById('voice-input-btn');
const voiceStatusAlert = document.getElementById('voice-status-alert');
const voiceStatusText = document.getElementById('voice-status-text');
// Detail Panel DOM Elements
const detailsDiseaseSeverity = document.getElementById('details-disease-severity');
const detailsDiseaseTitle = document.getElementById('details-disease-title');
const detailsDiseaseDesc = document.getElementById('details-disease-desc');
const detailsSymptomsMatched = document.getElementById('details-symptoms-matched');
const detailsPrecautionsList = document.getElementById('details-precautions-list');
const docAvatar = document.getElementById('doc-avatar');
const docName = document.getElementById('doc-name');
const docSpecialty = document.getElementById('doc-specialty');
const docHospital = document.getElementById('doc-hospital');
const docRating = document.getElementById('doc-rating');
const docReviews = document.getElementById('doc-reviews');
const docAvailability = document.getElementById('doc-availability');
const emergencyCard = document.getElementById('emergency-card');
// Severity Score Gauge Elements
const gaugeFill = document.getElementById('gauge-fill');
const severityPercentage = document.getElementById('severity-percentage');
const severityLabel = document.getElementById('severity-label');
const severitySummary = document.getElementById('severity-summary');
// Hospital Finder DOM Elements
const hospitalsListContainer = document.getElementById('hospitals-list');
const radarPinsContainer = document.getElementById('radar-pins');
// Chatbot DOM Elements
const chatbotWidget = document.getElementById('chatbot-widget');
const chatbotToggleBtn = document.getElementById('chatbot-toggle-btn');
const chatbotMessages = document.getElementById('chatbot-messages');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotSendBtn = document.getElementById('chatbot-send-btn');
// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  initSpeechRecognition();
  initQuickChips();
  setupEventListeners();
  updatePredictButtonState();
  translateUI();
  initChatbotWelcome();
});
// Setup Event Listeners
function setupEventListeners() {
  symptomSearch.addEventListener('input', handleSearchInput);
  symptomSearch.addEventListener('focus', handleSearchInput);
  clearSearchBtn.addEventListener('click', () => {
    symptomSearch.value = '';
    clearSearchBtn.classList.add('hidden');
    hideAutocomplete();
  });
  document.addEventListener('click', (e) => {
    if (!symptomSearch.contains(e.target) && !autocompleteList.contains(e.target)) {
      hideAutocomplete();
    }
  });
  predictBtn.addEventListener('click', runAIAnalysisSequence);
  resetBtn.addEventListener('click', resetApplicationState);
  langSelect.addEventListener('change', (e) => {
    state.lang = e.target.value;
    translateUI();
    initQuickChips();
    updateSelectedTagsUI();
    if (state.predictions.length > 0) {
      renderDiagnosticReport();
    }
  });
  voiceInputBtn.addEventListener('click', toggleVoiceInput);
  chatbotToggleBtn.addEventListener('click', toggleChatbot);
  chatbotSendBtn.addEventListener('click', handleChatbotSend);
  chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleChatbotSend();
  });
}
// --- Voice Recognition Interface ---
function initSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    voiceInputBtn.setAttribute('disabled', 'true');
    voiceInputBtn.title = "Speech Recognition API not supported in this browser.";
    return;
  }
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.onstart = () => {
    isSpeechListening = true;
    voiceInputBtn.classList.add('listening');
    voiceStatusAlert.classList.remove('hidden');
    voiceStatusText.textContent = UI_TRANSLATIONS[state.lang].voiceListening;
  };
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    parseSpeechTranscript(transcript);
  };
  recognition.onerror = () => {
    stopSpeechListening();
    voiceStatusAlert.classList.remove('hidden');
    voiceStatusText.textContent = UI_TRANSLATIONS[state.lang].voiceSpeechError;
    setTimeout(() => {
      voiceStatusAlert.classList.add('hidden');
    }, 3000);
  };
  recognition.onend = () => {
    stopSpeechListening();
  };
}
function toggleVoiceInput() {
  if (!recognition) return;
  if (isSpeechListening) {
    recognition.stop();
  } else {
    if (state.lang === 'es') recognition.lang = 'es-ES';
    else if (state.lang === 'hi') recognition.lang = 'hi-IN';
    else recognition.lang = 'en-US';
    recognition.start();
  }
}
function stopSpeechListening() {
  isSpeechListening = false;
  voiceInputBtn.classList.remove('listening');
}
function parseSpeechTranscript(text) {
  let matchedIds = [];
  SYMPTOMS.forEach(symptom => {
    const nameEn = symptom.name.en.toLowerCase();
    const nameEs = symptom.name.es.toLowerCase();
    const nameHi = symptom.name.hi.toLowerCase();
    if (text.includes(nameEn) || text.includes(nameEs) || text.includes(nameHi)) {
      matchedIds.push(symptom.id);
    }
  });
  if (matchedIds.length > 0) {
    matchedIds.forEach(id => {
      state.selectedSymptoms.add(id);
    });
    updateSelectedTagsUI();
    updateQuickChipsUI();
    updatePredictButtonState();
    const names = matchedIds.map(id => SYMPTOMS.find(s => s.id === id).name[state.lang]).join(', ');
    voiceStatusText.textContent = `${state.lang === 'hi' ? 'पहचाने गए लक्षण' : state.lang === 'es' ? 'Síntomas detectados' : 'Symptoms detected'}: ${names}`;
    setTimeout(() => {
      voiceStatusAlert.classList.add('hidden');
    }, 3500);
  } else {
    voiceStatusText.textContent = UI_TRANSLATIONS[state.lang].voiceNoMatch;
    setTimeout(() => {
      voiceStatusAlert.classList.add('hidden');
    }, 3000);
  }
}
// --- Multilingual Support translation Engine ---
function translateUI() {
  const currentDict = UI_TRANSLATIONS[state.lang];
  
  document.getElementById('hero-badge-text').textContent = currentDict.heroBadge;
  document.getElementById('hero-title').textContent = currentDict.heroTitle;
  document.getElementById('hero-subtitle').textContent = currentDict.heroSubtitle;
  
  document.getElementById('stat-accuracy').textContent = currentDict.accuracyLabel;
  document.getElementById('stat-symptoms').textContent = currentDict.symptomsLabel;
  document.getElementById('stat-speed').textContent = currentDict.speedLabel;
  document.getElementById('console-title').textContent = currentDict.symptomInputHeader;
  document.getElementById('console-desc').textContent = currentDict.symptomInputDesc;
  
  document.getElementById('input-label').textContent = currentDict.symptomInputHeader;
  symptomSearch.placeholder = currentDict.searchPlaceholder;
  document.getElementById('selected-symptoms-label').textContent = currentDict.selectedSymptomsLabel;
  
  const placeholder = document.getElementById('symptoms-placeholder');
  if (placeholder) {
    placeholder.textContent = currentDict.placeholderText;
  }
  
  document.getElementById('common-symptoms-label').textContent = currentDict.commonSymptomsLabel;
  document.getElementById('predict-btn-text').textContent = currentDict.predictBtnText;
  
  document.getElementById('scanner-title').textContent = currentDict.scannerTitle;
  document.getElementById('scanner-subtitle').textContent = currentDict.scannerSubtitle;
  document.getElementById('evaluation-header').textContent = currentDict.evaluationHeader;
  document.getElementById('reset-btn-text').textContent = currentDict.resetBtnText;
  document.getElementById('severity-header').textContent = currentDict.severityHeader;
  document.getElementById('top-matches-header').textContent = currentDict.topMatchesHeader;
  document.getElementById('emergency-alert-header').textContent = currentDict.emergencyAlertHeader;
  document.getElementById('emergency-alert-desc').textContent = currentDict.emergencyAlertDesc;
  document.getElementById('emergency-call-btn').innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 16px; height: 16px; margin-right: 8px;">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
    ${currentDict.emergencyCallBtn}
  `;
  document.getElementById('matched-symptoms-label').textContent = currentDict.matchedSymptomsLabel;
  document.getElementById('precautions-header').innerHTML = `
    <svg class="subtitle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
    ${currentDict.precautionsHeader}
  `;
  document.getElementById('doctor-referral-header').textContent = currentDict.doctorReferralHeader;
  document.getElementById('schedule-consult-btn').textContent = currentDict.scheduleConsultBtn;
  document.getElementById('hospital-finder-header').textContent = currentDict.hospitalFinderHeader;
  document.getElementById('hospital-finder-desc').textContent = currentDict.hospitalFinderDesc;
  document.getElementById('chatbot-title').textContent = currentDict.chatbotTitle;
  chatbotInput.placeholder = currentDict.chatbotPlaceholder;
}
// Render Quick Suggestion Chips
function initQuickChips() {
  quickChipsContainer.innerHTML = '';
  QUICK_SYMPTOMS.forEach(symptom => {
    const chip = document.createElement('div');
    chip.classList.add('quick-chip');
    chip.dataset.id = symptom.id;
    chip.innerHTML = `
      <span class="quick-chip-plus">+</span>
      <span class="quick-chip-text">${symptom.name[state.lang]}</span>
    `;
    chip.addEventListener('click', () => toggleSymptomSelection(symptom.id));
    quickChipsContainer.appendChild(chip);
  });
}
// Handle Autocomplete Input
function handleSearchInput() {
  const query = symptomSearch.value.trim().toLowerCase();
  
  if (query.length > 0) {
    clearSearchBtn.classList.remove('hidden');
  } else {
    clearSearchBtn.classList.add('hidden');
  }
  const filtered = SYMPTOMS.filter(symptom => {
    const nameMatch = symptom.name[state.lang].toLowerCase().includes(query);
    return nameMatch && !state.selectedSymptoms.has(symptom.id);
  });
  renderAutocomplete(filtered);
}
// Show & Render Autocomplete List
function renderAutocomplete(filteredSymptoms) {
  if (filteredSymptoms.length === 0) {
    autocompleteList.innerHTML = `<div class="autocomplete-item text-muted" style="color: var(--text-muted)">${state.lang === 'hi' ? 'कोई मिलान नहीं मिला' : state.lang === 'es' ? 'No se encontraron síntomas' : 'No matching symptoms found'}</div>`;
  } else {
    autocompleteList.innerHTML = '';
    filteredSymptoms.forEach(symptom => {
      const item = document.createElement('div');
      item.classList.add('autocomplete-item');
      item.dataset.id = symptom.id;
      item.innerHTML = `
        <span>${symptom.name[state.lang]}</span>
        <svg class="autocomplete-item-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      `;
      item.addEventListener('click', () => {
        toggleSymptomSelection(symptom.id);
        symptomSearch.value = '';
        clearSearchBtn.classList.add('hidden');
        hideAutocomplete();
      });
      autocompleteList.appendChild(item);
    });
  }
  autocompleteList.classList.remove('hidden');
}
function hideAutocomplete() {
  autocompleteList.classList.add('hidden');
}
// Toggle selection state of a symptom
function toggleSymptomSelection(symptomId) {
  if (state.selectedSymptoms.has(symptomId)) {
    state.selectedSymptoms.delete(symptomId);
  } else {
    state.selectedSymptoms.add(symptomId);
  }
  updateSelectedTagsUI();
  updateQuickChipsUI();
  updatePredictButtonState();
}
// Render selected tags in container
function updateSelectedTagsUI() {
  selectedTagsContainer.innerHTML = '';
  
  if (state.selectedSymptoms.size === 0) {
    const currentPlaceholderText = UI_TRANSLATIONS[state.lang].placeholderText;
    selectedTagsContainer.innerHTML = `<div id="symptoms-placeholder" class="no-symptoms-placeholder">${currentPlaceholderText}</div>`;
    return;
  }
  state.selectedSymptoms.forEach(symptomId => {
    const symptom = SYMPTOMS.find(s => s.id === symptomId);
    const symptomName = symptom ? symptom.name[state.lang] : symptomId;
    
    const tag = document.createElement('div');
    tag.classList.add('symptom-tag');
    tag.innerHTML = `
      <span>${symptomName}</span>
      <button class="symptom-tag-remove" data-id="${symptomId}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `;
    tag.querySelector('.symptom-tag-remove').addEventListener('click', () => {
      toggleSymptomSelection(symptomId);
    });
    selectedTagsContainer.appendChild(tag);
  });
}
function updateQuickChipsUI() {
  const chips = quickChipsContainer.querySelectorAll('.quick-chip');
  chips.forEach(chip => {
    const id = chip.dataset.id;
    if (state.selectedSymptoms.has(id)) {
      chip.classList.add('selected');
    } else {
      chip.classList.remove('selected');
    }
  });
}
function updatePredictButtonState() {
  if (state.selectedSymptoms.size > 0) {
    predictBtn.removeAttribute('disabled');
  } else {
    predictBtn.setAttribute('disabled', 'true');
  }
}
// --- Disease Prediction AI Algorithm ---
function calculatePredictions() {
  const selectedArr = Array.from(state.selectedSymptoms);
  
  const results = DISEASES.map(disease => {
    const matched = disease.symptoms.filter(sym => state.selectedSymptoms.has(sym));
    const matchedCount = matched.length;
    if (matchedCount === 0) {
      return { ...disease, confidence: 0, matchedSymptoms: [] };
    }
    const jaccard = matchedCount / (selectedArr.length + disease.symptoms.length - matchedCount);
    const recall = matchedCount / disease.symptoms.length;
    const score = (jaccard * 0.55 + recall * 0.45) * 100;
    
    return {
      ...disease,
      confidence: Math.round(score),
      matchedSymptoms: matched
    };
  });
  const topMatches = results
    .filter(res => res.confidence > 0)
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 3);
  return topMatches;
}
// --- Asynchronous AI Scanner Animation Sequence ---
function runAIAnalysisSequence() {
  reportSection.classList.add('hidden');
  scannerSection.classList.remove('hidden');
  
  predictBtn.setAttribute('disabled', 'true');
  symptomSearch.setAttribute('disabled', 'true');
  
  const logs = [
    document.getElementById('dynamic-log-1'),
    document.getElementById('dynamic-log-2'),
    document.getElementById('dynamic-log-3'),
    document.getElementById('dynamic-log-4')
  ];
  logs.forEach(log => log.classList.add('hidden'));
  scannerSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => logs[0].classList.remove('hidden'), 350);
  setTimeout(() => logs[1].classList.remove('hidden'), 700);
  setTimeout(() => logs[2].classList.remove('hidden'), 1050);
  setTimeout(() => logs[3].classList.remove('hidden'), 1350);
  setTimeout(() => {
    state.predictions = calculatePredictions();
    
    scannerSection.classList.add('hidden');
    predictBtn.removeAttribute('disabled');
    symptomSearch.removeAttribute('disabled');
    
    if (state.predictions.length > 0) {
      state.activeDiseaseId = state.predictions[0].id;
      renderDiagnosticReport();
      reportSection.classList.remove('hidden');
      reportSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      alert("Clinical algorithm failed to map symptom clusters. Please add broader symptoms.");
    }
  }, 1700);
}
// --- Diagnostic Report Renderer ---
function renderDiagnosticReport() {
  renderSeverityMeter();
  renderPredictionCards();
  renderDiseaseDetailPanel();
  renderHospitalFinder();
}
function getGlobalSeverity() {
  const hasCriticalSymptom = Array.from(state.selectedSymptoms).some(sym => 
    CRITICAL_SYMPTOMS.includes(sym)
  );
  const topMatch = state.predictions[0];
  if (hasCriticalSymptom || (topMatch && topMatch.severity === 'high')) {
    return { level: UI_TRANSLATIONS[state.lang].severityHigh, percent: 95, color: 'severity-high', labelClass: 'text-high' };
  }
  if (topMatch && topMatch.severity === 'medium') {
    return { level: UI_TRANSLATIONS[state.lang].severityMedium, percent: 60, color: 'severity-medium', labelClass: 'text-medium' };
  }
  return { level: UI_TRANSLATIONS[state.lang].severityLow, percent: 25, color: 'severity-low', labelClass: 'text-low' };
}
function renderSeverityMeter() {
  const severity = getGlobalSeverity();
  const maxDashOffset = 125.6;
  const targetOffset = maxDashOffset - (severity.percent / 100) * maxDashOffset;
  
  gaugeFill.className.baseVal = `gauge-fill ${severity.color}`;
  
  setTimeout(() => {
    gaugeFill.style.strokeDashoffset = targetOffset;
  }, 100);
  severityPercentage.textContent = `${severity.percent}%`;
  severityLabel.textContent = severity.level;
  severityLabel.className = `severity-badge-text ${severity.labelClass}`;
  if (severity.percent >= 90) {
    severitySummary.textContent = state.lang === 'hi'
      ? "गंभीर संकट: आपके लक्षण गंभीर चिकित्सा स्थिति का संकेत देते हैं। तुरंत आपातकालीन सेवाएं बुलाएं।"
      : state.lang === 'es'
      ? "RIESGO CRÍTICO: Sus síntomas indican una condición médica de alta gravedad. Busque ayuda de emergencia de inmediato."
      : "CRITICAL RISK: Symptoms suggest a high-severity clinical condition. Seek emergency medical attention immediately.";
    emergencyCard.classList.remove('hidden');
  } else if (severity.percent >= 50) {
    severitySummary.textContent = state.lang === 'hi'
      ? "मध्यम जोखिम: आपके लक्षण तीव्र शारीरिक परेशानी को दर्शाते हैं। सावधानियों का पालन करें और परामर्श लें।"
      : state.lang === 'es'
      ? "RIESGO MODERADO: Los síntomas reflejan un malestar corporal agudo. Vigile de cerca, aplique precauciones y consulte a un médico."
      : "MODERATE RISK: Symptoms reflect acute body distress. Monitor vitals closely, apply precautions, and schedule a consult.";
    emergencyCard.classList.add('hidden');
  } else {
    severitySummary.textContent = state.lang === 'hi'
      ? "कम जोखिम: हल्का शारीरिक तनाव। उचित आराम, पर्याप्त पानी पीने और सामान्य सावधानियों से ठीक हो सकते हैं।"
      : state.lang === 'es'
      ? "RIESGO BAJO: Indicadores leves de estrés físico. Recupérese con descanso adecuado, hidratación y precauciones básicas."
      : "LOW RISK: Mild physical distress indicators. Recover with targeted rest, hydration, and basic precautions.";
    emergencyCard.classList.add('hidden');
  }
}
function renderPredictionCards() {
  predictionsList.innerHTML = '';
  
  state.predictions.forEach(pred => {
    const card = document.createElement('div');
    card.classList.add('prediction-card', 'card');
    if (pred.id === state.activeDiseaseId) {
      card.classList.add('active');
    }
    
    const matchedNames = pred.matchedSymptoms.map(symId => {
      const sym = SYMPTOMS.find(s => s.id === symId);
      return sym ? sym.name[state.lang] : symId;
    }).join(', ');
    card.innerHTML = `
      <div class="pred-header">
        <div class="pred-name-group">
          <span class="pred-name">${pred.name[state.lang]}</span>
          <span class="pred-severity-badge ${pred.severity}">${UI_TRANSLATIONS[state.lang]['severity' + pred.severity.charAt(0).toUpperCase() + pred.severity.slice(1)]}</span>
        </div>
        <span class="pred-match-score">${pred.confidence}%</span>
      </div>
      <div class="confidence-progress-bar-bg">
        <div class="confidence-progress-bar-fill fill-${pred.severity}" data-target="${pred.confidence}"></div>
      </div>
      <div class="pred-matched-symptoms">
        <strong>${state.lang === 'hi' ? 'मिलान' : state.lang === 'es' ? 'Coincidentes' : 'Matched'}:</strong> ${matchedNames}
      </div>
    `;
    card.addEventListener('click', () => {
      const activeCards = predictionsList.querySelectorAll('.prediction-card');
      activeCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      
      state.activeDiseaseId = pred.id;
      renderDiseaseDetailPanel();
      highlightMatchedHospital();
    });
    predictionsList.appendChild(card);
    const fill = card.querySelector('.confidence-progress-bar-fill');
    setTimeout(() => {
      fill.style.width = `${pred.confidence}%`;
    }, 150);
  });
}
function renderDiseaseDetailPanel() {
  const activePred = state.predictions.find(p => p.id === state.activeDiseaseId);
  if (!activePred) return;
  detailsDiseaseTitle.textContent = activePred.name[state.lang];
  detailsDiseaseDesc.textContent = activePred.description[state.lang];
  
  const translatedSeverity = UI_TRANSLATIONS[state.lang]['severity' + activePred.severity.charAt(0).toUpperCase() + activePred.severity.slice(1)];
  detailsDiseaseSeverity.textContent = `${translatedSeverity} ${state.lang === 'hi' ? 'गंभीरता' : state.lang === 'es' ? 'gravedad' : 'severity'}`;
  detailsDiseaseSeverity.className = `active-badge badge-${activePred.severity}`;
  detailsSymptomsMatched.innerHTML = '';
  activePred.symptoms.forEach(symId => {
    const symptom = SYMPTOMS.find(s => s.id === symId);
    const symptomName = symptom ? symptom.name[state.lang] : symId;
    const isMatched = state.selectedSymptoms.has(symId);
    
    const chip = document.createElement('span');
    chip.classList.add('symptom-match-chip', isMatched ? 'match-yes' : 'match-no');
    
    if (isMatched) {
      chip.innerHTML = `
        <svg style="width: 11px; height: 11px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        ${symptomName}
      `;
    } else {
      chip.textContent = symptomName;
    }
    
    detailsSymptomsMatched.appendChild(chip);
  });
  detailsPrecautionsList.innerHTML = '';
  activePred.precautions[state.lang].forEach(pre => {
    const li = document.createElement('li');
    li.textContent = pre;
    detailsPrecautionsList.appendChild(li);
  });
  renderRecommendedDoctor(activePred.specialty.en);
}
function renderRecommendedDoctor(specialtyEn) {
  const matchedDoc = DOCTORS.find(doc => doc.specialty.en.toLowerCase() === specialtyEn.toLowerCase()) || DOCTORS[0];
  docAvatar.src = matchedDoc.avatar;
  docAvatar.alt = matchedDoc.name;
  docName.textContent = matchedDoc.name;
  docSpecialty.textContent = matchedDoc.specialty[state.lang];
  docHospital.textContent = matchedDoc.hospital;
  docRating.textContent = matchedDoc.rating;
  docReviews.textContent = `(${matchedDoc.reviews} ${state.lang === 'hi' ? 'समीक्षाएं' : state.lang === 'es' ? 'reseñas' : 'reviews'})`;
  docAvailability.textContent = matchedDoc.availability[state.lang];
}
// --- Hospital Finder Radar Updater ---
function renderHospitalFinder() {
  hospitalsListContainer.innerHTML = '';
  radarPinsContainer.innerHTML = '';
  HOSPITALS.forEach((hosp, index) => {
    const pin = document.createElement('div');
    pin.classList.add('radar-pin');
    pin.style.left = `${hosp.coords.x}%`;
    pin.style.top = `${hosp.coords.y}%`;
    pin.dataset.id = index;
    pin.title = hosp.name[state.lang];
    pin.addEventListener('click', () => {
      highlightHospitalItem(index);
    });
    radarPinsContainer.appendChild(pin);
    const card = document.createElement('div');
    card.classList.add('hospital-item-card');
    card.dataset.id = index;
    card.innerHTML = `
      <div class="hosp-info">
        <span class="hosp-name">${hosp.name[state.lang]}</span>
        <div class="hosp-meta">
          <span>📍 ${hosp.distance}</span>
          <span class="hosp-beds">🛏️ ${hosp.bedsAvailable} ${UI_TRANSLATIONS[state.lang].bedsCount}</span>
          <span class="hosp-specialty-badge">${hosp.specialty}</span>
        </div>
      </div>
      <div class="hosp-wait-box">
        <span class="hosp-wait-time">${hosp.waitMinutes}m</span>
        <span class="hosp-wait-label">${UI_TRANSLATIONS[state.lang].erWait}</span>
      </div>
    `;
    card.addEventListener('click', () => {
      highlightHospitalItem(index);
    });
    hospitalsListContainer.appendChild(card);
  });
  highlightMatchedHospital();
}
function highlightMatchedHospital() {
  const activePred = state.predictions.find(p => p.id === state.activeDiseaseId);
  if (!activePred) return;
  let targetSpecialty = 'General';
  if (activePred.id === 'heart_attack' || activePred.id === 'hypertension') {
    targetSpecialty = 'Cardiology';
  } else if (activePred.id === 'asthma' || activePred.id === 'covid19') {
    targetSpecialty = 'Pulmonology';
  } else if (activePred.id === 'food_poisoning' || activePred.id === 'gastroenteritis') {
    targetSpecialty = 'Gastric';
  }
  const matchIndex = HOSPITALS.findIndex(h => h.specialty === targetSpecialty);
  if (matchIndex !== -1) {
    highlightHospitalItem(matchIndex);
  }
}
function highlightHospitalItem(index) {
  const cards = hospitalsListContainer.querySelectorAll('.hospital-item-card');
  cards.forEach(c => c.classList.remove('active'));
  const pins = radarPinsContainer.querySelectorAll('.radar-pin');
  pins.forEach(p => p.classList.remove('highlighted'));
  const targetCard = hospitalsListContainer.querySelector(`.hospital-item-card[data-id="${index}"]`);
  if (targetCard) {
    targetCard.classList.add('active');
    targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  const targetPin = radarPinsContainer.querySelector(`.radar-pin[data-id="${index}"]`);
  if (targetPin) {
    targetPin.classList.add('highlighted');
  }
}
// --- AI Chatbot Interface (AegisBot) ---
function toggleChatbot() {
  chatbotWidget.classList.toggle('collapsed');
  const badge = chatbotWidget.querySelector('.chat-pulse-notify');
  if (badge) badge.classList.add('hidden');
}
function initChatbotWelcome() {
  chatbotMessages.innerHTML = '';
  addBotMessage(UI_TRANSLATIONS[state.lang].chatbotDefaultWelcome);
}
function handleChatbotSend() {
  const queryText = chatbotInput.value.trim();
  if (queryText.length === 0) return;
  addUserMessage(queryText);
  chatbotInput.value = '';
  showChatbotTypingIndicator();
  setTimeout(() => {
    removeChatbotTypingIndicator();
    const reply = getChatbotResponse(queryText);
    addBotMessage(reply);
  }, 1000);
}
function addUserMessage(text) {
  const msg = document.createElement('div');
  msg.classList.add('chat-msg', 'user');
  msg.textContent = text;
  chatbotMessages.appendChild(msg);
  scrollChatToBottom();
}
function addBotMessage(text) {
  const msg = document.createElement('div');
  msg.classList.add('chat-msg', 'bot');
  chatbotMessages.appendChild(msg);
  scrollChatToBottom();
  let i = 0;
  function typeCharacter() {
    if (i < text.length) {
      msg.textContent += text.charAt(i);
      i++;
      setTimeout(typeCharacter, 8);
      scrollChatToBottom();
    }
  }
  typeCharacter();
}
function showChatbotTypingIndicator() {
  const bubble = document.createElement('div');
  bubble.classList.add('chat-msg', 'bot', 'typing-bubble');
  bubble.id = 'chatbot-typing';
  bubble.innerHTML = `
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
  `;
  chatbotMessages.appendChild(bubble);
  scrollChatToBottom();
}
function removeChatbotTypingIndicator() {
  const typing = document.getElementById('chatbot-typing');
  if (typing) typing.remove();
}
function scrollChatToBottom() {
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}
function getChatbotResponse(text) {
  const clean = text.toLowerCase();
  
  if (state.lang === 'en') {
    if (clean.includes('cold') || clean.includes('cough') || clean.includes('throat')) {
      return "For common cold/cough: Rest, drink warm saline water or lemon tea, and consider steam inhalation. If you have fever, try paracetamol. Seek doctor advice if breathing is tight.";
    }
    if (clean.includes('chest') || clean.includes('breath') || clean.includes('heart')) {
      return "CRITICAL ALERT: Chest tightness or breathing difficulties could represent acute cardiovascular distress. Please dial 911 or visit the nearest clinic immediately!";
    }
    if (clean.includes('covid') || clean.includes('corona')) {
      return "Suspecting Covid-19? Please isolate from others. Monitor your body temperature and oxygen levels (SpO2). Seek virtual doctor consultation immediately.";
    }
    if (clean.includes('stomach') || clean.includes('vomit') || clean.includes('food')) {
      return "Stomach ache or vomiting could point to food poisoning. Hydrate aggressively using ORS solution. Rest your gut and avoid solid fatty foods for some hours.";
    }
    if (clean.includes('fever') || clean.includes('temperature')) {
      return "If your body temperature is elevated, seek plenty of rest and hydrate with clear fluids. You may take paracetamol. See a General Physician if fever stays above 102°F.";
    }
    if (clean.includes('hello') || clean.includes('hi') || clean.includes('hey')) {
      return "Hello! I am AegisBot, your clinical assistant. How can I help you with your health symptoms today?";
    }
    return "Thank you for sharing. I recommend checking your symptoms on our main console dashboard above. If symptoms are severe, please consult an expert doctor.";
  }
  
  if (state.lang === 'es') {
    if (clean.includes('resfriado') || clean.includes('tos') || clean.includes('garganta')) {
      return "Para resfriados y tos: Descanse, beba té tibio con limón y haga gárgaras con sal. Si tiene fiebre, tome paracetamol.";
    }
    if (clean.includes('pecho') || clean.includes('respirar') || clean.includes('corazon')) {
      return "ALERTA CRÍTICA: La opresión en el pecho puede ser una emergencia cardíaca. Llame al 911 o acuda a urgencias inmediatamente.";
    }
    if (clean.includes('covid') || clean.includes('corona')) {
      return "Si sospecha COVID-19, aíslese, controle su temperatura y oxígeno (SpO2) y programe una videoconsulta médica.";
    }
    if (clean.includes('estomago') || clean.includes('vomito') || clean.includes('comida')) {
      return "El dolor estomacal puede ser intoxicación. Beba suero de rehidratación (SRO), descanse el intestino y evite lácteos.";
    }
    if (clean.includes('fiebre') || clean.includes('temperatura')) {
      return "Si tiene fiebre, descanse e hidrátese bien. Puede tomar paracetamol. Consulte a un médico si la fiebre supera los 39°C.";
    }
    if (clean.includes('hola')) {
      return "¡Hola! Soy AegisBot, su asistente clínico con IA. ¿En qué le puedo ayudar hoy?";
    }
    return "Gracias por compartir. Le sugiero ingresar sus síntomas en la consola principal arriba para una evaluación completa.";
  }
  if (state.lang === 'hi') {
    if (clean.includes('सर्दी') || clean.includes('जुकाम') || clean.includes('खांसी') || clean.includes('गले')) {
      return "सर्दी और खांसी के लिए: आराम करें, गर्म नमक के पानी से गरारे करें और भाप लें। बुखार होने पर पैरासिटामोल ले सकते हैं।";
    }
    if (clean.includes('छाती') || clean.includes('सांस') || clean.includes('दर्द') || clean.includes('दिल')) {
      return "गंभीर चेतावनी: छाती में दर्द या सांस लेने में तकलीफ हृदय रोग का संकेत हो सकती है। तुरंत 102/911 डायल करें या आपातकालीन कक्ष जाएं!";
    }
    if (clean.includes('कोविड') || clean.includes('corona')) {
      return "कोविड-19 की शंका होने पर दूसरों से अलग रहें, ऑक्सीजन स्तर (SpO2) जांचें और तुरंत डॉक्टर से ऑनलाइन सलाह लें।";
    }
    if (clean.includes('पेट') || clean.includes('उल्टी') || clean.includes('दस्त') || clean.includes('भोजन')) {
      return "पेट दर्द या उल्टी फूड पॉइजनिंग हो सकती है। खूब ओआरएस (ORS) पिएं, हल्का भोजन लें और कुछ घंटों तक डेयरी उत्पादों से बचें।";
    }
    if (clean.includes('बुखार') || clean.includes('तापमान')) {
      return "बुखार होने पर आराम करें और भरपूर पानी पिएं। यदि तापमान 102°F से अधिक है, तो चिकित्सक से मिलें।";
    }
    if (clean.includes('नमस्ते') || clean.includes('हैलो') || clean.includes('प्रणाम')) {
      return "नमस्ते! मैं AegisBot हूं, आपका स्वास्थ्य सहायक। आज मैं आपके लक्षणों में क्या सहायता कर सकता हूं?";
    }
    return "साझा करने के लिए धन्यवाद। मैं आपको ऊपर मुख्य कंसोल में अपने लक्षण दर्ज करने की सलाह देता हूं ताकि रोग का सटीक अनुमान लगाया जा सके।";
  }
  return "I am here to support you. Please enter your symptoms in the main analysis console above.";
}
function resetApplicationState() {
  state.selectedSymptoms.clear();
  state.activeDiseaseId = null;
  state.predictions = [];
  
  symptomSearch.value = '';
  clearSearchBtn.classList.add('hidden');
  hideAutocomplete();
  
  updateSelectedTagsUI();
  updateQuickChipsUI();
  updatePredictButtonState();
  
  reportSection.classList.add('hidden');
  gaugeFill.style.strokeDashoffset = 125.6;
  document.querySelector('.console-section').scrollIntoView({ behavior: 'smooth' });
}

async function sendSymptomsToBackend(selectedSymptoms) {
    const response = await fetch("/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            symptoms: selectedSymptoms
        })
    });

    const data = await response.json();
    console.log(data);
}