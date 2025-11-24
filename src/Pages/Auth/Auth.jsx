import React, { useContext, useState } from "react";
import classes from "./auth.module.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { auth } from "../../Utility/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import { Type } from "../../Utility/action.type";
import {ClipLoader} from 'react-spinners'

const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [user, dispatch] = useContext(DataContext);
  const [loading, setLoading] = useState({
    signIn: false,
    signUp: false,
  });
  const navigate = useNavigate();
  const navStateData = useLocation();
  console.log(navStateData)
  // console.log(user)
  const authHandler = async (e) => {
    e.preventDefault();
    console.log(e.target.name);
    if (e.target.name === "signin") {
      // load to firebase
      setLoading({
        ...loading,
        signIn: true,
      });
      signInWithEmailAndPassword(auth, email, password)
        .then((userInfo) => {
          dispatch({
            type: Type.SET_USER,
            user: userInfo.user,
          });
          setLoading({
        ...loading,
        signIn: false,
      });
          navigate(navStateData?.state?.redirect || '/');
        })
        .catch((err) => {
          setError(err.message);
          setLoading({ ...loading, signIn: false });
        });
    } else {
      setLoading({ ...loading, signUp: true });
      createUserWithEmailAndPassword(auth, email, password)
        .then((userInfo) => {
          dispatch({
            type: Type.SET_USER,
            user: userInfo.user,
          });
          navigate(navStateData?.state?.redirect || '/');
          setLoading({ ...loading, signUp: false });

        })
        .catch((err) => {
          setError(err.message);
          setLoading({ ...loading, signUp: false });
        });
    }
  };

  return (
    <section className={classes.login}>
      <Link to='/'>
        <img
          src="https://www.svgrepo.com/show/303264/amazon-2-logo.svg"
          alt=""
        />
      </Link>
      <div className={classes.login_container}>
        <h1>Sign In</h1>
        {
          navStateData?.state?.msg &&(<small style={{padding: '5px', textAlign: "center", color: "red", fontWeight: "bold"}}>
            {navStateData?.state?.msg}
          </small>)
        }
        <form>
          <div>
            <label htmlFor="email">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              id="email"
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              id="password"
            />
          </div>
          <button
            name="signin"
            type="submit"
            onClick={authHandler}
            className={classes.login_signinBtn}
          >
            {
              loading.signIn ? <ClipLoader color='#6b3900ff' size ={25} />: 'Sign In'
            }
            
          </button>
        </form>
        <p>
          By continuing, you agree to Amazon's fake clone Conditions of Use and
          Privacy Notice.
        </p>
        <button
          name="signup"
          type="submit"
          onClick={authHandler}
          className={classes.login_registerBtn}
        >
           {
              loading.signUp ? <ClipLoader color='#553203ff' size ={25} />: 'Create Your Amazon Account'
            }
          
        </button>
        {error && (
          <small style={{ paddingTop: "5px", color: "red" }}>{error}</small>
        )}
      </div>
    </section>
  );
};

export default Auth;
