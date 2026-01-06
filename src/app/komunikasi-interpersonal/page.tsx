import styles from '../Page.module.css';

const KomunikasiPage = () => {
  return (
    <div className={styles.page}>
      <h1>Komunikasi Interpersonal</h1>
      <div>
        <h2>Pengalaman Komunikasi</h2>
        <p>Saya belajar bahwa komunikasi bukan hanya berbicara, tetapi juga mendengarkan secara aktif. Dalam diskusi kelompok, saya berusaha memahami sudut pandang orang lain sebelum memberi tanggapan.</p>
      </div>
      <div>
        <h2>Tantangan</h2>
        <ul>
          <li>Menyampaikan pendapat tanpa terkesan kaku</li>
          <li>Mengungkapkan ketidaksetujuan secara sopan</li>
          <li>Mengelola miskomunikasi</li>
        </ul>
      </div>
      <div>
        <h2>Pelajaran Penting</h2>
        <ul>
          <li>Bahasa tubuh dan intonasi sangat memengaruhi pesan</li>
          <li>Mendengarkan dengan empati lebih penting daripada langsung merespons</li>
          <li>Komunikasi yang baik membangun kepercayaan</li>
        </ul>
      </div>
    </div>
  );
};

export default KomunikasiPage;

