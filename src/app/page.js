import Hero from "./components/Hero";
import Kartu from "@/components/Kartu";

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

const hobi = [
  "Menonton film",
  "Membaca komik",
  "Menulis cerita",
];

const rencana = [
  "Belajar HTML dan CSS setiap hari",
  "Membuat proyek website sederhana",
  "Berlatih JavaScript",
  "Mempublikasikan proyek di GitHub",
];

const jadwal = [
  { hari: "Senin", kegiatan: "HTML dan CSS", waktu: "19.00 - 20.30" },
  { hari: "Rabu", kegiatan: "JavaScript", waktu: "19.00 - 20.30" },
  { hari: "Sabtu", kegiatan: "Praktik proyek", waktu: "09.00 - 11.00" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-10">
      <Hero
        nama="Ananditya Zahra"
        tagline="Siswa kelas X SMK Brantas Karangkates, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <Kartu judul="Tentang Saya">
        <p className="leading-7 text-gray-700">
          Saya tinggal di Blitar dan senang mencoba hal baru di dunia teknologi.
          Saya ingin membuat website yang bermanfaat untuk sekolah dan UMKM
          di sekitar rumah.
        </p>
      </Kartu>

      <div className="grid gap-6 md:grid-cols-2">
        <Kartu judul="Hobi">
          <ul className="list-disc space-y-2 pl-6 text-gray-700">
            {hobi.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Kartu>

        <Kartu judul="Cita-cita">
          <ul className="list-disc space-y-2 pl-6 text-gray-700">
            {rencana.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Kartu>
      </div>

      <Kartu judul="Keahlian">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.nama}
              className="rounded-lg border border-gray-200 p-4"
            >
              <h3 className="font-bold text-utama">{skill.nama}</h3>
              <p className="mt-1 text-sm text-gray-600">Level: {skill.level}</p>
            </div>
          ))}
        </div>
      </Kartu>

      <Kartu judul="Jadwal Belajar">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="py-2 pr-4">Hari</th>
                <th className="py-2 pr-4">Kegiatan</th>
                <th className="py-2">Waktu</th>
              </tr>
            </thead>
            <tbody>
              {jadwal.map((item) => (
                <tr key={item.hari} className="border-b border-gray-100">
                  <td className="py-3 pr-4">{item.hari}</td>
                  <td className="py-3 pr-4">{item.kegiatan}</td>
                  <td className="py-3">{item.waktu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Kartu>
    </main>
  );
}