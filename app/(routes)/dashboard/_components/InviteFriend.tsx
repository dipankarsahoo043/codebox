import React from 'react'
import Image from 'next/image';
import { Button } from '@/components/ui/button';

function InviteFriend() {
  return (
    <div className='mt-8 flex flex-col items-center gap-3 p-4 border rounded-2xl bg-zinc-900'>
        <Image src="/mail.png" alt="mail" width={80} height={80} />
        <h2 className='text-3xl font-game'>Invite Friend</h2>
        <p className='font-game'>Having Fun? SHare the love with a friend ! Enter an email and we will send them a personal invite.</p>
        <div className='flex gap-2 items-center mt-5'>
            <input placeholder='Enter Invitee Email' className='min-w-sm'/>
            <Button variant={'pixel'} className='font-game'>Invite</Button>
        </div>
    </div>
  )
}

export default InviteFriend