import React from 'react'
import Button from './ui/component/Button'
import Button2 from './ui/component/Button2'

function App() {
  return (
    <>
        <header className="flex justify-between px-20 py-7 items-center shadow-2xl border-2 border-blue-500">
            <div className="flex gap-4 text-blue-500">
                <a href="">☰</a>
                <a href="">Home</a>
                <a href="">About</a>
                <a href="">Services</a>
                <a href="">Contact</a>
            </div>
            <div className="flex gap-5">

            <Button
                text={"Log In"}
                text2={"Log In"}
            />
            <Button
                text={"Sign Up"}
                text2={"Sign Up"}
            />
            </div>
            
        </header>
    </>
  )
}

export default App
