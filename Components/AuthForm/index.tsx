import Image from "next/image";
import styles from "./authform.module.scss";
import { SiGmail } from "react-icons/si";
import { FaApple } from "react-icons/fa";
import { PiSignIn } from "react-icons/pi";

import appLogo from "@/public/logo.png";

import loginImage from "@/public/loginI.webp";

const AuthForm = () => {
  return (
    <>
      <div className={styles.authFormContainer}>
        <div className={styles.leftForm}>
          {/* LOGO APP */}
          <div className={styles.logoApp}>
            <Image width={250} src={appLogo} alt="Logo App" />
            <p style={{ fontWeight: 700 }}>Welcome Back</p>

            {/* QUICK SIGN IN */}
            <div className={styles.quickSignIn}>
              <div className={styles.cardLoginQuick}>
                <p className={styles.iconEmail}>
                  <SiGmail />
                </p>
                <p>Sign in with Google</p>
              </div>
              <div className={styles.cardLoginQuick}>
                <p className={styles.iconEmail}>
                  <FaApple />
                </p>
                <p>Sign in with Apple</p>
              </div>
              {/* <div className={styles.cardLoginQuick}>1</div> */}
            </div>
          </div>

          {/* INPUTS && BTN */}
          <div className={styles.inputsForm}>
            <div className={styles.grpInput}>
              <label htmlFor="email">Email</label>
              <input
                className={styles.inputForm}
                type="text"
                name="email"
                id="email"
              />
            </div>
            <div className={styles.grpInput}>
              <label htmlFor="password">Password</label>
              <input
                className={styles.inputForm}
                type="password"
                name="email"
                id="email"
              />
              <p className={styles.forgetPasswordP}>Forgot your password?</p>
            </div>
            <div className={styles.grpInput}>
              <button className={styles.btnSignIn}>
                <PiSignIn /> Sign In
              </button>
            </div>
          </div>

          <div className={styles.dontHaveAccount}>
            <p>Don&apost have an account? Sign Up</p>
          </div>
        </div>
        <div className={styles.rightContent}>
          <div className={styles.imgCenter}>
            <Image
              src={loginImage}
              alt="login Image"
              className={styles.loginImgclass}
            />
            <p className={styles.pQ}>I’ll survive no matter what.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthForm;
