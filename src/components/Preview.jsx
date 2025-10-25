import React from 'react';
import { Mail, Phone, MapPin, Globe, Briefcase, GraduationCap, Award } from 'lucide-react';

export default function Preview({ formData, sortedExperiences, sortedEducation, selectedTemplate, lang, translations }) {
  const t = (key) => (translations && translations[lang] && translations[lang][key]) || (translations && translations['fr'] && translations['fr'][key]) || key;
  return (
    <div
      className={`cv-page bg-white rounded-xl shadow-lg p-8 print:shadow-none print:rounded-none transition-all duration-200 ${selectedTemplate === 'classic' ? 'font-serif text-gray-900' : 'font-sans text-gray-900'}`}
      id="cv-preview"
      role="document"
      aria-label={lang === 'fr' ? 'Aperçu du CV' : 'CV preview'}
    >

      {/* En-tête */}
      <div className={`mb-6 pb-6 ${selectedTemplate === 'classic' ? 'border-b border-gray-300' : 'border-b-2 border-indigo-600'}`}>
        <h1 className={`text-3xl font-bold mb-1 ${selectedTemplate === 'classic' ? 'text-gray-900' : 'text-gray-900'}`}>
          {formData.fullName || 'Votre Nom'}
        </h1>
        {formData.title && (
          <p className={`text-xl mb-3 ${selectedTemplate === 'classic' ? 'text-gray-700 italic' : 'text-indigo-600'}`}>{formData.title}</p>
        )}
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-600">
          {formData.email && (
            <div className="flex items-center gap-2"><Mail size={14} />{formData.email}</div>
          )}
          {formData.phone && (
            <div className="flex items-center gap-2"><Phone size={14} />{formData.phone}</div>
          )}
          {formData.location && (
            <div className="flex items-center gap-2"><MapPin size={14} />{formData.location}</div>
          )}
          {formData.website && (
            <div className="flex items-center gap-2"><Globe size={14} />{formData.website}</div>
          )}
        </div>
      </div>

      {/* Résumé */}
      {formData.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2 flex items-center gap-2">
            <Mail size={18} className="text-indigo-600" /> {t('summaryLabel')}
          </h2>
          <p className="text-gray-700 text-sm leading-relaxed">{formData.summary}</p>
        </div>
      )}

      {/* Expériences */}
      {formData.experiences.some(exp => exp.company || exp.position) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Briefcase size={18} className="text-indigo-600" /> {t('experienceLabel')}
          </h2>
          {sortedExperiences.map((exp, index) => (
            (exp.company || exp.position) && (
              <div key={index} className="mb-3">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold">{exp.position || 'Poste'}</div>
                    <div className="text-sm text-gray-700">{exp.company}</div>
                  </div>
                  <div className="text-sm text-gray-600">
                    {exp.startDate} — {exp.current ? 'Présent' : (exp.endDate || '')}
                  </div>
                </div>
                {exp.description && <div className="text-sm text-gray-700 mt-1">{exp.description}</div>}
              </div>
            )
          ))}
        </div>
      )}

      {/* Formation */}
      {formData.education.some(edu => edu.school || edu.degree) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <GraduationCap size={18} className="text-indigo-600" /> {t('educationLabel')}
          </h2>
          {sortedEducation.map((edu, index) => (
            (edu.school || edu.degree) && (
              <div key={index} className="mb-3">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold">{edu.degree || ''} {edu.field ? `— ${edu.field}` : ''}</div>
                    <div className="text-sm text-gray-700">{edu.school}</div>
                  </div>
                  <div className="text-sm text-gray-600">{edu.startDate} — {edu.endDate}</div>
                </div>
                {edu.description && <div className="text-sm text-gray-700 mt-1">{edu.description}</div>}
              </div>
            )
          ))}
        </div>
      )}

      {/* Compétences */}
      {formData.skills.some(skill => skill) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Award size={18} className="text-indigo-600" /> Compétences
          </h2>
          <div className="flex flex-wrap gap-2">
            {formData.skills.filter(s => s).map((s, i) => (
              <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm">{s}</span>
            ))}
          </div>
        </div>
      )}

      {/* Langues */}
      {formData.languages.some(lang => lang.language) && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Mail size={18} className="text-indigo-600" /> Langues
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {formData.languages.filter(l => l.language).map((l, i) => (
              <div key={i} className="text-sm text-gray-700">{l.language} — {l.level}</div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
