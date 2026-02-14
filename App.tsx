
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FloatingElements from './components/FloatingElements';

const App: React.FC = () => {
  const [step, setStep] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [feedbackNoPos, setFeedbackNoPos] = useState({ x: 0, y: 0 });
  const [lastChoice, setLastChoice] = useState<'coklat' | 'bunga' | null>(null);

  // Fungsi untuk membuat tombol "No" lari
  const moveNoButton = useCallback(() => {
    const x = Math.random() * (window.innerWidth - 250) - (window.innerWidth / 2 - 125);
    const y = Math.random() * (window.innerHeight - 250) - (window.innerHeight / 2 - 125);
    setNoButtonPos({ x, y });
  }, []);

  const moveFeedbackNoButton = useCallback(() => {
    const x = Math.random() * (window.innerWidth - 250) - (window.innerWidth / 2 - 125);
    const y = Math.random() * (window.innerHeight - 250) - (window.innerHeight / 2 - 125);
    setFeedbackNoPos({ x, y });
  }, []);

  const handleStart = () => {
    setHasStarted(true);
    setStep(1);
  };

  const nextStep = () => setStep(prev => prev + 1);

  return (
    <div className="relative min-h-screen w-full flower-bg flex flex-col items-center justify-center overflow-hidden p-4">
      {/* Background Music: Reality Club - Love Epiphany */}
      {hasStarted && (
        <div className="fixed top-0 left-0 w-0 h-0 opacity-0 pointer-events-none">
          <iframe 
            width="1" 
            height="1" 
            src="https://www.youtube.com/embed/S2C_P0Xl3z0?autoplay=1&loop=1&playlist=S2C_P0Xl3z0&controls=0" 
            title="Reality Club - Love Epiphany" 
            allow="autoplay"
          ></iframe>
        </div>
      )}

      <FloatingElements />
      
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="step0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="z-10 bg-white/95 p-8 md:p-12 rounded-[2.5rem] bubble-shadow border-2 border-pink-100 text-center max-w-lg w-full"
          >
            <motion.img 
              src="https://media.tenor.com/IC92v0Yf-7YAAAAi/mochi-peachcat-mochi-peach-cat.gif" 
              alt="Cute Cat" 
              className="w-32 h-32 mx-auto mb-6 rounded-full"
              initial={{ rotate: -10 }}
              animate={{ rotate: 10 }}
              transition={{ repeat: Infinity, duration: 1, repeatType: 'reverse' }}
            />
            <h1 className="text-3xl font-bold text-red-500 mb-4">
              Hii Yayoo!!🤍
            </h1>
            <p className="text-pink-600 font-medium text-lg mb-10">
              Ada pesan spesial nih buat kamu... <br/> Mau buka gak?
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStart}
                className="bg-red-500 text-white font-bold py-4 px-12 rounded-full text-xl bubble-shadow"
              >
                Buka Pesan 💌
              </motion.button>
              <motion.button
                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                className="bg-pink-100 text-pink-400 font-bold py-4 px-12 rounded-full text-xl border border-pink-200 transition-all duration-100"
              >
                Gak Mau
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="z-10 bg-white/95 p-8 md:p-12 rounded-[2.5rem] bubble-shadow border-2 border-pink-100 text-center max-w-2xl w-full"
          >
            <div className="text-pink-400 font-bold mb-4 uppercase tracking-widest text-sm">
              💌 Pesan Pertama
            </div>
            <h2 className="text-2xl font-bold text-pink-600 mb-6 italic">Hii yayooo!!</h2>
            <p className="text-pink-500 text-lg leading-relaxed mb-8">
              Aku Faiqq… bisa dibilang fans kamu nggak sih?!! Kamu percaya nggak? <br/><br/>
              Tanpa dipaksa chat tiap waktu, tanpa harus selalu ada alasan buat ngobrol, bahkann tanpa harus jadi apa-apa... Aku suka gimana obrolan kita ngalir aja..
            </p>
            <button
              onClick={nextStep}
              className="bg-pink-500 text-white font-bold py-3 px-10 rounded-full text-lg hover:bg-pink-600 transition-colors"
            >
              Lanjutkan ✨
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="z-10 bg-white/95 p-8 md:p-12 rounded-[2.5rem] bubble-shadow border-2 border-pink-100 text-center max-w-2xl w-full"
          >
            <div className="text-pink-400 font-bold mb-4 uppercase tracking-widest text-sm">
              ✨ Tentang Kamu
            </div>
            <p className="text-pink-600 text-lg mb-8 leading-relaxed">
              Kamu nggak pernah minta jadi spesial. <br/>
              Tapi entah kenapa, kamu selalu punya tempat sendiri. Dari first time aku ketemu kamu, lucuuu bangett, sukaa.. dari sekian banyak orang, kamu yang paling sering bikin aku senyum tanpa sadar.. aselii?!!
            </p>
            <div className="bg-pink-50 p-6 rounded-[2rem] border border-pink-100 mb-8">
              <p className="text-pink-400 font-bold mb-6 italic text-sm">kira kira kamu lebi pilih mana?</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => { setLastChoice('coklat'); nextStep(); }}
                  className="bg-white hover:bg-pink-100 text-pink-600 border-2 border-pink-200 font-bold py-4 px-8 rounded-3xl transition-all flex items-center justify-center gap-2"
                >
                  <span className="text-2xl">🍫</span> Coklat
                </button>
                <button
                  onClick={() => { setLastChoice('bunga'); nextStep(); }}
                  className="bg-white hover:bg-pink-100 text-pink-600 border-2 border-pink-200 font-bold py-4 px-8 rounded-3xl transition-all flex items-center justify-center gap-2"
                >
                  <span className="text-2xl">💐</span> Bunga
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="z-10 bg-white/95 p-8 md:p-12 rounded-[2.5rem] bubble-shadow border-2 border-pink-100 text-center max-w-2xl w-full"
          >
            <div className="text-8xl mb-6">
              {lastChoice === 'coklat' ? '🍫' : '💐'}
            </div>
            <h2 className="text-2xl font-bold text-red-500 mb-6 uppercase tracking-wider">
              {lastChoice === 'coklat' ? 'Coklat' : 'Bunga'}
            </h2>
            <p className="text-pink-600 text-lg leading-relaxed mb-8 whitespace-pre-line">
              {lastChoice === 'coklat' ? (
                "hmm coklat yaa,\nberarti kamu suka hal-hal kecil yang tulus…\ndan mungkin, kamu juga sadar ada rasa manis dikamu😭😭 (fagggg faiqqqq diem ga?!)"
              ) : (
                "Tau gasi.. Bunga itu nggak selalu bertahan selamanya, tapi keindahannya selalu diingat.\nKalau kamu pilih bunga, mungkin kamu percaya kalau sesuatu yang indah jugaa layak dirawat dan diperjuangkan…walaupun awalnya cuma dari “fanss\" aszekk.. (malu jir gwa bilang gini, jujur malu)"
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setLastChoice(lastChoice === 'coklat' ? 'bunga' : 'coklat')}
                className="text-pink-400 font-bold hover:underline"
              >
                Lihat {lastChoice === 'coklat' ? 'Bunga' : 'Coklat'}?
              </button>
              <button
                onClick={nextStep}
                className="bg-pink-500 text-white font-bold py-3 px-10 rounded-full text-lg"
              >
                Lanjutkan ✨
              </button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="z-10 bg-white/95 p-10 md:p-12 rounded-[3rem] bubble-shadow border-4 border-pink-100 text-center max-w-2xl w-full"
          >
            <div className="text-pink-400 font-bold mb-8 uppercase tracking-widest text-sm">
              💖 Pesan Terakhir
            </div>
            <p className="text-pink-700 text-xl font-medium leading-relaxed mb-12 text-left md:text-center">
              "Aku nggak mau terburu-buru memberi nama.<br/>
              Aku cuma mau tetap di sini, dan lihat sampai sejauh apa cerita ini bisa berjalan, If it turns out that we stay just friends, I’ll still be grateful.<br/><br/>
              But if it turns out to be something more… <br/>
              I wouldn’t mind at all.."
            </p>
            
            <div className="border-t border-pink-100 pt-10">
              <p className="text-pink-500 font-bold mb-8 italic text-lg">gimana, suka tidak pesannya?</p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={nextStep}
                  className="bg-red-500 text-white font-bold py-4 px-16 rounded-full text-xl shadow-lg bubble-shadow"
                >
                  Suka ❤️
                </motion.button>
                <motion.button
                  animate={{ x: feedbackNoPos.x, y: feedbackNoPos.y }}
                  onMouseEnter={moveFeedbackNoButton}
                  onClick={moveFeedbackNoButton}
                  className="bg-pink-100 text-pink-400 font-bold py-3 px-8 rounded-full text-xl border border-pink-200 transition-all duration-100"
                >
                  Tidak Suka
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 5 && (
          <motion.div
            key="step5"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 bg-white/95 p-16 rounded-[4rem] bubble-shadow border-4 border-pink-200 text-center max-w-2xl w-full"
          >
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="text-9xl mb-12"
            >
              🎉
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-bold text-red-500 mb-8 tracking-tight">
              Thank u Yayoo!!
            </h1>
            <p className="text-pink-500 text-xl font-medium mb-12 italic leading-relaxed">
              "You made my day special just by being you.<br/> Happy Valentine!"
            </p>
            <div className="flex gap-4 justify-center text-4xl">
              🌸 💖 🌸
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-4 text-pink-300 font-bold text-[10px] tracking-[0.2em] bg-white/40 px-6 py-2 rounded-full uppercase">
        DIBUAT DENGAN ❤️ OLEH FAIQ • MUSIC: REALITY CLUB
      </div>
    </div>
  );
};

export default App;
