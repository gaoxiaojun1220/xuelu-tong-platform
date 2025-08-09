
import React from 'react';
import type { RegistrationStep } from '../types';
import { CheckCircleIcon, LockIcon, FaceSmileIcon, FingerPrintIcon } from './Icons';

interface RegistrationStatusProps {
  steps: RegistrationStep[];
  onStartFaceRecognition: () => void;
}

const getStepIcon = (status: RegistrationStep['status'], stepId: number) => {
    switch (status) {
        case 'completed':
            return <CheckCircleIcon className="h-6 w-6 text-green-500" />;
        case 'pending':
            if (stepId === 2) return <FingerPrintIcon className="h-6 w-6 text-gray-400" />;
            return <LockIcon className="h-6 w-6 text-gray-400" />;
        default:
            return <LockIcon className="h-6 w-6 text-gray-400" />;
    }
}

const RegistrationStatus: React.FC<RegistrationStatusProps> = ({ steps, onStartFaceRecognition }) => {
    const isFaceRecognitionPending = steps.find(step => step.id === 2)?.status === 'pending';

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg h-full">
        <h3 className="text-xl font-bold text-gray-800 mb-4">智慧报到流程</h3>
        <ul className="space-y-4">
            {steps.map((step, index) => (
            <li key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center h-10 w-10 rounded-full ${step.status === 'completed' ? 'bg-green-100' : 'bg-gray-100'}`}>
                    {getStepIcon(step.status, step.id)}
                </div>
                <span className={`ml-4 text-md font-medium ${step.status === 'completed' ? 'text-gray-700' : 'text-gray-500'}`}>{step.name}</span>
            </li>
            ))}
        </ul>
        
        {isFaceRecognitionPending && (
            <button
            onClick={onStartFaceRecognition}
            className="w-full mt-6 flex justify-center items-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
            >
            <FaceSmileIcon className="h-5 w-5 mr-2" />
            开始人脸识别报到
            </button>
        )}
        </div>
    );
};

export default RegistrationStatus;
