import React, { useState, useRef, useEffect, useCallback } from 'react';
import Screen from '../Screen';
import AtmButton from '../AtmButton';
import FingerprintIcon from '../icons/FingerprintIcon';
import FaceScanIcon from '../icons/FaceScanIcon';
import { playSound, SoundType } from '../../utils/sound';

interface BiometricLoginScreenProps {
    onSuccess: () => void;
    message: string | null;
}

type FaceScanStage = 'prompt' | 'initializing' | 'scanning_searching' | 'scanning_detected' | 'error_camera' | 'success';
type FingerprintScanStatus = 'prompt' | 'scanning' | 'success' | 'error';

const BiometricLoginScreen: React.FC<BiometricLoginScreenProps> = ({ onSuccess, message }) => {
    const [mode, setMode] = useState<'idle' | 'face' | 'fingerprint'>('idle');
    const [statusText, setStatusText] = useState('Select an option to unlock');
    const [scanStatus, setScanStatus] = useState<FingerprintScanStatus>('prompt');
    const [faceScanStage, setFaceScanStage] = useState<FaceScanStage>('prompt');
    const [error, setError] = useState<string | null>(null);
    
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const scanIntervalRef = useRef<number | null>(null);
    const searchTimeoutRef = useRef<number | null>(null);

    const cleanupCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (scanIntervalRef.current) {
            clearInterval(scanIntervalRef.current);
            scanIntervalRef.current = null;
        }
         if (searchTimeoutRef.current) {
            clearTimeout(searchTimeoutRef.current);
            searchTimeoutRef.current = null;
        }
    }, []);

    const startFaceScan = async () => {
        setMode('face');
        setFaceScanStage('initializing');
        setStatusText('Initializing camera...');
        setError(null);
        cleanupCamera();

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            
            setFaceScanStage('scanning_searching');
            setStatusText('Center your face in the frame...');

            searchTimeoutRef.current = window.setTimeout(() => {
                setFaceScanStage('scanning_detected');
                setStatusText('Face detected. Hold still...');
    
                scanIntervalRef.current = window.setTimeout(() => {
                    cleanupCamera();
                    playSound(SoundType.SUCCESS);
                    setFaceScanStage('success');
                    setStatusText('Scan Successful!');
                    setTimeout(() => {
                        onSuccess();
                    }, 1200);
                }, 2500); // simulate verification time
            }, 1500);

        } catch (err) {
            console.error("Camera access denied:", err);
            playSound(SoundType.ERROR);
            setFaceScanStage('error_camera');
            setError('Camera access denied. Please enable permissions.');
            setStatusText('Face Scan Failed');
            setMode('idle');
        }
    };
    
    const startFingerprintScan = () => {
        setMode('fingerprint');
        setScanStatus('prompt');
        setError(null);
        setStatusText('Place your finger on the scanner');
        
        setTimeout(() => {
            setScanStatus('scanning');
            setStatusText('Scanning...');

            setTimeout(() => {
                if (Math.random() > 0.25) { 
                    playSound(SoundType.SUCCESS);
                    setScanStatus('success');
                    setStatusText('SUCCESS');
                    setTimeout(() => {
                        onSuccess();
                    }, 1500);
                } else {
                    playSound(SoundType.ERROR);
                    setScanStatus('error');
                    setStatusText('Authentication Failed');
                    setError('Fingerprint not recognized.');
                }
            }, 2000);
        }, 1500);
    };

    const handleFaceScanClick = () => {
        playSound(SoundType.CLICK);
        startFaceScan();
    };

    const handleFingerprintScanClick = () => {
        playSound(SoundType.CLICK);
        startFingerprintScan();
    };

    useEffect(() => {
        return () => {
            cleanupCamera();
        };
    }, [cleanupCamera]);


    const renderContent = () => {
        switch(mode) {
            case 'fingerprint':
                if (scanStatus === 'error') {
                    return (
                         <div className="flex flex-col justify-center items-center h-full">
                            <FingerprintIcon className="w-48 h-48 text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.7)] mb-4" />
                            <p className="text-3xl font-semibold text-red-400">{statusText}</p>
                            {error && <p className="text-lg text-red-300 mt-2">{error}</p>}
                            <div className="w-full mt-auto space-y-2 px-4 pb-4">
                                <AtmButton onClick={startFingerprintScan} variant="primary">
                                    Try Again
                                </AtmButton>
                                <AtmButton onClick={() => { setMode('idle'); setScanStatus('prompt'); setError(null); }} variant="secondary">
                                    Cancel
                                </AtmButton>
                            </div>
                        </div>
                    );
                }
                
                return (
                    <div className="flex flex-col justify-center items-center h-full transition-opacity duration-500">
                         {scanStatus === 'success' ? (
                            <>
                                <FingerprintIcon className="w-48 h-48 text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.9)] mb-8" />
                                <p className="text-5xl font-bold text-white tracking-widest mt-4">SUCCESS</p>
                            </>
                        ) : (
                            <>
                                <FingerprintIcon className="w-48 h-48 text-cyan-400 animate-pulse drop-shadow-[0_0_15px_rgba(34,211,238,0.7)] mb-8" />
                                <p className="text-2xl font-semibold text-blue-200">{statusText}</p>
                            </>
                        )}
                    </div>
                );

            case 'face':
                const getBorderColor = () => {
                    switch(faceScanStage) {
                        case 'initializing':
                        case 'scanning_searching':
                            return 'border-blue-400';
                        case 'scanning_detected':
                        case 'success':
                            return 'border-cyan-400';
                        case 'error_camera':
                            return 'border-red-500';
                        default:
                            return 'border-slate-400';
                    }
                };
                
                const isScanning = faceScanStage === 'scanning_searching' || faceScanStage === 'scanning_detected';
                const isError = faceScanStage === 'error_camera';
                
                return (
                    <div className="flex flex-col items-center justify-center text-center relative">
                         <div className="w-full h-64 bg-slate-900 rounded-lg overflow-hidden relative mb-4 shadow-lg">
                            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover transform -scale-x-100"></video>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className={`w-48 h-64 border-4 rounded-full border-dashed transition-colors duration-300 ${getBorderColor()} ${isScanning ? 'animate-pulse' : ''}`}></div>
                                {isScanning && (
                                     <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-full">
                                        <div className="scan-line absolute w-full h-1/2 bg-gradient-to-b from-cyan-300/50 to-transparent"></div>
                                    </div>
                                )}
                            </div>
                        </div>
                        <p className={`text-2xl font-semibold ${isError ? 'text-red-500' : 'text-blue-100'}`}>{statusText}</p>
                        {error && <p className="mt-2 text-red-400 font-medium">{error}</p>}
                        <div className="w-full mt-4 space-y-2">
                            {isError && (
                                <AtmButton onClick={startFaceScan}>
                                    Try Again
                                </AtmButton>
                            )}
                             <AtmButton onClick={() => { setMode('idle'); cleanupCamera(); setFaceScanStage('prompt'); }} variant="secondary">
                                Cancel
                            {/* FIX: Corrected closing tag from </Button> to </AtmButton> */}
                            </AtmButton>
                        </div>
                    </div>
                );
                
            case 'idle':
            default:
                return (
                    <div className="flex flex-col items-center justify-center text-center h-full">
                        <h2 className="text-2xl font-bold text-white mb-2">Biometric Verification</h2>
                        <p className="text-lg text-blue-200 mb-8">{message || statusText}</p>
                        {error && <p className="mt-2 text-red-500">{error}</p>}
                        <div className="w-full space-y-4 mt-auto">
                            <button onClick={handleFaceScanClick} className="w-full flex items-center justify-center p-4 rounded-lg bg-blue-700 text-white text-xl font-semibold transition-all duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 shadow-lg hover:bg-blue-600 focus:ring-blue-500">
                                <FaceScanIcon className="w-8 h-8 mr-4" />
                                Scan Face
                            </button>
                             <button onClick={handleFingerprintScanClick} className="w-full flex items-center justify-center p-4 rounded-lg bg-indigo-700 text-white text-xl font-semibold transition-all duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 shadow-lg hover:bg-indigo-600 focus:ring-indigo-500">
                                <FingerprintIcon className="w-8 h-8 mr-4" />
                                Scan Fingerprint
                            </button>
                        </div>
                    </div>
                );
        }
    };

    return (
        <Screen>
            <div className="flex flex-col justify-center h-full">
                {renderContent()}
            </div>
        </Screen>
    );
};

export default BiometricLoginScreen;