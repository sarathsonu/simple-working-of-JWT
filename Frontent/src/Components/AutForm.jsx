import { useState } from "react";
import axios from "axios";

const AuthForm = ({ setToken }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);

   const handleSubmit = async () => {
    const endpoint = isLogin ? 'login' : 'register';
    try {
      const res = await axios.post(`http://localhost:5000/auth/${endpoint}`, {
        username,
        password,
      });
      if (res.data.token) setToken(res.data.token);
      alert(res.data.message || 'Success');
    } catch (err) {
      alert(err.response?.data?.error || 'Error');
    }
  };


  return (
     <div 
    //  style={{ 
    //   display: 'flex', 
    //   flexDirection: 'column', 
    //   alignItems: 'center',
    //   marginTop: '50px',
    //   backgroundColor: '#f0f0f0',
    //   padding: '20px', 
    //   borderRadius: '10px' }}
     >
      <h2 
      // style={{color: '#333'}}
      >
        {isLogin ? 'Login' : 'Register'}
        </h2>
      <input type="text"
      // style={{ width: '200px' , marginBottom: '10px' ,height: '30px', borderRadius: '5px' ,border:'none'}}
      value={username} onChange={(e) => setUsername(e.target.value)}
       placeholder="Username" /> <br />
      <input type="password" 
      // style={{ width: '200px' , marginBottom: '10px' ,height: '30px',borderRadius: '5px' ,border:'none'}}
      value={password} onChange={(e) => setPassword(e.target.value)} 
      placeholder="Password" /> <br />
      <button 
      onClick={handleSubmit}
      // style={{ marginTop: '20px' }}
      >
        {isLogin ? 'Login' : 'Register'}
      </button>
      <button 
      onClick={() => setIsLogin(!isLogin)}
      // style={{ marginLeft: '20px' , marginTop: '20px'}}
      >
        Switch to {isLogin ? 'Register' : 'Login'}
        </button>
    </div>

  );
}
export default AuthForm;