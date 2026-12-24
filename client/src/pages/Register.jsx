import api from '@/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        try {
            const result = await api.post("/api/auth/signup", {name, email, password})
            // console.log(result)  
        } catch (error) {
            // console.log(error)
            setError(error.response?.data?.message || "Registration failed. Please try again")
        }finally {
            setEmail("")
            setName("")
            setPassword("")
            setLoading(false)
        }
    }


  return (
    <div className='flex min-h-screen items-center justify-center p-4 bg-gray-200 text-white sm:p-6'>
        <Card className='w-full max-w-lg gap-0 overflow-hidden rounded-2xl border-[#292929] bg-[#171717] py-0 sm:rounded-2xl'> 
            <CardHeader className="p-5 sm:p-8">
                <div className='flex items-start justify-between gap-3'>
                    <div className='min-w-0'>
                        <CardTitle className="text-xl text-white font-medium sm:text-2xl">
                            Create New Account
                        </CardTitle>
                        <CardDescription className="mt-2 text-sm leading-6 text-gray-400 sm:text-base sm:leading-7">
                            Enter your name , email and password below to create new account
                        </CardDescription>
                    </div>
                    <Link to="/login" className='shrink-0 text-sm font-medium text-white hover:underline sm:text-base'>
                        Sign In
                    </Link>

                </div>
            </CardHeader>

            <CardContent className="px-5 pb-5 sm:px-8 sm:pb-8">
                <form onSubmit={handleSubmit} className='space-y-5 sm:space-y-6'>
                    <div className='space-y-2'>
                        <Label htmlFor="name" className="text-sm px-1.5 text-white sm:text-base">
                            Name
                        </Label>
                        <Input id="name"
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                        placeholder="Your name"
                        required
                        className="h-12 rounded-xl border-2 border-[#404040] bg-[#202020] text-sm text-white sm:h-14 sm:text-base"
                        /> 
                    </div>
                     <div className='space-y-2'>
                        <Label htmlFor="email" className="text-sm px-1.5 text-white sm:text-base">
                            Email
                        </Label>
                        <Input id="email"
                        type="email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        placeholder="abc@gmail.com"
                        required
                        className="h-12 rounded-xl border-2 border-[#404040] bg-[#202020] text-sm text-white sm:h-14 sm:text-base"
                        /> 
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor="password" className="text-sm px-1.5 text-white sm:text-base">
                            Password
                        </Label>
                        <Input id="password"
                        type="password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        placeholder="*********"
                        required
                        className="h-12 rounded-xl border-2 border-[#404040] bg-[#202020] text-sm text-white sm:h-14 sm:text-base"
                        /> 
                    </div>

                    <div className='-mx-5 border-t border-[#353535] px-5 pt-5 sm:-mx-8 sm:px-8 sm:pt-8'>
                        {error && (
                            <p className='text-sm text-red-400 role="alert'>{error}</p>
                        )}
                        <Button disabled={loading} type="submit" className="h-12 w-full rounded-xl bg-white text-sm text-black hover:bg-gray-200 sm:h-14 sm:text-base cursor-pointer">
                           { loading ? "Creating..." : "Register"}
                        </Button>
                    </div>
                </form>

            </CardContent>
        </Card>
    </div>
  )
}

export default Register