// src/pages/Home/components/TestimonialCard.jsx
import React from 'react';
import { Star, Quote, CheckCircle, MapPin } from 'lucide-react';

const TestimonialCard = ({ name, location, avatar, rating, text, date, verified }) => {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-amber-300 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 hover:-translate-y-1 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-amber-50 rounded-full blur-2xl" />
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-orange-50 rounded-full blur-2xl" />
      
      {/* Quote Icon */}
      <Quote className="w-8 h-8 text-amber-200 absolute top-4 right-4" />

      {/* Header */}
      <div className="flex items-center gap-4 mb-4 relative">
        <div className="relative">
          <img
            src={avatar}
            alt={name}
            className="w-12 h-12 rounded-full object-cover border-2 border-amber-200"
          />
          {verified && (
            <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full p-0.5">
              <CheckCircle className="w-4 h-4 text-white" />
            </div>
          )}
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900">{name}</h4>
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-amber-500" />
            <p className="text-sm text-gray-600">{location}</p>
          </div>
        </div>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            className={`w-4 h-4 ${
              index < rating 
                ? 'fill-amber-400 text-amber-400' 
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="text-xs text-gray-400 ml-2">{date}</span>
      </div>

      {/* Text */}
      <p className="text-gray-700 text-sm leading-relaxed relative">
        "{text}"
      </p>

      {/* Verified Badge - Bottom */}
      {verified && (
        <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-amber-50 border border-amber-200 rounded-full px-2 py-0.5">
          <CheckCircle className="w-3 h-3 text-amber-500" />
          <span className="text-[10px] text-amber-600 font-medium">Verified</span>
        </div>
      )}
    </div>
  );
};

export default TestimonialCard;