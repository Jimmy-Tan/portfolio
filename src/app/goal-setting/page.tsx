import styles from '../Page.module.css';

const GoalSettingPage = () => {
  return (
    <div className={styles.page}>
      <h1>Goal Setting & Life Plan</h1>
      <div>
        <h2>Tujuan Jangka Pendek (1–2 Tahun)</h2>
        <ul>
          <li>Menyelesaikan studi dengan hasil terbaik</li>
          <li>Memperkuat skill profesional dan komunikasi</li>
          <li>Membangun portofolio digital</li>
        </ul>
      </div>
      <div>
        <h2>Tujuan Jangka Menengah (3–5 Tahun)</h2>
        <ul>
          <li>Memiliki posisi kerja yang sesuai bidang</li>
          <li>Dikenal sebagai individu yang profesional dan beretika</li>
          <li>Terus mengembangkan kemampuan diri</li>
        </ul>
      </div>
      <div>
        <h2>Kebiasaan yang Ingin Dibangun</h2>
        <ul>
          <li>Refleksi diri rutin</li>
          <li>Disiplin terhadap waktu</li>
          <li>Belajar mandiri setiap minggu</li>
          <li>Melatih komunikasi dan public speaking</li>
        </ul>
      </div>
    </div>
  );
};

export default GoalSettingPage;

