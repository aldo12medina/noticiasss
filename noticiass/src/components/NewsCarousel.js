import { useEffect, useState, useRef } from 'react';

const API_BASE = 'http://localhost/noticiass_api'; // Cambia si colocas la API en otra ruta

function NewsCarousel({ onEdit }){
  const [items, setItems] = useState([]);
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  useEffect(()=>{
    fetch(`${API_BASE}/get_news.php`)
      .then(r=>r.json())
      .then(data=> setItems(Array.isArray(data)?data:[]))
      .catch(()=> setItems([]));
  },[]);

  useEffect(()=>{
    if(items.length<=1) return;
    timerRef.current = setInterval(()=>{
      setIndex(i=> (i+1) % items.length);
    }, 4000);
    return ()=> clearInterval(timerRef.current);
  },[items]);

  const deleteNews = async (id) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar esta noticia?')) return;
    try {
      const form = new FormData();
      form.append('id', id);
      const res = await fetch(`${API_BASE}/delete_news.php`, {
        method: 'POST',
        body: form
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setItems(items.filter(item => item.id !== id));
        setIndex(0);
      } else {
        alert('Error al eliminar: ' + (data.error || 'Error desconocido'));
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  if(items.length===0) return <div>No hay noticias para mostrar.</div>

  const cur = items[index];
  return (
    <div style={{maxWidth:900,margin:'0 auto',background:'white',padding:12,borderRadius:8}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{display:'flex',alignItems:'center',flex:1}}>
          {cur.image_url && <img src={cur.image_url} alt="" style={{width:220,height:140,objectFit:'cover',marginRight:12,borderRadius:6}}/>}
          <div>
            <h3 style={{margin:'0 0 8px 0'}}>{cur.title}</h3>
            <p style={{margin:0}}>{cur.content}</p>
            <small style={{color:'#666'}}>{new Date(cur.created_at).toLocaleString()}</small>
          </div>
        </div>
        <div style={{display:'flex', flexDirection:'column', gap:'8px', marginLeft:'12px'}}>
          <button onClick={() => onEdit(cur.id)} style={{padding:'8px 12px',background:'#0078d7',color:'white',border:'none',borderRadius:4,cursor:'pointer'}}>Editar</button>
          <button onClick={() => deleteNews(cur.id)} style={{padding:'8px 12px',background:'#d32f2f',color:'white',border:'none',borderRadius:4,cursor:'pointer'}}>Eliminar</button>
        </div>
      </div>
      <div style={{textAlign:'center',marginTop:8}}>
        {items.map((_,i)=> (
          <span key={i} onClick={()=>setIndex(i)} style={{display:'inline-block',width:8,height:8,borderRadius:8,background: i===index? '#0078d7':'#ccc',margin:6,cursor:'pointer'}}></span>
        ))}
      </div>
    </div>
  )
}

export default NewsCarousel;
