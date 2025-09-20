import React, { useState } from 'react';

const MeditationPlayer: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = React.useRef<HTMLAudioElement | null>(null);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Meditation Player</h2>
            <audio ref={audioRef} src="/path/to/meditation-audio.mp3" />
            <button
                onClick={togglePlay}
                className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
                {isPlaying ? 'Pause' : 'Play'}
            </button>
        </div>
    );
};

export default MeditationPlayer;