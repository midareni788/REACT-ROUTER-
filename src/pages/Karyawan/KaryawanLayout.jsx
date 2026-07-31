import { Link, Outlet } from "react-router-dom";

function KaryawanLayout() {
    return (
        <div>
            <h1>Halaman Karyawan</h1>

            <nav>
                <Link to="/karyawan">Semua Karyawan</Link>
                {' | '}

                <Link to="/karyawan/frontend">
                    Frontend
                </Link>
                {' | '}

                <Link to="/karyawan/backend">
                    Backend
                </Link>
            </nav>

            <hr />

            <Outlet />
        </div>
    )
}

export default KaryawanLayout