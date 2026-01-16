import React from 'react'
import { PricingTable } from '@clerk/nextjs'

function Pricing() {
  return (
    <div>
        <div className=' mt-22 text-3xl flex flex-col items-center justify-center w-full px-72'>
      <h2 className='text-4xl text-center font-game'>Pricing</h2>
      <h2 className='text-xl text-center font-game'>Join For unlimited access to all features and courses</h2>
      <PricingTable />
    </div>
    </div>
  )
}

export default Pricing