import Image from "next/image";

const PersonalBrandingPage = () => {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        padding: "3rem 0",
        textAlign: "left",
        lineHeight: "1.8",
        fontSize: "1.1rem",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 20px" }}>
        <h1
          style={{
            textAlign: "center",
            borderBottom: "1px solid #000",
            paddingBottom: "1rem",
            marginBottom: "2rem",
          }}
        >
          Personal Branding & Professional Image
        </h1>

        <div>
          <h2>Personal Brand Statement</h2>
          <p
            style={{
              fontStyle: "italic",
              color: "#555",
              textAlign: "center",
              margin: "2rem 0",
            }}
          >
            “Saya adalah individu yang sistematis, bertanggung jawab, dan terus
            berkembang untuk menjadi profesional yang beretika dan komunikatif.”
          </p>
        </div>

        <div>
          <h2>Kesan Profesional yang Ingin Ditampilkan</h2>
          <ul style={{ paddingLeft: "25px", listStyleType: "square" }}>
            <li>Rapi dan terstruktur</li>
            <li>Dapat dipercaya</li>
            <li>Mampu bekerja secara mandiri maupun tim</li>
            <li>Berorientasi solusi</li>
          </ul>
        </div>

        <div>
          <h2>Citra Visual</h2>

          {/* IMAGE SECTION */}
          <div style={{ textAlign: "center", margin: "2rem 0" }}>
            {/* WRAPPER BULAT */}
            <div
              style={{
                position: "relative",
                width: "200px",
                height: "200px",
                margin: "0 auto",
                borderRadius: "50%",
                overflow: "hidden",
              }}
            >
              <Image
                src="/pasFtoo.png"
                alt="Professional Look"
                fill
                style={{ objectFit: "cover" }}
                priority
              />
            </div>

            <p
              style={{
                fontSize: "0.9rem",
                color: "#777",
                marginTop: "0.5rem",
              }}
            >
              Gunakan foto dengan pakaian formal/semi-formal, background polos,
              dan ekspresi percaya diri.
            </p>
          </div>
        </div>

        <div>
          <h2>Makna Personal Branding bagi Saya</h2>
          <p>
            Personal branding bukan tentang terlihat sempurna, tetapi tentang
            konsistensi nilai dan sikap. Saya ingin dikenal sebagai pribadi yang
            dapat diandalkan, berpikir logis, dan menjunjung etika dalam setiap
            situasi.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PersonalBrandingPage;
