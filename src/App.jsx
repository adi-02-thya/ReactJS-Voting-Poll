import React, { useRef, useState } from 'react';
import './App.css'

const Displaycard =({id, name, votes, addVote})=>{
  return(
    <div className="box">
      <img className="img" src={`./${name}pic.jpg`} alt={name} />
      <span className='name'>{name}  <br></br> {votes} votes </span>
      <button className='votebtn' onClick={() => {addVote(id)}}>Vote</button>
    </div>
  );
}



const Progressbars =({candidates})=>{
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


function App() {
  const [candidates, setcandidate]= useState([{id:1, name:"John", votes:0},{id:2, name:"Jane", votes:0},{id:3, name:"Doe", votes:0}]);

  const addVote = (id)=>{
    setcandidate(candidates.map((c) => {
      if(c.id === id){
        return {...c, votes: c.votes + 1};
      }
      return c;
    }));
  }

  return (
    <div className='App'>
      <div className="Candidature">
        {candidates.map((candidate)=><Displaycard key={candidate.id} id={candidate.id} name={candidate.name} votes={candidate.votes} addVote={addVote}/>)}
      </div>
      <div className='polllist'>
          <Progressbars candidates={candidates}/>
      </div>
    </div>
  );
}

export default App;