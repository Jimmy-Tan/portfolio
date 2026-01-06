import styles from "../Page.module.css";

const ContactPage = () => {
  return (
    <div className={styles.page}>
      <h1>Contact / Profile Singkat</h1>
      <div>
        <p>
          <strong>Nama:</strong> Jimmy Tan
        </p>
        <p>
          <strong>NIM:</strong> 2257301065
        </p>
        <p>
          <strong>Email:</strong> jimmy22si@mahasiswa.pcr.ac.id
        </p>
        <p>
          <strong>LinkedIn:</strong> www.linkedin.com/in/jimmy-tan1299
        </p>
      </div>
    </div>
  );
};

export default ContactPage;
