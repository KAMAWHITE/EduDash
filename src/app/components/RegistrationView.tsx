import { useState, FormEvent } from "react";
import { BookOpen, Mail, Lock, User, Chrome, ArrowRight, Sparkles } from "lucide-react";
import { ThemeToggle } from "./ui/theme-toggle";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  updateProfile 
} from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase";

export function RegistrationView() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, {
          displayName: fullName
        });
      }
    } catch (err: any) {
      setError(err.message || "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setError("");
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      setError(err.message || "Google orqali kirishda xatolik");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] flex items-center justify-center px-4">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-orange-600/20 rounded-full blur-[80px] animate-bounce [animation-duration:10s]" />

      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      <div className="relative z-10 w-full max-w-5xl grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Branding Content */}
        <div className="hidden lg:flex flex-col space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="flex items-center gap-3 w-fit px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-white/80 text-sm font-medium tracking-wide">Premium Learning Experience</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl xl:text-6xl font-bold text-white tracking-tight text-balance leading-[1.1]">
              Master English <br />
              <span className="text-primary">with Precision</span>
            </h1>
            <p className="text-lg text-white/60 max-w-md leading-relaxed">
              Join thousands of students improving their vocabulary through our 
              interactive dashboard and predictive testing technology.
            </p>
          </div>

          <div className="flex flex-col gap-6 pt-4">
            {[
              "Interactive Vocabulary Units",
              "Smart Progress Tracking",
              "Advanced Prediction Tests"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-white/80 font-medium">
                <div className="h-2 w-2 rounded-full bg-primary" />
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Auth Card */}
        <div className="w-full max-w-[440px] mx-auto animate-in fade-in zoom-in duration-700">
          <div className="relative group">
            {/* Card Glow Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-orange-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
            
            <div className="relative bg-[#161616]/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 shadow-2xl">
              <div className="flex flex-col space-y-2 mb-8 text-center sm:text-left">
                <h2 className="text-3xl font-bold text-white tracking-tight">
                  {isLogin ? "Welcome Back" : "Create Account"}
                </h2>
                <p className="text-white/50 text-sm">
                  {isLogin ? "Welcome back! Please enter your details." : "Join us and start your learning journey today."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-white/80 ml-1">Full Name</Label>
                    <div className="relative group/input">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40 group-focus-within/input:text-primary transition-colors" />
                      <Input
                        id="fullName"
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/20 pl-10 h-12 focus-visible:ring-primary/50 focus-visible:border-primary transition-all"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white/80 ml-1">Email Address</Label>
                  <div className="relative group/input">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40 group-focus-within/input:text-primary transition-colors" />
                    <Input
                      id="email"
                      type="email"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/20 pl-10 h-12 focus-visible:ring-primary/50 focus-visible:border-primary transition-all"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between ml-1">
                    <Label htmlFor="password" university-title className="text-white/80">Password</Label>
                    {isLogin && <button type="button" className="text-xs text-primary/80 hover:text-primary transition-colors font-medium">Forgot Password?</button>}
                  </div>
                  <div className="relative group/input">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40 group-focus-within/input:text-primary transition-colors" />
                    <Input
                      id="password"
                      type="password"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/20 pl-10 h-12 focus-visible:ring-primary/50 focus-visible:border-primary transition-all"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium animate-in fade-in slide-in-from-top-1">
                    {error}
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base shadow-lg shadow-primary/20 transition-all active:scale-[0.98]" 
                  disabled={loading}
                >
                  {loading ? "Please wait..." : (
                    <span className="flex items-center justify-center gap-2">
                      {isLogin ? "Sign In" : "Get Started"}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  )}
                </Button>
              </form>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-widest font-semibold">
                  <span className="bg-[#161616] px-3 text-white/30">OR CONTINUE WITH</span>
                </div>
              </div>

              <Button 
                variant="outline" 
                className="w-full h-12 border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white transition-all active:scale-[0.98]" 
                onClick={handleGoogleLogin} 
                disabled={loading}
              >
                <Chrome className="mr-3 h-5 w-5 text-primary" />
                Google Account
              </Button>

              <div className="mt-8 text-center text-sm">
                <span className="text-white/40">
                  {isLogin ? "New to the platform?" : "Already have an account?"}
                </span>{" "}
                <button 
                  type="button"
                  className="text-primary hover:text-primary/80 font-bold underline-offset-4 hover:underline transition-all"
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin ? "Create an account" : "Sign in to account"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Decoration */}
      <div className="absolute bottom-8 text-white/20 text-[10px] tracking-[0.2em] uppercase font-medium">
        © 2026 Educational Platform · All Rights Reserved
      </div>
    </div>
  );
}
