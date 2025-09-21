import Link from "next/link"
import { LoginForm } from "@/components/auth/login-form"
import { MessageCircle, Shield, Zap, Users } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20">
        {/* Animated gradient orbs */}
        <div className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r from-purple-400/15 to-pink-400/15 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-r from-indigo-400/25 to-blue-400/25 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-primary/20 rotate-45 animate-bounce animation-delay-500"></div>
        <div className="absolute bottom-1/3 left-1/4 w-6 h-6 bg-purple-500/20 rounded-full animate-bounce animation-delay-1500"></div>
        <div className="absolute top-3/4 right-1/3 w-3 h-3 bg-blue-500/30 rotate-12 animate-bounce animation-delay-3000"></div>
        
        {/* Floating auth-related icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Shield className="absolute top-20 left-20 h-8 w-8 text-green-500/20 animate-float animation-delay-1000" />
          <Users className="absolute bottom-32 right-32 h-6 w-6 text-blue-500/20 animate-float animation-delay-2000" />
          <MessageCircle className="absolute top-1/2 left-16 h-10 w-10 text-primary/20 animate-float animation-delay-1500" />
          <Zap className="absolute bottom-1/4 right-20 h-7 w-7 text-yellow-500/20 animate-float animation-delay-2500" />
        </div>
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div className="h-full w-full" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(99, 102, 241, 0.5) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
            animation: 'moveGrid 25s linear infinite'
          }}></div>
        </div>
      </div>
      
      {/* Main content with backdrop blur */}
      <div className="relative z-10 min-h-screen backdrop-blur-sm bg-background/10 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          {/* Header */}
          <div className="text-center space-y-2 mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <MessageCircle className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">TicketPro</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground">Welcome Back</h1>
            <p className="text-muted-foreground">Sign in to your account to continue</p>
          </div>
          
          <LoginForm />
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/register" className="text-primary hover:underline font-medium">
                Create one here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
