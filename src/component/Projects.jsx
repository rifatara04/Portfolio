import React from 'react';
import projects from './data/projects.json'

const Projects = () => {
  return (
    <div className="container projects MY-3" id='projects'>
        <h1>PROJECTS</h1>
        <div className="row d-flex justify-content-center align-content-center my-5">
          {projects.map((data)=>(
            <>
          <div key={data.id} className="my-4 col-ms-6 col-md-4 col-lg-3 mx-4">
          <div className="card bg-dark text-light"
          data-aos="flip-right"
          data-aos-duration="1000"
          style={{width: '18rem', border:"1px solid rgb(117, 22, 97)", boxShadow:"5px 5px 10px 10px rgba(187, 26, 107, 0.5)", }}
          >
            <div className="img d-flex justify-content-center align-content-center p-3">
            <img src={`/assets/${data.imageSrc}`} className="card-img-top" alt="..."
            style={{
              width:"250px",
              height:"200px",
              border:"2px solid rgb(117, 22, 97)",
              borderRadius:"10px"
            }}/>
            </div>

            <div className="card-body text-center">
            <h5 className="card-title">{data.title}</h5>
            <p className="card-text">{data.description}</p>
            <a href={`/assets/${data.project}`} className="btn btn-primary">Demo</a>
          </div>
        </div>
          </div>
          </>
        ))}
        </div>
      
    </div>
  )
}

export default Projects
