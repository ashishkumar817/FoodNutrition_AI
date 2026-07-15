import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import RegisterForm from "../components/auth/RegisterForm";

function Register() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-50 relative flex items-center justify-center py-24 px-6 overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-blue-600/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none" />
        
        <RegisterForm />
      </div>

      <Footer />
    </>
  );
}

export default Register;