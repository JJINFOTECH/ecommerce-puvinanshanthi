import { useState, useEffect } from "react";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  loginUser,
  forgotPassword,
  resetPassword,
  changePassword,
} from "../redux/action/authAction";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { clearAuthMessages } from "../redux/slice/authSlice";

function Login({ onLogin }) {
  
  const [currentView, setCurrentView] = useState("login");

 
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 
  const [forgotEmail, setForgotEmail] = useState("");

 
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);


  const [currentPassword, setCurrentPassword] = useState("");
  const [changeNewPassword, setChangeNewPassword] = useState("");
  const [changeConfirmPassword, setChangeConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showChangeNewPassword, setShowChangeNewPassword] = useState(false);
  const [showChangeConfirmPassword, setShowChangeConfirmPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    loading,
    error,
    isAuthenticated,
    forgotPasswordLoading,
    forgotPasswordSuccess,
    forgotPasswordError,
    resetPasswordLoading,
    resetPasswordSuccess,
    resetPasswordError,
    changePasswordLoading,
    changePasswordSuccess,
    changePasswordError,
  } = useSelector((state) => state.auth);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter email and password!");
      return;
    }

    dispatch(loginUser({ emailId: email, password }));
  };


  const handleForgotPassword = (e) => {
    e.preventDefault();

    if (!forgotEmail) {
      toast.error("Please enter your email address!");
      return;
    }

    dispatch(forgotPassword({ emailId: forgotEmail }));
  };


  const handleResetPassword = (e) => {
    e.preventDefault();

    if (!resetEmail || !newPassword || !confirmPassword) {
      toast.error("Please fill in all fields!");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters long!");
      return;
    }

    dispatch(resetPassword({ emailId: resetEmail, newPassword }));
  };

  const handleChangePassword = (e) => {
    e.preventDefault();

    if (!currentPassword || !changeNewPassword || !changeConfirmPassword) {
      toast.error("Please fill in all fields!");
      return;
    }

    if (changeNewPassword !== changeConfirmPassword) {
      toast.error("New passwords do not match!");
      return;
    }

    if (changeNewPassword.length < 8) {
      toast.error("Password must be at least 8 characters long!");
      return;
    }

    if (currentPassword === changeNewPassword) {
      toast.error("New password must be different from current password!");
      return;
    }

    dispatch(changePassword({ currentPassword, newPassword: changeNewPassword }));
  };

 
  useEffect(() => {
    if (isAuthenticated) {
      toast.success("Logged in successfully!");
      onLogin();
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate, onLogin]);

  useEffect(() => {
    if (error) {
      toast.error(` ${error}`);
    }
  }, [error]);

  useEffect(() => {
    if (forgotPasswordSuccess) {
      toast.success("Password reset instructions sent! Check your email.");
      setTimeout(() => {
        setCurrentView("reset");
        setResetEmail(forgotEmail);
      }, 2000);
    }
  }, [forgotPasswordSuccess, forgotEmail]);

  useEffect(() => {
    if (forgotPasswordError) {
      toast.error(` ${forgotPasswordError}`);
    }
  }, [forgotPasswordError]);

  useEffect(() => {
    if (resetPasswordSuccess) {
      toast.success("Password reset successfully! Please login.");
      setTimeout(() => {
        setCurrentView("login");
        setEmail(resetEmail);
        setResetEmail("");
        setNewPassword("");
        setConfirmPassword("");
      }, 2000);
    }
  }, [resetPasswordSuccess, resetEmail]);

  useEffect(() => {
    if (resetPasswordError) {
      toast.error(` ${resetPasswordError}`);
    }
  }, [resetPasswordError]);

  useEffect(() => {
    if (changePasswordSuccess) {
      toast.success("Password changed successfully! Please login with new password.");
      setTimeout(() => {
        setCurrentView("login");
        setCurrentPassword("");
        setChangeNewPassword("");
        setChangeConfirmPassword("");
      }, 2000);
    }
  }, [changePasswordSuccess]);

  useEffect(() => {
    if (changePasswordError) {
      toast.error(` ${changePasswordError}`);
    }
  }, [changePasswordError]);

  useEffect(() => {
    return () => {
      dispatch(clearAuthMessages());
    };
  }, [dispatch]);

  
  const renderLoginView = () => (
    <>
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Login
      </h2>

      <form onSubmit={handleLogin} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={() => setCurrentView("forgot")}
            className="text-sm text-[#8b6bc7] hover:text-[#6d4db8] font-medium"
          >
            Forgot Password?
          </button>
          {/* <button
            type="button"
            onClick={() => setCurrentView("reset")}
            className="text-sm text-[#8b6bc7] hover:text-[#6d4db8] font-medium underline"
          >
            Reset Password?
          </button> */}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg font-medium text-white bg-gradient-to-r from-[#c7a3f6] to-[#7c3aed] hover:from-[#b38df5] hover:to-[#6d28d9] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </>
  );


  const renderForgotPasswordView = () => (
    <>
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentView("login")}
          className="text-[#8b6bc7] hover:text-[#6d4db8] mr-3"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Forgot Password</h2>
      </div>

      <p className="text-gray-600 text-sm mb-6">
        Enter your email address and we'll send you instructions to reset your
        password.
      </p>

      <form onSubmit={handleForgotPassword} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email address"
            value={forgotEmail}
            onChange={(e) => setForgotEmail(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <button
          type="submit"
          disabled={forgotPasswordLoading}
          className="w-full py-3 rounded-lg font-medium text-white bg-gradient-to-r from-[#c7a3f6] to-[#7c3aed] hover:from-[#b38df5] hover:to-[#6d28d9] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {forgotPasswordLoading ? "Sending..." : "Send Reset Link"}
        </button>

        <div className="text-center">
          <button
            type="button"
            onClick={() => setCurrentView("login")}
            className="text-sm text-[#8b6bc7] hover:text-[#6d4db8] font-medium"
          >
            Back to Login
          </button>
        </div>
      </form>
    </>
  );

 
  const renderResetPasswordView = () => (
    <>
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentView("login")}
          className="text-[#8b6bc7] hover:text-[#6d4db8] mr-3"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Reset Password</h2>
      </div>

      <p className="text-gray-600 text-sm mb-6">
        Enter your email and create a new password for your account.
      </p>

      <form onSubmit={handleResetPassword} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email address"
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            New Password
          </label>
          <div className="relative">
            <input
              type={showNewPassword ? "text" : "password"}
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm Password
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={resetPasswordLoading}
          className="w-full py-3 rounded-lg font-medium text-white bg-gradient-to-r from-[#c7a3f6] to-[#7c3aed] hover:from-[#b38df5] hover:to-[#6d28d9] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {resetPasswordLoading ? "Resetting..." : "Reset Password"}
        </button>

        <div className="text-center">
          <button
            type="button"
            onClick={() => setCurrentView("login")}
            className="text-sm text-[#8b6bc7] hover:text-[#6d4db8] font-medium"
          >
            Back to Login
          </button>
        </div>
      </form>
    </>
  );

  
  const renderChangePasswordView = () => (
    <>
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentView("login")}
          className="text-[#8b6bc7] hover:text-[#6d4db8] mr-3"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Change Password</h2>
      </div>

      <p className="text-gray-600 text-sm mb-6">
        Enter your current password and create a new password.
      </p>

      <form onSubmit={handleChangePassword} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Current Password
          </label>
          <div className="relative">
            <input
              type={showCurrentPassword ? "text" : "password"}
              placeholder="Enter current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="button"
              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            New Password
          </label>
          <div className="relative">
            <input
              type={showChangeNewPassword ? "text" : "password"}
              placeholder="Enter new password"
              value={changeNewPassword}
              onChange={(e) => setChangeNewPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="button"
              onClick={() => setShowChangeNewPassword(!showChangeNewPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showChangeNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm New Password
          </label>
          <div className="relative">
            <input
              type={showChangeConfirmPassword ? "text" : "password"}
              placeholder="Confirm new password"
              value={changeConfirmPassword}
              onChange={(e) => setChangeConfirmPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="button"
              onClick={() => setShowChangeConfirmPassword(!showChangeConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showChangeConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={changePasswordLoading}
          className="w-full py-3 rounded-lg font-medium text-white bg-gradient-to-r from-[#c7a3f6] to-[#7c3aed] hover:from-[#b38df5] hover:to-[#6d28d9] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {changePasswordLoading ? "Changing..." : "Change Password"}
        </button>

        <div className="text-center">
          <button
            type="button"
            onClick={() => setCurrentView("login")}
            className="text-sm text-[#8b6bc7] hover:text-[#6d4db8] font-medium"
          >
            Back to Login
          </button>
        </div>
      </form>
    </>
  );

  return (
    <div className="min-h-screen w-screen bg-[#f5efe6] flex flex-col md:flex-row">
      {/* Left Side - Logo and Form */}
      <div className="w-full md:w-1/2 flex flex-col px-8 md:px-16 py-12 justify-center items-center md:items-start">
        <h1 className="text-[#8b6bc7] text-3xl font-bold mb-8 md:mb-12 text-center md:text-left">
          Sri Shanthi
        </h1>

        <div className="bg-white rounded-3xl shadow-md p-8 w-full max-w-md">
          {currentView === "login" && renderLoginView()}
          {currentView === "forgot" && renderForgotPasswordView()}
          {currentView === "reset" && renderResetPasswordView()}
          {currentView === "change" && renderChangePasswordView()}
        </div>
      </div>

      {/* Right Side - Design */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-8 mt-8 md:mt-0">
        <div className="grid grid-cols-4 gap-0 w-[300px] sm:w-[380px] h-[360px] sm:h-[460px]">
          <div className="bg-[#f5b89a] rounded-tl-[60px] sm:rounded-tl-[80px]"></div>
          <div className="bg-[#8b6bc7] rounded-full"></div>
          <div className="bg-[#8b6bc7] rounded-full"></div>
          <div className="bg-[#f5b89a] rounded-tr-[60px] sm:rounded-tr-[80px]"></div>
          <div className="bg-[#8b6bc7] rounded-bl-[60px] rounded-tr-[60px] sm:rounded-bl-[80px] sm:rounded-tr-[80px]"></div>
          <div className="bg-[#6d4db8]"></div>
          <div className="bg-[#6d4db8]"></div>
          <div className="bg-[#a78bfa] rounded-br-[60px] rounded-tl-[60px] sm:rounded-br-[80px] sm:rounded-tl-[80px]"></div>
          <div className="bg-[#8b6bc7] rounded-full"></div>
          <div className="bg-[#f5b89a] rounded-bl-[60px] rounded-tr-[60px] sm:rounded-bl-[80px] sm:rounded-tr-[80px]"></div>
          <div className="bg-[#f5b89a] rounded-br-[60px] rounded-tl-[60px] sm:rounded-br-[80px] sm:rounded-tl-[80px]"></div>
          <div className="bg-[#8b6bc7] rounded-full"></div>
          <div className="bg-[#f5b89a] rounded-tl-[60px] rounded-br-[60px] sm:rounded-tl-[80px] sm:rounded-br-[80px]"></div>
          <div className="bg-[#8b6bc7] rounded-full"></div>
          <div className="bg-[#8b6bc7] rounded-full"></div>
          <div className="bg-[#f5b89a] rounded-tr-[60px] rounded-bl-[60px] sm:rounded-tr-[80px] sm:rounded-bl-[80px]"></div>
          <div className="bg-[#8b6bc7] rounded-tl-[60px] rounded-br-[60px] sm:rounded-tl-[80px] sm:rounded-br-[80px]"></div>
          <div className="bg-[#6d4db8]"></div>
          <div className="bg-[#6d4db8]"></div>
          <div className="bg-[#a78bfa] rounded-tr-[60px] rounded-bl-[60px] sm:rounded-tr-[80px] sm:rounded-bl-[60px]"></div>
          <div className="bg-[#8b6bc7] rounded-full"></div>
          <div className="bg-[#f5b89a] rounded-tl-[60px] rounded-br-[60px] sm:rounded-tl-[80px] sm:rounded-br-[80px]"></div>
          <div className="bg-[#f5b89a] rounded-tr-[60px] rounded-bl-[60px] sm:rounded-tr-[80px] sm:rounded-bl-[80px]"></div>
          <div className="bg-[#8b6bc7] rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

export default Login;