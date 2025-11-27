function Login(){
  return (
    <div>
      <h2>Inicio de Sesión</h2>
      <form style={{maxWidth:'400px',margin:'20px auto',backgroundColor:'white',padding:'20px',borderRadius:'6px'}}>
        <label>Usuario:</label>
        <input type="text" name="usuario" style={{width:'100%',padding:'8px',marginBottom:'10px'}} />
        <label>Contraseña:</label>
        <input type="password" name="password" style={{width:'100%',padding:'8px',marginBottom:'10px'}} />
        <input type="submit" value="Ingresar" style={{backgroundColor:'#0078d7',color:'white',padding:'10px',border:'none',borderRadius:'4px',cursor:'pointer'}}/>
      </form>
    </div>
  )
}

export default Login;
