import { useEffect, useState } from "react";
import "./login.css";
import { toast } from "react-toastify";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";   // 👈 Import navigate

const Login = () => {
  const [avatar, setAvatar] = useState({
    file: null,
    url: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();   // 👈 Create navigate instance

  const handleAvatar = (e) => {
    if (e.target.files[0]) {
      setAvatar({
        file: e.target.files[0],
        url: URL.createObjectURL(e.target.files[0]),
      });
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target);
    const { username, email, password } = Object.fromEntries(formData);

    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);

      await setDoc(doc(db, "users", res.user.uid), {
        username,
        email,
        id: res.user.uid,
        blocked: [],
      });

      await setDoc(doc(db, "userchats", res.user.uid), {
        chats: [],
      });

      toast.success("Account created! You can login now!");
    } catch (err) {
      console.log(err);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const { email, password } = Object.fromEntries(formData);

    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      toast.success("Login success");
      navigate("/home");   // 👈 Redirect after login success
    } catch (err) {
      console.error("Login error:", err.code, err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login">
      <div className="item">
        <h2>Welcome back,</h2>
        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Email" name="email" />
          <input type="password" placeholder="Password" name="password" />
          <button disabled={loading}>{loading ? "Loading" : "Sign In"}</button>
        </form>
      </div>
      <div className="separator"></div>
      <div className="item">
        <h2>Create an Account</h2>
        <form onSubmit={handleRegister}>
          <label htmlFor="file">
            <img src={avatar.url || "./avatar.png"} alt="" />
            Upload an image
          </label>
          <input
            type="file"
            id="file"
            style={{ display: "none" }}
            onChange={handleAvatar}
          />
          <input type="text" placeholder="Username" name="username" />
          <input type="text" placeholder="Email" name="email" />
          <input type="password" placeholder="Password" name="password" />
          <button disabled={loading}>{loading ? "Loading" : "Sign Up"}</button>
        </form>
      </div>
    </div>
  );
};

export default Login;






// import { useState } from "react";
// import "./login.css";
// import { toast } from "react-toastify";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { auth, db, storage } from "../../lib/firebase"; // Make sure storage is exported
// import { doc, setDoc } from "firebase/firestore";
// import {
//   ref,
//   uploadBytesResumable,
//   getDownloadURL,
// } from "firebase/storage";

// const Login = () => {
//   const [avatar, setAvatar] = useState({
//     file: null,
//     url: ""
//   });

//   const handleAvatar = (e) => {
//     if (e.target.files[0]) {
//       setAvatar({
//         file: e.target.files[0],
//         url: URL.createObjectURL(e.target.files[0])
//       });
//     }
//   };

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     const formData = new FormData(e.target);
//     const { username, email, password } = Object.fromEntries(formData);

//     try {
//       // 1. Create Firebase Auth user
//       const res = await createUserWithEmailAndPassword(auth, email, password);
//       const userId = res.user.uid;
//       let avatarURL = "";

//       // 2. If avatar file exists, upload to storage
//       if (avatar.file) {
//         const storageRef = ref(storage, `avatars/${userId}_${avatar.file.name}`);
//         const uploadTask = uploadBytesResumable(storageRef, avatar.file);

//         await new Promise((resolve, reject) => {
//           uploadTask.on(
//             "state_changed",
//             null,
//             (error) => reject(error),
//             async () => {
//               avatarURL = await getDownloadURL(uploadTask.snapshot.ref);
//               resolve();
//             }
//           );
//         });
//       }

//       // 3. Save user data to Firestore
//       await setDoc(doc(db, "users", userId), {
//         username,
//         email,
//         id: userId,
//         avatar: avatarURL,
//         blocked: []
//       });

//       // 4. Create empty userchats doc
//       await setDoc(doc(db, "userchats", userId), {
//         chats: []
//       });

//       toast.success("Account created! You can login now!");
//     } catch (err) {
//       console.log(err);
//       toast.error(err.message);
//     }
//   };

//   const handleLogin = (e) => {
//     e.preventDefault();
//     // login functionality (optional)
//   };

//   return (
//     <div className="login">
//       <div className="item">
//         <h2>Welcome back,</h2>
//         <form onSubmit={handleLogin}>
//           <input type="text" placeholder="Email" name="email" />
//           <input type="password" placeholder="Password" name="password" />
//           <button>Sign In</button>
//         </form>
//       </div>

//       <div className="separator"></div>

//       <div className="item">
//         <h2>Create an Account</h2>
//         <form onSubmit={handleRegister}>
//           <label htmlFor="file">
//             <img src={avatar.url || "./avatar.png"} alt="avatar preview" />
//             Upload an image
//           </label>
//           <input
//             type="file"
//             id="file"
//             style={{ display: "none" }}
//             onChange={handleAvatar}
//           />
//           <input type="text" placeholder="Username" name="username" required />
//           <input type="text" placeholder="Email" name="email" required />
//           <input type="password" placeholder="Password" name="password" required />
//           <button>Sign Up</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;
