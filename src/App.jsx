
import { Suspense, useState } from 'react'
import './App.css'
import Available from './Component/Available/Available'
import Navbar from './Component/Navbar/Navbar'
import Selected from './Component/Seleted/Selected'
const playerPromise = fetch('/players.json')
  .then(res => res.json())

function App() {
  const [availAbleBalance, setavailAbleBalance] = useState(6000000000);
  const [toggle, setToggle] = useState(true);
  const [purchesPlayer, setPurchesPlayer] = useState([]);

  return (
    <>
      <Navbar availAbleBalance={availAbleBalance}></Navbar>
      <div className='max-w-[1220px] mx-auto flex justify-between items-center my-3'>
        <h2>{toggle === true ? "Availavaile players" : `Selected players${purchesPlayer.length}/ 6`}</h2>
        <div className='border rounded-2xl'>
          <button onClick={() => setToggle(true)} className={`p-4 ${toggle === true ? "bg-yellow-300" : ""} rounded-l-2xl`}>Available</button>
          <button onClick={() => setToggle(false)} className={`p-4 ${toggle === false ? "bg-yellow-300" : ""} rounded-r-2xl`}>Selected: <span>({purchesPlayer.length})</span></button>
        </div>
      </div>
      {
        toggle === true ? <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>

          <Available setPurchesPlayer={setPurchesPlayer} purchesPlayer={purchesPlayer} playerPromise={playerPromise} availAbleBalance={availAbleBalance} setavailAbleBalance={setavailAbleBalance}></Available>
        </Suspense> : <Selected purchesPlayer={purchesPlayer}></Selected>
      }



    </>
  )
}

export default App
