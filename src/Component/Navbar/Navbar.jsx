import React from 'react';
import NavLogon from "../../assets/logo.png"
import Coin from "../../assets/Coin.png"

const Navbar = ({ availAbleBalance }) => {
    return (
        <div className="navbar max-w-[1220px] mx-auto">
            <div className="flex-1">
                <a className="text-xl">
                    <img className='w-[70px]' src={NavLogon} alt="" />
                </a>
            </div>
            <div className="flex items-center gap-1.5">
                <span>{availAbleBalance}</span>
                <span>coin</span>
                <img src={Coin} alt="" />
            </div>
        </div>
    );
};

export default Navbar;