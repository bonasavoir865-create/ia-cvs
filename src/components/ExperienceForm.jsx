import React from 'react';
import { X } from 'lucide-react';

export default function ExperienceForm({ experiences, handleArrayChange, addArrayItem, removeArrayItem, t }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">{t ? t('experienceLabel') : 'Expériences Professionnelles'}</h2>
      {experiences.map((exp, index) => (
        <div key={index} className="mb-6 pb-6 border-b border-gray-200 last:border-0">
          <div className="space-y-4">
            <input
              value={exp.company}
              onChange={(e) => handleArrayChange('experiences', index, 'company', e.target.value)}
              placeholder={t ? t('companyPlaceholder') : 'Entreprise'}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <input
              value={exp.position}
              onChange={(e) => handleArrayChange('experiences', index, 'position', e.target.value)}
              placeholder={t ? t('positionPlaceholder') : 'Poste'}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <div className="grid grid-cols-3 gap-4">
              <input
                value={exp.startDate}
                onChange={(e) => handleArrayChange('experiences', index, 'startDate', e.target.value)}
                placeholder={t ? t('startDatePlaceholder') : 'Année de début (ex: 2020)'}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <input
                value={exp.endDate}
                onChange={(e) => handleArrayChange('experiences', index, 'endDate', e.target.value)}
                placeholder={t ? t('endDatePlaceholder') : 'Année de fin (laisser vide si actuel)'}
                disabled={exp.current}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => handleArrayChange('experiences', index, 'current', e.target.checked)}
                />
                {t ? t('currentLabel') : 'En cours'}
              </label>
            </div>
            <textarea
              value={exp.description}
              onChange={(e) => handleArrayChange('experiences', index, 'description', e.target.value)}
              placeholder={t ? t('descriptionPlaceholder') : 'Description des missions'}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">Expérience #{index + 1}</div>
              <div className="flex gap-2">
                {experiences.length > 1 && (
                  <button
                    onClick={() => removeArrayItem('experiences', index)}
                    className="text-red-500 hover:text-red-700"
                    title={t ? t('removeExperienceTitle') : 'Supprimer cette expérience'}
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
        onClick={() => addArrayItem('experiences', { company: '', position: '', startDate: '', endDate: '', current: false, description: '' })}
        className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-indigo-500 hover:text-indigo-600 transition-colors"
      >
        {t ? t('addExperience') : '+ Ajouter une expérience'}
      </button>
    </div>
  );
}
