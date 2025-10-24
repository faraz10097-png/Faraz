// A singleton audio context to be reused
let audioContext: AudioContext | null = null;

const getAudioContext = (): AudioContext | null => {
    if (typeof window !== 'undefined' && !audioContext) {
        try {
            // Standard and webkit prefixed AudioContext for broader browser support
            audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        } catch (e) {
            console.error("Web Audio API is not supported in this browser.");
            return null;
        }
    }
    return audioContext;
};

export enum SoundType {
    CLICK,
    SUCCESS,
    ERROR,
    CASH_DISPENSE,
}

export const playSound = (type: SoundType) => {
    const ctx = getAudioContext();
    if (!ctx) return;

    // User gesture is often required to start AudioContext, so we resume it if suspended.
    if (ctx.state === 'suspended') {
        ctx.resume();
    }

    switch (type) {
        case SoundType.CLICK: {
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();
            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800, ctx.currentTime);
            gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
            
            oscillator.start(ctx.currentTime);
            oscillator.stop(ctx.currentTime + 0.05);
            break;
        }
        case SoundType.SUCCESS: {
            const oscillator1 = ctx.createOscillator();
            const oscillator2 = ctx.createOscillator();
            const gainNode = ctx.createGain();

            oscillator1.connect(gainNode);
            oscillator2.connect(gainNode);
            gainNode.connect(ctx.destination);

            gainNode.gain.setValueAtTime(0.1, ctx.currentTime);

            oscillator1.type = 'sine';
            oscillator1.frequency.setValueAtTime(600, ctx.currentTime);
            
            oscillator2.type = 'sine';
            oscillator2.frequency.setValueAtTime(900, ctx.currentTime + 0.1);
            
            oscillator1.start(ctx.currentTime);
            oscillator1.stop(ctx.currentTime + 0.1);
            oscillator2.start(ctx.currentTime + 0.1);
            oscillator2.stop(ctx.currentTime + 0.25);
            break;
        }
        case SoundType.ERROR: {
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();
            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);
            
            gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(300, ctx.currentTime);
            oscillator.frequency.linearRampToValueAtTime(150, ctx.currentTime + 0.25);

            oscillator.start(ctx.currentTime);
            oscillator.stop(ctx.currentTime + 0.25);
            break;
        }
        case SoundType.CASH_DISPENSE: {
            // White noise for shuffling sound
            const bufferSize = ctx.sampleRate * 1.5;
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const output = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                output[i] = (Math.random() * 2 - 1) * 0.05;
            }
            
            const whiteNoiseSource = ctx.createBufferSource();
            whiteNoiseSource.buffer = buffer;

            const gainNode = ctx.createGain();
            gainNode.gain.setValueAtTime(0, ctx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.1);
            gainNode.gain.setValueAtTime(0.5, ctx.currentTime + 0.8);
            gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
            
            const bandpass = ctx.createBiquadFilter();
            bandpass.type = "bandpass";
            bandpass.frequency.value = 1000;
            bandpass.Q.value = 0.5;

            whiteNoiseSource.connect(bandpass);
            bandpass.connect(gainNode);
            gainNode.connect(ctx.destination);
            
            whiteNoiseSource.start();
            whiteNoiseSource.stop(ctx.currentTime + 1.5);

            // Clicks for mechanical sound
            const playClick = (time: number) => {
                const clickOsc = ctx.createOscillator();
                const clickGain = ctx.createGain();
                clickOsc.type = 'triangle';
                clickOsc.frequency.setValueAtTime(400, ctx.currentTime + time);
                clickGain.gain.setValueAtTime(0.2, ctx.currentTime + time);
                clickGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + time + 0.1);
                clickOsc.connect(clickGain);
                clickGain.connect(ctx.destination);
                clickOsc.start(ctx.currentTime + time);
                clickOsc.stop(ctx.currentTime + time + 0.1);
            };
            
            playClick(0);
            playClick(0.2);
            break;
        }
    }
};