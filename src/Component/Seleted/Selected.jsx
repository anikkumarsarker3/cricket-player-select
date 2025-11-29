import React from 'react';
import deleteImg from '../../assets/Vector.png'
const Selected = ({ purchesPlayer }) => {
    console.log(purchesPlayer)
    return (
        <div className='max-w-[1220px] mx-auto'>
            {

                purchesPlayer.map(player => <div className='border border-gray-100 p-4 flex justify-between gap-3 items-center'>
                    <div className='flex gap-3 items-center'>
                        <img className='w-10 h-10 rounded-full' src={player.image} alt="" />
                        <div >
                            <h2 className='font-bold'>{player.name}</h2>
                            <p>{player.country}</p>
                        </div>
                    </div>
                    <img src={deleteImg} alt="" />
                </div>)
            }

        </div>
    );
};

export default Selected;