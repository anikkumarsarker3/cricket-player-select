import React, { useState } from 'react';
import userImg from '../../assets/Group.png'
import countryFlag from '../../assets/report 1.png'

const PlayerCard = ({ player, availAbleBalance, setavailAbleBalance, purchesPlayer, setPurchesPlayer }) => {
    const handleState = (player) => {
        setavailAbleBalance(availAbleBalance - player.price)
        setToggle(true)
        setPurchesPlayer([...purchesPlayer, player])
    }
    const [toggle, setToggle] = useState(false);
    return (
        <div className="card bg-base-100 w-96 shadow-sm p-4">
            <figure>
                <img
                    className='w-full h-[300px] object-cover'
                    src={player.image}
                    alt="player name" />
            </figure>
            <div className="mt-4">
                <div className='flex' >

                    <img src={userImg} alt="" /><h2 className="card-title">{player.name}</h2>
                </div>
                <div className='flex justify-between items-center mt-4 border-b-1 p-2 border-gray-300'>
                    <div className='flex items-center gap-1.5'>
                        <img src={countryFlag} alt="" />
                        <span>{player.country}</span>
                    </div>
                    <button className='btn'>all arounder</button>
                </div>
                <div className='flex justify-between font-bold mt-3'>
                    <span>Rating</span>
                    <span>{player.rating}</span>
                </div>
                <div className='flex justify-between font-bold'>
                    <span>Left handed bat</span>
                    <span>left handed bat</span>
                </div>
                <div className='flex justify-between font-bold items-center'>
                    <div>
                        <span>Price:</span>
                        <span>{player.price}</span>
                    </div>
                    <div className="card-actions justify-end mt-5">
                        <button disabled={toggle} onClick={() => handleState(player)} className="btn">{toggle ? "Selected" : "choose Player"}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;