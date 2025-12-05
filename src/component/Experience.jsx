import React from 'react'
import experience from './data/experience.json'

const Experience = () => {
  return (
    <>
    <div className='container ex my-5' id='experience'>
        <h1>EXPERIENCE</h1>
        <p>I have gained 4 months of experience in HR, where I developed skills in recruitment, employee relations, and organizational management. This role allowed me to enhance my ability to effectively manage and support a team.</p>
        {
            experience.map((data)=>{
                return(
                    <>
                    <div key={data.id} className='ex-items text-center my-5'
                    data-aos="flip-up" data-aos-duration="1000"
                    >
                        <div className='left'>
                            <img src={`/assets/${data.imageSrc}`} alt="" />
                        </div>
                        <div className='right'>
                            <h2>{data.designation}</h2>
                            <h4>{data.company}</h4>
                            <h6>{data.year}</h6>
                        </div>
                    </div>
                    </>
                )
            })
        }
        </div></>
  )
}

export default Experience