import "./Tentang.css";

function Tentang() {
    return (
        <div className="tentang-container">

            <div className="tentang-card">
                <h1>Halaman Tentang</h1>
                <p>
                    Aplikasi React Router Karyawan merupakan
                    aplikasi sederhana untuk mempelajari konsep
                    Routing pada React.
                </p>

                <h2>
                    Teknologi yang digunakan
                </h2>

                <ul>

                    <li>React JS + Vite</li>
                    <li>React Router DOM</li>
                    <li>JavaScript</li>
                    <li>CSS</li>
                </ul>

                <h2>
                 Materi Yang Dipelajari
                </h2>

                <ul>

                    <li>Basic Route</li>
                    <li>Dynamic Route</li>
                    <li>Nested Route</li>
                    <li>Outlet</li>
                    <li>Redirect</li>
                    <li>Protected Route</li>
                    <li>useNavigate</li>
                    <li>useParams</li>
                </ul>

                <h2>
                 Pembuat
                </h2>

                <p>
                 Midareni Harumi Lintang P.
                </p>
            </div>
            
        </div>
    )
}

export default Tentang