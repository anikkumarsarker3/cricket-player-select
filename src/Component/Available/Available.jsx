import React, { use } from 'react';

import PlayerCard from '../Player_card/PlayerCard';

const Available = ({ playerPromise, availAbleBalance, setavailAbleBalance, purchesPlayer, setPurchesPlayer }) => {
    const players = use(playerPromise)
    // console.log(players)
    return (
        <div className='max-w-[1220px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4'>

            {
                players.map(player => <PlayerCard setPurchesPlayer={setPurchesPlayer} purchesPlayer={purchesPlayer} player={player} availAbleBalance={availAbleBalance} setavailAbleBalance={setavailAbleBalance}></PlayerCard>)
            }

        </div>
    );
};

export default Available;