import { useRef, useState } from "react";
import Header from "../components/Header";
import checkValidation from "../utils/validation.js";
import { FaRegEyeSlash } from "react-icons/fa6";
import { FiEye } from "react-icons/fi";

const SignInPage = () => {
  const [passwordShow, setPasswordShow ] = useState(false);
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [error, setError] = useState({
    email: null,
    password: null,
    name: null,
  });
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const fullNameRef = useRef(null);

  const handlePasswordShow = () => {
    setPasswordShow(!passwordShow);
  }

  const chnageForm = () => {
    setIsSignInForm(!isSignInForm);
  };

  const handleSignIn = () => {
    
   const ValidationError =  checkValidation(emailRef?.current.value, passwordRef?.current.value, fullNameRef?.current?.value);
    console.log(ValidationError, "ValidationError");
    
   if(ValidationError.email || ValidationError.name || ValidationError.password){
    setError(ValidationError);
   }

  }

  return (
    <>
      <img
        src="https://assets.nflxext.com/ffe/siteui/vlv3/d7d7e0ca-4d20-4cae-b8b0-5c398857c082/web/IN-en-20261130-TRIFECTA-perspective_8e049c64-d1f7-4102-b53e-762fae559f9d_large.jpg"
        alt="signin-bg-pic"
        className="absolute h-full w-full "
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/20 to-black/80" />

      {/* Header */}
      <div className="relative z-10">
        <Header />
      </div>

      <div className="relative z-10 w-full text-white mt-12">
        <form action="" className="bg-black/60 w-1/3 m-auto p-12 rounded" onSubmit={(e)=>{e.preventDefault()}}>
          <h1 className="font-bold text-4xl">
            {isSignInForm ? "Sign In" : "Sign up"}
          </h1>
          <br />

          {!isSignInForm && (
            <>
            <input
              ref={fullNameRef}
              className="bg-gray-700 w-full h-10 rounded text-white mb-8 px-2"
              type="Full Name"
              placeholder="Shagun Sharma"
            />
            <br />
            {error.name && <p className="text-red-500">{error.name}</p>}
          </>
          )}

          <input
            ref={emailRef}
            className="bg-gray-700 w-full h-10 rounded text-white px-2"
            type="email"
            placeholder="Email"
          />
          {error.email && <p className="text-red-500">{error.email}</p>}
          <br />

          <div className="border-2 relative mt-8 rounded">
          
            <input
            ref={passwordRef}
            className="bg-gray-700 w-full h-10 rounded my-8 mt-0 mb-0 text-white px-2 required"
            type={passwordShow ? "text" : "password"}
            name="password"
            id="password"
            placeholder="Password"
          />

          <button className="absolute top-1/2 -translate-y-1/2 right-2 cursor-pointer text-green-500" onClick={handlePasswordShow}>
            {passwordShow ? <FiEye /> : <FaRegEyeSlash />}
          </button>
          
          </div>

          {error.password && <p className="text-red-500">{error.password}</p>}
          <br />
          
          <button className="bg-red-600 w-full h-10 rounded my-2" onClick={handleSignIn}>
            Sign In
          </button>{" "}

          <br />
          <p onClick={chnageForm} className="cursor-pointer">
            {isSignInForm ? (
              <>
                New to Netflix?<b> Sign Up</b>
              </>
            ) : (
              <>
                Already have a account? <b>Sign In</b>
              </>
            )}
          </p>
        </form>
      </div>
    </>
  );
};

export default SignInPage;
