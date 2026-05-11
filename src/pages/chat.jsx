import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase-config";
import { useNavigate } from "react-router-dom";
import { users } from "../data/users";

const Chat = () => {
  const navigate = useNavigate();

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem("uid");
    navigate("/");
  };

  return (
    <div
      className="container-fluid px-0 min-vh-100"
      style={{
        background: "#f4f6f9",
      }}
    >
      {/* HEADER */}
      <div
        className="d-flex justify-content-between align-items-center px-4 py-3"
        style={{
          background: "linear-gradient(90deg, #198754, #157347)",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 className="text-white fw-bold m-0">
          Мини чат{" "}
          <i className="fa-brands fa-rocketchat ms-2"></i>
        </h2>

        <button
          className="btn btn-light fw-semibold px-4"
          onClick={logout}
          style={{
            borderRadius: "10px",
          }}
        >
          Выйти
        </button>
      </div>

      {/* CHAT */}
      <div className="d-flex flex-column align-items-center py-4">
        {users.map((i, index) => (
          <div
            key={index}
            className="w-75 bg-white shadow-sm mb-4 p-4"
            style={{
              borderRadius: "18px",
            }}
          >
            {/* USER */}
            <div className="d-flex align-items-center mb-3">
              <div
                className="d-flex justify-content-center align-items-center text-white fw-bold me-3"
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  background: "#198754",
                  fontSize: "20px",
                }}
              >
                {i.user[0]}
              </div>

              <h5 className="m-0 fw-bold">{i.user}</h5>
            </div>

            {/* TEXT */}
            <p
              className="text-secondary fs-5"
              style={{
                lineHeight: "1.6",
              }}
            >
              {i.text}
            </p>

            {/* IMAGE */}
            <img
              src={i.img}
              alt="img"
              className="img-fluid mt-2"
              style={{
                width: "130px",
                borderRadius: "12px",
                objectFit: "cover",
              }}
            />
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="row justify-content-center pb-5 m-0">
        <div className="col-11 col-md-8">
          <div
            className="input-group p-2 bg-white shadow-sm"
            style={{
              borderRadius: "18px",
            }}
          >
            <input
              type="text"
              className="form-control border-0"
              placeholder="Введите сообщение..."
              aria-describedby="button-addon2"
              style={{
                boxShadow: "none",
                padding: "14px",
                fontSize: "16px",
                borderRadius: "12px",
              }}
            />

            <button
              className="btn btn-success px-4 fw-semibold"
              type="button"
              id="button-addon2"
              style={{
                borderRadius: "12px",
              }}
            >
              <i className="fa-solid fa-paper-plane me-2"></i>
              Отправить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;