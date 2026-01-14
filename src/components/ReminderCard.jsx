import React from 'react'

const ReminderCard = ({ reminder, index }) => {
  return (
    <div className="reminder-card">

         <div key={index} style={{ marginBottom: 10 }}>
          <strong>{reminder.projectName}</strong>
          <p>{reminder.description}</p>
          <small>{reminder.date}</small>
        </div>


    </div>
  )
}

export default ReminderCard