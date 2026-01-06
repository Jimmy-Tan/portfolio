import Image from "next/image";

const HomePage = () => {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        padding: "3rem 0",
        textAlign: "left",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1
          style={{
            textAlign: "center",
            borderBottom: "1px solid #000",
            paddingBottom: "1rem",
            marginBottom: "2rem",
          }}
        >
          BUILDING MY FUTURE SELF
        </h1>

        <p>Jimmy Tan – 2257301065</p>

        <p
          style={{
            fontStyle: "italic",
            color: "#555",
            textAlign: "center",
            display: "block",
            margin: "2rem 0",
          }}
        >
          “Belajar mengenal diri, membangun sikap profesional, dan menyiapkan
          masa depan.”
        </p>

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
              alt="Jimmy Tan"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>

          <p
            style={{
              lineHeight: "1.8",
              marginTop: "1.5rem",
              fontSize: "1.1rem",
            }}
          >
            Website ini merupakan portofolio pengembangan kepribadian yang
            merangkum perjalanan saya dalam memahami diri sendiri, membangun
            etika, meningkatkan komunikasi, serta menyiapkan masa depan
            profesional.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
