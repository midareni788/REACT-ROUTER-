import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard(){

    const navigate = useNavigate();

    const data = [
        {
            nama:"Total Karyawan",
            jumlah:3
        },
        {
            nama:"Frontend Developer",
            jumlah:1
        },
        {
            nama:"Backend Developer",
            jumlah:1
        },
        {
            nama:"UI/UX Designer",
            jumlah:1
        }
    ];


    function logout(){

        localStorage.removeItem("login");
        navigate("/login");

    }


    return(

        <div className="dashboard">

            <h1>
               📊 Dashboard Admin
            </h1>

            <p>
                Selamat datang🙌
                di halaman dashboard aplikasi karyawan
            </p>


            <div className="stat-container">

                {
                    data.map((item,index)=>(

                        <div 
                            className="stat-card"
                            key={index}
                        >

                            <h3>
                                {

                                   item.nama === "Total Karyawan"
                                    ? "👥" + item.nama
                                   
                                   :item.nama === "Frontend Developer"
                                    ? "💻" + item.nama

                                    :item.nama === "Backend Developer"
                                    ? "🖥️" + item.nama

                                    :"🎨 " + item.nama

                                }
                            </h3>

                            <h2>
                                {item.jumlah}
                            </h2>

                        </div>

                    ))
                }

            </div>


            <button
                className="logout"
                onClick={logout}
            >
                Logout
            </button>


        </div>

    )

}

export default Dashboard   