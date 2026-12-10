'use client';
export default function Error({ error, reset }) {
  return (
    <div className="galat">
      <p>{error.message}</p>
      <button onClick={() => reset()}>Coba lagi</button>
    </div>
  );
}
