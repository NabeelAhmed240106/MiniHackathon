import ReviewForm from "../../Components/AllForms/ReviewForm";
import { useNavigate } from "react-router-dom";
import Header from "../../Components/co/Header";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Review() {
  const navigate = useNavigate();

  const submitReview = (payload) => {
    toast.success("Review submitted successfully!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });
    console.log("Review payload:", payload);
  };

  return (
    <div className="min-h-screen relative bg-black">
      <div className="relative z-20">
        <Header />
      </div>

      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
        radial-gradient(ellipse 120% 80% at 70% 20%, rgba(255, 20, 147, 0.15), transparent 50%),
        radial-gradient(ellipse 100% 60% at 30% 10%, rgba(0, 255, 255, 0.12), transparent 60%),
        radial-gradient(ellipse 90% 70% at 50% 0%, rgba(138, 43, 226, 0.18), transparent 65%),
        radial-gradient(ellipse 110% 50% at 80% 30%, rgba(255, 215, 0, 0.08), transparent 40%),
        #000000
      `,
        }}
      />

      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] relative z-10">
        <div className="w-full max-w-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h1
              className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 
                       text-transparent bg-clip-text drop-shadow-lg"
            >
              Submit Review
            </h1>
            <button
              onClick={() => navigate("/user")}
              className="bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black 
                     text-white px-5 py-2 rounded-xl shadow-md 
                     transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              Back
            </button>
          </div>

          <div
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg p-8 text-white 
                      transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,255,255,0.4)]"
          >
            <h2 className="text-2xl font-semibold mb-6 text-center">
              Write Your Review
            </h2>
            <ReviewForm onSubmit={submitReview} />
          </div>
        </div>
      </div>
    </div>
  );
}
