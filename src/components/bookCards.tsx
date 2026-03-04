
import React from 'react'
import Image from 'next/image'
import { Card } from './ui/card'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { fetchBooks }  from '@/services/fetchApi'


async function BookCards({href,func}:any) {

    const books= await fetchBooks();
  return (
    <>
    <div className='grid grid-cols-3 gap-10'>
        {books.map((book:any, index:any) =>{return (
            <Card key={index} className='flex gap-6 hover:scale-[1.02] duration-200 overflow-hidden'>
                <Image src={`/book${book.id}.png`} alt='book image' width={100} height={100}></Image>

                <div className='relative w-full text-start flex flex-col gap-4'>

                    <h2 className='text-[24px] font-bold'>{book.name}</h2>
                    <p>{book.type}</p>
                    <p className={book.available ? "text-green-600" : "text-red-600"}>
                        {book.available ? "Available" : "Not Available"}</p>

                        <div className='absolute bottom-0 right-0 p-2'>
                           <Link href={"/register"}> <Button className='bg-blue-500 hover:bg-blue-600 text-white'>
                            Place an Order</Button></Link>
                        </div>
                </div>

            </Card>
        )})}
    </div>
    </>
  )
}

export default BookCards

