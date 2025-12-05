import React from 'react'
import education from './data/education.json'

const Education = () => {
  return (
    <>
    <div className='container edu my-5' id='education'>
        <h1>EDUCATION</h1>
        {
            education.map((data)=>{
                return(
                    <>
                    <div key={data.id} className='edu-items text-center my-5'
                    data-aos="zoom-in" data-aos-duration="1000"
                    >
                        <div className='left'>
                            <img src={`/assets/${data.imageSrc}`} alt="" />
                        </div>
                        <div className='right'>
                            <h2>{data.degree}</h2>
                            <h4>{data.institution}</h4>
                            <h5>{data.cgpa}</h5>
                            <h6>{data.year}</h6>
                            {/* <h6>{data.educations[0]}</h6>
                            <h6>{data.educations[1]}</h6> */}
                        </div>
                    </div>
                    </>
                )
            })
        }
        </div></>
  )
}

export default Education
