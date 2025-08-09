
import React, { useState, useEffect } from 'react';
import { CameraIcon, CheckCircleIcon, SpinnerIcon } from './Icons';

interface FaceRecognitionModalProps {
  onComplete: () => void;
}

type ScanStatus = 'scanning' | 'verifying' | 'complete';

const FaceRecognitionModal: React.FC<FaceRecognitionModalProps> = ({ onComplete }) => {
  const [status, setStatus] = useState<ScanStatus>('scanning');

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setStatus('verifying');
    }, 2500);

    const timer2 = setTimeout(() => {
      setStatus('complete');
    }, 4000);

    const timer3 = setTimeout(() => {
        onComplete();
    }, 5000);


    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getStatusContent = () => {
    switch (status) {
      case 'scanning':
        return {
          icon: <CameraIcon className="h-24 w-24 text-blue-500" />,
          message: '正在扫描，请正对屏幕',
        };
      case 'verifying':
        return {
          icon: <SpinnerIcon className="h-24 w-24 text-blue-500" />,
          message: '正在验证身份信息...',
        };
      case 'complete':
        return {
          icon: <CheckCircleIcon className="h-24 w-24 text-green-500" />,
          message: '识别成功，报到完成！',
        };
    }
  };

  const { icon, message } = getStatusContent();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center flex flex-col items-center">
        <div className="relative w-48 h-48 mb-6 bg-gray-200 rounded-full overflow-hidden flex items-center justify-center">
          {/* Placeholder for camera feed */}
          <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: 'url(https://picsum.photos/200)', filter: 'blur(2px)'}}></div>
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
          <div className="relative z-10">{icon}</div>
           {status === 'scanning' && <div className="absolute border-4 border-blue-400 border-dashed rounded-full animate-spin-slow h-52 w-52"></div>}
        </div>
        <p className="text-xl font-semibold text-gray-800">{message}</p>
        <p className="text-sm text-gray-500 mt-2">系统将自动完成后续步骤</p>
      </div>
    </div>
  );
};

export default FaceRecognitionModal;
