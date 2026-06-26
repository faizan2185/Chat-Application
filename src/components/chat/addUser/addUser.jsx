
// import "./addUser.css";
// import { useState } from "react";
// import { db } from "../../../lib/firebase";
// import {
//   collection,
//   query,
//   where,
//   getDocs,
//   doc,
//   setDoc,
//   serverTimestamp,
//   arrayUnion
// } from "firebase/firestore";
// import { useUserStore } from "../../../lib/userStore";

// const AddUser = () => {
//   const [user, setUser] = useState(null);
//   const { currentUser } = useUserStore();

//   const handleSearch = async (e) => {
//     e.preventDefault();
//     const username = e.target.elements.username.value;

//     try {
//       const userRef = collection(db, "users");
//       const q = query(userRef, where("username", "==", username));
//       const querySnapshot = await getDocs(q);

//       if (!querySnapshot.empty) {
//         setUser(querySnapshot.docs[0].data());
//       } else {
//         setUser(null);
//       }
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const handleAdd = async () => {
//     try {
//       // 1. Create new chat document
//       const newChatRef = doc(collection(db, "chats"));
//       await setDoc(newChatRef, {
//         createdAt: serverTimestamp(),
//         messages: []
//       });

//       // 2. Add chat to searched user's userchats
//       const userChatsRef1 = doc(db, "userchats", user.id);
//       await setDoc(
//         userChatsRef1,
//         {
//           chats: arrayUnion({
//             chatId: newChatRef.id,
//             lastMessage: "",
//             receiverId: currentUser.id,
//             updatedAt: Date.now()
//           })
//         },
//         { merge: true }
//       );

//       // 3. Add chat to current user's userchats
//       const userChatsRef2 = doc(db, "userchats", currentUser.id);
//       await setDoc(
//         userChatsRef2,
//         {
//           chats: arrayUnion({
//             chatId: newChatRef.id,
//             lastMessage: "",
//             receiverId: user.id,
//             updatedAt: Date.now()
//           })
//         },
//         { merge: true }
//       );

//       console.log("Chat successfully added.");
//     } catch (err) {
//       console.log("Add user error:", err);
//     }
//   };

//   return (
//     <div className="addUser">
//       <form onSubmit={handleSearch}>
//         <input type="text" placeholder="Username" name="username" />
//         <button>Search</button>
//       </form>
//       {user && (
//         <div className="user">
//           <div className="detail">
//             <img src={user.avatar || "./avatar.png"} alt="" />
//             <span>{user.username}</span>
//           </div>
//           <button onClick={handleAdd}>Add User</button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AddUser;



import "./addUser.css";
import { useState } from "react";
import { db } from "../../../lib/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
  arrayUnion
} from "firebase/firestore";
import { useUserStore } from "../../../lib/userStore";

const AddUser = () => {
  const [user, setUser] = useState(null);
  const { currentUser } = useUserStore();

  const handleSearch = async (e) => {
    e.preventDefault();
    const username = e.target.elements.username.value;

    try {
      const userRef = collection(db, "users");
      const q = query(userRef, where("username", "==", username));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        setUser(querySnapshot.docs[0].data());
      } else {
        setUser(null);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleAdd = async () => {
    try {
      const userChatsRef = doc(db, "userchats", currentUser.id);
      const userChatsSnap = await getDoc(userChatsRef);
      const existingChats = userChatsSnap.exists() ? userChatsSnap.data().chats || [] : [];

      // Check if chat already exists
      const chatExists = existingChats.some(
        (chat) => chat.receiverId === user.id
      );

      if (chatExists) {
        console.log("Chat already exists.");
        return;
      }

      // Create new chat
      const newChatRef = doc(collection(db, "chats"));
      await setDoc(newChatRef, {
        createdAt: serverTimestamp(),
        messages: []
      });

      const chatEntryForCurrentUser = {
        chatId: newChatRef.id,
        lastMessage: "",
        receiverId: user.id,
        updatedAt: Date.now()
      };

      const chatEntryForOtherUser = {
        chatId: newChatRef.id,
        lastMessage: "",
        receiverId: currentUser.id,
        updatedAt: Date.now()
      };

      await setDoc(
        doc(db, "userchats", currentUser.id),
        {
          chats: arrayUnion(chatEntryForCurrentUser)
        },
        { merge: true }
      );

      await setDoc(
        doc(db, "userchats", user.id),
        {
          chats: arrayUnion(chatEntryForOtherUser)
        },
        { merge: true }
      );

      console.log("Chat successfully added.");
    } catch (err) {
      console.log("Add user error:", err);
    }
  };

  return (
    <div className="addUser">
      <form onSubmit={handleSearch}>
        <input type="text" placeholder="Username" name="username" />
        <button>Search</button>
      </form>
      {user && (
        <div className="user">
          <div className="detail">
            <img src={user.avatar || "./avatar.png"} alt="" />
            <span>{user.username}</span>
          </div>
          <button onClick={handleAdd}>Add User</button>
        </div>
      )}
    </div>
  );
};

export default AddUser;
