
import { useState, useEffect } from 'react'

const Timer = () => {
    const [ seconds, setSeconds ] = useState(0)
    const [ isRunning, setIsRunning ] = useState(false)

    useEffect(() => {
        if(!isRunning) return

        const interval = setInterval(() => {
            setSeconds(prev => prev + 1)
        }, 1000)

        return () => {
            clearInterval(interval)
            console.log(`Timer cleaned up.`)
        }

    }, [ isRunning ])

    return (
        <div>
            <h2>Timer: {seconds} seconds</h2>
            <button onClick={() => setIsRunning(!isRunning)}>
                {isRunning ? 'Pause' : 'Resume'}
            </button>
            <button onClick={() => setSeconds(0)}>Reset</button>
        </div>
    )
}

export default Timer