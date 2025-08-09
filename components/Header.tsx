
import React from 'react';
import { UniversityIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <UniversityIcon className="h-8 w-8 text-blue-600 mr-3" />
        <h1 className="text-xl font-bold text-gray-800">
          学录通 - 全国统一录取通知书查询与智慧报到平台
        </h1>
      </div>
    </header>
  );
};
