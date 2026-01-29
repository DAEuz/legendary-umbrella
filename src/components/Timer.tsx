import { useState, useEffect } from 'react'
import '../styles/Timer.css'

export default function Timer() {
    const [minutes, setMinutes] = useState('5')
    const [seconds, setSeconds] = useState('0')
    const [totalSeconds, setTotalSeconds] = useState(0)
    const [isRunning, setIsRunning] = useState(false)

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>
        interval = setInterval(() => {
            setTotalSeconds(prev => {
                if (prev <= 1) {
                    setIsRunning(false)
                    return 0
                }
                return prev - 1
            })
        }, 1000)
    }
        return () => clearInterval(interval)
}, [isRunning, totalSeconds])

useEffect(() => {
    const mins = Math.floor(totalSeconds / 60)
    const secs = totalSeconds % 60
    setMinutes(mins.toString().padStart(2, '0'))
    setSeconds(secs.toString().padStart(2, '0'))
}, [totalSeconds])

const handleSetTime = () => {
    const total = parseInt(minutes || '0') * 60 + parseInt(seconds || '0')
    setTotalSeconds(total)
}

const handleStart = () => {
    if (totalSeconds > 0) {
        setIsRunning(true)
    }
}

const handlePause = () => {
    setIsRunning(false)
}

const handleReset = () => {
    setIsRunning(false)
    setTotalSeconds(0)
    setMinutes('5')
    setSeconds('0')
}

return (
    <div className="timer-card">
        <h2>⏱️ Workout Timer</h2>

        <div className="timer-display">
            {minutes}:{seconds}
        </div>

        <div className="timer-inputs">
            <div className="input-group">
                <label>Min:</label>
                <input
                    type="number"
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value)}
                    disabled={isRunning}
                    min="0"
                    max="99"
                />
            </div>
            <div className="input-group">
                <label>Sec:</label>
                <input
                    type="number"
                    value={seconds}
                    onChange={(e) => setSeconds(e.target.value)}
                    disabled={isRunning}
                    min="0"
                    max="59"
                />
            </div>
        </div>

        <div className="timer-buttons">
            {!isRunning ? (
                <>
                    <button className="btn btn-primary" onClick={handleStart}>
                        Starten
                    </button>
                    <button className="btn btn-secondary" onClick={handleSetTime}>
                        Setzen
                    </button>
                </>
            ) : (
                <button className="btn btn-warning" onClick={handlePause}>
                    Pause
                </button>
            )}
            <button className="btn btn-danger" onClick={handleReset}>
                Reset
            </button>
        </div>
    </div>
)
}
