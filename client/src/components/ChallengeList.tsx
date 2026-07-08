import { useState, useEffect } from 'react';

interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: string;
}

export default function ChallengeList() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:3000/api/challenges')
      .then((res) => {
        if (!res.ok) throw new Error('Error del servidor');
        return res.json();
      })
      .then((data) => {
        setChallenges(data);
        setLoading(false);
      })
      .catch(() => {
        setError('El servicio no está disponible temporalmente. Intenta más tarde.');
        setLoading(false);
      });
  }, []);

  const handleSubmit = async (challengeId: string) => {
    try {
      const res = await fetch('http://localhost:3000/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, challengeId }),
      });
      if (!res.ok) throw new Error('Error del servidor');
      setSubmitMsg('¡Respuesta enviada correctamente!');
      setCode('');
      setSelectedId(null);
    } catch {
      setSubmitMsg('El servicio no está disponible temporalmente. Intenta más tarde.');
    }
  };

  if (loading) return <p style={{ textAlign: 'center' }}>Cargando retos...</p>;

  if (error) return (
    <div style={{ background: '#fee', padding: '1rem', borderRadius: '8px', color: '#c00' }}>
      ⚠️ {error}
    </div>
  );

  return (
    <div>
      {submitMsg && (
        <div style={{ background: '#efe', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
          ✅ {submitMsg}
        </div>
      )}
      {challenges.map((challenge) => (
        <div key={challenge.id} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', marginBottom: '1rem' }}>
          <h2>{challenge.title}</h2>
          <p>{challenge.description}</p>
          <span style={{ background: '#eef', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
            {challenge.difficulty}
          </span>
          <br /><br />
          {selectedId === challenge.id ? (
            <div>
              <textarea
                rows={5}
                style={{ width: '100%', fontFamily: 'monospace' }}
                placeholder="Escribe tu solución aquí..."
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
              <br />
              <button onClick={() => handleSubmit(challenge.id)}>Enviar</button>
              <button onClick={() => setSelectedId(null)} style={{ marginLeft: '0.5rem' }}>Cancelar</button>
            </div>
          ) : (
            <button onClick={() => setSelectedId(challenge.id)}>Resolver</button>
          )}
        </div>
      ))}
    </div>
  );
}