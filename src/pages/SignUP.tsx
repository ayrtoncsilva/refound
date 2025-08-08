import { useState } from "react";
import { Input } from "../components/Input"
import { Button } from "../components/Button"


export function SignUp() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function onSubmit(e:React.FormEvent ){
    console.log({email, password});
  }

return (
  <form onSubmit={onSubmit} className="w-full flex flex-col gap-4">
    <Input 
      required 
      legend="Name" 
      placeholder="Digite teu nome"
      onChange={(e)=> setName(e.target.value)} 
    />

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
      placeholder="Digite uma senha"
      onChange={(e)=> setPassword(e.target.value)} 
    />

    <Input 
      required 
      legend="Confirmação da Senha" 
      type="password" 
      placeholder="Repita a senha"
      onChange={(e)=> setPasswordConfirm(e.target.value)} 
    />

    <Button type="submit" isLoading={isLoading}>
      Cadastrar
    </Button>

    <a href="/" className="text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear">
    Já tem uma conta? Faça login
    </a>
  </form>
  )
}