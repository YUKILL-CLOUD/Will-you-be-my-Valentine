import { useState, useEffect, useRef } from 'react';

const BouncingCat = () => {
    const [pos, setPos] = useState({ x: 50, y: 50 });
    const [vel, setVel] = useState({ dx: 2, dy: 2 });
    const catRef = useRef(null);
    const requestRef = useRef();
    const boundsRef = useRef({ width: window.innerWidth, height: window.innerHeight });

    useEffect(() => {
        const handleResize = () => {
            boundsRef.current = { width: window.innerWidth, height: window.innerHeight };
        };

        window.addEventListener('resize', handleResize);

        // Initial random position within current bounds
        setPos({
            x: Math.random() * (window.innerWidth - 80),
            y: Math.random() * (window.innerHeight - 80),
        });

        // Even slower speed for maximum chill background vibes
        const speed = window.innerWidth < 640 ? 0.4 : 0.8;
        setVel({
            dx: Math.random() > 0.3 ? speed : -speed,
            dy: Math.random() > 0.3 ? speed : -speed,
        });

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const animate = () => {
        setPos((prevPos) => {
            let newX = prevPos.x + vel.dx;
            let newY = prevPos.y + vel.dy;
            let newDx = vel.dx;
            let newDy = vel.dy;

            if (catRef.current) {
                const rect = catRef.current.getBoundingClientRect();
                const { width, height } = rect;
                const { width: windowW, height: windowH } = boundsRef.current;

                // Bounce off horizontal walls
                if (newX <= 0) {
                    newDx = Math.abs(vel.dx);
                    newX = 0;
                } else if (newX + width >= windowW) {
                    newDx = -Math.abs(vel.dx);
                    newX = windowW - width;
                }

                // Bounce off vertical walls
                if (newY <= 0) {
                    newDy = Math.abs(vel.dy);
                    newY = 0;
                } else if (newY + height >= windowH) {
                    newDy = -Math.abs(vel.dy);
                    newY = windowH - height;
                }

                if (newDx !== vel.dx || newDy !== vel.dy) {
                    setVel({ dx: newDx, dy: newDy });
                }
            }

            return { x: newX, y: newY };
        });
        requestRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, [vel]);

    return (
        <div
            ref={catRef}
            className="fixed pointer-events-none opacity-40 select-none"
            style={{
                left: `${pos.x}px`,
                top: `${pos.y}px`,
                zIndex: 5, // Above background, below main card (z-10)
            }}
        >
            <img
                src="https://media.tenor.com/CnP64S7lszwAAAAi/meme-cat-cat-meme.gif"
                alt="Bouncing Happy Cat"
                className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36"
                style={{ imageRendering: 'pixelated' }}
            />
        </div>
    );
};

export default BouncingCat;
