import React from 'react'
import { Button } from '@/components/ui/button'
import  BookCards  from '@/components/bookCards'

function orderPage() {

    const btnFunc = () =>{
        
    }
  return (
    <>
    <div className='flex justify-between items-center text-white'>
   <h1 className="text-4xl font-bold text-center mb-8">Confirm your Order</h1>

    </div>

    <div>
        <Button>View Your Orders</Button>
    </div>

    <BookCards href={"#!"} func={btnFunc}/>
    </>
  )
}

export default orderPage