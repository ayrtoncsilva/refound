import { useState } from "react";
import { Input } from "../components/Input"
import { Button } from "../components/Button"


export function SignIn() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function onSubmit(e:React.FormEvent ){
    console.log({email, password});
  }

return (
  <form onSubmit={onSubmit} className="w-full flex flex-col gap-4">
    <Input 
      required 
      legend="E-mail" 
      type="email" 
      placeholder="Seu email@email.com"
      onChange={(e)=> setEmail(e.target.value)} 
    />

    <Input 
      required 
      legend="Senha" 
      type="password" 
      placeholder="123456"
      onChange={(e)=> setPassword(e.target.value)} 
    />

    <Button type="submit" isLoading={isLoading}>
      Entrar
    </Button>

    <a href="/Signup" className="text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear">Criar Conta</a>
  </form>
  )
}