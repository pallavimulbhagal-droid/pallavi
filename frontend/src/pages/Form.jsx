import { useState } from "react";
function Form() {
    const [name, setName]=useState("");
    return(
        <>
        <input
          type="text"
          placeholder="Enter name"
          onChange={(e) => setName(e.target.value)}
          />
          <hr />
          <input type="Password" placeholder=" Enter Number"/>
            <hr />
          <input type="email" placeholder="Enter your email"/>
          <p> your name: {name}</p> 
        </>
    );
}
export default Form;