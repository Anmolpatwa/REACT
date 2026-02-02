import React from 'react'

const Rightcard = () => {
  return (
    <div className='h-full w-full flex flex-row items-center justify-between gap-5 '>
        <div className='h-full w-80 overflow-hidden relative rounded-4xl'>
        <img className='h-full w-full object-cover' src="https://images.unsplash.com/photo-1769109004486-b9270b5654c1?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
        <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='text-xl bg-white flex justify-center items-center rounded-full h-10 w-10'>1</h2>

            <div>
                <p className='text-white text-lg leading-normal mb-10'>Lorem ipsum dolor sit amet ullam incidunt dolores quasi quas, aliquam, fugit quam accusamus ipsam culpa itaque deleniti modi? Eaque ratione beatae magnam nisi a!.</p>
                <div>
                    <button className='bg-blue-200 text-white font-medium px-7 py-3 rounded-full cursor-pointer'>Satisfied</button>
                </div>
            </div>

        </div>
    </div>
    <div className='h-full w-80 overflow-hidden relative rounded-4xl'>
        <img className='h-full w-full object-cover' src="https://images.unsplash.com/photo-1612221206260-83a2d85b80dd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D" alt="" />
        <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='text-xl bg-white flex justify-center items-center rounded-full h-10 w-10'>2</h2>

            <div>
                <p className='text-white text-lg leading-normal mb-10'>Lorem ipsum dolor sit amet ullam incidunt dolores quasi quas, aliquam, fugit quam accusamus ipsam culpa itaque deleniti modi? Eaque ratione beatae magnam nisi a!.</p>
                <div>
                    <button className='bg-blue-200 text-white font-medium px-7 py-3 rounded-full cursor-pointer'>Satisfied</button>
                </div>
            </div>

        </div>
    </div>
    <div className='h-full w-80 overflow-hidden relative rounded-4xl'>
        <img className='h-full w-full object-cover' src="https://images.unsplash.com/photo-1616812573157-8a36af6ca1ee?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIyfHx8ZW58MHx8fHx8" alt="" />
        <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='text-xl bg-white flex justify-center items-center rounded-full h-10 w-10'>3</h2>

            <div>
                <p className='text-white text-lg leading-normal mb-10'>Lorem ipsum dolor sit amet ullam incidunt dolores quasi quas, aliquam, fugit quam accusamus ipsam culpa itaque deleniti modi? Eaque ratione beatae magnam nisi a!.</p>
                <div>
                    <button className='bg-blue-200 text-white font-medium px-7 py-3 rounded-ful l cursor-pointer'>Satisfied</button>
                </div>
            </div>

        </div>
    </div>
    </div>
    
  )
}

export default Rightcard