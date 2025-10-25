import React from 'react';
import { X } from 'lucide-react';

export default function EducationForm({ education, handleArrayChange, addArrayItem, removeArrayItem, t }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">{t ? t('educationLabel') : 'Formation'}</h2>
      {education.map((edu, index) => (
        <div key={index} className="mb-6 pb-6 border-b border-gray-200 last:border-0">
          <div className="space-y-4">
            <input
              value={edu.school}
              onChange={(e) => handleArrayChange('education', index, 'school', e.target.value)}
              placeholder={t ? t('schoolPlaceholder') : 'École / Université'}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <input
              value={edu.degree}
              onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)}
              placeholder={t ? t('degreePlaceholder') : 'Diplôme (ex: Licence)'}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <input
              value={edu.field}
              onChange={(e) => handleArrayChange('education', index, 'field', e.target.value)}
              placeholder={t ? t('fieldPlaceholder') : 'Filière / Spécialité'}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <div className="grid grid-cols-3 gap-4">
              <input
                value={edu.startDate}
                onChange={(e) => handleArrayChange('education', index, 'startDate', e.target.value)}
                placeholder={t ? t('startYearPlaceholder') : 'Année de début'}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <input
                value={edu.endDate}
                onChange={(e) => handleArrayChange('education', index, 'endDate', e.target.value)}
                placeholder={t ? t('endYearPlaceholder') : 'Année de fin'}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <div />
            </div>
            <textarea
              value={edu.description}
              onChange={(e) => handleArrayChange('education', index, 'description', e.target.value)}
              placeholder={t ? t('descriptionEducationPlaceholder') : 'Description / réalisations'}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">Formation #{index + 1}</div>
              <div className="flex gap-2">
                {education.length > 1 && (
                  <button
                    onClick={() => removeArrayItem('education', index)}
                    className="text-red-500 hover:text-red-700"
                    title={t ? t('removeEducationTitle') : 'Supprimer cette formation'}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
      <button
        onClick={() => addArrayItem('education', { school: '', degree: '', field: '', startDate: '', endDate: '', description: '' })}
        className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-indigo-500 hover:text-indigo-600 transition-colors"
      >
        {t ? t('addEducation') : '+ Ajouter une formation'}
      </button>
    </div>
  );
}
