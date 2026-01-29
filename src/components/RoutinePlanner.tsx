import { useState } from 'react'
import '../styles/RoutinePlanner.css'

interface RoutineItem {
    id: number
    time: string
    activity: string
    duration: string
    type: string
    completed: boolean
}

const DEFAULT_ROUTINE: RoutineItem[] = [
    { id: 1, time: '06:00', activity: 'Aufwachen & Meditation', duration: '10 Min', type: 'mindfulness', completed: false },
    { id: 2, time: '06:15', activity: 'Frühstück', duration: '30 Min', type: 'nutrition', completed: false },
    { id: 3, time: '06:45', activity: 'Cardio Workout', duration: '30 Min', type: 'fitness', completed: false },
    { id: 4, time: '07:15', activity: 'Duschen', duration: '20 Min', type: 'wellness', completed: false },
    { id: 5, time: '12:00', activity: 'Lunch Break', duration: '60 Min', type: 'nutrition', completed: false },
    { id: 6, time: '14:00', activity: 'Lernblock', duration: '90 Min', type: 'learning', completed: false },
    { id: 7, time: '18:00', activity: 'Abendtraining', duration: '45 Min', type: 'fitness', completed: false },
    { id: 8, time: '20:00', activity: 'Entspannung & Lesen', duration: '30 Min', type: 'mindfulness', completed: false }
]

export default function RoutinePlanner() {
    const [routine, setRoutine] = useState<RoutineItem[]>(DEFAULT_ROUTINE)
    const [showAddForm, setShowAddForm] = useState(false)
    const [newItem, setNewItem] = useState({ time: '08:00', activity: '', duration: '30 Min', type: 'fitness' })

    const getTypeColor = (type: string) => {
        const colors: Record<string, string> = {
            fitness: '#FF006E',
            nutrition: '#FFA60D',
            mindfulness: '#7209B7',
            wellness: '#00B4D8',
            learning: '#00D084'
        }
        return colors[type] || '#666'
    }

    const getTypeEmoji = (type: string) => {
        const emojis: Record<string, string> = {
            fitness: '💪',
            nutrition: '🍎',
            mindfulness: '🧘',
            wellness: '🛀',
            learning: '📚'
        }
        return emojis[type] || '✓'
    }

    const toggleComplete = (id: number) => {
        setRoutine(prev =>
            prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item)
        )
    }

    const addItem = () => {
        if (newItem.activity.trim()) {
            const newId = Math.max(...routine.map(i => i.id), 0) + 1
            setRoutine([...routine, { ...newItem, id: newId, completed: false }])
            setNewItem({ time: '08:00', activity: '', duration: '30 Min', type: 'fitness' })
            setShowAddForm(false)
        }
    }

    const deleteItem = (id: number) => {
        setRoutine(routine.filter(item => item.id !== id))
    }

    const completedCount = routine.filter(item => item.completed).length

    return (
        <div className="routine-card">
            <div className="routine-header">
                <h2>📅 Meine Tagesroutine</h2>
                <div className="routine-stats">
                    <span className="stat-badge">
                        ✓ {completedCount}/{routine.length} Aktivitäten abgeschlossen
                    </span>
                </div>
            </div>

            <div className="routine-timeline">
                {routine.map((item, index) => (
                    <div
                        key={item.id}
                        className={`routine-item ${item.completed ? 'completed' : ''}`}
                    >
                        <div className="timeline-connector">
                            {index !== routine.length - 1 && <div className="connector-line"></div>}
                        </div>

                        <div className="routine-dot" style={{ backgroundColor: getTypeColor(item.type) }}>
                            <input
                                type="checkbox"
                                checked={item.completed}
                                onChange={() => toggleComplete(item.id)}
                            />
                        </div>

                        <div className="routine-content">
                            <div className="routine-time">{item.time}</div>
                            <div className="routine-activity-info">
                                <h3>{getTypeEmoji(item.type)} {item.activity}</h3>
                                <p>{item.duration}</p>
                            </div>
                            <button
                                className="delete-btn"
                                onClick={() => deleteItem(item.id)}
                            >
                                🗑️
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <button
                className="btn btn-primary add-btn"
                onClick={() => setShowAddForm(!showAddForm)}
            >
                + Neue Aktivität hinzufügen
            </button>

            {showAddForm && (
                <div className="add-form">
                    <div className="form-group">
                        <label>Zeit</label>
                        <input
                            type="time"
                            value={newItem.time}
                            onChange={(e) => setNewItem({ ...newItem, time: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Aktivität</label>
                        <input
                            type="text"
                            placeholder="z.B. Yoga Session"
                            value={newItem.activity}
                            onChange={(e) => setNewItem({ ...newItem, activity: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Dauer</label>
                        <input
                            type="text"
                            placeholder="z.B. 30 Min"
                            value={newItem.duration}
                            onChange={(e) => setNewItem({ ...newItem, duration: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Typ</label>
                        <select
                            value={newItem.type}
                            onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                        >
                            <option value="fitness">💪 Fitness</option>
                            <option value="nutrition">🍎 Ernährung</option>
                            <option value="mindfulness">🧘 Achtsamkeit</option>
                            <option value="wellness">🛀 Wellness</option>
                            <option value="learning">📚 Lernen</option>
                        </select>
                    </div>
                    <div className="form-buttons">
                        <button className="btn btn-primary" onClick={addItem}>Hinzufügen</button>
                        <button className="btn btn-secondary" onClick={() => setShowAddForm(false)}>Abbrechen</button>
                    </div>
                </div>
            )}
        </div>
    )
}
