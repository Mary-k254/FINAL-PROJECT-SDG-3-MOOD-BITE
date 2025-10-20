import React, { useState } from 'react';
import { Page } from '../types';
import { ChevronLeftIcon } from './icons';

interface MoodJournalPageProps {
  setPage: (page: Page) => void;
}

type SaveStatus = 'idle' | 'saving' | 'saved';

const MoodJournalPage: React.FC<MoodJournalPageProps> = ({ setPage }) => {
  const [mood, setMood] = useState(7);
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState('');
  const [journal, setJournal] = useState('');
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const newTag = currentTag.trim();
      if (newTag && !tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setCurrentTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSave = () => {
    setSaveStatus('saving');
    console.log({ mood, tags, journal });
    // Fake API call
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => {
        setPage(Page.Dashboard);
      }, 1000);
    }, 1500);
  };
  
  const moodEmojis = ['😩', '😠', '😔', '😟', '😐', '🙂', '😊', '😄', '😁', '🤩'];

  const getButtonContent = () => {
    switch (saveStatus) {
      case 'saving':
        return (
          <div className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Saving...
          </div>
        );
      case 'saved':
        return 'Saved ✓';
      default:
        return 'Save Entry';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 animate-fade-in">
       <button onClick={() => setPage(Page.Dashboard)} className="flex items-center text-sm text-indigo-600 dark:text-indigo-400 font-semibold mb-4 transition-transform hover:-translate-x-1">
            <ChevronLeftIcon className="w-5 h-5 mr-1" />
            Back to Dashboard
        </button>

      <h2 className="text-xl font-bold mb-4">Log Mood & Journal</h2>

      <div className="mb-6">
        <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">How are you feeling?</label>
        <div className="flex items-center">
            <span className="text-4xl mr-4 transition-transform duration-300 ease-in-out transform hover:scale-125">{moodEmojis[mood-1]}</span>
            <input
                type="range"
                min="1"
                max="10"
                value={mood}
                onChange={(e) => setMood(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="tags" className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Tags (optional)</label>
        <div className="flex flex-wrap items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-2">
            {tags.map(tag => (
                <div key={tag} className="flex items-center bg-indigo-100 dark:bg-indigo-800 text-indigo-800 dark:text-indigo-200 text-sm font-medium mr-2 mb-2 px-2.5 py-1 rounded-full animate-fade-in">
                    {tag}
                    <button onClick={() => removeTag(tag)} className="ml-2 text-indigo-500 hover:text-indigo-700 dark:hover:text-indigo-300">
                        &times;
                    </button>
                </div>
            ))}
            <input
                id="tags"
                type="text"
                value={currentTag}
                onChange={(e) => setCurrentTag(e.target.value)}
                onKeyDown={handleTagKeyDown}
                placeholder="Add a tag..."
                className="bg-transparent flex-grow outline-none text-sm p-1 mb-2"
            />
        </div>
      </div>
      
      <div className="mb-6">
        <label htmlFor="journal" className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Journal Entry (max 280 chars)</label>
        <textarea
            id="journal"
            rows={5}
            maxLength={280}
            value={journal}
            onChange={(e) => setJournal(e.target.value)}
            className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            placeholder="What's on your mind?"
        ></textarea>
        <p className="text-right text-xs text-gray-500 dark:text-gray-400 mt-1">{journal.length}/280</p>
      </div>

      <button
        onClick={handleSave}
        disabled={saveStatus !== 'idle'}
        className={`w-full text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg transform hover:-translate-y-0.5
          ${saveStatus === 'saved' ? 'bg-green-500' : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700'}
          ${saveStatus !== 'idle' ? 'cursor-not-allowed' : ''}
        `}>
        {getButtonContent()}
      </button>
    </div>
  );
};

export default MoodJournalPage;