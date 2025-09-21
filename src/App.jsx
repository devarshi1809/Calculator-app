import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)
  const [history, setHistory] = useState([])

  // Load history from localStorage on component mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('calculatorHistory')
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory))
    }
  }, [])

  // Save history to localStorage whenever history changes
  useEffect(() => {
    localStorage.setItem('calculatorHistory', JSON.stringify(history))
    console.log('Calculator History:', history)
  }, [history])

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num))
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem('calculatorHistory')
    console.log('History cleared')
  }

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '×':
        return firstValue * secondValue
      case '÷':
        return firstValue / secondValue
      case '=':
        return secondValue
      default:
        return secondValue
    }
  }

  const handleEquals = () => {
    const inputValue = parseFloat(display)

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation)
      setDisplay(String(newValue))
      
      // Add calculation to history
      const calculation = `${previousValue} ${operation} ${inputValue} = ${newValue}`
      const newHistory = [...history, {
        id: Date.now(),
        calculation: calculation,
        timestamp: new Date().toLocaleString(),
        result: newValue
      }]
      setHistory(newHistory)
      
      setPreviousValue(null)
      setOperation(null)
      setWaitingForOperand(true)
    }
  }

  const showHistory = () => {
    console.log('=== Calculator History ===')
    if (history.length === 0) {
      console.log('No calculations in history')
    } else {
      history.forEach((item, index) => {
        console.log(`${index + 1}. ${item.calculation} (${item.timestamp})`)
      })
    }
    console.log('========================')
  }

  return (
    <div className="calculator">
      <div className="display">
        <div className="display-value">{display}</div>
      </div>
      
      <div className="buttons">
        <button className="button function" onClick={clear}>C</button>
        <button className="button function" onClick={() => setDisplay(display.slice(0, -1) || '0')}>⌫</button>
        <button className="button operator" onClick={() => performOperation('÷')}>÷</button>
        <button className="button operator" onClick={() => performOperation('×')}>×</button>
        
        <button className="button number" onClick={() => inputNumber(7)}>7</button>
        <button className="button number" onClick={() => inputNumber(8)}>8</button>
        <button className="button number" onClick={() => inputNumber(9)}>9</button>
        <button className="button operator" onClick={() => performOperation('-')}>-</button>
        
        <button className="button number" onClick={() => inputNumber(4)}>4</button>
        <button className="button number" onClick={() => inputNumber(5)}>5</button>
        <button className="button number" onClick={() => inputNumber(6)}>6</button>
        <button className="button operator" onClick={() => performOperation('+')}>+</button>
        
        <button className="button number" onClick={() => inputNumber(1)}>1</button>
        <button className="button number" onClick={() => inputNumber(2)}>2</button>
        <button className="button number" onClick={() => inputNumber(3)}>3</button>
        <button className="button equals" onClick={handleEquals} rowSpan="2">=</button>
        
        <button className="button number zero" onClick={() => inputNumber(0)}>0</button>
        <button className="button number" onClick={inputDecimal}>.</button>
      </div>
      
    </div>
  )
}

export default App