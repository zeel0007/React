import React from 'react'
import Navbar from './Components/Navbar'
import Women from './Components/Women'
import Men from './Components/Men'


const App = () => {

  const user1 = {
    name: "zeel",
    age: 21,
    gender: "male"
  }
  const user2 = {
    name: "Abc",
    age: 20,
    gender: "female"
  }
  const user3 = {
    name: "Xyz",
    age: 8,
    gender: "male"
  }

  return (
    <div>
      {/* <Navbar title="zeel" color="red" links={['home',"about","account","contact"]}/>
        <Navbar title="zeel"  color="green" links={['home',"product","FAq","contact"]}/>
       <Navbar title="zeel" color="orange" links={['home',"services","Men","contact"]}/> */}

      {user2.gender != "female" ? <Men /> : <Women />}

    </div>
  )
}

export default App