import { useT } from '../i18n/translate';
import React, { useState, useEffect, useRef } from 'react';
import { Zap, Shield, Swords, Layers, Gamepad2, Image as ImageIcon, ArrowLeft, HeartPulse, Weight, Ruler, Droplets, MapPin, Package, Leaf, Download, X, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';
import { getTypeColor, formatName } from '../Utility/Utlity';


export const SpriteViewerModal = ({ sprite, pokemonName, onClose }) => {
  const t = useT();
    const [scale, setScale] = useState(1);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const imageRef = useRef(null);
    const containerRef = useRef(null); // Ref for the container div

    // Reset view when a new sprite is selected
    useEffect(() => {
        setScale(1);
        setPosition({ x: 0, y: 0 });
    }, [sprite]);

    // FIXED: Moved wheel event listener to useEffect to prevent passive listener warning
    useEffect(() => {
        const handleWheel = (e) => {
            e.preventDefault(); // This is now safe to call
            const scaleAmount = -e.deltaY * 0.01;
            const newScale = Math.min(Math.max(1, scale + scaleAmount), 5); // Clamp scale
            setScale(newScale);
            if (newScale === 1) {
                setPosition({ x: 0, y: 0 });
            }
        };

        const container = containerRef.current;
        if (container) {
            // Add event listener with passive set to false
            container.addEventListener('wheel', handleWheel, { passive: false });
        }

        // Cleanup function to remove the event listener
        return () => {
            if (container) {
                container.removeEventListener('wheel', handleWheel);
            }
        };
    }, [scale, sprite]); // Re-attach once the modal is open, and whenever scale changes

    if (!sprite) return null;

    const handleMouseDown = (e) => {
        e.preventDefault();
        if (scale > 1) {
            setIsDragging(true);
            const startPos = {
                x: e.clientX - position.x,
                y: e.clientY - position.y,
            };
            imageRef.current.startPos = startPos;
        }
    };

    const handleMouseMove = (e) => {
        e.preventDefault();
        if (isDragging) {
            const newX = e.clientX - imageRef.current.startPos.x;
            const newY = e.clientY - imageRef.current.startPos.y;
            setPosition({ x: newX, y: newY });
        }
    };

    const handleMouseUpOrLeave = () => {
        setIsDragging(false);
    };

    const handleZoomIn = () => setScale(s => Math.min(s + 0.2, 5));
    const handleZoomOut = () => {
        const newScale = Math.max(1, scale - 0.2);
        setScale(newScale);
        if (newScale === 1) setPosition({ x: 0, y: 0 });
    };
    const handleReset = () => {
        setScale(1);
        setPosition({ x: 0, y: 0 });
    };

    const handleDownload = async () => {
        try {
            const response = await fetch(sprite.url);
            if (!response.ok) throw new Error('Network response was not ok.');
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            const filename = `${pokemonName}-${sprite.name.toLowerCase().replace(/[\s/]/g, '-')}.png`;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            a.remove();
        } catch (error) {
            console.error('Error downloading sprite:', error);
            // Replaced alert with a console log to avoid blocking UI in some environments
            console.error('Could not download the sprite. Please try again.');
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm flex flex-col items-center justify-center z-50 animate-fade-in"
            onClick={onClose}
        >
            <div 
                className="relative bg-dex-screen border border-dex-ink/25 rounded-2xl p-4 shadow-2xl max-w-2xl w-[calc(100%-2rem)] h-[70vh] max-h-[36rem] flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-3 right-3 text-neutral-600 hover:text-dex-ink transition-colors z-20">
                    <X size={24} />
                </button>
                
                <h3 className="text-xl font-bold text-dex-ink capitalize text-center mb-2 flex-shrink-0">{formatName(sprite.name)}</h3>
                
                <div 
                    ref={containerRef} // Added ref here
                    className="flex-1 min-h-0 bg-dex-panel/60 rounded-lg flex items-center justify-center overflow-hidden cursor-grab"
                    // onWheel is now handled by useEffect
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUpOrLeave}
                    onMouseLeave={handleMouseUpOrLeave}
                >
                    <img 
                        ref={imageRef}
                        src={sprite.url} 
                        alt={sprite.name} 
                        className="w-full h-full object-contain [image-rendering:pixelated] transition-transform duration-100 ease-out"
                        style={{ 
                            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                            cursor: isDragging ? 'grabbing' : 'grab',
                            transition: isDragging ? 'none' : 'transform 0.1s ease-out'
                        }}
                    />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 mt-4 flex-shrink-0">
                    <button onClick={handleZoomOut} className="p-2 bg-dex-panel rounded-full text-dex-ink hover:bg-neutral-400"><ZoomOut size={20}/></button>
                    <button onClick={handleReset} className="p-2 bg-dex-panel rounded-full text-dex-ink hover:bg-neutral-400"><RefreshCw size={20}/></button>
                    <button onClick={handleZoomIn} className="p-2 bg-dex-panel rounded-full text-dex-ink hover:bg-neutral-400"><ZoomIn size={20}/></button>
                    <button 
                        onClick={handleDownload}
                        className="sm:ml-4 bg-dex-red text-white font-bold px-6 py-2 rounded-lg hover:bg-dex-red-dark transition-colors flex items-center justify-center gap-2"
                    >
                        <Download size={20} />
                        {t('Download')}
                    </button>
                </div>
            </div>
        </div>
    );
};
