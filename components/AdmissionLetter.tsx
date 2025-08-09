
import React from 'react';
import type { Student } from '../types';
import { QRCodeIcon, StampIcon } from './Icons';

interface AdmissionLetterProps {
  student: Student;
}

const AdmissionLetter: React.FC<AdmissionLetterProps> = ({ student }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg relative overflow-hidden border border-gray-200">
        <div className="absolute top-0 right-0 h-32 w-32 bg-blue-50 opacity-50 rounded-bl-full"></div>
        <div className="absolute bottom-0 left-0 h-32 w-32 bg-red-50 opacity-50 rounded-tr-full"></div>
        
        <div className="relative z-10">
            <div className="text-center border-b-2 border-dashed pb-4 mb-6">
                <h2 className="text-3xl font-bold text-red-700 tracking-wider" style={{ fontFamily: "'KaiTi', 'STKaiti', serif" }}>
                录取通知书
                </h2>
                <p className="text-lg text-gray-700">ADMISSION NOTICE</p>
            </div>

            <div className="text-lg text-gray-800 space-y-4 leading-relaxed">
                <p>
                <span className="font-semibold">{student.name}</span> 同学:
                </p>
                <p className="indent-8">
                经审核，你已被我校 <span className="font-semibold border-b border-dotted border-gray-800">{student.major}</span> 专业录取，请持本通知书按规定时间来我校报到。
                </p>
            </div>

            <div className="mt-8 flex justify-between items-end">
                <div className="text-sm text-gray-600">
                    <p>通知书编号: {student.admissionId}</p>
                    <p>签发日期: {student.issueDate}</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="relative w-40 text-center">
                        <p className="text-xl font-bold text-red-700 mb-2" style={{ fontFamily: "'KaiTi', 'STKaiti', serif" }}>
                        {student.university}
                        </p>
                        <StampIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-28 w-28 text-red-500 opacity-80" />
                    </div>
                </div>
            </div>

            <div className="absolute top-8 right-8 flex flex-col items-center space-y-1 p-2 bg-white rounded-md border">
              <QRCodeIcon className="h-20 w-20 text-gray-800" />
              <p className="text-xs text-gray-600">扫码办理智慧报到</p>
            </div>
        </div>
    </div>
  );
};

export default AdmissionLetter;
