import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBlg9UreX4IaFRq2hzJ1CGX8QT1N1lDMSc",
  authDomain: "netflix-clone-32a00.firebaseapp.com",
  projectId: "netflix-clone-32a00",
  storageBucket: "netflix-clone-32a00.firebasestorage.app",
  messagingSenderId: "147253915326",
  appId: "1:147253915326:web:f8dda2d689dea6c9a0f8ef",
  measurementId: "G-PB2JJKM78K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async(name,email,password)=>{
    try{
        const response = await createUserWithEmailAndPassword(auth,email,password);
        const user = response.user;
        await addDoc(collection(db,"user"),{
            uid:user.uid,
            name,
            authProvider:"local",
            email,
        });
    }
    catch(error){
        console.log(error);
        toast.error(error.message.split('/')[1].split('-').join(" "));
    }
}

const login = async (email,password)=>{
    try{
        await signInWithEmailAndPassword(auth,email,password);
    }
    catch(error){
        console.log(error);
        toast.error(error.message.split('/')[1].split('-').join(" "));
    }
}

const logout = ()=>{
    signOut(auth);
}

export {auth,db,login,signup,logout};
