import { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import BouncingCat from './BouncingCat';
import pixelHeart from './assets/pixel-heart.png';
import './Valentine.css';

const Valentine = () => {
    const [noClickCount, setNoClickCount] = useState(0);
    const [yesClicked, setYesClicked] = useState(false);

    const noButtonTexts = [
        "No",
        "Are you sure?",
        "Really?",
        "Pleease?",
        "Don't do this!",
        "You're misclicking!",
        "Okay, now you're just being mean.",
        "I'm gonna cry..."
    ];

    const isNoLocked = noClickCount >= noButtonTexts.length - 1;

    // Generate random hearts once (balanced left/right)
    const hearts = useMemo(() => {
        const count = 24;
        return Array.from({ length: count }).map((_, i) => {
            const isLeft = i < count / 2;
            const sideOffset = isLeft ? 0 : 55;
            return {
                id: i,
                top: `${Math.random() * 100}%`,
                left: `${sideOffset + Math.random() * 45}%`,
                delay: Math.random() * 5,
                scale: 0.6 + Math.random() * 1.4,
            };
        });
    }, []);


    const handleNoClick = () => {
        if (!isNoLocked) {
            setNoClickCount(noClickCount + 1);
        }
    };

    const handleYesClick = () => {
        setYesClicked(true);

        // Trigger confetti
        const duration = 3000;
        const end = Date.now() + duration;

        const colors = ['#ff69b4', '#ff1493', '#ffffff', '#ffb6c1'];

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    };

    if (yesClicked) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-300 to-pink-400 flex items-center justify-center p-3 sm:p-4 md:p-6 relative overflow-hidden">
                <BouncingCat />
                {hearts.map((heart) => (
                    <div
                        key={heart.id}
                        className="absolute pointer-events-none select-none z-1"
                        style={{
                            top: heart.top,
                            left: heart.left,
                            transform: `scale(${heart.scale})`
                        }}
                    >
                        <div
                            className="floating-heart"
                            style={{ animationDelay: `${heart.delay}s` }}
                        >
                            <img
                                src={pixelHeart}
                                alt="Pixel Heart"
                                className="w-8 h-8 opacity-80"
                                style={{ imageRendering: 'pixelated' }}
                            />
                        </div>
                    </div>
                ))}

                <div className="text-center z-10 slide-in px-2">
                    <div className="mb-6 sm:mb-8 bounce-animation">
                        <img
                            src="https://media.tenor.com/WlJsOVX2lysAAAAi/cat-tongue-cat.gif"
                            alt="Excited Cat"
                            className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 mx-auto mb-4 sm:mb-6 rounded-lg"
                            style={{ imageRendering: 'pixelated' }}
                        />
                    </div>

                    <h1 className="pixel-font text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-white mb-4 sm:mb-6 drop-shadow-lg px-2 sm:px-4 leading-relaxed">
                        Yay!
                    </h1>

                    <p className="pixel-font text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-pink-800 mb-6 sm:mb-8 px-2 sm:px-4 leading-relaxed">
                        See you on the 14th! 💕
                    </p>

                    <div className="flex justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                        <img
                            src="https://media.tenor.com/ECATiSXWwm8AAAAi/dancing-cat-cat.gif"
                            alt="Dancing Cat"
                            className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-lg"
                            style={{ imageRendering: 'pixelated' }}
                        />
                        <img
                            src="https://media.tenor.com/bvXwJ4I19ZQAAAAi/cat-cat-meme.gif"
                            alt="Cat Hug"
                            className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-lg"
                            style={{ imageRendering: 'pixelated' }}
                        />
                    </div>

                    <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4">
                        💖✨🎊💝
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-pink-300 flex items-center justify-center p-3 sm:p-4 md:p-6 relative overflow-hidden">
            <BouncingCat />
            {/* Floating hearts background */}
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="absolute pointer-events-none select-none z-1"
                    style={{
                        top: heart.top,
                        left: heart.left,
                        transform: `scale(${heart.scale})`
                    }}
                >
                    <div
                        className="floating-heart"
                        style={{ animationDelay: `${heart.delay}s` }}
                    >
                        <img
                            src={pixelHeart}
                            alt="Pixel Heart"
                            className="w-7 h-7 opacity-80"
                            style={{ imageRendering: 'pixelated' }}
                        />
                    </div>
                </div>
            ))}

            {/* Main Content */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 lg:p-12 max-w-2xl w-full z-10 border-2 sm:border-4 border-pink-400">
                {/* Cute GIF at top */}
                <div className="flex justify-center mb-4 sm:mb-6 md:mb-8">
                    <img
                        src="https://media1.tenor.com/m/guT_aX7923MAAAAC/cat-cute.gif"
                        alt="Begging Cat"
                        className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-lg pulse-animation"
                        style={{ imageRendering: 'pixelated' }}
                    />
                </div>

                {/* Question */}
                <h1 className="pixel-font text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-center text-pink-600 mb-4 sm:mb-6 md:mb-8 leading-relaxed px-1 sm:px-2">
                    Will you be my Valentine? 💝
                </h1>

                {/* Decorative hearts */}
                <div className="text-center text-2xl sm:text-3xl md:text-4xl mb-4 sm:mb-6 md:mb-8">
                    💕 💖 💕
                </div>

                {/* Buttons Container */}
                <div className="flex flex-col items-center gap-4 sm:gap-5 md:gap-6 mb-4 sm:mb-6 md:mb-8">
                    {/* Yes Button */}
                    <button
                        onClick={handleYesClick}
                        className="pixel-font bg-gradient-to-r from-pink-400 to-pink-600 hover:from-pink-500 hover:to-pink-700 text-white px-6 py-4 sm:px-8 sm:py-5 md:px-10 md:py-6 rounded-xl shadow-lg hover:shadow-xl button-transition transform hover:scale-105 active:scale-95 w-full max-w-[240px] sm:max-w-[280px]"
                        style={{ fontSize: '0.65rem' }}
                    >
                        Yes! 💖
                    </button>

                    {/* No Button */}
                    <div className="w-full flex flex-col items-center">
                        <button
                            onClick={handleNoClick}
                            disabled={isNoLocked}
                            className={`pixel-font bg-gradient-to-r ${isNoLocked ? 'from-gray-400 to-gray-500 opacity-70 cursor-not-allowed' : 'from-gray-300 to-gray-400 hover:from-gray-400 hover:to-gray-500 active:scale-95'} text-gray-700 px-6 py-4 sm:px-8 sm:py-5 md:px-10 md:py-6 rounded-xl shadow-lg button-transition transform w-full max-w-[240px] sm:max-w-[280px]`}
                            style={{ fontSize: '0.65rem' }}
                        >
                            {noButtonTexts[noClickCount]}
                        </button>

                        {isNoLocked && (
                            <p className="pixel-font text-[0.45rem] sm:text-[0.55rem] text-pink-600 mt-3 animate-pulse">
                                Subscribe to click "No"
                            </p>
                        )}
                    </div>
                </div>

                {/* Bottom decorative GIFs removed from question screen per user request */}
            </div>
        </div>
    );
};

export default Valentine;
