import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

function App() {
  const [noClickCount, setNoClickCount] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  const handleNoClick = () => {
    setNoClickCount(prev => prev + 1);
  };

  const handleYesClick = () => {
    setShowMessage(true);
  };

  const yesButtonScale = 1 + (noClickCount * 0.3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-pink-200 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-pink-400 animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 30 + 10}px`,
              height: `${Math.random() * 30 + 10}px`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-2xl">
        {!showMessage ? (
          <div className="space-y-12">
            <div className="space-y-4">
              <div className="flex justify-center mb-4">
                <Sparkles className="text-pink-500 w-12 h-12 animate-pulse" />
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600 drop-shadow-lg animate-pulse">
                Will you be my Valentine? ❤️
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button
                onClick={handleYesClick}
                style={{
                  transform: `scale(${yesButtonScale})`,
                }}
                className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-full shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 ease-in-out transform hover:scale-110 active:scale-95"
              >
                <span className="text-2xl">Yes 💖</span>
              </button>

              <button
                onClick={handleNoClick}
                className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 px-6 rounded-full shadow-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
              >
                <span className="text-lg">No 💔</span>
              </button>
            </div>

            {noClickCount > 0 && (
              <p className="text-pink-600 font-medium text-lg animate-bounce">
                {noClickCount === 1 && "Are you sure? 🥺"}
                {noClickCount === 2 && "Really? Please reconsider! 💝"}
                {noClickCount === 3 && "The Yes button is getting bigger for a reason! 😊"}
                {noClickCount >= 4 && "You know you want to say Yes! 💕"}
              </p>
            )}
          </div>
        ) : (
          <div className="animate-fade-in space-y-6">
            <div className="flex justify-center mb-6">
              <Heart className="text-red-500 w-24 h-24 animate-pulse fill-current" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600 mb-6">
              Yay! 🎉
            </h2>
            <p className="text-2xl md:text-3xl text-pink-700 font-semibold leading-relaxed">
              You just made my heart the happiest 💕
            </p>
            <p className="text-3xl md:text-4xl text-red-600 font-bold mt-4">
              Happy Valentine's Day ❤️
            </p>
            <div className="flex justify-center gap-4 mt-8">
              {[...Array(5)].map((_, i) => (
                <Sparkles
                  key={i}
                  className="text-pink-500 w-8 h-8 animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
