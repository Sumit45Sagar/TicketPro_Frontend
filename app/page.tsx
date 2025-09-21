import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  MessageCircle, 
  Users, 
  BarChart3, 
  Shield, 
  Zap, 
  Clock, 
  CheckCircle, 
  Star,
  ArrowRight,
  Headphones,
  Settings,
  TrendingUp,
  LogIn,
  UserPlus,
  Menu,
  Github,
  Twitter,
  Linkedin,
  Mail
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20">
        {/* Animated gradient orbs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-20 right-0 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-gradient-to-r from-indigo-400/25 to-blue-400/25 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-primary/20 rotate-45 animate-bounce animation-delay-500"></div>
        <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-purple-500/20 rounded-full animate-bounce animation-delay-1500"></div>
        <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-blue-500/30 rotate-12 animate-bounce animation-delay-3000"></div>
        <div className="absolute bottom-1/4 right-1/3 w-5 h-5 bg-indigo-500/20 rotate-45 animate-bounce animation-delay-2500"></div>
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div className="h-full w-full" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(99, 102, 241, 0.5) 1px, transparent 0)`,
            backgroundSize: '50px 50px',
            animation: 'moveGrid 20s linear infinite'
          }}></div>
        </div>
        
        {/* Subtle moving waves */}
        <div className="absolute inset-0 opacity-30">
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1200 800">
            <path
              d="M0,400 C300,300 600,500 1200,400 L1200,800 L0,800 Z"
              fill="url(#wave1)"
              className="animate-wave"
            />
            <path
              d="M0,500 C300,400 600,600 1200,500 L1200,800 L0,800 Z"
              fill="url(#wave2)"
              className="animate-wave-reverse"
            />
            <defs>
              <linearGradient id="wave1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(99, 102, 241, 0.1)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              <linearGradient id="wave2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.05)" />
                <stop offset="100%" stopColor="rgba(99, 102, 241, 0.05)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      
      {/* Main content with backdrop blur */}
      <div className="relative z-10 backdrop-blur-sm">
      {/* Navigation Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">TicketPro</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              {/* <Link href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link> */}
            </div>
            <div className="md:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 relative">
        {/* Floating animated icons around hero */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <MessageCircle className="absolute top-20 left-10 h-8 w-8 text-primary/20 animate-float animation-delay-1000" />
          <Users className="absolute top-40 right-20 h-6 w-6 text-blue-500/20 animate-float animation-delay-2000" />
          <BarChart3 className="absolute bottom-40 left-20 h-10 w-10 text-purple-500/20 animate-float animation-delay-1500" />
          <Shield className="absolute top-60 left-1/4 h-7 w-7 text-green-500/20 animate-float animation-delay-3000" />
          <Zap className="absolute bottom-60 right-1/3 h-9 w-9 text-yellow-500/20 animate-float animation-delay-500" />
          <Clock className="absolute top-80 right-10 h-6 w-6 text-indigo-500/20 animate-float animation-delay-2500" />
        </div>
        
        <div className="container mx-auto max-w-6xl relative">
          <div className="text-center space-y-8">
           
            
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
                Professional{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60 animate-pulse">
                  Ticketing
                </span>{" "}
                System
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Transform your customer support with our intelligent ticketing platform. 
                Streamline workflows, boost team productivity, and deliver exceptional service experiences.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/register">
                <Button size="lg" className="px-8 py-6 text-lg group">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="px-8 py-6 text-lg">
                  <LogIn className="mr-2 h-5 w-5" />
                  Sign In
                </Button>
              </Link>
            </div>

            
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-muted/30 via-muted/20 to-muted/30 backdrop-blur-sm">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2 group hover:scale-105 transition-transform duration-300">
              <div className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">10,000+</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
            <div className="space-y-2 group hover:scale-105 transition-transform duration-300">
              <div className="text-3xl font-bold text-foreground group-hover:text-green-500 transition-colors">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
            <div className="space-y-2 group hover:scale-105 transition-transform duration-300">
              <div className="text-3xl font-bold text-foreground group-hover:text-blue-500 transition-colors">24/7</div>
              <div className="text-sm text-muted-foreground">Support</div>
            </div>
            <div className="space-y-2 group hover:scale-105 transition-transform duration-300">
              <div className="text-3xl font-bold text-foreground group-hover:text-yellow-500 transition-colors">4.9★</div>
              <div className="text-sm text-muted-foreground">User Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools your team needs to deliver outstanding customer support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-105 border-muted">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Headphones className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-xl">For Customers</CardTitle>
                <CardDescription>Submit and track support requests effortlessly</CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-3">
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Create tickets in seconds</li>
                  <li>• Real-time status updates</li>
                  <li>• Multi-channel support</li>
                  <li>• Knowledge base access</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-105 border-muted">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-xl">For Agents</CardTitle>
                <CardDescription>Powerful tools to resolve tickets efficiently</CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-3">
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Smart ticket assignment</li>
                  <li>• Collaborative workflows</li>
                  <li>• Performance analytics</li>
                  <li>• Automation rules</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-105 border-muted">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BarChart3 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-xl">For Managers</CardTitle>
                <CardDescription>Comprehensive insights and control</CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-3">
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Advanced reporting</li>
                  <li>• Team performance metrics</li>
                  <li>• System configuration</li>
                  <li>• User management</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features Highlight */}
      <section className="py-20 px-4 bg-gradient-to-br from-muted/20 via-background to-muted/30 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-20 h-20 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-400/5 to-pink-400/5 rounded-full animate-pulse-slow animation-delay-1000"></div>
        </div>
        
        <div className="container mx-auto max-w-6xl relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-foreground">Why teams choose TicketPro</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 group hover:translate-x-2 transition-transform duration-300">
                  <Zap className="h-6 w-6 text-yellow-500 mt-1 flex-shrink-0 group-hover:animate-bounce" />
                  <div>
                    <h4 className="font-semibold text-foreground">Lightning Fast</h4>
                    <p className="text-muted-foreground">Average response time under 2 minutes</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 group hover:translate-x-2 transition-transform duration-300">
                  <Shield className="h-6 w-6 text-green-500 mt-1 flex-shrink-0 group-hover:animate-bounce" />
                  <div>
                    <h4 className="font-semibold text-foreground">Enterprise Security</h4>
                    <p className="text-muted-foreground">SOC 2 compliant with end-to-end encryption</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 group hover:translate-x-2 transition-transform duration-300">
                  <TrendingUp className="h-6 w-6 text-blue-500 mt-1 flex-shrink-0 group-hover:animate-bounce" />
                  <div>
                    <h4 className="font-semibold text-foreground">Scalable Platform</h4>
                    <p className="text-muted-foreground">Grows with your business from startup to enterprise</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center group hover:shadow-xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-background to-muted/50">
                <Clock className="h-8 w-8 text-primary mx-auto mb-2 group-hover:animate-spin" />
                <div className="text-2xl font-bold text-foreground">2 min</div>
                <div className="text-sm text-muted-foreground">Avg. Response</div>
              </Card>
              <Card className="p-6 text-center group hover:shadow-xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-background to-muted/50">
                <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2 group-hover:animate-pulse" />
                <div className="text-2xl font-bold text-foreground">4.9/5</div>
                <div className="text-sm text-muted-foreground">Customer Rating</div>
              </Card>
              <Card className="p-6 text-center group hover:shadow-xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-background to-muted/50">
                <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2 group-hover:animate-bounce" />
                <div className="text-2xl font-bold text-foreground">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </Card>
              <Card className="p-6 text-center group hover:shadow-xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-background to-muted/50">
                <TrendingUp className="h-8 w-8 text-blue-500 mx-auto mb-2 group-hover:animate-pulse" />
                <div className="text-2xl font-bold text-foreground">40%</div>
                <div className="text-sm text-muted-foreground">Faster Resolution</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <MessageCircle className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold text-foreground">TicketPro</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Professional ticketing system for modern teams. Built with ❤️ for customer success.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="hover:scale-110 transition-transform duration-200">
                  <Github className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="hover:scale-110 transition-transform duration-200">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="hover:scale-110 transition-transform duration-200">
                  <Linkedin className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition-colors">Features</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">API Docs</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Integrations</Link></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Contact</Link></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground transition-colors">Help Center</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Status Page</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2025 TicketPro. All rights reserved. Built with Next.js and shadcn/ui.
          </div>
        </div>
      </footer>
      </div>
    </div>
  )
}
