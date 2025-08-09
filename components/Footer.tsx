
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white mt-8 py-4 border-t">
      <div className="container mx-auto px-4 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} 学录通智慧教育平台. All Rights Reserved.</p>
        <p className="mt-1">技术支持：未来科技（深圳）有限公司</p>
      </div>
    </footer>
  );
};
