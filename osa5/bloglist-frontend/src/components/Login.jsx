import { TextField, Button } from '@mui/material'

const LoginForm = ({
  handleSubmit,
  handleUsernameChange,
  handlePasswordChange,
  username,
  password
}) => {
  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <TextField
            type='username'
            label='username'
            value={username}
            onChange={handleUsernameChange}
            style={{ marginTop: 10 }}
          /> 
        </div>
        <div>
          <TextField
            type='password'
            label='password'
            value={password}
            onChange={handlePasswordChange}
            style={{ marginTop: 10 }}
          /> <br />
        </div>
        <Button type='submit' variant='contained' style={{ marginTop: 10 }} >Log in </Button>
      </form>
    </div>
  )
}

export default LoginForm