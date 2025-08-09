
import React, { useState, useCallback } from 'react';
import type { Student, ViewState, RegistrationStep } from './types';
import { initialRegistrationSteps } from './constants';
import InquiryForm from './components/InquiryForm';
import LoadingScreen from './components/LoadingScreen';
import ResultsDisplay from './components/ResultsDisplay';
import FaceRecognitionModal from './components/FaceRecognitionModal';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

function App() {
  const [view, setView] = useState<ViewState>('form');
  const [studentData, setStudentData] = useState<Student | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [registrationSteps, setRegistrationSteps] = useState<RegistrationStep[]>(initialRegistrationSteps);

  const handleQuery = useCallback((name: string, id: string) => {
    setView('loading');
    // Simulate API call to school's server
    setTimeout(() => {
      const mockStudent: Student = {
        name: name,
        id: id,
        university: '中华数字技术大学',
        major: '人工智能与大数据',
        admissionId: `AD${new Date().getFullYear()}${(Math.floor(Math.random() * 900000) + 100000)}`,
        issueDate: new Date().toLocaleDateString('zh-CN'),
      };
      setStudentData(mockStudent);
      setRegistrationSteps(initialRegistrationSteps);
      setView('results');
    }, 2500);
  }, []);

  const handleStartFaceRecognition = () => {
    setShowModal(true);
  };

  const handleFaceRecognitionComplete = () => {
    setShowModal(false);
    setRegistrationSteps(prevSteps => 
      prevSteps.map(step => 
        step.id === 2 ? { ...step, status: 'completed' } : step
      )
    );
     setTimeout(() => {
        setRegistrationSteps(prevSteps => 
            prevSteps.map(step => 
                step.id === 3 ? { ...step, status: 'completed' } : step
            )
        );
     }, 1000);
  };
  
  const handleReset = () => {
    setView('form');
    setStudentData(null);
    setRegistrationSteps(initialRegistrationSteps);
  }

  const renderContent = () => {
    switch (view) {
      case 'loading':
        return <LoadingScreen />;
      case 'results':
        if (studentData) {
          return <ResultsDisplay 
                    student={studentData} 
                    steps={registrationSteps}
                    onStartFaceRecognition={handleStartFaceRecognition}
                    onReset={handleReset}
                 />;
        }
        return null;
      case 'form':
      default:
        return <InquiryForm onQuery={handleQuery} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />
      <main className="flex-grow container mx-auto p-4 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          {renderContent()}
        </div>
      </main>
      <Footer />
      {showModal && <FaceRecognitionModal onComplete={handleFaceRecognitionComplete} />}
    </div>
  );
}

export default App;
