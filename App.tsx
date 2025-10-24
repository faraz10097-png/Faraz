import React, { useState, useCallback, useEffect } from 'react';
import { ScreenState, ReceiptData } from './types';
import { CORRECT_PIN, INITIAL_BALANCE, MAX_PIN_LENGTH, USER_ACCOUNT } from './constants';
import PinScreen from './components/screens/PinScreen';
import MenuScreen from './components/screens/MenuScreen';
import WithdrawScreen from './components/screens/WithdrawScreen';
import DepositScreen from './components/screens/DepositScreen';
import BalanceScreen from './components/screens/BalanceScreen';
import TransactionCompleteScreen from './components/screens/TransactionCompleteScreen';
import BiometricLoginScreen from './components/screens/BiometricLoginScreen';
import { playSound, SoundType } from './utils/sound';
import Keypad from './components/Keypad';
import SideButton from './components/SideButton';
import Receipt from './components/Receipt';
import Logo from './components/icons/Logo';

const App: React.FC = () => {
    const [screen, setScreen] = useState<ScreenState>(ScreenState.BIOMETRIC_LOGIN);
    const [balance, setBalance] = useState<number>(INITIAL_BALANCE);
    const [message, setMessage] = useState<string | null>(null);
    const [transactionStatus, setTransactionStatus] = useState<'success' | 'error' | null>(null);
    const [pin, setPin] = useState<string>('');
    const [amount, setAmount] = useState('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);

    const showMessage = (msg: string, duration: number = 3000) => {
        setMessage(msg);
        setTimeout(() => setMessage(null), duration);
    };

    const handleBiometricSuccess = useCallback(() => {
        setScreen(ScreenState.PIN_ENTRY);
    }, []);

    const createReceipt = (type: 'Withdrawal' | 'Deposit', transactionAmount: number, status: 'success' | 'error') => {
        if (status !== 'success') {
            setReceiptData(null);
            return;
        };
        const newReceipt: ReceiptData = {
            type,
            account: USER_ACCOUNT,
            date: new Date(),
            amount: transactionAmount,
            newBalance: type === 'Withdrawal' ? balance - transactionAmount : balance + transactionAmount,
        };
        setReceiptData(newReceipt);
    };

    const handlePinSubmit = useCallback(() => {
        setIsLoading(true);
        setTimeout(() => {
            if (pin === CORRECT_PIN) {
                playSound(SoundType.SUCCESS);
                setScreen(ScreenState.MENU);
                setPin('');
            } else {
                playSound(SoundType.ERROR);
                showMessage('Invalid PIN. Please try again.');
                setPin('');
            }
            setIsLoading(false);
        }, 1000);
    }, [pin]);

    const handleWithdraw = useCallback((withdrawAmount: number) => {
        if (withdrawAmount > balance) {
            setTransactionStatus('error');
            setMessage(`Insufficient funds. Your balance is $${balance.toFixed(2)}.`);
            setScreen(ScreenState.TRANSACTION_COMPLETE);
            createReceipt('Withdrawal', withdrawAmount, 'error');
            return;
        }
        if (withdrawAmount <= 0) {
            setTransactionStatus('error');
            setMessage('Invalid amount. Please enter a positive value.');
            setScreen(ScreenState.TRANSACTION_COMPLETE);
            createReceipt('Withdrawal', withdrawAmount, 'error');
            return;
        }
        playSound(SoundType.CASH_DISPENSE);
        createReceipt('Withdrawal', withdrawAmount, 'success');
        setBalance(prev => prev - withdrawAmount);
        setTransactionStatus('success');
        setMessage(`Successfully withdrew $${withdrawAmount.toFixed(2)}.`);
        setScreen(ScreenState.TRANSACTION_COMPLETE);
    }, [balance]);

    const handleDeposit = useCallback((depositAmount: number) => {
        if (depositAmount <= 0) {
            setTransactionStatus('error');
            setMessage('Invalid amount. Please enter a positive value.');
            setScreen(ScreenState.TRANSACTION_COMPLETE);
            createReceipt('Deposit', depositAmount, 'error');
            return;
        }
        createReceipt('Deposit', depositAmount, 'success');
        setBalance(prev => prev + depositAmount);
        setTransactionStatus('success');
        setMessage(`Successfully deposited $${depositAmount.toFixed(2)}.`);
        setScreen(ScreenState.TRANSACTION_COMPLETE);
    }, [balance]);

    const resetToMenu = useCallback(() => {
        setScreen(ScreenState.MENU);
        setMessage(null);
        setTransactionStatus(null);
        setAmount('');
        setReceiptData(null);
    }, []);

    const logout = useCallback(() => {
        setScreen(ScreenState.BIOMETRIC_LOGIN);
        setPin('');
        setAmount('');
        setReceiptData(null);
        showMessage('Thank you for using our ATM. Please take your card.', 4000);
    }, []);

    const handleKeyPress = useCallback((key: string) => {
        if (screen === ScreenState.PIN_ENTRY && pin.length < MAX_PIN_LENGTH) {
            setPin(prev => prev + key);
        } else if ((screen === ScreenState.WITHDRAW || screen === ScreenState.DEPOSIT) && amount.length < 8) {
            setAmount(prev => prev + key);
        }
    }, [screen, pin, amount]);

    const handleBackspace = useCallback(() => {
        if (screen === ScreenState.PIN_ENTRY) {
            setPin(prev => prev.slice(0, -1));
        } else if (screen === ScreenState.WITHDRAW || screen === ScreenState.DEPOSIT) {
            setAmount(prev => prev.slice(0, -1));
        }
    }, [screen]);

    const handleClear = useCallback(() => {
        if (screen === ScreenState.PIN_ENTRY) {
            setPin('');
        } else if (screen === ScreenState.WITHDRAW || screen === ScreenState.DEPOSIT) {
            setAmount('');
        }
    }, [screen]);

    const handleSubmit = useCallback(() => {
        if (screen === ScreenState.PIN_ENTRY) {
            handlePinSubmit();
        } else if (screen === ScreenState.WITHDRAW) {
            const numAmount = parseFloat(amount);
            if (!isNaN(numAmount) && numAmount > 0) {
                handleWithdraw(numAmount);
            }
            setAmount('');
        } else if (screen === ScreenState.DEPOSIT) {
            const numAmount = parseFloat(amount);
            if (!isNaN(numAmount) && numAmount > 0) {
                handleDeposit(numAmount);
            }
            setAmount('');
        }
    }, [screen, amount, handlePinSubmit, handleWithdraw, handleDeposit]);

    const handleSideButtonPress = (index: number) => {
        playSound(SoundType.CLICK);
        switch (screen) {
            case ScreenState.MENU:
                if (index === 0) setScreen(ScreenState.WITHDRAW);
                if (index === 1) setScreen(ScreenState.DEPOSIT);
                if (index === 4) setScreen(ScreenState.BALANCE);
                if (index === 7) logout();
                break;
            case ScreenState.WITHDRAW:
            case ScreenState.DEPOSIT:
            case ScreenState.BALANCE:
            case ScreenState.TRANSACTION_COMPLETE:
                if (index === 7) resetToMenu();
                break;
            default:
                break;
        }
    };
    
    const getSideButtonActions = () => {
        const actions = Array(8).fill(null);
        switch (screen) {
            case ScreenState.MENU:
                actions[0] = { label: 'Withdraw', action: () => handleSideButtonPress(0) };
                actions[1] = { label: 'Deposit', action: () => handleSideButtonPress(1) };
                actions[4] = { label: 'Balance', action: () => handleSideButtonPress(4) };
                actions[7] = { label: 'Exit', action: () => handleSideButtonPress(7) };
                break;
             case ScreenState.WITHDRAW:
             case ScreenState.DEPOSIT:
             case ScreenState.BALANCE:
                 actions[7] = { label: 'Back to Menu', action: () => handleSideButtonPress(7) };
                 break;
            case ScreenState.TRANSACTION_COMPLETE:
                actions[7] = { label: 'Return to Menu', action: () => handleSideButtonPress(7) };
                break;
        }
        return actions;
    };

    const sideButtonActions = getSideButtonActions();

    const renderScreen = () => {
        switch (screen) {
            case ScreenState.BIOMETRIC_LOGIN:
                return <BiometricLoginScreen onSuccess={handleBiometricSuccess} message={message} />;
            case ScreenState.PIN_ENTRY:
                return <PinScreen pin={pin} message={message} isLoading={isLoading} />;
            case ScreenState.MENU:
                return <MenuScreen />;
            case ScreenState.WITHDRAW:
                return <WithdrawScreen onWithdraw={handleWithdraw} balance={balance} amount={amount} />;
            case ScreenState.DEPOSIT:
                return <DepositScreen amount={amount} />;
            case ScreenState.BALANCE:
                return <BalanceScreen balance={balance} user={USER_ACCOUNT} />;
            case ScreenState.TRANSACTION_COMPLETE:
                return <TransactionCompleteScreen status={transactionStatus} message={message} balance={balance} />;
            default:
                return <BiometricLoginScreen onSuccess={handleBiometricSuccess} message="An error occurred. Please restart." />;
        }
    };

    return (
        <div className="bg-gray-900 flex items-center justify-center min-h-screen p-4 font-sans select-none">
            <div className="w-[850px] bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-6 space-y-4 border-b-8 border-slate-950 flex flex-col">
                <div className="flex justify-center items-center gap-4">
                    <Logo className="w-16 h-16 text-cyan-400" />
                    <h1 className="text-4xl font-bold text-cyan-300 tracking-wider">Faraz Ahmed Bank</h1>
                </div>

                <div className="bg-slate-900/50 rounded-lg p-6 flex-grow flex items-center justify-center gap-6 shadow-inner">
                    <div className="flex flex-col gap-6">
                       {sideButtonActions.slice(0, 4).map((action, i) => <SideButton key={`left-${i}`} onClick={action?.action} />)}
                    </div>

                    <div className="w-[400px] h-[500px] bg-black p-1.5 rounded-md shadow-lg">
                        {renderScreen()}
                    </div>

                    <div className="flex flex-col gap-6">
                        {sideButtonActions.slice(4, 8).map((action, i) => <SideButton key={`right-${i}`} onClick={action?.action} />)}
                    </div>
                </div>

                <div className="bg-slate-900/50 rounded-lg p-6 flex gap-6 items-start shadow-inner relative">
                    <div className="flex-1 space-y-6 mt-2">
                        <div className="bg-slate-700/50 p-4 rounded-lg shadow-md">
                            <p className="text-slate-400 text-xs font-bold mb-2 text-center tracking-wider">CARD READER</p>
                            <div className="h-4 bg-black rounded-sm shadow-inner flex items-center justify-end pr-2 border-t border-gray-600">
                                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_theme(colors.green.400)]"></div>
                            </div>
                        </div>
                        <div className="bg-slate-700/50 p-4 rounded-lg shadow-md h-[5.5rem] overflow-hidden">
                            <p className="text-slate-400 text-xs font-bold mb-2 text-center tracking-wider">RECEIPT</p>
                            <div className="h-2 w-full bg-black rounded-sm shadow-inner border-t border-gray-600 relative">
                                {receiptData && <Receipt data={receiptData} />}
                            </div>
                        </div>
                    </div>

                    <div className="w-[250px]">
                        <Keypad
                            onKeyPress={handleKeyPress}
                            onBackspace={handleBackspace}
                            onClear={handleClear}
                            onSubmit={handleSubmit}
                        />
                    </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-lg flex items-center justify-center shadow-inner">
                    <div className="w-4/5 h-8 bg-black rounded-md shadow-inner border-t-2 border-gray-700"></div>
                </div>
            </div>
        </div>
    );
};

export default App;