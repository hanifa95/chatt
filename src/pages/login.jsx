import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase/firebase-config";
import { useNavigate } from "react-router-dom";
import { getUserByUid, createUser } from "../api/user";

const Login = () => {
    const navigate = useNavigate();

    const loginWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            localStorage.setItem("uid", user.uid);

            const existingUser = await getUserByUid(user.uid);

            if (!existingUser) {
                await createUser({
                    uid: user.uid,
                    name: user.displayName,
                    email: user.email,
                    avatar: user.photoURL,
                    phone: user.phoneNumber || "",
                    createdAt: new Date().toISOString(),
                });
            }

            navigate("/chat");
        } catch (error) {
            console.error("Ошибка входа:", error);
        }
    };

    return (
        <div
            className="d-flex justify-content-center align-items-center min-vh-100"
            style={{
                background:
                    "linear-gradient(135deg, #198754, #20c997, #d1f5e7)",
            }}
        >
            <div
                className="bg-white p-5 shadow-lg"
                style={{
                    width: "400px",
                    borderRadius: "24px",
                }}
            >
                {/* LOGO */}
                <div className="text-center mb-4">
                    <div
                        className="mx-auto d-flex justify-content-center align-items-center text-white"
                        style={{
                            width: "90px",
                            height: "90px",
                            borderRadius: "50%",
                            background: "#198754",
                            fontSize: "38px",
                        }}
                    >
                        <i className="fa-brands fa-rocketchat"></i>
                    </div>
                </div>

                {/* TITLE */}
                <h1 className="text-center fw-bold mb-2">
                    Добро пожаловать
                </h1>

                <p
                    className="text-center text-secondary mb-4"
                    style={{
                        fontSize: "17px",
                    }}
                >
                    Войдите через Google аккаунт
                </p>

                {/* BUTTON */}
                <button
                    onClick={loginWithGoogle}
                    className="btn w-100 d-flex justify-content-center align-items-center fw-semibold"
                    style={{
                        background: "#fff",
                        border: "1px solid #ddd",
                        borderRadius: "14px",
                        padding: "14px",
                        fontSize: "17px",
                        transition: "0.3s",
                    }}
                >
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
                        alt="google"
                        width="24px"
                        className="me-3"
                    />

                    Войти через Google
                </button>

                {/* FOOTER */}
                <p
                    className="text-center text-secondary mt-4 mb-0"
                    style={{
                        fontSize: "14px",
                    }}
                >
                    Мини чат на Firebase
                </p>
            </div>
        </div>
    );
};

export default Login;