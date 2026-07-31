import { useNavigate } from 'react-router-dom'
import "./Home.css";

function Home() {

    const navigate = useNavigate()


    return (
       <div className="home">
        
            <h1>Selamat Datang</h1>

            <p>
                Aplikasi Manajeen Karyawan menggunakan React Router
            </p>

            <div className="button-group">

                <button
                    onClick={()=>navigate("/dashboard")}
                >
                    Dashboard
                </button>

                <button
                    onClick={()=>navigate("/login")}
                >
                    Login
                </button>

            </div>
       </div>
    )
}

export default Home