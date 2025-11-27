import { useState } from 'react';

const API_BASE = 'http://localhost/noticiass_api'; // Cambia si colocas la API en otra ruta

function NewsForm({ onSaved }){
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try{
      const form = new FormData();
      form.append('title', title);
      form.append('content', content);
      form.append('image_url', imageUrl);

      const res = await fetch(`${API_BASE}/create_news.php`, {
        method: 'POST',
        body: form
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setTitle(''); setContent(''); setImageUrl('');
        if (onSaved) onSaved();
      } else {
        setError(data.error || 'Error guardando');
      }
    } catch(err){
      setError(err.message);
    } finally{
      setLoading(false);
    }
  };

  return (
    <div style={{maxWidth:600, margin:'0 auto'}}>
      <h3>Agregar noticia</h3>
      <form onSubmit={submit} style={{background:'white', padding:20, borderRadius:6}}>
        <div style={{marginBottom:10}}>
          <label>Título</label>
          <input value={title} onChange={e=>setTitle(e.target.value)} required style={{width:'100%',padding:8}} />
        </div>
        <div style={{marginBottom:10}}>
          <label>Contenido</label>
          <textarea value={content} onChange={e=>setContent(e.target.value)} required rows={6} style={{width:'100%',padding:8}} />
        </div>
        <div style={{marginBottom:10}}>
          <label>URL de imagen (opcional)</label>
          <input value={imageUrl} onChange={e=>setImageUrl(e.target.value)} style={{width:'100%',padding:8}} />
        </div>
        {error && <div style={{color:'red',marginBottom:10}}>{error}</div>}
        <button type="submit" disabled={loading} style={{padding:'10px 16px',background:'#0078d7',color:'white',border:'none',borderRadius:4}}> {loading? 'Guardando...' : 'Guardar'} </button>
      </form>
    </div>
  )
}

export default NewsForm;
