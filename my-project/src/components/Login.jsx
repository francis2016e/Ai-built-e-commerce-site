import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [state, setState] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("client");
  const navigate = useNavigate();


    const {setShowUserLogin,setUser, login} = useAppContext();


    const handleSubmit = (e) => {
        e.preventDefault();
        setUser({
            email: "goodman@DafTransfer.com",
            name: "Goodman",
        })
        login(username, role);
       navigate(role === "admin" ? "/admin-dashboard" : "/client-dashboard");
        setShowUserLogin(false);
    }

    return (
      <div onClick={()=>setShowUserLogin(false)} className="fixed top-0 py-20 bottom-0 left-0 right-0 z-30 flex items-center text-sm text-gray-600 bg-black/50">
        
        <form onSubmit={handleSubmit} onClick={(e)=>e.stopPropagation()} className="flex flex-col gap-4  m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl border border-gray-200 bg-white">
            <p className="text-2xl font-medium m-auto">
                <span className="text-indigo-500">User</span> {state === "login" ? "Login" : "Sign Up"}
            </p>
            {state === "register" && (
                <div className="w-full">
                    <p>Name</p>
                    <input onChange={(e) => setUsername(e.target.value)} value={username} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500" type="text" required />
                </div>
            )}
            <div className="w-full ">
                <p>Email</p>
                <input onChange={(e) => setEmail(e.target.value)} value={email} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500" type="email" required />
            </div>
            <div className="w-full ">
                <p>Password</p>
                <input onChange={(e) => setPassword(e.target.value)} value={password} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500" type="password" required />
            </div>
            {state === "register" ? (
                <p>
                    Already have account? <span onClick={() => setState("login")} className="text-indigo-500 cursor-pointer">click here</span>
                </p>
            ) : (
                <p>
                    Create an account? <span onClick={() => setState("register")} className="text-indigo-500 cursor-pointer">click here</span>
                </p>
            )}
             <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-emerald-500"
        >
          <option value="client">Client</option>
          <option value="admin">Admin</option>
        </select>
            <button className="bg-indigo-500 mt-10 hover:bg-indigo-600 transition-all text-white w-full py-2 rounded-md cursor-pointer">
                {state === "register" ? "Create Account" : "Login"}
            </button>
        </form>
      </div>
    );
};

export default Login;