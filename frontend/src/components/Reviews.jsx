import React, { useState } from 'react';
import { bookData } from '../data/mock';
import { Star, Quote } from 'lucide-react';

export const Reviews = () => {
  const [activeTab, setActiveTab] = useState('recensioni');

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating
            ? 'fill-brand-primary text-brand-primary'
            : 'text-border-medium'
        }`}
      />
    ));
  };

  const messaggiScreenshots = [
    '/messaggio1.jpg', '/messaggio2.jpg', '/messaggio3.jpg', '/messaggio4.jpg', '/messaggio5.jpg',
    '/messaggio6.jpg', '/messaggio7.jpg', '/messaggio8.jpg', '/messaggio9.jpg', '/messaggio10.jpg',
    '/messaggio11.jpg', '/messaggio12.jpg', '/messaggio13.jpg', '/messaggio14.jpg', '/messaggio15.jpg',
    '/messaggio16.jpg', '/messaggio17.jpg', '/messaggio18.jpg'
  ];

  return (
    <section id="recensioni" className="section-container bg-bg-page py-24">
      <div className="container mx-auto px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Quote className="w-8 h-8 text-brand-primary" />
              <h2 className="heading-1 text-brand-primary">Recensioni e Feedback dei Lettori</h2>
            </div>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-8"></div>
            <p className="body-medium text-text-secondary">
              Cosa dicono i lettori di "Cronache dal fronte invisibile"
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setActiveTab('recensioni')}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === 'recensioni'
                  ? 'bg-brand-primary text-text-inverse'
                  : 'bg-bg-card text-text-secondary border border-border-medium hover:border-brand-primary'
              }`}
            >
              Recensioni
            </button>
            <button
              onClick={() => setActiveTab('feedback')}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === 'feedback'
                  ? 'bg-brand-primary text-text-inverse'
                  : 'bg-bg-card text-text-secondary border border-border-medium hover:border-brand-primary'
              }`}
            >
              Feedback
            </button>
          </div>

          {/* Contenuto Recensioni */}
          {activeTab === 'recensioni' && (
            <div className="max-w-3xl mx-auto">
              {bookData.reviews.map((review) => (
                <div
                  key={review.id}
                  className="review-card bg-bg-card p-10 rounded-lg border-2 border-brand-primary mb-8"
                >
                  <div className="mb-4">
                    <span className="inline-block px-4 py-1 bg-brand-primary text-text-inverse text-sm font-semibold rounded-full">
                      Recensione Ufficiale
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-6">
                    {renderStars(review.rating)}
                  </div>
                  
                  <p className="body-medium text-text-secondary mb-8 leading-relaxed italic text-justify">
                    "{review.text}"
                  </p>
                  
                  <div className="flex items-center gap-3 pt-6 border-t border-border-medium">
                    <div className="w-14 h-14 rounded-full bg-secondary-olive flex items-center justify-center">
                      <span className="text-3xl">📖</span>
                    </div>
                    <div>
                      <p className="body-medium text-text-primary font-semibold">
                        {review.name}
                      </p>
                      <p className="body-small text-text-secondary">
                        Casa Editrice
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Classifica Amazon */}
              <div className="review-card bg-bg-card p-8 rounded-lg border-2 border-brand-primary mb-8">
                <div className="mb-4">
                  <span className="inline-block px-4 py-1 bg-brand-primary text-text-inverse text-sm font-semibold rounded-full">
                    Classifica Amazon
                  </span>
                </div>
                <h3 className="heading-5 text-brand-primary mb-4">Novità letterarie più interessanti</h3>
                <img 
                  src="/amazon-classifica.jpg" 
                  alt="Classifica Amazon - Novità letterarie più interessanti"
                  className="w-full h-auto rounded-lg border border-border-medium cursor-pointer hover:border-brand-primary transition-all"
                  onClick={() => window.open('/amazon-classifica.jpg', '_blank')}
                />
              </div>

              {/* Video TeleBari */}
              <div className="review-card bg-bg-card p-8 rounded-lg border-2 border-brand-primary">
                <div className="mb-4">
                  <span className="inline-block px-4 py-1 bg-brand-primary text-text-inverse text-sm font-semibold rounded-full">
                    Video TeleBari
                  </span>
                </div>
                <h3 className="heading-5 text-brand-primary mb-4">Servizio giornalistico sul libro</h3>
                <video 
                  controls
                  className="w-full h-auto rounded-lg"
                >
                  <source src="/telebari-video.mp4" type="video/mp4" />
                  Il tuo browser non supporta la riproduzione video.
                </video>
              </div>
            </div>
          )}

          {/* Contenuto Messaggi */}
          {activeTab === 'messaggi' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {messaggiScreenshots.map((screenshot, index) => (
                <div
                  key={index}
                  className="review-card bg-bg-card p-4 rounded-lg border border-border-medium hover:border-brand-primary transition-all duration-300 cursor-pointer"
                  onClick={() => window.open(screenshot, '_blank')}
                >
                  <img 
                    src={screenshot} 
                    alt={`Messaggio lettore ${index + 1}`}
                    className="w-full h-auto rounded-lg"
                  />
                  <p className="caption text-text-secondary mt-3 text-center">
                    Messaggio {index + 1}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
