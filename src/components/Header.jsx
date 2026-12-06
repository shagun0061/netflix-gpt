import { Link } from "react-router";

const Header = () => {
    return <div className="flex justify-between px-40 py-4 ">
     <img src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAfvXMV3j5jJJXHjWo2Gzv6WgejyykrPhC9EcFZUmNc8K7TEnKH0bpu6QcY6xacpJ3nIGLg_23K6IhF5es11UpRhFBqmonagG17QKc71Yo5VREDM2ZMZ4AHKOnEIPj8i5NEON31iYaZQ.svg"
    alt="netflix-logo"
    width={150}
    />

    <div className="flex gap-6 ">
        <select className="bg-black text-white  px-6 rounded border-2 border-white " >
         <option value={'english'}>English</option>
         <option value={'hindi'}>Hindi</option>
        </select>

    <Link className="bg-red-600 text-white px-8 rounded flex items-center" to={'/signin'}>Sign In</Link>
    </div>
    </div>
}

export default Header;