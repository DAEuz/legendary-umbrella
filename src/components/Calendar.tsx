import { useState } from 'react'
import '../styles/Calendar.css'

interface CalendarEvent {
    date: string
    type: string
    note: string
    emoji: string
}

export default function Calendar() {
    const [currentDate, setCurrentDate] = useState(new Date())
    const [events, setEvents] = useState<CalendarEvent[]>([
        { date: new Date().toISOString().split('T')[0], type: 'workout', note: 'Cardio Session', emoji: '🏃' }
    ])
    const [showEventForm, setShowEventForm] = useState(false)
    const [selectedDate, setSelectedDate] = useState<string | null>(null)
    const [newEvent, setNewEvent] = useState({ type: 'workout', note: '' })

    const getDaysInMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
    }

    const getFirstDayOfMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
    }

    const monthName = currentDate.toLocaleString('de-DE', { month: 'long', year: 'numeric' })
    const daysInMonth = getDaysInMonth(currentDate)
    const firstDay = getFirstDayOfMonth(currentDate)

    const getEventEmoji = (type: string) => {
        const emojis: Record<string, string> = {
            workout: '💪',
            learning: '📚',
            rest: '😴',
            challenge: '🔥',
            nutrition: '🍎'
        }
        return emojis[type] || '📌'
    }

    const getEventColor = (type: string) => {
        const colors: Record<string, string> = {
            workout: '#FF006E',
            learning: '#00D084',
            rest: '#7209B7',
            challenge: '#FFA60D',
            nutrition: '#00B4D8'
        }
        return colors[type] || '#666'
    }

    const goToToday = () => {
        setCurrentDate(new Date())
    }

    const previousMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
    }

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
    }

    const getEventsForDate = (day: number) => {
        const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
        return events.filter(e => e.date === dateStr)
    }

    const handleDateClick = (day: number) => {
        const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
        setSelectedDate(dateStr)
        setShowEventForm(true)
    }

    const addEvent = () => {
        if (selectedDate && newEvent.note.trim()) {
            setEvents([...events, {
                date: selectedDate,
                type: newEvent.type,
                note: newEvent.note,
                emoji: getEventEmoji(newEvent.type)
            }])
            setNewEvent({ type: 'workout', note: '' })
            setShowEventForm(false)
            setSelectedDate(null)
        }
    }

    const days: (number | null)[] = []
    for (let i = 0; i < firstDay; i++) {
        days.push(null)
    }
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(i)
    }

    return (
        <div className="calendar-card">
            <div className="calendar-header">
                <h2>📆 Trainingskalender</h2>
            </div>

            <div className="calendar-controls">
                <button className="btn btn-secondary" onClick={previousMonth}>← Vorheriger</button>
                <button className="btn btn-primary" onClick={goToToday}>Heute</button>
                <button className="btn btn-secondary" onClick={nextMonth}>Nächster →</button>
            </div>

            <div className="month-title">{monthName}</div>

            <div className="calendar-weekdays">
                <div className="weekday">Mo</div>
                <div className="weekday">Di</div>
                <div className="weekday">Mi</div>
                <div className="weekday">Do</div>
                <div className="weekday">Fr</div>
                <div className="weekday">Sa</div>
                <div className="weekday">So</div>
            </div>

            <div className="calendar-grid">
                {days.map((day, index) => {
                    const dayEvents = day ? getEventsForDate(day) : []
                    const isToday = day === new Date().getDate() &&
                        currentDate.getMonth() === new Date().getMonth() &&
                        currentDate.getFullYear() === new Date().getFullYear()

                    return (
                        <div
                            key={index}
                            className={`calendar-day ${day ? '' : 'empty'} ${isToday ? 'today' : ''}`}
                            onClick={() => day && handleDateClick(day)}
                        >
                            {day && (
                                <>
                                    <div className="day-number">{day}</div>
                                    <div className="day-events">
                                        {dayEvents.map((event, i) => (
                                            <div
                                                key={i}
                                                className="event-dot"
                                                style={{ backgroundColor: getEventColor(event.type) }}
                                                title={event.note}
                                            >
                                                {event.emoji}
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    )
                })}
            </div>

            <div className="calendar-legend">
                <div className="legend-item">
                    <span className="legend-color" style={{ backgroundColor: '#FF006E' }}></span>
                    <span>Workout</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color" style={{ backgroundColor: '#00D084' }}></span>
                    <span>Lernen</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color" style={{ backgroundColor: '#7209B7' }}></span>
                    <span>Ruhe</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color" style={{ backgroundColor: '#FFA60D' }}></span>
                    <span>Challenge</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color" style={{ backgroundColor: '#00B4D8' }}></span>
                    <span>Ernährung</span>
                </div>
            </div>

            {showEventForm && selectedDate && (
                <div className="event-modal" onClick={() => setShowEventForm(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3>Event für {selectedDate}</h3>
                        <div className="form-group">
                            <label>Typ</label>
                            <select
                                value={newEvent.type}
                                onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                            >
                                <option value="workout">💪 Workout</option>
                                <option value="learning">📚 Lernen</option>
                                <option value="rest">😴 Ruhe</option>
                                <option value="challenge">🔥 Challenge</option>
                                <option value="nutrition">🍎 Ernährung</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Notiz</label>
                            <input
                                type="text"
                                placeholder="z.B. Cardio Session"
                                value={newEvent.note}
                                onChange={(e) => setNewEvent({ ...newEvent, note: e.target.value })}
                            />
                        </div>
                        <div className="form-buttons">
                            <button className="btn btn-primary" onClick={addEvent}>Hinzufügen</button>
                            <button className="btn btn-secondary" onClick={() => setShowEventForm(false)}>Abbrechen</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
