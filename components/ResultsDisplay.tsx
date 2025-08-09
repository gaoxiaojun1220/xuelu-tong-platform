
import React from 'react';
import type { Student, RegistrationStep } from '../types';
import AdmissionLetter from './AdmissionLetter';
import RegistrationStatus from './RegistrationStatus';
import Announcements from './Announcements';
import { RefreshIcon } from './Icons';

interface ResultsDisplayProps {
  student: Student;
  steps: RegistrationStep[];
  onStartFaceRecognition: () => void;
  onReset: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ student, steps, onStartFaceRecognition, onReset }) => {
  return (
    <div className="w-full animate-fade-in-up space-y-8">
      <AdmissionLetter student={student} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <RegistrationStatus steps={steps} onStartFaceRecognition={onStartFaceRecognition} />
        </div>
        <div className="md:col-span-2">
           <Announcements university={student.university} major={student.major} />
        </div>
      </div>
       <div className="text-center mt-8">
            <button
                onClick={onReset}
                className="inline-flex items-center px-6 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
            >
                <RefreshIcon className="h-5 w-5 mr-2" />
                返回重新查询
            </button>
       </div>
    </div>
  );
};

export default ResultsDisplay;
