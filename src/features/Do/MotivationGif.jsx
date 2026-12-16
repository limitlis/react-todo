import { useEffect, useState } from 'react';
import { fetchGif } from '@/utils/giphy.js';
import poweredByGiphy from '@/assets/PoweredBy_200_Horizontal_Light-Backgrounds_With_Logo.gif';

export default function MotivationGif({ mode }) {
    const [gif, setGif] = useState(null);
    const [isReady, setIsReady] = useState(false);
    const [hasFailed, setHasFailed] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        fetchGif(mode, controller.signal)
            .then(setGif)
            .catch((error) => {
                if (error.name !== 'AbortError') setHasFailed(true);
            });
        return () => controller.abort();
    }, [mode]);

    return (
        <figure>
            <div className='gif-frame'>
                {!isReady && !hasFailed && (
                    <div className='skeleton absolute inset-0 aspect-1/1' role='status' aria-label='Loading GIF' />
                )}
                {hasFailed && (
                    <p className='absolute inset-0 grid place-items-center p-4 text-sm text-slate-500 dark:text-slate-400'>
                        No GIF this time. You've still got this.
                    </p>
                )}
                {gif && !hasFailed && (
                    <video
                        className={`size-full object-contain transition-opacity duration-200 ${isReady ? 'opacity-100' : 'opacity-0'}`}
                        src={gif.src}
                        aria-label={gif.title}
                        autoPlay
                        loop
                        muted
                        playsInline
                        onLoadedData={() => setIsReady(true)}
                        onError={() => setHasFailed(true)}
                    />
                )}
            </div>
            <figcaption className='mt-2 flex justify-end'>
                <img src={poweredByGiphy} alt='Powered by GIPHY' width={150} height={32} />
            </figcaption>
        </figure>
    );
}
