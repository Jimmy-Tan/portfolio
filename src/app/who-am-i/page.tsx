import styles from '../Page.module.css';

const WhoAmIPage = () => {
  return (
    <div className={styles.page}>
      <h1>Who Am I? – Kepribadian & Konsep Diri</h1>
      <div>
        <h2>Tentang Saya</h2>
        <p>Saya adalah pribadi yang cenderung analitis, tenang dalam mengambil keputusan, dan terbiasa berpikir sistematis. Saya nyaman bekerja dengan struktur, namun tetap terbuka terhadap masukan dan sudut pandang baru.</p>
      </div>
      <div>
        <h2>Kekuatan Diri</h2>
        <ul>
          <li>Mampu fokus pada detail dan proses</li>
          <li>Bertanggung jawab terhadap tugas</li>
          <li>Mau belajar dari kesalahan</li>
          <li>Adaptif terhadap teknologi dan sistem baru</li>
        </ul>
      </div>
      <div>
        <h2>Area Pengembangan</h2>
        <ul>
          <li>Meningkatkan kepercayaan diri saat berbicara di depan umum</li>
          <li>Lebih proaktif dalam memulai komunikasi</li>
          <li>Mengelola emosi saat berada di bawah tekanan</li>
        </ul>
      </div>
      <div>
        <h2>Nilai Hidup yang Saya Pegang</h2>
        <ul>
          <li>Integritas: jujur dalam tindakan dan keputusan</li>
          <li>Disiplin: konsisten dalam proses</li>
          <li>Tanggung jawab: menyelesaikan apa yang telah dimulai</li>
          <li>Pembelajaran berkelanjutan: selalu mau berkembang</li>
        </ul>
      </div>
    </div>
  );
};

export default WhoAmIPage;

