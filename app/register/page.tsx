import Link from "next/link"
import { RegisterForm } from "@/components/auth/register-form"
import { MessageCircle, Shield, Zap, Users, Star, CheckCircle } from "lucide-react"

export default function RegisterPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-green-900/20 dark:to-blue-900/20">
        {/* Animated gradient orbs */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-r from-blue-400/15 to-indigo-400/15 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-gradient-to-r from-indigo-400/25 to-purple-400/25 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/3 left-1/4 w-5 h-5 bg-green-500/20 rotate-45 animate-bounce animation-delay-500"></div>
        <div className="absolute bottom-1/4 right-1/4 w-4 h-4 bg-blue-500/20 rounded-full animate-bounce animation-delay-1500"></div>
        <div className="absolute top-2/3 left-1/3 w-3 h-3 bg-indigo-500/30 rotate-12 animate-bounce animation-delay-3000"></div>
        
        {/* Floating signup-related icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Star className="absolute top-32 right-20 h-8 w-8 text-yellow-500/20 animate-float animation-delay-1000" />
          <CheckCircle className="absolute bottom-40 left-32 h-6 w-6 text-green-500/20 animate-float animation-delay-2000" />
          <MessageCircle className="absolute top-2/3 right-16 h-10 w-10 text-primary/20 animate-float animation-delay-1500" />
          <Users className="absolute bottom-1/3 right-1/4 h-7 w-7 text-blue-500/20 animate-float animation-delay-2500" />
          <Shield className="absolute top-1/4 left-20 h-9 w-9 text-green-500/20 animate-float animation-delay-3000" />
        </div>
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div className="h-full w-full" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(34, 197, 94, 0.5) 1px, transparent 0)`,
            backgroundSize: '45px 45px',
            animation: 'moveGrid 30s linear infinite'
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
            <h1 className="text-3xl font-bold text-foreground">Get Started</h1>
            <p className="text-muted-foreground">Create your account and join thousands of users</p>
          </div>
          
          <RegisterForm />
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
