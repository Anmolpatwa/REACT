import React from 'react'

export const Card = (props) => {


  return (
    <div className="card">
        <div>
          <div className="top">
          <img className="image" src={props.brandLogo}/>
          
          <button className='btnup'>Save</button>
        </div>

        <div className="center">
          <h3>{props.companyName}
            <span>{props.datePosted}</span>
          </h3>
          <h2>{props.post}</h2>
          <div className='tag'>
            <h4>{props.tag}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
        </div>

        <div className="bottom">
          <div className='bt'>
            <div>
              <h3>${props.pay}/hr</h3>
              <p>{props.location}</p>
            </div>
            <button className='btndn'>Apply now</button>
          </div>

        </div>

      </div>
  )
}
