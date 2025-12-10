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

          {/* Contenuto biografia completa */}
          <div className="bg-bg-card p-10 rounded-lg border border-border-medium">
            <div className="space-y-6">
              <p className="body-medium text-text-secondary leading-relaxed text-justify">
                Saverio Santoniccolo è un luogotenente carica speciale dell'Arma dei Carabinieri, oggi in congedo, noto come uno dei principali investigatori dell'area Barletta–Andria–Trani.
              </p>

              <div className="pt-6">
                <h3 className="heading-5 text-brand-primary mb-4">Punti essenziali sulla sua figura:</h3>
                <ul className="space-y-2 body-small text-text-secondary ml-6 list-disc">
                  <li>È andriese di nascita e barlettano d'adozione.</li>
                  <li>Si è arruolato nell'Arma nel 1982 e ha svolto 41 anni di servizio.</li>
                  <li>È stato Comandante della Sezione Operativa della Compagnia Carabinieri di Barletta fino al 12 maggio 2023, quando è andato in pensione per raggiunti limiti di età.</li>
                  <li>Ha guidato o contribuito a numerose indagini complesse contro criminalità organizzata, rapinatori e latitanti nel Nord Barese.</li>
                  <li>Ha condotto le indagini su "Sistema Trani", che nel 2019 portarono agli arresti e alle pesanti condanne in primo grado degli ex magistrati Michele Nardi e Antonio Savasta e di un sovrintendente di polizia.</li>
                </ul>
              </div>

              <div className="pt-6 border-t border-border-medium">
                <h3 className="heading-4 text-brand-primary mb-4">Anni '80–'90: primi anni e grandi indagini</h3>
                <p className="body-medium text-text-secondary leading-relaxed mb-4">
                  Arruolato nell'Arma nel 1982, inizia a operare nel Nord Barese in anni segnati da estorsioni e regolamenti di conti mafiosi.
                </p>
                <p className="body-medium text-text-secondary leading-relaxed">
                  <strong className="text-brand-primary">Ottobre 1996 – Cattura dei quattro latitanti della "banda di Pescara":</strong> partecipa all'arresto, in un appartamento alla Fiumara (foce dell'Ofanto), di quattro latitanti che un mese prima, il 16 settembre 1996, avevano ucciso a Pescara il maresciallo dei Carabinieri Marino Di Resta durante una rapina a un rappresentante di gioielli.
                </p>
              </div>

              <div className="pt-6 border-t border-border-medium">
                <h3 className="heading-4 text-brand-primary mb-4">2001 – Operazione "Fieramosca"</h3>
                <p className="body-medium text-text-secondary leading-relaxed">
                  Tra i protagonisti dell'operazione "Fieramosca", che assesta un duro colpo al clan Cannito–Lattanzio nel Nord Barese, in un contesto di estorsioni a tappeto e violenze mafiose.
                </p>
              </div>

              <div className="pt-6 border-t border-border-medium">
                <h3 className="heading-4 text-brand-primary mb-4">Primi anni 2000 – Grandi rapine e sequestri</h3>
                <p className="body-medium text-text-secondary leading-relaxed mb-4">
                  <strong className="text-brand-primary">2005 – Operazioni "Download" e "Commando":</strong>
                </p>
                <p className="body-medium text-text-secondary leading-relaxed">
                  "Commando" porta allo smantellamento di un'organizzazione mafiosa composta da frange criminali calabresi, canosine, cerignolane e foggiane, specializzata in rapine a furgoni portavalori.
                </p>
              </div>

              <div className="pt-6 border-t border-border-medium">
                <h3 className="heading-4 text-brand-primary mb-4">Caso Graziella Mansi</h3>
                <p className="body-medium text-text-secondary leading-relaxed">
                  Partecipa alle indagini sul caso della piccola Graziella Mansi, bambina trovata brutalmente uccisa; lui stesso ricorda il ritrovamento del corpo come uno degli episodi più traumatici della propria carriera.
                </p>
              </div>

              <div className="pt-6 border-t border-border-medium">
                <h3 className="heading-4 text-brand-primary mb-4">Anni 2010 – Furti di carburante, armi, droga</h3>
                <p className="body-medium text-text-secondary leading-relaxed mb-4">
                  <strong className="text-brand-primary">2013 – Operazione "Predator":</strong> 11 arresti ad Andria per furti di grandi quantitativi di gasolio in depositi del Nord Italia, rivenduto poi nel territorio tramite ricettatori locali.
                </p>
                <p className="body-medium text-text-secondary leading-relaxed">
                  In un'altra operazione, lui e i suoi uomini individuano a Roma, in via Casilina, un gruppo criminale con annesso deposito di armi.
                </p>
              </div>

              <div className="pt-6 border-t border-border-medium">
                <h3 className="heading-4 text-brand-primary mb-4">2015–2019 – Processo "Sistema Trani"</h3>
                <p className="body-medium text-text-secondary leading-relaxed mb-4">
                  Dal 2015 coordina, con la Sezione Operativa di Barletta, le indagini che daranno origine al procedimento noto come "Sistema Trani".
                </p>
                <p className="body-medium text-text-secondary leading-relaxed mb-4">
                  Attraverso attentati dinamitardi a un imprenditore foggiano e successive intercettazioni, emergono le figure dell'imprenditore Flavio D'Introno e dei magistrati Michele Nardi e Antonio Savasta e Luigi Scimé al centro di un presunto sistema di corruzione e pilotaggio di procedimenti giudiziari.
                </p>
                <p className="body-medium text-text-secondary leading-relaxed">
                  Nel gennaio 2019 queste indagini portano agli arresti e alle successive pesanti condanne di primo grado di Nardi, Savasta, Scimé e del sovrintendente di polizia Vincenzo Di Chiaro.
                </p>
              </div>

              <div className="pt-6 border-t border-border-medium">
                <h3 className="heading-4 text-brand-primary mb-4">2017–2018 – Strage di San Marco in Lamis</h3>
                <p className="body-medium text-text-secondary leading-relaxed mb-4">
                  <strong className="text-brand-primary">2018 – Strage di San Marco in Lamis (FG):</strong> i Carabinieri di Barletta, con Santoniccolo, identificano come organizzatore il boss di Manfredonia Saverio Tucci, seguendo il filo di un furto d'auto avvenuto a Trani per procurarsi il veicolo usato per la strage.
                </p>
                <p className="body-medium text-text-secondary leading-relaxed">
                  Sullo sfondo, le indagini documentano l'asse Gargano–Barletta per lo spaccio di stupefacenti; Tucci verrà poi ucciso ad Amsterdam dal narcotrafficante Carlo Magno, successivamente collaboratore di giustizia.
                </p>
              </div>

              <div className="pt-6 border-t border-border-medium">
                <h3 className="heading-4 text-brand-primary mb-4">2019 – Operazione "Nabucodonosor"</h3>
                <p className="body-medium text-text-secondary leading-relaxed mb-4">
                  <strong className="text-brand-primary">Operazione "Nabucodonosor" (2019):</strong> 25 arresti tra capi e gregari di tre organizzazioni criminali eredi del clan Cannito–Lattanzio, attive nel traffico e spaccio di droga sulla piazza di Barletta.
                </p>
                <p className="body-medium text-text-secondary leading-relaxed">
                  Sempre nel 2019 viene eseguito l'arresto di 25 persone di Andria e Cerignola, accusate di associazione per delinquere finalizzata a furti d'auto, rapine e riciclaggio.
                </p>
              </div>

              <div className="pt-6 border-t border-border-medium">
                <h3 className="heading-4 text-brand-primary mb-4">Riconoscimenti e fine carriera</h3>
                <ul className="space-y-2 body-medium text-text-secondary ml-6 list-disc">
                  <li>Dal 2019 è formalmente Comandante della Sezione Operativa della Compagnia Carabinieri di Barletta.</li>
                  <li>Nel corso della carriera gli vengono riconosciuti 15 encomi per meritoria attività investigativa da parte di varie autorità giudiziarie e numerosi premi civili.</li>
                  <li>È insignito dell'Onorificenza di Cavaliere al Merito della Repubblica Italiana dal Presidente della Repubblica Sergio Mattarella.</li>
                  <li>Va in congedo per limiti di età dopo circa 40 anni di servizio, lasciando l'Arma come luogotenente "carica speciale" e considerato uno degli investigatori simbolo del territorio Barletta–Andria–Trani.</li>
                </ul>
              </div>

              <div className="pt-8 mt-8 border-t-2 border-brand-primary">
                <h3 className="heading-5 text-brand-primary mb-4">Fonti:</h3>
                <ul className="space-y-2 body-small text-text-secondary">
                  <li><a href="https://www.lagazzettadelmezzogiorno.it/news/bat/1231301/giustizia-svendita-a-trani-parla-il-carabiniere-da-cui-partirono-le-indagini.html" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">La Gazzetta del Mezzogiorno - Giustizia svendita a Trani</a></li>
                  <li><a href="https://www.lagazzettadelmezzogiorno.it/news/bat/1400232/barletta-storia-di-un-investigatore-davvero-speciale.html" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">La Gazzetta del Mezzogiorno - Storia di un investigatore</a></li>
                  <li><a href="https://ilquartopotere.it/sistema-trani/giustizia-svenduta-ascoltato-saverio-santoniccolo-il-carabiniere-che-ha-condotto-le-indagini-su-sistema-trani/" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">Il Quarto Potere - Sistema Trani</a></li>
                  <li><a href="https://trani.news24.city/2023/05/26/legalita-e-violenza-lintervento-della-consigliera-regionale-debora-ciliento/" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">Trani News24</a></li>
                  <li><a href="https://www.barlettaviva.it/notizie/celebrata-in-prefettura-la-festa-della-repubblica/" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">BarlettaViva</a></li>
                  <li><a href="https://www.traniviva.it/notizie/l-arma-dei-carabinieri-in-festa-ieri-la-cerimonia-provinciale-a-barletta/" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">TraniViva</a></li>
                  <li><a href="https://www.barlettanews24.it/attualita/15416/onorificenze-al-merito-della-repubblica-italiana-la-cerimonia-in-prefettura" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">BarlettaNews24</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
