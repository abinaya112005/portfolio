function Certificates() {
  const certificates = [
    {
      name: "My Certificate",
      file: "NSNCV1024132.pdf"  
    }
  ];

  return (
    <div style={{ padding: "20px", textAlign: "center" }} id="certificate">
      <h2 style={{ color: "white" }}>My Certificate</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {certificates.map((cert, index) => (
          <li key={index} style={{ marginBottom: "12px" }}>
            <a
              href={`/${cert.file}#toolbar=0`}
              target="_blank"   
              rel="noopener noreferrer"
              style={{
                fontSize: "18px",
                textDecoration: "underline",
                color: "black"
              }}
            >
              👉 Open {cert.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Certificates;
