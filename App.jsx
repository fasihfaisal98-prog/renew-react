import Card from '../components/card'
const App = () => { 
 const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/3840px-Google_Favicon_2025.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hour",
    location: "Karachi, Pakistan",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqwNmXAaGZwBgAsWJl9_WD6dpSfrudnD1b7g&s",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$48/hour",
    location: "Lahore, Pakistan",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkQZwfIF1UdjlMBtjg4fmlfdGU0suXMgG5qA&s",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hour",
    location: "Islamabad, Pakistan",
  },
  {
    brandLogo: "https://cdn-icons-png.flaticon.com/512/0/747.png",
    companyName: "Apple",
    datePosted: "3 weeks ago",
    post: "iOS Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$60/hour",
    location: "Karachi, Pakistan",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSizQq7KJ5NDbGjh-4wklylfJ9hAaOJ5vBtJA&s",
    companyName: "Netflix",
    datePosted: "1 week ago",
    post: "UI/UX Designer",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Lahore, Pakistan",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20210729021049",
    companyName: "Microsoft",
    datePosted: "8 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$58/hour",
    location: "Rawalpindi, Pakistan",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVEu8tfOJpA-vMjPqyI2gEyaDjTaI7tSJFzQ&s",
    companyName: "NVIDIA",
    datePosted: "4 weeks ago",
    post: "AI Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Karachi, Pakistan",
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/020/336/484/small/tesla-logo-tesla-icon-transparent-png-free-vector.jpg",
    companyName: "Tesla",
    datePosted: "6 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$52/hour",
    location: "Faisalabad, Pakistan",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/8/87/Adobe_logo.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    companyName: "Adobe",
    datePosted: "10 weeks ago",
    post: "Graphic Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$35/hour",
    location: "Lahore, Pakistan",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlJIOGtHi6yLhWs9gI0Bz1T83KoUzuqCQ7IQ&s",
    companyName: "Uber",
    datePosted: "12 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$46/hour",
    location: "Karachi, Pakistan",
  },
];
  return (
    <div className='parent'>
      {jobOpenings.map(function(elem , idx){
       
      return <div key={idx}>

    
      <Card comapny = {elem.companyName} post = {elem.post} 
      posted = {elem.datePosted} tag1 = {elem.tag1} tag2 = {elem.tag2} pay={elem.pay} 
      location = {elem.location} logo = {elem.brandLogo} />
  </div>

  })}
        
    </div>
  )
}

export default App