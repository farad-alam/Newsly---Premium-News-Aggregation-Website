import React from 'react'
import Subscription from '../Subscription/Subscription';
import Statics from './sections/Statics';
import PricingSectionCards from './sections/PricingSec';

function Home() {
  return (
    <>
      <div>Home</div>
      <Statics></Statics>
      <PricingSectionCards></PricingSectionCards>
    </>
  );
}

export default Home