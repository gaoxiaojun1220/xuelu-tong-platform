
import React, { useState, useEffect } from 'react';
import type { Announcement } from '../types';
import { fetchAnnouncements } from '../services/geminiService';
import { MegaphoneIcon } from './Icons';

interface AnnouncementsProps {
    university: string;
    major: string;
}

const Announcements: React.FC<AnnouncementsProps> = ({ university, major }) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAnnouncements = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchAnnouncements(university, major);
        setAnnouncements(data);
      } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError("An unknown error occurred.");
        }
      } finally {
        setIsLoading(false);
      }
    };
    
    loadAnnouncements();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [university, major]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg h-full">
      <div className="flex items-center mb-4">
        <MegaphoneIcon className="h-6 w-6 text-blue-600 mr-3" />
        <h3 className="text-xl font-bold text-gray-800">学校通知</h3>
      </div>
      {isLoading ? (
        <div className="space-y-4 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <ul className="space-y-4">
          {announcements.map((ann, index) => (
            <li key={index} className="border-l-4 border-blue-500 pl-4 py-1">
              <h4 className="font-semibold text-gray-800">{ann.title}</h4>
              <p className="text-gray-600 text-sm">{ann.content}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Announcements;
