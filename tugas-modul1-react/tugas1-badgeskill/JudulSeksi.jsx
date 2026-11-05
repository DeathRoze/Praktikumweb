// JudulSeksi.jsx
// Props khusus 'children': isi teks yang ditulis di antara tag pembuka dan penutup.
function JudulSeksi({ children }) {
  return (
    <h2
      style={{
        color: '#2C3E50',
        fontSize: '22px',
        fontWeight: 'bold',
        letterSpacing: 'normal',
        margin: '0 0 16px 0',
        borderBottom: '2px solid #E1E4E8',
        paddingBottom: '8px',
      }}
    >
      {children}
    </h2>
  );
}

export default JudulSeksi;
