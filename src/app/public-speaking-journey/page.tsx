import styles from '../Page.module.css';

const PublicSpeakingPage = () => {
  return (
    <div className={styles.page}>
      <h1>Public Speaking Journey</h1>
      <div>
        <h2>Perasaan Awal</h2>
        <p>Pada awal perkuliahan, saya merasa gugup saat berbicara di depan kelas. Takut salah bicara dan kurang percaya diri menjadi hambatan utama.</p>
      </div>
      <div>
        <h2>Proses & Perkembangan</h2>
        <p>Melalui latihan presentasi, simulasi berbicara, dan umpan balik dosen:</p>
        <ul>
          <li>Saya mulai lebih terstruktur dalam menyampaikan ide</li>
          <li>Lebih tenang mengatur suara dan bahasa tubuh</li>
          <li>Berani tampil meskipun belum sempurna</li>
        </ul>
      </div>
      <div>
        <h2>Refleksi</h2>
        <p className={styles.italic}>“Public speaking mengajarkan saya bahwa keberanian bukan berarti tanpa takut, tetapi tetap berbicara meskipun ada rasa gugup.”</p>
      </div>
    </div>
  );
};

export default PublicSpeakingPage;

