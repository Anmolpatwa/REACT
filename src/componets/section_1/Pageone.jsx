import React from 'react'
import Rightcontent from './Rightcontent'
import Leftcontent from './leftcontent'

const Pageone = () => {
  return (
    <div className='py-10 h-[90vh] flex items-center gap-10 px-18 '>
        <Leftcontent/>
        <Rightcontent/>

    </div>
  )
}

export default Pageone