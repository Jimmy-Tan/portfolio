import styles from '../Page.module.css';

const RefleksiPage = () => {
  return (
    <div className={styles.page}>
      <h1>Refleksi Akhir</h1>
      <div>
        <h2>Sebelum Mempelajari Pengembangan Kepribadian</h2>
        <p>Saya melihat keberhasilan hanya dari nilai dan hasil akhir, tanpa terlalu memikirkan sikap, etika, dan cara berinteraksi.</p>
      </div>
      <div>
        <h2>Setelah Mempelajari Pengembangan Kepribadian</h2>
        <p>Saya memahami bahwa keberhasilan sejati dibangun dari:</p>
        <ul>
          <li>karakter</li>
          <li>komunikasi</li>
          <li>etika</li>
          <li>dan citra diri yang positif</li>
        </ul>
      </div>
      <div>
        <h2>Komitmen Diri</h2>
        <p className={styles.italic}>“Saya berkomitmen untuk terus mengembangkan kepribadian, menjaga integritas, serta membangun diri sebagai pribadi profesional yang bermanfaat bagi lingkungan sekitar.”</p>
      </div>
    </div>
  );
};

export default RefleksiPage;

