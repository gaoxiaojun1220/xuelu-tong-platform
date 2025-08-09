
import React, { useState } from 'react';
import { UserIcon, IdCardIcon, SearchIcon } from './Icons';

interface InquiryFormProps {
  onQuery: (name: string, id: string) => void;
}

const InquiryForm: React.FC<InquiryFormProps> = ({ onQuery }) => {
  const [name, setName] = useState('');
  const [id, setId] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !id.trim()) {
      setError('姓名和身份证号不能为空。');
      return;
    }
    setError('');
    onQuery(name, id);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg mx-auto animate-fade-in-up">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">录取通知书查询</h2>
        <p className="text-gray-500 mt-2">请输入您的个人信息进行查询</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            学生姓名
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <UserIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="请输入您的姓名"
            />
          </div>
        </div>
        <div>
          <label htmlFor="id" className="block text-sm font-medium text-gray-700 mb-1">
            身份证号
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <IdCardIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              id="id"
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="请输入您的身份证号"
            />
          </div>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div>
          <button
            type="submit"
            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
          >
            <SearchIcon className="h-5 w-5 mr-2" />
            立即查询
          </button>
        </div>
      </form>
      <div className="mt-6 text-center text-xs text-gray-400">
        <p>信息安全声明：本平台仅调用学校接口，不存储任何个人敏感信息。</p>
      </div>
    </div>
  );
};

export default InquiryForm;
