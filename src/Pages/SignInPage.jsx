import { useState } from "react";
import Header from "../components/Header";

const SignInPage = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);

  const chnageForm = () => {
    setIsSignInForm(!isSignInForm);
  };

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
        <form action="" className="bg-black/60 w-1/3 m-auto p-12 rounded ">
          
          <h1 className="font-bold text-4xl">
            {isSignInForm ? "Sign In" : "Sign up"}
          </h1>
          <br />
          
          {isSignInForm && (
            <input
              className="bg-white w-full h-10 rounded text-black mb-8"
              type="Full Name"
              placeholder="Shagun Sharma"
            />
          )}
          
          <input
            className="bg-white w-full h-10 rounded text-black"
            type="email"
            placeholder="Email"
          />{" "}
          <br />
          
          <input
            className="bg-white w-full h-10 rounded my-8 text-black"
            type="password"
            name="password"
            id="password"
            placeholder="Password"
          />{" "}
          <br />
          
          <button className="bg-red-600 w-full h-10 rounded my-2">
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
