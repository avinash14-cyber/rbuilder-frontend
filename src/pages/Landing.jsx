import React from 'react'
import './Landing.css'
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';


const Landing = () => {
  return (
    <div>
      <section id='bg1'>
        <div className='row pt-4'>
          <div className="col-4"></div>
          <div className="col-4 innerBox mt-5 py-5 border rounded text-center">
             <h3>Designed to get hired</h3>
          <h4>Your skills,your story,your next job - all in one</h4>
         <Link to={'/resumeGenerator'}> 
         <Button sx={{backgroundColor:'rgb(53,4,99)'}} variant="contained">Make your resume</Button>
         </Link>


          </div>
          <div className="col-4"></div>
         
        </div>
      </section>
      <section id='tools' className='p-5'>
        <h3>Tools</h3>
        <div className='row'>
       <div className="col-6 p-5">
        <h4>Resume</h4>
        <p>Create unlimited new resumes and easily edit them afterwards.</p>
         <h4>Cover Letters</h4>
         <p>Easily write professional cover letters.</p>
         <h4>Jobs</h4>
         <p>Automatically receive new and relevant job postings.</p>
         <h4>Applications</h4>
       <p>Effortlessly manage and track your job applications in an organized manner.</p>       
       </div>
       
       <div className="col-6">
        <img height={'500px'} width={'500px'}  src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png" alt="" />
       </div>
        </div>
      </section>
   
      <section id='bg2'>

      </section>

      {/* Testimony */}

      <section>
        <h3>Testimony</h3>
        <div className="row p-5">
         <div className="col-6">
          <h4>Trusted by professionals worldwide</h4>
          <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.
</p>
   <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.
</p>

<p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.
</p>
         </div>
         <div className="col-6">
          <div className="row">
            <div className="col-3"><img style={{height:'50px',width:'50px'}} src="https://allprodad.com/wp-content/uploads/2021/03/05-12-21-happy-people.jpg" alt="" /></div>
            <div className="col-3"><img style={{height:'50px',width:'50px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3lXnro_SEZAaruyv38kekSxo_qcrw8PQf-wKYHdneJCxKAiUUwKWrR4QPYpJ6DWM2LCM&usqp=CAU" alt="" /></div>
            <div className="col-3"><img style={{height:'50px',width:'50px'}} src="https://www.covenanthouse.org/sites/default/files/styles/805x740/public/2023-08/bipoc-youth.jpg.webp?itok=0gtkoEHM" alt="" /></div>
            <div className="col-3"><img style={{height:'50px',width:'50px'}} src="https://img.freepik.com/free-photo/shallow-focus-shot-young-black-male-grey-wall_181624-52039.jpg" alt="" /></div>
          </div>
                 <div className="row">
            <div className="col-3 my-3"><img style={{height:'50px',width:'50px'}} src="https://allprodad.com/wp-content/uploads/2021/03/05-12-21-happy-people.jpg" alt="" /></div>
            <div className="col-3 my-3"><img style={{height:'50px',width:'50px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3lXnro_SEZAaruyv38kekSxo_qcrw8PQf-wKYHdneJCxKAiUUwKWrR4QPYpJ6DWM2LCM&usqp=CAU" alt="" /></div>
            <div className="col-3 my-3"><img style={{height:'50px',width:'50px'}} src="https://www.covenanthouse.org/sites/default/files/styles/805x740/public/2023-08/bipoc-youth.jpg.webp?itok=0gtkoEHM" alt="" /></div>
            <div className="col-3 my-3"><img style={{height:'50px',width:'50px'}} src="https://img.freepik.com/free-photo/shallow-focus-shot-young-black-male-grey-wall_181624-52039.jpg" alt="" /></div>
          </div>
                 <div className="row">
            <div className="col-3 my-3"><img style={{height:'50px',width:'50px'}} src="https://allprodad.com/wp-content/uploads/2021/03/05-12-21-happy-people.jpg" alt="" /></div>
            <div className="col-3 my-3"><img style={{height:'50px',width:'50px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3lXnro_SEZAaruyv38kekSxo_qcrw8PQf-wKYHdneJCxKAiUUwKWrR4QPYpJ6DWM2LCM&usqp=CAU" alt="" /></div>
            <div className="col-3 my-3"><img style={{height:'50px',width:'50px'}} src="https://www.covenanthouse.org/sites/default/files/styles/805x740/public/2023-08/bipoc-youth.jpg.webp?itok=0gtkoEHM" alt="" /></div>
            <div className="col-3 my-3"><img style={{height:'50px',width:'50px'}} src="https://img.freepik.com/free-photo/shallow-focus-shot-young-black-male-grey-wall_181624-52039.jpg" alt="" /></div>
          </div>
         </div>
        </div>
      </section>
    </div>
  )
}

export default Landing