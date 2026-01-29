import { useState } from 'react'
import '../styles/DailyChallenge.css'

interface Challenge {
    id: number
    name: string
    exercise: string
    reps: string
    difficulty: string
    emoji: string
    completed: boolean
}

const CHALLENGES: Challenge[] = [
    {
        id: 1,
        name: 'Liegestütze Challenge',
        exercise: 'Liegestütze',
        reps: '20 Reps',
        difficulty: 'Mittel',
        emoji: '💪',
        completed: false
    },
    {
        id: 2,
        name: 'Kniebeugen Challenge',
        exercise: 'Kniebeugen',
        reps: '30 Reps',
        difficulty: 'Anfänger',
        emoji: '🦵',
        completed: false
    },
    {
        id: 3,
        name: 'Plank Challenge',
        exercise: 'Plank Hold',
        reps: '60 Sekunden',
        difficulty: 'Schwer',
        emoji: '🏋️',
        completed: false
    },
    {
        id: 4,
        name: 'Burpees Challenge',
        exercise: 'Burpees',
        reps: '15 Reps',
        difficulty: 'Schwer',
        emoji: '🔥',
        completed: false
    },
    {
        id: 5,
        name: 'Lauf Challenge',
        exercise: 'Joggen',
        reps: '5km oder 30 Min',
        difficulty: 'Mittel',
        emoji: '🏃',
        completed: false
    }
]

export default function DailyChallenge() {
    const [challenges, setChallenges] = useState(CHALLENGES)
    const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null)

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'Anfänger': return '#00D084'
            case 'Mittel': return '#FFB300'
            case 'Schwer': return '#FF006E'
            default: return '#666'
        }
    }

    const toggleComplete = (id: number) => {
        setChallenges(prev =>
            prev.map(c => c.id === id ? { ...c, completed: !c.completed } : c)
        )
    }

    const completedCount = challenges.filter(c => c.completed).length

    return (
        <div className="challenge-card">
            <div className="challenge-header">
                <h2>🔥 Tägliche Challenge</h2>
                <div className="challenge-progress">
                    <span>{completedCount}/{challenges.length} abgeschlossen</span>
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${(completedCount / challenges.length) * 100}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            <div className="challenges-list">
                {challenges.map(challenge => (
                    <div
                        key={challenge.id}
                        className={`challenge-item ${challenge.completed ? 'completed' : ''}`}
                    >
                        <input
                            type="checkbox"
                            checked={challenge.completed}
                            onChange={() => toggleComplete(challenge.id)}
                        />
                        <div className="challenge-content" onClick={() => setSelectedChallenge(challenge)}>
                            <div className="challenge-emoji">{challenge.emoji}</div>
                            <div className="challenge-details">
                                <h3>{challenge.name}</h3>
                                <p>{challenge.exercise} - {challenge.reps}</p>
                            </div>
                            <span
                                className="difficulty-badge"
                                style={{ borderColor: getDifficultyColor(challenge.difficulty) }}
                            >
                                {challenge.difficulty}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {selectedChallenge && (
                <div className="challenge-modal" onClick={() => setSelectedChallenge(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setSelectedChallenge(null)}>✕</button>
                        <div className="modal-emoji">{selectedChallenge.emoji}</div>
                        <h2>{selectedChallenge.name}</h2>
                        <div className="modal-info">
                            <p><strong>Übung:</strong> {selectedChallenge.exercise}</p>
                            <p><strong>Wiederholungen:</strong> {selectedChallenge.reps}</p>
                            <p><strong>Schwierigkeitsgrad:</strong> {selectedChallenge.difficulty}</p>
                        </div>
                        <button
                            className="btn btn-primary"
                            onClick={() => {
                                toggleComplete(selectedChallenge.id)
                                setSelectedChallenge(null)
                            }}
                        >
                            {selectedChallenge.completed ? '✓ Abgeschlossen' : 'Als abgeschlossen markieren'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
