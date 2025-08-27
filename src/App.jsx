import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Login } from "./components/onchange/index.jsx"
import { TextMirror } from "./components/text-mirror/index.jsx"
import './App.css'
import { CharCounter } from './components/char-counter/index.jsx'
import { TextConverter } from './components/text-converter/index.jsx'
import { Livegreeting } from './components/live-greeting/index.jsx'
import { WordCounetr } from './components/word-counter/index.jsx'
import { Password } from './components/password-strength-checker/index.jsx'
function App() {
  return (
    <>
      {/* <Login />  */}
      <TextMirror />
      <CharCounter/>
      <TextConverter/>
      <Livegreeting/>
      <WordCounetr/>
      <Password/>
    </>
  )
}

export default App
