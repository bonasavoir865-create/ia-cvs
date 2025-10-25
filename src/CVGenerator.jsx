import React, { useEffect, useState, useRef } from 'react';
import { Download, Mail, X, Award, Sun, Moon } from 'lucide-react';
import ExperienceForm from './components/ExperienceForm';
import EducationForm from './components/EducationForm';
import Preview from './components/Preview';
import translations from './i18n/translations';

export default function CVGenerator() {
  const [lang, setLang] = useState('fr');
  const t = (key) => (translations[lang] && translations[lang][key]) || translations['fr'][key] || key;

  // Persist language preference and auto-detect from browser on first load
  useEffect(() => {
    try {
      const saved = localStorage.getItem('cv_lang');
      if (saved && translations[saved]) {
        setLang(saved);
        return;
      }
      const nav = navigator.language || navigator.userLanguage || 'fr';
      const short = nav.split('-')[0];
      if (translations[short]) setLang(short);
    } catch (e) {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem('cv_lang', lang); } catch (e) {}
  }, [lang]);
  const [formData, setFormData] = useState({
    // Informations personnelles
    fullName: '',
  title: '',
  email: '',
  phone: '',
  location: '',
    website: '',
    summary: '',

    // Expériences
    experiences: [{
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    }],

    // Formation
    education: [{
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      description: ''
    }],

    // Compétences
    skills: [''],

    // Langues
    languages: [{
      language: '',
      level: 'Intermédiaire'
    }]
  });

  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [themeMode, setThemeMode] = useState('light');
  const fileInputRef = useRef(null);
  const [coverLetterOpen, setCoverLetterOpen] = useState(false);
  const [coverLetterText, setCoverLetterText] = useState('');

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (array, index, field, value) => {
    // Clone the array and the specific item to avoid direct state mutation
    const updated = [...formData[array]];
    updated[index] = { ...updated[index], [field]: value };

    // If the 'current' checkbox is set to true, clear the endDate for that item
    if (field === 'current' && value === true) {
      updated[index].endDate = '';
    }

    setFormData(prev => ({ ...prev, [array]: updated }));
  };

  const addArrayItem = (array, template) => {
    setFormData(prev => ({
      ...prev,
      [array]: [...prev[array], template]
    }));
  };

  const removeArrayItem = (array, index) => {
    setFormData(prev => ({
      ...prev,
      [array]: prev[array].filter((_, i) => i !== index)
    }));
  };

  const handleSkillChange = (index, value) => {
    const updated = [...formData.skills];
    updated[index] = value;
    setFormData(prev => ({ ...prev, skills: updated }));
  };

  const addSkill = () => {
    setFormData(prev => ({ ...prev, skills: [...prev.skills, ''] }));
  };

  const removeSkill = (index) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  // Note: unified PDF export (advanced) — prefer html2pdf when available, otherwise fallback to window.print
  // Kept a single export function `exportToPDFAdvanced` and use it for the main export button.

  // Autosave to localStorage
  useEffect(() => {
    const timeout = setTimeout(() => {
      try {
        localStorage.setItem('cv_form_data', JSON.stringify(formData));
      } catch (e) {
        // ignore storage errors
      }
    }, 500);
    return () => clearTimeout(timeout);
  }, [formData]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('cv_form_data');
      if (saved) setFormData(prev => ({ ...prev, ...JSON.parse(saved) }));
    } catch (e) {}
  }, []);

  // (removed unused clearLocalSave) - local storage autosave/load handled via effects above

  // Sample data for demo
  const sampleData = {
    fullName: 'Jean Dupont',
    title: 'Développeur Full-Stack',
    email: 'jean.dupont@example.com',
    phone: '+33 6 12 34 56 78',
    location: 'Paris, France',
    website: 'linkedin.com/in/jeandupont',
    summary: 'Développeur full-stack expérimenté spécialisé en React et Node.js, passionné par les produits orientés utilisateur.',
    experiences: [
      { company: 'TechCorp', position: 'Senior Developer', startDate: '2021', endDate: '', current: true, description: 'Conception et développement de microservices.' },
      { company: 'WebStart', position: 'Frontend Developer', startDate: '2018', endDate: '2021', current: false, description: 'Création d’interfaces performantes et accessibles.' }
    ],
    education: [
      { school: 'Université de Paris', degree: 'Master', field: 'Informatique', startDate: '2015', endDate: '2017', description: '' }
    ],
    skills: ['React', 'Node.js', 'TypeScript', 'Docker'],
    languages: [{ language: 'Français', level: 'Natif' }, { language: 'Anglais', level: 'Avancé' }]
  };

  const loadSample = () => {
    setFormData(prev => ({ ...prev, ...sampleData }));
  };

  // Export/import JSON
  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(formData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(formData.fullName || 'cv').replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        setFormData(prev => ({ ...prev, ...data }));
      } catch (err) {
        alert('Fichier JSON invalide');
      }
    };
    reader.readAsText(file);
  };

  const onFileInputChange = (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) {
      // Basic validation: prefer .json extension or JSON MIME type
      const isJsonExt = f.name && f.name.toLowerCase().endsWith('.json');
      const isJsonType = f.type === 'application/json' || f.type === '';
      if (!isJsonExt && !isJsonType) {
        alert('Veuillez sélectionner un fichier JSON valide (.json)');
        // reset the input so user can re-select
        e.target.value = '';
        return;
      }
      importJSON(f);
      // clear input so same file can be reselected later if needed
      e.target.value = '';
    }
  };

  // ATS plain text export (simple)
  const exportATSPlainText = () => {
    const lines = [];
    lines.push(formData.fullName || '');
    lines.push(formData.title || '');
    lines.push(formData.email || '');
    lines.push(formData.phone || '');
    lines.push('');
    if (formData.summary) lines.push(formData.summary, '');
    if (formData.experiences && formData.experiences.length) {
      lines.push('EXPERIENCE');
      formData.experiences.forEach(exp => {
        lines.push(`${exp.position || ''} - ${exp.company || ''}`);
        lines.push(`${exp.startDate || ''} - ${exp.current ? 'Present' : (exp.endDate || '')}`);
        if (exp.description) lines.push(exp.description);
        lines.push('');
      });
    }
    if (formData.education && formData.education.length) {
      lines.push('EDUCATION');
      formData.education.forEach(edu => {
        lines.push(`${edu.degree || ''} ${edu.field ? `- ${edu.field}` : ''}`);
        lines.push(`${edu.school || ''} ${edu.startDate ? `(${edu.startDate}${edu.endDate ? ' - ' + edu.endDate : ''})` : ''}`);
        lines.push('');
      });
    }
    if (formData.skills && formData.skills.length) {
      lines.push('SKILLS');
      lines.push(formData.skills.filter(s => s).join(', '));
      lines.push('');
    }
    const text = lines.join('\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(formData.fullName || 'cv').replace(/\s+/g, '_')}_ATS.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Simple cover letter generator
  const generateCoverLetter = () => {
    const name = formData.fullName || 'Nom candidat';
    const title = formData.title || 'Votre titre';
    const company = 'Madame, Monsieur';
    const intro = `Bonjour ${company},\n\nJe m'appelle ${name} et je postule pour un poste en tant que ${title}. ` +
      `Avec une expérience en ${formData.skills && formData.skills[0] ? formData.skills[0] : 'développement'} ` +
      `et une expérience avérée sur des projets orientés utilisateur, je suis convaincu(e) de pouvoir apporter une vraie valeur à votre équipe.`;
    const body = formData.summary ? `\n\n${formData.summary}` : '';
    const closing = `\n\nJe vous remercie pour votre considération.\n\nCordialement,\n${name}`;
    const letter = intro + body + closing;
    setCoverLetterText(letter);
    setCoverLetterOpen(true);
  };

  const downloadCoverLetter = () => {
    const blob = new Blob([coverLetterText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(formData.fullName || 'cover_letter').replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Advanced PDF export using html2pdf.js if available (falls back to window.print)
  const exportToPDFAdvanced = async () => {
    const element = document.getElementById('cv-preview');
    if (!element) return window.print();
    try {
      // dynamic import: ensure you installed `html2pdf.js` in your project:
      // npm install html2pdf.js
      const html2pdfModule = await import('html2pdf.js');
      const html2pdf = html2pdfModule.default || html2pdfModule;
      const opt = {
        margin: 0.5,
        filename: `${(formData.fullName || 'cv').replace(/\s+/g, '_')}.pdf`,
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
      };
      html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.warn('html2pdf not available', err);
      // fallback
      window.print();
    }
  };

  // Export package: PDF + cover letter + ATS text (simple sequential downloads)
  const exportPack = async () => {
    // Ensure cover letter is generated
    if (!coverLetterText) generateCoverLetter();
    // Start PDF export
    await exportToPDFAdvanced();
    // Delay small amounts to allow downloads to start (client-side)
    setTimeout(() => {
      downloadCoverLetter();
    }, 1200);
    setTimeout(() => {
      exportATSPlainText();
    }, 2200);
  };

  // Helper: sort experiences or education by startDate (descending: newest first)
  const sortByStartDateDesc = (items) => {
    return [...items].sort((a, b) => {
      const yearA = parseInt(a.startDate) || 0;
      const yearB = parseInt(b.startDate) || 0;
      // Newest first
      return yearB - yearA;
    });
  };

  // Pre-sorted lists used for the preview (doesn't change form order)
  const sortedExperiences = sortByStartDateDesc(formData.experiences);
  const sortedEducation = sortByStartDateDesc(formData.education);

  // Apply permanent sort into the form state (useful if user wants the form ordered)
  const applyPermanentSort = () => {
    setFormData(prev => ({
      ...prev,
      experiences: sortByStartDateDesc(prev.experiences),
      education: sortByStartDateDesc(prev.education),
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
    <div className="bg-white shadow-sm no-print">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{t('appTitle')}</h1>
              <p className="text-sm text-gray-600">{t('appSubtitle')}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={applyPermanentSort}
                className="bg-gray-100 px-4 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-200"
                title={t('sortBtn')}
              >
                {t('sortBtn')}
              </button>
              <div className="flex gap-2 items-center">
                <div className="flex items-center gap-2">
                  <select
                    value={selectedTemplate}
                    onChange={(e) => setSelectedTemplate(e.target.value)}
                    className="px-2 py-1 rounded-md border text-sm"
                    title={t('chooseTemplate')}
                  >
                    <option value="modern">Modern</option>
                    <option value="classic">Classic</option>
                  </select>
                  <div className="flex items-center gap-1 p-1 rounded bg-gray-50 border">
                    <button
                      onClick={() => { setThemeMode('light'); document.documentElement.classList.remove('dark'); }}
                        title="Mode clair"
                      className={`p-1 rounded ${themeMode === 'light' ? 'bg-indigo-600 text-white' : 'text-gray-600'} transition`}
                    >
                      <Sun size={14} />
                    </button>
                    <button
                      onClick={() => { setThemeMode('dark'); document.documentElement.classList.add('dark'); }}
                        title="Mode sombre"
                      className={`p-1 rounded ${themeMode === 'dark' ? 'bg-indigo-600 text-white' : 'text-gray-600'} transition`}
                    >
                      <Moon size={14} />
                    </button>
                  </div>
                </div>
                <div className="ml-2">
                  <select value={lang} onChange={(e) => setLang(e.target.value)} className="px-2 py-1 rounded-md border text-sm">
                    <option value="fr">Français</option>
                    <option value="en">English</option>
                  </select>
                </div>
                  <button onClick={loadSample} className="px-2 py-1 bg-gray-100 rounded-md">{t('loadSample')}</button>
                  <button onClick={exportJSON} className="px-2 py-1 bg-gray-100 rounded-md hover:scale-105 transition-transform">{t('exportJSON')}</button>
                  <button onClick={() => fileInputRef.current && fileInputRef.current.click()} className="px-2 py-1 bg-gray-100 rounded-md">{t('importJSON')}</button>
                <input
                  ref={fileInputRef}
                  id="import-json"
                  type="file"
                  accept=".json,application/json"
                  onChange={onFileInputChange}
                  aria-label="Importer des données CV au format JSON"
                  className="hidden"
                />
                <button onClick={exportATSPlainText} className="px-2 py-1 bg-gray-100 rounded-md hover:scale-105 transition-transform">{t('exportATS')}</button>
                <button onClick={generateCoverLetter} className="px-2 py-1 bg-gray-100 rounded-md hover:scale-105 transition-transform">{t('coverLetter')}</button>
                <button onClick={exportPack} className="px-2 py-1 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors">Pack (PDF + Lettre + ATS)</button>
                <button
                  onClick={exportToPDFAdvanced}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                  title="Télécharger PDF (avancé)"
                >
                  Export PDF (Avancé)
                </button>

                {/* Primary PDF export (unified) - uses html2pdf if available, else window.print */}
                <button
                  onClick={exportToPDFAdvanced}
                  aria-label={t('exportPDF')}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition transform hover:-translate-y-0.5 active:translate-y-0.5 font-medium"
                >
                  <Download size={18} />
                  {t('exportPDF')}
                </button>
              </div>
            </div>

              {coverLetterOpen && (
                <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
                  <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-6">
                            <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">{t('coverLetter')} {t('generated')}</h3>
                            <div className="flex gap-2">
                              <button onClick={downloadCoverLetter} className="px-3 py-1 bg-indigo-600 text-white rounded">{t('download')}</button>
                              <button onClick={() => setCoverLetterOpen(false)} className="px-3 py-1 bg-gray-100 rounded">{t('close')}</button>
                            </div>
                          </div>
                    <textarea value={coverLetterText} readOnly rows={12} className="w-full p-3 border rounded text-sm" />
                  </div>
                </div>
              )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 print:p-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:grid-cols-1 print:gap-0">

          {/* Formulaire */}
          <div className="space-y-6 no-print">

            {/* Informations personnelles */}
              <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Mail size={20} className="text-indigo-600" />
                {t('personalInfo')}
              </h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder={t('fullNamePlaceholder')}
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder={t('titlePlaceholder')}
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="email"
                    placeholder={t('emailPlaceholder')}
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <input
                    type="tel"
                    placeholder={t('phonePlaceholder')}
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder={t('locationPlaceholder')}
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder={t('websitePlaceholder')}
                    value={formData.website}
                    onChange={(e) => handleInputChange('website', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <textarea
                  placeholder={t('summaryPlaceholder')}
                  value={formData.summary}
                  onChange={(e) => handleInputChange('summary', e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            <ExperienceForm
              experiences={formData.experiences}
              handleArrayChange={handleArrayChange}
              addArrayItem={addArrayItem}
              removeArrayItem={removeArrayItem}
              t={t}
            />

            <EducationForm
              education={formData.education}
              handleArrayChange={handleArrayChange}
              addArrayItem={addArrayItem}
              removeArrayItem={removeArrayItem}
              t={t}
            />

            {/* Compétences */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Award size={20} className="text-indigo-600" />
                {t('skillsTitle')}
              </h2>
              {formData.skills.map((skill, index) => (
                <div key={index} className="flex gap-2 mb-3">
                  <input
                    value={skill}
                    onChange={(e) => handleSkillChange(index, e.target.value)}
                    placeholder="Compétence"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  {formData.skills.length > 1 && (
                    <button onClick={() => removeSkill(index)} className="text-red-500 hover:text-red-700">
                      <X size={18} />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addSkill}
                className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-indigo-500 hover:text-indigo-600 transition-colors"
              >
                {t('addSkill')}
              </button>
            </div>

            {/* Langues */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('languagesTitle')}</h2>
              {formData.languages.map((lang, index) => (
                <div key={index} className="flex gap-2 mb-3">
                  <input
                    value={lang.language}
                    onChange={(e) => handleArrayChange('languages', index, 'language', e.target.value)}
                    placeholder={t('addLanguage')}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <select
                    value={lang.level}
                    onChange={(e) => handleArrayChange('languages', index, 'level', e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option>Débutant</option>
                    <option>Intermédiaire</option>
                    <option>Avancé</option>
                    <option>Bilingue</option>
                  </select>
                  {formData.languages.length > 1 && (
                    <button onClick={() => removeArrayItem('languages', index)} className="text-red-500 hover:text-red-700">
                      <X size={18} />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addArrayItem('languages', { language: '', level: 'Intermédiaire' })}
                className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-indigo-500 hover:text-indigo-600 transition-colors"
              >
                + Ajouter une langue
              </button>
            </div>

          </div>

          {/* Prévisualisation CV */}
          <div className="lg:sticky lg:top-8 print:block">
            <Preview
              formData={formData}
              sortedExperiences={sortedExperiences}
              sortedEducation={sortedEducation}
              selectedTemplate={selectedTemplate}
              lang={lang}
              translations={translations}
            />
          </div>

        </div>
      </div>

      <style>{`
        /* Print-friendly A4 layout for the CV preview */
        .cv-page { background: white; }
        @media print {
          body { margin: 0; padding: 0; }
          @page { margin: 10mm; size: A4; }
          /* Make the preview fill the printable page */
          #cv-preview { width: 210mm; min-height: 297mm; padding: 20mm; box-shadow: none; border-radius: 0; }
          /* Avoid printing the controls */
          .no-print { display: none !important; }
        }

        /* Screen behaviour: make preview look like a page */
        #cv-preview { max-width: 900px; margin: 0 auto; }
      `}</style>
    </div>
  );
}
