import React from 'react';
import swim from '../../assets/swimming.png'
import classimg from '../../assets/class.png'
import play from '../../assets/playground.png'
import bgpng from '../../assets/bg.png'


const Qzone = () => {
    return (
        <div className='bg-base-200 p-3'>
            <h2 className='font-bold mt-5'>Q-Zone</h2>
            <div className='space-y-5 flex flex-col justify-center'>
            <img src={swim} alt="" />
            <img src={classimg} alt="" />
            <img src={play} alt="" />
            <img src={bgpng} alt="" />
            </div>
        </div>
    );
};

export default Qzone;