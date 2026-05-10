import React from 'react'

function User(props) {
  return (
    <div>
        <h1>{props.name}</h1>
        <p>Age: {props.age}</p>
        <p>Education: {props.education}</p>
    </div>
  )
}

export default User