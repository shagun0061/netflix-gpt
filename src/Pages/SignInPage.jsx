import { useRef, useState } from "react";
import Header from "../components/Header";
import checkValidation from "../utils/validation.js";
import { FaRegEyeSlash } from "react-icons/fa6";
import { FiEye } from "react-icons/fi";
import { auth } from "../utils/firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

const SignInPage = () => {
  const [passwordShow, setPasswordShow] = useState(false);
  const [isSignInForm, setIsSignInForm] = useState(true);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const fullNameRef = useRef(null);
  const initialError = {
    email: null,
    password: null,
    name: null,
    sigupError: null
  };
  const [error, setError] = useState(initialError);



  const handlePasswordShow = () => {
    setPasswordShow(!passwordShow);
  }

  const chnageForm = () => {
    setError(initialError);
    setIsSignInForm(!isSignInForm);
  };

  const handleSignIn = () => {

    const email = emailRef.current.value;
    const password = passwordRef.current.value;
    const fullName = fullNameRef?.current?.value

    const ValidationError = checkValidation(email, password, fullName, isSignInForm ? true : false);

    if (ValidationError.email || ValidationError.name || !isSignInForm && ValidationError.password) {
      console.log(ValidationError, "ValidationError")
      setError(ValidationError);
    } else {
      console.log("rse")
      setError(initialError);

      if (isSignInForm) {

        signInWithEmailAndPassword(auth, email, password)
          .then((userCredential) => {
            // Signed in 
            const user = userCredential.user;
            console.log(user);
            
            localStorage.setItem('userInfo', JSON.stringify(user));
            // ...
          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            setError({ ...error, sigupError: errorCode + ' ' + errorMessage })
          });


      } else {
        // signup

        createUserWithEmailAndPassword(auth, email, password)
          .then((userCredential) => {
            // Signed up 
            const user = userCredential
            if (user) {
              localStorage.setItem('userInfo', JSON.stringify(user));
              // localStorage.setItem('accessToken', user.)
            }
            // ...
          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            setError({ ...error, sigupError: errorCode + ' ' + errorMessage })
            // ..
          });

      }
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
        <form action="" className="bg-black/60 w-1/3 m-auto p-12 rounded" onSubmit={(e) => { e.preventDefault() }}>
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
          {error.sigupError && <p className="text-red-500">{error.sigupError}</p>}
          <button className="bg-red-600 w-full h-10 rounded my-2" onClick={handleSignIn}>
            {isSignInForm ? "Sign In" : "Sign Up"}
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
