import React, { useRef, useState } from 'react';
import './App.css'


const Displaycard =({id, name, image, votes, addVote})=>{
  return(
    <div className="box">
      <img className="img" src={image || 'https://placehold.co/150x200'} alt={name} />
      <span className='name'>{name}  <br></br> {votes} votes </span>
      <button className='votebtn' onClick={() => {addVote(id)}}>Vote</button>
    </div>
  );
}

const Progressbars =({candidates})=>{
  if (candidates.length === 0) return <p>No candidates yet</p>; 
  let totalvote = candidates.reduce((sum, c)=>sum=sum+c.votes, 0);
  return(
    candidates.map((c)=>{
      let filled = 0;
      if(c.votes!==0){
         filled = (c.votes/totalvote);
      }

      return(
        <div className='progresscontainer'>
          <span className='names'>{c.name}</span>
          <div className='progress' key={c.id}> <span>{(filled*100).toFixed(1)}</span>
            <div className='progressfill' style={{height:'18px', width:filled*498}}></div>
          </div>
        </div>
      )
    })
  );
}

const Modal=({setShowWindow, addCandidates})=>{
  const [image, setImage] = useState(null);
  const [name, setName] = useState("");

  const closeAndSubmit=()=>{
    if (!name || !image) return alert("Please enter both name and image");
    addCandidates({name, image});
    setShowWindow(false);
  };

  return(
    <div className='modal'>
      <div className='popup'>
        <button className='closebtn' onClick={()=>setShowWindow(false)}>X</button>
        <p>Add a new candidate</p>
        <input type="text" placeholder='Name' className='nameinput' onChange={(e)=>setName(e.target.value)}/>
        <input type='file' className='fileinput' onChange={(e) => setImage(URL.createObjectURL(e.target.files[0]))}/>
        <button className='submitbtn' onClick={()=>closeAndSubmit()}>Submit</button>
      </div>
    </div>
  );
}

function App() {

  //const [candidates, setcandidate]= useState([{id:1, name:"John", votes:0},{id:2, name:"Jane", votes:0},{id:3, name:"Doe", votes:0}]);
  const [candidates, setcandidate] = useState([]);
  const [showWindow, setShowWindow] = useState(false);

  const addVote = (id)=>{
    setcandidate(candidates.map((c) => {
      if(c.id === id){
        return {...c, votes: c.votes + 1};
      }
      return c;
    }));
  }


  const addCandidate  = ({name, image}) =>{
    setcandidate([...candidates, {id:candidates.length+1, name:name, image:image, votes:0}]);
  }

  return (
    <div className='App'>
      <div className="Candidature">
        {candidates.map((candidate)=><Displaycard key={candidate.id} id={candidate.id} name={candidate.name} image={candidate.image} votes={candidate.votes} addVote={addVote}/>)}
        <div className='addCandidate'><button className='addbtn' onClick={()=>setShowWindow(true)}><p>+</p></button></div>
      </div>
      <div className='polllist'>
          <Progressbars candidates={candidates}/>
      </div>
      {
        showWindow?<Modal setShowWindow={setShowWindow} addCandidates={addCandidate}/>:null
      }
    </div>
  );
}

export default App;