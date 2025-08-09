
import React from 'react';
import { SpinnerIcon } from './Icons';

const LoadingScreen: React.FC = () => {
  return (
    <div className="text-center p-8 w-full flex flex-col items-center animate-fade-in">
        <div className="flex flex-col items-center justify-center bg-white p-10 rounded-xl shadow-lg">
            <SpinnerIcon className="h-12 w-12 text-blue-600" />
            <p className="mt-4 text-lg font-semibold text-gray-700">正在查询，请稍候...</p>
            <p className="text-gray-500">正在与院校服务器安全连接，获取您的录取信息。</p>
        </div>
        <div className="mt-8 w-full max-w-2xl bg-gray-200 h-24 rounded-lg flex items-center justify-center text-gray-500 animate-pulse">
            <p>广告位 (Ad Placeholder)</p>
        </div>
    </div>
  );
};

export default LoadingScreen;
