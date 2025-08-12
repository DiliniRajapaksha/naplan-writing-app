import React, { useState, useEffect, useCallback } from 'react';
import { Clock, FileText } from 'lucide-react';

function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(40 * 60); // 40 minutes in seconds
  const [text, setText] = useState('');
  const [isTimeUp, setIsTimeUp] = useState(false);

  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!isTimeUp) {
      setText(e.target.value);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isStarted && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsTimeUp(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isStarted, timeLeft]);

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h1 className="text-2xl font-semibold text-slate-800 mb-4">
              NAPLAN Writing Practice
            </h1>
            <p className="text-slate-600 leading-relaxed">
              You will have 40 minutes to write your essay. No spell or grammar check will be available.
            </p>
          </div>
          <button
            onClick={handleStart}
            className="bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 px-8 rounded-xl transition-colors duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
          >
            Start Writing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto p-4">
        {/* Timer Section */}
        <div className="text-center mb-6 pt-6">
          <div className="inline-flex items-center bg-white rounded-xl shadow-sm px-6 py-3">
            <Clock className="w-5 h-5 text-slate-600 mr-3" />
            <span 
              className={`text-2xl font-mono font-semibold ${
                timeLeft <= 300 ? 'text-red-600' : 'text-slate-800'
              }`}
            >
              {formatTime(timeLeft)}
            </span>
          </div>
          {isTimeUp && (
            <div className="mt-4">
              <p className="text-red-600 font-medium">Time's up! Your essay is now read-only.</p>
            </div>
          )}
        </div>

        {/* Writing Area */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <textarea
            value={text}
            onChange={handleTextChange}
            readOnly={isTimeUp}
            placeholder={isTimeUp ? "" : "Begin writing your essay here..."}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            className={`w-full h-96 md:h-[500px] lg:h-[600px] p-6 md:p-8 text-slate-800 text-base md:text-lg leading-relaxed resize-none border-none outline-none font-serif ${
              isTimeUp ? 'bg-gray-50 cursor-default' : 'bg-white focus:bg-gray-50'
            } transition-colors duration-200`}
            style={{
              fontFamily: 'Georgia, "Times New Roman", Times, serif',
              lineHeight: '1.7'
            }}
          />
        </div>

        {/* Word Count */}
        <div className="mt-4 text-center">
          <span className="text-sm text-slate-500">
            Words: {text.trim().split(/\s+/).filter(word => word.length > 0).length}
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;