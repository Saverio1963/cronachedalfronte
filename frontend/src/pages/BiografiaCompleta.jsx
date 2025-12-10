import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User } from 'lucide-react';

export const BiografiaCompleta = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg-page">
      {/* Header con pulsante indietro */}
      <header className="sticky top-0 z-50 bg-bg-page/95 backdrop-blur-sm border-b border-border-medium py-4">
        <div className="container mx-auto px-8">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-brand-primary hover:text-brand-hover transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="body-medium font-semibold">Torna al sito</span>
          </button>
        </div>
      </header>

      {/* Contenuto biografia */}
      <main className="container mx-auto px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-6">
              <User className="w-10 h-10 text-brand-primary" />
              <h1 className="heading-1 text-brand-primary">Biografia Completa</h1>
            </div>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-8"></div>
            <h2 className="heading-4 text-text-primary mb-4">Saverio Santoniccolo</h2>
            <p className="body-medium text-text-secondary">
              Luogotenente Carica Speciale dei Carabinieri
            </p>
          </div>

          {/* Contenuto biografia - PLACEHOLDER */}
          <div className="bg-bg-card p-10 rounded-lg border border-border-medium">
            <div className="space-y-6">
              <p className="body-medium text-text-secondary leading-relaxed text-justify">
                {/* INSERIRE QUI IL TESTO DELLA BIOGRAFIA COMPLETA */}
                Questa è una pagina placeholder per la biografia completa di Saverio Santoniccolo.
              </p>
              
              <p className="body-medium text-text-secondary leading-relaxed text-justify">
                Il testo della biografia verrà inserito qui.
              </p>

              <div className="pt-8 border-t border-border-medium">
                <p className="caption text-text-secondary text-center">
                  Per aggiungere il contenuto della biografia, modifica il file:<br/>
                  <code className="text-brand-primary">/app/frontend/src/pages/BiografiaCompleta.jsx</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
