// components/ui/VoiceSearch.jsx
import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Search } from 'lucide-react';
import { geoAeoConfig } from '../../config/geo-aeo';

export const VoiceSearch = ({ onResult, className = '' }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window)) {
      console.warn('Voice search not supported in this browser');
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map(result => result[0].transcript)
        .join('');
      
      setTranscript(transcript);
      
      // Process voice query
      if (event.results[0].isFinal) {
        processVoiceQuery(transcript);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    if (isListening) {
      recognition.start();
    }

    return () => {
      recognition.stop();
    };
  }, [isListening]);

  const processVoiceQuery = (query) => {
    const config = geoAeoConfig;
    const voiceQueries = config.aeo.voiceSearch.naturalLanguageQueries;
    
    // Check if query matches any known patterns
    const matchedQuery = Object.keys(voiceQueries).find(q => 
      query.toLowerCase().includes(q.toLowerCase()) || 
      q.toLowerCase().includes(query.toLowerCase())
    );

    if (matchedQuery) {
      const data = voiceQueries[matchedQuery];
      setResults([{
        question: matchedQuery,
        answer: data.answer,
        steps: data.steps || [],
      }]);
      if (onResult) onResult({ question: matchedQuery, answer: data.answer });
    } else {
      // Fallback to search
      setResults([{
        question: query,
        answer: 'I\'ll help you find information about your Kenya eTA application.',
      }]);
    }
  };

  return (
    <div className={className}>
      <button
        onClick={() => setIsListening(!isListening)}
        className={`
          relative p-4 rounded-full transition-all duration-300
          ${isListening 
            ? 'bg-red-500/20 border-red-500/50 animate-pulse' 
            : 'bg-gold-500/20 border-gold-500/50 hover:bg-gold-500/30'
          }
          border-2 backdrop-blur-lg
        `}
        aria-label="Voice search"
      >
        {isListening ? (
          <MicOff className="w-6 h-6 text-red-400" />
        ) : (
          <Mic className="w-6 h-6 text-gold-400" />
        )}
        
        {/* Voice wave animation */}
        {isListening && (
          <span className="absolute inset-0 animate-ping rounded-full bg-red-500/20" />
        )}
      </button>

      {transcript && (
        <div className="mt-4 text-text-secondary text-sm">
          <p className="flex items-center gap-2">
            <Search className="w-4 h-4" />
            <span>"{transcript}"</span>
          </p>
        </div>
      )}

      {results.length > 0 && (
        <div className="mt-6 space-y-4">
          {results.map((result, index) => (
            <div key={index} className="glass p-4 rounded-lg">
              <h4 className="text-white font-medium mb-2">{result.question}</h4>
              <p className="text-text-secondary">{result.answer}</p>
              {result.steps && (
                <ol className="mt-2 space-y-1 text-sm text-text-secondary list-decimal list-inside">
                  {result.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};