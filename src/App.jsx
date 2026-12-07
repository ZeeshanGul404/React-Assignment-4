import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('Hello React')
  const [result, setResult] = useState('')

  return (
    <main className="page">
      <section className="container">
        <header className="header">
          <h1>Text Case Converter</h1>
        </header>

        <div className="content">
          <input
            className="text-input"
            type="text"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />

          <div className="buttons">
            <button
              className="button"
              type="button"
              onClick={() => setResult(text.toUpperCase())}
            >
              UPPERCASE
            </button>
            <button
              className="button secondary"
              type="button"
              onClick={() => setResult(text.toLowerCase())}
            >
              lowercase
            </button>
          </div>
          <p className="result">{result}</p>
        </div>
      </section>
    </main>
  )
}

export default App
