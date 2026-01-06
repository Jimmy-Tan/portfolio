import styles from '../Page.module.css';

const EtikaPage = () => {
  return (
    <div className={styles.page}>
      <h1>Sikap, Perilaku, Etika & Etiket</h1>
      <div>
        <h2>Perubahan Sikap Setelah Perkuliahan</h2>
        <p>Sebelum mengikuti mata kuliah ini, saya cenderung fokus pada hasil akhir. Sekarang saya lebih memperhatikan proses, etika, dan dampak terhadap orang lain.</p>
      </div>
      <div>
        <h2>Pengalaman Menerapkan Etika</h2>
        <p>Dalam kerja kelompok, saya belajar menghargai pendapat teman, menyampaikan kritik dengan bahasa yang sopan, serta menyelesaikan konflik secara profesional tanpa emosi berlebihan.</p>
      </div>
      <div>
        <h2>Dilema Etika yang Pernah Dihadapi</h2>
        <p>Saya pernah dihadapkan pada situasi memilih antara:</p>
        <ul>
          <li>mengikuti teman yang ingin menyalin tugas, atau</li>
          <li>tetap mengerjakan sendiri dengan risiko nilai lebih kecil.</li>
        </ul>
        <p><strong>Sikap saya:</strong> memilih mengerjakan sendiri karena kejujuran dan integritas lebih penting daripada hasil instan.</p>
      </div>
    </div>
  );
};

export default EtikaPage;

