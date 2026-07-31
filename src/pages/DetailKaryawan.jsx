import { useParams, Link } from "react-router-dom";
import "./DetailKaryawan.css";

const data = [
    {
        id: 1,
        nama: "Alin",
        jabatan: "Frontend Developer"
    },
    {
        id: 2,
        nama: "Deby",
        jabatan: "Backend Developer"
    },
    {
        id: 3,
        nama: "Deswita",
        jabatan: "UI/UX Designer"
    }
];

function DetailKaryawan() {

    const { id } = useParams();

    const karyawan = data.find(
        (item) => item.id === Number(id)
    );

    if (!karyawan) {
        return <h2>Karyawan tidak ditemukan</h2>;
    }

    return (
        <div className="detail-container">

            <div className="detail-card">

                <h1>Detail Karyawan</h1>

                <hr />

                <p>
                    <strong>ID :</strong> {karyawan.id}
                </p>

                <p>
                    <strong>Nama :</strong> {karyawan.nama}
                </p>

                <p>
                    <strong>Jabatan :</strong> {karyawan.jabatan}
                </p>

                <Link
                    to="/karyawan"
                    className="btn-kembali"
                >
                    ← Kembali
                </Link>

            </div>

        </div>
    );
}

export default DetailKaryawan;