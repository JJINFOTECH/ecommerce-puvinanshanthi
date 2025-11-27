"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "@/redux/action/authAction";
import toast from "react-hot-toast";

export default function SignUpPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobileNumber: "",
    emailId: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  
   const images = [  "/assets/img1.png",
    "/assets/img2.png",
    "/assets/img3.png",];
  const rightImages = [ "/assets/img4.png",
    "/assets/img5.png",
    "/assets/img6.png",];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!agreedToTerms) {
    toast.error("Please agree to the terms & conditions.");
    return;
  }

  const result = await dispatch(registerUser(formData));

  if (registerUser.fulfilled.match(result)) {
    toast.success("Registration successful! Please login.");
    router.push("/pages/login");
  } else {
    toast.error("Registration failed. " + (result.payload?.message || ""));
  }
};

  return (
    <div className="min-h-screen flex items-center justify-between bg-[#f5f0e8] relative overflow-hidden">
      {/* Left Side Animated Image */}
      <div className="w-1/3 h-screen flex items-center justify-center">
        <div className="relative w-80 h-[450px] rounded-3xl overflow-hidden shadow-xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={images[currentImage]}
              src={images[currentImage]}
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 80 }}
              transition={{ duration: 1 }}
              className="absolute w-full h-full object-cover"
              alt="Left Slide"
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Center SignUp Card */}
      <div className="w-full max-w-lg mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-[#7c3aed] text-center">Sri Shanthi</h1>
        <div className="bg-white rounded-2xl shadow-lg p-10 border border-gray-100">
          <h2 className="text-2xl font-bold text-center mb-2">Sign Up</h2>
          <p className="text-center text-gray-600 mb-8">
            Join Us Today and Start Shopping!
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">First Name</label>
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  type="text"
                  placeholder="Enter your first name"
                  className="w-full px-3 py-2 border rounded-md text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Last Name</label>
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  type="text"
                  placeholder="Enter your last name"
                  className="w-full px-3 py-2 border rounded-md text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Phone Number</label>
              <input
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                type="tel"
                placeholder="Enter your phone number"
                className="w-full px-3 py-2 border rounded-md text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <input
                name="emailId"
                value={formData.emailId}
                onChange={handleChange}
                type="email"
                placeholder="Enter your email address"
                className="w-full px-3 py-2 border rounded-md text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <div className="relative">
                <input
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full px-3 py-2 border rounded-md text-sm pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <div className="flex items-start">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-1 mr-2 w-4 h-4 accent-purple-600"
              />
              <label className="text-sm text-gray-700">
                I agree to the terms & conditions and privacy policy
              </label>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="w-1/2 py-2.5 text-white font-medium rounded-md 
                bg-gradient-to-r from-[#8b5cf6] to-[#333333] 
                hover:from-[#7c3aed] hover:to-[#4a4a4a] transition-all duration-300"
              >
                {loading ? "Registering..." : "Sign Up"}
              </button>
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          </form>
        </div>
      </div>

      {/* Right Side Animated Image */}
      <div className="w-1/3 h-screen flex items-center justify-center">
        <div className="relative w-80 h-[450px] rounded-3xl overflow-hidden shadow-xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={rightImages[currentImage]}
              src={rightImages[currentImage]}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 1 }}
              className="absolute w-full h-full object-cover"
              alt="Right Slide"
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
