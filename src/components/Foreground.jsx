import React, { useRef } from 'react'
import Card from './Card'

const Foreground = () => {
    const ref = useRef(null);
    const data=[
        {
            desc:"This is a sample document description that provides an overview of the .",
            filesize:".9mb",
            close:true,
            tag:{isOpen:true,tagTitle:"Download Now",tagColor:"green"},
        },
        {
            desc:"This is a sample document description that provides an overview of the .",
            filesize:".9mb",
            close:false,
            tag:{isOpen:false,tagTitle:"Download Now",tagColor:"green"},
        },
        {
            desc:"This is a sample document description that provides an overview of the .",
            filesize:".9mb",
            close:false,
            tag:{isOpen:true,tagTitle:"Download Now",tagColor:"blue"},
        },
        {
            desc:"This is a sample document description that provides an overview of the .",
            filesize:".9mb",
            close:true,
            tag:{isOpen:false,tagTitle:"Upload",tagColor:"green"},
        }

    ];
  return (
    <div ref={ref} className='fixed top-0 left-0 z-[3] w-full h-screen flex gap-5 flex-wrap p-5'>
        {data.map((item,index)=>(
            <Card key={index} data={item} reference={ref}/>
        ))}
    </div>
  )
}

export default Foreground
