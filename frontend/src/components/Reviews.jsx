import React from 'react';
import { bookData } from '../data/mock';
import { Star, Quote } from 'lucide-react';

export const Reviews = () => {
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

  return (
    <section id="recensioni" className="section-container bg-bg-page py-24">
      <div className="container mx-auto px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Quote className="w-8 h-8 text-brand-primary" />
              <h2 className="heading-1 text-brand-primary">Recensioni</h2>
            </div>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-8"></div>
            <p className="body-medium text-text-secondary">
              Cosa dicono i lettori di "Cronache dal fronte invisibile"
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {bookData.reviews.map((review) => (
              <div
                key={review.id}
                className={`review-card bg-bg-card p-8 rounded-lg border ${
                  review.official 
                    ? 'border-brand-primary border-2 md:col-span-1' 
                    : 'border-border-medium'
                } hover:border-brand-primary transition-all duration-300 ${
                  review.official ? '' : 'transform hover:scale-105'
                }`}
              >
                {review.official && (
                  <div className="mb-4">
                    <span className="inline-block px-4 py-1 bg-brand-primary text-text-inverse text-sm font-semibold rounded-full">
                      Recensione Ufficiale
                    </span>
                  </div>
                )}
                
                <div className="flex items-center gap-2 mb-4">
                  {renderStars(review.rating)}
                </div>
                
                <p className={`text-text-secondary mb-6 leading-relaxed italic ${
                  review.official ? 'body-medium' : 'body-medium'
                }`}>
                  "{review.text}"
                </p>
                
                <div className="flex items-center gap-3 pt-4 border-t border-border-medium">
                  <div className="w-12 h-12 rounded-full bg-secondary-olive flex items-center justify-center">
                    <span className="heading-5 text-brand-primary">
                      {review.official ? '📖' : review.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="body-small text-text-primary font-semibold">
                      {review.name}
                    </p>
                    <p className="caption text-text-secondary">
                      {review.official ? 'Casa Editrice' : 'Lettore verificato'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            {bookData.reviews.filter(r => !r.official).slice(1).map((review) => (
              <div
                key={review.id}
                className="review-card bg-bg-card p-8 rounded-lg border border-border-medium hover:border-brand-primary transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center gap-2 mb-4">
                  {renderStars(review.rating)}
                </div>
                
                <p className="body-medium text-text-secondary mb-6 leading-relaxed italic">
                  "{review.text}"
                </p>
                
                <div className="flex items-center gap-3 pt-4 border-t border-border-medium">
                  <div className="w-12 h-12 rounded-full bg-secondary-olive flex items-center justify-center">
                    <span className="heading-5 text-brand-primary">
                      {review.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="body-small text-text-primary font-semibold">
                      {review.name}
                    </p>
                    <p className="caption text-text-secondary">
                      Lettore verificato
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
