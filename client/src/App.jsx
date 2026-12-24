import { Navigate, Route, Routes, useNavigate } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import { Card , CardContent, CardDescription, CardHeader, CardTitle} from "./components/ui/card"
import { Sparkles } from "lucide-react"
import { Button } from "./components/ui/button"
import { useState } from "react"

function Authscreen(){
  const navigate = useNavigate()
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md">
       <CardHeader className="flex flex-col items-center text-center">
        <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-gray-800">
          <Sparkles className="size-6" />
        </div>
        <CardTitle className="text-2xl">
          Welcome to ContentAI
        </CardTitle>
        <CardDescription>
          Sign in or create an account to start generating content.
        </CardDescription>
       </CardHeader>

        <CardContent className="grid gap-3">
          <Button onClick={()=>navigate("/login")} className="w-full bg-gray-800">
            Login
          </Button>
          <Button onClick={()=>navigate("/register")} variant="outline" className="w-full ">
            Create Account
          </Button>
        </CardContent>
        
      </Card>
    </div>
  )
}

function App() {
  const [user, setUser] = useState(null)

  return (
    <>
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Authscreen/> }/>
      <Route path="/login" element={ user ? <Navigate to="/dashboard"/> : <Login onLogin={setUser}/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
    </Routes>
    
    </>
  )
}

export default App