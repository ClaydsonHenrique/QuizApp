import React from 'react';
import { GraduationCap, Sparkles } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white p-6 shadow-lg">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-white p-2 rounded-full">
            <GraduationCap size={32} className="text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Aventura do Conhecimento</h1>
            <p className="text-blue-100">Aprenda brincando com gamificação!</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Sparkles size={24} className="text-yellow-300" />
          <span className="text-lg font-semibold">Versão Kids</span>
        </div>
      </div>
    </header>
  );
};

export default Header;