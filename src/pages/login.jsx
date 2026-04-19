import { useNavigate } from "react-router-dom";
import { authService } from "../api/authService";
import { useForm } from "../hooks/useForm";

// Common Components
import Input from "../components/common/Input";
import Button from "../components/common/Button";

export default function Login() {
  const navigate = useNavigate();

  // Integrated Form Validation Hook
  const { values, errors, isSubmitting, handleChange, handleSubmit, setErrors } = useForm({
    initialValues: { email: "", password: "" },
    validationRules: {
      email: { 
        required: true, 
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 
        message: "Format email tidak valid" 
      },
      password: { required: true, minLength: 6 }
    },
    onSubmit: async (data) => {
      try {
        await authService.login(data);
        navigate("/dashboard");
      } catch (err) {
        // Handle API error in form
        setErrors({ form: err.message });
      }
    }
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-6 font-sans">
      <div className="w-full max-w-md">
        {/* LOGO AREA */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-3xl shadow-2xl shadow-blue-200 mb-6 transform rotate-12 transition-transform hover:rotate-0 duration-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Selamat Datang</h1>
          <p className="text-slate-500 mt-2 font-medium">Masuk untuk mengelola paket internetmu</p>
        </div>

        {/* LOGIN CARD */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(8,112,184,0.07)] border border-gray-50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-400 to-indigo-600"></div>
          
          <form onSubmit={handleSubmit} className="space-y-7">
            {/* Component Reuse: Custom Input with Validation */}
            <Input
              id="email"
              name="email"
              type="email"
              label="Email Address"
              placeholder="name@company.com"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
              icon={<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12c0-1.2-.4-2.3-1.3-3.2L14.4 2.5c-.8-.8-2-.8-2.8 0L5.3 8.8C4.4 9.7 4 10.8 4 12c0 1.2.4 2.3 1.3 3.2l6.3 6.3c.8.8 2 .8 2.8 0l6.3-6.3c.9-.9 1.3-2 1.3-3.2z"/><path d="M12 16h.01"/><path d="M12 8v4"/></svg>}
            />

            <div>
              <div className="flex justify-between items-center mb-1 px-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Password</label>
                <a href="#" className="text-xs font-bold text-blue-600 hover:text-blue-800">Lupa?</a>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={values.password}
                onChange={handleChange}
                error={errors.password}
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}
              />
            </div>

            {/* Error State: Global Form Error */}
            {errors.form && (
              <div className="p-4 bg-red-50 text-red-600 text-sm font-bold rounded-2xl border border-red-100 flex items-center space-x-2 animate-shake">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span>{errors.form}</span>
              </div>
            )}

            {/* Component Reuse: Custom Button with Loading State */}
            <Button
              type="submit"
              isLoading={isSubmitting}
              className="w-full py-5 rounded-2xl text-lg tracking-tight"
            >
              Masuk Sekarang
            </Button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm font-medium text-slate-500">
              Belum punya akun?{" "}
              <a href="#" className="font-black text-blue-600 hover:text-blue-800 transition-colors">Daftar Gratis</a>
            </p>
          </div>
        </div>

        <p className="text-center text-slate-400 text-[10px] font-bold mt-12 tracking-[0.2em] uppercase opacity-60">
          &copy; 2026 E-Package Mall Premium &bull; Crafted with Love
        </p>
      </div>
    </div>
  );
}