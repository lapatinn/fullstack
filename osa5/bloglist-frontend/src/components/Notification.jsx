const Notification = ({ message }) => {
  if (message === null) {
    return null
  }

  return <div><strong>{message}</strong></div>
}

export default Notification