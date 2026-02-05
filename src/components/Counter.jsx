
import { useState, useEffect } from 'react'

const Counter = () => {
    const [ count, setCount ] = useState(0)
    const [ name, setName ] = useState('Guest')

    useEffect(() => {
        console.log(`Component mounted`)
    }, [])

    useEffect(() => {
        console.log(`Count: ${count}`)
    }, [ count ])

    useEffect(() => {
        console.log(`Name changed to: ${name}`)
    }, [ name ])

    return (
        <div>
            <p>Current count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
            <input 
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder='Enter your name'
            />
        </div>
    )
}

export default Counter